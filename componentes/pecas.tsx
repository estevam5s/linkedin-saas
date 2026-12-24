'use client';
import { Loader2, X } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { lerValor } from '@/lib/formato';

export function Titulo({ children, acao, sub }: { children: ReactNode; acao?: ReactNode; sub?: ReactNode }) {
  return <div className="mb-5 flex flex-wrap items-end justify-between gap-3"><div className="min-w-0"><h1 className="text-[26px] font-semibold leading-tight">{children}</h1>{sub && <p className="mt-1.5 max-w-[640px] text-sm text-apagado">{sub}</p>}</div>{acao && <div className="flex flex-wrap gap-2">{acao}</div>}</div>;
}
export function Numero({ nome, valor, nota, href, tom }: { nome: string; valor: ReactNode; nota?: ReactNode; href?: string; tom?: 'bom' | 'ruim' }) {
  const c = <><p className="text-[13px] text-apagado">{nome}</p><p className={`numero mt-2 text-[clamp(17px,5vw,23px)] font-medium leading-none tracking-[-0.04em] sm:text-[25px] ${tom === 'ruim' ? 'text-ruim' : tom === 'bom' ? 'text-bom' : ''}`}>{valor}</p>{nota && <p className="mt-2.5 text-xs text-apagado">{nota}</p>}</>;
  return href ? <Link href={href} className="cartao block transition-colors hover:border-apagado/50">{c}</Link> : <div className="cartao">{c}</div>;
}
const TONS = { bom: 'bg-bom/10 text-bom', meio: 'bg-amber-500/15 text-amber-800 dark:text-amber-200', ruim: 'bg-ruim/10 text-ruim', neutro: 'bg-suave text-texto/80' };
export type Tom = keyof typeof TONS;
export const Selo = ({ children, tom = 'neutro' }: { children: ReactNode; tom?: Tom }) => <span className={`inline-flex whitespace-nowrap rounded-md px-2 py-0.5 text-xs font-medium ${TONS[tom]}`}>{children}</span>;

export type Coluna<T> = { nome: string; ver: (l: T) => ReactNode; num?: boolean };
/** Tabela que vira lista de cartões no celular. */
export function Tabela<T extends { id: string }>({ colunas, linhas, acoes, vazio, limite = 50 }: { colunas: Coluna<T>[]; linhas: T[]; acoes?: (l: T) => ReactNode; vazio: ReactNode; limite?: number }) {
  const [ate, setAte] = useState(limite);
  if (!linhas.length) return <div className="cartao py-12 text-center text-sm text-apagado">{vazio}</div>;
  return (
    <div className="cartao overflow-hidden !p-0">
      <table className="w-full text-sm max-md:block">
        <thead className="max-md:hidden"><tr className="border-b border-linha text-left text-xs text-apagado">{colunas.map((c) => <th key={c.nome} className={`px-4 py-3 font-medium ${c.num ? 'text-right' : ''}`}>{c.nome}</th>)}{acoes && <th className="px-4"><span className="sr-only">Ações</span></th>}</tr></thead>
        <tbody className="max-md:block">{linhas.slice(0, ate).map((l) => (
          <tr key={l.id} className="border-b border-linha last:border-0 hover:bg-suave/50 max-md:block max-md:px-4 max-md:py-3">
            {colunas.map((c, i) => <td key={c.nome} className={`md:px-4 md:py-3 ${i ? 'max-md:flex max-md:justify-between max-md:gap-4 max-md:py-1' : 'font-medium max-md:block max-md:pb-1'} ${c.num ? 'numero md:whitespace-nowrap md:text-right' : ''}`}>{i > 0 && <span className="font-sans text-xs text-apagado md:hidden">{c.nome}</span>}<span className="min-w-0 break-words max-md:text-right first:max-md:text-left">{c.ver(l)}</span></td>)}
            {acoes && <td className="text-right max-md:block max-md:pt-1 md:whitespace-nowrap md:px-3">{acoes(l)}</td>}
          </tr>))}</tbody>
      </table>
      {linhas.length > ate && <div className="border-t border-linha p-3 text-center"><button type="button" className="bt bt-3" onClick={() => setAte(ate + limite)}>Mostrar mais ({linhas.length - ate})</button></div>}
    </div>
  );
}

