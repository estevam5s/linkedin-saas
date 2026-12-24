import { ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Site, Topo } from '@/componentes/blocos';
import { Cadeira } from '@/componentes/cadeiras';
import { GUIAS } from '@/lib/conteudo';
export const metadata: Metadata = { title: 'Guias', description: 'Guias curtos sobre título do perfil, seção Sobre, leitura de vagas e mensagens.', alternates: { canonical: '/aprender' } };
export default function P() { return <Site><Topo titulo="Guias curtos para arrumar o perfil" /><ul className="caixa pb-24 pt-10 sm:pb-32">{GUIAS.map((g, i) => <li key={g.slug} className="border-b border-tinta/15"><Link href={`/aprender/${g.slug}`} className="group grid items-center gap-6 py-10 sm:grid-cols-[150px_1fr_auto] sm:gap-12"><span className={`grid h-[130px] w-[130px] place-items-center text-tinta sm:h-[150px] sm:w-[150px] ${['bg-[#A9C6B4]', 'bg-[#E9DFCF]', 'bg-[#C5D6DA]', 'bg-[#DCE9E1]'][i]}`}><Cadeira n={i} className="h-[74%]" /></span><span><span className="block text-[23px] font-bold leading-snug text-tinta sm:text-[28px]">{g.titulo}</span><span className="mt-2 block">{g.resumo}</span></span><i className="hidden h-14 w-14 place-items-center rounded-full bg-tinta text-white transition-colors group-hover:bg-realce group-hover:text-tinta sm:grid"><ArrowRight className="h-5 w-5" /></i></Link></li>)}</ul></Site>; }
