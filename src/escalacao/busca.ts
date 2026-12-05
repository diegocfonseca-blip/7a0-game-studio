// 🔎 05/12 (Diego: usuário na convocação do Leilão de Seleções "às vezes não consegue pesquisar"): a busca de jogador da convocação
// comparava letra por letra — "socrates" não achava Sócrates, "kaka" não achava Kaká, e um espaço no fim (o teclado do celular põe
// sozinho) zerava a lista. Além disso só olhava a aba de posição aberta. Régua única pra toda busca de jogador do jogo:
// sem acento, sem caixa, sem espaço sobrando, e cada palavra digitada tem que aparecer em algum dos campos (nome, clube…).
export const normBusca = (s: string | number | null | undefined): string => String(s ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/\s+/g, ' ').trim()
/** `q` como a pessoa digitou; `campos` = nome, clube, ano… Busca vazia casa com tudo. */
export function bateBusca(q: string, ...campos: (string | number | null | undefined)[]): boolean {
  const termos = normBusca(q).split(' ').filter(Boolean)
  if (!termos.length) return true
  const alvo = campos.map(normBusca).join(' ')
  return termos.every(t => alvo.includes(t))
}
