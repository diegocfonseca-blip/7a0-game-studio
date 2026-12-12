// 🏀/⚽ TABELA DE TRADUÇÃO POR ESPORTE — o motor é o MESMO; muda só o RÓTULO.
// Cada esporte diz como CHAMAR cada um dos 5 setores/slots que o motor já usa,
// e quantas vagas cada posição vale no leilão INICIAL. As regras de cada slot
// (piso, lance cego, martelo…) são as mesmas — só o nome e a quantidade mudam.
//
// ⚠️ FUTEBOL = EXATAMENTE o de hoje (mesmos nomes do types.ts). Não muda nada.

import type { Sector } from './types'
import { SECTORS } from './types'
import type { Sport } from './sport'

export type PosLabel = {
  plural: { pt: string; en: string } // título da rodada/lista (ex.: "Goleiros" / "Armadores")
  singular: { pt: string; en: string } // 1 jogador (ex.: "Goleiro" / "Armador")
  tag: string // selo curto na carta (ex.: "GOL" / "PG")
}

// rótulo de cada SETOR por esporte, nos dois idiomas.
// 🌐 11/09: o futebol também é bilíngue (pedido do Diego) — antes o `en` daqui
// repetia o português de propósito, porque o jogo de futebol não traduzia.
// ⚠️ A `tag` (GOL/LAT/ZAG/MEI/ATA) NÃO muda de idioma nunca: ela é guardada no
// save e comparada pelo código; traduzir isso quebraria elenco e escalação.
export const POS_LABELS: Record<Sport, Record<Sector, PosLabel>> = {
  futebol: {
    GOL: { plural: { pt: 'Goleiros', en: 'Goalkeepers' }, singular: { pt: 'Goleiro', en: 'Goalkeeper' }, tag: 'GOL' },
    LAT: { plural: { pt: 'Laterais', en: 'Full-backs' }, singular: { pt: 'Lateral', en: 'Full-back' }, tag: 'LAT' },
    ZAG: { plural: { pt: 'Zagueiros', en: 'Centre-backs' }, singular: { pt: 'Zagueiro', en: 'Centre-back' }, tag: 'ZAG' },
    MEI: { plural: { pt: 'Meio-campo', en: 'Midfield' }, singular: { pt: 'Meia', en: 'Midfielder' }, tag: 'MEI' },
    ATA: { plural: { pt: 'Ataque', en: 'Attack' }, singular: { pt: 'Atacante', en: 'Forward' }, tag: 'ATA' },
  },
  // basquete: as 5 posições da NBA nos mesmos 5 slots (PG→GOL … C→ATA)
  basquete: {
    GOL: { plural: { pt: 'Armadores', en: 'Point Guards' }, singular: { pt: 'Armador', en: 'Point Guard' }, tag: 'PG' },
    LAT: { plural: { pt: 'Ala-armadores', en: 'Shooting Guards' }, singular: { pt: 'Ala-armador', en: 'Shooting Guard' }, tag: 'SG' },
    ZAG: { plural: { pt: 'Alas', en: 'Small Forwards' }, singular: { pt: 'Ala', en: 'Small Forward' }, tag: 'SF' },
    MEI: { plural: { pt: 'Ala-pivôs', en: 'Power Forwards' }, singular: { pt: 'Ala-pivô', en: 'Power Forward' }, tag: 'PF' },
    ATA: { plural: { pt: 'Pivôs', en: 'Centers' }, singular: { pt: 'Pivô', en: 'Center' }, tag: 'C' },
  },
}

