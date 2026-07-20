"use client";

import { useEffect, useRef } from "react";

/**
 * ScrollReveal — uses IntersectionObserver to add `visible` class
 * to elements with reveal classes. Lightweight, no library needed.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -50px 0px" }
    );

    const els = root.querySelectorAll(".reveal, .reveal-left, .reveal-right, .reveal-scale");
    els.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return ref;
}

/**
 * useAnimeScroll — triggers anime.js animations as elements enter viewport.
 * Pass a config factory that receives the element and returns anime config.
 */
export function useAnimeScroll(
  selector: string,
  configFactory: (el: Element) => Record<string, unknown>
) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    let observer: IntersectionObserver;
    let cancelled = false;

    (async () => {
      const anime = (await import("animejs")).default;

      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !cancelled) {
              const el = entry.target;
              anime(configFactory(el));
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.15 }
      );

      root.querySelectorAll(selector).forEach((el) => observer.observe(el));
    })();

    return () => {
      cancelled = true;
      if (observer) observer.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return ref;
}
