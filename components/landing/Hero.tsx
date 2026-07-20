"use client";

import { useEffect, useRef } from "react";
import {
  ArrowRight,
  TrendingUp,
  Eye,
  Target,
  CheckCircle2,
  Activity,
  Sparkles,
  Zap,
} from "lucide-react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const mockupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      const anime = (await import("animejs")).default;

      // Staggered entrance — badge, title, subtitle, CTAs
      anime({
        targets: ".hero-enter",
        opacity: [0, 1],
        translateY: [24, 0],
        duration: 900,
        delay: anime.stagger(120, { start: 200 }),
        easing: "easeOutCubic",
      });

      // Mockup rises with slight scale
      anime({
        targets: ".hero-mockup",
        opacity: [0, 1],
        translateY: [60, 0],
        scale: [0.96, 1],
        duration: 1200,
        delay: 700,
        easing: "easeOutCubic",
      });

      // Floating cards stagger in
      anime({
        targets: ".hero-float",
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800,
        delay: anime.stagger(150, { start: 1100 }),
        easing: "easeOutCubic",
      });

      // Continuous float loops
      anime({
        targets: ".float-1",
        translateY: [0, -10],
        duration: 4000,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
      });
      anime({
        targets: ".float-2",
        translateY: [0, -14],
        duration: 5000,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
      });
      anime({
        targets: ".float-3",
        translateY: [0, -8],
        duration: 4500,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
      });

      // Subtle glow pulse
      anime({
        targets: ".hero-glow",
        opacity: [0.2, 0.4],
        scale: [0.95, 1.05],
        duration: 5000,
        direction: "alternate",
        loop: true,
        easing: "easeInOutSine",
      });

      // Scan line on mockup
      anime({
        targets: ".mockup-scan",
        translateY: ["0%", "100%"],
        duration: 3000,
        delay: 1500,
        easing: "easeInOutSine",
      });
    })();

    return () => { cancelled = true; };
  }, []);

  // Parallax on scroll
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const mockup = mockupRef.current;
      if (mockup && y < 900) {
        mockup.style.transform = `translateY(${y * 0.08}px)`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-start pt-24 lg:pt-28 pb-20 overflow-hidden noise"
    >
      {/* Background — subtle radial glow, no gradients on type */}
      <div className="hero-glow absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#0a66c2]/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-[#0a66c2]/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Grid overlay with radial fade */}
      <div className="absolute inset-0 grid-overlay mask-radial pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 w-full">
        {/* Badge — micro-cap eyebrow */}
        <div className="hero-enter flex justify-center mb-8 opacity-0">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-hairline-strong text-surface-secondary micro-cap">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0a66c2] animate-pulse-soft" />
            Plataforma de IA para LinkedIn
          </div>
        </div>

        {/* Title — uppercase, tight leading, wide tracking */}
        <h1 className="hero-enter display-xxl text-center text-surface mb-6 opacity-0">
          Transforme seu perfil<br />
          <span className="text-surface-muted">em oportunidades</span>
        </h1>

        {/* Subtitle */}
        <p className="hero-enter body-lg text-center text-surface-secondary max-w-xl mx-auto mb-10 opacity-0">
          A plataforma que analisa, otimiza e potencializa seu LinkedIn.
          Aumente seu SSI, fortaleça sua marca pessoal e multiplique oportunidades.
        </p>

        {/* CTAs — single ghost pill + text link */}
        <div className="hero-enter flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 opacity-0">
          <a href="#cta" className="btn-ghost-pill group">
            Começar análise grátis
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </a>
          <a href="#dashboard" className="button-cap text-surface-muted hover:text-surface transition-colors">
            Ver demonstração →
          </a>
        </div>

        {/* Mockup — browser frame with dashboard */}
        <div ref={mockupRef} className="hero-mockup relative max-w-5xl mx-auto opacity-0">
          <div
            className="relative rounded-lg overflow-hidden border border-hairline bg-surface-soft"
            style={{ transform: "perspective(2000px) rotateX(6deg) rotateY(-1deg)" }}
          >
            {/* Browser bar */}
            <div className="flex items-center gap-2 px-4 py-2.5 border-b border-hairline">
              <div className="flex gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2f]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2f]" />
                <div className="w-2.5 h-2.5 rounded-full bg-[#2a2a2f]" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="px-3 py-1 rounded bg-surface-card text-[10px] text-surface-muted font-mono">
                  app.linkedinpro.app/dashboard
                </div>
              </div>
            </div>

            {/* Dashboard content */}
            <div className="p-5 lg:p-6">
              <div className="grid grid-cols-12 gap-3">
                {/* Sidebar mini */}
                <div className="col-span-3 hidden lg:flex flex-col gap-1">
                  <div className="flex items-center gap-2 px-2.5 py-1.5 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20">
                    <Activity className="w-3 h-3 text-[#0a66c2]" />
                    <span className="text-[10px] text-surface font-medium">Dashboard</span>
                  </div>
                  {["Score", "SSI", "Sugestões", "Checklist"].map((item) => (
                    <div key={item} className="flex items-center gap-2 px-2.5 py-1.5 rounded hover:bg-[var(--glass-bg)]">
                      <div className="w-1 h-1 rounded-full bg-surface-muted" />
                      <span className="text-[10px] text-surface-muted">{item}</span>
                    </div>
                  ))}
                </div>

                {/* Main */}
                <div className="col-span-12 lg:col-span-9 space-y-3">
                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { icon: TrendingUp, label: "Score", value: "87", suffix: "/100", trend: "+12" },
                      { icon: Eye, label: "Views", value: "2.4k", trend: "+34%" },
                      { icon: Target, label: "SSI", value: "72", suffix: "/100", trend: "+8" },
                    ].map((s) => (
                      <div key={s.label} className="glass rounded-lg p-3">
                        <div className="flex items-center justify-between mb-1.5">
                          <s.icon className="w-3.5 h-3.5 text-[#0a66c2]" />
                          <span className="text-[9px] text-emerald-400 font-medium">{s.trend}</span>
                        </div>
                        <div className="text-[17px] font-bold text-surface">
                          {s.value}<span className="text-[10px] text-surface-muted font-normal">{s.suffix}</span>
                        </div>
                        <div className="text-[9px] text-surface-muted">{s.label}</div>
                      </div>
                    ))}
                  </div>

                  {/* Chart + ring */}
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="col-span-2 glass rounded-lg p-3.5">
                      <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[10px] text-surface-secondary font-medium">Evolução do Score</span>
                        <span className="text-[9px] text-surface-muted">30 dias</span>
                      </div>
                      <div className="flex items-end gap-1 h-16">
                        {[40, 55, 48, 62, 58, 70, 65, 78, 72, 85, 80, 87].map((h, i) => (
                          <div key={i} className="flex-1 rounded-t bg-[#0a66c2]/60" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                    <div className="glass rounded-lg p-3.5 flex flex-col items-center justify-center">
                      <span className="text-[9px] text-surface-muted mb-1.5">Score</span>
                      <div className="relative w-14 h-14 score-ring-87 rounded-full flex items-center justify-center">
                        <div className="absolute inset-1 rounded-full bg-surface-soft flex items-center justify-center">
                          <span className="text-[16px] font-bold text-surface">87</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="glass rounded-lg p-3.5">
                    <div className="flex items-center gap-2 mb-2">
                      <Zap className="w-3 h-3 text-[#0a66c2]" />
                      <span className="text-[10px] text-surface-secondary font-medium">Sugestões da IA</span>
                    </div>
                    <div className="space-y-1.5">
                      {[
                        "Otimize sua headline com palavras-chave de alto impacto",
                        "Adicione 3 competências estratégicas ao seu perfil",
                        "Complete o resumo para +23% de visibilidade",
                      ].map((r) => (
                        <div key={r} className="flex items-start gap-1.5">
                          <CheckCircle2 className="w-2.5 h-2.5 text-[#0a66c2] mt-0.5 flex-shrink-0" />
                          <span className="text-[10px] text-surface-muted">{r}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Scan line effect */}
            <div className="mockup-scan absolute left-0 right-0 top-0 h-px bg-gradient-to-r from-transparent via-[#0a66c2]/40 to-transparent pointer-events-none" />
          </div>

          {/* Floating cards */}
          <div className="hero-float float-1 absolute -top-5 -left-3 lg:-left-10 opacity-0 hidden sm:block">
            <div className="glass rounded-lg p-3 w-40">
              <div className="flex items-center gap-2 mb-1">
                <div className="w-5 h-5 rounded-full bg-[#0a66c2]/15 flex items-center justify-center">
                  <TrendingUp className="w-2.5 h-2.5 text-[#0a66c2]" />
                </div>
                <span className="text-[9px] text-surface-secondary">SSI Score</span>
              </div>
              <div className="text-[18px] font-bold text-surface">+47%</div>
              <div className="text-[8px] text-surface-muted">crescimento mensal</div>
            </div>
          </div>

          <div className="hero-float float-2 absolute -bottom-6 -right-3 lg:-right-10 opacity-0 hidden sm:block">
            <div className="accent-tint rounded-lg p-3 w-44">
              <div className="flex items-center gap-2 mb-1">
                <Sparkles className="w-2.5 h-2.5 text-[#0a66c2]" />
                <span className="text-[9px] text-surface-secondary">IA Sugestão</span>
              </div>
              <div className="text-[10px] text-surface-secondary leading-snug">
                "Headline com 5 palavras-chave estratégicas"
              </div>
            </div>
          </div>

          <div className="hero-float float-3 absolute top-1/2 -right-6 lg:-right-16 opacity-0 hidden lg:block">
            <div className="glass rounded-lg p-2.5 w-36">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[9px] text-surface-muted">Perfil</span>
                <span className="text-[9px] text-[#0a66c2] font-bold">92%</span>
              </div>
              <div className="h-1 rounded-full bg-[var(--glass-bg)] overflow-hidden">
                <div className="h-full w-[92%] rounded-full bg-[#0a66c2] progress-bar" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
