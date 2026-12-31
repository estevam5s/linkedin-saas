'use client';
import { useTheme } from 'next-themes';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import { Simbolo } from '@/componentes/marca';
import { useSessao } from '@/componentes/sessao';
import { CascaVt } from '@/componentes/vitrine/casca';
import { ADMIN, INICIO, MENU, PRODUTO } from '@/lib/produto';
import { sb } from '@/lib/sb';

/** Moldura do painel no desenho do Shopify. Quem protege os dados é o banco; o menu só esconde o que não se aplica. */
export function Casca({ children }: { children: ReactNode }) {
  const { usuario, pronto } = useSessao(), { resolvedTheme, setTheme } = useTheme(), router = useRouter(), rota = usePathname();
  const [admin, setAdmin] = useState(false), [montado, setMontado] = useState(false);
  useEffect(() => setMontado(true), []);
  useEffect(() => { if (usuario) sb.rpc('lk_sou_admin').then(({ data }) => setAdmin(data === true)); }, [usuario]);
  useEffect(() => { if (pronto && !usuario) router.replace(`/login?de=${encodeURIComponent(rota)}`); }, [pronto, usuario, rota, router]);
  if (!pronto || !usuario) return <div className="grid h-dvh place-items-center bg-[#0b0b0b]"><div className="h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-white" /></div>;
  const todos = MENU.flatMap((g) => g.itens.map(([h]) => h)), melhor = todos.filter((h) => h === rota || (h !== INICIO && rota.startsWith(`${h}/`))).sort((a, b) => b.length - a.length)[0];
  return <CascaVt id="perfil" classe="painel" marca={{ nome: PRODUTO, icone: <Simbolo cadeira="#fff" pessoa="#FF9270" /> }} inicio={INICIO}
    grupos={MENU.map((g) => ({ nome: g.nome, itens: g.itens.filter(([h]) => h !== ADMIN || admin).map(([href, nome, icone]) => ({ href, nome, icone })) }))} ativo={(h) => h === melhor}
    conta={{ nome: String(usuario.user_metadata?.nome || usuario.email || ''), email: usuario.email || '' }} sair={async () => { await sb.auth.signOut(); router.replace('/login'); }}
    tema={montado && resolvedTheme === 'dark' ? 'escuro' : 'claro'} aoMudarTema={(t) => setTheme(t === 'escuro' ? 'dark' : 'light')}>{children}</CascaVt>;
}
