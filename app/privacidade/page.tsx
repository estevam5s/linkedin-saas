import StaticPage from "@/components/landing/StaticPage";

export default function PrivacidadePage() {
  const sections = [
    { title: "1. Coleta de dados", content: "Coletamos apenas os dados necessários para fornecer nosso serviço: URL do seu perfil do LinkedIn, dados públicos do perfil e métricas de uso da plataforma. Não acessamos mensagens privadas, conexões ou dados sensíveis." },
    { title: "2. Uso dos dados", content: "Utilizamos seus dados para analisar seu perfil, gerar sugestões com IA, calcular scores e monitorar evolução. Nunca vendemos seus dados a terceiros." },
    { title: "3. Armazenamento", content: "Seus dados são armazenados em servidores criptografados localizados no Brasil. Mantemos seus dados apenas enquanto sua conta estiver ativa." },
    { title: "4. Compartilhamento", content: "Não compartilhamos seus dados com terceiros, exceto quando exigido por lei ou com seu consentimento explícito." },
    { title: "5. Seus direitos", content: "Você pode acessar, corrigir, exportar ou excluir seus dados a qualquer momento através das configurações da sua conta." },
    { title: "6. Segurança", content: "Utilizamos criptografia ponta a ponta, autenticação de dois fatores e auditorias de segurança regulares para proteger seus dados." },
  ];

  return (
    <StaticPage title="Privacidade" subtitle="Como coletamos, usamos e protegemos seus dados.">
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
