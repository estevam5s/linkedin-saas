'use client';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useRef, type ReactNode } from 'react';
export function Carrossel({ children, texto }: { children: ReactNode; texto: ReactNode }) {
  const r = useRef<HTMLUListElement>(null), ir = (s: number) => { const e = r.current!; e.scrollBy({ left: s * ((e.firstElementChild as HTMLElement).offsetWidth + 20), behavior: 'smooth' }); };
  return <><ul ref={r} tabIndex={0} aria-label="Partes do sistema" className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none]">{children}</ul><div className="mt-8 flex flex-wrap items-center justify-between gap-6"><p className="max-w-[620px]">{texto}</p><div className="flex gap-2.5">{([[-1, 'Anterior', ArrowLeft], [1, 'Próxima', ArrowRight]] as const).map(([s, n, I]) => <button key={n} type="button" aria-label={n} onClick={() => ir(s)} className="grid h-14 w-14 place-items-center rounded-full bg-papel text-tinta transition-colors hover:bg-tinta hover:text-white"><I className="h-5 w-5" /></button>)}</div></div></>;
}
