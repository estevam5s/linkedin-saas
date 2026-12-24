/** O L é uma cadeira, e alguém já está sentado nela. */
export const CADEIRA = 'M28 24H84V172H228V228H76A48 48 0 0 1 28 180Z';
export const PESSOA = 'M100 156V104H172A56 52 0 0 1 228 156ZM146 22a33 33 0 1 0 0 66 33 33 0 1 0 0-66Z';
export function Simbolo({ className = 'h-8 w-8', cadeira, pessoa }: { className?: string; cadeira?: string; pessoa?: string }) {
  return <svg viewBox="0 0 256 256" className={className} aria-hidden><path d={CADEIRA} fill={cadeira || 'rgb(var(--texto))'} /><path d={PESSOA} fill={pessoa || 'rgb(var(--pessoa))'} /></svg>;
}
export function Marca({ claro, escuro }: { claro?: boolean; escuro?: boolean }) {
  return <span className={`inline-flex items-center gap-2 whitespace-nowrap font-titulo text-[22px] font-bold tracking-[-0.035em] ${escuro ? 'text-white' : claro ? 'text-tinta' : 'text-texto'}`}><Simbolo className="h-[32px] w-[32px]" cadeira={escuro ? '#fff' : claro ? '#0A2A30' : undefined} pessoa={escuro ? '#FF9270' : claro ? '#F07F5F' : undefined} />LinkedinPro</span>;
}
