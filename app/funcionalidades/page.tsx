import StaticPage from "@/components/landing/StaticPage";
import { ScanSearch, Gauge, Lightbulb, Wand2, KeyRound, Type, FileText, Briefcase, Tags, Star, MessageSquare, GitCompare, ClipboardCheck, Activity, Radar, Sparkles } from "lucide-react";

const features = [
  { icon: ScanSearch, title: "Análise completa", desc: "Varredura inteligente de cada seção do seu LinkedIn." },
  { icon: Gauge, title: "Score profissional", desc: "Nota detalhada que mede a força do seu perfil em tempo real." },
  { icon: Lightbulb, title: "Sugestões inteligentes", desc: "Recomendações personalizadas baseadas no seu nicho." },
  { icon: Wand2, title: "Otimização automática", desc: "Aplique melhorias com um clique, sem retrabalho manual." },
  { icon: KeyRound, title: "Palavras-chave", desc: "Termos estratégicos que fazem você ser encontrado." },
  { icon: Type, title: "IA para Headlines", desc: "Headlines que destacam sua proposta de valor." },
  { icon: FileText, title: "IA para Resumo", desc: "Resumos narrativos que prendem e convertem." },
  { icon: Briefcase, title: "IA para Experiências", desc: "Descrições com verbos de ação e resultados." },
  { icon: Tags, title: "IA para Competências", desc: "Skills alinhadas ao mercado e posicionamento." },
  { icon: Star, title: "IA para Featured", desc: "Seleção dos melhores destaques do perfil." },
  { icon: MessageSquare, title: "IA para Recomendações", desc: "Solicitações que geram prova social." },
  { icon: GitCompare, title: "Comparação", desc: "Compare seu perfil com líderes do setor." },
  { icon: ClipboardCheck, title: "Checklist", desc: "Lista de melhorias priorizada para executar." },
  { icon: Activity, title: "Monitoramento", desc: "Acompanhe progresso e alertas de oportunidades." },
  { icon: Radar, title: "Análise do SSI", desc: "Diagnóstico dos 4 pilares do Social Selling Index." },
  { icon: Sparkles, title: "Insights", desc: "Descobertas semanais baseadas no seu mercado." },
];

export default function FuncionalidadesPage() {
  return (
    <StaticPage title="Funcionalidades" subtitle="Uma suíte completa de ferramentas com inteligência artificial para cada detalhe do seu perfil.">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f, i) => (
          <div key={i} className="glass rounded-lg p-6 hover:border-[var(--hairline-strong)] transition-all duration-400">
            <div className="w-9 h-9 rounded glass flex items-center justify-center mb-4">
              <f.icon className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
            </div>
            <h3 className="text-[15px] font-semibold text-surface mb-1.5">{f.title}</h3>
            <p className="text-[13px] text-surface-muted leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
