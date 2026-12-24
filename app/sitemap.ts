import type { MetadataRoute } from 'next';
import { GUIAS } from '@/lib/conteudo';
import { SITE } from '@/lib/produto';
export default function sitemap(): MetadataRoute.Sitemap { return ['', '/recursos', '/comparar', '/aprender', ...GUIAS.map((g) => `/aprender/${g.slug}`), '/seguranca', '/contato', '/termos', '/privacidade'].map((u) => ({ url: SITE + u })); }
