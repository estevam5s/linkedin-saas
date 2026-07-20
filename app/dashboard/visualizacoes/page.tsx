"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Eye, TrendingUp } from "lucide-react";

export default function VisualizacoesPage() {
  useDashAnimations();
  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Eye className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Visualizações do Perfil</h2>
            <p className="text-[13px] text-white/40">2.4k visualizações este mês · +34%</p>
          </div>
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <h3 className="text-[14px] font-semibold text-white mb-4">Visualizações por dia</h3>
        <div className="flex items-end gap-1.5 h-40">
          {[30, 45, 38, 52, 48, 65, 58, 72, 68, 85, 78, 92, 88, 95].map((h, i) => (
            <div key={i} className="flex-1 rounded-t bg-[#0a66c2]/50" style={{ height: `${h}%` }} />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {[
          { label: "Buscas que apareceram", value: "1.8k", trend: "+28%" },
          { label: "Buscas por nome", value: "624", trend: "+15%" },
          { label: "Aparições em posts", value: "89", trend: "+42%" },
        ].map((s, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
            <div className="text-[24px] font-bold text-white mb-1">{s.value}</div>
            <div className="text-[12px] text-white/40 mb-2">{s.label}</div>
            <span className="text-[11px] text-emerald-400">{s.trend}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
