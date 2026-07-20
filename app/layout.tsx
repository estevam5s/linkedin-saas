import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { ThemeProvider } from '@/components/theme-provider';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'LinkedinPro — Otimize seu Perfil com IA e Aumente sua Visibilidade',
  description:
    'Plataforma de IA que analisa, otimiza e potencializa seu perfil no LinkedIn. Aumente seu SSI, fortaleça sua marca pessoal e multiplique oportunidades de carreira e negócios.',
  keywords: [
    'linkedin',
    'otimização linkedin',
    'SSI linkedin',
    'marca pessoal',
    'networking',
    'IA linkedin',
    'perfil linkedin',
    'recrutadores',
    'oportunidades de carreira',
  ],
  authors: [{ name: 'LinkedinPro' }],
  creator: 'LinkedinPro',
  metadataBase: new URL('https://linkedinpro.app'),
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: 'https://linkedinpro.app',
    title: 'LinkedinPro — Otimize seu Perfil com IA',
    description:
      'Plataforma de IA que analisa, otimiza e potencializa seu perfil no LinkedIn. Aumente seu SSI e multiplique oportunidades.',
    siteName: 'LinkedinPro',
    images: [{ url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg', width: 1200, height: 630, alt: 'LinkedinPro' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'LinkedinPro — Otimize seu Perfil com IA',
    description: 'Plataforma de IA que analisa, otimiza e potencializa seu perfil no LinkedIn.',
    images: ['https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: {
    canonical: 'https://linkedinpro.app',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={inter.variable} suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'SoftwareApplication',
              name: 'LinkedinPro',
              applicationCategory: 'BusinessApplication',
              description: 'Plataforma de IA para otimização de perfil LinkedIn',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'BRL' },
            }),
          }}
        />
      </head>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem={false}>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
