"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Star, Sparkles } from "lucide-react";

const featured = [
  { type: "Post", title: "Como construí um framework de descoberta de produto", engagement: "1.2k likes", score: 92 },
  { type: "Artigo", title: "5 métricas que todo PM deveria acompanhar", engagement: "847 likes", score: 88 },
  { type: "Projeto", title: "Nimbus App — Redesign completo", engagement: "Case study", score: 95 },
  { type: "Vídeo", title: "Palestra: Produto Data-Driven", engagement: "2.3k views", score: 84 },
];

export default function IAFeaturedPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Star className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Featured</h2>
            <p className="text-[13px] text-white/40">Seleção dos melhores destaques do seu perfil</p>
          </div>
        </div>
      </div>
      <div className="space-y-3">
        {featured.map((f, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0 flex items-center gap-4">
            <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center flex-shrink-0">
              <Star className="w-4 h-4 text-[#0a66c2]" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] text-white/30 micro-cap">{f.type}</span>
                <span className="text-[11px] text-emerald-400">{f.engagement}</span>
              </div>
              <h3 className="text-[14px] font-medium text-white/75">{f.title}</h3>
            </div>
            <div className="text-right">
              <div className="text-[16px] font-bold text-[#0a66c2]">{f.score}</div>
              <div className="text-[10px] text-white/30">score</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
