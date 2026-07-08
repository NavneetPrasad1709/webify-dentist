"use client";

import { useEffect } from "react";

// Used only by /preview: there is no Preloader on that route, so fire the
// reveal event immediately to make the Hero visible for screenshots.
export default function PreviewBoot() {
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("preloader:done"));
  }, []);
  return null;
}
