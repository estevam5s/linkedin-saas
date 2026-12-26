'use client';
import { useState } from 'react';
import { Formulario, Titulo } from '@/componentes/pecas';
import { Direitos } from '@/componentes/direitos';
import { useSessao } from '@/componentes/sessao';
import { sb } from '@/lib/sb';

export function Conta({ children }: { children?: React.ReactNode }) {
  const { usuario } = useSessao(); const [ok, setOk] = useState('');
  const [a, setA] = useState(''); const [b, setB] = useState(''); const [erro, setErro] = useState('');
  async function trocar(e: React.FormEvent) {
    e.preventDefault(); setErro(''); setOk('');
    if (a.length < 12) return setErro('Use 12 caracteres ou mais.'); if (a !== b) return setErro('As senhas são diferentes.');
    const { error } = await sb.auth.updateUser({ password: a }); if (error) return setErro(error.code === 'same_password' ? 'Escolha uma senha diferente da atual.' : 'Não foi possível trocar. Saia, entre e tente de novo.');
    setA(''); setB(''); setOk('Senha trocada.');
  }
  return <><Titulo sub={usuario?.email}>Minha conta</Titulo><div className="grid items-start gap-4 lg:grid-cols-2">
    <section className="cartao"><h2 className="mb-4 text-[17px] font-semibold">Seus dados</h2><Formulario campos={[{ nome: 'nome', rotulo: 'Nome', obrigatorio: true }]} inicial={{ nome: usuario?.user_metadata?.nome }} enviar={async (v) => { const { error } = await sb.auth.updateUser({ data: { nome: v.nome } }); if (error) return 'Não foi possível salvar.'; setOk('Nome salvo.'); }} /></section>
    <section className="cartao"><h2 className="mb-4 text-[17px] font-semibold">Trocar senha</h2><form onSubmit={trocar} className="space-y-4">{([['Nova senha', a, setA], ['Repita a senha', b, setB]] as const).map(([n, v, s]) => <label key={n} className="block text-[13px] text-apagado">{n}<input type="password" autoComplete="new-password" value={v} onChange={(e) => s(e.target.value)} className="campo mt-1.5" /></label>)}{erro && <p role="alert" className="rounded-xl bg-ruim/10 px-3.5 py-2.5 text-sm text-ruim">{erro}</p>}<button className="bt bt-1 w-full">Trocar senha</button></form></section>{children}<Direitos email={usuario?.email} />
  </div>{ok && <p role="status" className="cartao mt-4 text-sm">{ok}</p>}</>;
}
