'use client';
import { ArrowRight, Check } from 'lucide-react';
import Link from 'next/link';
import { useDados } from '@/componentes/dados';
import { Nota } from '@/componentes/nota';
import { Titulo } from '@/componentes/pecas';
import { avaliar, GRUPOS } from '@/lib/analise';
import { num } from '@/lib/formato';
export default function P() {
  const d = useDados(), a = avaliar(d.perfil, d.exps);
  return <><Titulo sub="19 itens com peso fixo, somando 100. É a nossa régua: o LinkedIn não divulga nem participa desta nota.">Diagnóstico</Titulo>
    <section className="mb-4 grid items-center gap-7 rounded-[24px] bg-tinta p-6 text-white dark:border dark:border-linha dark:bg-cartao md:grid-cols-[auto_1fr] md:gap-12"><Nota nota={a.nota} className="mx-auto h-[190px] w-[190px]" /><ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">{a.grupos.map((g) => <li key={g.nome}><div className="flex justify-between text-sm"><span>{g.nome}</span><span className="numero">{g.pontos}<span className="text-white/60">/{g.peso}</span></span></div><div className="mt-2 h-1.5 rounded-full bg-white/15"><div className="h-full rounded-full bg-[#FF9270]" style={{ width: `${(g.pontos / g.peso) * 100}%` }} /></div></li>)}</ul></section>
    <div className="space-y-4">{GRUPOS.map(([g, , sub]) => <section key={g} className="cartao grid gap-x-8 gap-y-3 lg:grid-cols-[240px_1fr]"><div><h2 className="text-[17px] font-semibold">{g}</h2><p className="mt-1 text-sm text-apagado">{sub}</p></div><ul className="divide-y divide-linha">{a.itens.filter((i) => i.grupo === g).map((i) => { const ok = i.feito >= 1; return <li key={i.id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0"><span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${ok ? 'bg-bom/15 text-bom' : 'border border-linha'}`}>{ok && <Check className="h-3 w-3" />}</span><div className="min-w-0 flex-1"><p className={`text-sm font-medium ${ok ? 'text-apagado' : ''}`}>{i.nome}</p>{!ok && <p className="mt-0.5 text-sm text-apagado">{i.dica}</p>}</div><span className="numero shrink-0 pt-0.5 text-sm text-apagado">{num(i.peso * i.feito, 1)}/{i.peso}</span>{!ok && <Link href={i.onde} aria-label={`Resolver: ${i.nome}`} className="-my-1 grid h-8 w-8 shrink-0 place-items-center rounded-lg text-marca hover:bg-suave"><ArrowRight className="h-4 w-4" /></Link>}</li>; })}</ul></section>)}</div></>;
}
