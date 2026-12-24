'use client';
import { Plus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useMemo, useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Selo, Titulo } from '@/componentes/pecas';
import { EditarVaga } from '@/componentes/vaga';
import { compararVaga, textoDoPerfil } from '@/lib/analise';
import { dia, hoje } from '@/lib/formato';
import { SITUACOES } from '@/lib/resumo';
export default function P() {
  const d = useDados(), router = useRouter(); const [nova, setNova] = useState(false); const [leva, setLeva] = useState<string | null>(null);
  useEffect(() => { if (location.search.includes('nova')) setNova(true); }, []);
  const cob = useMemo(() => { const t = textoDoPerfil(d.perfil, d.exps); return new Map(d.vagas.map((v) => [v.id, v.descricao ? compararVaga(v.descricao, t, v.ignorar).cobre : null])); }, [d.vagas, d.perfil, d.exps]);
  const mover = async (id: string, s: string) => { const v = d.vagas.find((x) => x.id === id); if (!v || v.situacao === s) return; try { await d.gravar('lk_vagas', { situacao: s, ...(s !== 'salva' && s !== 'encerrada' && !v.enviada_em ? { enviada_em: hoje() } : {}) }, id); } catch (e: any) { d.avisar(e.message); } };
  return <><Titulo acao={<button className="bt bt-1" onClick={() => setNova(true)}><Plus className="h-4 w-4" />Vaga</button>} sub="Arraste entre as colunas ou mude a situação no cartão. A porcentagem é quanto dos termos do anúncio já aparece no seu perfil.">Vagas</Titulo>
    {d.vagas.length ? <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">{SITUACOES.map(([s, n]) => { const l = d.vagas.filter((v) => v.situacao === s); return <section key={s} aria-label={n} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (leva) mover(leva, s); setLeva(null); }} className={`rounded-[20px] bg-suave/70 p-2.5 2xl:min-h-[320px] ${!l.length ? 'max-md:hidden' : ''}`}><h2 className="flex justify-between px-1.5 pb-2.5 pt-1 text-sm font-medium">{n}<span className="numero text-apagado">{l.length}</span></h2><ul className="space-y-2">{l.map((v) => { const c = cob.get(v.id), atras = v.proximo_em && v.proximo_em < hoje() && s !== 'encerrada'; return <li key={v.id} draggable onDragStart={() => setLeva(v.id)} className="rounded-[14px] border border-linha bg-cartao p-3.5 text-sm"><Link href={`/dashboard/vagas/${v.id}`} className="block hover:underline"><span className="font-medium">{v.cargo}</span><span className="block text-apagado">{v.empresa}</span></Link>{v.proximo && <p className="mt-2 text-xs">{v.proximo}{v.proximo_em && <span className={atras ? 'text-ruim' : 'text-apagado'}>, {dia(v.proximo_em).slice(0, 5)}</span>}</p>}<div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">{c != null ? <Selo tom={c >= 70 ? 'bom' : c >= 40 ? 'meio' : 'neutro'}>{c}% dos termos</Selo> : <span className="text-xs text-apagado">sem texto</span>}<label className="sr-only" htmlFor={`s${v.id}`}>Situação de {v.cargo}</label><select id={`s${v.id}`} value={v.situacao} onChange={(e) => mover(v.id, e.target.value)} className="min-w-0 max-w-[104px] rounded-lg bg-transparent py-1 text-xs text-apagado">{SITUACOES.map(([a, b]) => <option key={a} value={a}>{b}</option>)}</select></div></li>; })}</ul></section>; })}</div> : <div className="cartao py-14 text-center text-sm text-apagado">Guarde uma vaga e cole o anúncio. Você vê na hora o que falta mostrar no perfil.</div>}
    {nova && <EditarVaga fechar={() => setNova(false)} feito={(id) => router.push(`/dashboard/vagas/${id}`)} />}</>;
}
