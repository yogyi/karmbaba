"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

let registered = false;

function ensurePlugins() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger);
  registered = true;
}

export function useLandingMotion(rootSelector = "#top") {
  useEffect(() => {
    ensurePlugins();
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = document.querySelector(rootSelector);
    if (!root) return;

    const ctx = gsap.context(() => {
      const hero = gsap.timeline({ defaults: { ease: "power3.out" } });
      hero
        .from("[data-hero='brand']", { y: 28, opacity: 0, duration: 0.7 })
        .from(
          "[data-hero='line']",
          { y: 40, opacity: 0, duration: 0.75, stagger: 0.08 },
          "-=0.35",
        )
        .from("[data-hero='sub']", { y: 24, opacity: 0, duration: 0.6 }, "-=0.4")
        .from("[data-hero='price']", { scale: 0.92, opacity: 0, duration: 0.7 }, "-=0.35")
        .from(
          "[data-hero='cta']",
          { y: 20, opacity: 0, duration: 0.55, stagger: 0.08 },
          "-=0.35",
        )
        .from(
          "[data-hero='perk']",
          { y: 16, opacity: 0, duration: 0.45, stagger: 0.06 },
          "-=0.3",
        );

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 48,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        const kids = group.querySelectorAll("[data-stagger-item]");
        gsap.from(kids, {
          y: 36,
          opacity: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: group,
            start: "top 80%",
          },
        });
      });

      gsap.to("[data-marquee]", {
        xPercent: -50,
        ease: "none",
        duration: 28,
        repeat: -1,
      });

      const featured = document.querySelector("[data-featured-plan]");
      if (featured) {
        gsap.fromTo(
          featured,
          { y: 30, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: {
              trigger: featured,
              start: "top 85%",
            },
          },
        );
      }

      gsap.to("[data-glow-orbit]", {
        rotate: 360,
        duration: 40,
        ease: "none",
        repeat: -1,
      });
    }, root);

    return () => ctx.revert();
  }, [rootSelector]);
}
