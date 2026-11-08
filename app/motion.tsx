"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();

    media.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = gsap.timeline({ defaults: { duration: 0.65, ease: "power2.out" } });
      if (document.querySelector("[data-hero='badge']")) {
        hero
        .from("[data-hero='badge']", { opacity: 0, scale: 0.85 }, 0)
        .from("[data-hero='heading']", { opacity: 0, x: -30 }, 0.08)
        .from("[data-hero='subtitle']", { opacity: 0, x: 22 }, 0.18)
        .from("[data-hero='quote']", { opacity: 0, x: 28 }, 0.16);
      } else {
        hero.from("[data-hero]:not([data-hero='action']):not([data-hero='buttons'])", { opacity: 0, y: 18, stagger: 0.12 });
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          opacity: 0,
          y: 22,
          duration: 0.58,
          ease: "power2.out",
          clearProps: "opacity,transform",
          scrollTrigger: { trigger: element, start: "top 92%", once: true },
        });
      });
    });

    return () => media.revert();
  }, []);

  return null;
}
