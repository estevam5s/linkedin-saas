"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { PenLine, Sparkles, Copy } from "lucide-react";

const posts = [
  { title: "5 métricas de produto que todo PM deveria acompanhar", engagement: "847 likes · 234 comentários" },
  { title: "Como construí um framework de descoberta que reduziu time-to-market em 40%", engagement: "1.2k likes · 456 comentários" },
  { title: "A diferença entre PM e PO: um guia prático", engagement: "634 likes · 189 comentários" },
];

export default function IAPostsPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <PenLine className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Posts</h2>
            <p className="text-[13px] text-white/40">Gere conteúdo engajador para sua audiência</p>
          </div>
        </div>
        <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" /> Gerar Posts
        </button>
      </div>
      {posts.map((p, i) => (
        <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <h3 className="text-[15px] font-semibold text-white">{p.title}</h3>
            <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><Copy className="w-3.5 h-3.5" /></button>
          </div>
          <p className="text-[12px] text-emerald-400">{p.engagement}</p>
        </div>
      ))}
    </div>
  );
}
