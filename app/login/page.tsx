'use client';
import { ArrowLeft, Eye, EyeOff, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Cenario, Tela } from '@/componentes/blocos';
import { Marca } from '@/componentes/marca';
import { useSessao } from '@/componentes/sessao';
import { FRASE_LOGIN, INICIO } from '@/lib/produto';
import { sb } from '@/lib/sb';

// só volta para telas do próprio painel
const destino = () => { const d = new URLSearchParams(location.search).get('de') || ''; return /^\/dashboard(\/[\w-]+)*$/.test(d) ? d : INICIO; };
export default function Login() {
  const { usuario } = useSessao(); const [email, setEmail] = useState(''); const [senha, setSenha] = useState(''); const [ver, setVer] = useState(false); const [erro, setErro] = useState(''); const [aviso, setAviso] = useState(''); const [indo, setIndo] = useState(false);
  useEffect(() => { if (usuario) location.replace(destino()); }, [usuario]);
  async function entrar(e: React.FormEvent) {
    e.preventDefault(); setErro(''); setAviso('');
    if (!email.trim() || !senha) return setErro('Preencha o e-mail e a senha.');
    setIndo(true); const { error } = await sb.auth.signInWithPassword({ email: email.trim(), password: senha }); setIndo(false);
    if (error) setErro(error.status === 400 ? 'E-mail ou senha incorretos.' : error.status === 429 ? 'Muitas tentativas. Espere alguns minutos.' : 'O servidor não respondeu. Tente de novo.');
  }
  return (
    <main id="conteudo" tabIndex={-1} className="site grid min-h-dvh lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
      <div className="flex flex-col px-5 py-6 sm:px-10">
        <div className="flex items-center justify-between"><Link href="/" aria-label="Início"><Marca claro /></Link><Link href="/" className="inline-flex min-h-[40px] items-center gap-2 text-[15px] font-bold text-tinta"><ArrowLeft className="h-4 w-4" />Voltar ao site</Link></div>
        <div className="mx-auto flex w-full max-w-[380px] flex-1 flex-col justify-center py-12">
          <h1 className="text-[32px] leading-tight">Entrar</h1><p className="mt-2 text-[15px]">Use o e-mail e a senha da sua conta.</p>
          <form onSubmit={entrar} className="mt-8 space-y-5" noValidate>
            <div><label htmlFor="email" className="mb-1.5 block text-[15px] font-bold text-tinta">E-mail</label><input id="email" type="email" autoComplete="username" value={email} onChange={(e) => setEmail(e.target.value)} className="h-12 w-full rounded-[6px] border border-tinta/20 bg-white px-3.5 text-[16px] text-tinta outline-none focus:border-tinta" /></div>
            <div><label htmlFor="senha" className="mb-1.5 block text-[15px] font-bold text-tinta">Senha</label><div className="relative"><input id="senha" type={ver ? 'text' : 'password'} autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} className="h-12 w-full rounded-[6px] border border-tinta/20 bg-white px-3.5 pr-12 text-[16px] text-tinta outline-none focus:border-tinta" /><button type="button" onClick={() => setVer(!ver)} aria-label={ver ? 'Esconder senha' : 'Mostrar senha'} className="absolute right-1 top-1 grid h-10 w-10 place-items-center">{ver ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}</button></div></div>
            {erro && <p role="alert" className="rounded-[6px] bg-red-50 px-3.5 py-2.5 text-[15px] text-red-800">{erro}</p>}{aviso && <p role="status" className="rounded-[6px] bg-papel px-3.5 py-2.5 text-[15px] text-tinta">{aviso}</p>}
            <button disabled={indo} className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-tinta text-[16px] font-bold text-white hover:bg-[#12454D] disabled:opacity-60">{indo && <Loader2 className="h-4 w-4 animate-spin" />}Entrar</button>
          </form>
          <p className="mt-6 text-[15px]">Esqueceu a senha ou ainda não tem conta? As contas são criadas por convite: <Link href="/contato" className="font-bold text-tinta underline underline-offset-4">fale com a gente</Link>.</p>
        </div>
      </div>
      <div className="escuro relative hidden overflow-hidden bg-tinta lg:flex lg:flex-col lg:justify-between"><Cenario className="-right-[12%] -top-[6%] h-[78%]" /><p className="relative max-w-[430px] p-14 text-[42px] font-bold leading-[1.2] tracking-[-0.02em] text-white">{FRASE_LOGIN}</p><Tela nome="inicio" primeiro alt="" className="relative -mb-20 ml-14 w-[125%] max-w-none rounded-[10px]" /></div>
    </main>
  );
}
