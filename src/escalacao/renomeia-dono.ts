// 🏷️ TROCA DO NOME DO CLUBE NA CARREIRA SALVA DO DONO (11/12, Diego: *"ele quer q nessa carreira salva o time se chame o atualizado"*).
// O dono do Sporting Alagoas (batismo de 11/12) jogava a carreira com o clube "Real Torres EC". O jogo não tem renomear clube
// dentro de carreira salva, e a carreira mais nova dele está só no celular — então a troca roda NO APARELHO DELE, ao abrir o save:
//   1. o bot do assento do batismo (Campo de Terra SC, que viraria "Sporting Alagoas") ganha um nome neutro, com tudo dele junto
//      (tabela, elenco, caixa), pra ninguém jogar contra um xará do próprio clube;
//   2. todo "Real Torres EC" do save vira "Sporting Alagoas" — títulos, posições, caixa, histórico e notícias vão junto.
// Só pela conta (e-mail) do dono e só se o clube dele no save ainda tem o nome velho: depois da 1ª abertura não faz mais nada.
// Reverter: tirar a linha de TROCAS (o save que já abriu fica com o nome novo).
type Troca = { email: string; de: string; para: string; bots: string[]; botNovo: string }
const TROCAS: Troca[] = [
  { email: 'marcelinho77augusto77@gmail.com', de: 'Real Torres EC', para: 'Sporting Alagoas', bots: ['Sporting Alagoas', 'Campo de Terra SC'], botNovo: 'Campo Batido FC' },
]
function emailDaSessao(): string | null {
  try {
    for (const k of Object.keys(localStorage)) {
      if (!/^sb-.*-auth-token$/.test(k)) continue
      const v = JSON.parse(localStorage.getItem(k) || 'null')
      return (v?.user?.email ?? v?.currentSession?.user?.email ?? null)?.toLowerCase() ?? null
    }
  } catch { /* sem localStorage */ }
  return null
}
/** puro (a trava chama com o e-mail na mão) */
export function trocaNomeNoSave<T>(saved: T, email: string | null): T {
  const t = TROCAS.find(x => x.email === email)
  if (!t || !saved) return saved
  const mgr = (saved as { managers?: { isHuman?: boolean; teamName?: string }[] }).managers
  if (!Array.isArray(mgr) || !mgr.some(m => m.isHuman && m.teamName === t.de)) return saved
  try {
    let j = JSON.stringify(saved)
    for (const b of t.bots) j = j.split(b).join(t.botNovo)
    j = j.split(t.de).join(t.para)
    return JSON.parse(j) as T
  } catch { return saved }
}
export const renomeiaClubeDoDono = <T,>(saved: T): T => trocaNomeNoSave(saved, emailDaSessao())
