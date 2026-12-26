import { ArrowRight, Plus } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties, ReactNode } from 'react';
import { CADEIRA, PESSOA } from '@/componentes/marca';
import { Cabecalho, Rodape } from '@/componentes/site';
export function Site({ children }: { children: ReactNode }) { return <div className="site min-h-dvh overflow-x-clip"><Cabecalho /><main id="conteudo" tabIndex={-1}>{children}</main><Rodape /></div>; }
/** Nomes inteiros: o Tailwind só guarda a classe que ele lê escrita. */
const JEITO = { 1: 'bts bts-1', 2: 'bts bts-2', 3: 'bts bts-3 text-white' };
export function Botao({ href, children, tipo = 1 }: { href: string; children: ReactNode; tipo?: 1 | 2 | 3 }) { return <Link href={href} className={JEITO[tipo]}>{children}{tipo < 3 && <ArrowRight />}</Link>; }
export const MEDIDAS: Record<string, [number, number]> = { celular: [780, 1600], larga: [2640, 1240] };
export function Tela({ nome, alt, className = '', primeiro, style }: { nome: string; alt: string; className?: string; primeiro?: boolean; style?: CSSProperties }) { const [w, h] = MEDIDAS[nome] || [2202, 1376]; /* eslint-disable-next-line @next/next/no-img-element */ return <img src={`/telas/${nome}.webp`} alt={alt} width={w} height={h} loading={primeiro ? 'eager' : 'lazy'} fetchPriority={primeiro ? 'high' : 'auto'} className={`h-auto ${className}`} style={style} />; }
/** A cadeira da marca em tamanho de cenário. */
export function Cenario({ className = '' }: { className?: string }) { return <svg viewBox="0 0 256 256" aria-hidden className={`pointer-events-none absolute ${className}`}><path d={CADEIRA} fill="#0F4650" /><path d={PESSOA} fill="#F07F5F" /></svg>; }
export function Perguntas({ itens }: { itens: [string, string][] }) { return <div className="border-t border-tinta/15">{itens.map(([p, r], i) => <details key={p} name="perguntas" open={i === 0} className="group border-b border-tinta/15"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-[18px] font-bold leading-snug text-tinta sm:text-[20px] [&::-webkit-details-marker]:hidden">{p}<Plus className="h-5 w-5 shrink-0 transition-transform group-open:rotate-45" /></summary><p className="max-w-[720px] pb-7">{r}</p></details>)}</div>; }
export function Topo({ titulo, children }: { titulo: string; children?: ReactNode }) { return <section className="escuro relative overflow-hidden bg-tinta"><Cenario className="-right-16 -top-10 h-[150%] opacity-30 sm:opacity-100 lg:right-[4%] lg:top-[14%] lg:h-[120%]" /><div className="caixa relative py-16 text-[17px] text-white/80 sm:py-24"><h1 className="max-w-[720px] text-[38px] leading-[1.15] sm:text-[58px]">{titulo}</h1>{children && <div className="mt-5 max-w-[560px]">{children}</div>}</div></section>; }
export function Texto({ d }: { d: { titulo: string; partes: [string, string][] } }) { return <Site><Topo titulo={d.titulo}><p>Atualizado em 22 de dezembro de 2026.</p></Topo><article className="longo mx-auto max-w-[760px] px-5 pb-24 pt-4 sm:pb-32">{d.partes.map(([t, p]) => <section key={t}><h2>{t}</h2><p>{p}</p></section>)}</article></Site>; }
