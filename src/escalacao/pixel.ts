// 📈 PIXEL DA META (06/12, pedido do Diego pra medir a campanha). O código base mora no <head> do index.html e só
// liga em leilaolegends.com (localhost, bidlegendsarena.com e as prévias não contam). Aqui só os EVENTOS do jogo,
// sempre SEM dado pessoal (nada de nome, e-mail, telefone ou código de sala). Se o pixel não carregou (bloqueador,
// outro domínio), não faz nada e nunca derruba a tela.
type Fbq = (...args: unknown[]) => void
export type EventoPixel = 'CreateRoom' | 'JoinRoom' | 'StartAuction' | 'FinishAuction' | 'ShareRoom' | 'CompleteRegistration'
export function pixel(ev: EventoPixel): void {
  try {
    const fbq = (window as unknown as { fbq?: Fbq }).fbq
    if (typeof fbq !== 'function') return
    if (ev === 'CompleteRegistration') fbq('track', ev)
    else fbq('trackCustom', ev)
  } catch { /* pixel nunca atrapalha o jogo */ }
}
