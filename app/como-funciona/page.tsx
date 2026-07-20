import StaticPage from "@/components/landing/StaticPage";
import { Link2, Brain, ListChecks, Wand2, LineChart } from "lucide-react";

const steps = [
  { icon: Link2, title: "Conecte seu LinkedIn", desc: "Importe seu perfil com um clique. Seguro e em segundos." },
  { icon: Brain, title: "IA analisa seu perfil", desc: "Nossa inteligência artificial avalia cada seção com profundidade." },
  { icon: ListChecks, title: "Receba sugestões", desc: "Recomendações profissionais priorizadas por impacto." },
  { icon: Wand2, title: "Aplique melhorias", desc: "Otimize com um clique ou copie sugestões geradas pela IA." },
  { icon: LineChart, title: "Acompanhe a evolução", desc: "Monitore seu score, SSI e crescimento ao longo do tempo." },
];

export default function ComoFuncionaPage() {
  return (
    <StaticPage title="Como Funciona" subtitle="Do diagnóstico ao resultado: um processo simples, guiado por IA e focado em impacto real.">
      <div className="space-y-6">
        {steps.map((step, i) => (
          <div key={i} className="glass rounded-lg p-6 flex items-start gap-5">
            <div className="w-12 h-12 rounded-full bg-[#0a66c2] flex items-center justify-center flex-shrink-0">
              <step.icon className="w-5 h-5 text-white" strokeWidth={1.5} />
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="text-[11px] text-surface-muted font-mono">0{i + 1}</span>
                <h3 className="text-[17px] font-semibold text-surface">{step.title}</h3>
              </div>
              <p className="body-md text-surface-secondary">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
