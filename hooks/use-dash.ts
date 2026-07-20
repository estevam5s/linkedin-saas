"use client";

import { useEffect, useRef } from "react";

/**
 * useDashAnimations — standard entrance animation for dashboard pages.
 * Staggers `.dash-card` elements in on mount.
 */
export function useDashAnimations() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const anime = (await import("animejs")).default;

      anime({
        targets: ".dash-card",
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 700,
        delay: anime.stagger(60, { start: 50 }),
        easing: "easeOutCubic",
      });

      anime({
        targets: ".progress-fill",
        width: ["0%", (el: Element) => el.getAttribute("data-width") || "0%"],
        duration: 1000,
        delay: anime.stagger(80, { start: 300 }),
        easing: "easeOutCubic",
      });
    })();

    return () => { cancelled = true; };
  }, []);

  return ref;
}
