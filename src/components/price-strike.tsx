"use client";

import { useEffect, useState } from "react";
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
  const [cut, setCut] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setCut(true), 600);
    return () => window.clearTimeout(t);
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
    <div className={cn("inline-flex flex-col items-start gap-1", className)}>
      <div className="flex flex-wrap items-end gap-3 sm:gap-4">
        <span
          className={cn(
            "relative font-display font-extrabold tracking-tight text-white/45",
            sizes.old,
          )}
        >
          ₹99
          <span
            aria-hidden
            className={cn(
              "pointer-events-none absolute left-[-6%] top-1/2 h-[3px] origin-left rounded-full bg-[#FF4D2E] shadow-[0_0_12px_rgba(255,77,46,0.8)] transition-all duration-700 ease-out",
              cut ? "w-[112%] opacity-100" : "w-0 opacity-0",
            )}
          />
        </span>
        <span className="flex items-baseline gap-1.5">
          <span
            className={cn(
              "font-display font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-[#FFB347] via-[#FF7A00] to-[#FF3D00]",
              sizes.neu,
              cut ? "animate-price-pop" : "opacity-70 scale-95",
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
        <span className="inline-flex items-center gap-2 rounded-md bg-[#FF7A00]/15 px-2.5 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#FFB347] ring-1 ring-[#FF7A00]/35">
          Special offer · apply coupon at checkout
        </span>
      )}
    </div>
  );
}
