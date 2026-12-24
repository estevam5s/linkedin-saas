'use client';
import { FileUp, Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useRef, useState } from 'react';
import { useDados } from '@/componentes/dados';
import { Selo, Titulo } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import { emPortugues, sb } from '@/lib/sb';
import { nomeMes } from '@/lib/formato';
import { abrirZip, juntar, lerOficial, lerPdf, linhasDoPdf, type Lido } from '@/lib/importar';
const NOMES: Record<string, string> = { titulo: 'Título', sobre: 'Sobre', local: 'Cidade', setor: 'Setor', competencias: 'Competências', idiomas: 'Idiomas', formacao: 'Formação' };
export default function P() {
  const d = useDados(), { usuario } = useSessao(), router = useRouter(); const alvo = useRef<HTMLInputElement>(null); const [r, setR] = useState<Lido | null>(null); const [fora, setFora] = useState<Set<string>>(new Set()); const [erro, setErro] = useState(''); const [indo, setIndo] = useState(false); const [sobre, setSobre] = useState(false);
  async function ler(fs: File[]) {
    setErro(''); setIndo(true);
    try {
      const ps: (Partial<Lido> | null)[] = [];
      for (const f of fs) { if (f.size > 60e6) throw new Error('Arquivo grande demais.'); const b = await f.arrayBuffer(); if (/\.pdf$/i.test(f.name)) ps.push(lerPdf(await linhasDoPdf(b))); else if (/\.zip$/i.test(f.name)) ps.push(...(await abrirZip(b)).map(lerOficial)); else ps.push(lerOficial(new TextDecoder().decode(b))); }
      const x = juntar(ps); x.perfil = Object.fromEntries(Object.entries(x.perfil).filter(([, v]) => (Array.isArray(v) ? v.length : v)));
      if (!Object.keys(x.perfil).length && !x.cargos.length && !x.conexoes.length) throw new Error('Não achei dados de perfil neste arquivo. Confira se é o PDF do seu perfil ou a cópia de dados do LinkedIn.');
      setFora(new Set()); setR(x);
    } catch (e: any) { setErro(/PDF|Password/.test(e.name || '') ? 'Este PDF não abriu. Baixe de novo pelo LinkedIn.' : e.message || 'Não foi possível ler o arquivo.'); } finally { setIndo(false); }
  }
  const jaTem = (c: Lido['cargos'][0]) => d.exps.find((e) => e.cargo.toLowerCase() === c.cargo.toLowerCase() && e.empresa.toLowerCase() === c.empresa.toLowerCase() && (e.inicio || '').slice(0, 7) === (c.inicio || '').slice(0, 7)), tenho = new Set(d.contatos.map((c) => c.chave)), novos = r ? r.conexoes.filter((c) => !tenho.has(c.chave)) : [];
  const vai = (k: string) => !fora.has(k), troca = (k: string) => setFora((a) => { const n = new Set(a); if (!n.delete(k)) n.add(k); return n; });
  async function salvar() {
    if (!r) return; setIndo(true); setErro('');
    try {
      const p = Object.fromEntries(Object.entries(r.perfil).filter(([k]) => vai(k))); if (Object.keys(p).length) await d.gravarPerfil(p);
      for (const [i, c] of r.cargos.entries()) if (vai(`c${i}`)) { const v = { ...c, fim: c.fim && c.inicio && c.fim < c.inicio ? null : c.fim }, j = jaTem(c), { error } = j ? await sb.from('lk_experiencias').update({ ...v, descricao: v.descricao || j.descricao }).eq('id', j.id) : await sb.from('lk_experiencias').insert(v); if (error) throw new Error(emPortugues(error)); }
      if (vai('rede')) for (let i = 0; i < novos.length; i += 500) { const { error } = await sb.from('lk_contatos').upsert(novos.slice(i, i + 500).map((c) => ({ ...c, user_id: usuario!.id })), { onConflict: 'user_id,chave', ignoreDuplicates: true }); if (error) throw new Error(emPortugues(error)); }
      await d.recarregar(); d.avisar('Perfil importado.'); router.push('/dashboard/diagnostico');
    } catch (e: any) { setErro(e.message); setIndo(false); }
  }
  const linha = (k: string, n: string, corpo: React.ReactNode, selo?: React.ReactNode) => <li key={k} className="py-3.5"><label className="flex cursor-pointer gap-3"><input type="checkbox" checked={vai(k)} onChange={() => troca(k)} className="mt-0.5 h-[18px] w-[18px] shrink-0 accent-[rgb(var(--marca))]" /><span className="min-w-0 flex-1"><span className="flex flex-wrap items-center gap-2 text-sm font-medium">{n}{selo}</span><span className="mt-1 line-clamp-4 whitespace-pre-line break-words text-sm text-apagado">{corpo}</span></span></label></li>;
  return <><Titulo sub="O arquivo é lido no seu navegador e você confere antes de guardar. Nunca pedimos a senha do LinkedIn.">Importar</Titulo>
    {erro && <p role="alert" className="mb-4 rounded-xl bg-ruim/10 px-4 py-3 text-sm text-ruim">{erro}</p>}
    {!r ? <div className="grid items-start gap-4 lg:grid-cols-[1.3fr_1fr]"><div onDragOver={(e) => { e.preventDefault(); setSobre(true); }} onDragLeave={() => setSobre(false)} onDrop={(e) => { e.preventDefault(); setSobre(false); ler(Array.from(e.dataTransfer.files)); }} className={`cartao grid min-h-[320px] place-items-center border-dashed text-center ${sobre ? '!border-marca bg-suave' : ''}`}><div><FileUp className="mx-auto h-9 w-9 text-apagado" strokeWidth={1.4} /><p className="mt-4 font-medium">Solte aqui o PDF do perfil ou o .zip da cópia de dados</p><p className="mt-1 text-sm text-apagado">Também aceita os arquivos .csv soltos.</p><input ref={alvo} type="file" multiple accept=".pdf,.zip,.csv" className="sr-only" aria-label="Arquivos do LinkedIn" onChange={(e) => { ler(Array.from(e.target.files || [])); e.target.value = ''; }} /><button className="bt bt-1 mt-5" disabled={indo} onClick={() => alvo.current?.click()}>{indo && <Loader2 className="h-4 w-4 animate-spin" />}Escolher arquivo</button></div></div>
      <div className="cartao divide-y divide-linha text-sm"><section className="pb-5"><h2 className="text-[17px] font-semibold">PDF, em um minuto</h2><ol className="mt-3 list-decimal space-y-1.5 pl-5 text-apagado"><li>Abra o seu perfil no computador.</li><li>Clique em Mais ou Recursos, embaixo da foto.</li><li>Escolha Salvar como PDF.</li></ol><p className="mt-3 text-apagado">Traz título, Sobre, cargos, formação e as três primeiras competências.</p></section><section className="pt-5"><h2 className="text-[17px] font-semibold">Cópia de dados, mais completa</h2><ol className="mt-3 list-decimal space-y-1.5 pl-5 text-apagado"><li>No LinkedIn, abra Configurações e privacidade.</li><li>Entre em Privacidade dos dados e depois em Obter uma cópia dos seus dados.</li><li>Marque Perfil e Conexões e espere o e-mail.</li></ol><p className="mt-3 text-apagado">Traz também todas as competências e a sua lista de conexões.</p></section></div></div>
      : <><section className="cartao"><h2 className="text-[17px] font-semibold">Confira antes de guardar</h2><ul className="mt-1 divide-y divide-linha">{Object.entries(r.perfil).map(([k, v]) => linha(k, NOMES[k] || k, Array.isArray(v) ? v.join(', ') : String(v), (d.perfil as any)[k]?.length ? <Selo tom="meio">Substitui o atual</Selo> : undefined))}{r.cargos.map((c, i) => linha(`c${i}`, `${c.cargo}, ${c.empresa}`, <>{c.inicio ? `${nomeMes(c.inicio)} a ${c.fim ? nomeMes(c.fim) : 'hoje'}` : 'sem data'}{c.descricao ? `\n${c.descricao}` : ''}</>, jaTem(c) ? <Selo>Atualiza</Selo> : <Selo tom="bom">Novo</Selo>))}{r.conexoes.length > 0 && linha('rede', `${novos.length} ${novos.length === 1 ? 'conexão nova' : 'conexões novas'}`, novos.length ? `${novos.slice(0, 5).map((c) => c.nome).join(', ')}${novos.length > 5 ? ' e outras' : ''}` : 'Todas as conexões do arquivo já estão aqui.')}</ul></section>
        <div className="sticky bottom-4 mt-4 flex flex-wrap gap-2 rounded-[20px] border border-linha bg-cartao p-3"><button className="bt bt-1" disabled={indo} onClick={salvar}>{indo && <Loader2 className="h-4 w-4 animate-spin" />}Guardar o que está marcado</button><button className="bt bt-2" disabled={indo} onClick={() => setR(null)}>Trocar arquivo</button></div></>}</>;
}
