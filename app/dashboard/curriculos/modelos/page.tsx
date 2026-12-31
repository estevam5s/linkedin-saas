'use client';
import { useRouter } from 'next/navigation';
import { useMemo, useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Mini } from '@/componentes/mini';
import { Titulo } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import { CORES, doPerfil, MODELOS } from '@/lib/curriculo';
export default function P() {
  const d = useDados(), { usuario } = useSessao(), router = useRouter(), [cor, setCor] = useState(CORES[1]), [de, setDe] = useState(d.curriculos[0]?.id ?? '');
  const c = useMemo(() => d.curriculos.find((x) => x.id === de)?.dados ?? doPerfil(d.perfil, d.exps, usuario?.email), [de, d.curriculos, d.perfil, d.exps, usuario]);
  const usar = async (modelo: string) => { try { if (de) { await d.gravar('lk_curriculos', { modelo, cor, atualizado_em: new Date().toISOString() }, de); router.push(`/dashboard/curriculos/${de}`); } else { const x = await d.gravar('lk_curriculos', { nome: 'Meu currículo', dados: c, modelo, cor }); router.push(`/dashboard/curriculos/${x.id}`); } } catch (e: any) { d.avisar(e.message); } };
  return <><Titulo sub="Os mesmos dados em oito páginas diferentes. Todas saem com texto que os sistemas de triagem conseguem ler." acao={<>{d.curriculos.length > 0 && <select className="campo !w-auto" value={de} onChange={(e) => setDe(e.target.value)} aria-label="Currículo">{d.curriculos.map((x) => <option key={x.id} value={x.id}>{x.nome}</option>)}<option value="">Com o meu perfil</option></select>}<div className="flex items-center gap-1.5" role="radiogroup" aria-label="Cor">{CORES.map((x) => <button key={x} type="button" role="radio" aria-checked={x === cor} aria-label={`Cor ${x}`} onClick={() => setCor(x)} className={`h-7 w-7 rounded-full border-2 ${x === cor ? 'border-texto' : 'border-transparent'}`} style={{ background: x, backgroundClip: 'content-box', padding: 2 }} />)}</div></>}>Modelos</Titulo>
    <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">{MODELOS.map((m) => <li key={m.id} className="cartao flex flex-col !p-3"><div className="overflow-hidden rounded-[10px] border border-linha"><Mini c={c} modelo={m.id} cor={cor} corte /></div><div className="mt-3 flex items-start justify-between gap-3 px-1"><div><h2 className="text-sm font-semibold">{m.nome}</h2><p className="mt-0.5 text-xs text-apagado">{m.para}</p></div><button className="bt bt-2 shrink-0" onClick={() => usar(m.id)}>Usar</button></div></li>)}</ul></>;
}
