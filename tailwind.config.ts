import type { Config } from 'tailwindcss';
const v = (n: string) => `rgb(var(--${n}) / <alpha-value>)`;
export default {
  content: ['./app/**/*.{ts,tsx}', './componentes/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  darkMode: 'class',
  theme: { extend: {
    colors: { fundo: v('fundo'), texto: v('texto'), cartao: v('cartao'), suave: v('suave'), apagado: v('apagado'), linha: v('linha'), marca: v('marca'), sobre: v('sobre'), segunda: v('segunda'), terceira: v('terceira'), bom: v('bom'), ruim: v('ruim'), tinta: 'rgb(var(--tinta) / <alpha-value>)', papel: 'rgb(var(--papel) / <alpha-value>)', realce: 'rgb(var(--realce) / <alpha-value>)' },
    fontFamily: { sans: ['"Geist Variable"', 'system-ui', 'sans-serif'], mono: ['"Geist Mono Variable"', 'ui-monospace', 'monospace'], site: ['var(--letra-site)', 'system-ui', 'sans-serif'], titulo: ['var(--letra-titulo)', 'system-ui', 'sans-serif'] },
  } },
} satisfies Config;
