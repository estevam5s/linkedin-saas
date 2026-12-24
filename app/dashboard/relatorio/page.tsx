'use client';
import { useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Grafico } from '@/componentes/graficos';
import { Numero, Tabela, Titulo } from '@/componentes/pecas';
import { baixar, hoje, nomeMes, num } from '@/lib/formato';
import { atividade, fimDoMes, meses, ssi } from '@/lib/resumo';
export default function P() {
  const d = useDados(), h = hoje(); const [n, setN] = useState(6);
  const L = meses(h, n).map((m) => { const f = fimDoMes(m), a = atividade(d, m, f), med = d.medicoes.filter((x) => x.data >= m && x.data <= f), u = med[med.length - 1]; return { id: m, ...a, vis: u?.visualizacoes ?? null, ssi: u ? ssi(u) : null }; });
  const s = (k: 'enviadas' | 'recebidas' | 'posts' | 'candidaturas' | 'impressoes' | 'contatos') => L.reduce((t, x) => t + x[k], 0), env = s('enviadas'), cand = d.vagas.filter((v) => v.enviada_em && v.enviada_em >= L[0].id), av = cand.filter((v) => ['conversa', 'proposta'].includes(v.situacao)).length;
  const col = ['Mês', 'Mensagens', 'Respostas', 'Contatos', 'Posts', 'Impressões', 'Candidaturas', 'Visualizações', 'SSI'];
  return <><Titulo acao={<><select aria-label="Período" className="campo !w-auto" value={n} onChange={(e) => setN(Number(e.target.value))}>{[3, 6, 12, 24].map((x) => <option key={x} value={x}>{x} meses</option>)}</select><button className="bt bt-2" onClick={() => baixar('relatorio', [col, ...L.map((x) => [nomeMes(x.id, true), x.enviadas, x.recebidas, x.contatos, x.posts, x.impressoes, x.candidaturas, x.vis, x.ssi])])}>Planilha</button><button className="bt bt-2 print:hidden" onClick={() => print()}>Imprimir</button></>} sub="Tudo sai do que você anotou nas outras telas.">Relatório</Titulo>
    <div className="mb-4 grid grid-cols-2 gap-4 lg:grid-cols-4"><Numero nome="Respostas por mensagem" valor={env ? `${num((s('recebidas') / env) * 100, 0)}%` : 'sem dado'} nota={`${s('recebidas')} de ${env}`} /><Numero nome="Candidaturas" valor={cand.length} nota={cand.length ? `${av} ${av === 1 ? 'virou' : 'viraram'} conversa ou proposta` : 'nenhuma no período'} /><Numero nome="Posts" valor={s('posts')} nota={s('posts') ? `${num(s('impressoes') / s('posts'), 0)} impressões por post` : 'nenhum no período'} /><Numero nome="Contatos novos" valor={s('contatos')} nota={`em ${n} meses`} /></div>
    <section className="cartao mb-4"><h2 className="mb-3 text-[17px] font-semibold">Atividade por mês</h2><Grafico tipo="barra" titulo="Atividade por mês" rotulos={L.map((x) => nomeMes(x.id))} formato={(v) => num(v)} series={[{ nome: 'Mensagens', cor: 'rgb(var(--marca))', valores: L.map((x) => x.enviadas) }, { nome: 'Respostas', cor: 'rgb(var(--terceira))', valores: L.map((x) => x.recebidas) }, { nome: 'Posts', cor: 'rgb(var(--segunda))', valores: L.map((x) => x.posts) }]} /></section>
    <Tabela linhas={[...L].reverse()} vazio="" colunas={[{ nome: 'Mês', ver: (x) => <span className="inline-block first-letter:uppercase">{nomeMes(x.id, true)}</span> }, ...([['Mensagens', 'enviadas'], ['Respostas', 'recebidas'], ['Contatos', 'contatos'], ['Posts', 'posts'], ['Impressões', 'impressoes'], ['Candidaturas', 'candidaturas']] as const).map(([nome, k]) => ({ nome, num: true, ver: (x: (typeof L)[0]) => num(x[k]) })), { nome: 'Visualizações', num: true, ver: (x) => (x.vis != null ? num(x.vis) : '') }, { nome: 'SSI', num: true, ver: (x) => (x.ssi != null ? num(x.ssi, 1) : '') }]} /></>;
}
