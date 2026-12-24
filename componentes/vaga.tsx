'use client';
import { useDados, type Vaga } from '@/componentes/dados';
import { Formulario, Janela } from '@/componentes/pecas';
import { hoje } from '@/lib/formato';
import { SITUACOES } from '@/lib/resumo';
export function EditarVaga({ v, fechar, feito }: { v?: Vaga; fechar: () => void; feito?: (id: string) => void }) {
  const d = useDados();
  return <Janela largo titulo={v ? 'Editar vaga' : 'Nova vaga'} fechar={fechar}><Formulario campos={[{ nome: 'cargo', rotulo: 'Cargo', obrigatorio: true, meio: true }, { nome: 'empresa', rotulo: 'Empresa', obrigatorio: true, meio: true }, { nome: 'link', rotulo: 'Endereço da vaga', ajuda: 'Começa com https://' }, { nome: 'descricao', rotulo: 'Texto da vaga', tipo: 'area', ajuda: 'Cole o anúncio inteiro para comparar com o seu perfil.' }, { nome: 'situacao', rotulo: 'Situação', tipo: 'selecao', opcoes: SITUACOES, obrigatorio: true, meio: true }, { nome: 'enviada_em', rotulo: 'Candidatura em', tipo: 'data', meio: true }, { nome: 'proximo', rotulo: 'Próximo passo', meio: true }, { nome: 'proximo_em', rotulo: 'Quando', tipo: 'data', meio: true }, { nome: 'obs', rotulo: 'Anotações', tipo: 'area' }]} inicial={v || { situacao: 'salva' }}
    enviar={async (x) => { if (x.link && !/^https?:\/\//.test(x.link)) return 'O endereço precisa começar com https://'; if (x.situacao !== 'salva' && !x.enviada_em && !v?.enviada_em) x.enviada_em = hoje(); const r = await d.gravar('lk_vagas', x, v?.id); fechar(); feito?.(r?.id); }} /></Janela>;
}
