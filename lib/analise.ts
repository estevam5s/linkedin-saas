export type Perfil = { nome: string; objetivo?: string | null; palavras: string[]; titulo?: string | null; sobre?: string | null; local?: string | null; setor?: string | null; endereco?: string | null; competencias: string[]; idiomas: string[]; formacao?: string | null; tem_foto: boolean; tem_capa: boolean; url_propria: boolean; recomendacoes: number; meta_posts: number; meta_conversas: number };
export type Experiencia = { id: string; cargo: string; empresa: string; inicio?: string | null; fim?: string | null; descricao?: string | null };
export const LIMITES = { titulo: 220, sobre: 2600, experiencia: 2000, post: 3000, convite: 300 } as const;
export const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const raiz = (p: string) => (p.length > 4 ? p.replace(/(oes|aes)$/, 'ao').replace(/(?<=[rz])es$/, '').replace(/s$/, '') : p);
const quebra = (t: string) => semAcento(t).split(/[^a-z0-9+#.]+/).map((p) => p.replace(/^\.+|\.+$/g, '')).filter(Boolean).map(raiz);
/** Procura a palavra ou expressão inteira: "ti" não casa com "time". */
export function achador(texto: string) { const base = ` ${quebra(texto).join(' ')} `; return (termo: string) => { const q = quebra(termo).join(' '); return !!q && base.includes(` ${q} `); }; }
export const CHAVOES = ['proativo', 'proativa', 'dinâmico', 'dinâmica', 'apaixonado por', 'apaixonada por', 'fora da caixa', 'vasta experiência', 'foco em resultados', 'focado em resultados', 'focada em resultados', 'trabalho em equipe', 'resiliente', 'mindset', 'mão na massa', 'guru', 'ninja', 'agregar valor', 'perfil analítico'];
export const chavoesEm = (t: string) => { const tem = achador(t); return CHAVOES.filter(tem); };
const TELA: Record<string, string> = { titulo: '/dashboard/textos', sobre: '/dashboard/textos?campo=sobre', perfil: '/dashboard/perfil' };
export type Item = { id: string; grupo: Grupo; nome: string; peso: number; feito: number; dica: string; onde: string };
export type Grupo = 'Título' | 'Sobre' | 'Experiência' | 'Palavras da área' | 'Cartão de visita';
export const GRUPOS: [Grupo, number, string][] = [['Título', 20, 'A linha debaixo do seu nome'], ['Sobre', 22, 'O resumo que abre o perfil'], ['Experiência', 25, 'Cargos com datas e resultados'], ['Palavras da área', 15, 'O que se digita na busca'], ['Cartão de visita', 18, 'Foto, capa, endereço e cidade']];
/** Nota de 0 a 100 por regras fixas. É a nossa régua, não a do LinkedIn. */
export function avaliar(p: Perfil, exps: Experiencia[]): { nota: number; itens: Item[]; grupos: { nome: Grupo; peso: number; pontos: number }[] } {
  const ti = (p.titulo || '').trim(), so = (p.sobre || '').trim(), rec = [...exps].sort((a, b) => (b.fim || '9999').localeCompare(a.fim || '9999') || (b.inicio || '').localeCompare(a.inicio || '')).slice(0, 3);
  const alvo = p.palavras.filter(Boolean), tudo = achador([ti, so, p.competencias.join(' . '), ...exps.flatMap((e) => [e.cargo, e.descricao || ''])].join(' . ')), acha = alvo.filter(tudo), noTi = achador(ti), noIni = achador(so.slice(0, 300)), cha = so ? chavoesEm(so) : [];
  const parte = (l: Experiencia[], f: (e: Experiencia) => boolean) => (l.length ? l.filter(f).length / l.length : 0), lim = (v: number) => Math.max(0, Math.min(1, v));
  const i = (id: string, grupo: Grupo, nome: string, peso: number, feito: number | boolean, dica: string, onde: string): Item => ({ id, grupo, nome, peso, feito: Number(feito), dica, onde: TELA[onde] });
  const itens = [
    i('t1', 'Título', 'Título escrito por você', 8, lim(ti.length / 40), ti ? 'Passe de 40 letras: só o cargo diz pouco sobre o que você faz.' : 'Sem título, aparece só o cargo atual.', 'titulo'),
    i('t2', 'Título', 'Espaço bem usado', 4, lim(ti.length / 100), `Você usa ${ti.length} dos ${LIMITES.titulo} caracteres. A partir de 100 já conta inteiro.`, 'titulo'),
    i('t3', 'Título', 'Palavra da área no título', 8, alvo.some(noTi), alvo.length ? `Inclua uma destas: ${alvo.slice(0, 3).join(', ')}.` : 'Escolha as palavras da sua área em Meu perfil.', alvo.length ? 'titulo' : 'perfil'),
    i('s1', 'Sobre', 'Resumo com conteúdo', 8, lim(so.length / 600), `São ${so.length} caracteres. A partir de 600 já conta inteiro; o limite é ${LIMITES.sobre.toLocaleString('pt-BR')}.`, 'sobre'),
    i('s2', 'Sobre', 'O começo diz a que veio', 5, alvo.some(noIni), 'Só as primeiras linhas aparecem antes do "ver mais". Ponha ali uma palavra da sua área.', 'sobre'),
    i('s3', 'Sobre', 'Como falar com você', 4, /@|mensagem|contato|escreva|fale|converse|whats|telefone/i.test(so), 'Feche o texto dizendo como e para que devem chamar você.', 'sobre'),
    i('s4', 'Sobre', 'Sem frase pronta', 5, so ? lim(1 - cha.length / 3) : 0, cha.length ? `Troque por um fato: ${cha.join(', ')}.` : 'Escreva o resumo para este item contar.', 'sobre'),
    i('e1', 'Experiência', 'Cargos cadastrados', 5, exps.length > 0, 'Inclua ao menos o cargo mais recente.', 'perfil'),
    i('e2', 'Experiência', 'Cargos recentes com descrição', 10, parte(rec, (e) => (e.descricao || '').trim().length >= 120), 'Conte em 120 letras ou mais o que fazia em cada um dos três últimos.', 'perfil'),
    i('e3', 'Experiência', 'Resultado com número', 6, parte(rec, (e) => /\d/.test(e.descricao || '')), 'Prazo, volume, tamanho da equipe: um número verdadeiro por cargo já ajuda.', 'perfil'),
    i('e4', 'Experiência', 'Datas preenchidas', 4, parte(exps, (e) => !!e.inicio), 'Cargo sem data parece buraco no histórico.', 'perfil'),
    i('p1', 'Palavras da área', 'Palavras da área no perfil', 10, alvo.length ? acha.length / alvo.length : 0, alvo.length ? `Faltam: ${alvo.filter((x) => !acha.includes(x)).slice(0, 5).join(', ')}.` : 'Escolha de 5 a 15 palavras em Meu perfil.', 'perfil'),
    i('p2', 'Palavras da área', 'Cinco competências ou mais', 5, lim(p.competencias.length / 5), `Você tem ${p.competencias.length}.`, 'perfil'),
    i('c1', 'Cartão de visita', 'Foto', 6, p.tem_foto, 'Rosto visível, fundo simples e luz de frente.', 'perfil'),
    i('c2', 'Cartão de visita', 'Imagem de capa', 3, p.tem_capa, 'A capa padrão é espaço desperdiçado.', 'perfil'),
    i('c3', 'Cartão de visita', 'Endereço com o seu nome', 3, p.url_propria, 'Troque o endereço com números por um com o seu nome.', 'perfil'),
    i('c4', 'Cartão de visita', 'Cidade', 2, !!p.local, 'Quem procura costuma filtrar por lugar.', 'perfil'),
    i('c5', 'Cartão de visita', 'Formação', 2, !!p.formacao, 'Curso técnico e livre também contam.', 'perfil'),
    i('c6', 'Cartão de visita', 'Uma recomendação', 2, p.recomendacoes > 0, 'Peça a alguém que trabalhou com você.', 'perfil'),
  ];
  const pts = (l: Item[]) => l.reduce((s, x) => s + x.peso * x.feito, 0);
  return { nota: Math.round(pts(itens)), itens, grupos: GRUPOS.map(([nome, peso]) => ({ nome, peso, pontos: Math.round(pts(itens.filter((x) => x.grupo === nome))) })) };
}

const VAZIAS = new Set(quebra(`a o as os um uma uns umas de da do das dos em no na nos nas por para pra com sem sob sobre entre ate e ou que se nao mais menos muito como quando onde qual quais quem seu sua seus suas nosso nossa nossos nossas este esta esse essa isso isto aquele ao aos pela pelo pelas pelos ser estar ter ha foi sao sera tambem ja so todo toda todos todas cada outro outra outros outras voce voces nos eles elas lhe me te vai vamos pode podem deve devem ira
 the of and or to in for with on at by from an is are be as we you your our will have has this that it their who
 vaga empresa trabalho trabalhar area atividade responsabilidade requisito desejavel obrigatorio diferencial beneficio experiencia conhecimento vivencia habilidade capacidade candidato profissional atuacao atuar buscar busca buscamos procurar procuramos oferecemos garantir realizar apoiar participar desenvolver acompanhar ano anos mes dia dias hora horas bom boa boas bons novo nova novos novas forma sendo etc vale plano saude odontologico refeicao alimentacao transporte seguro vida auxilio salario contratacao clt pj presencial hibrido remoto local cidade segunda sexta horario brasil sao paulo rio principal principais descricao perfil dado time equipe pessoa pessoas oportunidade cargo funcao superior completo cursando formacao ensino inscricao inscreva processo seletivo etapa junto dentro alem atraves partir uso utilizar fazer dominio solido solida avancado avancada intermediario basico facilidade interesse
 experience knowledge skill skills work team job role company ability strong years looking plus benefits required requirements`));
const CONHECIDOS = 'excel,power bi,sql,python,sap,totvs,protheus,tableau,looker,java,javascript,typescript,react,node,angular,vue,php,kotlin,swift,docker,kubernetes,aws,azure,google cloud,linux,git,scrum,kanban,agile,ágil,figma,photoshop,illustrator,indesign,autocad,revit,solidworks,inglês,espanhol,francês,libras,crm,erp,salesforce,hubspot,seo,google ads,meta ads,google analytics,copywriting,contabilidade,controladoria,dre,fluxo de caixa,orçamento,conciliação bancária,auditoria,compliance,lgpd,logística,estoque,compras,negociação,prospecção,vendas,pós-venda,atendimento,recrutamento e seleção,folha de pagamento,treinamento,liderança,gestão de projetos,gestão de pessoas,indicadores,kpi,okr,machine learning,estatística,etl,data warehouse,api,rest,cibersegurança,itil,redes,active directory,suporte técnico,helpdesk,nr10,manutenção preventiva,lean,six sigma,5s,iso 9001,enfermagem,pedagogia,jurídico,contratos,licitação,power query,vba,google sheets,looker studio,snowflake,databricks,spark,airflow,mongodb,postgresql,mysql,oracle'.split(',');
export type Termo = { termo: string; vezes: number; tem: boolean };
/** Termos da vaga por contagem e por uma lista de ferramentas conhecidas. Sem adivinhar: só entra o que está escrito nela. */
export function compararVaga(vaga: string, perfil: string, ignorar: string[] = []): { termos: Termo[]; cobre: number } {
  const n: Map<string, { mostra: string; vezes: number; peso: number }> = new Map(), fora = new Set(ignorar.map((x) => quebra(x).join(' ')));
  const põe = (chave: string, mostra: string, peso: number) => { const x = n.get(chave); if (x) { x.vezes++; x.peso = Math.max(x.peso, peso); } else n.set(chave, { mostra, vezes: 1, peso }); };
  const na = achador(vaga); const base = ` ${quebra(vaga).join(' ')} `;
  for (const c of CONHECIDOS) if (na(c)) { const k = quebra(c).join(' '); const i = semAcento(vaga).indexOf(semAcento(c)), igual = semAcento(vaga).length === vaga.length && i >= 0; n.set(k, { mostra: igual ? vaga.slice(i, i + c.length) : c, vezes: base.split(` ${k} `).length - 1, peso: 5 }); }
  const dentro = (k: string) => Array.from(n.keys()).some((x) => x.includes(' ') && ` ${x} `.includes(` ${k} `)); const achados: typeof n = new Map(n);
  for (const frase of vaga.split(/[\n;:!?•]|[.,()](?=\s|$)/)) {
    const ps = frase.trim().split(/[^\p{L}\p{N}+#./-]+/u).map((p) => p.replace(/^[.\-/]+|[.\-/]+$/g, '')).filter(Boolean);
    ps.forEach((p, j) => { const k = quebra(p).join(' '); if (!k || k.length < 2 || VAZIAS.has(k) || /^[\d./-]+$/.test(k) || achados.has(k) || (dentro(k) && !n.has(k))) return; põe(k, p, /[A-Z].*[A-Z0-9]|[a-z][A-Z]|[+#]/.test(p) ? 4 : j > 0 && /^[A-Z]/.test(p) ? 2 : 0);
      const q = ps[j + 1] && quebra(ps[j + 1]).join(' '); if (q && !VAZIAS.has(q) && q.length > 3 && k.length > 3) põe(`${k} ${q}`, `${p} ${ps[j + 1]}`.toLowerCase(), 0); });
  }
  const tem = achador(perfil); let l = Array.from(n, ([k, x]) => ({ k, ...x })).filter((x) => !fora.has(x.k) && (x.peso >= 2 || x.vezes >= 2));
  l = l.filter((x) => x.k.includes(' ') || x.peso >= 4 || !l.some((y) => y.k.includes(' ') && y.vezes >= x.vezes && ` ${y.k} `.includes(` ${x.k} `)));
  const termos = l.sort((a, b) => b.peso + b.vezes * 1.5 - (a.peso + a.vezes * 1.5) || a.mostra.localeCompare(b.mostra)).slice(0, 28).map((x) => ({ termo: x.mostra, vezes: x.vezes, tem: tem(x.mostra) }));
  return { termos, cobre: termos.length ? Math.round((termos.filter((t) => t.tem).length / termos.length) * 100) : 0 };
}
export const textoDoPerfil = (p: Perfil, exps: Experiencia[]) => [p.titulo, p.sobre, p.setor, p.formacao, p.competencias.join(' . '), p.idiomas.join(' . '), ...exps.flatMap((e) => [e.cargo, e.empresa, e.descricao])].filter(Boolean).join(' . ');
/** Troca {nome}, {empresa} e {cargo}. O que não tem valor continua entre chaves, para ninguém enviar com buraco. */
export const preencher = (t: string, v: Record<string, string | null | undefined>) => t.replace(/\{(\w+)\}/g, (tudo, k) => (k === 'nome' ? v.nome?.trim().split(/\s+/)[0] : v[k]) || tudo);
