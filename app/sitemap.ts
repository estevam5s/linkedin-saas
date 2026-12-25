import type { MetadataRoute } from 'next';
import { GUIAS } from '@/lib/conteudo';
import { LEGAL } from '@/lib/legal';
import { SITE } from '@/lib/produto';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/recursos', '/comparar', '/aprender', ...GUIAS.map((g) => `/aprender/${g.slug}`), '/seguranca', '/contato', '/legal', ...LEGAL.map((d) => `/legal/${d.slug}`)].map((u) => ({ url: SITE + u })); }
