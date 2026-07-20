"use client";
import { useDashAnimations } from "@/hooks/use-dash";
import { HelpCircle, Search, Mail, MessageSquare } from "lucide-react";

const faqs = [
  { q: "Como conectar meu perfil do LinkedIn?", a: "Vá em Configurações > Perfil e clique em Conectar LinkedIn." },
  { q: "Com que frequência o score é atualizado?", a: "O score é recalculado a cada 24 horas automaticamente." },
  { q: "Posso exportar relatórios?", a: "Sim, na seção Relatórios você pode exportar em PDF." },
  { q: "A IA funciona em português?", a: "Sim, toda a geração de conteúdo é em português natural." },
];

export default function AjudaPage() {
  useDashAnimations();
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center">
            <HelpCircle className="w-5 h-5 text-[#0a66c2]" />
          </div>
          <div>
            <h2 className="text-[18px] font-semibold text-white">Central de Ajuda</h2>
            <p className="text-[13px] text-white/40">Como podemos ajudar?</p>
          </div>
        </div>
        <div className="flex gap-2">
          <input type="text" placeholder="Buscar ajuda..." className="flex-1 bg-[#0f0f0f] border border-[#1a1a1f] rounded px-4 py-2.5 text-[13px] text-white/70 placeholder:text-white/25 focus:outline-none focus:border-[#0a66c2]/40" />
          <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2"><Search className="w-3.5 h-3.5" /></button>
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0">
        <h3 className="text-[15px] font-semibold text-white mb-4">Perguntas frequentes</h3>
        <div className="space-y-3">
          {faqs.map((f, i) => (
            <div key={i} className="pb-3 border-b border-[#1a1a1f] last:border-0">
              <h4 className="text-[14px] font-medium text-white mb-1">{f.q}</h4>
              <p className="text-[13px] text-white/45">{f.a}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="dash-card glass rounded-lg p-6 opacity-0 flex items-center gap-4">
        <Mail className="w-5 h-5 text-[#0a66c2]" />
        <div className="flex-1">
          <h3 className="text-[14px] font-medium text-white">Não encontrou o que precisa?</h3>
          <p className="text-[12px] text-white/40">Entre em contato com nosso suporte</p>
        </div>
        <button className="btn-ghost-pill btn-ghost-pill-sm flex items-center gap-2"><MessageSquare className="w-3.5 h-3.5" /> Contato</button>
      </div>
    </div>
  );
}
