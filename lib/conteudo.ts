import { EMAIL } from './produto';
export type Area = { nome: string; texto: string; tela: string; alt: string; itens: string[] };
export const RECURSOS: Area[] = [
  { nome: 'Uma nota que você consegue conferir', tela: 'diagnostico', alt: 'Diagnóstico do perfil com a nota de 0 a 100 e a lista de itens', texto: 'São 19 itens com peso fixo, somando 100. Cada um diz quanto vale, quanto você já tem e o que falta. Não há fórmula escondida: mudou o texto, a nota muda na hora.', itens: ['Título, Sobre, experiência, palavras da área e cartão de visita', 'O item que mais sobe a nota aparece primeiro', 'Aponta frase pronta e diz qual é'] },
  { nome: 'Título e Sobre com versões', tela: 'textos', alt: 'Editor do título do perfil com contador, nota e versões guardadas', texto: 'Escreva com o contador do lado, veja onde o texto é cortado e quais palavras da sua área já aparecem. Cada versão fica guardada com a data em que entrou no ar.', itens: ['Mostra a nota antes e depois da mudança', 'Rascunho da IA com base no que você já fez', 'Volta para uma versão antiga em um clique'] },
  { nome: 'Um currículo para cada vaga', tela: 'curriculo', alt: 'Editor de currículo com a folha ao lado', texto: 'Comece pelos dados do perfil ou cole o currículo que você já tem. O conteúdo é um só e serve a oito modelos de página. A folha muda ao lado enquanto você escreve.', itens: ['Sai em PDF com texto de verdade, em Word e em texto', 'Conferência com 14 regras e termos do anúncio', 'Carta, perguntas de entrevista e versão em inglês com rascunho da IA'] },
  { nome: 'Cada vaga comparada com o seu perfil', tela: 'vaga', alt: 'Página de uma vaga com os termos que já aparecem no perfil e os que faltam', texto: 'Cole o anúncio. O LinkedinPro separa os termos que contam e mostra quais já estão no seu perfil. O que falta e é verdade, você inclui. O que não importa, você descarta.', itens: ['Quadro de vagas do anúncio à proposta', 'Quem você já conhece na empresa', 'Próximo passo com data'] },
  { nome: 'Contatos que não esfriam', tela: 'contatos', alt: 'Lista de contatos com última conversa e data para retomar', texto: 'Importe as suas conexões do arquivo oficial do LinkedIn, anote o que foi conversado e marque quando voltar a falar. A visão geral lembra na data.', itens: ['Quem está sem conversa há 90 dias', 'Modelos com nome, empresa e cargo preenchidos', 'Nada é enviado sozinho'] },
  { nome: 'Posts, da ideia ao resultado', tela: 'posts', alt: 'Calendário do mês com posts marcados e publicados', texto: 'Um calendário para as ideias, os rascunhos e o que já saiu. Depois de publicar, anote impressões e reações para saber que assunto funciona.', itens: ['Contador de caracteres', 'Taxa de interação por post', 'Rascunho da IA a partir da sua experiência'] },
  { nome: 'Visualizações, buscas e SSI em gráfico', tela: 'numeros', alt: 'Gráfico de visualizações do perfil e as quatro partes do SSI', texto: 'O LinkedIn mostra o número de hoje e esconde o caminho. Anote uma vez por semana e veja se a mudança no título mexeu nas buscas.', itens: ['As quatro partes do SSI, lado a lado', 'Relatório por mês, com planilha', 'Impressão em uma página'] },
];
export const LIMITES_LI: [string, string, string][] = [['Título do perfil', '220', 'Na busca e nos comentários aparece só o começo'], ['Sobre', '2.600', 'As primeiras linhas ficam antes do "ver mais"'], ['Post', '3.000', 'Só a abertura aparece sem clique'], ['Nota de convite', '200 ou 300', 'Depende do tipo da conta']];
export const PERGUNTAS: [string, string][] = [
  ['Preciso dar a minha senha do LinkedIn?', 'Não. O LinkedinPro não entra na sua conta e não pede senha. Você baixa o PDF do perfil ou a cópia oficial dos seus dados e escolhe o arquivo aqui.'],
  ['Ele publica ou manda mensagem por mim?', 'Não. Robô que age no seu lugar fere as regras do LinkedIn e pode bloquear a conta. Aqui você prepara o texto, copia e envia com as suas mãos.'],
  ['De onde vem a nota?', 'De 19 regras nossas, com pesos visíveis no painel. O LinkedIn não divulga uma nota de perfil nem participa desta. O SSI, que é a medida deles, você anota à parte.'],
  ['A IA inventa coisas sobre mim?', 'Ela recebe só o que está no seu perfil, com a instrução de não criar número, empresa ou resultado, e deixa entre colchetes o que falta. Mesmo assim pode errar: todo texto dela aparece como rascunho para você conferir.'],
  ['Uma nota alta garante entrevista?', 'Não. Ela mostra se o perfil está completo e fácil de achar. A decisão continua sendo de quem contrata.'],
  ['Quanto custa?', `As contas são abertas por convite, sem cobrança nesta fase. Para pedir a sua, use a página de contato ou escreva para ${EMAIL}.`],
];
export const SEGURANCA: [string, string][] = [
  ['Sem acesso à sua conta do LinkedIn', 'Não há ligação com o LinkedIn, extensão de navegador nem leitura automática de perfis. O sistema só conhece o que você escreve ou importa.'],
  ['O arquivo é lido no seu navegador', 'O PDF e o .zip são abertos no seu computador. Você marca o que quer guardar e só isso vai para o banco de dados.'],
  ['Cada conta vê só o que é dela', 'A separação é feita no banco de dados, em todas as tabelas, e testada a cada mudança. Quem administra vê nome, e-mail, último acesso e quantidade de registros. Não vê perfis, contatos nem mensagens.'],
  ['O que vai para a IA', 'Só quando você clica. Vão o título, o Sobre, os cargos, as competências, o conteúdo do currículo e o texto da tarefa. A carta de apresentação leva o seu nome. Em mensagens, vão também o primeiro nome, o cargo e a empresa de quem vai receber. Seu e-mail, telefone, endereço e a lista de contatos não vão. O texto passa pelo serviço de modelos da NVIDIA.'],
  ['Contatos são dados de outras pessoas', 'Guarde só o que precisa para conversar com elas. Se alguém pedir para sair da sua lista, exclua: o histórico de conversas sai junto.'],
  ['Levar ou apagar', 'Em Minha conta você baixa tudo em um arquivo e apaga tudo sem pedir a ninguém. Apagar não tem volta.'],
  ['O que ainda não temos', 'Entrada em duas etapas para usuários e certificação externa de segurança. Use uma senha longa, que não esteja em outro site.'],
];
export type Guia = { slug: string; titulo: string; resumo: string; partes: { t?: string; p?: string; l?: string[]; tabela?: string[][] }[] };
export const GUIAS: Guia[] = [
  { slug: 'titulo-do-perfil', titulo: 'O título que diz mais do que o cargo', resumo: 'O que cabe em 220 caracteres e o que entra primeiro.', partes: [
    { p: 'O título acompanha o seu nome em quase todo lugar: na busca, nos comentários, nos convites. Se você não escreve um, o LinkedIn costuma repetir o cargo atual.' },
    { t: 'Comece pelo que a pessoa procura', p: 'Em telas pequenas só o começo aparece. Ponha primeiro a função, do jeito que ela é escrita nos anúncios da sua área. Nome interno de cargo, como "Especialista II", diz pouco para quem é de fora.' },
    { t: 'Depois, o contexto', l: ['Para quem você faz: varejo, hospital, indústria, escola.', 'Com o quê: a ferramenta ou o método que aparece nos anúncios.', 'O que muda depois do seu trabalho, se couber em meia frase.'] },
    { t: 'Um exemplo por partes', tabela: [['Parte', 'Texto'], ['Função', 'Analista de dados'], ['Contexto', 'no varejo'], ['Ferramentas', 'SQL e Power BI'], ['Efeito', 'do estoque ao preço de cada loja']] },
    { t: 'O que tirar', p: 'Proativo, apaixonado, em busca de novos desafios. São palavras que servem para qualquer pessoa, e por isso não distinguem ninguém. O estado de quem procura vaga tem lugar próprio no perfil; não precisa ocupar o título.' }] },
  { slug: 'secao-sobre', titulo: 'Sobre: três linhas valem mais que três parágrafos', resumo: 'Como abrir, o que contar no meio e como fechar.', partes: [
    { p: 'A seção Sobre aceita até 2.600 caracteres, mas mostra só as primeiras linhas. Quem não se interessa ali não clica em "ver mais".' },
    { t: 'A abertura', p: 'Diga o que você faz e para quem, em uma ou duas frases. Evite começar pela história: "Desde criança" pode vir depois.' },
    { t: 'O meio', l: ['Dois ou três trabalhos que mostram o seu jeito de resolver.', 'Um número verdadeiro em cada um: prazo, volume, tamanho da equipe.', 'As palavras da área, dentro de frases, sem lista solta no fim.'] },
    { t: 'O fim', p: 'Diga para que devem chamar você e por onde. Um e-mail próprio para isso evita expor o pessoal.' },
    { t: 'Teste rápido', p: 'Troque o seu nome pelo de um colega. Se o texto continuar valendo, ele ainda está genérico.' }] },
  { slug: 'ler-um-anuncio', titulo: 'Como ler um anúncio de vaga', resumo: 'O que é exigência, o que é desejo e o que levar para o perfil.', partes: [
    { p: 'Anúncio de vaga costuma misturar o que o trabalho pede com o que a empresa gostaria. Separar os dois poupa tempo e nervos.' },
    { t: 'Procure repetição', p: 'O termo que aparece no nome da vaga, nas tarefas e nos requisitos é o centro do trabalho. O que aparece uma vez, no fim da lista, quase sempre é desejável.' },
    { t: 'Leve as palavras, não o texto', p: 'Se você faz conciliação bancária e o seu perfil diz "rotinas financeiras", troque pelo termo do anúncio. Copiar o anúncio inteiro para o Sobre é fácil de notar.' },
    { t: 'Seja honesto com o que falta', p: 'Incluir uma ferramenta que você não usa só empurra o problema para a entrevista. Melhor dizer o que é próximo e em quanto tempo você aprendeu algo parecido.' },
    { t: 'Antes de enviar', l: ['O título do seu perfil usa o nome da função?', 'O cargo mais recente mostra a tarefa principal da vaga?', 'Existe alguém na empresa com quem você já conversou?'] }] },
  { slug: 'mensagem-para-recrutador', titulo: 'A mensagem que tem resposta', resumo: 'Curta, com um pedido só e fácil de responder.', partes: [
    { p: 'Quem recruta lê muita mensagem parecida. A sua não precisa ser criativa. Precisa ser clara.' },
    { t: 'Quatro partes', l: ['De onde você viu a pessoa ou a vaga.', 'Uma frase sobre o que você faz, ligada a essa vaga.', 'Um pedido só.', 'Uma saída fácil: "se não for com você, sabe quem cuida?"'] },
    { t: 'Um exemplo', p: 'Oi, Rui. Vi a vaga de analista de dados na Rede Alfa e me candidatei hoje. Trabalho com preço e estoque no varejo há quatro anos. Você sabe dizer se a equipe fica em Florianópolis?' },
    { t: 'Se não vier resposta', p: 'Espere uma semana e escreva mais uma vez, com uma informação nova. Depois disso, siga em frente e retome em alguns meses, com outro assunto.' }] },
];
export const TERMOS = { titulo: 'Termos de uso', partes: [
  ['O que é', 'O LinkedinPro ajuda você a revisar o próprio perfil profissional, organizar vagas, contatos e posts e escrever rascunhos com ajuda de inteligência artificial.'],
  ['Sem vínculo com o LinkedIn', 'Este é um projeto independente. LinkedIn é marca da LinkedIn Corporation, que não participa, não patrocina e não aprova este sistema. O uso do LinkedIn segue as regras deles.'],
  ['Conta', 'As contas são criadas por convite e são pessoais. Guarde a sua senha e avise se notar acesso estranho.'],
  ['O que não prometemos', 'Não prometemos entrevista, contratação, posição na busca nem número de visualizações. A nota do perfil é uma régua nossa.'],
  ['Textos da IA', 'São rascunhos e podem conter erro. Você confere e responde pelo que publica ou envia.'],
  ['Dados de outras pessoas', 'Ao guardar contatos, use só o necessário e para conversar com eles. Não use o sistema para mensagem em massa.'],
  ['Encerramento', 'Você pode apagar os seus dados quando quiser. Contas usadas para prejudicar outras pessoas são encerradas.'],
  ['Contato', EMAIL]] as [string, string][] };
