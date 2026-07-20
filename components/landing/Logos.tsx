"use client";

import { useScrollReveal } from "@/hooks/use-scroll";

const logos = ["NIMBUS", "QUANTA", "VERTEX", "HELIX", "ORBIT", "LUMEN", "PULSE", "APEX", "CORTEX", "STRATA"];

export default function Logos() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-16 border-y border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <p className="reveal text-center micro-cap text-surface-muted mb-10">
          Empresas que confiam na LinkedinPro
        </p>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-surface to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-surface to-transparent z-10 pointer-events-none" />
          <div className="flex gap-16 animate-marquee">
            {[...logos, ...logos].map((logo, i) => (
              <div key={i} className="flex-shrink-0 flex items-center gap-2 text-surface-muted hover:text-surface-secondary transition-colors">
                <div className="w-5 h-5 rounded border border-hairline-strong flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-sm bg-surface-muted" />
                </div>
                <span className="text-[16px] font-bold tracking-[0.05em] whitespace-nowrap">{logo}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
