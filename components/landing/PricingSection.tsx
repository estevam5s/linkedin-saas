"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight, Sparkles, Zap, Crown } from "lucide-react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/use-scroll";

const plans = [
  {
    name: "Free",
    icon: Sparkles,
    price: "R$ 0",
    period: "/mês",
    desc: "Perfeito para começar",
    features: [
      "Análise completa do perfil",
      "Score profissional",
      "1 sugestão de IA por dia",
      "Checklist básico",
    ],
    cta: "Começar grátis",
    href: "/login",
    highlighted: false,
  },
  {
    name: "Pro",
    icon: Zap,
    price: "R$ 49",
    period: "/mês",
    desc: "Para profissionais sérios",
    features: [
      "Tudo do plano Free",
      "Sugestões ilimitadas de IA",
      "IA para Headline, Resumo e Experiências",
      "Análise completa do SSI",
      "Comparação com perfis referência",
      "Monitoramento contínuo",
    ],
    cta: "Assinar Pro",
    href: "/login",
    highlighted: true,
  },
  {
    name: "Business",
    icon: Crown,
    price: "R$ 149",
    period: "/mês",
    desc: "Para equipes e empresas",
    features: [
      "Tudo do plano Pro",
      "IA para Posts e Mensagens",
      "Múltiplos perfis (até 10)",
      "Dashboard de equipe",
      "API de integração",
      "Suporte prioritário",
    ],
    cta: "Falar com vendas",
    href: "/login",
    highlighted: false,
  },
];

export default function PricingSection() {
  const ref = useScrollReveal<HTMLDivElement>();
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const anime = (await import("animejs")).default;
      if (cancelled) return;
      anime({
        targets: ".price-card",
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 800,
        delay: anime.stagger(120, { start: 300 }),
        easing: "easeOutCubic",
      });
    })();
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="precos" ref={ref} className="relative py-24 lg:py-32 border-t border-hairline">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[400px] bg-[#0a66c2]/6 rounded-full blur-[140px] pointer-events-none" />
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">Preços</span>
          <h2 className="display-xl text-surface mb-4">
            Escolha seu <span className="text-surface-muted">plano</span>
          </h2>
          <p className="body-lg text-surface-secondary max-w-xl mx-auto">
            Comece grátis. Faça upgrade quando precisar. Cancele quando quiser.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <div
              key={plan.name}
              className={`price-card relative rounded-lg p-8 opacity-0 transition-all duration-500 ${
                plan.highlighted
                  ? "border border-[#0a66c2]/40 bg-[#0a66c2]/5"
                  : "glass"
              } ${hoveredCard === i ? "scale-[1.02] -translate-y-1" : ""}`}
              onMouseEnter={() => setHoveredCard(i)}
              onMouseLeave={() => setHoveredCard(null)}
            >
              {plan.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-[#0a66c2] text-white text-[10px] font-bold uppercase tracking-wider">
                  Mais popular
                </div>
              )}

              <div className="flex items-center gap-3 mb-5">
                <div className={`w-10 h-10 rounded flex items-center justify-center ${plan.highlighted ? "bg-[#0a66c2]/15 border border-[#0a66c2]/30" : "glass"}`}>
                  <plan.icon className={`w-5 h-5 ${plan.highlighted ? "text-[#0a66c2]" : "text-surface-secondary"}`} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-[16px] font-semibold text-surface">{plan.name}</h3>
                  <p className="text-[12px] text-surface-muted">{plan.desc}</p>
                </div>
              </div>

              <div className="mb-6">
                <span className="text-[40px] font-bold text-surface">{plan.price}</span>
                <span className="text-[14px] text-surface-muted">{plan.period}</span>
              </div>

              <Link
                href={plan.href}
                className={`block text-center mb-6 transition-all duration-300 ${
                  plan.highlighted
                    ? "bg-[#0a66c2] text-white hover:bg-[#1a8cf0] py-3 rounded-full text-[13px] font-bold uppercase tracking-wider"
                    : "btn-ghost-pill w-full"
                }`}
              >
                {plan.cta}
              </Link>

              <div className="space-y-2.5">
                {plan.features.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-2.5">
                    <Check className={`w-4 h-4 flex-shrink-0 mt-0.5 ${plan.highlighted ? "text-[#0a66c2]" : "text-surface-muted"}`} strokeWidth={2.5} />
                    <span className="text-[13px] text-surface-secondary">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="reveal text-center mt-10">
          <Link href="/precos" className="button-cap text-surface-muted hover:text-surface transition-colors">
            Ver todos os recursos →
          </Link>
        </div>
      </div>
    </section>
  );
}
