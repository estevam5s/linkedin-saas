import type { Metadata } from 'next';
import { PaginaNaoEncontrada } from '@/componentes/documentos';
import { Site } from '@/componentes/blocos';

export const metadata: Metadata = { title: 'Página não encontrada', robots: { index: false, follow: true } };
const PAGINAS: [string, string, string][] = [
  ['/recursos', 'Recursos', 'Diagnóstico, textos, vagas e contatos'],
  ['/comparar', 'Comparar com uma vaga', 'Cole o anúncio e o seu texto'],
  ['/aprender', 'Aprender', 'Guias sobre título, Sobre e busca de vaga'],
  ['/contato', 'Contato', 'Peça um convite ou mande uma mensagem'],
  ['/login', 'Entrar', 'Acesse o painel com a sua conta'],
];

export default function NaoEncontrada() {
  return <Site><PaginaNaoEncontrada paginas={PAGINAS} /></Site>;
}
