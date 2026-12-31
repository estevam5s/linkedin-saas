'use client';
import { FileText, Plus } from 'lucide-react';
import Link from 'next/link';
import { useMemo } from 'react';
import { useDados } from '@/componentes/dados';
import { hojeSP, porDia, quebrar, type Dias } from '@/componentes/vitrine/contas';
import { VisaoVt, type CartaoVt } from '@/componentes/vitrine/vitrine';
import { avaliar } from '@/lib/analise';
import { conferir } from '@/lib/curriculo';
import { dia, hoje, num, somaDias } from '@/lib/formato';
import { atividade, nomeDe, segunda, SITUACOES } from '@/lib/resumo';

export default function Inicio() {
  const d = useDados(), h = hoje(), a = useMemo(() => avaliar(d.perfil, d.exps), [d.perfil, d.exps]), semana = atividade(d, segunda(h), h);
  const falta = [...a.itens].filter((i) => i.feito < 1).sort((x, y) => y.peso * (1 - y.feito) - x.peso * (1 - x.feito)).slice(0, 5);
  const passos = ([[!!d.perfil.titulo || d.exps.length > 0, 'Traga o perfil', '/dashboard/importar'], [d.perfil.palavras.length > 0, 'Escolha as palavras da área', '/dashboard/perfil'], [d.curriculos.length > 0, 'Monte um currículo', '/dashboard/curriculos'], [d.vagas.length > 0, 'Guarde uma vaga', '/dashboard/vagas?nova'], [d.medicoes.length > 0, 'Anote os números de hoje', '/dashboard/numeros']] as [boolean, string, string][]).filter((x) => !x[0]);
  const agenda = [...d.contatos.filter((c) => c.retomar_em && c.retomar_em <= somaDias(h, 14)).map((c) => ({ d: c.retomar_em!, t: `Retomar com ${c.nome}`, s: [c.cargo, c.empresa].filter(Boolean).join(', '), u: `/dashboard/contatos?id=${c.id}` })), ...d.vagas.filter((v) => v.proximo_em && v.situacao !== 'encerrada' && v.proximo_em <= somaDias(h, 14)).map((v) => ({ d: v.proximo_em!, t: v.proximo || 'Próximo passo', s: `${v.cargo}, ${v.empresa}`, u: `/dashboard/vagas/${v.id}` })), ...d.posts.filter((p) => p.situacao === 'marcado' && p.data && p.data <= somaDias(h, 14)).map((p) => ({ d: p.data!, t: p.titulo, s: 'Post marcado', u: '/dashboard/posts' }))].sort((x, y) => x.d.localeCompare(y.d)).slice(0, 7);
  const vis: Dias = Object.fromEntries(d.medicoes.filter((m) => m.visualizacoes != null).map((m) => [m.data.slice(0, 10), m.visualizacoes!])), pub = d.posts.filter((p) => p.situacao === 'publicado');
  const cv = d.curriculos.slice(0, 4), quando = (x: string) => { const n = Math.round((Date.parse(x) - Date.parse(h)) / 864e5); return n < 0 ? ['ruim', `há ${-n} d`] : n === 0 ? ['alerta', 'hoje'] : ['', `em ${n} d`]; };
  const cartoes: CartaoVt[] = [
    { titulo: 'O que mais sobe a sua nota', conteudo: falta.length ? <ul className="vt-lista">{falta.map((i) => <li key={i.id}><span><Link className="vt-link" href={i.onde}>{i.nome}</Link><small>{i.dica}</small></span><b>+{num(i.peso * (1 - i.feito), 0)}</b></li>)}</ul> : <p className="vt-vazio">Perfil completo pela nossa régua.</p> },
    { titulo: 'Currículos', conteudo: cv.length ? <ul className="vt-lista">{cv.map((c) => <li key={c.id}><span><Link className="vt-link" href={`/dashboard/curriculos/${c.id}`}>{c.nome}</Link><small>mexido em {dia(c.atualizado_em)}</small></span><b>{conferir(c.dados).nota} de 100</b></li>)}</ul> : <p className="vt-vazio">Nenhum ainda. <Link className="vt-link" href="/dashboard/curriculos">Montar com o meu perfil</Link></p> },
    { titulo: 'Próximas duas semanas', conteudo: agenda.length ? <ul className="vt-lista">{agenda.map((x, i) => { const [t, n] = quando(x.d); return <li key={i}><span><Link className="vt-link" href={x.u}>{x.t}</Link><small>{x.s}</small></span><b className={`vt-selo ${t}`}>{n}</b></li>; })}</ul> : <p className="vt-vazio">Nada marcado.</p> },
    { titulo: 'Vagas em andamento', conteudo: <ul className="vt-lista">{SITUACOES.slice(0, 4).map(([k, n]) => <li key={k}><span>{n}</span><b>{d.vagas.filter((v) => v.situacao === k).length}</b></li>)}<li><Link className="vt-link" href="/dashboard/vagas">Ver as vagas</Link></li></ul> },
    { titulo: 'Meta desta semana', conteudo: <ul className="vt-lista"><li><span>Mensagens enviadas</span><b>{semana.enviadas} de {d.perfil.meta_conversas}</b></li><li><span>Posts publicados</span><b>{semana.posts} de {d.perfil.meta_posts}</b></li></ul> },
  ];
  return <VisaoVt id="perfil" titulo={`Olá, ${d.perfil.nome.split(' ')[0]}`} sub={<>Nota do perfil: <Link className="vt-link" href="/dashboard/diagnostico">{a.nota} de 100</Link></>} hoje={hojeSP()} inicial="90"
    acoes={<><Link href="/dashboard/curriculos" className="vt-bt"><FileText />Currículos</Link><Link href="/dashboard/vagas?nova" className="vt-bt preto"><Plus />Vaga</Link></>}
    medidas={[{ id: 'visitas', nome: 'Visualizações do perfil', dias: vis, tipo: 'ultimo' }, { id: 'mensagens', nome: 'Mensagens enviadas', dias: porDia(d.conversas.filter((c) => c.minha), (c) => c.data) }, { id: 'respostas', nome: 'Respostas', dias: porDia(d.conversas.filter((c) => !c.minha), (c) => c.data) }, { id: 'candidaturas', nome: 'Candidaturas', dias: porDia(d.vagas, (v) => v.enviada_em) }, { id: 'posts', nome: 'Posts publicados', dias: porDia(pub, (p) => p.data) }, { id: 'impressoes', nome: 'Impressões dos posts', dias: porDia(pub, (p) => p.data, (p) => p.impressoes ?? 0) }]}
    detalhe={{ titulo: 'Posts por tema', linhas: quebrar(pub, (p) => p.tema || 'Sem tema', (p) => p.data), vazio: 'Nenhum post neste período' }}
    quebras={[{ titulo: 'Vagas por situação', linhas: quebrar(d.vagas, (v) => nomeDe(SITUACOES, v.situacao), (v) => v.criado_em), vazio: 'Nenhuma vaga guardada neste período' }]} cartoes={cartoes}>
    {passos.length > 0 && <section className="cartao"><h2 className="vt-tit">Primeiros passos</h2><div className="mt-3 flex flex-wrap gap-2">{passos.map(([, n, u]) => <Link key={u} href={u} className="bt bt-2">{n}</Link>)}</div></section>}
  </VisaoVt>;
}
