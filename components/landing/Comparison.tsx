"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import { Check, X } from "lucide-react";

const rows = [
  { feature: "Análise automática do perfil", without: false, with: true },
  { feature: "Score profissional em tempo real", without: false, with: true },
  { feature: "Sugestões personalizadas com IA", without: false, with: true },
  { feature: "Otimização de Headline", without: false, with: true },
  { feature: "Geração de Resumo com IA", without: false, with: true },
  { feature: "Palavras-chave para recrutadores", without: false, with: true },
  { feature: "Análise do SSI", without: false, with: true },
  { feature: "Comparação com perfis referência", without: false, with: true },
  { feature: "Checklist de otimização", without: "Manual", with: "Automático" },
  { feature: "Monitoramento contínuo", without: false, with: true },
  { feature: "IA para Posts e Mensagens", without: false, with: true },
  { feature: "Tempo de otimização", without: "Horas", with: "Minutos" },
];

export default function Comparison() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-5xl mx-auto px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">Comparação</span>
          <h2 className="display-xl text-white mb-4">
            Com ou sem a <span className="text-surface-muted">LinkedinPro</span>
          </h2>
        </div>
        <div className="reveal-scale glass rounded-lg overflow-hidden">
          <div className="grid grid-cols-3 border-b border-hairline">
            <div className="p-5"><span className="micro-cap text-surface-muted">Recurso</span></div>
            <div className="p-5 text-center border-l border-hairline"><span className="micro-cap text-surface-muted">Sem a plataforma</span></div>
            <div className="p-5 text-center border-l border-hairline bg-[#0a66c2]/5"><span className="micro-cap text-surface">Com LinkedinPro</span></div>
          </div>
          {rows.map((row, i) => (
            <div key={row.feature} className={`grid grid-cols-3 ${i !== rows.length - 1 ? "border-b border-hairline" : ""}`}>
              <div className="p-4 flex items-center"><span className="body-md text-surface-secondary">{row.feature}</span></div>
              <div className="p-4 flex items-center justify-center border-l border-hairline">
                {row.without === false ? <X className="w-4 h-4 text-surface-muted" /> : <span className="text-[12px] text-surface-muted">{row.without}</span>}
              </div>
              <div className="p-4 flex items-center justify-center border-l border-hairline bg-[#0a66c2]/3">
                {row.with === true ? <Check className="w-4 h-4 text-[#0a66c2]" strokeWidth={3} /> : <span className="text-[12px] text-[#0a66c2] font-semibold">{row.with}</span>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
