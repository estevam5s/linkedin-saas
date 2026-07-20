"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { GitCompare, TrendingUp } from "lucide-react";

const comparison = [
  { metric: "Score do Perfil", you: 87, reference: 95, avg: 62 },
  { metric: "SSI", you: 72, reference: 88, avg: 55 },
  { metric: "Conexões", you: 1200, reference: 3500, avg: 800 },
  { metric: "Visualizações/mês", you: 2400, reference: 5800, avg: 1200 },
  { metric: "Posts/mês", you: 4, reference: 12, avg: 2 },
  { metric: "Recomendações", you: 3, reference: 15, avg: 5 },
];

export default function ComparacaoPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <GitCompare className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Comparação com Perfis Referência</h2>
            <p className="text-[13px] text-white/40">Seu perfil vs. líderes do seu setor</p>
          </div>
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0 space-y-5">
        {comparison.map((c, i) => {
          const max = Math.max(c.you, c.reference, c.avg);
          return (
            <div key={i}>
              <div className="flex justify-between mb-2">
                <span className="text-[13px] text-white/60">{c.metric}</span>
                <span className="text-[12px] text-white/40">Você: <span className="text-[#0a66c2] font-bold">{c.you}</span> · Ref: {c.reference} · Média: {c.avg}</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/30 w-12">Você</span>
                  <div className="flex-1 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                    <div className="progress-fill h-full rounded-full bg-[#0a66c2]" data-width={`${(c.you / max) * 100}%`} style={{ width: "0%" }} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/30 w-12">Ref.</span>
                  <div className="flex-1 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                    <div className="progress-fill h-full rounded-full bg-white/40" data-width={`${(c.reference / max) * 100}%`} style={{ width: "0%" }} />
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-white/30 w-12">Média</span>
                  <div className="flex-1 h-2 rounded-full bg-white/[0.05] overflow-hidden">
                    <div className="progress-fill h-full rounded-full bg-white/20" data-width={`${(c.avg / max) * 100}%`} style={{ width: "0%" }} />
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
