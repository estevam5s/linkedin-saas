"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Award, TrendingUp } from "lucide-react";

const pillars = [
  { label: "Marca Pessoal", value: 78, desc: "Seu perfil transmite autoridade e consistência profissional." },
  { label: "Encontrar Pessoas", value: 65, desc: "Capacidade de identificar e conectar-se com as pessoas certas." },
  { label: "Engajamento", value: 82, desc: "Interação regular com conteúdo e sua rede de contatos." },
  { label: "Relacionamentos", value: 70, desc: "Qualidade e profundidade das suas conexões profissionais." },
];

export default function SSIPage() {
  useDashAnimations();
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-8 opacity-0">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-12 h-12 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Award className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[20px] font-semibold text-white">SSI — Social Selling Index</h2>
            <p className="text-[13px] text-white/40">Pontuação: 72/100 · +8 pontos este mês</p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pillars.map((p) => (
            <div key={p.label} className="p-4 rounded border border-[#1a1a1f]">
              <div className="flex justify-between mb-2">
                <span className="text-[14px] font-medium text-white">{p.label}</span>
                <span className="text-[18px] font-bold text-[#0a66c2]">{p.value}</span>
              </div>
              <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden mb-3">
                <div className="progress-fill h-full rounded-full bg-[#0a66c2] progress-bar" data-width={`${p.value}%`} style={{ width: "0%" }} />
              </div>
              <p className="text-[12px] text-white/40">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
