"use client";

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
import { ParallaxScene } from "@/components/parallax-scene";
import { PriceStrike } from "@/components/price-strike";
import { SignupForm } from "@/components/signup-form";
import { SiteHeader } from "@/components/site-header";
import { useLandingMotion } from "@/components/use-landing-motion";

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
    a: "We're onboarding the first verified suppliers and buyers carefully. Soft launch lets early members shape the platform while we grow with quality — not inflated numbers.",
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

const marqueeItems = [
  "Textiles",
  "Electronics",
  "Agro",
  "Machinery",
  "Apparel",
  "Chemicals",
  "Packaging",
  "Auto Parts",
  "Jewellery",
  "Furniture",
];

export function LandingExperience() {
  useLandingMotion("#top");

  return (
    <div id="top" className="flex min-h-screen flex-col overflow-x-hidden">
      <SiteHeader />

      {/* Hero */}
      <section className="relative min-h-[100svh] overflow-hidden kb-mesh text-white">
        <ParallaxScene />
        <div
          data-glow-orbit
          className="pointer-events-none absolute left-1/2 top-1/2 h-[120vmax] w-[120vmax] -translate-x-1/2 -translate-y-1/2 opacity-30"
          style={{
            background:
              "conic-gradient(from 90deg, transparent 0deg, rgba(255,122,0,0.18) 40deg, transparent 90deg, rgba(255,179,71,0.12) 160deg, transparent 220deg)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-center px-4 pb-24 pt-28 sm:px-6">
          <div data-hero="brand" className="mb-7 flex items-center gap-3">
            <Image
              src="/assets/karm-baba-logo.png"
              alt="Karm Baba"
              width={180}
              height={56}
              className="h-11 w-auto brightness-0 invert drop-shadow-[0_8px_24px_rgba(255,122,0,0.35)] sm:h-14"
              priority
            />
            <span className="hidden h-9 w-px bg-white/20 sm:block" />
            <span className="inline-flex items-center gap-2 rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-white/85 ring-1 ring-white/15 backdrop-blur">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]" />
              Soft launch · B2B marketplace
            </span>
          </div>

          <h1 className="max-w-3xl font-display text-4xl font-extrabold leading-[1.04] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
            <span data-hero="line" className="block">
              List your products.
            </span>
            <span data-hero="line" className="block">
              Get real buyer leads.
            </span>
            <span
              data-hero="line"
              className="mt-1 block bg-gradient-to-r from-[#FFB347] via-[#FF7A00] to-[#FF4D00] bg-clip-text text-transparent"
            >
              Soft launch from ₹1/month.
            </span>
          </h1>

          <p
            data-hero="sub"
            className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg"
          >
            India&apos;s B2B wholesale marketplace connecting verified manufacturers
            with buyers across India and overseas. Buyers join free. Sellers
            list products and receive inquiries every month.
          </p>

          <div data-hero="price" className="mt-9">
            <PriceStrike />
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              data-hero="cta"
              href="#signup"
              className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-xl bg-[#FF7A00] px-7 text-sm font-bold text-white shadow-[0_16px_40px_-14px_rgba(255,122,0,0.95)] transition hover:bg-[#E56D00]"
            >
              <span className="absolute inset-0 translate-y-full bg-white/20 transition duration-500 group-hover:translate-y-0" />
              <span className="relative">Start seller plan</span>
            </a>
            <a
              data-hero="cta"
              href="#signup"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-white/25 bg-white/5 px-7 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/12"
            >
              Join as buyer — free
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/70">
            {[
              { icon: BadgeCheck, label: "10 product listings" },
              { icon: Inbox, label: "Buyer inquiry inbox" },
              { icon: ShieldCheck, label: "KYC verified badge + CRM" },
            ].map((item) => (
              <li key={item.label} data-hero="perk" className="flex items-center gap-2">
                <item.icon className="size-4 text-[#FFB347]" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t border-white/10 bg-black/20 py-3 backdrop-blur-md">
          <div className="flex w-max gap-10 whitespace-nowrap px-4 text-xs font-semibold uppercase tracking-[0.22em] text-white/55">
            <div data-marquee className="flex gap-10">
              {[...marqueeItems, ...marqueeItems].map((item, i) => (
                <span key={`${item}-${i}`} className="inline-flex items-center gap-3">
                  <span className="size-1.5 rounded-full bg-[#FF7A00]" />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Trust */}
      <section className="relative border-y border-[#1a3354]/10 bg-[#0B1B33] text-white">
        <div
          data-stagger
          className="mx-auto grid max-w-6xl grid-cols-2 gap-6 px-4 py-10 sm:grid-cols-4 sm:px-6"
        >
          {[
            { icon: ShieldCheck, label: "KYC verified suppliers" },
            { icon: Globe2, label: "Pan-India & global buyers" },
            { icon: Store, label: "Trusted B2B platform" },
            { icon: Zap, label: "Go live in 48 hours" },
          ].map((item) => (
            <div
              key={item.label}
              data-stagger-item
              className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/[0.03] px-3 py-3"
            >
              <item.icon className="size-5 text-[#FF7A00]" />
              <span className="text-sm font-medium text-white/85">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Honest */}
      <section className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
            Soft launch
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
            Built for real B2B trade — honestly
          </h2>
          <p className="mt-4 max-w-2xl text-[#5A6478]">
            We&apos;re growing our supplier and buyer network. No inflated numbers —
            just a platform designed for verified trade from day one.
          </p>
        </div>
        <div data-stagger className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            "Free buyer registration",
            "KYC verified suppliers only",
            "50+ product categories",
            "India & overseas trade",
          ].map((label) => (
            <div
              key={label}
              data-stagger-item
              className="border-l-2 border-[#FF7A00] bg-gradient-to-r from-[#FFF7EF] to-transparent py-3 pl-4 text-base font-semibold text-[#0B1B33]"
            >
              {label}
            </div>
          ))}
        </div>
      </section>

      {/* Two sides */}
      <section id="for-buyers" className="relative overflow-hidden bg-[#0B1B33] py-20 text-white sm:py-24">
        <div className="pointer-events-none absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#FF7A00]/10 blur-3xl" />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              How it works
            </p>
            <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              One platform. Two sides of trade.
            </h2>
            <p className="mt-4 max-w-2xl text-white/70">
              Whether you&apos;re sourcing wholesale products or selling to buyers —
              Karm Baba connects both sides with verification, RFQs, and direct
              communication.
            </p>
          </div>

          <div data-stagger className="mt-12 grid gap-8 lg:grid-cols-2">
            <div
              data-stagger-item
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm sm:p-8"
            >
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
                className="mt-6 inline-flex h-11 items-center rounded-lg border border-white/20 px-4 text-sm font-semibold transition hover:bg-white/10"
              >
                Join as buyer — free
              </a>
            </div>

            <div
              id="for-sellers"
              data-stagger-item
              className="rounded-2xl border border-[#FF7A00]/45 bg-gradient-to-br from-[#FF7A00]/20 via-[#FF7A00]/5 to-transparent p-6 shadow-[0_0_60px_-20px_rgba(255,122,0,0.55)] sm:p-8"
            >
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
                className="mt-6 inline-flex h-11 items-center rounded-lg bg-[#FF7A00] px-4 text-sm font-bold text-white transition hover:bg-[#E56D00]"
              >
                Start seller plan
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div data-reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
            Platform features
          </p>
          <h2 className="mt-2 max-w-2xl font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
            What buyers & sellers get on Karm Baba
          </h2>
          <p className="mt-4 max-w-2xl text-[#5A6478]">
            During soft launch, both sides get full access to our core B2B tools —
            built for sourcing and selling wholesale.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-2">
          <div data-reveal>
            <h3 className="font-display text-xl font-bold text-[#0B1B33]">
              Source smarter. Pay nothing.
            </h3>
            <div data-stagger className="mt-6 space-y-5">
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
                <div key={f.title} data-stagger-item className="flex gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#FFF4E8] text-[#FF7A00] shadow-[inset_0_0_0_1px_rgba(255,122,0,0.15)]">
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

          <div data-reveal>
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
            <div data-stagger className="mt-6 space-y-5">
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
                <div key={f.title} data-stagger-item className="flex gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-[#0B1B33] text-[#FFB347]">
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
      <section id="pricing" className="relative overflow-hidden border-y border-[#1a3354]/10 bg-white py-20 sm:py-24">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#FFF7EF] to-transparent" />
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
          <div data-reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FF7A00]">
              Pricing
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl">
              Free for buyers · monthly plans for sellers
            </h2>
            <p className="mt-4 max-w-2xl text-[#5A6478]">
              Buyers always join free. Sellers get monthly platform access during
              soft launch — apply a coupon to unlock ₹1/month.
            </p>
          </div>

          <div data-stagger className="mt-12 grid gap-6 lg:grid-cols-3 lg:items-stretch">
            <div
              data-stagger-item
              className="rounded-2xl border border-[#1a3354]/10 bg-[#F8FAFC] p-6"
            >
              <p className="text-sm font-semibold text-[#5A6478]">Free</p>
              <p className="mt-2 font-display text-4xl font-extrabold text-[#0B1B33]">₹0</p>
              <p className="text-sm text-[#5A6478]">Buyers · forever free</p>
              <ul className="mt-5 space-y-2 text-sm text-[#5A6478]">
                <li>Browse verified suppliers</li>
                <li>Post RFQs free</li>
                <li>Direct seller chat</li>
              </ul>
            </div>

            <div
              data-featured-plan
              data-stagger-item
              className="relative rounded-2xl border-2 border-[#FF7A00] bg-gradient-to-b from-[#FFF7EF] via-white to-white p-6 shadow-[0_28px_70px_-30px_rgba(255,122,0,0.7)] lg:-mt-4 lg:mb-[-1rem] lg:pb-8"
            >
              <span className="absolute -top-3 left-6 rounded-md bg-[#FF7A00] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white shadow-lg">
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
                className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-lg bg-[#FF7A00] text-sm font-bold text-white transition hover:bg-[#E56D00]"
              >
                Claim soft-launch price
              </a>
            </div>

            <div
              data-stagger-item
              className="rounded-2xl border border-[#1a3354]/10 bg-[#0B1B33] p-6 text-white"
            >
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
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <h2
          data-reveal
          className="font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-5xl"
        >
          Why join during soft launch?
        </h2>
        <div data-stagger className="mt-10 grid gap-6 md:grid-cols-3">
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
            <div
              key={item.title}
              data-stagger-item
              className="border-t-2 border-[#FF7A00] bg-gradient-to-b from-[#FFF7EF]/80 to-transparent pt-5"
            >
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
      <section id="faq" className="bg-[#EEF2F7] py-20 sm:py-24">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <h2
            data-reveal
            className="text-center font-display text-3xl font-extrabold tracking-tight text-[#0B1B33] sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <div data-reveal className="mt-10">
            <Accordion className="w-full">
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
        </div>
      </section>

      {/* Signup */}
      <section id="signup" className="relative overflow-hidden py-20 sm:py-24">
        <div className="kb-mesh absolute inset-0 -z-10 opacity-95" />
        <div className="pointer-events-none absolute -right-16 top-10 h-72 w-72 rounded-full bg-[#FF7A00]/25 blur-3xl" />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.05fr] lg:items-start">
          <div data-reveal className="text-white lg:pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#FFB347]">
              Join soft launch
            </p>
            <h2 className="mt-2 font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              Join Karm Baba today
            </h2>
            <p className="mt-4 max-w-md text-white/75">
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
          <div data-reveal>
            <SignupForm />
          </div>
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
