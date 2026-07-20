"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "Como a LinkedinPro analisa meu perfil?", a: "Nossa IA conecta-se ao seu perfil do LinkedIn e realiza uma varredura completa de cada seção — headline, resumo, experiências, competências, featured e recomendações. Em segundos, você recebe um diagnóstico detalhado com score, pontos fracos e sugestões priorizadas por impacto." },
  { q: "Preciso ter experiência com tecnologia?", a: "Não. A LinkedinPro foi desenhada para profissionais de qualquer área. A interface é intuitiva e as sugestões são aplicáveis com um clique ou copiáveis em segundos. Sem jargões técnicos, sem complicação." },
  { q: "Meus dados estão seguros?", a: "Sim. Utilizamos criptografia de ponta a ponta e nunca armazenamos suas credenciais. O acesso é feito via APIs oficiais do LinkedIn e você pode revogar o acesso a qualquer momento." },
  { q: "A análise é atualizada automaticamente?", a: "Sim. Após a primeira análise, a plataforma monitora seu perfil continuamente e atualiza seu score, SSI e sugestões conforme você aplica melhorias ou o mercado muda." },
  { q: "Existe versão gratuita?", a: "Sim. Você pode iniciar com a análise gratuita do seu perfil, que inclui o diagnóstico completo e seu score profissional. Para acessar sugestões ilimitadas e recursos avançados de IA, oferecemos planos premium." },
  { q: "A IA gera conteúdo em português?", a: "Sim. Nossa IA foi treinada para gerar headlines, resumos, descrições de experiência e mensagens em português natural e profissional, adaptado ao seu nicho e tom de voz." },
];

export default function FAQ() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add("visible")),
      { threshold: 0.1 }
    );
    ref.current?.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="faq" ref={ref} className="relative py-24 lg:py-32 border-t border-hairline">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="reveal text-center mb-16">
          <span className="micro-cap text-surface-muted mb-4 block">FAQ</span>
          <h2 className="display-xl text-surface mb-4">Perguntas <span className="text-surface-muted">frequentes</span></h2>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div key={i} className={`reveal glass rounded-lg overflow-hidden delay-${(i % 3) + 1}`}>
              <button className="w-full flex items-center justify-between p-5 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span className="text-[15px] font-medium text-surface pr-4">{faq.q}</span>
                <ChevronDown className={`w-4 h-4 text-surface-muted flex-shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-400 ${open === i ? "max-h-60" : "max-h-0"}`}>
                <p className="px-5 pb-5 body-md text-surface-muted">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
