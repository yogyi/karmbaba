import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { Resend } from "resend";
import { mkdir, writeFile } from "fs/promises";
import path from "path";

export const runtime = "nodejs";

const LEAD_EMAIL =
  process.env.LEAD_NOTIFY_EMAIL?.trim() || "karm@karmbaba.com";
const MAX_TOTAL_BYTES = 12 * 1024 * 1024;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function safeFileName(name: string) {
  return name.replace(/[^\w.\-()+ ]+/g, "_").slice(0, 120) || "upload.bin";
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

async function saveLocalCopy(file: File, key: string) {
  try {
    const preferred = path.join(process.cwd(), "uploads", "leads");
    const fallback = path.join("/tmp", "karm-baba-uploads");
    let dir = preferred;
    try {
      await mkdir(dir, { recursive: true });
    } catch {
      dir = fallback;
      await mkdir(dir, { recursive: true });
    }
    const stamp = new Date().toISOString().replace(/[:.]/g, "-");
    const filename = `${stamp}_${key}_${safeFileName(file.name)}`;
    await writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()));
    return filename;
  } catch (error) {
    console.warn("local upload save skipped", error);
    return null;
  }
}

async function saveToBlob(file: File, key: string) {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) return null;
  const stamp = Date.now();
  const pathname = `leads/${stamp}-${key}-${safeFileName(file.name)}`;
  const blob = await put(pathname, file, {
    access: "public",
    token,
    contentType: file.type || undefined,
    addRandomSuffix: true,
  });
  return {
    key,
    name: file.name,
    size: file.size,
    type: file.type || "file",
    url: blob.url,
  };
}

async function emailWithResend(params: {
  fields: Record<string, string>;
  uploads: {
    key: string;
    name: string;
    size: number;
    type: string;
    url?: string;
    buffer?: Buffer;
  }[];
}) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, detail: "RESEND_API_KEY not set" };

  const from =
    process.env.LEAD_FROM_EMAIL?.trim() ||
    "Karm Baba Leads <onboarding@resend.dev>";
  const resend = new Resend(apiKey);

  const rows = Object.entries(params.fields)
    .filter(([k]) => !k.startsWith("_"))
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 10px;border:1px solid #e5e7eb;"><b>${escapeHtml(k)}</b></td><td style="padding:6px 10px;border:1px solid #e5e7eb;">${escapeHtml(v)}</td></tr>`,
    )
    .join("");

  const imageHtml = params.uploads
    .filter((u) => u.type.startsWith("image/") && u.url)
    .map(
      (u) =>
        `<p><b>${escapeHtml(u.key)}</b><br/><a href="${escapeHtml(u.url!)}">${escapeHtml(u.name)}</a><br/><img src="${escapeHtml(u.url!)}" alt="${escapeHtml(u.name)}" style="max-width:420px;border-radius:8px;margin-top:6px;" /></p>`,
    )
    .join("");

  const linkHtml = params.uploads
    .map(
      (u) =>
        `<li><b>${escapeHtml(u.key)}</b>: <a href="${escapeHtml(u.url || "#")}">${escapeHtml(u.name)}</a> (${Math.round(u.size / 1024)} KB)</li>`,
    )
    .join("");

  const attachments = params.uploads
    .filter((u) => u.buffer)
    .map((u) => ({
      filename: `${u.key}__${safeFileName(u.name)}`,
      content: u.buffer!,
    }));

  const { data, error } = await resend.emails.send({
    from,
    to: [LEAD_EMAIL],
    replyTo: params.fields.email || undefined,
    subject: `New ${params.fields.role || "Lead"} Signup — Karm Baba Soft Launch`,
    html: `
      <h2>New Karm Baba signup</h2>
      <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">${rows}</table>
      <h3>Uploads</h3>
      <ul>${linkHtml || "<li>No files uploaded</li>"}</ul>
      ${imageHtml}
    `,
    attachments: attachments.length ? attachments : undefined,
  });

  if (error) return { ok: false, detail: error.message };
  return { ok: true, detail: data?.id || "sent" };
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    const fields: Record<string, string> = {};
    const files: { key: string; file: File }[] = [];

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      if (String(form.get("_honey") || "")) {
        return NextResponse.json({ success: true, spam: true });
      }

      let totalBytes = 0;
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") {
          fields[key] = value;
          continue;
        }
        if (!(value instanceof File) || value.size <= 0) continue;
        if (value.size > MAX_FILE_BYTES) {
          return NextResponse.json(
            {
              success: false,
              message: `${value.name} is too large (max 5 MB per file).`,
            },
            { status: 400 },
          );
        }
        totalBytes += value.size;
        if (totalBytes > MAX_TOTAL_BYTES) {
          return NextResponse.json(
            {
              success: false,
              message:
                "Total uploads exceed 12 MB. Please upload fewer or smaller files.",
            },
            { status: 400 },
          );
        }
        files.push({ key, file: value });
      }
    } else {
      const payload = await request.json();
      if (payload?._honey) {
        return NextResponse.json({ success: true, spam: true });
      }
      for (const [key, value] of Object.entries(payload || {})) {
        if (typeof value === "string" || typeof value === "number") {
          fields[key] = String(value);
        }
      }
    }

    const savedNames: string[] = [];
    const uploads: {
      key: string;
      name: string;
      size: number;
      type: string;
      url?: string;
      buffer?: Buffer;
    }[] = [];

    for (const item of files) {
      const saved = await saveLocalCopy(item.file, item.key);
      if (saved) savedNames.push(saved);

      const buffer = Buffer.from(await item.file.arrayBuffer());
      let url: string | undefined;
      try {
        const blob = await saveToBlob(
          new File([buffer], item.file.name, { type: item.file.type }),
          item.key,
        );
        url = blob?.url;
      } catch (error) {
        console.warn("blob upload failed", error);
      }

      uploads.push({
        key: item.key,
        name: item.file.name,
        size: item.file.size,
        type: item.file.type || "file",
        url,
        buffer,
      });
    }

    const emailed = await emailWithResend({ fields, uploads });

    console.info("lead-submit", {
      role: fields.role,
      email: fields.email,
      business: fields.business,
      fileCount: files.length,
      blobUrls: uploads.map((u) => u.url).filter(Boolean),
      savedNames,
      emailed: emailed.ok,
      emailDetail: emailed.detail,
      notify: LEAD_EMAIL,
    });

    return NextResponse.json({
      success: true,
      emailed: emailed.ok,
      notify: LEAD_EMAIL,
      fileCount: files.length,
      saved: savedNames,
      uploads: uploads.map(({ key, name, size, type, url }) => ({
        key,
        name,
        size,
        type,
        url,
      })),
      // Client can forward these links to FormSubmit from the browser.
      clientMail: {
        to: LEAD_EMAIL,
        subject: `New ${fields.role || "Lead"} Signup — Karm Baba Soft Launch`,
        fields,
        uploadLinks: uploads
          .filter((u) => u.url)
          .map((u) => `${u.key}: ${u.url}`),
      },
    });
  } catch (error) {
    console.error("submit failed", error);
    return NextResponse.json(
      { success: false, message: "Could not save signup." },
      { status: 500 },
    );
  }
}
