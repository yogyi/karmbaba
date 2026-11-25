import Image from "next/image";
import {
  BadgeCheck,
  Globe2,
  Inbox,
  MessageSquareQuote,
  ShieldCheck,
  Store,
  Truck,
  Zap,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { PriceStrike } from "@/components/price-strike";
import { SignupForm } from "@/components/signup-form";
import { SiteHeader } from "@/components/site-header";

const faqs = [
  {
    q: "Is it free for buyers?",
    a: "Yes. Buyer registration is completely free during soft launch. Browse suppliers, post RFQs, and talk to verified sellers at no cost.",
  },
  {
    q: "What do sellers get in the monthly plan?",
    a: "Sellers get monthly platform access: up to 10 product listings, buyer inquiry inbox, verified supplier badge, shareable shop profile, RFQ CRM, and onboarding support. Standard price is ₹99/month. Apply a soft-launch coupon to unlock ₹1/month.",
  },
  {
    q: "How does the coupon work?",
    a: "Without a coupon, sellers pay ₹99/month. Enter a valid soft-launch coupon (like KARM1 or SOFTLAUNCH) in the signup form and the checkout amount becomes ₹1/month.",
  },
  {
    q: "Why are you in soft launch?",
    a: "We’re onboarding the first verified suppliers and buyers carefully. Soft launch lets early members shape the platform while we grow with quality — not inflated numbers.",
  },
  {
    q: "Who can register as a seller?",
    a: "Indian manufacturers, wholesalers, and exporters with valid GST or business documentation. Overseas buyers can register separately to source products for free.",
  },
  {
    q: "How does the RFQ process work?",
    a: "Buyers post a requirement with quantity, budget, and timeline. Verified suppliers receive the RFQ and submit quotes. Buyers compare and connect directly — all on one platform.",
  },
];

export default function HomePage() {
  return (
    <div id="top" className="flex min-h-screen flex-col">
      <SiteHeader />

      {/* Hero — one composition */}
      <section className="relative overflow-hidden kb-mesh text-white">
        <div className="kb-grid-fade absolute inset-0 opacity-70" />
        <div className="pointer-events-none absolute -right-24 top-24 h-80 w-80 rounded-full bg-[#FF7A00]/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 bottom-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-20 pt-28 sm:px-6">
          <div className="animate-rise mb-6 flex items-center gap-3">
            <Image
              src="/assets/karm-baba-logo.png"
              alt="Karm Baba"
              width={160}
              height={50}
              className="h-10 w-auto brightness-0 invert sm:h-12"
              priority
            />
            <span className="hidden h-8 w-px bg-white/20 sm:block" />
            <span className="inline-flex items-center gap-2 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 ring-1 ring-white/15">
              <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.8)]" />
              Soft launch · B2B marketplace
            </span>
          </div>

          <h1 className="animate-rise-delay max-w-3xl font-display text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl md:text-6xl">
            List your products.
            <br />
            Get real buyer leads.
            <br />
            <span className="bg-gradient-to-r from-[#FFB347] via-[#FF7A00] to-[#FF4D00] bg-clip-text text-transparent">
              Soft launch from ₹1/month.
            </span>
          </h1>

          <p className="animate-rise-delay-2 mt-5 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            India’s B2B wholesale marketplace connecting verified manufacturers
            with buyers across India and overseas. Buyers join free. Sellers
            list products and receive inquiries every month.
          </p>

          <div className="animate-rise-delay-2 mt-8">
            <PriceStrike />
          </div>

          <div className="animate-rise-delay-2 mt-8 flex flex-wrap gap-3">
            <a
              href="#signup"
              className="inline-flex h-12 items-center justify-center rounded-xl bg-[#FF7A00] px-6 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(255,122,0,0.9)] transition hover:bg-[#E56D00]"
            >
              Start seller plan
            </a>
            <a
              href="#signup"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-6 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
            >
              Join as buyer — free
            </a>
          </div>

          <ul className="animate-rise-delay-2 mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm text-white/70">
            <li className="flex items-center gap-2">
              <BadgeCheck className="size-4 text-[#FFB347]" /> 10 product listings
            </li>
            <li className="flex items-center gap-2">
              <Inbox className="size-4 text-[#FFB347]" /> Buyer inquiry inbox
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-[#FFB347]" /> KYC verified badge + CRM
            </li>
          </ul>
        </div>
      </section>

      {/* Trust strip */}
      <section className="relative overflow-hidden border-y border-white/10 bg-[#071324] text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,122,0,0.14),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-6xl grid-cols-2 gap-4 px-4 py-10 sm:grid-cols-4 sm:gap-5 sm:px-6">
          {[
            { icon: ShieldCheck, label: "KYC verified suppliers", hint: "Trusted trade" },
            { icon: Globe2, label: "Pan-India & global buyers", hint: "Wide reach" },
            { icon: Store, label: "Trusted B2B platform", hint: "Wholesale first" },
            { icon: Zap, label: "Go live in 48 hours", hint: "Fast onboarding" },
          ].map((item) => (
            <div
              key={item.label}
              className="group flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 transition duration-300 hover:-translate-y-0.5 hover:border-[#FF7A00]/40 hover:bg-white/[0.07]"
            >
              <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-[#FF7A00]/15 text-[#FFB347] ring-1 ring-[#FF7A00]/25 transition group-hover:bg-[#FF7A00]/25">
                <item.icon className="size-5" />
              </div>
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFB347]/80">
                  {item.hint}
                </p>
                <p className="mt-1 text-sm font-semibold leading-snug text-white/90">
                  {item.label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Honest positioning */}
      <section className="relative overflow-hidden py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-64 bg-[radial-gradient(ellipse_at_top,rgba(255,122,0,0.08),transparent_60%)]" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
              Soft launch
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
              Built for real B2B trade — honestly
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A6478] sm:text-lg">
              We&apos;re growing our supplier and buyer network. No inflated numbers —
              just a platform designed for verified trade from day one.
            </p>
          </div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", label: "Free buyer registration" },
              { n: "02", label: "KYC verified suppliers only" },
              { n: "03", label: "50+ product categories" },
              { n: "04", label: "India & overseas trade" },
            ].map((item) => (
              <div
                key={item.label}
                className="relative overflow-hidden rounded-2xl border border-[#1a3354]/10 bg-white p-5 shadow-[0_18px_40px_-28px_rgba(11,27,51,0.35)] transition hover:-translate-y-1 hover:border-[#FF7A00]/30 hover:shadow-[0_24px_50px_-24px_rgba(255,122,0,0.35)]"
              >
                <div className="absolute -right-4 -top-6 font-display text-6xl font-extrabold text-[#FF7A00]/10">
                  {item.n}
                </div>
                <p className="relative text-xs font-bold uppercase tracking-[0.16em] text-[#FF7A00]">
                  {item.n}
                </p>
                <p className="relative mt-3 text-base font-semibold leading-snug text-[#0B1B33]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two sides */}
      <section id="for-buyers" className="relative overflow-hidden bg-[#0B1B33] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#FF7A00]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-[#FFB347]/10 blur-3xl" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              How it works
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              One platform. Two sides of trade.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-white/70 sm:text-lg">
              Whether you&apos;re sourcing wholesale products or selling to buyers —
              Karm Baba connects both sides with verification, RFQs, and direct
              communication.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-white/10 bg-gradient-to-br from-white/[0.08] to-white/[0.02] p-7 backdrop-blur-sm sm:p-9">
              <div className="mb-5 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/80">
                <Globe2 className="size-3.5 text-[#FFB347]" />
                For buyers
              </div>
              <h3 className="font-display text-2xl font-bold">
                Source from verified Indian suppliers
              </h3>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-white/75">
                {[
                  "Browse products across textiles, electronics, agro, machinery, and 50+ categories.",
                  "Post your requirement once — multiple verified suppliers can quote on your RFQ.",
                  "Every supplier is KYC-checked before they appear on the platform.",
                  "Compare prices, MOQ, and delivery terms — then trade directly.",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#FF7A00]/20 text-[11px] font-bold text-[#FFB347]">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                className="mt-8 inline-flex h-11 items-center rounded-xl border border-white/25 bg-white/5 px-5 text-sm font-semibold transition hover:bg-white/12"
              >
                Join as buyer — free
              </a>
            </div>

            <div
              id="for-sellers"
              className="relative overflow-hidden rounded-[1.5rem] border border-[#FF7A00]/45 bg-gradient-to-br from-[#FF7A00]/25 via-[#FF7A00]/8 to-transparent p-7 shadow-[0_0_80px_-28px_rgba(255,122,0,0.75)] sm:p-9"
            >
              <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[#FFB347]/20 blur-2xl" />
              <div className="relative mb-5 inline-flex items-center gap-2 rounded-full bg-[#FF7A00]/25 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFB347] ring-1 ring-[#FF7A00]/35">
                <Store className="size-3.5" />
                For sellers
              </div>
              <h3 className="relative font-display text-2xl font-bold">
                List products & receive buyer inquiries
              </h3>
              <ul className="relative mt-6 space-y-4 text-sm leading-relaxed text-white/80">
                {[
                  "Complete GST / business verification and get a trusted supplier badge.",
                  "List wholesale products with photos, MOQ, and pricing.",
                  "Receive RFQs from buyers in India and overseas — reply from one inbox.",
                  "Start from ₹99/month — or unlock ₹1/month with a soft-launch coupon.",
                ].map((line) => (
                  <li key={line} className="flex gap-3">
                    <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-[#FFB347]/25 text-[11px] font-bold text-[#FFB347]">
                      ✓
                    </span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                className="relative mt-8 inline-flex h-11 items-center rounded-xl bg-[#FF7A00] px-5 text-sm font-bold text-white shadow-[0_12px_30px_-12px_rgba(255,122,0,0.9)] transition hover:bg-[#E56D00]"
              >
                Start seller plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
              Platform features
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
              What buyers & sellers get on Karm Baba
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A6478] sm:text-lg">
              During soft launch, both sides get full access to our core B2B tools —
              built for sourcing and selling wholesale.
            </p>
          </div>

          <div className="mt-14 grid gap-6 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-[#1a3354]/10 bg-white p-7 shadow-[0_24px_60px_-36px_rgba(11,27,51,0.4)] sm:p-8">
              <div className="mb-2 inline-flex rounded-full bg-[#FFF4E8] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#E56D00]">
                Buyers · free
              </div>
              <h3 className="font-display text-2xl font-bold text-[#0B1B33]">
                Source smarter. Pay nothing.
              </h3>
              <div className="mt-7 space-y-5">
                {[
                  {
                    icon: Store,
                    title: "Browse verified suppliers",
                    body: "Search products and suppliers across 50+ categories — only KYC-verified businesses appear.",
                  },
                  {
                    icon: MessageSquareQuote,
                    title: "Post RFQs free",
                    body: "Describe your requirement once — suppliers compete with quotes on price, MOQ, and delivery.",
                  },
                  {
                    icon: Truck,
                    title: "Trade with confidence",
                    body: "Supplier verification, RFQ history, and direct communication for transparent sourcing.",
                  },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4 rounded-xl border border-transparent p-2 transition hover:border-[#FF7A00]/15 hover:bg-[#FFF7EF]/70">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4E8] text-[#FF7A00] ring-1 ring-[#FF7A00]/15">
                      <f.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#0B1B33]">{f.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-[#5A6478]">{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-[#0B1B33]/15 bg-[#0B1B33] p-7 text-white shadow-[0_24px_60px_-30px_rgba(11,27,51,0.65)] sm:p-8">
              <div className="mb-2 inline-flex items-center gap-2 rounded-full bg-[#FF7A00]/20 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#FFB347]">
                <span className="relative text-white/50">
                  ₹99
                  <span className="absolute left-0 top-1/2 h-[2px] w-full bg-[#FF4D2E]" />
                </span>
                from ₹1/mo with coupon
              </div>
              <h3 className="font-display text-2xl font-bold">
                Sell wholesale. Grow faster.
              </h3>
              <div className="mt-7 space-y-5">
                {[
                  {
                    icon: Store,
                    title: "Up to 10 product listings",
                    body: "Showcase wholesale SKUs with photos, MOQ, and pricing — visible to buyers worldwide.",
                  },
                  {
                    icon: Inbox,
                    title: "Buyer inquiry inbox",
                    body: "Receive RFQs from importers, distributors, and retailers — reply from one dashboard.",
                  },
                  {
                    icon: BadgeCheck,
                    title: "Verified supplier badge",
                    body: "KYC-verified badge builds credibility with international buyers and procurement teams.",
                  },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4 rounded-xl border border-transparent p-2 transition hover:border-white/10 hover:bg-white/[0.04]">
                    <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FF7A00]/15 text-[#FFB347] ring-1 ring-[#FF7A00]/25">
                      <f.icon className="size-5" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">{f.title}</p>
                      <p className="mt-1 text-sm leading-relaxed text-white/65">{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="relative overflow-hidden border-y border-[#1a3354]/10 bg-[#F7F9FC] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-[#FFF4E8] to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
              Pricing
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
              Free for buyers · monthly plans for sellers
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#5A6478] sm:text-lg">
              Buyers always join free. Sellers get monthly platform access during
              soft launch — apply a coupon to unlock ₹1/month.
            </p>
          </div>

          <div className="mt-12 grid items-stretch gap-5 lg:grid-cols-3">
            <div className="rounded-[1.5rem] border border-[#1a3354]/10 bg-white p-7 shadow-[0_18px_40px_-30px_rgba(11,27,51,0.3)]">
              <p className="text-sm font-semibold text-[#5A6478]">Free</p>
              <p className="mt-3 font-display text-5xl font-extrabold text-[#0B1B33]">₹0</p>
              <p className="mt-1 text-sm text-[#5A6478]">Buyers · forever free</p>
              <div className="my-6 h-px bg-[#1a3354]/10" />
              <ul className="space-y-3 text-sm text-[#5A6478]">
                {["Browse verified suppliers", "Post RFQs free", "Direct seller chat"].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-[#FF7A00]">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative rounded-[1.5rem] border-2 border-[#FF7A00] bg-gradient-to-b from-[#FFF7EF] via-white to-white p-7 shadow-[0_30px_70px_-28px_rgba(255,122,0,0.55)] lg:-mt-3 lg:mb-[-0.75rem] lg:pb-8">
              <span className="absolute -top-3 left-6 rounded-full bg-[#FF7A00] px-3 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-lg">
                Soft launch
              </span>
              <p className="text-sm font-semibold text-[#E56D00]">Monthly seller plan</p>
              <div className="mt-3 flex items-end gap-3">
                <span className="relative text-2xl font-bold text-[#5A6478]">
                  ₹99
                  <span className="absolute left-0 top-1/2 h-[3px] w-full bg-[#FF4D2E]" />
                </span>
                <span className="font-display text-6xl font-extrabold text-[#0B1B33]">₹1</span>
                <span className="pb-2 text-sm font-semibold text-[#5A6478]">/month</span>
              </div>
              <p className="mt-2 text-xs text-[#5A6478]">
                ₹99/month standard · ₹1/month after coupon
              </p>
              <div className="my-6 h-px bg-[#FF7A00]/20" />
              <ul className="space-y-3 text-sm text-[#0B1B33]">
                {[
                  "10 product listings",
                  "Buyer inquiry inbox",
                  "Verified supplier badge",
                  "RFQ CRM & share card",
                  "Priority onboarding",
                ].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-[#FF7A00]">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-xl bg-[#FF7A00] text-sm font-bold text-white shadow-[0_14px_30px_-12px_rgba(255,122,0,0.85)] transition hover:bg-[#E56D00]"
              >
                Claim soft-launch price
              </a>
            </div>

            <div className="rounded-[1.5rem] border border-[#1a3354]/20 bg-[#0B1B33] p-7 text-white shadow-[0_18px_40px_-28px_rgba(11,27,51,0.55)]">
              <p className="text-sm font-semibold text-white/70">Pro Trade</p>
              <p className="mt-3 font-display text-5xl font-extrabold">₹14,999</p>
              <p className="mt-1 text-sm text-white/55">/month</p>
              <div className="my-6 h-px bg-white/10" />
              <ul className="space-y-3 text-sm text-white/75">
                {[
                  "Unlimited listings",
                  "100+ leads per month",
                  "Featured placement",
                  "Analytics dashboard",
                  "Dedicated account manager",
                ].map((t) => (
                  <li key={t} className="flex gap-2">
                    <span className="text-[#FFB347]">✓</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why join */}
      <section className="relative py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
            Why join during soft launch?
          </h2>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {[
              {
                n: "01",
                title: "For buyers",
                body: "Register free during soft launch. Get early access to verified suppliers, post RFQs, and build your sourcing network before the marketplace scales.",
              },
              {
                n: "02",
                title: "For sellers",
                body: "Be among the first verified suppliers on the platform. List products, get your shop live, and start receiving buyer inquiries from ₹99/month — or ₹1/month with coupon.",
              },
              {
                n: "03",
                title: "For overseas trade",
                body: "Buyers outside India can source from verified Indian manufacturers. Indian sellers can reach importers looking for factory-direct wholesale pricing.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="group relative overflow-hidden rounded-[1.5rem] border border-[#1a3354]/10 bg-white p-6 shadow-[0_18px_40px_-30px_rgba(11,27,51,0.35)] transition hover:-translate-y-1 hover:border-[#FF7A00]/25 hover:shadow-[0_28px_55px_-28px_rgba(255,122,0,0.35)]"
              >
                <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-[#FF7A00] to-[#FFB347] opacity-90" />
                <p className="font-display text-4xl font-extrabold text-[#FF7A00]/20 transition group-hover:text-[#FF7A00]/35">
                  {item.n}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0B1B33]">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#5A6478]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="relative overflow-hidden bg-[#EEF2F7] py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white to-transparent" />
        <div className="relative mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-center text-sm text-[#5A6478]">
            Soft-launch pricing, coupons, and onboarding — answered clearly.
          </p>
          <div className="mt-10 rounded-[1.5rem] border border-[#1a3354]/10 bg-white p-2 shadow-[0_24px_50px_-34px_rgba(11,27,51,0.4)] sm:p-4">
            <Accordion className="w-full">
              {faqs.map((item, i) => (
                <AccordionItem key={item.q} value={`faq-${i}`}>
                  <AccordionTrigger className="px-2 text-left font-semibold text-[#0B1B33] hover:no-underline sm:px-3">
                    {item.q}
                  </AccordionTrigger>
                  <AccordionContent className="px-2 text-[#5A6478] sm:px-3">
                    {item.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Signup */}
      <section id="signup" className="relative overflow-hidden py-20 sm:py-24">
        <div className="kb-mesh absolute inset-0 -z-10 opacity-95" />
        <div className="pointer-events-none absolute -right-16 top-16 h-72 w-72 rounded-full bg-[#FF7A00]/25 blur-3xl" />
        <div className="pointer-events-none absolute -left-20 bottom-10 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div className="text-white lg:pt-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              Join soft launch
            </p>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Join Karm Baba today
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-white/75">
              Buyers register free. Sellers start at ₹99/month — apply coupon for
              ₹1/month. Tell us who you are and our team will onboard you within
              24–48 hours.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFB347]">
                  Contact
                </p>
                <p className="mt-2 text-sm text-white/85">
                  +91 90349-75500 · +91 82782-70225
                  <br />
                  karm@karmbaba.com
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm">
                <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#FFB347]">
                  Head office
                </p>
                <p className="mt-2 text-sm text-white/85">
                  S-27, 3rd Floor, S Block
                  <br />
                  New Palam Vihar, Gurugram
                  <br />
                  Haryana – 122017, India
                </p>
              </div>
            </div>
          </div>
          <SignupForm />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#071324] py-10 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-5 px-4 sm:flex-row sm:items-center sm:px-6">
          <div className="flex items-center gap-3">
            <Image
              src="/assets/karm-baba-logo.png"
              alt="Karm Baba"
              width={100}
              height={32}
              className="h-7 w-auto brightness-0 invert"
            />
            <span className="text-sm text-white/55">
              B2B marketplace soft launch
            </span>
          </div>
          <p className="text-xs text-white/45">
            © {new Date().getFullYear()} Karm Baba Ventures Pvt. Ltd.
          </p>
        </div>
      </footer>
    </div>
  );
}
