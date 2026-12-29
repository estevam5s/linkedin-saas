import ChatSistema from '@/componentes/chat-sistema';
import '@fontsource-variable/geist';
import '@fontsource-variable/geist-mono';
import '@fontsource-variable/dm-sans';
import './globals.css';
import AberturaLogo from '@/componentes/abertura-logo';
import type { Metadata, Viewport } from 'next';
import { ThemeProvider } from 'next-themes';
import { Sessao } from '@/componentes/sessao';
import { DESCRICAO, PRODUTO, SITE, TITULO } from '@/lib/produto';
import { DadosDoSite } from '@/componentes/dados-do-site';

export const metadata: Metadata = { metadataBase: new URL(SITE), title: { default: TITULO, template: `%s | ${PRODUTO}` }, description: DESCRICAO, icons: { icon: '/icone.svg', apple: '/apple-touch-icon.png' }, manifest: '/manifest.webmanifest', openGraph: { type: 'website', locale: 'pt_BR', siteName: PRODUTO, title: TITULO, description: DESCRICAO, images: ['/og.png'] }, twitter: { card: 'summary_large_image' } };
export const viewport: Viewport = { width: 'device-width', initialScale: 1 };
export default function Raiz({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR" suppressHydrationWarning><body><AberturaLogo /><a className="pular" href="#conteudo">Pular para o conteúdo</a><ThemeProvider attribute="class" defaultTheme="light" enableSystem={false} disableTransitionOnChange><Sessao>{children}</Sessao></ThemeProvider><DadosDoSite /><ChatSistema /></body></html>;
}
