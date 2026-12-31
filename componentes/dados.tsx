'use client';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { Carregando, Falha, Formulario } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import type { Experiencia, Perfil } from '@/lib/analise';
import { arrumar, type Curriculo } from '@/lib/curriculo';
import { emPortugues, lerTudo, sb } from '@/lib/sb';

export type Versao = { id: string; campo: 'titulo' | 'sobre'; texto: string; nota?: string | null; em_uso_desde?: string | null; criado_em: string };
export type Vaga = { id: string; cargo: string; empresa: string; link?: string | null; descricao?: string | null; situacao: string; enviada_em?: string | null; proximo?: string | null; proximo_em?: string | null; ignorar: string[]; obs?: string | null; criado_em: string };
export type Contato = { id: string; nome: string; empresa?: string | null; cargo?: string | null; link?: string | null; email?: string | null; tipo: string; conectado_em?: string | null; retomar_em?: string | null; vaga_id?: string | null; obs?: string | null; chave?: string | null };
export type Conversa = { id: string; contato_id: string; data: string; texto: string; minha: boolean };
export type Post = { id: string; titulo: string; texto?: string | null; tema?: string | null; situacao: string; data?: string | null; link?: string | null; impressoes?: number | null; reacoes?: number | null; comentarios?: number | null };
export type Medicao = { id: string; data: string; visualizacoes?: number | null; buscas?: number | null; seguidores?: number | null; marca?: number | null; pessoas?: number | null; ideias?: number | null; relacoes?: number | null };
export type Modelo = { id: string; nome: string; texto: string };
type Tudo = { perfil: Perfil; exps: Experiencia[]; versoes: Versao[]; vagas: Vaga[]; contatos: Contato[]; conversas: Conversa[]; posts: Post[]; medicoes: Medicao[]; modelos: Modelo[]; curriculos: Curriculo[] };
type Api = Tudo & { recarregar: () => Promise<void>; gravar: (tabela: string, v: any, id?: string) => Promise<any>; gravarPerfil: (v: Partial<Perfil>) => Promise<void>; apagar: (tabela: string, id: string) => Promise<void>; avisar: (t: string) => void };
const Ctx = createContext<Api>(null as any);
export const useDados = () => useContext(Ctx);

export function Dados({ children }: { children: ReactNode }) {
  const { usuario } = useSessao(); const [t, setT] = useState<(Omit<Tudo, 'perfil'> & { perfil: Perfil | null }) | null>(null); const [erro, setErro] = useState(''); const [aviso, setAviso] = useState('');
  const recarregar = useCallback(async () => {
    try {
      const [p, exps, versoes, vagas, contatos, conversas, posts, medicoes, modelos, curriculos] = await Promise.all([sb.from('lk_perfis').select('*').maybeSingle(), lerTudo('lk_experiencias', {}, 'inicio', true), lerTudo('lk_versoes', {}, 'criado_em', true), lerTudo('lk_vagas', {}, 'criado_em', true), lerTudo('lk_contatos', {}, 'nome'), lerTudo('lk_conversas', {}, 'data', true), lerTudo('lk_posts', {}, 'data', true), lerTudo('lk_medicoes', {}, 'data'), lerTudo('lk_modelos', {}, 'nome'), lerTudo('lk_curriculos', {}, 'atualizado_em', true)]);
      if (p.error) throw new Error(emPortugues(p.error));
      setT({ perfil: p.data, exps, versoes, vagas, contatos, conversas, posts, medicoes, modelos, curriculos: (curriculos as any[]).map((c) => ({ ...c, dados: arrumar(c.dados) })) } as any); setErro('');
    } catch (x: any) { setErro(x.message); }
  }, []);
  useEffect(() => { if (usuario) recarregar(); }, [usuario, recarregar]);
  useEffect(() => { if (!aviso) return; const x = setTimeout(() => setAviso(''), 5000); return () => clearTimeout(x); }, [aviso]);
  const api = useMemo(() => ({
    gravar: async (tabela: string, v: any, id?: string) => { const { data, error } = id ? await sb.from(tabela).update(v).eq('id', id).select() : await sb.from(tabela).insert(v).select(); if (error) throw new Error(emPortugues(error)); await recarregar(); return data?.[0]; },
    gravarPerfil: async (v: Partial<Perfil>) => { const { data } = await sb.auth.getSession(); const { error } = await sb.from('lk_perfis').update(v).eq('user_id', data.session?.user.id); if (error) throw new Error(emPortugues(error)); await recarregar(); },
    apagar: async (tabela: string, id: string) => { const { error } = await sb.from(tabela).delete().eq('id', id); if (error) return setAviso(emPortugues(error)); await recarregar(); },
  }), [recarregar]);
  if (erro) return <Falha texto={erro} tentar={() => { setErro(''); recarregar(); }} />;
  if (!t) return <Carregando />;
  if (!t.perfil) return <div className="mx-auto max-w-[460px] pt-[8vh]"><h1 className="text-[26px] font-semibold">Como podemos chamar você?</h1><p className="mb-6 mt-2 text-sm text-apagado">Depois disso você traz o perfil de uma vez, pelo PDF ou pela cópia de dados do LinkedIn.</p><div className="cartao"><Formulario campos={[{ nome: 'nome', rotulo: 'Nome', obrigatorio: true }]} inicial={{ nome: usuario?.user_metadata?.nome }} botao="Começar" enviar={async (v) => { const { error } = await sb.rpc('lk_comecar', { p_nome: v.nome }); if (error) return emPortugues(error); await recarregar(); }} /></div></div>;
  return <Ctx.Provider value={{ ...(t as Tudo), recarregar, avisar: setAviso, ...api }}>{children}{aviso && <p role="status" className="fixed inset-x-4 bottom-5 z-[95] mx-auto w-fit max-w-[92vw] rounded-xl bg-tinta px-4 py-3 text-sm text-white dark:bg-texto dark:text-fundo">{aviso}</p>}</Ctx.Provider>;
}
