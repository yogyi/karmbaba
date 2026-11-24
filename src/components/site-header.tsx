"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-white/10 bg-[#0B1B33]/90 backdrop-blur-xl"
          : "bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label="Karm Baba home">
          <Image
            src="/assets/karm-baba-logo.png"
            alt="Karm Baba"
            width={120}
            height={38}
            className="h-8 w-auto brightness-0 invert"
            priority
          />
        </a>
        <nav className="hidden items-center gap-7 text-sm font-medium text-white/75 md:flex">
          <a href="#for-buyers" className="transition hover:text-white">
            For Buyers
          </a>
          <a href="#for-sellers" className="transition hover:text-white">
            For Sellers
          </a>
          <a href="#pricing" className="transition hover:text-white">
            Pricing
          </a>
          <a href="#faq" className="transition hover:text-white">
            FAQ
          </a>
        </nav>
        <div className="flex items-center gap-2">
          <a
            href="#signup"
            className="hidden rounded-lg px-3 py-2 text-sm font-medium text-white/85 transition hover:bg-white/10 hover:text-white sm:inline-flex"
          >
            Join as Buyer
          </a>
          <a
            href="#signup"
            className="inline-flex h-9 items-center rounded-lg bg-[#FF7A00] px-3 text-sm font-semibold text-white transition hover:bg-[#E56D00]"
          >
            Start ₹1 Plan
          </a>
        </div>
      </div>
    </header>
  );
}
