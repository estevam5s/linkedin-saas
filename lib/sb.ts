import { createClient } from '@supabase/supabase-js';

export const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://sem-configuracao.invalid', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'sem-chave');

export type Linha = Record<string, any> & { id: string };

/** O banco devolve no máximo 1.000 linhas por vez: lê em páginas até acabar. */
export async function lerTudo(tabela: string, filtro: Record<string, string> = {}, ordem = 'criado_em', desc = false): Promise<Linha[]> {
  const tudo: Linha[] = [];
  for (let p = 0; ; p += 1000) {
    let q = sb.from(tabela).select('*').order(ordem, { ascending: !desc }).order('id').range(p, p + 999);
    for (const [k, v] of Object.entries(filtro)) q = q.eq(k, v);
    const { data, error } = await q;
    if (error) throw new Error(emPortugues(error));
    tudo.push(...(data as Linha[]));
    if (data.length < 1000) return tudo;
  }
}

export function emPortugues(e: { code?: string; message: string }) {
  if (e.code === '23505') return 'Já existe um registro igual a este.';
  if (e.code === '23514' || e.code === '22P02') return 'Algum valor não é válido. Confira os campos.';
  if (e.code === '42501') return 'Sua sessão não permite esta ação. Entre de novo.';
  if (/fetch|network/i.test(e.message)) return 'Sem conexão com o servidor. Tente de novo.';
  return 'Não foi possível concluir. Tente de novo.';
}
