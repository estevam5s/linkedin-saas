"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Sparkles, Zap, Users, ArrowRight } from "lucide-react";

const suggestions = [
  { text: "Otimize sua headline com palavras-chave de alto impacto", priority: "Alta", icon: Sparkles, impact: "+15% visibilidade" },
  { text: "Adicione 3 competências estratégicas ao seu perfil", priority: "Média", icon: Zap, impact: "+8% SSI" },
  { text: "Complete a seção de resumo para +23% de visibilidade", priority: "Alta", icon: Sparkles, impact: "+23% views" },
  { text: "Solicite 2 recomendações de ex-colegas", priority: "Baixa", icon: Users, impact: "+5% score" },
  { text: "Adicione 1 item à seção Featured", priority: "Média", icon: Sparkles, impact: "+10% score" },
  { text: "Atualize sua localização e setor", priority: "Baixa", icon: Zap, impact: "+3% SSI" },
];

export default function SugestoesPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-[#0a66c2]" />
          <h2 className="text-[18px] font-semibold text-white">Sugestões da IA</h2>
          <span className="ml-auto text-[12px] text-[#0a66c2]">6 sugestões ativas</span>
        </div>
        <p className="text-[13px] text-white/40">Recomendações personalizadas priorizadas por impacto no seu perfil.</p>
      </div>
      <div className="space-y-3">
        {suggestions.map((s, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0 flex items-start gap-4 group hover:border-[#3a3a3f] transition-colors">
            <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center flex-shrink-0">
              <s.icon className="w-4 h-4 text-[#0a66c2]" />
            </div>
            <div className="flex-1">
              <p className="text-[14px] text-white/70 mb-2">{s.text}</p>
              <div className="flex items-center gap-3">
                <span className={`text-[10px] px-2 py-0.5 rounded ${s.priority === "Alta" ? "bg-red-500/10 text-red-400" : s.priority === "Média" ? "bg-yellow-500/10 text-yellow-400" : "bg-white/5 text-white/40"}`}>{s.priority}</span>
                <span className="text-[11px] text-emerald-400">{s.impact}</span>
              </div>
            </div>
            <button className="btn-ghost-pill btn-ghost-pill-sm opacity-0 group-hover:opacity-100 transition-opacity">Aplicar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
