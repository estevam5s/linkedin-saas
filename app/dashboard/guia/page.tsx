"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { BookOpen, Play, FileText } from "lucide-react";

const guides = [
  { title: "Como otimizar sua headline", type: "Vídeo", duration: "5 min" },
  { title: "Construindo um resumo impactante", type: "Artigo", duration: "8 min" },
  { title: "Estratégias de networking no LinkedIn", type: "Vídeo", duration: "12 min" },
  { title: "Entendendo e melhorando seu SSI", type: "Artigo", duration: "10 min" },
  { title: "Como usar a IA da LinkedinPro", type: "Vídeo", duration: "7 min" },
  { title: "Checklist completo de otimização", type: "Guia", duration: "15 min" },
];

export default function GuiaPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Guia & Tutoriais</h2>
            <p className="text-[13px] text-white/40">Aprenda a dominar a plataforma</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {guides.map((g, i) => (
          <div key={i} className="dash-card glass rounded-lg p-5 opacity-0 flex items-center gap-4 group hover:border-[#3a3a3f] transition-colors cursor-pointer">
            <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center flex-shrink-0">
              {g.type === "Vídeo" ? <Play className="w-4 h-4 text-[#0a66c2]" /> : <FileText className="w-4 h-4 text-[#0a66c2]" />}
            </div>
            <div className="flex-1">
              <h3 className="text-[14px] font-medium text-white mb-1">{g.title}</h3>
              <span className="text-[11px] text-white/35">{g.type} · {g.duration}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
