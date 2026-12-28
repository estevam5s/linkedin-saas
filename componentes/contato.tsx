'use client';
import { ArrowRight, Loader2 } from 'lucide-react';
import { useState } from 'react';
import { EMAIL } from '@/lib/produto';
import { sb } from '@/lib/sb';

export function Contato() {
  const [v, setV] = useState({ nome: '', email: '', texto: '', site: '' }); const [erro, setErro] = useState(''); const [fim, setFim] = useState(false); const [indo, setIndo] = useState(false);
  const c = 'mt-1 w-full border-0 border-b-2 border-tinta/15 bg-transparent px-0 text-[16px] text-tinta outline-none focus:border-tinta', r = 'block text-[15px] font-bold text-tinta'; const p = (n: keyof typeof v) => ({ value: v[n], onChange: (e: any) => setV({ ...v, [n]: e.target.value }) });
  if (fim) return <div role="status" className="self-start border-b-[24px] border-[#A9C6B4] bg-white p-8 text-[#4A595C] sm:p-14"><h2 className="text-[26px] !text-tinta">Mensagem recebida</h2><p className="mt-3">Obrigado, {v.nome.split(' ')[0]}. A resposta vai para {v.email}.</p></div>;
  return <form noValidate className="space-y-6 border-b-[24px] border-[#A9C6B4] bg-white p-7 text-[#4A595C] sm:p-14" onSubmit={async (e) => { e.preventDefault(); setErro(''); if (v.site) return setFim(true); setIndo(true); const { data, error } = await sb.rpc('lk_contato', { p_nome: v.nome, p_email: v.email, p_texto: v.texto }); setIndo(false); if (error) setErro(`Não foi possível enviar agora. Escreva para ${EMAIL}.`); else if (data !== 'ok') setErro(data); else setFim(true); }}>
    <h2 className="text-[26px] !text-tinta">Peça um convite</h2><label className={r}>Nome<input autoComplete="name" maxLength={120} className={`${c} h-[46px]`} {...p('nome')} /></label><label className={r}>E-mail<input type="email" autoComplete="email" maxLength={200} className={`${c} h-[46px]`} {...p('email')} /></label><label className={r}>Mensagem<textarea rows={5} maxLength={4000} className={`${c} py-3`} {...p('texto')} /></label>
    <label className="absolute -left-[9999px]" aria-hidden>Não preencha<input tabIndex={-1} autoComplete="off" {...p('site')} /></label>{erro && <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-[16px] text-red-800">{erro}</p>}<p className="text-[15px] opacity-80">Usamos seus dados só para responder a esta mensagem. Veja a <a href="/legal/privacidade" className="underline">política de privacidade</a>.</p><button disabled={indo} className="bts bts-1 disabled:opacity-60">Enviar{indo ? <Loader2 className="animate-spin" /> : <ArrowRight />}</button></form>;
}
