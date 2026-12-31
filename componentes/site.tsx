'use client';
import { ArrowRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useSessao } from '@/componentes/sessao';
import { Marca } from '@/componentes/marca';
import { LEGAL_LINKS } from '@/lib/legal-links';
import { AVISO, EMAIL } from '@/lib/produto';
const LINKS: [string, string][] = [['/recursos', 'Recursos'], ['/comparar', 'Comparar vaga'], ['/aprender', 'Guias'], ['/seguranca', 'Segurança'], ['/contato', 'Contato']];
/** Barra fina no topo que mostra quanto da página já passou. */
function Andamento() { const r = useRef<HTMLSpanElement>(null); useEffect(() => { let q = 0; const f = () => { q = 0; const h = document.documentElement, t = h.scrollHeight - innerHeight; if (r.current) r.current.style.transform = `scaleX(${t > 0 ? scrollY / t : 0})`; }, on = () => { q ||= requestAnimationFrame(f); }; f(); addEventListener('scroll', on, { passive: true }); return () => { removeEventListener('scroll', on); cancelAnimationFrame(q); }; }, []); return <span ref={r} aria-hidden className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-realce" />; }
/** Quem já entrou vê "Painel"; quem não entrou vê "Entrar". */
function Entrada() {
  const { usuario } = useSessao();
  return <Link href={usuario ? '/dashboard' : '/login'} className="bts bts-1 max-lg:!min-h-[46px] max-lg:!px-6">{usuario ? 'Painel' : 'Entrar'}<ArrowRight className="max-lg:hidden" /></Link>;
}
export function Cabecalho() {
  const rota = usePathname(); const [menu, setMenu] = useState(false);
  useEffect(() => { setMenu(false); }, [rota]);
  useEffect(() => { document.body.style.overflow = menu ? 'hidden' : ''; return () => { document.body.style.overflow = ''; }; }, [menu]);
  return <><div className="bg-tinta text-[13px] text-white/75"><div className="caixa flex min-h-[40px] items-center justify-between gap-6 py-2"><span>Projeto independente, sem vínculo com o LinkedIn</span><a href={`mailto:${EMAIL}`} className="hidden hover:text-white md:inline">{EMAIL}</a></div></div>
    <header className="sticky top-0 z-50 border-b border-tinta/10 bg-white"><div className="caixa flex h-[78px] items-center gap-6 lg:h-[96px]"><Link href="/" aria-label="LinkedinPro, início"><Marca claro /></Link>
      <nav aria-label="Principal" className="ml-auto hidden items-center gap-8 text-[15px] font-bold text-tinta lg:flex">{LINKS.map(([h, n]) => <Link key={h} href={h} aria-current={rota.startsWith(h) ? 'page' : undefined} className={`border-b-2 py-2 ${rota.startsWith(h) ? 'border-tinta' : 'border-transparent hover:border-tinta/40'}`}>{n}</Link>)}</nav>
      <div className="flex items-center gap-2 max-lg:ml-auto"><Entrada /><button type="button" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => setMenu(!menu)} className="grid h-[46px] w-[46px] place-items-center text-tinta lg:hidden">{menu ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}</button></div></div><Andamento />
      {menu && <nav aria-label="Menu" className="absolute inset-x-0 top-[78px] h-[calc(100dvh-78px)] overflow-y-auto bg-white lg:hidden"><div className="caixa pt-4">{LINKS.map(([h, n]) => <Link key={h} href={h} className="flex items-center justify-between border-b border-tinta/10 py-5 text-[22px] font-bold text-tinta">{n}<ArrowRight className="h-5 w-5" /></Link>)}<a href={`mailto:${EMAIL}`} className="mt-8 inline-block">{EMAIL}</a></div></nav>}</header></>;
}
export function Rodape() {
  const col = (t: string, l: [string, string][], c = '') => <div><p className="font-bold text-white">{t}</p><ul className={`mt-3 ${c}`}>{l.map(([h, n]) => <li key={h}><Link href={h} className="inline-block py-1.5 text-[15px] hover:text-white">{n}</Link></li>)}</ul></div>;
  return <footer className="escuro bg-tinta text-white/65"><div className="caixa pt-16 sm:pt-20"><div className="flex flex-wrap items-center justify-between gap-6 border-b border-white/15 pb-10"><Marca escuro /><a href={`mailto:${EMAIL}`} className="font-bold text-white hover:text-realce">{EMAIL}</a></div>
    <div className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_.8fr_1.6fr]"><p className="max-w-[420px] text-[20px] leading-[1.5] text-white">Arrume o perfil com calma, antes da próxima vaga aparecer.</p>{col('Sistema', [...LINKS.slice(0, 3), ['/seguranca', 'Segurança'], ['/contato', 'Contato'], ['/login', 'Entrar']])}{col('Documentos', LEGAL_LINKS, 'gap-x-8 lg:columns-2')}</div>
    <p className="border-t border-white/15 py-7 text-[14px]">{AVISO}</p></div></footer>;
}
export function Surge({ children, className = '', atraso = 0 }: { children: ReactNode; className?: string; atraso?: number }) {
  const r = useRef<HTMLDivElement>(null);
  useEffect(() => { const e = r.current!; if (matchMedia('(prefers-reduced-motion: reduce)').matches || e.getBoundingClientRect().top < innerHeight) return; e.style.opacity = '0'; e.style.transform = 'translateY(26px)'; const o = new IntersectionObserver(([x]) => { if (!x.isIntersecting) return; e.style.transition = `opacity .6s ${atraso}ms, transform .6s ${atraso}ms cubic-bezier(.2,.7,.2,1)`; e.style.opacity = ''; e.style.transform = ''; o.disconnect(); }, { rootMargin: '0px 0px -8% 0px' }); o.observe(e); return () => o.disconnect(); }, [atraso]);
  return <div ref={r} className={className}>{children}</div>;
}
