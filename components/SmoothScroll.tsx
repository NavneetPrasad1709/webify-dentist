"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    // Respect prefers-reduced-motion: keep native scrolling.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
      // Lenis drives anchor (#section) clicks itself - CSS smooth-scroll
      // would fight it frame-by-frame. Offset clears the fixed header.
      anchors: { offset: -112 },
    });

    // Keep ScrollTrigger's scrubbed animations phase-locked to Lenis:
    // update triggers exactly when Lenis emits a scroll tick, and drive
    // Lenis from GSAP's ticker so both share one rAF.
    lenis.on("scroll", ScrollTrigger.update);
    const raf = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    // The Preloader's effect runs before this one (child before parent), so
    // honor a lock it may have already requested.
    if (window.__lenisLocked) lenis.stop();

    const stop = () => lenis.stop();
    const start = () => lenis.start();
    window.addEventListener("lenis:stop", stop);
    window.addEventListener("lenis:start", start);

    return () => {
      window.removeEventListener("lenis:stop", stop);
      window.removeEventListener("lenis:start", start);
      gsap.ticker.remove(raf);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