export const PRIVACIDADE = { titulo: 'Privacidade', partes: [
  ['O que guardamos', 'Nome, e-mail de acesso e o que você escreve ou importa: perfil, cargos, textos, vagas, contatos, conversas anotadas, posts e números.'],
  ['Para que', 'Para mostrar a você, calcular a nota e comparar com vagas. Não vendemos dados, não mostramos anúncio e não usamos rastreador.'],
  ['Inteligência artificial', 'Quando você pede um rascunho, os textos do perfil ligados ao pedido são enviados ao serviço de modelos da NVIDIA para gerar a resposta. Se for uma mensagem, vão também o primeiro nome, o cargo e a empresa de quem vai receber. Sem o seu clique, nada é enviado.'],
  ['Dados dos seus contatos', 'Ficam só na sua conta. Você decide o que anotar e pode excluir a qualquer momento.'],
  ['Mensagens pelo site', 'O formulário de contato guarda nome, e-mail, texto e endereço de rede, este último para evitar abuso.'],
  ['Onde fica', 'O banco de dados está em servidor próprio e o site na Vercel. O navegador guarda a sua sessão e a preferência de tema.'],
  ['Por quanto tempo', 'Enquanto a conta existir. Em Minha conta você baixa ou apaga tudo.'],
  ['Seus direitos', `A lei brasileira de proteção de dados garante acesso, correção e exclusão. Escreva para ${EMAIL}.`]] as [string, string][] };
