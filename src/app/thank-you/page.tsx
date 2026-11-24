import Image from "next/image";
import Link from "next/link";

type Props = {
  searchParams: Promise<{ type?: string; demo?: string; amount?: string }>;
};

export default async function ThankYouPage({ searchParams }: Props) {
  const params = await searchParams;
  const buyer = (params.type || "").toLowerCase() === "buyer";
  const amountPaise = Number(params.amount || 0);
  const amountLabel =
    amountPaise > 0 ? `₹${(amountPaise / 100).toFixed(amountPaise % 100 ? 2 : 0)}/month` : "your seller plan";

  return (
    <main className="relative flex min-h-screen items-center justify-center px-4 py-16">
      <div className="kb-mesh absolute inset-0 -z-10" />
      <div className="kb-grid-fade absolute inset-0 -z-10 opacity-60" />
      <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-white/95 p-8 text-center shadow-[0_30px_80px_-30px_rgba(0,0,0,0.55)] backdrop-blur">
        <Image
          src="/assets/karm-baba-logo.png"
          alt="Karm Baba"
          width={120}
          height={38}
          className="mx-auto mb-6 h-9 w-auto"
        />
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
          {buyer ? "Buyer account" : "Seller plan active"}
        </p>
        <h1 className="font-display text-3xl font-extrabold text-[#0B1B33]">
          {buyer ? "You’re in — start sourcing free." : "Payment received. Welcome aboard."}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5A6478]">
          {buyer
            ? "Our team will activate your buyer profile within 24–48 hours. You can browse verified suppliers and post RFQs at no cost."
            : `Your ${amountLabel} soft-launch plan is confirmed. We’ll onboard your shop, KYC badge, and listings within 24–48 hours.`}
        </p>
        {params.demo === "1" && (
          <p className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
            Demo checkout used — add Razorpay keys to take live payments.
          </p>
        )}
        <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#FF7A00] px-5 text-sm font-bold text-white hover:bg-[#E56D00]"
          >
            Back to home
          </Link>
          <a
            href="mailto:karm@karmbaba.com"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-[#1a3354]/15 px-5 text-sm font-semibold text-[#0B1B33] hover:bg-[#F3F5F9]"
          >
            Email support
          </a>
        </div>
      </div>
    </main>
  );
}
