import type { Contato, Conversa, Medicao, Post, Vaga, Versao } from '@/componentes/dados';
import { somaDias, somaMeses } from './formato';
export const SITUACOES: [string, string][] = [['salva', 'Salva'], ['enviada', 'Enviada'], ['conversa', 'Em conversa'], ['proposta', 'Proposta'], ['encerrada', 'Encerrada']];
export const TIPOS: [string, string][] = [['rede', 'Rede'], ['recrutador', 'Recrutamento'], ['cliente', 'Cliente'], ['colega', 'Colega'], ['referencia', 'Referência']];
export const ST_POST: [string, string][] = [['ideia', 'Ideia'], ['rascunho', 'Rascunho'], ['marcado', 'Marcado'], ['publicado', 'Publicado']];
export const nomeDe = (l: [string, string][], v: string) => l.find(([a]) => a === v)?.[1] || v;
/** Segunda-feira da semana da data. */
export const segunda = (d: string) => { const w = new Date(`${d}T12:00:00Z`).getUTCDay(); return somaDias(d, -((w + 6) % 7)); };
export const ssi = (m: Medicao) => (m.marca == null || m.pessoas == null || m.ideias == null || m.relacoes == null ? null : m.marca + m.pessoas + m.ideias + m.relacoes);
type D = { contatos: Contato[]; conversas: Conversa[]; posts: Post[]; vagas: Vaga[]; versoes: Versao[]; medicoes: Medicao[] };
export function atividade(d: D, a: string, z: string) {
  const em = (x?: string | null) => !!x && x.slice(0, 10) >= a && x.slice(0, 10) <= z, pub = d.posts.filter((p) => p.situacao === 'publicado' && em(p.data)), soma = (k: 'impressoes' | 'reacoes' | 'comentarios') => pub.reduce((s, p) => s + (p[k] || 0), 0);
  return { enviadas: d.conversas.filter((c) => c.minha && em(c.data)).length, recebidas: d.conversas.filter((c) => !c.minha && em(c.data)).length, contatos: d.contatos.filter((c) => em(c.conectado_em)).length, posts: pub.length, candidaturas: d.vagas.filter((v) => em(v.enviada_em)).length, versoes: d.versoes.filter((v) => em(v.criado_em)).length, impressoes: soma('impressoes'), reacoes: soma('reacoes'), comentarios: soma('comentarios') };
}
export const meses = (ultimo: string, n: number) => Array.from({ length: n }, (_, i) => somaMeses(`${ultimo.slice(0, 7)}-01`, i - n + 1));
export const fimDoMes = (m: string) => somaDias(somaMeses(`${m.slice(0, 7)}-01`, 1), -1);
