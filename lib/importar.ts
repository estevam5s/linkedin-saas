import { semAcento, type Perfil } from './analise.ts';
export type Cargo = { cargo: string; empresa: string; inicio: string | null; fim: string | null; descricao: string | null };
export type Conexao = { nome: string; empresa: string | null; cargo: string | null; link: string | null; email: string | null; conectado_em: string | null; chave: string };
export type Lido = { perfil: Partial<Perfil>; cargos: Cargo[]; conexoes: Conexao[] };
const MES: Record<string, number> = { jan: 1, fev: 2, feb: 2, mar: 3, abr: 4, apr: 4, mai: 5, may: 5, jun: 6, jul: 7, ago: 8, aug: 8, set: 9, sep: 9, out: 10, oct: 10, nov: 11, dez: 12, dec: 12 };
/** Lê "Jan 2020", "janeiro de 2020", "15 Dec 2025", "2020" e "2020-01-31". */
export function data(t?: string): string | null {
  const s = semAcento(t || '').trim(); let m = s.match(/^(\d{4})-(\d{2})-(\d{2})/); if (m) return m[0];
  m = s.match(/^(?:(\d{1,2})\s+(?:de\s+)?)?([a-z]{3})[a-z]*\.?\s+(?:de\s+)?(\d{4})/); if (m && MES[m[2]]) return `${m[3]}-${String(MES[m[2]]).padStart(2, '0')}-${(m[1] || '1').padStart(2, '0')}`;
  m = s.match(/^(\d{4})$/); return m ? `${m[1]}-01-01` : null;
}
/** CSV com aspas, vírgulas e quebras de linha dentro do campo. */
export function csv(t: string): string[][] {
  const r: string[][] = []; let l: string[] = [], c = '', q = false;
  for (let i = 0; i < t.length; i++) { const x = t[i]; if (q) { if (x === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += x; } else if (x === '"') q = true; else if (x === ',') { l.push(c); c = ''; } else if (x === '\n') { l.push(c.replace(/\r$/, '')); r.push(l); l = []; c = ''; } else c += x; }
  if (c || l.length) { l.push(c.replace(/\r$/, '')); r.push(l); } return r;
}
const linkOk = (u?: string) => (u && /^https?:\/\/(\w+\.)*linkedin\.com\//i.test(u) ? u.slice(0, 600) : null), lim = (t: string | undefined, n: number) => t?.trim().slice(0, n) || null;
/** Um arquivo da cópia oficial de dados. Reconhece pelo cabeçalho, não pelo nome do arquivo. */
export function lerOficial(t: string): Partial<Lido> | null {
  const T = csv(t.replace(/^\ufeff/, '')), h = T.slice(0, 12).findIndex((l) => l.includes('First Name') || l.includes('Company Name') || l.includes('School Name') || (l[0] === 'Name' && l.length <= 2)); if (h < 0) return null;
  const H = T[h], L = T.slice(h + 1).filter((l) => l.some((x) => x.trim())).map((l) => Object.fromEntries(H.map((k, i) => [k.trim(), l[i]?.trim() ?? '']))) as Record<string, string>[];
  if (H.includes('Connected On')) return { conexoes: L.flatMap((x) => { const nome = `${x['First Name']} ${x['Last Name']}`.trim(); return nome ? [{ nome: nome.slice(0, 160), empresa: lim(x.Company, 160), cargo: lim(x.Position, 200), link: linkOk(x.URL), email: lim(x['Email Address'], 200), conectado_em: data(x['Connected On']), chave: (linkOk(x.URL) || `${nome}|${x['Connected On']}`).toLowerCase().slice(0, 700) }] : []; }) };
  if (H.includes('Headline')) { const x = L[0]; return x ? { perfil: { titulo: lim(x.Headline, 400), sobre: lim(x.Summary, 5000), setor: lim(x.Industry, 160), local: lim(x['Geo Location'], 160) } } : null; }
  if (H.includes('Company Name') && H.includes('Title')) return { cargos: L.filter((x) => x.Title && x['Company Name']).map((x) => ({ cargo: x.Title.slice(0, 160), empresa: x['Company Name'].slice(0, 160), inicio: data(x['Started On']), fim: data(x['Finished On']), descricao: lim(x.Description, 5000) })) };
  if (H.includes('School Name')) return { perfil: { formacao: L.map((x) => [x['Degree Name'], x['School Name'], [x['Start Date'], x['End Date']].filter(Boolean).join(' a ')].filter(Boolean).join(', ')).join('\n').slice(0, 3000) || null } };
  if (H[0] === 'Name') { const l = L.map((x) => x.Name).filter(Boolean); return H.includes('Proficiency') ? { perfil: { idiomas: l.slice(0, 30) } } : { perfil: { competencias: l.slice(0, 200) } }; }
  return null;
}
export function juntar(ps: (Partial<Lido> | null)[]): Lido { const r: Lido = { perfil: {}, cargos: [], conexoes: [] }; for (const p of ps) if (p) { Object.assign(r.perfil, p.perfil); r.cargos.push(...(p.cargos || [])); r.conexoes.push(...(p.conexoes || [])); } const v = new Set(); r.conexoes = r.conexoes.filter((c) => !v.has(c.chave) && v.add(c.chave)); return r; }

/** Abre o .zip no próprio navegador, sem biblioteca. */
export async function abrirZip(b: ArrayBuffer): Promise<string[]> {
  const d = new DataView(b); let f = -1; for (let i = b.byteLength - 22; i >= Math.max(0, b.byteLength - 66000); i--) if (d.getUint32(i, true) === 0x06054b50) { f = i; break; } if (f < 0) throw new Error('Este .zip não abriu. Baixe de novo ou solte os arquivos .csv.');
  const r: string[] = []; let p = d.getUint32(f + 16, true), soma = 0; const dec = new TextDecoder();
  for (let k = d.getUint16(f + 10, true); k > 0 && d.getUint32(p, true) === 0x02014b50; k--) {
    const modo = d.getUint16(p + 10, true), tam = d.getUint32(p + 20, true), cheio = d.getUint32(p + 24, true), nl = d.getUint16(p + 28, true), nome = dec.decode(new Uint8Array(b, p + 46, nl)), ini = d.getUint32(p + 42, true); p += 46 + nl + d.getUint16(p + 30, true) + d.getUint16(p + 32, true);
    if (!/(^|\/)(Connections|Profile|Positions|Skills|Education|Languages)\.csv$/i.test(nome)) continue; if ((soma += cheio) > 60e6) throw new Error('Arquivo grande demais.');
    const c = new Uint8Array(b, ini + 30 + d.getUint16(ini + 26, true) + d.getUint16(ini + 28, true), tam); r.push(modo === 0 ? dec.decode(c) : await new Response(new Blob([c]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text());
  }
  return r;
}

export type LinhaPdf = { x: number; tam: number; texto: string };
const TIT = { exp: /^(experiencia|experience)$/, res: /^(resumo|summary)$/, form: /^(formacao academica|education)$/, comp: /^(principais competencias|top skills)$/, idi: /^(languages|idiomas)$/, outro: /^(contato|contact|certifications|certificacoes|honors-awards|honras e premios|publications|publicacoes|patents|patentes)$/ };
const secao = (t: string) => { const s = semAcento(t).trim(); return (Object.keys(TIT) as (keyof typeof TIT)[]).find((k) => TIT[k].test(s)); };
const PERIODO = /^((?:[\p{L}]+\.? (?:de )?)?\d{4})\s*[-–]\s*((?:[\p{L}]+\.? (?:de )?)?\d{4}|present|presente|o momento|atual|momento)/iu;
/** PDF do "Salvar como PDF" do perfil: coluna estreita à esquerda, texto principal à direita, tamanho da letra separa empresa, cargo e data. */
export function lerPdf(todas: LinhaPdf[]): Lido {
  const L = todas.filter((l) => l.texto.trim() && !/^(page|página) \d+ (of|de) \d+$/i.test(l.texto.trim())), lado = L.filter((l) => l.x < 200), meio = L.filter((l) => l.x >= 200), r: Lido = { perfil: {}, cargos: [], conexoes: [] };
  let s: string | undefined; const comp: string[] = [], idi: string[] = []; for (const l of lado) { const k = secao(l.texto); if (k) { s = k; continue; } if (s === 'comp') comp.push(l.texto.trim()); if (s === 'idi') idi.push(l.texto.replace(/\s*\(.*$/, '').trim()); }
  if (comp.length) r.perfil.competencias = comp; if (idi.filter(Boolean).length) r.perfil.idiomas = idi.filter(Boolean);
  const partes: Record<string, LinhaPdf[]> = { topo: [] }; s = 'topo'; for (const l of meio) { const k = secao(l.texto); if (k) { s = k; partes[s] ||= []; } else partes[s!].push(l); }
  const topo = partes.topo.filter((l) => l.tam < Math.max(...partes.topo.map((x) => x.tam))); if (topo.length > 1) { r.perfil.local = topo[topo.length - 1].texto.trim().slice(0, 160); r.perfil.titulo = topo.slice(0, -1).map((l) => l.texto.trim()).join(' ').slice(0, 400); } else if (topo[0]) r.perfil.titulo = topo[0].texto.trim();
  if (partes.res) r.perfil.sobre = partes.res.map((l) => l.texto.trim()).join('\n').slice(0, 5000); if (partes.form) r.perfil.formacao = partes.form.map((l) => l.texto.trim()).join('\n').slice(0, 3000);
  const e = partes.exp || []; const ds = e.flatMap((l, i) => (PERIODO.test(l.texto.trim()) && i > 0 ? [i] : [])); let empresa = '';
  ds.forEach((i, k) => {
    const cargo = e[i - 1], antes = k ? ds[k - 1] + 1 : 0; for (let j = i - 2; j >= antes; j--) if (e[j].tam > cargo.tam + 0.2) { empresa = e[j].texto.trim(); break; }
    let fim = k + 1 < ds.length ? ds[k + 1] - 1 : e.length; const prox = fim; for (let j = i + 1; j < prox; j++) if (e[j].tam > cargo.tam + 0.2) { fim = j; break; }
    const m = e[i].texto.trim().match(PERIODO)!, corpo = e.slice(i + 1, fim).map((l) => l.texto.trim()); if (corpo[0] && corpo[0].length < 80 && !/[.!?;:]$/.test(corpo[0]) && /,|brasil|brazil|remot/i.test(corpo[0])) corpo.shift();
    if (empresa) r.cargos.push({ cargo: cargo.texto.trim().slice(0, 160), empresa: empresa.slice(0, 160), inicio: data(m[1]), fim: data(m[2]), descricao: corpo.join('\n').slice(0, 5000) || null });
  });
  return r;
}
/** Junta os pedaços do PDF em linhas, na ordem de leitura. */
export async function linhasDoPdf(b: ArrayBuffer): Promise<LinhaPdf[]> {
  const pdf = await import('pdfjs-dist'); pdf.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();
  const doc = await pdf.getDocument({ data: b }).promise, r: LinhaPdf[] = [];
  for (let n = 1; n <= Math.min(doc.numPages, 30); n++) {
    const it = (await (await doc.getPage(n)).getTextContent()).items as any[]; let a: (LinhaPdf & { y: number; fim: number }) | null = null;
    for (const i of it) { if (!i.str) continue; const x = i.transform[4], y = i.transform[5], tam = Math.round(Math.hypot(i.transform[2], i.transform[3]) * 10) / 10; if (a && Math.abs(a.y - y) < 2 && x >= a.x && x - a.fim < 40) { a.texto += (x - a.fim > 1.5 && !a.texto.endsWith(' ') && !i.str.startsWith(' ') ? ' ' : '') + i.str; a.fim = x + i.width; } else { if (!i.str.trim()) continue; if (a) r.push(a); a = { x, y, tam, texto: i.str, fim: x + i.width }; } }
    if (a) r.push(a);
  }
  return r;
}
