import StaticPage from "@/components/landing/StaticPage";

export default function TermosPage() {
  const sections = [
    { title: "1. Aceitação dos termos", content: "Ao usar a LinkedinPro, você concorda com estes termos. Se não concordar, não use a plataforma." },
    { title: "2. Descrição do serviço", content: "A LinkedinPro é uma plataforma de análise e otimização de perfis do LinkedIn usando inteligência artificial." },
    { title: "3. Uso aceitável", content: "Você concorda em usar a plataforma de forma ética e legal. Não pode usar para spam, automação em massa ou violar os termos do LinkedIn." },
    { title: "4. Planos e cobrança", content: "Oferecemos planos Free e pagos. Planos pagos são cobrados mensalmente e podem ser cancelados a qualquer momento." },
    { title: "5. Propriedade intelectual", content: "A plataforma, seu código e design são propriedade da LinkedinPro. Conteúdo gerado para você é seu." },
    { title: "6. Limitação de responsabilidade", content: "A LinkedinPro não garante resultados específicos (emprego, conexões). A plataforma é uma ferramenta de otimização." },
    { title: "7. Cancelamento", content: "Você pode cancelar sua assinatura a qualquer momento. O acesso continua até o fim do período pago." },
  ];

  return (
    <StaticPage title="Termos de Uso" subtitle="Os termos e condições para uso da plataforma LinkedinPro.">
      <p className="body-md text-surface-muted mb-6">Última atualização: Julho 2026</p>
      <div className="space-y-6">
        {sections.map((s, i) => (
          <div key={i} className="glass rounded-lg p-6">
            <h3 className="text-[15px] font-semibold text-surface mb-2">{s.title}</h3>
            <p className="body-md text-surface-secondary">{s.content}</p>
          </div>
        ))}
      </div>
    </StaticPage>
  );
}
