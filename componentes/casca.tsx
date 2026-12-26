'use client';
import { ArrowUpRight, LogOut, Menu, Moon, PanelLeftClose, PanelLeftOpen, Search, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useMemo, useState, type ReactNode } from 'react';
import { Marca, Simbolo } from '@/componentes/marca';
import { useSessao } from '@/componentes/sessao';
import { ADMIN, INICIO, MENU as TUDO, PRODUTO } from '@/lib/produto';
import { sb } from '@/lib/sb';

const menuDe = (admin: boolean) => TUDO.map((g) => ({ ...g, itens: g.itens.filter(([h]) => h !== ADMIN || admin) }));
const semAcento = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
function Procura({ fechar, admin }: { fechar: () => void; admin: boolean }) {
  const MENU = useMemo(() => menuDe(admin), [admin]);
  const [q, setQ] = useState(''); const [i, setI] = useState(0); const router = useRouter();
  const lista = useMemo(() => MENU.flatMap((g) => g.itens.map(([h, n, I]) => ({ h, n, I, g: g.nome }))).filter((x) => semAcento(`${x.n} ${x.g}`).includes(semAcento(q))), [q, MENU]);
  const ir = (h: string) => { fechar(); router.push(h); };
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center bg-tinta/50 p-4 pt-[12vh]" onClick={fechar}>
      <div role="dialog" aria-label="Procurar tela" className="w-full max-w-[520px] overflow-hidden rounded-[20px] border border-linha bg-cartao" onClick={(e) => e.stopPropagation()}>
        <label className="flex items-center gap-3 border-b border-linha px-4"><Search className="h-[18px] w-[18px] text-apagado" /><span className="sr-only">Procurar</span><input autoFocus value={q} placeholder="Ir para" className="w-full bg-transparent py-4 text-[15px] outline-none" onChange={(e) => { setQ(e.target.value); setI(0); }} onKeyDown={(e) => { if (e.key === 'Escape') fechar(); if (e.key === 'ArrowDown') { e.preventDefault(); setI((v) => Math.min(v + 1, lista.length - 1)); } if (e.key === 'ArrowUp') { e.preventDefault(); setI((v) => Math.max(v - 1, 0)); } if (e.key === 'Enter' && lista[i]) ir(lista[i].h); }} /></label>
        <ul className="max-h-[320px] overflow-y-auto p-2">{lista.map((x, k) => <li key={x.h}><button type="button" onMouseEnter={() => setI(k)} onClick={() => ir(x.h)} className={`flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3 text-left text-sm ${k === i ? 'bg-suave' : ''}`}><x.I className="h-[18px] w-[18px]" strokeWidth={1.6} />{x.n}<span className="ml-auto text-xs text-apagado">{x.g}</span></button></li>)}{!lista.length && <li className="px-3 py-6 text-center text-sm text-apagado">Nenhuma tela com esse nome.</li>}</ul>
      </div>
    </div>
  );
}

