<p><picture><source media="(prefers-color-scheme: dark)" srcset="public/brand/logo-claro.png"><img src="public/brand/logo.png" alt="LinkedinPro" width="320"></picture></p>

O perfil pronto antes da vaga abrir. O LinkedinPro lê o seu perfil do LinkedIn em PDF, mostra o que falta com uma nota aberta de 0 a 100, compara o perfil com cada anúncio e organiza contatos, mensagens e posts.

- Site e painel: https://linkedin.sysresearch.com.br (também em https://linkedin-saas-dusky.vercel.app)
- Contas por convite. Não há cadastro aberto.
- Projeto independente, sem vínculo com o LinkedIn. LinkedIn é marca da LinkedIn Corporation.

![Visão geral do painel, com dados de exemplo](public/telas/inicio.webp)

## O que faz

| Área | Detalhe |
|---|---|
| Visão geral | Nota do perfil, o que mais sobe a nota, meta da semana, atividade do mês e do ano, próximos passos |
| Diagnóstico | 19 itens com peso fixo, somando 100, cada um com o que fazer |
| Título e Sobre | Contador, corte da busca, nota antes e depois, versões guardadas, rascunho com IA |
| Meu perfil | Objetivo, palavras da área, cargos, competências e metas |
| Importar | PDF do perfil ou a cópia oficial de dados (.zip ou .csv), lidos no navegador |
| Vagas | Quadro da vaga salva à proposta; termos do anúncio que faltam no perfil; quem você conhece na empresa |
| Contatos | Conexões importadas, histórico de conversa e dia de retomar |
| Mensagens | Modelos com nome, empresa e cargo preenchidos |
| Posts | Calendário, rascunhos e resultado de cada publicação |
| Números | Visualizações, buscas, seguidores e SSI anotados por semana |
| Relatório | Resumo por mês, planilha e impressão |
| Administração | Contas, papéis e mensagens do site. Não mostra o perfil de ninguém |

A comparação com uma vaga também funciona no site, sem conta, em `/comparar`.

O que ele não faz, de propósito: não entra na conta do LinkedIn, não pede a senha, não publica, não envia convite ou mensagem e não coleta dados de páginas. O LinkedIn não entrega os números do perfil a outros sistemas, por isso eles são anotados à mão.

## Regras

- A nota é nossa e fica em `lib/analise.ts`: Título 20, Sobre 22, Experiência 25, Palavras da área 15, Cartão de visita 18.
- Os termos do anúncio são contados por regra, sem IA. O usuário pode descartar um termo.
- A IA só roda com um clique, no servidor, e nada é salvo sem escolha. São 40 pedidos por conta e 600 no total por dia, contados no banco (`lk_ia_gastar`).
- Para a IA vão cargos, competências e o texto do perfil. Não vão nome, e-mail, contatos nem números.
- Repetir a importação não duplica conexões nem cargos.

## Como é feito

Next.js 16, React 19, TypeScript e Tailwind. Os dados ficam no Supabase próprio, em tabelas `lk_*`, e o navegador fala direto com ele. A proteção mora no banco: cada tabela tem regra por dono (RLS), conferida por `testes/banco`.

```
app/            site, login, painel (dashboard) e IA (api/ia)
componentes/    peças do site e do painel; bento.tsx são os gráficos da visão geral
lib/            analise.ts (nota e comparação), importar.ts (PDF e CSV), resumo.ts, conteudo.ts (textos)
banco/          SQL das tabelas, regras e funções (pode rodar de novo)
testes/         nota, comparação e importação; testes/banco ataca as permissões
```

## Rodar

```bash
cp .env.example .env.local   # Supabase (chave pública) e chave da NVIDIA
npm install
npm run dev
npm test                     # nota, comparação e importação
bash testes/banco/rodar.sh   # permissões, em um Postgres local no Docker
```

`NVIDIA_API_KEY` fica só no servidor. Nunca coloque a chave `service_role` neste projeto.

## Publicar

Projeto `linkedin-saas` no time `sistemas-c993` da Vercel, sem Git ligado: enviar para o GitHub não publica. A partir de uma cópia limpa (`git archive`), `vercel deploy --prod --skip-domain`, conferir e `vercel promote`. Mudou o SQL? Rode `banco/linkedinpro.sql` no Postgres e depois `notify pgrst, 'reload schema'`.

## Marca

O L é uma cadeira, e alguém já está sentado nela: a vaga ocupada.

<img src="public/brand/simbolo.svg" alt="" width="72"> <img src="public/brand/icone.svg" alt="" width="72">

| Cor | Código | Uso |
|---|---|---|
| Tinta | `#072025` | textos e fundo escuro (a cadeira usa `#0A2A30`) |
| Coral | `#F07F5F` | a pessoa e os destaques |
| Petróleo | `#0F5C64` | botões e seleção no painel |
| Sálvia | `#A9C6B4` | fundos do site |

DM Sans no site e Geist no painel. Arquivos em `public/brand/`: símbolo colorido, claro, preto, branco, ícone e logo em PNG.