// 🏀 VAGAS POR POSIÇÃO NO BASQUETE — cada posição usa a regra de um slot que o
// motor JÁ conhece (decidido com o Diego 27/07):
//   - modo RÁPIDO (offline + online): 1 por posição → 5 (o quinteto titular).
//     Cada posição se comporta como o GOLEIRO do futebol (1 vaga). Você leiloa
//     o time que entra em quadra, igual o rápido do futebol leiloa o XI.
//   - modo CARREIRA: 2 por posição → 10 (a rotação). Cada posição se comporta
//     como o LATERAL (2 vagas). Reservas (parada do meio) +1 por posição →
//     3 por posição = elenco 15.
// (No futebol as vagas vêm da FORMAÇÃO 1/2/2/3/3 — nada disso muda lá.)
// 🗳️ MODELO APROVADO (Diego 27/07) — espelho FIEL do futebol:
//   • TODO time começa com o QUINTETO (1/posição = 5) — o "XI do basquete", os 5
//     que entram em quadra. Igual o futebol começa todo mundo com o XI (11).
//   • O leilão de RESERVAS enche SÓ você + rivais: quinteto → rotação (2/pos=10)
//     → elenco cheio (3/pos=15). Os bots ficam no quinteto (5), como a Série D do
//     futebol fica no XI (11). Desbloqueios por temporada, iguais ao futebol:
//     T1 monta titulares · T2 reservas · T3 vender.
export const NBA_SLOTS_PER_POS = { quick: 1, career: 1, rotation: 2, roster: 3 } as const

// total de jogadores por etapa (5 posições × vagas): quinteto → rotação → elenco.
export const NBA_INITIAL_TOTAL = { quick: 5, career: 5, rotation: 10, roster: 15 } as const

// palavra de "gol" por esporte (placar/artilharia) — pro texto da temporada depois.
export const SCORE_WORD: Record<Sport, { goal: { pt: string; en: string }; scorer: { pt: string; en: string } }> = {
  futebol: { goal: { pt: 'gol', en: 'gol' }, scorer: { pt: 'Artilheiros', en: 'Artilheiros' } },
  basquete: { goal: { pt: 'cesta', en: 'basket' }, scorer: { pt: 'Cestinhas', en: 'Scoring leaders' } },
}

// helpers curtos (o esporte é resolvido por quem chama; futebol é o padrão)
export function posLabel(sport: Sport, s: Sector): PosLabel { return POS_LABELS[sport][s] }
/** 🏀 12/12: a sigla da posição na tela (GOL→PG… no basquete; futebol igual). Recebe o setor do motor. */
export function tagDaPosicao(sport: Sport, p: string): string { return sport === 'basquete' && p in POS_LABELS.basquete ? POS_LABELS.basquete[p as Sector].tag : p }
export function sectorTitle(sport: Sport, s: Sector, lang: 'pt' | 'en'): string { return POS_LABELS[sport][s].plural[lang] }

// sanity: garante que todo setor tem rótulo nos dois esportes (pega erro de digitação em build)
SECTORS.forEach(s => { void POS_LABELS.futebol[s]; void POS_LABELS.basquete[s] })

// ⏱️ O RELÓGIO DO JOGO — mesmo motor, rótulo por esporte.
// O card de partida anima um contador de 0 a 93 (o "minuto"). No FUTEBOL isso já
// é o rótulo (45' · 90+2' · FIM). No BASQUETE não existe minuto corrido: são 4
// QUARTOS DE 12 MINUTOS contando PRA BAIXO (Q1 12:00 → Q4 0:00). Esta função
// traduz aquele 0-93 no relógio certo, e mora AQUI pra todas as telas usarem a
// mesma conta — o card grande, a lista dos playoffs e o que vier depois. Se duas
// telas fizessem a conta por conta própria, uma mostraria Q3 enquanto a outra
// mostrava Q2 no mesmo jogo.
export const MATCH_TICKS = 93 // quanto o contador da animação anda num jogo inteiro
export function basketClockLabel(min: number, fim = 'FINAL'): string {
  const prog = Math.min(1, min / MATCH_TICKS)
  if (prog >= 1) return fim
  const q = Math.min(4, Math.floor(prog * 4) + 1)     // quarto 1..4
  const within = (prog * 4) % 1                        // 0..1 dentro do quarto
  const secLeft = Math.max(0, Math.round((1 - within) * 12 * 60)) // 12 min regressivos
  return `Q${q} ${Math.floor(secLeft / 60)}:${(secLeft % 60).toString().padStart(2, '0')}`
}
