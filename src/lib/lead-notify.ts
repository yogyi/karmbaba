import { Resend } from "resend";
import { put } from "@vercel/blob";

export const LEAD_EMAIL =
  process.env.LEAD_NOTIFY_EMAIL?.trim() || "karm@karmbaba.com";

export type LeadUpload = {
  key: string;
  name: string;
  size: number;
  type: string;
  url?: string;
  buffer?: Buffer;
};

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function safeFileName(name: string) {
  return name.replace(/[^\w.\-()+ ]+/g, "_").slice(0, 120) || "upload.bin";
}

export function buildLeadHtml(
  fields: Record<string, string>,
  uploads: LeadUpload[],
) {
  const rows = Object.entries(fields)
    .filter(([k]) => !k.startsWith("_"))
    .map(
      ([k, v]) =>
        `<tr><td style="padding:6px 10px;border:1px solid #e5e7eb;"><b>${escapeHtml(k)}</b></td><td style="padding:6px 10px;border:1px solid #e5e7eb;">${escapeHtml(v)}</td></tr>`,
    )
    .join("");

  const imageHtml = uploads
    .filter((u) => u.type.startsWith("image/") && u.url)
    .map(
      (u) =>
        `<p><b>${escapeHtml(u.key)}</b> — <a href="${escapeHtml(u.url!)}">${escapeHtml(u.name)}</a><br/><img src="${escapeHtml(u.url!)}" alt="${escapeHtml(u.name)}" style="max-width:420px;border-radius:8px;margin-top:6px;" /></p>`,
    )
    .join("");

  const linkHtml = uploads
    .map((u) => {
      const href = u.url || "#";
      return `<li><b>${escapeHtml(u.key)}</b>: <a href="${escapeHtml(href)}">${escapeHtml(u.name)}</a> (${Math.round(u.size / 1024)} KB)</li>`;
    })
    .join("");

  return `
    <h2>New Karm Baba signup</h2>
    <p>Owner inbox: <b>${escapeHtml(LEAD_EMAIL)}</b></p>
    <table style="border-collapse:collapse;font-family:sans-serif;font-size:14px;">${rows}</table>
    <h3>Uploads (open links to view images/files)</h3>
    <ul>${linkHtml || "<li>No files uploaded</li>"}</ul>
    ${imageHtml}
  `;
}

export async function archiveLeadToBlob(params: {
  fields: Record<string, string>;
  uploads: LeadUpload[];
}) {
  const token = process.env.BLOB_READ_WRITE_TOKEN?.trim();
  if (!token) return null;
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const payload = {
    receivedAt: new Date().toISOString(),
    notify: LEAD_EMAIL,
    fields: params.fields,
    uploads: params.uploads.map(({ key, name, size, type, url }) => ({
      key,
      name,
      size,
      type,
      url,
    })),
  };
  const blob = await put(`leads/inbox/${stamp}.json`, JSON.stringify(payload, null, 2), {
    access: "public",
    token,
    contentType: "application/json",
    addRandomSuffix: true,
  });
  return blob.url;
}

async function emailWithResend(
  fields: Record<string, string>,
  uploads: LeadUpload[],
) {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return { ok: false, channel: "resend", detail: "RESEND_API_KEY not set" };

  const from =
    process.env.LEAD_FROM_EMAIL?.trim() ||
    "Karm Baba Leads <onboarding@resend.dev>";
  const resend = new Resend(apiKey);
  const attachments = uploads
    .filter((u) => u.buffer)
    .map((u) => ({
      filename: `${u.key}__${safeFileName(u.name)}`,
      content: u.buffer!,
    }));

  const { data, error } = await resend.emails.send({
    from,
    to: [LEAD_EMAIL],
    replyTo: fields.email || undefined,
    subject: `New ${fields.role || "Lead"} Signup — Karm Baba Soft Launch`,
    html: buildLeadHtml(fields, uploads),
    attachments: attachments.length ? attachments : undefined,
  });

  if (error) return { ok: false, channel: "resend", detail: error.message };
  return { ok: true, channel: "resend", detail: data?.id || "sent" };
}

