import type { Metadata } from 'next';
import { Site } from '@/componentes/blocos';
import { Contato } from '@/componentes/contato';
import { EMAIL } from '@/lib/produto';
export const metadata: Metadata = { title: 'Contato e convite', description: 'Peça um convite para usar o LinkedinPro ou tire uma dúvida.', alternates: { canonical: '/contato' } };
export default function P() { return <Site><section className="escuro bg-[#0D3B42] text-white/80"><div className="caixa grid gap-12 py-16 sm:py-24 lg:grid-cols-2 lg:gap-16"><div><h1 className="text-[42px] leading-[1.14] sm:text-[62px]">Conte o que você procura</h1><p className="mt-5 max-w-[440px]">Diga a sua área, se está trocando de emprego ou começando, e o que mais atrapalha. A resposta vai para o seu e-mail.</p><p className="mt-6">Se preferir, escreva direto para<br /><a href={`mailto:${EMAIL}`} className="font-bold text-white underline underline-offset-4">{EMAIL}</a></p></div><Contato /></div></section></Site>; }
