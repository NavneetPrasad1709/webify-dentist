"use client";

import { useEffect, useId, useRef, useState } from "react";
import { lockScroll, unlockScroll } from "@/lib/scrollLock";

const NAV_LINKS: { label: string; href: string }[] = [
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Team", href: "#team" },
  { label: "Reviews", href: "#reviews" },
  { label: "FAQ", href: "#faq" },
];

/**
 * Header - fixed 112px frosted bar. Desktop: centered nav links + phone +
 * black "Book Online" pill. ≤lg: hamburger (animated to X) + compact "Book"
 * pill opening a full-screen sheet under the bar. While the sheet is open,
 * scrolling is frozen the same way Preloader does it: body overflow hidden
 * plus the lenis:stop/lenis:start events and the window.__lenisLocked flag
 * (the flag covers the case where Lenis mounts after the lock is taken).
 */
export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const sheetId = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Scrolled state: hairline shadow after 8px.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // While the sheet is open: hold the ref-counted scroll lock (shared with
  // the preloader, see lib/scrollLock.ts), make the page behind it inert so
  // Tab/screen readers can't wander into obscured content, move focus into
  // the sheet, and restore it to the toggle on close.
  useEffect(() => {
    if (!open) return;
    lockScroll();
    const main = document.querySelector("main");
    main?.setAttribute("inert", "");
    firstLinkRef.current?.focus();
    return () => {
      unlockScroll();
      main?.removeAttribute("inert");
      toggleRef.current?.focus();
    };
  }, [open]);

  // Escape closes; growing past lg closes (the sheet is lg:hidden, so keep
  // state in sync or the scroll lock would linger invisibly).
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e: MediaQueryListEvent) => {
      if (e.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 h-[112px] bg-white/60 backdrop-blur-md transition-shadow duration-200 ${
          scrolled ? "shadow-[0_1px_0_rgba(0,0,0,0.06)]" : ""
        }`}
      >
        <div className="relative flex h-full w-full items-center justify-between px-[18px]">
          {/* Logo - stacked DENTAL / HEALTH + tagline */}
          <a href="#top" aria-label="Dental Health home" className="block">
            <span className="block text-[26px] font-bold uppercase leading-[0.92] tracking-[-0.01em] text-[#111]">
              Dental
              <br />
              Health
            </span>
            <span className="mt-[6px] block text-[12px] leading-none text-[#767676]">
              quality healthcare
            </span>
          </a>

          {/* Desktop center nav - truly centered regardless of side widths */}
          <nav
            aria-label="Primary"
            className="absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-[28px] lg:flex"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="py-[12px] text-[16px] font-medium text-[#1a1a1a] decoration-1 underline-offset-[6px] transition-colors duration-200 hover:text-black hover:underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop right: phone + Book Online pill */}
          <div className="hidden items-center gap-[22px] lg:flex">
            <a
              href="tel:+12015550117"
              className="py-[12px] text-[16px] font-medium text-[#1a1a1a] transition-colors duration-200 hover:text-[#b40008]"
            >
              (201) 555-0117
            </a>
            <a
              href="#contact"
              className="flex h-[47px] items-center rounded-full bg-[#050505] px-[26px] text-[16px] font-medium text-white transition-transform duration-200 ease-out hover:scale-105"
            >
              Book Online
            </a>
          </div>

          {/* Mobile right: compact Book pill + hamburger */}
          <div className="flex items-center gap-[10px] lg:hidden">
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex h-[44px] items-center rounded-full bg-[#050505] px-[20px] text-[16px] font-medium text-white transition-transform duration-200 ease-out hover:scale-105"
            >
              Book
            </a>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={open}
              aria-controls={sheetId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((v) => !v)}
              className="flex h-[44px] w-[44px] items-center justify-center rounded-full"
            >
              <span aria-hidden="true" className="relative block h-[14px] w-[18px]">
                <span
                  className={`absolute left-0 top-0 h-[2px] w-full bg-[#111] transition-transform duration-200 ease-out ${
                    open ? "translate-y-[6px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`absolute left-0 top-[6px] h-[2px] w-full bg-[#111] transition-opacity duration-200 ease-out ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                />
                <span
                  className={`absolute left-0 top-[12px] h-[2px] w-full bg-[#111] transition-transform duration-200 ease-out ${
                    open ? "-translate-y-[6px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile menu - full-screen sheet under the header */}
      {open && (
        <div
          id={sheetId}
          data-lenis-prevent
          onClick={(e) => {
            if (e.target === e.currentTarget) setOpen(false);
          }}
          className="fixed inset-x-0 bottom-0 top-[112px] z-30 flex flex-col overflow-y-auto bg-[#fbfafb] lg:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col pt-[10px]">
            {NAV_LINKS.map((link, i) => (
              <a
                key={link.href}
                ref={i === 0 ? firstLinkRef : undefined}
                href={link.href}
                onClick={() => setOpen(false)}
                className="p-[18px] text-[29px] font-medium leading-none tracking-[-0.02em] text-[#050505]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="mt-auto flex flex-col gap-[14px] p-[18px] pb-[28px]">
            <a
              href="tel:+12015550117"
              onClick={() => setOpen(false)}
              className="py-[10px] text-[18px] font-medium text-[#1a1a1a]"
            >
              (201) 555-0117
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="flex h-[54px] items-center justify-center rounded-full bg-[#050505] text-[16px] font-medium text-white transition-transform duration-200 ease-out hover:scale-105"
            >
              Book Online
            </a>
          </div>
        </div>
      )}
    </>
  );
}
