"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ArrowRight, Sparkles, Zap, Crown } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/landing/Navbar";
import Footer from "@/components/landing/Footer";
import { ThemeToggle } from "@/components/theme-toggle";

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
      "Monitoramento semanal",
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
      "Relatórios exportáveis",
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
      "IA para Recrutadores e SEO",
      "Múltiplos perfis (até 10)",
      "Dashboard de equipe",
      "API de integração",
      "Suporte prioritário",
      "Onboarding personalizado",
    ],
    cta: "Falar com vendas",
    href: "/login",
    highlighted: false,
  },
];

const faqs = [
  { q: "Posso cancelar quando quiser?", a: "Sim, sem fidelidade. Cancele com um clique e mantenha o acesso até o fim do período pago." },
  { q: "Como funciona o teste grátis?", a: "7 dias grátis no plano Pro, sem cartão de crédito. Cancele antes do 7º dia sem cobrança." },
  { q: "Preciso de cartão de crédito?", a: "Não para o plano Free nem para o teste de 7 dias do Pro. Apenas ao assinar." },
  { q: "Os planos incluem todas as funcionalidades de IA?", a: "O plano Pro inclui IA para Headline, Resumo e Experiências. O Business adiciona IA para Posts, Mensagens, Recrutadores e SEO." },
];

export default function PrecosPage() {
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const ref = useRef<HTMLDivElement>(null);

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

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.12 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

    return () => { cancelled = true; observer.disconnect(); };
  }, []);

  return (
    <div className="min-h-screen bg-surface">
      <Navbar />

      <section className="relative pt-32 pb-20 px-6 lg:px-8 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#0a66c2]/8 rounded-full blur-[140px] pointer-events-none" />

        <div ref={ref} className="max-w-7xl mx-auto relative">
          <div className="reveal text-center mb-12">
            <span className="micro-cap text-surface-muted mb-4 block">Preços</span>
            <h1 className="display-xl text-surface mb-4">
              Escolha seu <span className="text-surface-muted">plano</span>
            </h1>
            <p className="body-lg text-surface-secondary max-w-xl mx-auto mb-8">
              Comece grátis. Faça upgrade quando precisar. Cancele quando quiser.
            </p>

            <div className="inline-flex items-center gap-1 p-1 rounded-full border border-hairline bg-surface-soft">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-5 py-2 rounded-full text-[12px] font-bold tracking-wide uppercase transition-all ${billing === "monthly" ? "bg-surface text-surface-canvas" : "text-surface-muted"}`}
                style={billing === "monthly" ? { background: "var(--text-primary)", color: "var(--surface-canvas)" } : {}}
              >
                Mensal
              </button>
              <button
                onClick={() => setBilling("yearly")}
                className={`px-5 py-2 rounded-full text-[12px] font-bold tracking-wide uppercase transition-all ${billing === "yearly" ? "bg-surface text-surface-canvas" : "text-surface-muted"}`}
                style={billing === "yearly" ? { background: "var(--text-primary)", color: "var(--surface-canvas)" } : {}}
              >
                Anual <span className="text-[10px] text-emerald-400">-20%</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto">
            {plans.map((plan, i) => (
              <div
                key={plan.name}
                className={`price-card relative rounded-lg p-8 opacity-0 transition-all duration-500 ${
                  plan.highlighted ? "border border-[#0a66c2]/40 bg-[#0a66c2]/5" : "glass"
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
                  <span className="text-[40px] font-bold text-surface">
                    {billing === "yearly" && plan.price !== "R$ 0"
                      ? `R$ ${Math.round(parseInt(plan.price.replace("R$ ", "")) * 0.8)}`
                      : plan.price}
                  </span>
                  <span className="text-[14px] text-surface-muted">{plan.period}</span>
                  {billing === "yearly" && plan.price !== "R$ 0" && (
                    <p className="text-[11px] text-emerald-400 mt-1">Economize 20% no plano anual</p>
                  )}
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

          <div className="reveal max-w-2xl mx-auto mt-20">
            <h2 className="display-lg text-center text-surface mb-8">Perguntas sobre preços</h2>
            <div className="space-y-3">
              {faqs.map((f, i) => (
                <div key={i} className="glass rounded-lg p-5">
                  <h4 className="text-[14px] font-medium text-surface mb-1.5">{f.q}</h4>
                  <p className="text-[13px] text-surface-secondary">{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
