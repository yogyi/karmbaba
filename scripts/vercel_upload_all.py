#!/usr/bin/env python3
"""Upload all staged files to Vercel v2/files using OIDC from CURSOR_AGENT_SOCKET."""
import base64
import json
import os
import socket
import sys
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed

SLIM_DIR = "/tmp/upload-slim"
BATCH_WORKERS = 6


def oidc_token() -> str:
    sock_path = os.environ["CURSOR_AGENT_SOCKET"]
    body = json.dumps({"aud": "https://api.vercel.com"})
    req = (
        f"POST /v1/tokens/oidc HTTP/1.1\r\n"
        f"Host: localhost\r\n"
        f"Content-Type: application/json\r\n"
        f"Content-Length: {len(body)}\r\n"
        f"Connection: close\r\n\r\n"
        f"{body}"
    )
    s = socket.socket(socket.AF_UNIX, socket.SOCK_STREAM)
    s.settimeout(15)
    s.connect(sock_path)
    s.sendall(req.encode())
    data = b""
    while True:
        chunk = s.recv(65536)
        if not chunk:
            break
        data += chunk
    s.close()
    raw = data.decode("utf-8")
    if "\r\n\r\n" not in raw:
        raise RuntimeError("invalid oidc response")
    payload = json.loads(raw.split("\r\n\r\n", 1)[1])
    return payload["token"]


def upload_one(token: str, idx: int, retries: int = 5) -> tuple[int, bool, str]:
    path = f"{SLIM_DIR}/{idx:02d}.json"
    with open(path) as f:
        d = json.load(f)
    body = base64.b64decode(d["requestBody"])
    url = f"https://api.vercel.com/v2/files?teamId={d['teamId']}"
    last_err = ""
    for attempt in range(retries):
        req = urllib.request.Request(
            url,
            data=body,
            method="POST",
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Length": str(d["contentLength"]),
                "x-vercel-digest": d["xVercelDigest"],
            },
        )
        try:
            with urllib.request.urlopen(req, timeout=120) as r:
                r.read()
            return idx, True, d["xVercelDigest"]
        except urllib.error.HTTPError as e:
            err_body = e.read().decode("utf-8", "replace")[:300]
            last_err = f"HTTP {e.code}: {err_body}"
            if e.code == 409:
                return idx, True, d["xVercelDigest"]
        except Exception as e:
            last_err = str(e)
    return idx, False, last_err


def main() -> int:
    token = oidc_token()
    failures: list[tuple[int, str]] = []
    uploaded = 0

    for start in range(0, 36, BATCH_WORKERS):
        batch = list(range(start, min(start + BATCH_WORKERS, 36)))
        with ThreadPoolExecutor(max_workers=BATCH_WORKERS) as ex:
            futs = [ex.submit(upload_one, token, i) for i in batch]
            for fut in as_completed(futs):
                idx, ok, info = fut.result()
                if ok:
                    uploaded += 1
                    print(f"OK {idx:02d} {info[:12]}")
                else:
                    failures.append((idx, info))
                    print(f"FAIL {idx:02d} {info}", file=sys.stderr)

    if failures:
        print(f"\nRetrying {len(failures)} failed uploads...", file=sys.stderr)
        token = oidc_token()
        still_bad = []
        for idx, _ in failures:
            i, ok, info = upload_one(token, idx, retries=8)
            if ok:
                uploaded += 1
                print(f"OK-retry {idx:02d} {info[:12]}")
            else:
                still_bad.append((idx, info))
                print(f"STILL-FAIL {idx:02d} {info}", file=sys.stderr)
        if still_bad:
            return 1

    print(f"Uploaded {uploaded}/36 files")
    return 0 if uploaded >= 36 else 1


if __name__ == "__main__":
    raise SystemExit(main())