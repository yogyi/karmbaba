import { NextResponse } from "next/server";

async function notifyEmail(payload: Record<string, unknown>) {
  try {
    const res = await fetch("https://formsubmit.co/ajax/karm@karmbaba.com", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        _subject: `New ${payload.role || "Lead"} Signup — Karm Baba Soft Launch`,
        _template: "table",
        _captcha: "false",
        ...payload,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.success !== "false" && data.success !== false;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") || "";
    let payload: Record<string, unknown> = {};

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      const honey = String(form.get("_honey") || "");
      if (honey) {
        return NextResponse.json({ success: true, spam: true });
      }

      const fileMeta: string[] = [];
      for (const [key, value] of form.entries()) {
        if (typeof value === "string") {
          payload[key] = value;
        } else if (value instanceof File && value.size > 0) {
          fileMeta.push(
            `${key}: ${value.name} (${Math.round(value.size / 1024)} KB, ${value.type || "file"})`,
          );
        }
      }
      payload.uploads = fileMeta.length
        ? fileMeta.join(" | ")
        : "No files uploaded";
    } else {
      payload = await request.json();
      if (payload._honey) {
        return NextResponse.json({ success: true, spam: true });
      }
    }

    const emailed = await notifyEmail(payload);
    console.info("lead-submit", {
      role: payload.role,
      email: payload.email,
      business: payload.business,
      coupon: payload.coupon,
      price: payload.price,
      uploads: payload.uploads,
      emailed,
    });

    return NextResponse.json({ success: true, emailed });
  } catch (error) {
    console.error("submit failed", error);
    return NextResponse.json(
      { success: false, message: "Could not save signup." },
      { status: 500 },
    );
  }
}
