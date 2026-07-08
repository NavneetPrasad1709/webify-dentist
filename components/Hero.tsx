"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * Hero - staged intro after the preloader (line-masked headline, photo
 * scale-in, staggered floating texts, slice-lines drawing in), then a
 * zoom-parallax on the photo while scrolling away. All transform/opacity.
 *
 * The three floating row texts sit on the photo band at lg; their vertical
 * centers align with the DOM slice-lines drawn inside the photo card.
 */
const ROWS: { label: string; top: string }[] = [
  { label: "Advanced Dentistry", top: "5.484%" },
  { label: "High Quality Equipment", top: "16.452%" },
  { label: "Friendly Staff", top: "27.419%" },
];

/** Thin white slice-lines inside the photo card, just under each text row. */
const SLICE_LINES: string[] = ["10.6%", "21.4%", "32.4%"];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const photoCardRef = useRef<HTMLDivElement>(null);
  const photoRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(section);

      if (!reduced) {
        // Initial states (SSR markup is fully visible; JS hides just-in-time).
        gsap.set(q("[data-hero-photo]"), { opacity: 0, scale: 1.06 });
        gsap.set(q("[data-hero-line]"), {
          scaleX: 0,
          transformOrigin: "left center",
        });
        gsap.set(q("[data-hero-row]"), { opacity: 0, y: 26 });
        gsap.set(q("[data-hero-copy]"), { opacity: 0, y: 22 });
        gsap.set(q("[data-hero-headline-line]"), { yPercent: 110 });
      }

      let played = reduced;
      const play = () => {
        if (played) return;
        played = true;
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.to(q("[data-hero-photo]"), { opacity: 1, scale: 1, duration: 1.1 })
          .to(
            q("[data-hero-headline-line]"),
            { yPercent: 0, duration: 1.0, ease: "power4.out", stagger: 0.12 },
            0.15,
          )
          .to(
            q("[data-hero-row]"),
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.1 },
            0.35,
          )
          .to(
            q("[data-hero-line]"),
            { scaleX: 1, duration: 0.9, ease: "power2.inOut", stagger: 0.1 },
            0.4,
          )
          .to(
            q("[data-hero-copy]"),
            { opacity: 1, y: 0, duration: 0.7, stagger: 0.08 },
            0.55,
          );
      };

      window.addEventListener("preloader:done", play);
      // Fallback: if the preloader never fires, reveal anyway.
      const fallback = window.setTimeout(play, 3000);

      // Zoom-parallax: the photo slowly zooms while the hero scrolls away.
      // Origin sits on the face so the zoom can never push it out of frame.
      if (!reduced && photoRef.current) {
        gsap.fromTo(
          photoRef.current,
          { scale: 1, transformOrigin: "50% 28%" },
          {
            scale: 1.07,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          },
        );
      }

      return () => {
        window.removeEventListener("preloader:done", play);
        window.clearTimeout(fallback);
      };
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Dental Care hero"
      className="relative flex w-full flex-col gap-7 px-[18px] pb-8 pt-[130px] lg:block lg:h-svh lg:min-h-[780px] lg:px-0 lg:pb-0 lg:pt-0"
    >
      {/* Floating row texts - centered column below lg; absolute band matching
          the photo's vertical span on lg */}
      <div className="flex flex-col items-center gap-3 lg:absolute lg:inset-x-0 lg:bottom-[25px] lg:top-[107px] lg:z-10 lg:block lg:gap-0">
        {ROWS.map((row) => (
          <p
            key={row.label}
            data-hero-row
            style={{ top: row.top }}
            className="max-w-full whitespace-nowrap text-[clamp(22px,6vw,28px)] font-medium tracking-[-0.01em] text-[#0a0a0a] lg:absolute lg:left-[50.2%] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:text-[clamp(24px,2.64vw,42px)]"
          >
            {row.label}
          </p>
        ))}
      </div>

      {/* Photo card - face-safe crop; slice-lines are DOM and draw in on load */}
      <div
        ref={photoCardRef}
        data-hero-photo
        className="relative aspect-[788/827] max-h-[70svh] w-full overflow-hidden rounded-[24px] lg:absolute lg:bottom-[25px] lg:right-[18px] lg:top-[107px] lg:aspect-auto lg:max-h-none lg:w-[min(62.6vw,calc((100svh-132px)*1.1))]"
      >
        <img
          ref={photoRef}
          src="/images/hero-woman.jpg"
          alt="Smiling woman with a bright, healthy smile in a white studio"
          width={1429}
          height={1500}
          fetchPriority="high"
          className="h-full w-full object-cover object-[center_28%]"
        />
        {SLICE_LINES.map((top) => (
          <span
            key={top}
            data-hero-line
            aria-hidden="true"
            style={{ top }}
            className="absolute left-0 hidden h-[6px] w-full bg-white lg:block"
          />
        ))}
        <span className="absolute bottom-[24px] right-[28px] text-[16px] font-medium text-[#3a3a3a]">
          Free Consultation
        </span>
      </div>

      {/* Paragraph + kicker + masked headline + CTA row: one bottom-anchored
          stack on lg, so the pieces can never overlap at any viewport height. */}
      <div className="contents lg:absolute lg:bottom-[36px] lg:left-[36px] lg:block">
        <p
          data-hero-copy
          className="text-[17px] leading-[1.55] text-[#1a1a1a] lg:mb-[clamp(28px,7vh,110px)] lg:pl-[3px] lg:text-[19px]"
        >
          We wish to provide professional dental
          <br />
          services
          <br />
          that match the current technologies
        </p>
        <p
          data-hero-copy
          className="mb-[14px] pl-[3px] text-[17px] text-[#1a1a1a] lg:text-[19px]"
        >
          Trusted Dentist in West New York
        </p>
        <h1 className="text-[clamp(58px,15vw,114px)] font-medium leading-[0.8] tracking-[-0.045em] text-[#050505] lg:text-[clamp(82px,10.4vw,154px)]">
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-headline-line className="block">
              Dental
            </span>
          </span>
          <span className="block overflow-hidden pb-[0.06em]">
            <span data-hero-headline-line className="block">
              Care
            </span>
          </span>
        </h1>
        <div data-hero-copy className="mt-[26px]">
          <div className="flex flex-wrap items-center gap-[18px]">
            <a
              href="#contact"
              className="flex h-[56px] items-center rounded-full bg-[#050505] px-[30px] text-[17px] font-medium text-white transition-transform duration-200 ease-out hover:scale-105"
            >
              Book Online
            </a>
            <a
              href="tel:+12015550117"
              className="flex items-center gap-[10px] text-[17px] font-medium text-[#1a1a1a] transition-colors duration-200 hover:text-[#b40008]"
            >
              <span className="flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#d8d6d9]">
                <svg
                  viewBox="0 0 16 16"
                  className="h-[15px] w-[15px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.4}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6.5 2.5c.4 1.5.4 2.5 0 3.5L5 7.5c.8 1.7 2 2.9 3.5 3.5l1.5-1.5c1-.4 2-.4 3.5 0v3c-.4 1-1.5 1.5-2.5 1.5C6.5 13.5 2.5 9.5 2.5 5c0-1 .5-2.1 1.5-2.5h2.5Z" />
                </svg>
              </span>
              (201) 555-0117
            </a>
          </div>
          {/* Trust line - inherits the data-hero-copy reveal from the parent */}
          <ul className="mt-[18px] flex flex-wrap gap-x-[22px] gap-y-[6px]">
            {["Same-day appointments", "Most PPO insurance accepted"].map(
              (item) => (
                <li
                  key={item}
                  className="flex items-center gap-[8px] text-[15px] text-[#555555]"
                >
                  <span className="flex h-[16px] w-[16px] shrink-0 items-center justify-center rounded-full border border-[#d8d6d9]">
                    <svg
                      viewBox="0 0 10 10"
                      className="h-[7px] w-[7px]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={1.5}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M1.5 5.3 4 7.5l4.5-5" />
                    </svg>
                  </span>
                  {item}
                </li>
              ),
            )}
          </ul>
        </div>
      </div>
    </section>
  );
}
