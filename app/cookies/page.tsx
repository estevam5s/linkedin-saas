import StaticPage from "@/components/landing/StaticPage";

export default function CookiesPage() {
  const sections = [
    { title: "1. O que são cookies?", content: "Cookies são pequenos arquivos de texto armazenados no seu navegador para melhorar sua experiência na plataforma." },
    { title: "2. Cookies que usamos", content: "Usamos cookies essenciais (autenticação, segurança), de performance (analytics) e funcionais (preferências de tema, idioma)." },
    { title: "3. Cookies de terceiros", content: "Não usamos cookies de publicidade ou rastreamento de terceiros. Apenas cookies próprios para funcionalidade." },
    { title: "4. Gerenciamento", content: "Você pode gerenciar ou desativar cookies nas configurações do seu navegador. Cookies essenciais são necessários para a plataforma funcionar." },
  ];

  return (
    <StaticPage title="Cookies" subtitle="Como usamos cookies para melhorar sua experiência.">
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
