// ⭐📅 27/10 — ASSINAR O CRAQUE MENSAL pela Vendria, igual ao Pix do Mercado Pago: o servidor (`vendria-checkout`) cria o pedido
// com o e-mail de quem está LOGADO, e é por esse pedido que o plano liga sozinho quando a Vendria avisa que pagou.
// Antes o botão abria um link fixo e o jogo não sabia quem pagou (26/10: 2 compras sem dono).
import { supabase } from '../lib/supabase'
import { foiPagar } from './conta-vez'

export type PlanoMensal = 'craque_salas' | 'craque_completo'
type Tr = (pt: string, en: string) => string

/** Abre o checkout da Vendria pra conta logada. Abre a aba ANTES de esperar o servidor (senão o celular bloqueia o pop-up). */
export async function assinarMensal(plano: PlanoMensal, tr: Tr): Promise<void> {
  const { data: s } = await supabase.auth.getSession()
  if (!s.session) { alert(tr('Entre na sua conta pra assinar: é por ela que o plano chega em você.', 'Sign in to subscribe: that is how the plan reaches you.')); return }
  foiPagar() // 💳 30/10: na volta pro jogo, relê o plano (sem precisar atualizar a página)
  const aba = window.open('', '_blank')
  try { aba?.document.write(`<p style="font:16px sans-serif;padding:24px">${tr('Abrindo o pagamento…', 'Opening the payment…')}</p>`) } catch { /* aba de outro domínio */ }
  const { data, error } = await supabase.functions.invoke('vendria-checkout', { body: { plano, oferta: 'lenda-1590' } })
  const url = (data as { url?: string } | null)?.url
  if (!error && url) {
    if (aba && !aba.closed) aba.location.href = url
    else window.location.href = url
    return
  }
  aba?.close()
  let cod = ''
  try { cod = (await (error as { context?: Response })?.context?.json?.())?.erro ?? '' } catch { /* sem corpo */ }
  if (cod === 'oferta_atualizada') { alert(tr('O Craque Completo agora é Lenda. Atualize a página quando terminar seu jogo para ver a oferta atual.', 'Star Complete is now Legend. Refresh after your game to see the current offer.')); return }
  if (cod === 'ja_tem') { alert(tr('Você já tem uma assinatura com esses benefícios. Seu valor continua o mesmo. 😉', 'You already have a subscription with these benefits. Your price stays the same. 😉')); return }
  if (cod === 'muitos') { alert(tr('Muitas tentativas seguidas. Espera uns minutos e tenta de novo.', 'Too many tries in a row. Wait a few minutes and try again.')); return }
  if (cod === 'sem_login') { alert(tr('Entre na sua conta pra assinar.', 'Sign in to subscribe.')); return }
  if (cod === 'troca_assinatura') { alert(tr('Você já tem uma assinatura ativa. Para mudar ao Lenda, fale com o suporte pela Loja; precisamos encerrar a renovação anterior para não cobrar duas vezes.', 'You already have an active subscription. To switch to Legend, contact support through the Shop so the previous renewal can be ended without duplicate charges.')); return }
  // Sem link fixo de reserva: ele pode cobrar preço antigo ou duplicar contrato.
  alert(tr('Não foi possível abrir o pagamento agora. Tente novamente em alguns minutos.', 'Could not open the payment now. Please try again in a few minutes.'))
}
