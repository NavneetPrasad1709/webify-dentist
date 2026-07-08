// Reference-counted page scroll lock shared by every overlay (Preloader,
// mobile menu, ...). body overflow:hidden alone does not stop Lenis (it
// scrolls the viewport programmatically), so the count is mirrored to Lenis
// via the lenis:stop/lenis:start events that SmoothScroll listens for.
// Ref-counting prevents one owner's unlock from stealing another's lock
// (e.g. the preloader finishing while the mobile menu is open).

declare global {
  interface Window {
    __lenisLockCount?: number;
    /** True while at least one lock is held — read by SmoothScroll on init. */
    __lenisLocked?: boolean;
  }
}

export function lockScroll(): void {
  const next = (window.__lenisLockCount ?? 0) + 1;
  window.__lenisLockCount = next;
  window.__lenisLocked = true;
  if (next === 1) {
    document.body.style.overflow = "hidden";
    window.dispatchEvent(new CustomEvent("lenis:stop"));
  }
}

export function unlockScroll(): void {
  const next = Math.max(0, (window.__lenisLockCount ?? 0) - 1);
  window.__lenisLockCount = next;
  window.__lenisLocked = next > 0;
  if (next === 0) {
    document.body.style.overflow = "";
    window.dispatchEvent(new CustomEvent("lenis:start"));
  }
}
