"use client";

import Script from "next/script";
import { useMemo, useState, useTransition } from "react";
import { CheckCircle2, Loader2, Upload, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CATEGORIES, resolvePricePaise } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type Role = "buyer" | "seller";

type FileBag = {
  images: File[];
  product: File | null;
  pdf: File | null;
};

const emptyFiles: FileBag = { images: [], product: null, pdf: null };

export function SignupForm() {
  const [role, setRole] = useState<Role>("seller");
  const [couponInput, setCouponInput] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponMsg, setCouponMsg] = useState("");
  const [couponOk, setCouponOk] = useState(false);
  const [status, setStatus] = useState<{ type: "idle" | "loading" | "error" | "success"; text: string }>({
    type: "idle",
    text: "",
  });
  const [files, setFiles] = useState<FileBag>(emptyFiles);
  const [pending, startTransition] = useTransition();
  const [form, setForm] = useState({
    name: "",
    business: "",
    phone: "",
    email: "",
    city: "",
    category: "",
    gstin: "",
  });

  const pricing = useMemo(
    () => resolvePricePaise(appliedCoupon),
    [appliedCoupon],
  );

  function updateField(key: keyof typeof form, value: string) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  async function applyCoupon() {
    setCouponMsg("");
    const res = await fetch("/api/coupon", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ code: couponInput }),
    });
    const data = await res.json();
    if (!res.ok || !data.ok) {
      setAppliedCoupon(null);
      setCouponOk(false);
      setCouponMsg(data.message || "Invalid coupon");
      return;
    }
    setAppliedCoupon(data.coupon);
    setCouponOk(true);
    setCouponMsg(data.message);
  }

  function clearCoupon() {
    setAppliedCoupon(null);
    setCouponInput("");
    setCouponMsg("");
    setCouponOk(false);
  }

  function onImagesChange(list: FileList | null) {
    if (!list) return;
    const next = Array.from(list).slice(0, 5);
    setFiles((prev) => ({ ...prev, images: next }));
  }

  function loadRazorpay(): Promise<boolean> {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  }

  async function openCheckout(order: {
    keyId: string;
    orderId: string;
    amount: number;
    currency: string;
  }) {
    if (!order.keyId?.startsWith("rzp_live_") || !order.orderId) {
      throw new Error("Live Razorpay is not ready. Please try again shortly.");
    }

    const ready = await loadRazorpay();
    if (!ready) throw new Error("Could not load Razorpay Checkout");

    await new Promise<void>((resolve, reject) => {
      const rzp = new window.Razorpay({
        key: order.keyId,
        amount: order.amount,
        currency: order.currency,
        name: "Karm Baba",
        description: pricing.label,
        image: "/assets/merchant-logo.png",
        order_id: order.orderId,
        prefill: {
          name: form.name,
          email: form.email,
          contact: form.phone,
        },
        notes: {
          business: form.business,
          gstin: form.gstin,
          coupon: appliedCoupon || "",
        },
        theme: { color: "#FF7A00" },
        handler: async (response) => {
          try {
            const verify = await fetch("/api/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(response),
            });
            const data = await verify.json();
            if (!verify.ok || !data.ok) {
              reject(new Error(data.message || "Payment verification failed"));
              return;
            }
            window.location.href = `/thank-you?type=seller&amount=${order.amount}`;
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        modal: {
          ondismiss: () => reject(new Error("Payment cancelled")),
        },
      });
      rzp.open();
    });
  }

  function validate(): string | null {
    if (form.name.trim().length < 2) return "Enter your full name";
    if (form.business.trim().length < 2) return "Enter your business name";
    if (!/^[6-9]\d{9}$/.test(form.phone.replace(/\s+/g, "")) && form.phone.replace(/\D/g, "").length < 10) {
      return "Enter a valid WhatsApp / phone number";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i.test(form.email.trim())) {
      return "Enter a valid email address";
    }
    if (form.city.trim().length < 2) return "Enter your city";
    if (role === "seller" && form.gstin.trim()) {
      const gst = form.gstin.trim().toUpperCase();
      if (!/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(gst)) {
        return "Enter a valid 15-character GSTIN or leave blank";
      }
    }
    return null;
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const error = validate();
    if (error) {
      setStatus({ type: "error", text: error });
      return;
    }

    startTransition(async () => {
      setStatus({ type: "loading", text: role === "buyer" ? "Creating free buyer account…" : "Preparing secure checkout…" });
      try {
        const fd = new FormData();
        fd.append("role", role === "buyer" ? "Buyer" : "Seller");
        fd.append("name", form.name.trim());
        fd.append("business", form.business.trim());
        fd.append("phone", form.phone.trim());
        fd.append("email", form.email.trim());
        fd.append("city", form.city.trim());
        fd.append("category", form.category);
        fd.append("gstin", form.gstin.trim().toUpperCase());
        fd.append("coupon", appliedCoupon || "");
        fd.append(
          "price",
          role === "buyer" ? "Free" : pricing.label,
        );
        fd.append("_honey", "");
        files.images.forEach((file, i) => fd.append(`image_${i + 1}`, file));
        if (files.product) fd.append("product_file", files.product);
        if (files.pdf) fd.append("catalog_pdf", files.pdf);

        const submitRes = await fetch("/api/submit", { method: "POST", body: fd });
        const submitData = await submitRes.json().catch(() => ({}));
        if (!submitRes.ok || submitData.success === false) {
          throw new Error(
            submitData.message ||
              "Could not save your signup and uploads. Please try again.",
          );
        }

        // Always notify owner inbox from the browser too (backup if server mail fails).
        // Email includes openable image/file links so the owner can view uploads.
        if (submitData.clientMail?.to) {
          const uploadLinks =
            (submitData.clientMail.uploadLinks || []).join("\n") || "No files";
          const mailBody = {
            _subject: submitData.clientMail.subject,
            _template: "table",
            _captcha: "false",
            _honey: "",
            ...submitData.clientMail.fields,
            upload_links: uploadLinks,
            image_urls: uploadLinks,
            archive_url: submitData.clientMail.archiveUrl || "",
            message: [
              "New Karm Baba soft-launch signup",
              `Notify: ${submitData.clientMail.to}`,
              "",
              ...Object.entries(submitData.clientMail.fields || {})
                .filter(([k]) => !String(k).startsWith("_"))
                .map(([k, v]) => `${k}: ${v}`),
              "",
              "Uploads (open links to view images/files):",
              uploadLinks,
              submitData.clientMail.archiveUrl
                ? `Lead archive: ${submitData.clientMail.archiveUrl}`
                : "",
            ]
              .filter(Boolean)
              .join("\n"),
          };

          // Retry once — FormSubmit is the owner notification path.
          let mailed = Boolean(submitData.emailed);
          for (let attempt = 0; attempt < 2 && !mailed; attempt += 1) {
            try {
              const mailRes = await fetch(
                `https://formsubmit.co/ajax/${submitData.clientMail.to}`,
                {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                  },
                  body: JSON.stringify(mailBody),
                },
              );
              const mailData = await mailRes.json().catch(() => ({}));
              mailed =
                mailRes.ok &&
                mailData.success !== false &&
                mailData.success !== "false";
            } catch {
              mailed = false;
            }
          }
        }

        if (role === "buyer") {
          window.location.href = "/thank-you?type=buyer";
          return;
        }

        const orderRes = await fetch("/api/create-order", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            role: "Seller",
            coupon: appliedCoupon,
            name: form.name.trim(),
            business: form.business.trim(),
            email: form.email.trim(),
            phone: form.phone.trim(),
            gstin: form.gstin.trim().toUpperCase(),
          }),
        });
        const order = await orderRes.json();
        if (!orderRes.ok || !order.ok) {
          throw new Error(order.message || "Could not create order");
        }

        setStatus({ type: "loading", text: "Opening Razorpay…" });
        await openCheckout(order);
      } catch (err) {
        setStatus({
          type: "error",
          text: err instanceof Error ? err.message : "Something went wrong",
        });
      }
    });
  }

  return (
    <div className="rounded-2xl border border-[#1a3354]/12 bg-white p-5 shadow-[0_24px_60px_-28px_rgba(11,27,51,0.45)] sm:p-8">
      <Script src="https://checkout.razorpay.com/v1/checkout.js" strategy="lazyOnload" />
      <div className="mb-6">
        <h3 className="font-display text-2xl font-bold text-[#0B1B33]">
          Get started
        </h3>
        <p className="mt-1 text-sm text-[#5A6478]">
          Buyers join free. Sellers start from{" "}
          <span className="font-semibold text-[#0B1B33]">₹99/month</span>
          {appliedCoupon ? (
            <>
              {" "}
              — coupon unlocked{" "}
              <span className="font-semibold text-[#E56D00]">₹1/month</span>
            </>
          ) : null}
          .
        </p>
      </div>

      <form onSubmit={onSubmit} className="space-y-5" noValidate>
        <input type="text" name="_honey" className="hidden" tabIndex={-1} autoComplete="off" aria-hidden />

        <div>
          <Label className="mb-2 block text-[#0B1B33]">I want to join as *</Label>
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-[#F3F5F9] p-1">
            {(
              [
                { id: "buyer", label: "Buyer — Free" },
                {
                  id: "seller",
                  label: appliedCoupon ? "Seller — ₹1/mo" : "Seller — ₹99/mo",
                },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setRole(opt.id)}
                className={cn(
                  "rounded-lg px-3 py-2.5 text-sm font-semibold transition",
                  role === opt.id
                    ? "bg-white text-[#0B1B33] shadow-sm"
                    : "text-[#5A6478] hover:text-[#0B1B33]",
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input id="name" value={form.name} onChange={(e) => updateField("name", e.target.value)} placeholder="Your full name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="business">Business Name *</Label>
            <Input id="business" value={form.business} onChange={(e) => updateField("business", e.target.value)} placeholder="Company name" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="phone">WhatsApp / Phone *</Label>
            <Input id="phone" value={form.phone} onChange={(e) => updateField("phone", e.target.value)} placeholder="98765 43210" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input id="email" type="email" value={form.email} onChange={(e) => updateField("email", e.target.value)} placeholder="you@business.com" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="city">City *</Label>
            <Input id="city" value={form.city} onChange={(e) => updateField("city", e.target.value)} placeholder="Mumbai, Surat, Delhi…" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="category">Product Category</Label>
            <select
              id="category"
              value={form.category}
              onChange={(e) => updateField("category", e.target.value)}
              className="flex h-9 w-full rounded-lg border border-input bg-transparent px-3 text-sm outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50"
            >
              <option value="">Select category</option>
              {CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        {role === "seller" && (
          <>
            <div className="space-y-2">
              <Label htmlFor="gstin">GSTIN Number</Label>
              <Input
                id="gstin"
                value={form.gstin}
                onChange={(e) => updateField("gstin", e.target.value.toUpperCase())}
                placeholder="22AAAAA0000A1Z5"
                maxLength={15}
              />
              <p className="text-xs text-[#5A6478]">
                Optional now — speeds up KYC verified badge after payment.
              </p>
            </div>

            <div className="rounded-xl border border-dashed border-[#FF7A00]/40 bg-[#FFF7EF] p-4">
              <div className="mb-3 flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold text-[#0B1B33]">Have a coupon?</p>
                  <p className="text-xs text-[#5A6478]">
                    Without coupon: <span className="font-medium">₹99/month</span>. With coupon:{" "}
                    <span className="font-medium text-[#E56D00]">₹1/month</span>.
                  </p>
                </div>
                {appliedCoupon && (
                  <button
                    type="button"
                    onClick={clearCoupon}
                    className="inline-flex items-center gap-1 rounded-md bg-white px-2 py-1 text-xs font-semibold text-[#0B1B33] ring-1 ring-[#1a3354]/10"
                  >
                    <X className="size-3.5" /> Clear
                  </button>
                )}
              </div>
              <div className="flex flex-col gap-2 sm:flex-row">
                <Input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter coupon e.g. KARM1"
                  className="bg-white uppercase"
                  disabled={Boolean(appliedCoupon)}
                />
                <Button
                  type="button"
                  onClick={applyCoupon}
                  disabled={!couponInput.trim() || Boolean(appliedCoupon)}
                  className="bg-[#0B1B33] text-white hover:bg-[#152a48]"
                >
                  Apply
                </Button>
              </div>
              {couponMsg && (
                <p
                  className={cn(
                    "mt-2 text-xs font-medium",
                    couponOk ? "text-emerald-700" : "text-red-600",
                  )}
                >
                  {couponMsg}
                </p>
              )}
              <div className="mt-3 flex items-end gap-3">
                <span className="relative text-lg font-bold text-[#5A6478]">
                  ₹99
                  <span className="absolute left-0 top-1/2 h-[2px] w-full bg-[#FF4D2E]" />
                </span>
                <span className="font-display text-3xl font-extrabold text-[#E56D00]">
                  ₹{pricing.amountRupees}
                  <span className="ml-1 text-sm font-semibold text-[#5A6478]">/mo</span>
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              <FileField
                label="Product images"
                hint="Up to 5 images"
                accept="image/*"
                multiple
                files={files.images}
                onChange={onImagesChange}
                onClear={() => setFiles((p) => ({ ...p, images: [] }))}
              />
              <FileField
                label="Product upload"
                hint="CSV / XLSX / ZIP"
                accept=".csv,.xlsx,.xls,.zip,.json"
                files={files.product ? [files.product] : []}
                onChange={(list) =>
                  setFiles((p) => ({ ...p, product: list?.[0] || null }))
                }
                onClear={() => setFiles((p) => ({ ...p, product: null }))}
              />
              <FileField
                label="PDF upload"
                hint="Catalog / brochure"
                accept="application/pdf,.pdf"
                files={files.pdf ? [files.pdf] : []}
                onChange={(list) =>
                  setFiles((p) => ({ ...p, pdf: list?.[0] || null }))
                }
                onClear={() => setFiles((p) => ({ ...p, pdf: null }))}
              />
            </div>
          </>
        )}

        {status.text && (
          <div
            className={cn(
              "rounded-lg px-3 py-2 text-sm",
              status.type === "error" && "bg-red-50 text-red-700",
              status.type === "loading" && "bg-sky-50 text-sky-800",
              status.type === "success" && "bg-emerald-50 text-emerald-700",
            )}
            role="status"
          >
            {status.text}
          </div>
        )}

        <Button
          type="submit"
          disabled={pending}
          className="h-12 w-full bg-[#FF7A00] text-base font-bold text-white hover:bg-[#E56D00]"
        >
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Please wait…
            </>
          ) : role === "buyer" ? (
            "Join as Buyer — Free"
          ) : (
            `Pay ₹${pricing.amountRupees}/month · Start selling`
          )}
        </Button>
        <p className="flex items-center justify-center gap-2 text-xs text-[#5A6478]">
          <CheckCircle2 className="size-3.5 text-emerald-600" />
          Secure Razorpay checkout · GST invoice available
        </p>
      </form>
    </div>
  );
}

function FileField({
  label,
  hint,
  accept,
  multiple,
  files,
  onChange,
  onClear,
}: {
  label: string;
  hint: string;
  accept: string;
  multiple?: boolean;
  files: File[];
  onChange: (files: FileList | null) => void;
  onClear: () => void;
}) {
  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <label className="flex min-h-[108px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-[#1a3354]/20 bg-[#F8FAFC] px-3 py-4 text-center transition hover:border-[#FF7A00]/50 hover:bg-[#FFF7EF]">
        <Upload className="size-5 text-[#FF7A00]" />
        <span className="text-xs font-medium text-[#0B1B33]">{hint}</span>
        <input
          type="file"
          className="hidden"
          accept={accept}
          multiple={multiple}
          onChange={(e) => onChange(e.target.files)}
        />
      </label>
      {files.length > 0 && (
        <div className="flex items-start justify-between gap-2 text-[11px] text-[#5A6478]">
          <span className="line-clamp-2">
            {files.map((f) => f.name).join(", ")}
          </span>
          <button type="button" onClick={onClear} className="shrink-0 font-semibold text-[#0B1B33]">
            Clear
          </button>
        </div>
      )}
    </div>
  );
}
