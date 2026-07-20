"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { Search, TrendingUp } from "lucide-react";

const keywords = [
  { keyword: "Product Manager", volume: "Alto", difficulty: 72, rank: 3 },
  { keyword: "Growth Hacking", volume: "Médio", difficulty: 45, rank: 8 },
  { keyword: "Métricas de Produto", volume: "Alto", difficulty: 68, rank: 5 },
  { keyword: "B2B SaaS", volume: "Médio", difficulty: 52, rank: 12 },
  { keyword: "OKR", volume: "Alto", difficulty: 38, rank: 2 },
  { keyword: "Product Discovery", volume: "Médio", difficulty: 55, rank: 7 },
];

export default function IASEOPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <Search className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para SEO do Perfil</h2>
            <p className="text-[13px] text-white/40">Palavras-chave que elevam seu ranking nas buscas</p>
          </div>
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <table className="w-full">
          <thead>
            <tr className="border-b border-[#1a1a1f]">
              <th className="text-left py-3 px-2 micro-cap text-white/40">Palavra-chave</th>
              <th className="text-left py-3 px-2 micro-cap text-white/40">Volume</th>
              <th className="text-left py-3 px-2 micro-cap text-white/40">Dificuldade</th>
              <th className="text-right py-3 px-2 micro-cap text-white/40">Sua Posição</th>
            </tr>
          </thead>
          <tbody>
            {keywords.map((k, i) => (
              <tr key={i} className="border-b border-[#1a1a1f] last:border-0">
                <td className="py-3 px-2 text-[13px] text-white/70 font-medium">{k.keyword}</td>
                <td className="py-3 px-2 text-[12px] text-white/45">{k.volume}</td>
                <td className="py-3 px-2">
                  <div className="flex items-center gap-2">
                    <div className="w-16 h-1.5 rounded-full bg-white/[0.05] overflow-hidden">
                      <div className="progress-fill h-full rounded-full bg-[#0a66c2]" data-width={`${k.difficulty}%`} style={{ width: "0%" }} />
                    </div>
                    <span className="text-[11px] text-white/40">{k.difficulty}</span>
                  </div>
                </td>
                <td className="py-3 px-2 text-right">
                  <span className="text-[14px] font-bold text-[#0a66c2]">#{k.rank}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
