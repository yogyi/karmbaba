"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function ParallaxScene() {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const layers = root.querySelectorAll<HTMLElement>("[data-parallax]");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.parallax || 20);
        gsap.to(layer, {
          y: depth,
          ease: "none",
          scrollTrigger: {
            trigger: root,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });

      gsap.to(root.querySelectorAll("[data-float]"), {
        y: "+=18",
        duration: 3.2,
        ease: "sine.inOut",
        yoyo: true,
        repeat: -1,
        stagger: 0.35,
      });
    }, root);

    const onMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 2;
      const y = (e.clientY / innerHeight - 0.5) * 2;
      layers.forEach((layer) => {
        const depth = Number(layer.dataset.depth || 12);
        gsap.to(layer, {
          x: x * depth,
          y: y * depth * 0.6,
          duration: 0.8,
          ease: "power3.out",
          overwrite: "auto",
        });
      });
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      ctx.revert();
    };
  }, []);

  return (
    <div ref={rootRef} className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div
        data-parallax="80"
        data-depth="28"
        data-float
        className="absolute -right-[12%] top-[8%] h-[420px] w-[420px] rounded-full bg-[radial-gradient(circle,rgba(255,122,0,0.45)_0%,rgba(255,122,0,0)_68%)] blur-2xl"
      />
      <div
        data-parallax="40"
        data-depth="16"
        data-float
        className="absolute -left-[10%] bottom-[5%] h-[340px] w-[340px] rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.18)_0%,rgba(255,255,255,0)_70%)] blur-2xl"
      />
      <div
        data-parallax="120"
        data-depth="40"
        className="absolute left-[42%] top-[18%] h-40 w-40 rounded-full border border-white/15 bg-white/5 backdrop-blur-sm"
      />
      <div
        data-parallax="60"
        data-depth="22"
        data-float
        className="absolute right-[18%] bottom-[22%] h-24 w-24 rotate-12 rounded-2xl border border-[#FFB347]/35 bg-gradient-to-br from-[#FF7A00]/30 to-transparent"
      />
      <div
        data-parallax="30"
        data-depth="10"
        className="kb-grid-fade absolute inset-0 opacity-60"
      />
      <svg
        data-parallax="90"
        data-depth="18"
        className="absolute left-[8%] top-[28%] h-48 w-48 text-white/10"
        viewBox="0 0 200 200"
        fill="none"
      >
        <circle cx="100" cy="100" r="88" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="58" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <path d="M100 20v160M20 100h160" stroke="currentColor" strokeWidth="1" />
      </svg>
    </div>
  );
}
