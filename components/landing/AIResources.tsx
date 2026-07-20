"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import { FileText, Type, Briefcase, PenLine, Users, MessageSquare, UserSearch, Search } from "lucide-react";

const aiCards = [
  { icon: FileText, title: "IA para Bio", desc: "Resumos profissionais que narram sua jornada com clareza e impacto." },
  { icon: Type, title: "IA para Headline", desc: "Títulos que combinam autoridade, palavras-chave e proposta de valor." },
  { icon: Briefcase, title: "IA para Experiência", desc: "Descrições estruturadas com verbos de ação e métricas de resultado." },
  { icon: PenLine, title: "IA para Posts", desc: "Geração de conteúdo relevante e engajador para sua audiência." },
  { icon: Users, title: "IA para Networking", desc: "Estratégias de conexão com as pessoas certas no momento ideal." },
  { icon: MessageSquare, title: "IA para Mensagens", desc: "Mensagens de outreach que geram resposta e iniciam conversas reais." },
  { icon: UserSearch, title: "IA para Recrutadores", desc: "Otimização para ser encontrado por recrutadores do seu nicho." },
  { icon: Search, title: "IA para SEO do Perfil", desc: "Palavras-chave estratégicas que elevam seu ranking nas buscas." },
];

export default function AIResources() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">Recursos de IA</span>
          <h2 className="display-xl text-surface mb-4">
            IA para <span className="text-surface-muted">cada detalhe</span>
          </h2>
          <p className="body-lg text-surface-muted max-w-xl mx-auto">
            Oito ferramentas de IA dedicadas a transformar cada parte do seu LinkedIn.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {aiCards.map((card, i) => (
            <div key={card.title} className={`reveal-scale glass rounded-lg p-6 hover:bg-[var(--glass-bg)] hover:border-[#0a66c2]/20 transition-all duration-500 delay-${(i % 4) + 1}`}>
              <div className="w-9 h-9 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center mb-4">
                <card.icon className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[14px] font-semibold text-surface mb-2">{card.title}</h3>
              <p className="text-[12.5px] text-surface-muted leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
