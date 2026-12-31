'use client';
import { Check, Copy, Loader2, PenLine } from 'lucide-react';
import { useState } from 'react';
import type { Experiencia, Perfil } from '@/lib/analise';
import { sb } from '@/lib/sb';
export type Tipo = 'titulo' | 'sobre' | 'experiencia' | 'post' | 'mensagem' | 'vaga' | 'cv_resumo' | 'cv_itens' | 'cv_carta' | 'cv_perguntas' | 'cv_resposta' | 'cv_ingles';
export async function pedirIa(tipo: Tipo, dados: Record<string, any>): Promise<{ texto: string; resta: number }> {
  const { data } = await sb.auth.getSession(); const r = await fetch('/api/ia', { method: 'POST', headers: { 'content-type': 'application/json', authorization: `Bearer ${data.session?.access_token}` }, body: JSON.stringify({ tipo, dados }) }).catch(() => null);
  const j = await r?.json().catch(() => null); if (!r?.ok) throw new Error(j?.erro || 'Sem conexão. Tente de novo.'); return j;
}
/** Só o que ajuda a escrever: nome, e-mail, contatos e números não vão. */
export const resumo = (p: Perfil, exps: Experiencia[]) => ({ objetivo: p.objetivo, palavras_da_area: p.palavras, titulo_atual: p.titulo, sobre_atual: p.sobre?.slice(0, 3000), setor: p.setor, competencias: p.competencias.slice(0, 40), idiomas: p.idiomas, formacao: p.formacao?.slice(0, 600), experiencias: exps.slice(0, 6).map((e) => ({ cargo: e.cargo, empresa: e.empresa, inicio: e.inicio?.slice(0, 7), fim: e.fim?.slice(0, 7) || 'atual', descricao: e.descricao?.slice(0, 1200) })) });
export function Copiar({ texto, nome = 'Copiar' }: { texto: string; nome?: string }) { const [ok, setOk] = useState(false); return <button type="button" className="bt bt-3" onClick={async () => { await navigator.clipboard.writeText(texto).catch(() => {}); setOk(true); setTimeout(() => setOk(false), 2000); }}>{ok ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}{ok ? 'Copiado' : nome}</button>; }
/** Pede, mostra e deixa a pessoa decidir. Nada é salvo sozinho. */
export function Ia({ tipo, dados, usar, botao, linhas, nomeUsar = 'Usar este' }: { tipo: Tipo; dados: () => Record<string, any>; usar?: (t: string) => void; botao: string; linhas?: boolean; nomeUsar?: string }) {
  const [r, setR] = useState<string[]>([]); const [resta, setResta] = useState<number | null>(null); const [erro, setErro] = useState(''); const [indo, setIndo] = useState(false);
  async function ir() { setErro(''); setIndo(true); try { const x = await pedirIa(tipo, dados()); setR(linhas ? x.texto.split('\n').map((l) => l.trim()).filter(Boolean) : [x.texto]); setResta(x.resta); } catch (e: any) { setErro(e.message); } finally { setIndo(false); } }
  return <div><div className="flex flex-wrap items-center gap-3"><button type="button" className="bt bt-2" disabled={indo} onClick={ir}>{indo ? <Loader2 className="h-4 w-4 animate-spin" /> : <PenLine className="h-4 w-4" />}{indo ? 'Escrevendo' : r.length ? 'Pedir de novo' : botao}</button>{resta != null && <span className="text-xs text-apagado">{resta === 1 ? 'Resta 1 pedido' : `Restam ${resta} pedidos`} hoje</span>}</div>
    {erro && <p role="alert" className="mt-3 rounded-xl bg-ruim/10 px-3.5 py-2.5 text-sm text-ruim">{erro}</p>}
    {r.length > 0 && <><ul className="mt-3 space-y-2" aria-live="polite">{r.map((x, i) => <li key={i} className="rounded-xl border border-linha p-3.5"><p className="whitespace-pre-wrap text-sm leading-relaxed">{x}</p><div className="mt-2 flex items-center gap-1">{usar && <button type="button" className="bt bt-3 !text-marca" onClick={() => usar(x)}>{nomeUsar}</button>}<Copiar texto={x} />{linhas && <span className="numero ml-auto text-xs text-apagado">{x.length}</span>}</div></li>)}</ul><p className="mt-2 text-xs text-apagado">Rascunho da IA. Confira cada fato antes de publicar e troque o que estiver entre colchetes.</p></>}</div>;
}
