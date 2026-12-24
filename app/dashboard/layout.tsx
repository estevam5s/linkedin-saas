import type { Metadata } from 'next';
import { Casca } from '@/componentes/casca';
import { Dados } from '@/componentes/dados';
export const metadata: Metadata = { title: 'Painel', robots: { index: false } };
export default function L({ children }: { children: React.ReactNode }) { return <Casca><Dados>{children}</Dados></Casca>; }
