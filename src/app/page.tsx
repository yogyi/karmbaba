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
      <section className="border-y border-[#1a3354]/10 bg-[#0B1B33] text-white">
        <div className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-8 sm:grid-cols-4 sm:px-6">
          {[
            { icon: ShieldCheck, label: "KYC verified suppliers" },
            { icon: Globe2, label: "Pan-India & global buyers" },
            { icon: Store, label: "Trusted B2B platform" },
            { icon: Zap, label: "Go live in 48 hours" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="size-5 text-[#FF7A00]" />
              <span className="text-sm font-medium text-white/85">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Honest positioning */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
          Soft launch
        </p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-4xl">
          Built for real B2B trade — honestly
        </h2>
        <p className="mt-3 max-w-2xl text-[#5A6478]">
          We’re growing our supplier and buyer network. No inflated numbers —
          just a platform designed for verified trade from day one.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Free buyer registration",
            "KYC verified suppliers only",
            "50+ product categories",
            "India & overseas trade",
          ].map((label) => (
            <div
              key={label}
              className="border-l-2 border-[#FF7A00] pl-4 text-base font-semibold text-[#0B1B33]"
            >
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Two sides */}
      <section id="for-buyers" className="bg-[#0B1B33] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
            How it works
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
            One platform. Two sides of trade.
          </h2>
          <p className="mt-3 max-w-2xl text-white/70">
            Whether you’re sourcing wholesale products or selling to buyers —
            Karm Baba connects both sides with verification, RFQs, and direct
            communication.
          </p>

          <div className="mt-10 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold">
                Source from verified Indian suppliers
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-white/75">
                {[
                  "Browse products across textiles, electronics, agro, machinery, and 50+ categories.",
                  "Post your requirement once — multiple verified suppliers can quote on your RFQ.",
                  "Every supplier is KYC-checked before they appear on the platform.",
                  "Compare prices, MOQ, and delivery terms — then trade directly.",
                ].map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-1 text-[#FF7A00]">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                className="mt-6 inline-flex h-11 items-center rounded-lg border border-white/20 px-4 text-sm font-semibold hover:bg-white/10"
              >
                Join as buyer — free
              </a>
            </div>

            <div id="for-sellers" className="rounded-2xl border border-[#FF7A00]/40 bg-gradient-to-br from-[#FF7A00]/15 to-transparent p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold">
                List products & receive buyer inquiries
              </h3>
              <ul className="mt-5 space-y-3 text-sm text-white/75">
                {[
                  "Complete GST / business verification and get a trusted supplier badge.",
                  "List wholesale products with photos, MOQ, and pricing.",
                  "Receive RFQs from buyers in India and overseas — reply from one inbox.",
                  "Start from ₹99/month — or unlock ₹1/month with a soft-launch coupon.",
                ].map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="mt-1 text-[#FFB347]">✓</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#signup"
                className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#FF7A00] px-4 text-sm font-bold text-white hover:bg-[#E56D00]"
              >
                Start seller plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
          Platform features
        </p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-4xl">
          What buyers & sellers get on Karm Baba
        </h2>
        <p className="mt-3 max-w-2xl text-[#5A6478]">
          During soft launch, both sides get full access to our core B2B tools —
          built for sourcing and selling wholesale.
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-2">
          <div>
            <h3 className="font-display text-xl font-bold text-[#0B1B33]">
              Source smarter. Pay nothing.
            </h3>
            <div className="mt-6 space-y-5">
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
                <div key={f.title} className="flex gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#FFF4E8] text-[#FF7A00]">
                    <f.icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B1B33]">{f.title}</p>
                    <p className="mt-1 text-sm text-[#5A6478]">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="mb-2 inline-flex items-center gap-2 text-sm font-semibold text-[#E56D00]">
              <span className="relative text-[#5A6478]">
                ₹99
                <span className="absolute left-0 top-1/2 h-[2px] w-full bg-[#FF4D2E]" />
              </span>
              from ₹1/month with coupon
            </div>
            <h3 className="font-display text-xl font-bold text-[#0B1B33]">
              Sell wholesale. Grow faster.
            </h3>
            <div className="mt-6 space-y-5">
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
                <div key={f.title} className="flex gap-4">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-[#0B1B33] text-[#FFB347]">
                    <f.icon className="size-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#0B1B33]">{f.title}</p>
                    <p className="mt-1 text-sm text-[#5A6478]">{f.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-y border-[#1a3354]/10 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
            Pricing
          </p>
          <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-4xl">
            Free for buyers · monthly plans for sellers
          </h2>
          <p className="mt-3 max-w-2xl text-[#5A6478]">
            Buyers always join free. Sellers get monthly platform access during
            soft launch — apply a coupon to unlock ₹1/month.
          </p>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-[#1a3354]/10 p-6">
              <p className="text-sm font-semibold text-[#5A6478]">Free</p>
              <p className="mt-2 font-display text-4xl font-extrabold text-[#0B1B33]">₹0</p>
              <p className="text-sm text-[#5A6478]">Buyers · forever free</p>
              <ul className="mt-5 space-y-2 text-sm text-[#5A6478]">
                <li>Browse verified suppliers</li>
                <li>Post RFQs free</li>
                <li>Direct seller chat</li>
              </ul>
            </div>

            <div className="relative rounded-2xl border-2 border-[#FF7A00] bg-gradient-to-b from-[#FFF7EF] to-white p-6 shadow-[0_20px_50px_-28px_rgba(255,122,0,0.55)]">
              <span className="absolute -top-3 left-6 rounded-md bg-[#FF7A00] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
                Soft launch
              </span>
              <p className="text-sm font-semibold text-[#E56D00]">Monthly seller plan</p>
              <div className="mt-2 flex items-end gap-3">
                <span className="relative text-2xl font-bold text-[#5A6478]">
                  ₹99
                  <span className="absolute left-0 top-1/2 h-[3px] w-full bg-[#FF4D2E]" />
                </span>
                <span className="font-display text-5xl font-extrabold text-[#0B1B33]">₹1</span>
                <span className="pb-1 text-sm font-semibold text-[#5A6478]">/month</span>
              </div>
              <p className="mt-1 text-xs text-[#5A6478]">
                ₹99/month standard · ₹1/month after coupon
              </p>
              <ul className="mt-5 space-y-2 text-sm text-[#0B1B33]">
                <li>10 product listings</li>
                <li>Buyer inquiry inbox</li>
                <li>Verified supplier badge</li>
                <li>RFQ CRM & share card</li>
                <li>Priority onboarding</li>
              </ul>
              <a
                href="#signup"
                className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#FF7A00] text-sm font-bold text-white hover:bg-[#E56D00]"
              >
                Claim soft-launch price
              </a>
            </div>

            <div className="rounded-2xl border border-[#1a3354]/10 bg-[#0B1B33] p-6 text-white">
              <p className="text-sm font-semibold text-white/70">Pro Trade</p>
              <p className="mt-2 font-display text-4xl font-extrabold">₹14,999</p>
              <p className="text-sm text-white/60">/month</p>
              <ul className="mt-5 space-y-2 text-sm text-white/75">
                <li>Unlimited listings</li>
                <li>100+ leads per month</li>
                <li>Featured placement</li>
                <li>Analytics dashboard</li>
                <li>Dedicated account manager</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Why join */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-4xl">
          Why join during soft launch?
        </h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              title: "For buyers",
              body: "Register free during soft launch. Get early access to verified suppliers, post RFQs, and build your sourcing network before the marketplace scales.",
            },
            {
              title: "For sellers",
              body: "Be among the first verified suppliers on the platform. List products, get your shop live, and start receiving buyer inquiries from ₹99/month — or ₹1/month with coupon.",
            },
            {
              title: "For overseas trade",
              body: "Buyers outside India can source from verified Indian manufacturers. Indian sellers can reach importers looking for factory-direct wholesale pricing.",
            },
          ].map((item) => (
            <div key={item.title} className="border-t-2 border-[#FF7A00] pt-5">
              <h3 className="font-display text-lg font-bold text-[#0B1B33]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5A6478]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="bg-[#EEF2F7] py-16 sm:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2 className="text-center font-display text-3xl font-extrabold tracking-tight text-[#0B1B33]">
            Frequently asked questions
          </h2>
          <Accordion className="mt-8 w-full">
            {faqs.map((item, i) => (
              <AccordionItem key={item.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-left font-semibold text-[#0B1B33]">
                  {item.q}
                </AccordionTrigger>
                <AccordionContent className="text-[#5A6478]">
                  {item.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Signup */}
      <section id="signup" className="relative overflow-hidden py-16 sm:py-20">
        <div className="kb-mesh absolute inset-0 -z-10 opacity-95" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div className="text-white lg:pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              Join soft launch
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
              Join Karm Baba today
            </h2>
            <p className="mt-3 max-w-md text-white/75">
              Buyers register free. Sellers start at ₹99/month — apply coupon for
              ₹1/month. Tell us who you are and our team will onboard you within
              24–48 hours.
            </p>
            <div className="mt-8 space-y-3 text-sm text-white/80">
              <p>
                <span className="font-semibold text-white">Contact</span>
                <br />
                +91 90349-75500 · +91 82782-70225
                <br />
                karm@karmbaba.com
              </p>
              <p>
                <span className="font-semibold text-white">Head office</span>
                <br />
                S-27, 3rd Floor, S Block
                <br />
                New Palam Vihar, Gurugram
                <br />
                Haryana – 122017, India
              </p>
            </div>
          </div>
          <SignupForm />
        </div>
      </section>

      <footer className="border-t border-white/10 bg-[#071324] py-8 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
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