export function Janela({ titulo, fechar, children, largo }: { titulo: string; fechar: () => void; children: ReactNode; largo?: boolean }) {
  const caixa = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const antes = document.activeElement as HTMLElement | null;
    caixa.current?.querySelector<HTMLElement>('input,select,textarea,button')?.focus();
    const t = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    window.addEventListener('keydown', t); document.body.style.overflow = 'hidden';
    return () => { window.removeEventListener('keydown', t); document.body.style.overflow = ''; antes?.focus?.(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center bg-tinta/50 sm:items-center sm:p-4" onMouseDown={(e) => e.target === e.currentTarget && fechar()}>
      <div ref={caixa} role="dialog" aria-modal="true" aria-label={titulo} className={`flex max-h-[92dvh] w-full ${largo ? 'max-w-[760px]' : 'max-w-[560px]'} flex-col rounded-t-[20px] border border-linha bg-cartao text-texto sm:rounded-[20px]`}>
        <div className="flex items-center justify-between border-b border-linha px-5 py-3.5"><h2 className="text-[17px] font-semibold">{titulo}</h2><button type="button" onClick={fechar} aria-label="Fechar" className="grid h-9 w-9 place-items-center rounded-xl text-apagado hover:bg-suave"><X className="h-[18px] w-[18px]" /></button></div>
        <div className="overflow-y-auto p-5">{children}</div>
      </div>
    </div>
  );
}

export type Campo = { nome: string; rotulo: string; tipo?: 'texto' | 'valor' | 'numero' | 'data' | 'hora' | 'selecao' | 'area' | 'sim'; opcoes?: [string, string][]; obrigatorio?: boolean; meio?: boolean; ajuda?: string; se?: (v: Record<string, any>) => boolean };
export function Formulario({ campos, inicial, enviar, botao = 'Salvar', extra }: { campos: Campo[]; inicial?: Record<string, any>; enviar: (v: Record<string, any>) => Promise<string | void>; botao?: string; extra?: ReactNode }) {
  const [v, setV] = useState<Record<string, any>>(() => Object.fromEntries(campos.map((c) => { const x = inicial?.[c.nome]; return [c.nome, c.tipo === 'sim' ? !!x : (c.tipo === 'valor' || c.tipo === 'numero') && x != null ? (c.tipo === 'valor' ? Number(x).toFixed(2) : String(x)).replace('.', ',') : x ?? '']; })));
  const [erro, setErro] = useState(''); const [indo, setIndo] = useState(false);
  const vis = campos.filter((c) => !c.se || c.se(v));
  async function manda(e: React.FormEvent) {
    e.preventDefault(); setErro('');
    const s: Record<string, any> = {};
    for (const c of vis) {
      const x = v[c.nome];
      if (c.tipo === 'sim') { s[c.nome] = x; continue; }
      const t = String(x).trim();
      if (!t) { if (c.obrigatorio) return setErro(`Preencha: ${c.rotulo}.`); s[c.nome] = null; continue; }
      if (c.tipo === 'valor' || c.tipo === 'numero') { const n = lerValor(t); if (Number.isNaN(n)) return setErro(`${c.rotulo}: use um número, como 1.234,56.`); s[c.nome] = n; } else s[c.nome] = t;
    }
    setIndo(true);
    try { const r = await enviar(s); if (r) setErro(r); } catch (x: any) { setErro(x?.message || 'Não foi possível salvar.'); } finally { setIndo(false); }
  }
  return (
    <form onSubmit={manda} className="grid grid-cols-2 gap-x-3 gap-y-4" noValidate>
      {vis.map((c) => {
        const p = { id: `c-${c.nome}`, value: v[c.nome], className: 'campo', onChange: (e: any) => setV((a) => ({ ...a, [c.nome]: e.target.value })) };
        if (c.tipo === 'sim') return <label key={c.nome} className="col-span-2 flex items-center gap-2.5 text-sm"><input type="checkbox" className="h-[18px] w-[18px] accent-[rgb(var(--marca))]" checked={v[c.nome]} onChange={(e) => setV((a) => ({ ...a, [c.nome]: e.target.checked }))} />{c.rotulo}</label>;
        return <div key={c.nome} className={c.meio ? 'col-span-1 min-w-0' : 'col-span-2'}><label htmlFor={p.id} className="mb-1.5 block text-[13px] text-apagado">{c.rotulo}</label>
          {c.tipo === 'selecao' ? <select {...p}>{!c.obrigatorio && <option value="">Nenhum</option>}{c.obrigatorio && !v[c.nome] && <option value="">Escolha</option>}{c.opcoes?.map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select>
            : c.tipo === 'area' ? <textarea {...p} rows={3} className="campo py-2.5" /> : <input {...p} type={c.tipo === 'data' ? 'date' : c.tipo === 'hora' ? 'time' : 'text'} inputMode={c.tipo === 'valor' || c.tipo === 'numero' ? 'decimal' : undefined} autoComplete="off" />}
          {c.ajuda && <p className="mt-1.5 text-xs text-apagado">{c.ajuda}</p>}</div>;
      })}
      {extra && <div className="col-span-2">{extra}</div>}
      {erro && <p role="alert" className="col-span-2 rounded-xl bg-ruim/10 px-3.5 py-2.5 text-sm text-ruim">{erro}</p>}
      <button type="submit" disabled={indo} className="bt bt-1 col-span-2 min-h-[44px]">{indo && <Loader2 className="h-4 w-4 animate-spin" />}{botao}</button>
    </form>
  );
}

/** Pede confirmação no próprio botão, sem janela do navegador. */
export function Apagar({ fazer, nome = 'Excluir' }: { fazer: () => Promise<void> | void; nome?: string }) {
  const [certo, setCerto] = useState(false);
  useEffect(() => { if (!certo) return; const t = setTimeout(() => setCerto(false), 4000); return () => clearTimeout(t); }, [certo]);
  return <button type="button" className={`bt bt-3 ${certo ? '!bg-ruim/10 !text-ruim' : ''}`} onClick={() => (certo ? fazer() : setCerto(true))}>{certo ? 'Confirmar' : nome}</button>;
}
export const Carregando = () => <div className="grid min-h-[40vh] place-items-center"><Loader2 className="h-7 w-7 animate-spin text-apagado" aria-label="Carregando" /></div>;
export const Falha = ({ texto, tentar }: { texto: string; tentar: () => void }) => <div className="cartao py-12 text-center text-sm"><p>{texto}</p><button type="button" className="bt bt-2 mt-4" onClick={tentar}>Tentar de novo</button></div>;
export function Abas<T extends string>({ itens, atual, mudar }: { itens: [T, string][]; atual: T; mudar: (v: T) => void }) {
  return <div role="tablist" className="flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl bg-suave p-1">{itens.map(([a, b]) => <button key={a} type="button" role="tab" aria-selected={a === atual} onClick={() => mudar(a)} className={`min-h-[34px] whitespace-nowrap rounded-lg px-3 text-sm ${a === atual ? 'bg-cartao font-medium shadow-sm' : 'text-apagado hover:text-texto'}`}>{b}</button>)}</div>;
}
