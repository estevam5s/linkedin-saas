import type { Metadata } from 'next';
import { Texto } from '@/componentes/blocos';
import { PRIVACIDADE } from '@/lib/conteudo';
export const metadata: Metadata = { title: PRIVACIDADE.titulo, alternates: { canonical: '/privacidade' } };
export default function P() { return <Texto d={PRIVACIDADE} />; }
