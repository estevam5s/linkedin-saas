"use client";

import { useEffect, useRef, useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight, TrendingUp, Award, Users, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll";

const testimonials = [
  {
    name: "Mariana Costa",
    role: "Product Manager @ Nimbus",
    avatar: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1",
    text: "Em 3 meses minha visibilidade triplicou. Recebi 4 propostas de empresas que nem sabiam que eu existia. A IA da LinkedinPro transformou meu perfil.",
    rating: 5,
    metric: "+312%",
    metricLabel: "Visibilidade",
    featured: true,
  },
  {
    name: "Rafael Mendes",
    role: "Software Engineer @ Vertex",
    avatar: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1",
    text: "O score subiu de 54 para 91 em seis semanas. As sugestões de headline e resumo sao absurdamente precisas.",
    rating: 5,
    metric: "54→91",
    metricLabel: "Score",
  },
  {
    name: "Juliana Alves",
    role: "Marketing Director @ Lumen",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1",
    text: "A analise de SSI me deu clareza total sobre onde estava perdendo oportunidades. Hoje meu perfil e uma vitrine que gera leads toda semana.",
    rating: 5,
    metric: "+47%",
    metricLabel: "Leads",
  },
  {
    name: "Carlos Eduardo",
    role: "Sales Executive @ Apex",
    avatar: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1",
    text: "A IA de mensagens e impressionante. Minha taxa de resposta em outreach subiu de 8% para 31%.",
    rating: 5,
    metric: "8%→31%",
    metricLabel: "Resposta",
  },
  {
    name: "Beatriz Lima",
    role: "UX Designer @ Helix",
    avatar: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1",
    text: "O checklist me guiou passo a passo. Sem achismos, sem tentativa e erro. Meu perfil finalmente reflete o nivel do meu trabalho.",
    rating: 5,
    metric: "100%",
    metricLabel: "Checklist",
  },
  {
    name: "Thiago Nunes",
    role: "Founder @ Strata",
    avatar: "https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&cs=tinysrgb&w=200&h=200&dpr=1",
    text: "Como founder, meu LinkedIn e minha vitrine. A LinkedinPro me deu uma estrutura profissional que impressiona investidores e clientes.",
    rating: 5,
    metric: "3x",
    metricLabel: "Inbound",
  },
];

const stats = [
  { icon: Users, value: "350K+", label: "Perfis otimizados" },
  { icon: Award, value: "98%", label: "Satisfação" },
  { icon: TrendingUp, value: "+47%", label: "Crescimento médio" },
  { icon: Sparkles, value: "4.9/5", label: "Avaliação média" },
];

export default function Testimonials() {
  const ref = useScrollReveal<HTMLDivElement>();
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [perView, setPerView] = useState(3);

  useEffect(() => {
    const updatePerView = () => {
      if (window.innerWidth < 640) setPerView(1);
      else if (window.innerWidth < 1024) setPerView(2);
      else setPerView(3);
    };
    updatePerView();
    window.addEventListener("resize", updatePerView);
    return () => window.removeEventListener("resize", updatePerView);
  }, []);

  const maxIndex = Math.max(0, testimonials.length - perView);

  useEffect(() => {
    if (activeIndex > maxIndex) setActiveIndex(maxIndex);
  }, [maxIndex, activeIndex]);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const anime = (await import("animejs")).default;
      if (cancelled) return;
      anime({
        targets: ".stat-card",
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 700,
        delay: anime.stagger(100, { start: 200 }),
        easing: "easeOutCubic",
      });
    })();
    return () => { cancelled = true; };
  }, []);

  const scrollBy = (dir: number) => {
    setActiveIndex((i) => Math.min(maxIndex, Math.max(0, i + dir)));
  };

  return (
    <section id="depoimentos" ref={ref} className="relative py-24 lg:py-32 border-t border-hairline overflow-hidden">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[500px] bg-[#0a66c2]/5 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14">
          <div>
            <span className="micro-cap text-surface-muted mb-4 block">Depoimentos</span>
            <h2 className="display-xl text-surface mb-4">
              Resultados <span className="text-surface-muted">reais</span>
            </h2>
            <p className="body-lg text-surface-secondary max-w-xl">
              Mais de 350 mil profissionais ja transformaram seus perfis e suas carreiras com a LinkedinPro.
            </p>
          </div>

          {/* Carousel controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => scrollBy(-1)}
              disabled={activeIndex === 0}
              aria-label="Anterior"
              className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-surface-secondary hover:text-surface hover:border-hairline-strong hover:bg-[var(--glass-bg)] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-4 h-4" strokeWidth={1.5} />
            </button>
            <button
              onClick={() => scrollBy(1)}
              disabled={activeIndex >= maxIndex}
              aria-label="Próximo"
              className="w-10 h-10 rounded-full border border-hairline flex items-center justify-center text-surface-secondary hover:text-surface hover:border-hairline-strong hover:bg-[var(--glass-bg)] transition-all duration-300 disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-4 h-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Carousel */}
        <div className="overflow-hidden -mx-3">
          <div
            ref={trackRef}
            className="flex transition-transform duration-500 ease-out"
            style={{ transform: `translateX(-${activeIndex * (100 / perView)}%)` }}
          >
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="flex-shrink-0 px-3"
                style={{ width: `${100 / perView}%` }}
              >
                <article
                  className={`relative h-full rounded-lg p-7 transition-all duration-400 hover:-translate-y-1 ${
                    t.featured
                      ? "border border-[#0a66c2]/30 bg-[#0a66c2]/[0.04]"
                      : "glass hover:border-[var(--hairline-strong)]"
                  }`}
                >
                  {/* Quote mark */}
                  <Quote className={`w-8 h-8 mb-5 ${t.featured ? "text-[#0a66c2]/50" : "text-surface-muted"}`} strokeWidth={1} />

                  {/* Rating */}
                  <div className="flex gap-0.5 mb-4">
                    {Array.from({ length: t.rating }).map((_, idx) => (
                      <Star key={idx} className="w-3.5 h-3.5 fill-[#0a66c2] text-[#0a66c2]" />
                    ))}
                  </div>

                  {/* Text */}
                  <p className="body-md text-surface-secondary mb-7 leading-relaxed flex-1">
                    "{t.text}"
                  </p>

                  {/* Metric badge */}
                  {t.metric && (
                    <div className="inline-flex items-center gap-2 mb-6 px-3 py-1.5 rounded-full bg-[var(--glass-bg)] border border-hairline">
                      <span className="text-[14px] font-bold text-[#0a66c2]">{t.metric}</span>
                      <span className="text-[10px] text-surface-muted uppercase tracking-wider">{t.metricLabel}</span>
                    </div>
                  )}

                  {/* Author */}
                  <div className="flex items-center gap-3 pt-5 border-t border-dotted border-[var(--dotted-border)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="w-11 h-11 rounded-full object-cover border border-[var(--hairline)]"
                      loading="lazy"
                    />
                    <div>
                      <div className="text-[14px] font-semibold text-surface">{t.name}</div>
                      <div className="text-[12px] text-surface-muted">{t.role}</div>
                    </div>
                  </div>
                </article>
              </div>
            ))}
          </div>
        </div>

        {/* Dots indicator */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {Array.from({ length: maxIndex + 1 }).map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveIndex(i)}
              aria-label={`Depoimento ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === activeIndex ? "w-7 bg-[#0a66c2]" : "w-1.5 bg-[var(--hairline-strong)] hover:bg-surface-muted"
              }`}
            />
          ))}
        </div>

        {/* Stats bar */}
        <div className="mt-20 pt-12 border-t border-dotted border-[var(--dotted-border)]">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="stat-card opacity-0 text-center">
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#0a66c2]/10 border border-[#0a66c2]/20 mb-3">
                  <s.icon className="w-4 h-4 text-[#0a66c2]" strokeWidth={1.5} />
                </div>
                <div className="text-[32px] font-bold text-surface mb-1">{s.value}</div>
                <div className="micro-cap text-surface-muted">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
