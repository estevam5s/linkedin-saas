import StaticPage from "@/components/landing/StaticPage";

export default function CentralAjudaPage() {
  const faqs = [
    { q: "Como conectar meu perfil do LinkedIn?", a: "Vá em Configurações > Perfil e clique em Conectar LinkedIn. O processo é seguro e leva menos de 30 segundos." },
    { q: "Com que frequência o score é atualizado?", a: "O score é recalculado a cada 24 horas automaticamente, considerando mudanças no seu perfil e no mercado." },
    { q: "Posso exportar relatórios?", a: "Sim, na seção Relatórios do dashboard você pode exportar análises completas em PDF." },
    { q: "A IA funciona em português?", a: "Sim, toda a geração de conteúdo é em português natural e profissional, adaptado ao seu nicho." },
    { q: "Como cancelar minha assinatura?", a: "Acesse Configurações > Assinatura e clique em Cancelar. Sem fidelidade, sem multa." },
    { q: "Meus dados estão seguros?", a: "Utilizamos criptografia ponta a ponta e nunca armazenamos suas credenciais do LinkedIn." },
  ];

  return (
    <StaticPage title="Central de Ajuda" subtitle="Encontre respostas para as perguntas mais frequentes sobre a LinkedinPro.">
      <div className="space-y-3">
        {faqs.map((f, i) => (
          <div key={i} className="glass rounded-lg p-5">
            <h3 className="text-[15px] font-semibold text-surface mb-2">{f.q}</h3>
            <p className="body-md text-surface-secondary">{f.a}</p>
          </div>
        ))}
      </div>
      <div className="glass rounded-lg p-6 mt-8 flex items-center gap-4">
        <div className="text-[14px] text-surface-secondary flex-1">Não encontrou o que precisa? Nossa equipe está pronta para ajudar.</div>
        <a href="/contato" className="btn-ghost-pill btn-ghost-pill-sm">Falar com suporte</a>
      </div>
    </StaticPage>
  );
}