export function Casca({ children, topo }: { children: ReactNode; topo?: ReactNode }) {
  const { usuario, pronto } = useSessao(); const { resolvedTheme, setTheme } = useTheme(); const router = useRouter(); const rota = usePathname();
  const [aberto, setAberto] = useState(false); const [recolhido, setRecolhido] = useState(false); const [procura, setProcura] = useState(false); const [montado, setMontado] = useState(false); const [admin, setAdmin] = useState(false); const MENU = menuDe(admin);
  useEffect(() => { setMontado(true); try { setRecolhido(localStorage.getItem('menu-recolhido') === '1'); } catch { /* sem armazenamento */ } }, []);
  useEffect(() => { setAberto(false); }, [rota]);
  // só esconde o item do menu; quem protege é o banco
  useEffect(() => { if (usuario) sb.rpc('lk_sou_admin').then(({ data }) => setAdmin(data === true)); }, [usuario]);
  useEffect(() => { if (pronto && !usuario) router.replace(`/login?de=${encodeURIComponent(rota)}`); }, [pronto, usuario, rota, router]);
  useEffect(() => { const t = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); setProcura((p) => !p); } }; window.addEventListener('keydown', t); return () => window.removeEventListener('keydown', t); }, []);
  if (!pronto || !usuario) return <div className="grid h-dvh place-items-center"><div className="h-9 w-9 animate-spin rounded-full border-2 border-linha border-t-marca" /></div>;
  const escuro = montado && resolvedTheme === 'dark';
  const atual = MENU.flatMap((g) => g.itens).find(([h]) => h === rota || (h !== INICIO && rota.startsWith(`${h}/`)))?.[1] || PRODUTO;
  const nome = String(usuario.user_metadata?.nome || usuario.email || ''); const iniciais = nome.split(/[\s.@]+/).slice(0, 2).map((x) => x[0]).join('');
  const some = recolhido ? 'lg:hidden' : '', centro = recolhido ? 'lg:justify-center lg:px-0' : '', ic = 'h-[18px] w-[18px] shrink-0';
  const linha = `flex min-h-[38px] w-full items-center gap-3 rounded-xl px-3 text-left text-sm transition-colors ${centro}`, discreto = `${linha} text-texto/75 hover:bg-suave hover:text-texto`;
  return (
    <div className="painel flex min-h-dvh bg-cartao">
      {procura && <Procura admin={admin} fechar={() => setProcura(false)} />}
      {aberto && <button type="button" aria-label="Fechar menu" onClick={() => setAberto(false)} className="fixed inset-0 z-[60] bg-tinta/50 lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-[70] flex w-[250px] shrink-0 flex-col border-r border-linha bg-cartao transition-[transform,width] duration-200 lg:sticky lg:top-0 lg:z-40 lg:h-dvh lg:translate-x-0 ${aberto ? '' : 'max-lg:invisible max-lg:-translate-x-full'} ${recolhido ? 'lg:w-[68px]' : ''}`}>
        <div className={`flex h-16 shrink-0 items-center justify-between px-5 ${recolhido ? 'lg:h-auto lg:flex-col lg:gap-2 lg:px-0 lg:py-4' : ''}`}>{recolhido && <Link href={INICIO} aria-label={`${PRODUTO}, visão geral`} className="hidden lg:block"><Simbolo className="h-8 w-8" /></Link>}<Link href={INICIO} aria-label={`${PRODUTO}, visão geral`} className={some}><Marca /></Link>
          <button type="button" onClick={() => setRecolhido((r) => { try { localStorage.setItem('menu-recolhido', r ? '0' : '1'); } catch { /* idem */ } return !r; })} aria-label={recolhido ? 'Expandir menu' : 'Recolher menu'} className="hidden h-9 w-9 place-items-center rounded-xl text-apagado hover:bg-suave lg:grid">{recolhido ? <PanelLeftOpen className={ic} /> : <PanelLeftClose className={ic} />}</button></div>
        <nav className="flex-1 overflow-y-auto px-3 pb-4" aria-label="Menu do painel">{MENU.map((g) => <div key={g.nome} className="mt-4 first:mt-1"><p className={`mb-1 px-3 text-xs text-apagado ${some}`}>{g.nome}</p>{recolhido && <div className="mx-3 mb-2 hidden border-t border-linha lg:block" />}{g.itens.map(([h, n, I]) => <Link key={h} href={h} title={recolhido ? n : undefined} aria-current={h === rota ? 'page' : undefined} className={h === rota || (h !== INICIO && rota.startsWith(`${h}/`)) ? `${linha} bg-marca/10 font-medium text-marca` : discreto}><I className={ic} strokeWidth={1.75} /><span className={`truncate ${some}`}>{n}</span></Link>)}</div>)}</nav>
        <div className="border-t border-linha p-3"><Link href="/" title="Ver o site" className={discreto}><ArrowUpRight className={ic} strokeWidth={1.75} /><span className={some}>Ver o site</span></Link><button type="button" title="Sair" onClick={async () => { await sb.auth.signOut(); router.replace('/login'); }} className={discreto}><LogOut className={ic} strokeWidth={1.75} /><span className={some}>Sair</span></button></div>
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center gap-2 border-b border-linha bg-cartao px-4 sm:gap-3 sm:px-6">
          <button type="button" onClick={() => setAberto(true)} aria-label="Abrir menu" className="-ml-1.5 grid h-10 w-10 shrink-0 place-items-center rounded-xl hover:bg-suave lg:hidden"><Menu className="h-5 w-5" /></button>
          {topo || <p className="truncate text-[15px] font-semibold">{atual}</p>}
          <div className="ml-auto flex shrink-0 items-center gap-1 sm:gap-2"><button type="button" onClick={() => setProcura(true)} aria-label="Procurar tela" className="flex h-10 items-center gap-2.5 rounded-xl px-3 text-sm text-apagado hover:bg-suave md:border md:border-linha"><Search className={ic} /><span className="hidden md:inline">Procurar</span><kbd className="numero hidden text-xs md:inline">Ctrl K</kbd></button>
            <button type="button" onClick={() => setTheme(escuro ? 'light' : 'dark')} aria-label={escuro ? 'Usar tema claro' : 'Usar tema escuro'} className="grid h-10 w-10 place-items-center rounded-xl text-apagado hover:bg-suave">{escuro ? <Sun className={ic} /> : <Moon className={ic} />}</button>
            <Link href="/dashboard/conta" aria-label="Minha conta" title={nome} className="grid h-9 w-9 place-items-center rounded-xl bg-tinta text-[13px] font-medium uppercase text-white dark:bg-marca dark:text-sobre">{iniciais}</Link></div>
        </header>
        <main id="conteudo" tabIndex={-1} className="painel-fundo min-w-0 flex-1 p-4 pb-20 sm:p-6"><div className="mx-auto w-full max-w-[1240px]">{children}</div></main>
      </div>
    </div>
  );
}
