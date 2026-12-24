import type { Metadata } from 'next';
import { Site, Topo } from '@/componentes/blocos';
import { SEGURANCA } from '@/lib/conteudo';
export const metadata: Metadata = { title: 'Segurança', description: 'Como o LinkedinPro trata perfis, contatos e acessos.', alternates: { canonical: '/seguranca' } };
export default function P() { return <Site><Topo titulo="Como cuidamos do que você guarda"><p>O que está em funcionamento hoje, e o que ainda não.</p></Topo><dl className="caixa pb-24 pt-6 sm:pb-32">{SEGURANCA.map(([a, b]) => <div key={a} className="grid gap-3 border-b border-tinta/10 py-9 last:border-0 lg:grid-cols-[1fr_1.4fr] lg:gap-16"><dt className="text-[22px] font-bold leading-snug text-tinta sm:text-[25px]">{a}</dt><dd>{b}</dd></div>)}</dl></Site>; }
