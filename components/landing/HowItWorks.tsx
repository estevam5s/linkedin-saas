"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import { Link2, Brain, ListChecks, Wand2, LineChart } from "lucide-react";

const steps = [
  { icon: Link2, title: "Conecte seu LinkedIn", desc: "Importe seu perfil com um clique. Seguro e em segundos." },
  { icon: Brain, title: "IA analisa seu perfil", desc: "Nossa inteligência artificial avalia cada seção com profundidade." },
  { icon: ListChecks, title: "Receba sugestões", desc: "Recomendações profissionais priorizadas por impacto." },
  { icon: Wand2, title: "Aplique melhorias", desc: "Otimize com um clique ou copie sugestões geradas pela IA." },
  { icon: LineChart, title: "Acompanhe a evolução", desc: "Monitore seu score, SSI e crescimento ao longo do tempo." },
];

export default function HowItWorks() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="como-funciona" ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal text-center mb-20">
          <span className="micro-cap text-surface-muted mb-4 block">Como Funciona</span>
          <h2 className="display-xl text-white mb-4">
            Cinco passos para um <span className="text-surface-muted">perfil imbatível</span>
          </h2>
          <p className="body-lg text-surface-muted max-w-xl mx-auto">
            Do diagnóstico ao resultado: um processo simples, guiado por IA e focado em impacto real.
          </p>
        </div>
        <div className="relative">
          <div className="absolute left-6 lg:left-1/2 top-0 bottom-0 w-px bg-hairline -translate-x-1/2" />
          <div className="space-y-12 lg:space-y-16">
            {steps.map((step, i) => (
              <div key={step.title} className={`reveal flex items-center gap-6 lg:gap-12 ${i % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"}`}>
                <div className={`flex-1 ${i % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                  <div className="glass rounded-lg p-6 inline-block max-w-md">
                    <h3 className="text-[17px] font-semibold text-surface mb-2">{step.title}</h3>
                    <p className="body-md text-surface-muted">{step.desc}</p>
                  </div>
                </div>
                <div className="relative z-10 flex-shrink-0">
                  <div className="w-11 h-11 rounded-full bg-[#0a66c2] border-2 border-surface flex items-center justify-center">
                    <step.icon className="w-4.5 h-4.5 text-white" strokeWidth={1.5} />
                  </div>
                </div>
                <div className="flex-1 hidden lg:block" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
