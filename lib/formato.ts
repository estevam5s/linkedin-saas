export const reais = (v: number) => (Object.is(Math.round(v * 100), -0) ? 0 : v).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
export const num = (v: number, casas = 2) => v.toLocaleString('pt-BR', { maximumFractionDigits: casas });
export const pct = (v: number, casas = 1) => `${v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })}%`;
export const dia = (v?: string | null) => (v ? v.slice(0, 10).split('-').reverse().join('/') : '');
/** Data de hoje em Brasília, no formato do banco. */
export const hoje = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(new Date());
export const somaDias = (d: string, n: number) => { const x = new Date(`${d}T12:00:00Z`); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
/** Soma meses sem estourar o fim do mês: 31/01 mais 1 mês é 28/02. */
export const somaMeses = (d: string, n: number) => { const [a, m, dd] = d.split('-').map(Number); const t = a * 12 + m - 1 + n, y = Math.floor(t / 12), mm = t % 12; const ult = new Date(Date.UTC(y, mm + 1, 0)).getUTCDate(); return `${y}-${String(mm + 1).padStart(2, '0')}-${String(Math.min(dd, ult)).padStart(2, '0')}`; };
export const nomeMes = (m: string, longo = false) => new Date(`${m.slice(0, 7)}-15T12:00:00Z`).toLocaleDateString('pt-BR', { month: longo ? 'long' : 'short', year: longo ? 'numeric' : '2-digit', timeZone: 'UTC' }).replace('.', '').replace(' de ', longo ? ' de ' : '/');
/** Lê "1.234,56", "1234.56" ou "R$ 10" como número. */
export const lerValor = (t: string) => { let s = String(t).replace(/[^\d,.-]/g, ''); if (s.includes(',')) s = s.replace(/\./g, '').replace(',', '.'); else if (/^-?\d{1,3}(\.\d{3})+$/.test(s)) s = s.replace(/\./g, ''); const n = Number(s); return s && Number.isFinite(n) ? n : NaN; };
export function baixar(nome: string, linhas: (string | number | null | undefined)[][]) {
  // célula que começa com = + - @ viraria fórmula no Excel
  const c = (v: any) => { const s = typeof v === 'number' ? String(v).replace('.', ',') : String(v ?? ''); return `"${(typeof v !== 'number' && /^[=+\-@\t]/.test(s) ? `'${s}` : s).replace(/"/g, '""')}"`; };
  const u = URL.createObjectURL(new Blob([`\ufeff${linhas.map((l) => l.map(c).join(';')).join('\r\n')}`], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a'); a.href = u; a.download = `${nome}.csv`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 2000);
}
