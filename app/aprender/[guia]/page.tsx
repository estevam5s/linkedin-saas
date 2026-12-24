import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Site, Topo } from '@/componentes/blocos';
import { GUIAS } from '@/lib/conteudo';
type P = { params: Promise<{ guia: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => GUIAS.map((g) => ({ guia: g.slug }));
export async function generateMetadata({ params }: P): Promise<Metadata> { const { guia } = await params, g = GUIAS.find((x) => x.slug === guia); return g ? { title: g.titulo, description: g.resumo, alternates: { canonical: `/aprender/${g.slug}` } } : {}; }
export default async function Pagina({ params }: P) {
  const { guia } = await params, g = GUIAS.find((x) => x.slug === guia); if (!g) notFound();
  return <Site><Topo titulo={g.titulo}><p>{g.resumo}</p></Topo><article className="mx-auto max-w-[760px] px-5 pb-16 pt-12 text-[18px] sm:pt-16">{g.partes.map((x, i) => <section key={i} className="mb-6">{x.t && <h2 className="mb-3 mt-10 text-[25px]">{x.t}</h2>}{x.p && <p>{x.p}</p>}{x.l && <ul className="list-disc space-y-2 pl-5 marker:text-[#C9603F]">{x.l.map((y) => <li key={y}>{y}</li>)}</ul>}{x.tabela && <table className="my-4 w-full text-left text-tinta"><thead><tr>{x.tabela[0].map((y) => <th key={y} className="border-b-2 border-tinta py-3 pr-4 font-bold">{y}</th>)}</tr></thead><tbody>{x.tabela.slice(1).map((l) => <tr key={l[0]} className="border-b border-tinta/10">{l.map((y) => <td key={y} className="py-3 pr-4">{y}</td>)}</tr>)}</tbody></table>}</section>)}</article>
    <nav aria-label="Outros guias" className="mx-auto max-w-[760px] px-5 pb-24"><h2 className="border-t border-tinta/15 pt-8 text-[22px]">Outros guias</h2><ul className="mt-3">{GUIAS.filter((x) => x.slug !== g.slug).map((x) => <li key={x.slug}><Link className="inline-block py-1.5 text-tinta underline underline-offset-4" href={`/aprender/${x.slug}`}>{x.titulo}</Link></li>)}</ul></nav></Site>;
}
