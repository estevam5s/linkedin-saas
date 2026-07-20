"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Radar, AlertTriangle, CheckCircle2, XCircle } from "lucide-react";

const audit = [
  { section: "Headline", status: "ok", desc: "Headline bem estruturada com palavras-chave relevantes" },
  { section: "Resumo", status: "warning", desc: "Resumo existe mas pode ser mais específico com métricas" },
  { section: "Foto", status: "ok", desc: "Foto profissional com boa qualidade" },
  { section: "Banner", status: "error", desc: "Banner padrão do LinkedIn — personalize para maior impacto" },
  { section: "Experiências", status: "ok", desc: "Descrições detalhadas com verbos de ação" },
  { section: "Competências", status: "warning", desc: "Apenas 12 competências — adicione até 50" },
  { section: "Featured", status: "error", desc: "Seção Featured vazia — adicione 3+ itens" },
  { section: "Recomendações", status: "warning", desc: "Apenas 1 recomendação — solicite mais 2" },
];

export default function AuditoriaPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Radar className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Auditoria de Perfil</h2>
            <p className="text-[13px] text-white/40">Diagnóstico completo do seu LinkedIn</p>
          </div>
        </div>
      </div>
      <div className="space-y-2.5">
        {audit.map((a, i) => (
          <div key={i} className="dash-card glass rounded-lg p-4 opacity-0 flex items-start gap-4">
            {a.status === "ok" ? <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" /> :
             a.status === "warning" ? <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0" /> :
             <XCircle className="w-5 h-5 text-red-400 flex-shrink-0" />}
            <div className="flex-1">
              <h3 className="text-[14px] font-semibold text-white">{a.section}</h3>
              <p className="text-[13px] text-white/45">{a.desc}</p>
            </div>
            <span className={`text-[10px] micro-cap px-2 py-1 rounded ${a.status === "ok" ? "bg-emerald-500/10 text-emerald-400" : a.status === "warning" ? "bg-yellow-500/10 text-yellow-400" : "bg-red-500/10 text-red-400"}`}>
              {a.status === "ok" ? "OK" : a.status === "warning" ? "Atenção" : "Crítico"}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
