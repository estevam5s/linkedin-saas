import type { Metadata } from 'next';
import { Site, Topo } from '@/componentes/blocos';
import { Comparador } from '@/componentes/comparador';
export const metadata: Metadata = { title: 'Comparar perfil com uma vaga', description: 'Cole o anúncio e o texto do seu perfil e veja quais termos aparecem e quais faltam. Sem conta.', alternates: { canonical: '/comparar' } };
export default function P() { return <Site><Topo titulo="O anúncio pede. O seu perfil mostra?"><p>Cole os dois textos. A conta é feita no seu navegador e nada é enviado.</p></Topo><section className="bg-papel"><div className="caixa py-16 sm:py-24"><Comparador /></div></section></Site>; }
