"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Scroll-animation orchestrator. Sections stay server components and opt in
 * via data attributes; everything here is transform/opacity only:
 *
 * - data-reveal="up|fade|left|right"  fade/slide in once, on enter
 *   (+ data-reveal-delay="0.15", data-reveal-distance="48")
 * - data-reveal-stagger="0.08"        on a PARENT: staggers its children
 * - data-zoom                          on an <img>: zoom-parallax, scale
 *                                      1.22 -> 1 scrubbed while scrolling in
 * - data-parallax="10"                 vertical drift scrub; imgs get a base
 *                                      scale so the drift never shows edges
 * - data-count-to="15"                 counts 0 -> N when visible
 *   (+ data-count-suffix="+", data-count-decimals="1")
 *
 * Triggers are created only after the preloader finishes, so entrance
 * animations for anything near the first viewport actually play in front of
 * the user instead of completing behind the overlay.
 *
 * Reduced motion: no-op - SSR markup is fully visible without JS, so
 * skipping simply leaves the page static.
 */
export default function ScrollFX() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);

    let ctx: gsap.Context | null = null;
    let armed = false;

    const arm = () => {
      if (armed) return;
      armed = true;

      ctx = gsap.context(() => {
        document
          .querySelectorAll<HTMLElement>("[data-reveal]")
          .forEach((el) => {
            const raw = el.dataset.reveal ?? "";
            // Bare JSX data-reveal serializes to "true" - treat it as "up".
            const dir = ["fade", "left", "right"].includes(raw) ? raw : "up";
            const dist = parseFloat(el.dataset.revealDistance || "48");
            const from: gsap.TweenVars = { opacity: 0 };
            if (dir === "up") from.y = dist;
            if (dir === "left") from.x = -dist;
            if (dir === "right") from.x = dist;
            gsap.from(el, {
              ...from,
              duration: 1.1,
              delay: parseFloat(el.dataset.revealDelay || "0"),
              ease: "power3.out",
              scrollTrigger: { trigger: el, start: "top 85%", once: true },
            });
          });

        document
          .querySelectorAll<HTMLElement>("[data-reveal-stagger]")
          .forEach((group) => {
            gsap.from(Array.from(group.children), {
              opacity: 0,
              y: 44,
              duration: 1.0,
              ease: "power3.out",
              stagger: parseFloat(group.dataset.revealStagger || "0.08"),
              scrollTrigger: { trigger: group, start: "top 83%", once: true },
            });
          });

        document
          .querySelectorAll<HTMLElement>("img[data-zoom]")
          .forEach((img) => {
            gsap.fromTo(
              img,
              { scale: 1.22 },
              {
                scale: 1,
                ease: "none",
                scrollTrigger: {
                  trigger: img.parentElement ?? img,
                  start: "top bottom",
                  end: "center 40%",
                  scrub: true,
                },
              },
            );
          });

        document
          .querySelectorAll<HTMLElement>("[data-parallax]")
          .forEach((el) => {
            const amt = parseFloat(el.dataset.parallax || "10");
            // Images get a base scale so the drift never exposes card edges;
            // text/decorative elements drift as-is.
            const isImg = el.tagName === "IMG";
            gsap.fromTo(
              el,
              { yPercent: -amt, ...(isImg ? { scale: 1.14 } : {}) },
              {
                yPercent: amt,
                ...(isImg ? { scale: 1.14 } : {}),
                ease: "none",
                scrollTrigger: {
                  trigger: el.parentElement ?? el,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: true,
                },
              },
            );
          });

        document
          .querySelectorAll<HTMLElement>("[data-count-to]")
          .forEach((el) => {
            const to = parseFloat(el.dataset.countTo || "0");
            const decimals = parseInt(el.dataset.countDecimals || "0", 10);
            const suffix = el.dataset.countSuffix || "";
            const state = { v: 0 };
            gsap.to(state, {
              v: to,
              duration: 1.4,
              ease: "power2.out",
              scrollTrigger: { trigger: el, start: "top 90%", once: true },
              onUpdate: () => {
                el.textContent = state.v.toFixed(decimals) + suffix;
              },
            });
          });
      });
    };

    // Arm when the preloader hands over (or after a fallback delay if it
    // never fires, e.g. on the preview route the event comes from PreviewBoot).
    window.addEventListener("preloader:done", arm);
    const fallback = window.setTimeout(arm, 3500);

    // Image dimensions are reserved via width/height attrs, but refresh once
    // everything has truly loaded so trigger positions are exact.
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);

    return () => {
      window.removeEventListener("preloader:done", arm);
      window.clearTimeout(fallback);
      window.removeEventListener("load", onLoad);
      ctx?.revert();
    };
  }, []);

  return null;
}
