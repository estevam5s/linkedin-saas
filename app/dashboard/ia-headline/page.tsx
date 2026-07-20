"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Type, Sparkles, Copy, RefreshCw } from "lucide-react";

const headlines = [
  "Product Manager | Liderando Produtos Digitais que Geram R$ 50M+ | Growth & Métricas",
  "Senior PM | B2B SaaS | +34% Retenção | MBA FGV | Mentor de Produto",
  "Product Leader | Scale-ups | 3 Produtos do Zero ao PMF | Produto, Dados e Liderança",
];

export default function IAHeadlinePage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Type className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Headline</h2>
            <p className="text-[13px] text-white/40">Headlines que destacam sua proposta de valor</p>
          </div>
        </div>
        <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" /> Gerar Headlines
        </button>
      </div>
      <div className="space-y-3">
        {headlines.map((h, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
            <div className="flex items-start justify-between gap-4 mb-2">
              <span className="text-[11px] text-white/30 micro-cap">Opção {i + 1}</span>
              <div className="flex gap-2">
                <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <p className="text-[15px] text-white/75 font-medium">{h}</p>
            <div className="flex gap-4 mt-3 text-[11px] text-white/30">
              <span>Caracteres: {h.length}</span>
              <span>Palavras-chave: 5</span>
              <span className="text-emerald-400">Score: 92</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
