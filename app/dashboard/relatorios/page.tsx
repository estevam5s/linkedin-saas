"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { BarChart3, Download } from "lucide-react";

export default function RelatoriosPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-[#0a66c2]" />
            </div>
            <div>
              <h2 className="text-[18px] font-semibold text-white">Relatórios</h2>
              <p className="text-[13px] text-white/40">Exporte análises completas do seu perfil</p>
            </div>
          </div>
          <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2">
            <Download className="w-3.5 h-3.5" /> Exportar
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[
          { title: "Relatório de Score", desc: "Evolução completa do score em 90 dias", date: "Gerado em 15/07" },
          { title: "Relatório de SSI", desc: "Análise dos 4 pilares do SSI", date: "Gerado em 12/07" },
          { title: "Relatório de Visualizações", desc: "Métricas de aparições e buscas", date: "Gerado em 10/07" },
          { title: "Relatório Completo", desc: "Análise integrada de todas as métricas", date: "Gerado em 01/07" },
        ].map((r, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0 hover:border-[#3a3a3f] transition-colors group cursor-pointer">
            <h3 className="text-[15px] font-semibold text-white mb-1">{r.title}</h3>
            <p className="text-[13px] text-white/45 mb-3">{r.desc}</p>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-white/30">{r.date}</span>
              <Download className="w-4 h-4 text-white/20 group-hover:text-white/60 transition-colors" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
