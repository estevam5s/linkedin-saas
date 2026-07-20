"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Target, TrendingUp } from "lucide-react";

const keywords = [
  { word: "Product Manager", inProfile: true, searches: "8.2k/mês" },
  { word: "Growth", inProfile: true, searches: "5.1k/mês" },
  { word: "Métricas", inProfile: true, searches: "3.4k/mês" },
  { word: "B2B SaaS", inProfile: false, searches: "2.8k/mês" },
  { word: "OKR", inProfile: true, searches: "2.1k/mês" },
  { word: "Product Discovery", inProfile: false, searches: "1.9k/mês" },
  { word: "Data-Driven", inProfile: false, searches: "1.5k/mês" },
  { word: "Roadmap", inProfile: true, searches: "1.2k/mês" },
];

export default function KeywordsPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Target className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Palavras-chave</h2>
            <p className="text-[13px] text-white/40">Termos estratégicos para recrutadores encontrarem você</p>
          </div>
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex flex-wrap gap-2">
          {keywords.map((k, i) => (
            <span key={i} className={`px-3 py-1.5 rounded-full text-[12px] font-medium border ${k.inProfile ? "bg-[#0a66c2]/10 border-[#0a66c2]/30 text-[#0a66c2]" : "border-[#1a1a1f] text-white/40"}`}>
              {k.word} <span className="text-white/25 ml-1">{k.searches}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
