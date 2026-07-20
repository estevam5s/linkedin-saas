"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import {
  ScanSearch, Gauge, Lightbulb, Wand2, KeyRound, Type, FileText,
  Briefcase, Tags, Star, MessageSquare, GitCompare, ClipboardCheck,
  Activity, Radar, Sparkles,
} from "lucide-react";

const features = [
  { icon: ScanSearch, title: "Análise completa", desc: "Varredura inteligente de cada seção do seu LinkedIn." },
  { icon: Gauge, title: "Score profissional", desc: "Nota detalhada que mede a força do seu perfil em tempo real." },
  { icon: Lightbulb, title: "Sugestões inteligentes", desc: "Recomendações personalizadas baseadas no seu nicho." },
  { icon: Wand2, title: "Otimização automática", desc: "Aplique melhorias com um clique, sem retrabalho manual." },
  { icon: KeyRound, title: "Palavras-chave para recruiters", desc: "Termos estratégicos que fazem você ser encontrado." },
  { icon: Type, title: "IA para Headlines", desc: "Headlines que destacam sua proposta de valor em segundos." },
  { icon: FileText, title: "IA para Resumo", desc: "Resumos narrativos que prendem e convertem leitores." },
  { icon: Briefcase, title: "IA para Experiências", desc: "Descrições de impacto com verbos de ação e resultados." },
  { icon: Tags, title: "IA para Competências", desc: "Skills alinhadas ao mercado e ao seu posicionamento." },
  { icon: Star, title: "IA para Featured", desc: "Seleção automática dos melhores destaques do seu perfil." },
  { icon: MessageSquare, title: "IA para Recomendações", desc: "Solicitações e respostas que geram prova social." },
  { icon: GitCompare, title: "Comparação com referência", desc: "Veja a diferença entre você e os líderes do seu setor." },
  { icon: ClipboardCheck, title: "Checklist completo", desc: "Lista de melhorias priorizada para você executar com clareza." },
  { icon: Activity, title: "Monitoramento contínuo", desc: "Acompanhe seu progresso e receba alertas de oportunidades." },
  { icon: Radar, title: "Análise do SSI", desc: "Diagnóstico detalhado do seu Social Selling Index em 4 pilares." },
  { icon: Sparkles, title: "Insights personalizados", desc: "Descobertas semanais baseadas no seu comportamento e mercado." },
];

export default function Features() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="funcionalidades" ref={ref} className="relative py-24 lg:py-32 border-t border-hairline">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">Funcionalidades</span>
          <h2 className="display-xl text-surface mb-4">
            Tudo para <span className="text-surface-muted">dominar o LinkedIn</span>
          </h2>
          <p className="body-lg text-surface-muted max-w-xl mx-auto">
            Uma suíte completa de ferramentas com inteligência artificial para cada detalhe do seu perfil.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {features.map((f, i) => (
            <div key={f.title} className={`reveal glass rounded-lg p-5 hover:bg-[var(--glass-bg)] hover:border-[#0a66c2]/20 transition-all duration-400 delay-${(i % 4) + 1}`}>
              <div className="w-8 h-8 rounded bg-[var(--glass-bg)] border border-hairline flex items-center justify-center mb-4">
                <f.icon className="w-4 h-4 text-surface-muted" strokeWidth={1.5} />
              </div>
              <h3 className="text-[14px] font-semibold text-surface mb-1.5">{f.title}</h3>
              <p className="text-[12.5px] text-surface-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
