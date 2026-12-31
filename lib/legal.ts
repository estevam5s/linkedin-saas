export type Secao = { h: string; p?: string[]; l?: string[] };
export type DocLegal = { slug: string; titulo: string; resumo: string; secoes: Secao[] };

/** Mudou o texto? Atualize as duas datas. */
export const LEGAL_DATA = '31 de dezembro de 2026';
export const LEGAL_ISO = '2026-12-31';
/** Endereço medido pelo Portal de Sistemas para o quadro do SLA. */
export const LEGAL_URL = 'https://perfil.sysresearch.com.br';

/** Os textos descrevem o que o código faz hoje. Mudou cookie, login ou fornecedor, mude aqui também. */
export const LEGAL: DocLegal[] = [
  {
    slug: "termos",
    titulo: "Termos de Uso",
    resumo: "O que você pode e não pode fazer, e o que esperar do sistema.",
    secoes: [
      {
        h: "1. O que é",
        p: [
          "O LinkedinPro lê o PDF do seu perfil, dá uma nota aberta, compara o texto com vagas e ajuda a escrever e a acompanhar contatos.",
          "É um projeto independente, sem vínculo com o LinkedIn. Ele não entra na sua conta de lá e não publica por você."
        ]
      },
      {
        h: "2. Quem pode usar",
        p: [
          "As páginas públicas são abertas a todos. As contas são criadas por convite: peça a sua pela página [Contato](/contato).",
          "Quem tem acesso responde pela própria senha e avisa se desconfiar de uso por outra pessoa."
        ]
      },
      {
        h: "3. O que não pode",
        p: [
          "Tentar entrar sem autorização, testar senhas, derrubar o serviço ou procurar falhas sem combinar antes. Se achou uma falha, avise pelo formulário de contato.",
          "Importar o perfil de outra pessoa sem autorização dela ou inventar experiência com a ajuda da IA.",
          "Copiar telas, textos ou marca para se passar pelo sistema."
        ]
      },
      {
        h: "4. Limites",
        p: [
          "A nota é um critério próprio, explicado na tela, e não prevê contratação. Texto feito com IA precisa da sua revisão.",
          "O sistema é oferecido como está. O responsável responde por danos causados por dolo ou culpa e nos casos em que a lei não permite afastar a responsabilidade, inclusive o Código de Defesa do Consumidor quando ele se aplicar."
        ]
      },
      {
        h: "5. Preço",
        p: [
          "O uso é gratuito para quem recebeu convite. Se um dia houver cobrança, o preço aparece antes e só vale para quem aceitar."
        ]
      },
      {
        h: "6. Mudanças, lei e foro",
        p: [
          "Se estes termos mudarem, a data no topo da página muda junto.",
          "Vale a lei brasileira. O foro é o da comarca de Florianópolis, Santa Catarina, sem tirar do consumidor o direito de usar o foro da própria cidade."
        ]
      },
      {
        h: "7. Menores de idade",
        p: [
          "As contas são para maiores de 18 anos. Quem tem de 16 a 17 anos só usa com autorização dos pais ou do responsável, e não criamos conta para menores de 16.",
          "O sistema não foi feito para crianças e não pede dados delas. Se souber de uma conta de criança, avise pelo [formulário de contato](https://www.estevamsouza.com.br/contact) e nós apagamos."
        ]
      }
    ]
  },
  {
    slug: "privacidade",
    titulo: "Política de Privacidade",
    resumo: "Quais dados são tratados, para quê e com quem.",
    secoes: [
      {
        h: "1. Quem é responsável",
        p: [
          "O sistema é feito e mantido por Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale por aqui: [formulário de contato](https://www.estevamsouza.com.br/contact). Ele é o controlador dos dados de visita, de contato e de conta.",
          "Para os dados que cada usuário guarda sobre outras pessoas (contatos e conversas que você anota), quem decide é o usuário (controlador), e Estevam Souza só trata os dados em nome dele (operador)."
        ]
      },
      {
        h: "2. Dados de quem visita o site",
        p: [
          "Base legal: legítimo interesse em manter o site seguro e responder quem escreve (LGPD, art. 7º, IX)."
        ],
        l: [
          "Contato: nome, e-mail, mensagem e IP de quem envia o formulário, este último para barrar envios repetidos.",
          "Conversa do chat: o que você escrever, os arquivos que mandar e o e-mail, se você deixar, para responder e retomar o assunto.",
          "Registro técnico do servidor: IP, horário e endereço pedido, para segurança e para resolver defeitos."
        ]
      },
      {
        h: "3. Dados de quem entra no sistema",
        l: [
          "Conta: nome, e-mail e senha (só o resumo, no serviço de login).",
          "Perfil e currículos: cargos, textos, contatos do currículo, vagas, posts e números que você escreve ou importa.",
          "Contatos: o que você decidir anotar sobre cada pessoa."
        ]
      },
      {
        h: "4. Inteligência artificial",
        p: [
          "Quando você pede um rascunho, os textos do perfil ou do currículo ligados ao pedido vão para o serviço de modelos da NVIDIA. Telefone, e-mail e endereço do currículo não vão. A carta de apresentação leva o seu nome. Se for uma mensagem, vão também o primeiro nome, o cargo e a empresa de quem vai receber.",
          "Sem o seu clique, nada é enviado."
        ]
      },
      {
        h: "5. Com quem os dados passam",
        p: [
          "Nada é vendido nem usado para anúncio de terceiros. Pode haver entrega por ordem judicial."
        ],
        l: [
          "Vercel, Estados Unidos: hospeda as páginas e as rotas do sistema e registra os pedidos recebidos.",
          "Contabo, empresa da Alemanha: servidor contratado pelo responsável, onde ficam o banco de dados, os logins e o atendimento pelo chat (Chatwoot).",
          "NVIDIA, Estados Unidos: modelos de inteligência artificial, só quando você usa um recurso de IA."
        ]
      },
      {
        h: "6. Fora do Brasil",
        p: [
          "Parte desses fornecedores fica fora do Brasil, e a transferência segue os contratos de tratamento de dados que cada um oferece (LGPD, arts. 33 a 36)."
        ]
      },
      {
        h: "7. Por quanto tempo",
        p: [
          "Os prazos estão na [Política de Retenção e Descarte](/legal/retencao)."
        ]
      },
      {
        h: "8. Seus direitos",
        p: [
          "Você pode pedir confirmação, acesso, correção, cópia ou eliminação dos seus dados, e se opor ao tratamento, pelo [formulário de contato](https://www.estevamsouza.com.br/contact). A resposta sai em até 15 dias. Se não ficar satisfeito, procure a [ANPD](https://www.gov.br/anpd).",
          "Baixar e apagar tudo já estão em Minha conta."
        ]
      },
      {
        h: "9. Baixar os seus dados e pedir a exclusão",
        p: [
          "Quem tem conta baixa uma cópia dos dados e pede a exclusão em Painel, Conta. O pedido fica registrado e a resposta sai em até 15 dias.",
          "Quem não tem conta pede pelo [formulário de contato](https://www.estevamsouza.com.br/contact)."
        ]
      },
      {
        h: "10. Treinamento de inteligência artificial",
        p: [
          "Não usamos o seu conteúdo para treinar modelos. A IA recebe só o trecho do perfil ou da vaga ligado ao pedido.",
          "O provedor do modelo segue as regras dele, que não controlamos: não coloque senha, documento nem dado de saúde no pedido."
        ]
      },
      {
        h: "11. E-mails",
        p: [
          "Mandamos só e-mails sobre a conta e o pagamento. Não mandamos propaganda. Se isso mudar, vamos pedir uma autorização separada, que você poderá retirar em qualquer mensagem."
        ]
      }
    ]
  },
  {
    slug: "cookies",
    titulo: "Política de Cookies",
    resumo: "O que fica guardado no seu navegador.",
    secoes: [
      {
        h: "1. Visitando o site",
        p: [
          "Visitar o site não grava cookie. Não há cookie de anúncio nem ferramenta de medição."
        ]
      },
      {
        h: "2. Entrando no sistema",
        p: [
          "São dados necessários ou de preferência sua. Nenhum serve para publicidade."
        ],
        l: [
          "Código da conversa do chat, só se você abrir o chat.",
          "Sessão do login, guardada no navegador até você sair.",
          "Tema e jeito de ver o menu."
        ]
      },
      {
        h: "3. Como apagar",
        p: [
          "Limpe os dados do site nas configurações do navegador. Quem estiver conectado precisará entrar de novo."
        ]
      }
    ]
  },
  {
    slug: "lgpd",
    titulo: "LGPD: como cumprimos",
    resumo: "Como a Lei Geral de Proteção de Dados é seguida na prática.",
    secoes: [
      {
        h: "1. Papéis",
        p: [
          "O sistema é feito e mantido por Estevam Souza, desenvolvedor, pessoa física, no Brasil. Fale por aqui: [formulário de contato](https://www.estevamsouza.com.br/contact). Ele é o controlador dos dados de visita, de contato e de conta.",
          "Para os dados que cada usuário guarda sobre outras pessoas (contatos e conversas que você anota), quem decide é o usuário (controlador), e Estevam Souza só trata os dados em nome dele (operador)."
        ]
      },
      {
        h: "2. Princípios na prática",
        l: [
          "Necessidade: o sistema não pede a senha do LinkedIn.",
          "Finalidade: a IA recebe só os trechos ligados ao pedido.",
          "Transparência: estas páginas dizem o que é tratado e onde fica.",
          "Segurança: medidas descritas na [Política de Segurança da Informação](/legal/seguranca-informacao)."
        ]
      },
      {
        h: "3. Bases legais usadas",
        l: [
          "Execução do serviço: manter conectado quem tem acesso e guardar o que a pessoa lança.",
          "Legítimo interesse: segurança, combate a abuso e resposta a quem escreve.",
          "Dados de contatos anotados por você: a base legal é definida por quem os anota."
        ]
      },
      {
        h: "4. Fornecedores que tratam dados",
        l: [
          "Vercel, Estados Unidos: hospeda as páginas e as rotas do sistema e registra os pedidos recebidos.",
          "Contabo, empresa da Alemanha: servidor contratado pelo responsável, onde ficam o banco de dados, os logins e o atendimento pelo chat (Chatwoot).",
          "NVIDIA, Estados Unidos: modelos de inteligência artificial, só quando você usa um recurso de IA."
        ]
      },
      {
        h: "5. Pedidos sobre dados pessoais",
        p: [
          "Estevam Souza recebe os pedidos pelo [formulário de contato](https://www.estevamsouza.com.br/contact). Diga qual sistema e qual pedido; não mande senha nem documento na primeira mensagem.",
          "A resposta sai em até 15 dias."
        ]
      },
      {
        h: "6. Incidente",
        p: [
          "Se um incidente puder causar risco ou dano relevante, a ANPD e as pessoas afetadas são avisadas em até 3 dias úteis, como pede a Resolução CD/ANPD nº 15/2024."
        ]
      }
    ]
  },
  {
    slug: "licenca",
    titulo: "Licença de Uso do Software",
    resumo: "O que a licença permite.",
    secoes: [
      {
        h: "1. De quem é",
        p: [
          "O código, as telas e a marca do LinkedinPro são de Estevam Souza, com todos os direitos reservados (Leis 9.609/1998 e 9.610/1998). O código não é aberto.",
          "LinkedIn é marca da LinkedIn Corporation."
        ]
      },
      {
        h: "2. O que quem tem acesso pode fazer",
        p: [
          "Usar o sistema para a finalidade dele, enquanto o acesso estiver liberado. A licença é pessoal, sem exclusividade e não pode ser repassada.",
          "Os dados lançados continuam sendo de quem os lançou."
        ]
      },
      {
        h: "3. O que não pode",
        p: [
          "Copiar, vender, alugar, publicar o código ou criar um produto derivado sem autorização por escrito. A engenharia reversa só é permitida nos casos previstos em lei."
        ]
      },
      {
        h: "4. Partes de terceiros",
        p: [
          "Bibliotecas de código aberto usadas no sistema continuam com as licenças delas."
        ]
      },
      {
        h: "5. Fim da licença",
        p: [
          "O acesso termina quando você encerra a conta ou quando estas regras são descumpridas."
        ]
      }
    ]
  },
  {
    slug: "dados",
    titulo: "Acordo de Tratamento de Dados (operador)",
    resumo: "Regras para tratar dados em nome de quem usa o LinkedinPro.",
    secoes: [
      {
        h: "1. Quando vale",
        p: [
          "Vale para os dados de outras pessoas que cada usuário guarda no sistema: contatos e conversas que você anota."
        ]
      },
      {
        h: "2. Papéis",
        p: [
          "O usuário é o controlador: decide quais dados entram e por quê. Estevam Souza é o operador: trata os dados só para prestar o serviço e seguindo as instruções recebidas (LGPD, art. 39)."
        ]
      },
      {
        h: "3. Obrigações do operador",
        l: [
          "Usar os dados só para a finalidade combinada.",
          "Manter sigilo e dar acesso só a quem precisa.",
          "Aplicar as medidas da [Política de Segurança da Informação](/legal/seguranca-informacao).",
          "Avisar o controlador em até 48 horas depois de confirmar um incidente com os dados dele.",
          "Ajudar o controlador a responder pedidos de titulares e da ANPD."
        ]
      },
      {
        h: "4. Suboperadores",
        p: [
          "Um fornecedor novo é informado nesta página antes de começar a tratar os dados."
        ],
        l: [
          "Vercel, Estados Unidos: hospeda as páginas e as rotas do sistema e registra os pedidos recebidos.",
          "Contabo, empresa da Alemanha: servidor contratado pelo responsável, onde ficam o banco de dados, os logins e o atendimento pelo chat (Chatwoot).",
          "NVIDIA, Estados Unidos: modelos de inteligência artificial, só quando você usa um recurso de IA."
        ]
      },
      {
        h: "5. Obrigações do controlador",
        p: [
          "Ter base legal para os dados, informar as pessoas, manter a lista de acessos em dia e não lançar dado sensível que o sistema não peça."
        ]
      },
      {
        h: "6. Fim do serviço",
        p: [
          "Os dados são devolvidos ou apagados em até 30 dias depois do pedido, salvo o que a lei mandar guardar."
        ]
      }
    ]
  },
  {
    slug: "retencao",
    titulo: "Política de Retenção e Descarte de Dados",
    resumo: "Por quanto tempo cada dado fica e como é apagado.",
    secoes: [
      {
        h: "1. Prazos",
        l: [
          "Perfil, currículos, vagas, contatos e textos: enquanto a conta existir. Em Minha conta você apaga tudo.",
          "Mensagens do chat e do contato: até serem apagadas pelo responsável ou a pedido."
        ]
      },
      {
        h: "2. Como é apagado",
        p: [
          "O que tem prazo automático some sozinho. O resto é apagado do banco por você, pelo painel, ou pelo responsável, a seu pedido."
        ]
      },
      {
        h: "3. Cópias de segurança",
        p: [
          "Você pode baixar uma cópia dos seus dados em Minha conta.",
          "Um dado apagado pode continuar em uma cópia de segurança até ela ser substituída. Se a cópia for restaurada, a exclusão é refeita."
        ]
      },
      {
        h: "4. Quando não apagamos na hora",
        p: [
          "Quando a lei manda guardar, como nos documentos fiscais, ou quando o dado é prova em uma disputa."
        ]
      },
      {
        h: "5. Como pedir",
        p: [
          "Pelo [formulário de contato](https://www.estevamsouza.com.br/contact), com resposta em até 15 dias."
        ]
      }
    ]
  },
  {
    slug: "sla",
    titulo: "Acordo de Nível de Serviço (SLA)",
    resumo: "A meta de disponibilidade, os números medidos e o atendimento.",
    secoes: [
      {
        h: "1. O que este acordo cobre",
        p: [
          "O endereço público do LinkedinPro e as telas que ele abre."
        ]
      },
      {
        h: "2. Meta e medição",
        p: [
          "A meta é ficar no ar 99,5% do tempo. Uma checagem externa abre o endereço a cada 5 minutos; se falhar, tenta até três vezes antes de contar como queda. O resultado dos últimos 30 dias aparece no quadro desta página.",
          "É uma meta, não uma garantia: não há crédito nem multa por parada."
        ]
      },
      {
        h: "3. Atendimento",
        p: [
          "Canal: [formulário de contato](https://www.estevamsouza.com.br/contact)."
        ],
        l: [
          "Falha de segurança ou suspeita de vazamento: tratada antes de tudo.",
          "Sistema fora do ar: correção no mesmo dia, sempre que possível.",
          "Defeito que não impede o uso e sugestão: sem prazo fixo."
        ]
      },
      {
        h: "4. Manutenção",
        p: [
          "Uma atualização troca a versão no ar sem parar o sistema na maior parte das vezes. Pode haver alguns segundos de falha, sem aviso."
        ]
      },
      {
        h: "5. Fora deste acordo",
        p: [
          "Internet de quem acessa e parada de fornecedores: Vercel, Contabo, NVIDIA."
        ]
      },
      {
        h: "6. Prazos contratados",
        p: [
          "Quem precisar de prazo garantido precisa de um contrato próprio, por escrito."
        ]
      }
    ]
  },
  {
    slug: "seguranca-informacao",
    titulo: "Política de Segurança da Informação",
    resumo: "Como o sistema e os dados são protegidos.",
    secoes: [
      {
        h: "1. Objetivo",
        p: [
          "Proteger a confidencialidade, a integridade e a disponibilidade das informações, com medidas proporcionais ao risco de cada dado."
        ]
      },
      {
        h: "2. Medidas em vigor",
        l: [
          "Cada conta só enxerga os próprios registros. A regra fica no banco de dados, não só na tela.",
          "Cota de uso da IA por conta, conferida no banco.",
          "A chave da IA fica só no servidor.",
          "HTTPS em todos os endereços, com HSTS, e política de conteúdo (CSP) que recusa origens desconhecidas."
        ]
      },
      {
        h: "3. Acesso",
        p: [
          "Cada pessoa tem só o acesso de que precisa.",
          "Chaves que dão acesso total ao banco ficam só no servidor, nunca no navegador."
        ]
      },
      {
        h: "4. Mudanças no sistema",
        p: [
          "O código fica em repositório com histórico, o que permite republicar a versão anterior se uma atualização falhar."
        ]
      },
      {
        h: "5. Incidentes",
        l: [
          "Conter: tirar o acesso e trocar as chaves afetadas.",
          "Investigar pelos registros disponíveis.",
          "Corrigir e registrar a causa.",
          "Avisar a ANPD e as pessoas afetadas quando houver risco ou dano relevante."
        ]
      },
      {
        h: "6. Achou uma falha?",
        p: [
          "Avise pelo [formulário de contato](https://www.estevamsouza.com.br/contact), sem publicar antes. Não acesse dados de outras pessoas nem derrube o serviço para provar."
        ]
      },
      {
        h: "7. Revisão",
        p: [
          "Esta política é revista uma vez por ano e depois de qualquer incidente relevante."
        ]
      }
    ]
  }
];

export const docLegal = (slug: string) => LEGAL.find((d) => d.slug === slug);
