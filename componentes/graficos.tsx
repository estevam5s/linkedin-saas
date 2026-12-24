'use client';
import { useEffect, useRef, useState } from 'react';

function useLargura() {
  const r = useRef<HTMLDivElement>(null); const [w, setW] = useState(0);
  useEffect(() => { if (!r.current) return; const o = new ResizeObserver(([e]) => setW(Math.round(e.contentRect.width))); o.observe(r.current); return () => o.disconnect(); }, []);
  return [r, w] as const;
}
const curto = (v: number) => (Math.abs(v) >= 1e6 ? `${(v / 1e6).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mi` : Math.abs(v) >= 1e3 ? `${(v / 1e3).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} mil` : v.toLocaleString('pt-BR', { maximumFractionDigits: 1 }));
function escala(vs: number[]) {
  let a = Math.min(0, ...vs), b = Math.max(0, ...vs); if (a === b) b = a + 1;
  const bruto = (b - a) / 4, p = 10 ** Math.floor(Math.log10(bruto)), passo = [1, 2, 2.5, 5, 10].map((x) => x * p).find((x) => x >= bruto)!;
  a = Math.floor(a / passo) * passo; b = Math.ceil(b / passo) * passo;
  return { a, b, marcas: Array.from({ length: Math.round((b - a) / passo) + 1 }, (_, i) => a + i * passo) };
}
export type Serie = { nome: string; cor: string; valores: (number | null)[]; tracejada?: boolean };
/** Linhas ou barras lado a lado, em SVG, com leitura ao passar o mouse, tocar ou usar as setas. */
export function Grafico({ rotulos, series, tipo = 'linha', formato = (v) => curto(v), altura = 260, titulo, hoje }: { rotulos: string[]; series: Serie[]; tipo?: 'linha' | 'barra'; formato?: (v: number) => string; altura?: number; titulo: string; hoje?: number }) {
  const [r, w] = useLargura(); const [i, setI] = useState<number | null>(null);
  const e = 62, d = 8, t = 10, f = 26, n = rotulos.length, iw = Math.max(1, w - e - d), ih = altura - t - f;
  const { a, b, marcas } = escala(series.flatMap((s) => s.valores.filter((v): v is number => v != null)));
  const y = (v: number) => t + ih - ((v - a) / (b - a)) * ih;
  const faixa = iw / n, x = (k: number) => (tipo === 'barra' ? e + faixa * (k + 0.5) : e + (n > 1 ? (iw * k) / (n - 1) : iw / 2));
  const pula = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(iw / 62))));
  const acha = (cx: number) => { const q = r.current!.getBoundingClientRect(), p = cx - q.left - e; setI(Math.max(0, Math.min(n - 1, tipo === 'barra' ? Math.floor(p / faixa) : Math.round((p / iw) * (n - 1))))); };
  const lb = Math.min(22, (faixa * 0.68) / series.length);
  return (
    <figure>
      <div className="mb-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-apagado">{series.length > 1 && series.map((s) => <span key={s.nome} className="inline-flex items-center gap-1.5"><i className="h-2.5 w-2.5 rounded-[3px]" style={{ background: s.cor }} />{s.nome}</span>)}</div>
      <div ref={r} className="relative touch-pan-y" style={{ height: altura }} tabIndex={0} role="img" aria-label={`${titulo}. ${series.map((s) => `${s.nome}: ${s.valores.map((v, k) => (v == null ? '' : `${rotulos[k]} ${formato(v)}`)).filter(Boolean).slice(-6).join(', ')}`).join('. ')}`}
        onPointerMove={(ev) => acha(ev.clientX)} onPointerDown={(ev) => acha(ev.clientX)} onPointerLeave={() => setI(null)} onBlur={() => setI(null)} onKeyDown={(ev) => { if (ev.key === 'ArrowRight') setI((k) => Math.min(n - 1, (k ?? -1) + 1)); if (ev.key === 'ArrowLeft') setI((k) => Math.max(0, (k ?? n) - 1)); }}>
        {w > 0 && <svg width={w} height={altura} className="block">
          {marcas.map((m) => <g key={m}><line x1={e} x2={w - d} y1={y(m)} y2={y(m)} stroke="rgb(var(--linha))" strokeWidth={m === 0 && a < 0 ? 1.5 : 1} /><text x={e - 8} y={y(m) + 4} textAnchor="end" className="fill-apagado font-mono text-[11px]">{curto(m)}</text></g>)}
          {rotulos.map((l, k) => k % pula === 0 && <text key={k} x={x(k)} y={altura - 7} textAnchor={tipo !== 'linha' ? 'middle' : k === 0 ? 'start' : k === n - 1 ? 'end' : 'middle'} className="fill-apagado text-[11px]">{l}</text>)}
          {hoje != null && <line x1={x(hoje)} x2={x(hoje)} y1={t} y2={t + ih} stroke="rgb(var(--apagado))" strokeDasharray="2 4" />}
          {i != null && (tipo === 'barra' ? <rect x={e + faixa * i} y={t} width={faixa} height={ih} fill="rgb(var(--texto) / .05)" /> : <line x1={x(i)} x2={x(i)} y1={t} y2={t + ih} stroke="rgb(var(--apagado))" />)}
          {tipo === 'barra' ? series.map((s, j) => s.valores.map((v, k) => v == null || v === 0 ? null : <rect key={`${j}-${k}`} x={x(k) - (lb * series.length) / 2 + j * lb + 1} width={Math.max(1, lb - 2)} y={Math.min(y(v), y(0))} height={Math.max(1, Math.abs(y(v) - y(0)))} rx={Math.min(3, lb / 4)} fill={s.cor} />))
            : series.map((s) => <g key={s.nome}><path d={s.valores.reduce((p, v, k) => (v == null ? p : `${p}${k && s.valores[k - 1] != null ? 'L' : 'M'}${x(k)},${y(v)}`), '')} fill="none" stroke={s.cor} strokeWidth={2} strokeLinejoin="round" strokeLinecap="round" strokeDasharray={s.tracejada ? '5 5' : undefined} />{(i != null && s.valores[i] != null) || s.valores.filter((v) => v != null).length === 1 ? (() => { const k = i != null && s.valores[i] != null ? i : s.valores.findIndex((v) => v != null); return <circle cx={x(k)} cy={y(s.valores[k]!)} r={4} fill={s.cor} stroke="rgb(var(--cartao))" strokeWidth={2} />; })() : null}</g>)}
        </svg>}
        {i != null && w > 0 && <div className="pointer-events-none absolute top-0 z-10 min-w-[150px] rounded-xl border border-linha bg-cartao px-3 py-2 text-xs shadow-lg" style={x(i) > w / 2 ? { right: w - x(i) + 12 } : { left: x(i) + 12 }}><p className="mb-1 font-medium">{rotulos[i]}</p>{series.map((s) => s.valores[i] != null && <p key={s.nome} className="flex items-center justify-between gap-4"><span className="inline-flex items-center gap-1.5 text-apagado"><i className="h-2 w-2 rounded-[2px]" style={{ background: s.cor }} />{s.nome}</span><span className="numero">{formato(s.valores[i]!)}</span></p>)}</div>}
      </div>
    </figure>
  );
}
/** Lista de partes do todo, com barra proporcional e valor. */
export function Partes({ itens, formato, vazio }: { itens: { nome: string; valor: number; nota?: string }[]; formato: (v: number) => string; vazio: string }) {
  const max = Math.max(...itens.map((i) => i.valor), 0), tot = itens.reduce((s, i) => s + i.valor, 0);
  if (!itens.length || !tot) return <p className="py-10 text-center text-sm text-apagado">{vazio}</p>;
  return <ul className="space-y-3.5">{itens.map((i) => <li key={i.nome}><div className="mb-1.5 flex justify-between gap-3 text-sm"><span className="truncate">{i.nome}</span><span className="numero whitespace-nowrap">{formato(i.valor)} <span className="text-apagado">{i.nota ?? `${((i.valor / tot) * 100).toLocaleString('pt-BR', { maximumFractionDigits: 1 })}%`}</span></span></div><div className="h-2 rounded-full bg-suave"><div className="h-full rounded-full bg-marca" style={{ width: `${Math.max(1, (i.valor / max) * 100)}%` }} /></div></li>)}</ul>;
}
