"use client";

import { useState } from "react";
import StaticPage from "@/components/landing/StaticPage";
import { Mail, MapPin, Phone, Send } from "lucide-react";

export default function ContatoPage() {
  const [sent, setSent] = useState(false);

  return (
    <StaticPage title="Contato" subtitle="Tem dúvidas, sugestões ou precisa de suporte? Estamos aqui para ajudar.">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          {[
            { icon: Mail, label: "Email", value: "contato@linkedinpro.app" },
            { icon: Phone, label: "Telefone", value: "+55 11 4000-0000" },
            { icon: MapPin, label: "Endereço", value: "São Paulo, Brasil" },
          ].map((c, i) => (
            <div key={i} className="glass rounded-lg p-5 flex items-center gap-4">
              <div className="w-10 h-10 rounded glass flex items-center justify-center">
                <c.icon className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
              </div>
              <div>
                <div className="text-[11px] text-surface-muted micro-cap mb-1">{c.label}</div>
                <div className="text-[14px] text-surface font-medium">{c.value}</div>
              </div>
            </div>
          ))}
        </div>

        <form className="glass rounded-lg p-6 space-y-4" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          {sent ? (
            <div className="text-center py-8">
              <div className="w-12 h-12 rounded-full bg-[#0a66c2]/15 border border-[#0a66c2]/30 flex items-center justify-center mx-auto mb-4">
                <Send className="w-5 h-5 text-[#0a66c2]" />
              </div>
              <h3 className="text-[16px] font-semibold text-surface mb-2">Mensagem enviada!</h3>
              <p className="text-[13px] text-surface-muted">Entraremos em contato em até 24h.</p>
            </div>
          ) : (
            <>
              <div>
                <label className="block micro-cap text-surface-muted mb-2">Nome</label>
                <input type="text" className="w-full bg-surface-soft border border-hairline rounded px-4 py-2.5 text-[14px] text-surface placeholder:text-surface-muted focus:outline-none focus:border-[#0a66c2]/40" placeholder="Seu nome" required />
              </div>
              <div>
                <label className="block micro-cap text-surface-muted mb-2">Email</label>
                <input type="email" className="w-full bg-surface-soft border border-hairline rounded px-4 py-2.5 text-[14px] text-surface placeholder:text-surface-muted focus:outline-none focus:border-[#0a66c2]/40" placeholder="seu@email.com" required />
              </div>
              <div>
                <label className="block micro-cap text-surface-muted mb-2">Mensagem</label>
                <textarea rows={4} className="w-full bg-surface-soft border border-hairline rounded px-4 py-2.5 text-[14px] text-surface placeholder:text-surface-muted focus:outline-none focus:border-[#0a66c2]/40 resize-none" placeholder="Como podemos ajudar?" required />
              </div>
              <button type="submit" className="btn-ghost-pill w-full flex items-center gap-2 justify-center">
                <Send className="w-3.5 h-3.5" /> Enviar mensagem
              </button>
            </>
          )}
        </form>
      </div>
    </StaticPage>
  );
}