async function emailWithFormSubmit(
  fields: Record<string, string>,
  uploads: LeadUpload[],
) {
  const uploadLinks = uploads
    .filter((u) => u.url)
    .map((u) => `${u.key}: ${u.url}`)
    .join("\n");

  const body = {
    _subject: `New ${fields.role || "Lead"} Signup — Karm Baba Soft Launch`,
    _template: "table",
    _captcha: "false",
    _honey: "",
    ...Object.fromEntries(
      Object.entries(fields).filter(([k]) => !k.startsWith("_")),
    ),
    upload_links: uploadLinks || "No files uploaded",
    image_urls: uploadLinks || "No files uploaded",
    message: [
      "New Karm Baba soft-launch signup",
      ...Object.entries(fields)
        .filter(([k]) => !k.startsWith("_"))
        .map(([k, v]) => `${k}: ${v}`),
      "",
      "Uploads (open to view):",
      uploadLinks || "No files uploaded",
    ].join("\n"),
  };

  const res = await fetch(`https://formsubmit.co/ajax/${LEAD_EMAIL}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(body),
  });
  const raw = await res.text();
  let data: { success?: string | boolean; message?: string } = {};
  try {
    data = JSON.parse(raw);
  } catch {
    data = {};
  }
  const ok =
    res.ok &&
    data.success !== "false" &&
    data.success !== false &&
    !raw.toLowerCase().includes("just a moment");
  return {
    ok,
    channel: "formsubmit",
    detail: data.message || (ok ? "sent" : raw.slice(0, 180) || `HTTP ${res.status}`),
  };
}

async function emailWithWebhook(
  fields: Record<string, string>,
  uploads: LeadUpload[],
) {
  const webhook = process.env.LEAD_WEBHOOK_URL?.trim();
  if (!webhook) return { ok: false, channel: "webhook", detail: "LEAD_WEBHOOK_URL not set" };

  const res = await fetch(webhook, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      to: LEAD_EMAIL,
      subject: `New ${fields.role || "Lead"} Signup — Karm Baba Soft Launch`,
      fields,
      uploads: uploads.map(({ key, name, size, type, url }) => ({
        key,
        name,
        size,
        type,
        url,
      })),
      html: buildLeadHtml(fields, uploads),
    }),
  });
  return {
    ok: res.ok,
    channel: "webhook",
    detail: res.ok ? "sent" : `HTTP ${res.status}`,
  };
}

/** Try Resend → FormSubmit → webhook until one succeeds. */
export async function notifyOwner(params: {
  fields: Record<string, string>;
  uploads: LeadUpload[];
}) {
  const attempts = [];

  const resend = await emailWithResend(params.fields, params.uploads).catch(
    (error) => ({
      ok: false,
      channel: "resend",
      detail: error instanceof Error ? error.message : "resend failed",
    }),
  );
  attempts.push(resend);
  if (resend.ok) return { emailed: true, via: resend.channel, attempts };

  const formsubmit = await emailWithFormSubmit(
    params.fields,
    params.uploads,
  ).catch((error) => ({
    ok: false,
    channel: "formsubmit",
    detail: error instanceof Error ? error.message : "formsubmit failed",
  }));
  attempts.push(formsubmit);
  if (formsubmit.ok) return { emailed: true, via: formsubmit.channel, attempts };

  const webhook = await emailWithWebhook(params.fields, params.uploads).catch(
    (error) => ({
      ok: false,
      channel: "webhook",
      detail: error instanceof Error ? error.message : "webhook failed",
    }),
  );
  attempts.push(webhook);
  if (webhook.ok) return { emailed: true, via: webhook.channel, attempts };

  return { emailed: false, via: null, attempts };
}
