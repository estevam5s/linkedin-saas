import StaticPage from "@/components/landing/StaticPage";

export default function LGPDPage() {
  const sections = [
    { title: "1. Base legal", content: "O tratamento de dados pessoais na LinkedinPro é fundamentado no consentimento do titular e na execução de contrato, conforme a Lei nº 13.709/2018 (LGPD)." },
    { title: "2. Dados coletados", content: "Coletamos dados necessários para a prestação do serviço: nome, email, URL do perfil do LinkedIn e dados públicos do perfil. Não coletamos dados sensíveis." },
    { title: "3. Finalidade", content: "Os dados são utilizados exclusivamente para análise de perfil, geração de sugestões, cálculo de scores e melhoria contínua da plataforma." },
    { title: "4. Direitos do titular", content: "Você tem direito a: confirmar existência de tratamento, acessar dados, corrigir, anonimizar, portar, eliminar dados e revogar consentimento." },
    { title: "5. Encarregado (DPO)", content: "Para exercer seus direitos ou tirar dúvidas sobre privacidade, contate nosso DPO: dpo@linkedinpro.app" },
    { title: "6. Segurança", content: "Adotamos medidas técnicas e organizacionais para proteger seus dados: criptografia, controle de acesso, auditorias e treinamento de equipe." },
    { title: "7. Retenção", content: "Mantemos seus dados apenas pelo tempo necessário para a prestação do serviço. Após exclusão da conta, os dados são removidos em 30 dias." },
  ];

  return (
    <StaticPage title="LGPD" subtitle="Política de privacidade em conformidade com a Lei Geral de Proteção de Dados.">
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
