"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

type PriceStrikeProps = {
  className?: string;
  size?: "hero" | "inline" | "card";
  offerActive?: boolean;
};

export function PriceStrike({
  className,
  size = "hero",
  offerActive = true,
}: PriceStrikeProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const slash = root.querySelector<HTMLElement>("[data-slash]");
    const neu = root.querySelector<HTMLElement>("[data-new-price]");
    const badge = root.querySelector<HTMLElement>("[data-offer-badge]");

    const tl = gsap.timeline({ delay: 0.45 });
    tl.fromTo(
      slash,
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 1, duration: 0.55, ease: "power3.inOut", transformOrigin: "left center" },
    )
      .fromTo(
        neu,
        { scale: 0.85, opacity: 0.4, y: 10 },
        { scale: 1, opacity: 1, y: 0, duration: 0.65, ease: "back.out(1.6)" },
        "-=0.2",
      )
      .fromTo(
        badge,
        { y: 8, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, ease: "power2.out" },
        "-=0.25",
      );

    return () => {
      tl.kill();
    };
  }, []);

  const sizes = {
    hero: {
      old: "text-4xl sm:text-5xl md:text-6xl",
      neu: "text-5xl sm:text-6xl md:text-7xl",
      unit: "text-base sm:text-lg",
    },
    inline: {
      old: "text-2xl",
      neu: "text-3xl",
      unit: "text-sm",
    },
    card: {
      old: "text-3xl",
      neu: "text-4xl sm:text-5xl",
      unit: "text-sm",
    },
  }[size];

  return (
    <div ref={rootRef} className={cn("inline-flex flex-col items-start gap-2", className)}>
      <div className="flex flex-wrap items-end gap-3 sm:gap-4">
        <span
          className={cn(
            "relative font-display font-extrabold tracking-tight text-white/45",
            sizes.old,
          )}
        >
          ₹99
          <span
            data-slash
            aria-hidden
            className="pointer-events-none absolute left-[-6%] top-1/2 h-[3px] w-[112%] origin-left rounded-full bg-[#FF4D2E] opacity-0 shadow-[0_0_14px_rgba(255,77,46,0.85)]"
          />
        </span>
        <span className="flex items-baseline gap-1.5">
          <span
            data-new-price
            className={cn(
              "font-display font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#FFB347] via-[#FF7A00] to-[#FF3D00]",
              sizes.neu,
            )}
          >
            ₹{offerActive ? "1" : "99"}
          </span>
          <span className={cn("font-semibold text-white/70", sizes.unit)}>
            /month
          </span>
        </span>
      </div>
      {offerActive && (
        <span
          data-offer-badge
          className="inline-flex items-center gap-2 rounded-md bg-[#FF7A00]/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFB347] ring-1 ring-[#FF7A00]/35 opacity-0"
        >
          Special offer · apply coupon at checkout
        </span>
      )}
    </div>
  );
}
