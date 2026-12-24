'use client';
import type { User } from '@supabase/supabase-js';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { sb } from '@/lib/sb';

const Ctx = createContext<{ usuario: User | null; pronto: boolean }>({ usuario: null, pronto: false });
export const useSessao = () => useContext(Ctx);
export function Sessao({ children }: { children: ReactNode }) {
  const [e, setE] = useState<{ usuario: User | null; pronto: boolean }>({ usuario: null, pronto: false });
  useEffect(() => {
    sb.auth.getSession().then(({ data }) => setE({ usuario: data.session?.user ?? null, pronto: true }));
    const { data } = sb.auth.onAuthStateChange((_, s) => setE((a) => (a.pronto && a.usuario?.id === s?.user.id ? a : { usuario: s?.user ?? null, pronto: true })));
    return () => data.subscription.unsubscribe();
  }, []);
  return <Ctx.Provider value={e}>{children}</Ctx.Provider>;
}
