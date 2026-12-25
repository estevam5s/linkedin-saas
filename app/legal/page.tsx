import type { Metadata } from 'next';
import { ListaLegal } from '@/componentes/documentos';
import { Site, Topo } from '@/componentes/blocos';

const TITULO = 'Documentos legais', TEXTO = 'Termos, privacidade, cookies, segurança e SLA do LinkedinPro, em linguagem direta.';
export const metadata: Metadata = { title: TITULO, description: TEXTO, alternates: { canonical: '/legal' }, openGraph: { title: TITULO, description: TEXTO, url: '/legal', type: 'website', images: ['/og.png'] } };

export default function Pagina() {
  return <Site><Topo titulo={TITULO}><p>{TEXTO}</p></Topo><ListaLegal /></Site>;
}
