"use client";

import { useScrollReveal } from "@/hooks/use-scroll";
import { Rocket, Shield, BarChart3, Users, Award, TrendingUp } from "lucide-react";

const benefits = [
  { icon: Rocket, title: "Visibilidade expandida", desc: "Apareça mais em buscas de recrutadores e alcance oportunidades que antes passavam despercebidas." },
  { icon: Shield, title: "Marca pessoal forte", desc: "Construa uma presença digital profissional que transmite autoridade e credibilidade no seu nicho." },
  { icon: BarChart3, title: "SSI elevado", desc: "Melhore seu Social Selling Index com estratégias baseadas em dados e recomendações precisas." },
  { icon: Users, title: "Networking estratégico", desc: "Conecte-se com as pessoas certas e amplie sua rede de contatos de forma inteligente e direcionada." },
  { icon: Award, title: "Perfil de alto impacto", desc: "Transforme seu perfil em uma vitrine profissional que converte visitantes em oportunidades reais." },
  { icon: TrendingUp, title: "Crescimento mensurável", desc: "Acompanhe sua evolução com métricas claras e veja o progresso real do seu posicionamento digital." },
];

export default function Benefits() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section ref={ref} className="relative py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">Benefícios</span>
          <h2 className="display-xl text-surface mb-4">
            Por que usar a <span className="text-surface-muted">LinkedinPro</span>
          </h2>
          <p className="body-lg text-surface-muted max-w-xl mx-auto">
            Mais do que otimização: uma estratégia completa para transformar seu LinkedIn em uma ferramenta de crescimento.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {benefits.map((b, i) => (
            <div key={b.title} className={`reveal-scale glass rounded-lg p-6 hover:bg-[var(--glass-bg)] hover:border-hairline-strong transition-all duration-400 delay-${(i % 3) + 1}`}>
              <div className="w-10 h-10 rounded bg-[#0a66c2]/10 border border-[#0a66c2]/20 flex items-center justify-center mb-5">
                <b.icon className="w-4.5 h-4.5 text-[#0a66c2]" strokeWidth={1.5} />
              </div>
              <h3 className="text-[16px] font-semibold text-surface mb-2">{b.title}</h3>
              <p className="body-md text-surface-muted">{b.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
