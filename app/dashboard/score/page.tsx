"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { TrendingUp, Eye, Target, Users } from "lucide-react";

const scoreBreakdown = [
  { label: "Headline", value: 92, status: "Excelente" },
  { label: "Resumo", value: 85, status: "Bom" },
  { label: "Experiências", value: 78, status: "Bom" },
  { label: "Competências", value: 88, status: "Excelente" },
  { label: "Featured", value: 65, status: "Médio" },
  { label: "Recomendações", value: 70, status: "Médio" },
  { label: "Foto & Banner", value: 95, status: "Excelente" },
  { label: "Conexões", value: 82, status: "Bom" },
];

export default function ScorePage() {
  useDashAnimations();
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-8 opacity-0">
        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="flex flex-col items-center">
            <div className="relative w-40 h-40 score-ring-87 rounded-full flex items-center justify-center">
              <div className="absolute inset-3 rounded-full bg-[#0a0a0a] flex flex-col items-center justify-center">
                <span className="text-[48px] font-bold text-white">87</span>
                <span className="text-[12px] text-white/30">de 100</span>
              </div>
            </div>
            <span className="text-[13px] text-emerald-400 mt-4 font-medium">+12 este mês</span>
          </div>
          <div className="flex-1 text-center lg:text-left">
            <h2 className="display-lg text-[24px] text-white mb-2">Score do Perfil</h2>
            <p className="body-md text-white/45 max-w-md">Seu perfil está acima de 83% dos perfis analisados. Continue otimizando para alcançar a pontuação máxima.</p>
          </div>
        </div>
      </div>

      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <h3 className="text-[15px] font-semibold text-white mb-5">Detalhamento por Seção</h3>
        <div className="space-y-4">
          {scoreBreakdown.map((s) => (
            <div key={s.label}>
              <div className="flex justify-between mb-1.5">
                <span className="text-[13px] text-white/55">{s.label}</span>
                <div className="flex items-center gap-3">
                  <span className="text-[11px] text-white/35">{s.status}</span>
                  <span className="text-[13px] text-white font-bold">{s.value}</span>
                </div>
              </div>
              <div className="h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                <div className="progress-fill h-full rounded-full bg-[#0a66c2] progress-bar" data-width={`${s.value}%`} style={{ width: "0%" }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
