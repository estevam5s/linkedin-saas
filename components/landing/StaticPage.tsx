"use client";

import { useEffect, useRef } from "react";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";

interface StaticPageProps {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export default function StaticPage({ title, subtitle, children }: StaticPageProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const anime = (await import("animejs")).default;
      if (cancelled) return;
      anime({
        targets: ".page-enter",
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 800,
        delay: anime.stagger(100, { start: 200 }),
        easing: "easeOutCubic",
      });
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <main className="min-h-screen bg-surface">
      <Navbar />
      <div ref={ref} className="max-w-4xl mx-auto px-6 lg:px-8 pt-32 pb-20">
        <div className="page-enter opacity-0 mb-12">
          <span className="micro-cap text-[#0a66c2] mb-4 block">LinkedinPro</span>
          <h1 className="display-xl text-surface mb-4">{title}</h1>
          {subtitle && <p className="body-lg text-surface-secondary max-w-2xl">{subtitle}</p>}
        </div>
        <div className="page-enter opacity-0">{children}</div>
      </div>
      <Footer />
    </main>
  );
}
