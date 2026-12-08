import { NextResponse } from "next/server";
import { put } from "@vercel/blob";
import { mkdir, writeFile } from "fs/promises";
import path from "path";
import {
  LEAD_EMAIL,
  archiveLeadToBlob,
  notifyOwner,
  type LeadUpload,
} from "@/lib/lead-notify";

export const runtime = "nodejs";

const MAX_TOTAL_BYTES = 12 * 1024 * 1024;
const MAX_FILE_BYTES = 5 * 1024 * 1024;

function safeFileName(name: string) {
  return name.replace(/[^\w.\-()+ ]+/g, "_").slice(0, 120) || "upload.bin";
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
    await writeFile(
      path.join(dir, filename),
      Buffer.from(await file.arrayBuffer()),
    );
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
    const uploads: LeadUpload[] = [];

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

    if (files.length > 0 && uploads.every((u) => !u.url)) {
      return NextResponse.json(
        {
          success: false,
          message:
            "Could not store uploaded images. Please try again in a moment.",
        },
        { status: 503 },
      );
    }

    let archiveUrl: string | null = null;
    try {
      archiveUrl = await archiveLeadToBlob({ fields, uploads });
    } catch (error) {
      console.warn("lead archive failed", error);
    }

    const notified = await notifyOwner({ fields, uploads });

    console.info("lead-submit", {
      role: fields.role,
      email: fields.email,
      business: fields.business,
      fileCount: files.length,
      blobUrls: uploads.map((u) => u.url).filter(Boolean),
      archiveUrl,
      savedNames,
      emailed: notified.emailed,
      via: notified.via,
      attempts: notified.attempts,
      notify: LEAD_EMAIL,
    });

    return NextResponse.json({
      success: true,
      emailed: notified.emailed,
      emailVia: notified.via,
      notify: LEAD_EMAIL,
      fileCount: files.length,
      saved: savedNames,
      archiveUrl,
      uploads: uploads.map(({ key, name, size, type, url }) => ({
        key,
        name,
        size,
        type,
        url,
      })),
      // Browser FormSubmit backup so owner still gets mail + image links.
      clientMail: {
        to: LEAD_EMAIL,
        subject: `New ${fields.role || "Lead"} Signup — Karm Baba Soft Launch`,
        fields,
        uploadLinks: uploads
          .filter((u) => u.url)
          .map((u) => `${u.key}: ${u.url}`),
        archiveUrl,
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
