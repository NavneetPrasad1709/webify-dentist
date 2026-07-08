"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

/**
 * Preloader - fixed overlay (#fbfafb) with a giant counter bottom-left
 * counting 0 -> 100 (GSAP power2.inOut, ~1.2s, integer snap). After a brief
 * hold the background fades out over 0.45s while the counter fades over 0.6s,
 * leaving a ghost of the number over the hero (ref frames f_006-f_009).
 * Dispatches `preloader:done` on window the moment the fade starts so the
 * hero can cross-fade in underneath. Unmounts (returns null) when finished.
 */
export default function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  // Strict-mode guard: effects run twice in dev; only start the timeline once.
  const startedRef = useRef(false);

  useEffect(() => {
    if (startedRef.current) return;
    startedRef.current = true;

    const rootEl = rootRef.current;
    const bgEl = bgRef.current;
    const counterEl = counterRef.current;
    if (!rootEl || !bgEl || !counterEl) return;

    // Reduced motion: skip the count entirely, reveal the page at once.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      window.dispatchEvent(new CustomEvent("preloader:done"));
      setDone(true);
      return;
    }

    // Ref-counted scroll lock, shared with the mobile menu (see
    // lib/scrollLock.ts) so neither owner can steal the other's lock.
    lockScroll();

    const progress = { value: 0 };

    const tl = gsap.timeline({
      onComplete: () => {
        unlockScroll();
        setDone(true);
      },
    });

    // 0 -> 100 count, snapped to integers.
    tl.to(progress, {
      value: 100,
      duration: 1.2,
      ease: "power2.inOut",
      snap: { value: 1 },
      onUpdate: () => {
        counterEl.textContent = String(Math.round(progress.value));
      },
    });

    // Brief hold on "100", then start the cross-fade.
    tl.addLabel("fade", "+=0.3");
    tl.add(() => {
      // Hero listens for this and fades in as one unit.
      window.dispatchEvent(new CustomEvent("preloader:done"));
      // Let the page underneath become interactive during the fade.
      rootEl.style.pointerEvents = "none";
    }, "fade");
    // Background fades faster than the counter -> counter "ghosts" over hero.
    tl.to(bgEl, { opacity: 0, duration: 0.45, ease: "power1.inOut" }, "fade");
    tl.to(counterEl, { opacity: 0, duration: 0.6, ease: "power1.inOut" }, "fade");

    // No cleanup that kills the timeline: in dev, strict mode runs
    // effect -> cleanup -> effect synchronously on mount; the ref guard above
    // skips the second run, so killing the tween here would freeze the intro.
    // The preloader lives for the whole page session until it unmounts itself.
  }, []);

  if (done) return null;

  return (
    <div ref={rootRef} aria-hidden="true" className="fixed inset-0 z-[100]">
      <div ref={bgRef} className="absolute inset-0 bg-[#fbfafb]" />
      <span
        ref={counterRef}
        className="absolute bottom-[36px] left-[45px] text-[clamp(90px,11.7vw,172px)] font-medium leading-[0.78] tracking-[-0.04em] text-[#050505] tabular-nums select-none"
      >
        0
      </span>
    </div>
  );
}
