// ⚽🟦 CARTAS SÓ DO FUTSAL (07/12, pedido do Diego: *"igual o G3X que a gente fez com o Kelvin, só vai aparecer no modo de 5"*).
// Arquivo SEPARADO de propósito, igual ao baralho da Kings: `setActiveCatalog` NUNCA olha pra cá — quem junta estas cartas é só o
// `ancoraFutsal` (store.tsx), e só quando a partida é de futsal (5 por time). Fora do 5 contra 5 elas não existem: nem no leilão de
// 11, nem na carreira, nem no pacote do campeão, nem no álbum.
// Cada carta é o jogador no clube e no ano do AUGE dele no futsal (fontes na linha). Os avatares são ilustrações sem rosto e usam a identidade exata da carta.
// Força (07/12, Diego): Falcão, Manoel Tobias e Ricardinho no nível do Pelé (95–99), nessa ordem; Leozinho com o maior over de craque (86–92).
// Baralho: clube brasileiro = Brasil · clube europeu = Europa (a mesma régua das outras cartas).
// ⚠️ O Falcão daqui é o do FUTSAL (Malwee/Jaraguá), não o Falcão do Internacional 1979 — xarás, chave diferente (nome|clube|ano).
//    O Leozinho daqui é a MESMA pessoa da carta do Athletico-PR 2025, no clube do futsal (exceção aberta pelo Diego, como a do K9).
import type { Sector } from './types'

export type CartaFutsal = { name: string; club: string; year: number; fame: 4 | 5; lo: number; hi: number; bio: string; baralho: 'br' | 'eu' }

export const CARTAS_FUTSAL: Partial<Record<Sector, CartaFutsal[]>> = {
  ATA: [
    // https://en.wikipedia.org/wiki/Manoel_Tobias — eleito melhor do mundo 2000–2002; Vasco campeão da Liga Futsal com ele
    { name: 'Manoel Tobias', club: 'Vasco', year: 2000, fame: 5, lo: 94, hi: 99, baralho: 'br', bio: 'Do sertão de Pernambuco pro mundo: três vezes eleito o melhor do planeta, bicampeão mundial e artilheiro das duas Copas com a Seleção. Jura até hoje que é o maior da história.' },
    // https://en.wikipedia.org/wiki/Falc%C3%A3o_(futsal_player) — Malwee/Jaraguá 2003–2010, melhor do mundo em 2004
    { name: 'Falcão', club: 'Malwee/Jaraguá', year: 2004, fame: 5, lo: 95, hi: 99, baralho: 'br', bio: 'O Rei do Futsal. Camisa 12, drible que humilha e gol de todo jeito: no Malwee/Jaraguá virou o melhor do mundo e o nome que todo moleque de quadra quer imitar.' },
    // https://en.wikipedia.org/wiki/Ricardinho_(futsal_player,_born_1985) — Inter Movistar 2013–2020, Champions 2016-17 e 2017-18, melhor do mundo seis vezes
    { name: 'Ricardinho', club: 'Inter Movistar', year: 2017, fame: 5, lo: 93, hi: 99, baralho: 'eu', bio: 'O Mágico português. Seis vezes melhor do mundo, bicampeão europeu pelo Inter Movistar e dono de um repertório de dribles que parece truque de mágica.' },
    // https://www.bemparana.com.br/esportes/atletico-paranaense/athletico-contrata-leozinho-eleito-melhor-sub-23-do-mundo-no-futsal/ — Magnus, melhor sub-23 do mundo 2019 e 2020
    { name: 'Leozinho', club: 'Magnus', year: 2019, fame: 4, lo: 86, hi: 92, baralho: 'br', bio: 'O Príncipe do Futsal: melhor sub-23 do mundo duas vezes e bicampeão do Mundial de Clubes pelo Magnus, antes de trocar a quadra pelo campo.' },
  ],
}

/** as cartas do futsal que cabem no baralho escolhido (Brasil · Europa · os dois · Todos; o Resto do Mundo não tem nenhuma) */
export function cartasFutsalDoBaralho(liga: string | undefined, pos: Sector): Omit<CartaFutsal, 'baralho'>[] {
  const ok = (b: CartaFutsal['baralho']) => liga === 'both' || liga === 'todos' || (b === 'br' ? (liga === 'br' || liga === undefined) : liga === 'eu')
  return (CARTAS_FUTSAL[pos] ?? []).filter(c => ok(c.baralho)).map(({ baralho: _b, ...c }) => c)
}
