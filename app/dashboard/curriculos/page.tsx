'use client';
import { Copy, FileUp, Plus } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Mini } from '@/componentes/mini';
import { Apagar, Janela, Selo, Titulo } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import { arrumar, conferir, doPerfil, lerTexto, nomeModelo, VAZIO, type Cv } from '@/lib/curriculo';
import { dia } from '@/lib/formato';

export default function P() {
  const d = useDados(), { usuario } = useSessao(), router = useRouter(), [novo, setNovo] = useState(false), [texto, setTexto] = useState(''), [erro, setErro] = useState('');
  async function criar(nome: string, dados: Cv, mais: Record<string, any> = {}) { setErro(''); try { const x = await d.gravar('lk_curriculos', { nome: nome.slice(0, 160), dados, ...mais }); router.push(`/dashboard/curriculos/${x.id}`); } catch (e: any) { setErro(e.message); } }
  async function arquivo(f?: File) { if (!f) return; setErro(''); if (f.size > 400_000) return setErro('Arquivo grande demais.'); const t = await f.text(); if (/\.json$/i.test(f.name)) { try { const j = JSON.parse(t); return criar(j.nome_do_arquivo || f.name.replace(/\.json$/i, ''), arrumar(j.dados ?? j)); } catch { return setErro('Este arquivo não é um currículo exportado daqui.'); } } setTexto(t); }
  return <><Titulo sub="Uma versão para cada tipo de vaga. O conteúdo é seu e sai em PDF, Word e texto." acao={<><Link href="/dashboard/curriculos/modelos" className="bt bt-2">Ver modelos</Link><button className="bt bt-1" onClick={() => setNovo(true)}><Plus className="h-4 w-4" />Novo currículo</button></>}>Currículos</Titulo>
    {d.curriculos.length ? <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">{d.curriculos.map((c) => { const n = conferir(c.dados).nota, v = d.vagas.find((x) => x.id === c.vaga_id); return <li key={c.id} className="cartao flex flex-col !p-3"><Link href={`/dashboard/curriculos/${c.id}`} aria-label={`Abrir ${c.nome}`} className="block max-h-[300px] overflow-hidden rounded-[10px] border border-linha"><Mini c={c.dados} modelo={c.modelo} cor={c.cor} corte /></Link>
      <div className="mt-3 flex items-start justify-between gap-3 px-1"><div className="min-w-0"><Link href={`/dashboard/curriculos/${c.id}`} className="block truncate text-sm font-semibold hover:underline">{c.nome}</Link><p className="mt-0.5 truncate text-xs text-apagado">{nomeModelo(c.modelo)}, mexido em {dia(c.atualizado_em)}</p>{v && <p className="truncate text-xs text-apagado">Para {v.cargo}, {v.empresa}</p>}</div><Selo tom={n >= 80 ? 'bom' : n >= 55 ? 'meio' : 'ruim'}>{n} de 100</Selo></div>
      <div className="mt-2 flex gap-1"><button className="bt bt-3" onClick={() => criar(`${c.nome} (cópia)`, c.dados, { modelo: c.modelo, cor: c.cor })}><Copy className="h-4 w-4" />Duplicar</button><Apagar fazer={() => d.apagar('lk_curriculos', c.id)} /></div></li>; })}</ul>
      : <div className="cartao py-14 text-center"><p className="text-sm text-apagado">Nenhum currículo ainda. Comece pelo seu perfil: cargos, formação e competências já entram preenchidos.</p><button className="bt bt-1 mt-5" onClick={() => criar('Meu currículo', doPerfil(d.perfil, d.exps, usuario?.email))}>Começar pelo meu perfil</button></div>}
    {novo && <Janela titulo="Novo currículo" fechar={() => setNovo(false)}><div className="space-y-2">
      <button className="cartao block w-full text-left hover:bg-suave" onClick={() => criar('Meu currículo', doPerfil(d.perfil, d.exps, usuario?.email))}><b className="text-sm">Com o meu perfil</b><span className="block text-xs text-apagado">{d.exps.length} {d.exps.length === 1 ? 'cargo' : 'cargos'} e {d.perfil.competencias.length} competências já preenchidos</span></button>
      <button className="cartao block w-full text-left hover:bg-suave" onClick={() => criar('Currículo em branco', { ...VAZIO, nome: d.perfil.nome })}><b className="text-sm">Em branco</b><span className="block text-xs text-apagado">Preencher tudo do zero</span></button>
      <div className="cartao"><b className="text-sm">De um currículo que já existe</b><p className="mb-2 text-xs text-apagado">Abra o seu PDF ou Word, copie tudo e cole aqui. Também vale um arquivo .txt, .md ou o .json exportado daqui.</p><textarea className="campo min-h-[150px] !py-2.5" value={texto} onChange={(e) => setTexto(e.target.value)} placeholder="Cole o texto do currículo" aria-label="Texto do currículo" /><div className="mt-2 flex flex-wrap gap-2"><button className="bt bt-1" disabled={texto.trim().length < 40} onClick={() => criar('Currículo importado', arrumar(lerTexto(texto)))}>Separar em blocos</button><label className="bt bt-2 cursor-pointer"><FileUp className="h-4 w-4" />Abrir arquivo<input type="file" accept=".txt,.md,.json,text/plain,application/json" className="sr-only" onChange={(e) => arquivo(e.target.files?.[0])} /></label></div></div>
      {erro && <p role="alert" className="rounded-xl bg-ruim/10 px-3.5 py-2.5 text-sm text-ruim">{erro}</p>}</div></Janela>}</>;
}
