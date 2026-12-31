'use client';
import { Conta } from '@/componentes/conta';
import { useDados } from '@/componentes/dados';
import { Formulario } from '@/componentes/pecas';
import { hoje } from '@/lib/formato';
import { emPortugues, sb } from '@/lib/sb';
export default function P() {
  const d = useDados();
  const tudo = () => { const { perfil, exps, versoes, vagas, contatos, conversas, posts, medicoes, modelos, curriculos } = d; const u = URL.createObjectURL(new Blob([JSON.stringify({ feito_em: hoje(), perfil, experiencias: exps, versoes, vagas, contatos, conversas, posts, medicoes, curriculos, modelos }, null, 1)], { type: 'application/json' })), a = document.createElement('a'); a.href = u; a.download = `linkedinpro-${hoje()}.json`; a.click(); setTimeout(() => URL.revokeObjectURL(u), 2000); };
  return <Conta><section className="cartao"><h2 className="text-[17px] font-semibold">Seus dados são seus</h2><p className="mb-4 mt-1 text-sm text-apagado">Um arquivo com tudo que está guardado aqui: perfil, textos, vagas, {d.contatos.length} contatos, posts e números.</p><button className="bt bt-2" onClick={tudo}>Baixar tudo</button></section>
    <section className="cartao"><h2 className="text-[17px] font-semibold">Apagar tudo</h2><p className="mb-4 mt-1 text-sm text-apagado">Apaga os dados do LinkedinPro e não tem volta. Seu acesso continua. Escreva APAGAR para confirmar.</p><Formulario botao="Apagar todos os meus dados" campos={[{ nome: 'c', rotulo: 'Confirmação', obrigatorio: true }]} enviar={async (v) => { if (v.c !== 'APAGAR') return 'Escreva APAGAR, em maiúsculas.'; const { error } = await sb.rpc('lk_apagar_tudo'); if (error) return emPortugues(error); location.assign('/dashboard'); }} /></section></Conta>;
}
