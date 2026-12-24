import type { Metadata } from 'next';
import { Texto } from '@/componentes/blocos';
import { TERMOS } from '@/lib/conteudo';
export const metadata: Metadata = { title: TERMOS.titulo, alternates: { canonical: '/termos' } };
export default function P() { return <Texto d={TERMOS} />; }
