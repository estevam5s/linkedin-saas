/** Direitos da LGPD que não cabem num botão: corrigir, saber onde o dado é usado e pedir a exclusão da conta. */
export function Direitos({ email }: { email?: string }) {
  const pedido = `mailto:contato@estevamsouza.com.br?subject=${encodeURIComponent('Excluir minha conta')}&body=${encodeURIComponent(`Quero que minha conta e meus dados sejam apagados. Conta: ${email || ''}`)}`;
  return <section className="cartao lg:col-span-2" aria-labelledby="direitos"><h2 id="direitos" className="text-[17px] font-semibold">Seus direitos</h2>
    <p className="mb-4 mt-1 text-sm text-apagado">Você pode corrigir um dado, perguntar onde ele é usado ou pedir a exclusão da conta. Respondemos em até 15 dias, como explica a <a className="underline" href="/legal/privacidade">Política de Privacidade</a>.</p>
    <a className="bt bt-2" href={pedido}>Pedir a exclusão da conta</a></section>;
}
