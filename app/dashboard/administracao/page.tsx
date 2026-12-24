'use client';
import { useCallback, useEffect, useState } from 'react';
import { Abas, Apagar, Carregando, Numero, Selo, Tabela, Titulo } from '@/componentes/pecas';
import { useSessao } from '@/componentes/sessao';
import { dia } from '@/lib/formato';
import { sb } from '@/lib/sb';
/** O banco confere o papel em cada chamada; esta tela só mostra. */
export default function Administracao() {
  const { usuario } = useSessao(); const [contas, setContas] = useState<any[] | null>(null); const [msgs, setMsgs] = useState<any[]>([]); const [erro, setErro] = useState(''); const [aba, setAba] = useState<'contas' | 'mensagens'>('contas');
  const ler = useCallback(async () => { const [c, m] = await Promise.all([sb.rpc('lk_admin_contas'), sb.rpc('lk_admin_mensagens')]); if (c.error || m.error) setErro('Esta área é só para administradores.'); else { setContas(c.data); setMsgs(m.data); } }, []);
  useEffect(() => { ler(); }, [ler]);
  if (erro) return <div className="cartao py-12 text-center text-sm">{erro}</div>; if (!contas) return <Carregando />;
  const mens = async (v: any) => { const { data, error } = await sb.rpc('lk_admin_mensagens', v); if (!error) setMsgs(data); }; const novas = msgs.filter((m) => !m.lida).length, trinta = new Date(Date.now() - 30 * 864e5).toISOString();
  return <><Titulo sub="Quem usa o LinkedinPro e quem escreveu pelo site. O conteúdo de cada conta não aparece aqui.">Administração</Titulo>
    <div className="mb-4 grid gap-4 grid-cols-2 lg:grid-cols-4"><Numero nome="Contas" valor={contas.length} /><Numero nome="Entraram nos últimos 30 dias" valor={contas.filter((c) => c.ultimo > trinta).length} /><Numero nome="Pedidos à IA em 30 dias" valor={contas.reduce((s, c) => s + Number(c.ia), 0)} /><Numero nome="Mensagens novas" valor={novas} /></div>
    <div className="mb-4"><Abas atual={aba} mudar={setAba} itens={[['contas', 'Contas'], ['mensagens', novas ? `Mensagens (${novas})` : 'Mensagens']]} /></div>
    {aba === 'contas' ? <Tabela linhas={contas} vazio="Nenhuma conta." colunas={[{ nome: 'Pessoa', ver: (c) => <>{c.nome}<span className="block text-xs font-normal text-apagado">{c.email}</span></> }, { nome: 'Papel', ver: (c) => (c.admin ? <Selo tom="bom">Administrador</Selo> : <Selo>Usuário</Selo>) }, { nome: 'Desde', ver: (c) => <span className="numero">{dia(c.criada)}</span> }, { nome: 'Último acesso', ver: (c) => <span className="numero">{dia(c.ultimo) || 'nunca'}</span> }, { nome: 'Registros', num: true, ver: (c) => c.registros }, { nome: 'IA em 30 dias', num: true, ver: (c) => c.ia }]} acoes={(c) => c.id !== usuario?.id && <Apagar nome={c.admin ? 'Tirar admin' : 'Tornar admin'} fazer={async () => { await sb.rpc('lk_admin_papel', { p_user: c.id, p_admin: !c.admin }); ler(); }} />} />
      : <Tabela linhas={msgs} vazio="Ninguém escreveu ainda." colunas={[{ nome: 'De', ver: (m) => <>{m.nome}<a className="block text-xs font-normal text-apagado hover:underline" href={`mailto:${m.email}`}>{m.email}</a></> }, { nome: 'Mensagem', ver: (m) => <span className={`whitespace-pre-wrap ${m.lida ? 'text-apagado' : ''}`}>{m.texto}</span> }, { nome: 'Quando', ver: (m) => <span className="numero">{dia(m.criado_em)}</span> }]} acoes={(m) => <><button className="bt bt-3" onClick={() => mens({ p_lida: m.id })}>{m.lida ? 'Marcar nova' : 'Marcar lida'}</button><Apagar fazer={() => mens({ p_apagar: m.id })} /></>} />}</>;
}
