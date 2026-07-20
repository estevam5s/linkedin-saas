"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import { ArrowRight, Sparkles, Check } from "lucide-react";

const perks = [
  "Análise completa do seu perfil",
  "Score profissional em tempo real",
  "Sugestões ilimitadas com IA",
  "Monitoramento contínuo do SSI",
];

export default function CTAFinal() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="cta" ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="reveal-scale relative rounded-lg border border-hairline bg-surface-soft p-10 lg:p-16 overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[300px] bg-[#0a66c2]/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="relative text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-hairline-strong text-surface-secondary micro-cap mb-8">
              <Sparkles className="w-3 h-3 text-[#0a66c2]" />
              Comece grátis hoje
            </div>
            <h2 className="display-lg text-surface mb-5">
              Transforme seu LinkedIn<br />
              <span className="text-surface-muted">em oportunidades reais</span>
            </h2>
            <p className="body-lg text-surface-muted max-w-xl mx-auto mb-10">
              Junte-se a mais de 350 mil profissionais que já otimizaram seus perfis e multiplicaram suas oportunidades.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <a href="/login" className="btn-ghost-pill group">
                Começar análise grátis
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </a>
              <a href="#funcionalidades" className="button-cap text-surface-muted hover:text-surface transition-colors">
                Explorar funcionalidades →
              </a>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              {perks.map((perk) => (
                <div key={perk} className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-[#0a66c2]" strokeWidth={2.5} />
                  <span className="text-[13px] text-surface-muted">{perk}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
