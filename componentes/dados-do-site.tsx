/** Dados estruturados para buscadores: quem faz, o que é e onde fica. Só fatos, sem nota nem avaliação. */
const DADOS = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'WebSite', '@id': 'https://linkedin.sysresearch.com.br/#site', url: 'https://linkedin.sysresearch.com.br', name: 'LinkedinPro', inLanguage: 'pt-BR', publisher: { '@id': 'https://linkedin.sysresearch.com.br/#autor' } },
    { '@type': 'Person', '@id': 'https://linkedin.sysresearch.com.br/#autor', name: 'Estevam Souza', url: 'https://www.estevamsouza.com.br' },
    { '@type': 'SoftwareApplication', name: 'LinkedinPro', url: 'https://linkedin.sysresearch.com.br', applicationCategory: 'BusinessApplication', operatingSystem: 'Web', inLanguage: 'pt-BR', description: 'Diagnóstico do perfil do LinkedIn, comparação com vagas e ajuda para escrever.', author: { '@id': 'https://linkedin.sysresearch.com.br/#autor' } },
  ],
};
export const DadosDoSite = () => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(DADOS).replace(/</g, '\\u003c') }} />;
