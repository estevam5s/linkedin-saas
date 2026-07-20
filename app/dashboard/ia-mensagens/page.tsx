"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { MessageSquare, Sparkles, Copy } from "lucide-react";

const messages = [
  "Olá [Nome], notei seu trabalho em [empresa] e fiquei impressionado com [projeto]. Estou explorando oportunidades em [área] e adoraria trocar uma ideia. Tem disponibilidade para um café virtual?",
  "Oi [Nome]! Vi que vocês estão expandindo o time de [área] na [empresa]. Tenho 8 anos de experiência em [especialidade] e gostaria de conversar sobre como posso contribuir. Podemos agendar 15 min?",
];

export default function IAMensagensPage() {
  useDashAnimations();
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <MessageSquare className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">IA para Mensagens</h2>
            <p className="text-[13px] text-white/40">Mensagens de outreach que geram resposta</p>
          </div>
        </div>
        <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5" /> Gerar Mensagens
        </button>
      </div>
      {messages.map((m, i) => (
        <div key={i} className="dash-card glass rounded-lg p-5 opacity-0">
          <div className="flex items-start justify-between gap-4 mb-2">
            <span className="text-[11px] text-white/30 micro-cap">Template {i + 1}</span>
            <button className="text-white/30 hover:text-white p-1.5 rounded transition-colors"><Copy className="w-3.5 h-3.5" /></button>
          </div>
          <p className="text-[14px] text-white/65 leading-relaxed">{m}</p>
        </div>
      ))}
    </div>
  );
}
