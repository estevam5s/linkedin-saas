"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Briefcase, Sparkles, Copy } from "lucide-react";

const experiences = [
  { role: "Product Manager Senior", company: "Nimbus Tech", period: "2022 — Presente", desc: "Liderança de 3 squads de produto (12 pessoas). Entrega de features que aumentaram retenção em 34% e receita em R$ 12M. Implementação de framework de descoberta de produto reduzindo time-to-market em 40%." },
  { role: "Product Manager", company: "Vertex Solutions", period: "2019 — 2022", desc: "Gestão de roadmap de produto B2B com 50k+ usuários. Crescimento de 120% em ativações. Construção de cultura data-driven com dashboards e OKRs." },
];

export default function IAExperienciaPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Briefcase className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Experiências</h2>
            <p className="text-[13px] text-white/40">Descrições com verbos de ação e métricas de resultado</p>
          </div>
        </div>
        <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" /> Otimizar Experiências
        </button>
      </div>
      {experiences.map((exp, i) => (
        <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
          <div className="flex items-start justify-between gap-4 mb-3">
            <div>
              <h3 className="text-[15px] font-semibold text-white">{exp.role}</h3>
              <p className="text-[13px] text-white/45">{exp.company} · {exp.period}</p>
            </div>
            <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><Copy className="w-3.5 h-3.5" /></button>
          </div>
          <p className="text-[14px] text-white/60 leading-relaxed">{exp.desc}</p>
        </div>
      ))}
    </div>
  );
}
