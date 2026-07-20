"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { CheckCircle2, Circle } from "lucide-react";

const checklist = [
  { label: "Headline otimizada", done: true, desc: "Headline com palavras-chave estratégicas" },
  { label: "Resumo profissional", done: true, desc: "Resumo narrativo completo e impactante" },
  { label: "Foto profissional", done: true, desc: "Foto com boa iluminação e enquadramento" },
  { label: "Banner personalizado", done: false, desc: "Banner que reforça sua marca pessoal" },
  { label: "Competências atualizadas", done: true, desc: "Top 5 skills alinhadas ao seu nicho" },
  { label: "Featured configurado", done: false, desc: "Pelo menos 3 itens em destaque" },
  { label: "Experiências descritas", done: true, desc: "Descrições com verbos de ação e métricas" },
  { label: "Recomendações solicitadas", done: false, desc: "Mínimo de 3 recomendações de ex-colegas" },
  { label: "URL personalizada", done: true, desc: "URL limpa com seu nome" },
  { label: "Localização e setor", done: true, desc: "Informações de localização atualizadas" },
  { label: "Idiomas adicionados", done: false, desc: "Pelo menos 2 idiomas no perfil" },
  { label: "Contato configurado", done: true, desc: "Informações de contato visíveis" },
];

export default function ChecklistPage() {
  useDashAnimations();
  const completed = checklist.filter((c) => c.done).length;
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[18px] font-semibold text-white">Checklist de Otimização</h2>
            <p className="text-[13px] text-white/40">{completed} de {checklist.length} concluídos</p>
          </div>
          <div className="text-[28px] font-bold text-[#0a66c2]">{Math.round((completed / checklist.length) * 100)}%</div>
        </div>
        <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
          <div className="progress-fill h-full rounded-full bg-[#0a66c2] progress-bar" data-width={`${(completed / checklist.length) * 100}%`} style={{ width: "0%" }} />
        </div>
      </div>
      <div className="space-y-2.5">
        {checklist.map((item, i) => (
          <div key={i} className={`dash-card glass rounded-lg p-4 opacity-0 flex items-center gap-4 ${item.done ? "" : "hover:border-[#3a3a3f]"}`}>
            {item.done ? (
              <CheckCircle2 className="w-5 h-5 text-[#0a66c2] flex-shrink-0" />
            ) : (
              <Circle className="w-5 h-5 text-white/20 flex-shrink-0" />
            )}
            <div className="flex-1">
              <p className={`text-[14px] font-medium ${item.done ? "text-white/60" : "text-white"}`}>{item.label}</p>
              <p className="text-[12px] text-white/35">{item.desc}</p>
            </div>
            {!item.done && <span className="text-[11px] text-[#0a66c2]">Pendente</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
