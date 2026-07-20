"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { FileText, Sparkles, Copy, RefreshCw } from "lucide-react";

const generated = [
  "Product Manager com 8 anos de experiência liderando produtos digitais que geraram R$ 50M+ em receita. Especialista em descoberta de produto, métricas e growth. Apaixonado por construir experiências que transformam dados em decisões.",
  "PM sênior focado em produtos B2B SaaS. Liderei equipes multidisciplinares de 12+ pessoas, entregando features que aumentaram retenção em 34%. MBA em Inovação pela FGV.",
  "Product Leader com histórico comprovado em scale-ups. Construí e escalei 3 produtos do zero ao PMF. Mentor na Alcon Labs. Falando sobre produto, métricas e liderança.",
];

export default function IAResumoPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <FileText className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Resumo Profissional</h2>
            <p className="text-[13px] text-white/40">Gere resumos profissionais otimizados com IA</p>
          </div>
        </div>
        <div className="flex gap-3 mb-4">
          <select className="bg-[#0f0f0f] border border-[#1a1a1f] rounded px-3 py-2 text-[13px] text-white/70 flex-1">
            <option>Tom: Profissional</option>
            <option>Tom: Descontraído</option>
            <option>Tom: Autoridade</option>
          </select>
          <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5" />
            Gerar
          </button>
        </div>
      </div>
      <div className="space-y-3">
        {generated.map((text, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
            <div className="flex items-start justify-between gap-4 mb-3">
              <span className="text-[11px] text-white/30 micro-cap">Variação {i + 1}</span>
              <div className="flex gap-2">
                <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><RefreshCw className="w-3.5 h-3.5" /></button>
              </div>
            </div>
            <p className="text-[14px] text-white/65 leading-relaxed">{text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
