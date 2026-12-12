import {agendaCopaCarreira,convitesSelecoes} from './copa-mundo-calendario'
import { bateBusca } from './busca'
import { AbasCopaAntiga } from './copa-abas-antiga'
import { RelogioConvocacao, SEG_CONVOCA_SALA } from './relogio-convocacao'
import './copa-lado.css'
import {applyCupPlans,cupPlanModifiers} from './copa-planos'
import {FootballWorldCupView} from './football-cup-world'
import type {CupPenaltyPresentation} from './football-cup-featured'
import { FimCopaCtx } from './football-cup-view'
import { CopaAssistirJogo, useCopaJogoAssistido } from './copa-assistir-jogo'
import {useOwnerLayout,useOwnerFootballPilot,OwnerPlayback,OwnerChampionBanner,OwnerModalBrand,OwnerMatchScope,CampeaoCinemaDe} from './owner-online-visual'
import { rotuloFormacao } from './types'
import { ListaRolavel } from './lista-rolavel' // 📜 23/11: barra + dica de rolagem na convocação
import {MASCOTES,mascoteKeyDoTime} from './mascotes'
// ─── 🌍 COPA DO MUNDO LEGENDS (v1 · carreira SOLO) ───────────────────────────
// Na carreira: convites pelo ranking, sem temporada mínima, edições a cada 4 temporadas.
// Vaga e ordem de escolha = TOP 32 do RANKING DE CLUBES (o mural do Rank).
// Dentro da seleção NÃO tem leilão: é CONVOCAÇÃO pura — TODAS as cartas do país
// aparecem (sem categoria na tela!) e o técnico escolhe SÓ 11.
// Formato (02/10, Copa de 32): 8 grupos de 4 em turno único (desempate pontos >
// vitórias > saldo > gols) → passam os 2 primeiros = 16. Copa de 24 (online velho/
// carreira que começou antes) segue 6 grupos + 4 melhores 3ºs (`formatoCopa`) →
// sorteio → oitavas, quartas, semi e final em
// JOGO ÚNICO (Diego: *"Copa do Mundo é único"*). Prêmio: ⭐ eterna + mural.
// ⚠️ SEGURANÇA: tudo roda LOCAL neste arquivo. Nada entra no reducer/estado do
// jogo — persistência própria em localStorage (llcopa:<seed>). Reverter = tirar
// o <CopaMundoGate> do fim de temporada.
import { useTelaPC, useDuplaAoVivo } from './sport'
import './convocacao-pc.css' // 🖥️ 04/11: convocação no PC em 3 colunas
import { FORMACOES_JOGO, FORMACOES_FUTSAL, FORMATIONS, ehFutsal } from './types'
import { futsalModo, poolComFutsal, tamTime, vagasComFutsal } from './futsal-modo'
import { TunelFinal, FestaCampeao, Trofeu, TemaCompCtx, FraseCopa } from './competicoes-visual' // 🎬 túnel da final e festa do campeão (23/10)
import { useCampo2DLigado } from './campo2d-modo'
import { dur2DDaVel, vel2dBanco, VEL2D_SALA_OPTS } from './vel2d-regra'
import { useVel2DAqui } from './ritmo2d'
import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { useOnlinePreview } from './online-preview'
import { ONLINE_VISUAL_RELEASED } from './online-release'
import { CAREER_VISUAL_RELEASED } from './career-feature-release'
import { CompetitionStage, CompetitionMatch, AberturaCopa, ResumoFase, ArtilheiroCopaCard, type AberturaFase, type ArtilheiroLinha } from './online-match-visual'
import { NationalCrest } from './national-crest'
import { createPortal } from 'react-dom'
import { JogadorNoCampo, VagaNoCampo } from './jogadorcampo' // 🧍 a peça do campinho da carreira
import { useLegendPresentation } from './presentation-release'
import { CATALOG, CATALOG_EU, CATALOG_WORLD } from './data'
import { paisDe, rankingSelecoes, type Baralho } from './paises'
import { CARTAS_SELECOES_EXTRA } from './cartas-selecoes-extra'
// placar AO VIVO oficial (relógio 0→90', GOOOL, bump) + pênaltis com suspense —
// os MESMOS componentes da liga/copa da carreira. Import circular com
// pyramidseason é seguro: são function declarations usadas só no render.
import { Penaltis2D } from './campo2d-penaltis-react' // 🥅 disputa de pênaltis no campinho 2D (07/11)
import { disputaRolandoNaTela } from './penaltis-na-tela'
import type { ConfigPenaltisCampo } from './campo2d-penaltis'
import { LiveScoreCard, PensShootout, pensRevealDelay, AUTO_EXTRA_MS as COPA_AUTO_EXTRA_MS, type ScoreGoal, copaSideColor, _inkFor, copaCenterChip, type CopaFill, useApitoDeLargada } from './pyramidseason'
import { startCrowd, stopCrowd } from './sound' // 🏟️ a Copa do Mundo era MUDA (19/09)
import { disputaPenaltis } from './penaltis'
import type { VersaoM2 } from './motor2/versao'
import { entradaM2, resultadoM2, sementeM2, type EntradaM2 } from './motor2/carreira'
import { clockMinute, aberturaSegundos, resumoAberto, type CopaClockController } from './copa-clock-preview'
import { copaStats } from './copa-stats'
import { fatoresTatica, temTatica, dadoDaTatica, type QualTatica } from './copa-taticas' // ⚔️ tática no online (23/10)
import { RODADAS_GRUPO, PASSO_COPA, passoRodaBola, respiroAntes, passoComResumo } from './copa-passos'
// controles de ritmo OFICIAIS (mesmos da liga/copa): auto por padrão, Manual
// (🐢/⚡ + pular + próxima fase) pra quem tem o tier — cadeado do APOIE pro resto.
import { SoNoManual, SimControls, SpeedControls, useSimMode, QuickManualLock, CardCollectPrompt, GiroDaRodada, TrocaCampo2DSala } from './screens'
import { useHasManual, stripEmoji } from './apoio'
import { resilientWrite } from './pending'
import { supabase } from '../lib/supabase'
import { tr, getLang, ordinal } from './lang' // 🌐 BR/EN
import { PlacaGol } from './patrocinio-visual' // 🏟️ placas atrás dos gols (17/10)

const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D', RED = '#C2452F'
const OSWALD = { fontFamily: "'Oswald','Arial Narrow',system-ui,sans-serif" } as const
const box = (bg: string) => ({ border: `3px solid ${INK}`, borderRadius: 14, boxShadow: `4px 4px 0 0 ${INK}`, background: bg }) as const

export const bandeiraDe = (pais: string) => FLAG[pais] ?? '🌍' // 📰 o jornal da carreira usa (26/09)
function mulberry(seed: number) { return () => { seed |= 0; seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296 } }

const FLAG: Record<string, string> = {
  // 🏳️ 27/11: bandeiras que faltavam (apareciam como 🌍 no mural de convites)
  'Angola': '🇦🇴', 'Armênia': '🇦🇲', 'Arábia Saudita': '🇸🇦', 'Bulgária': '🇧🇬', 'Bósnia': '🇧🇦', 'Cabo Verde': '🇨🇻', 'China': '🇨🇳', 'Congo': '🇨🇬', 'Egito': '🇪🇬', 'Eslováquia': '🇸🇰', 'Eslovênia': '🇸🇮', 'Estados Unidos': '🇺🇸', 'Finlândia': '🇫🇮', 'Gabão': '🇬🇦', 'Geórgia': '🇬🇪', 'Grécia': '🇬🇷', 'Guiné': '🇬🇳', 'Haiti': '🇭🇹', 'Honduras': '🇭🇳', 'Hungria': '🇭🇺', 'Irlanda do Norte': '🇬🇧', 'Libéria': '🇱🇷', 'Mali': '🇲🇱', 'Marrocos': '🇲🇦', 'Montenegro': '🇲🇪', 'Nigéria': '🇳🇬', 'Noruega': '🇳🇴', 'País de Gales': '🏴󠁧󠁢󠁷󠁬󠁳󠁿', 'Polônia': '🇵🇱', 'RD Congo': '🇨🇩', 'Rep. Tcheca': '🇨🇿', 'Romênia': '🇷🇴', 'Rússia': '🇷🇺', 'Suíça': '🇨🇭', 'Togo': '🇹🇬', 'Trinidad e Tobago': '🇹🇹', 'Ucrânia': '🇺🇦', 'Zimbábue': '🇿🇼', 'África do Sul': '🇿🇦', 'Áustria': '🇦🇹',
  'Brasil': '🇧🇷', 'Argentina': '🇦🇷', 'França': '🇫🇷', 'Espanha': '🇪🇸',
  'Inglaterra': '🏴󠁧󠁢󠁥󠁮󠁧󠁿', 'Itália': '🇮🇹', 'Alemanha': '🇩🇪', 'Holanda': '🇳🇱',
  'Portugal': '🇵🇹', 'México': '🇲🇽', 'Colômbia': '🇨🇴', 'Uruguai': '🇺🇾',
  'Chile': '🇨🇱', 'Bélgica': '🇧🇪', 'EUA': '🇺🇸', 'Coreia do Sul': '🇰🇷', 'Paraguai': '🇵🇾',
  // 🚩 estas FALTAVAM (17/08): Japão, Camarões e Senegal entraram na Copa em
  // 02/08 e ficaram sem bandeira esse tempo todo — em 4 lugares o texto é
  // montado com crase, então saía a palavra "undefined" na tela (ex.: no placar
  // da rodada do grupo). As 4 últimas entraram na Copa de 24 (17/08).
  'Japão': '🇯🇵', 'Camarões': '🇨🇲', 'Senegal': '🇸🇳',
  'Croácia': '🇭🇷', 'Dinamarca': '🇩🇰', 'Peru': '🇵🇪', 'Equador': '🇪🇨',
  // 12/09: países que chegaram junto com a leva L29 de cartas. Nenhum dos dois
  // tem carta suficiente pra virar seleção na Copa (o `rankingSelecoes` corta
  // muito antes), mas bandeira cadastrada custa zero e evita a branca genérica.
  'Austrália': '🇦🇺', 'Irã': '🇮🇷',
  // 02/10: as 8 que fecharam a Copa de 32 (Lote 41)
  'Escócia': '🏴󠁧󠁢󠁳󠁣󠁴󠁿', 'Sérvia': '🇷🇸', 'Turquia': '🇹🇷', 'Irlanda': '🇮🇪',
  'Suécia': '🇸🇪', 'Argélia': '🇩🇿', 'Gana': '🇬🇭', 'Costa do Marfim': '🇨🇮',
  // 🌎 19/11: as 6 que fecham a Copa América
  'Bolívia': '🇧🇴', 'Venezuela': '🇻🇪', 'Canadá': '🇨🇦', 'Jamaica': '🇯🇲', 'Panamá': '🇵🇦', 'Costa Rica': '🇨🇷',
}
// 🏳️ bandeira SEMPRE com rede: seleção sem bandeira cadastrada mostra a branca,
// nunca "undefined". Todo lugar que desenha bandeira passa por aqui.
export const flagOf = (pais: string): string => FLAG[pais] ?? '🏳️'
// 🎨 COR REAL de cada seleção (pedido do Diego 11/08: "tipo França azul
// vermelho e branco, Japão vermelho e branco" — a cor mais icônica do manto
// de cada país, não mais um hash genérico). Usada nos jogos e nas tabelas.
const PAIS_COLORS: Record<string, string> = {
  'Brasil': '#FFDF00', 'Argentina': '#75AADB', 'França': '#002395', 'Espanha': '#C60B1E',
  'Inglaterra': '#C8102E', 'Itália': '#0066CC', 'Alemanha': '#0a0a0a', 'Holanda': '#F36C21',
  'Portugal': '#C8102E', 'México': '#006341', 'Colômbia': '#FCD116', 'Uruguai': '#6CACE4',
  'Chile': '#D52B1E', 'Bélgica': '#ED2939', 'EUA': '#002868', 'Coreia do Sul': '#C60C30', 'Paraguai': '#D52B1E',
  // 🎨 mesmas 7 que faltavam na bandeira — sem isso caíam num tom sorteado por
  // hash (copaSideColor), em vez da cor de verdade do manto.
  'Japão': '#BC002D', 'Camarões': '#007A5E', 'Senegal': '#00853F',
  'Croácia': '#E8112D', 'Dinamarca': '#C60C30', 'Peru': '#D91023', 'Equador': '#FFDD00',
  'Escócia': '#0B2A5B', 'Sérvia': '#C6363C', 'Turquia': '#E30A17', 'Irlanda': '#169B62',
  'Suécia': '#FECC02', 'Argélia': '#006233', 'Gana': '#FFFFFF', 'Costa do Marfim': '#F77F00',
  'Bolívia': '#007934', 'Venezuela': '#7B1E2B', 'Canadá': '#D80621', 'Jamaica': '#FED100', 'Panamá': '#DA121A', 'Costa Rica': '#C8102E', // 🌎 19/11
}
const paisColor = (pais: string): string => PAIS_COLORS[pais] ?? copaSideColor(pais)

export type Sec = 'GOL' | 'LAT' | 'ZAG' | 'MEI' | 'ATA'
const SECS: Sec[] = ['GOL', 'LAT', 'ZAG', 'MEI', 'ATA']
export type PoolCard = { name: string; club: string; year: number; fame: number; lo: number; hi: number; sec: Sec }
// ⚽ 04/11 (Diego): na convocação das seleções abrem as 7 formações da carreira — acende só a que o país fecha
export type Formation = '4-3-3' | '4-4-2' | '4-5-1' | '3-4-3' | '3-4-3z' | '3-5-2z' | '5-3-2' | '4-2-4' | '5-4-1'
const NEED = vagasComFutsal(Object.fromEntries(FORMACOES_JOGO.map(f => [f, FORMATIONS[f]])) as Record<Formation, Record<Sec, number>>) // ⚽🟦 no futsal as vagas são 1·2·2 em toda formação
const SEC_LABEL_PT: Record<Sec, string> = { GOL: 'Goleiros', LAT: 'Laterais', ZAG: 'Zagueiros', MEI: 'Meias', ATA: 'Atacantes' }
const SEC_LABEL_EN: Record<Sec, string> = { GOL: 'Goalkeepers', LAT: 'Full-backs', ZAG: 'Centre-backs', MEI: 'Midfielders', ATA: 'Forwards' }
const SEC_FUTSAL: Partial<Record<Sec, [string, string, string, string]>> = { ZAG: ['Defesa', 'Defence', 'jogador da Defesa', 'Defence player'], ATA: ['Ataque', 'Attack', 'jogador do Ataque', 'Attack player'] }
/** ⚽🟦 o selo curto da posição: no futsal a Defesa (vaga 'ZAG') aparece como DEF */
const tagFutsal = (s: Sec): string => (futsalModo() && s === 'ZAG' ? 'DEF' : s)
const SEC_LABEL: Record<Sec, string> = new Proxy(SEC_LABEL_PT, { get: (_t, k: string) => { const fz = futsalModo() ? SEC_FUTSAL[k as Sec] : undefined; return fz ? fz[getLang() === 'en' ? 1 : 0] : (getLang() === 'en' ? SEC_LABEL_EN : SEC_LABEL_PT)[k as Sec] } })
// singular pros avisos ("já convocou 1 goleiro" — 'Laterais' não vira 'lateral' sozinho)
const SEC_UM_PT: Record<Sec, string> = { GOL: 'goleiro', LAT: 'lateral', ZAG: 'zagueiro', MEI: 'meia', ATA: 'atacante' }
const SEC_UM_EN: Record<Sec, string> = { GOL: 'goalkeeper', LAT: 'full-back', ZAG: 'centre-back', MEI: 'midfielder', ATA: 'forward' }
const SEC_UM: Record<Sec, string> = new Proxy(SEC_UM_PT, { get: (_t, k: string) => { const fz = futsalModo() ? SEC_FUTSAL[k as Sec] : undefined; return fz ? fz[getLang() === 'en' ? 3 : 2] : (getLang() === 'en' ? SEC_UM_EN : SEC_UM_PT)[k as Sec] } })

// pool COMPLETO da seleção: TODAS as cartas do país nos 3 baralhos (regra do
// Diego: todo mundo aparece, do craque ao perna-de-pau — e sem selo na tela).
/** ⚽🟦 no futsal os laterais entram na Defesa e os meias no Ataque (`futsal-modo.ts`) */
export function countryPool(pais: string): Record<Sec, PoolCard[]> { return poolComFutsal(countryPool11(pais)) }
const pools11 = new Map<string, Record<Sec, PoolCard[]>>()
function countryPool11(pais: string): Record<Sec, PoolCard[]> {
  const pronto = pools11.get(pais); if (pronto) return pronto
  const out: Record<Sec, PoolCard[]> = { GOL: [], LAT: [], ZAG: [], MEI: [], ATA: [] }
  const decks: [Record<string, { name: string; club: string; year: number; fame: number; lo: number; hi: number }[]>, Baralho][] = [
    [CATALOG as never, 'BR'], [CATALOG_EU as never, 'EU'], [CATALOG_WORLD as never, 'WORLD'],
  ]
  for (const [cat, b] of decks) for (const sec of SECS) for (const c of (cat[sec] ?? [])) {
    if (paisDe(c.name, b, c.club, c.year) === pais) out[sec].push({ name: c.name, club: c.club, year: c.year, fame: c.fame, lo: c.lo, hi: c.hi, sec })
  }
  // 🌎 19/11: as cartas SÓ DE SELEÇÃO (Copa América) entram aqui e em nenhum baralho de leilão
  for (const c of CARTAS_SELECOES_EXTRA) if (c.pais === pais) out[c.pos].push({ name: c.name, club: c.club, year: c.year, fame: c.fame, lo: c.lo, hi: c.hi, sec: c.pos })
  for (const sec of SECS) out[sec].sort((a, b) => a.name.localeCompare(b.name, 'pt'))
  pools11.set(pais, out)
  return out
}
const cardKey = (c: PoolCard) => `${c.name}|${c.club}|${c.year}`
// ⚽ AS DUAS VERSÕES DO MESMO JOGADOR PODEM JOGAR JUNTAS (Diego 21/08).
// Palavras dele: *"na seleção do Brasil tem que ter os dois Cafu, os dois
// Neymar — são times diferentes que ele jogou, por isso mostra o clube"*.
// Então o que conta é a CARTA (nome|clube|ano), nunca o nome sozinho: o Cafu
// do São Paulo e o Cafu do Milan são duas cartas, e as duas entram em campo.
export const formationFits = (pool: Record<Sec, PoolCard[]>, f: Formation) =>
  SECS.every(s => new Set(pool[s].map(cardKey)).size >= NEED[f][s])

// XI dos bots: os MELHORES 11 (nível interno; a UI nunca mostra, mas o motor usa)
export function bestXI(pool: Record<Sec, PoolCard[]>, f: Formation): PoolCard[] {
  const used = new Set<string>(); const xi: PoolCard[] = []
  for (const sec of SECS) {
    const sorted = [...pool[sec]].sort((a, b) => b.fame - a.fame || b.hi - a.hi || b.lo - a.lo)
    let n = 0
    for (const c of sorted) { if (n >= NEED[f][sec]) break; const k = cardKey(c); if (used.has(k)) continue; used.add(k); xi.push(c); n++ }
  }
  return xi
}
// 🥴 O CASTIGO DE QUEM NÃO CONVOCA (Diego 01/09): *"quem não escolher, a máquina
// escolhe automaticamente os PIORES 11 da posição"*. É castigo mesmo, não
// sorteio — é o que faz o cronômetro valer alguma coisa. Mesma conta do bestXI,
// só que ao contrário, e respeitando as vagas da formação (nada de time torto).
export function piorXI(pool: Record<Sec, PoolCard[]>, f: Formation): PoolCard[] {
  const used = new Set<string>(); const xi: PoolCard[] = []
  for (const sec of SECS) {
    const sorted = [...pool[sec]].sort((a, b) => a.fame - b.fame || a.hi - b.hi || a.lo - b.lo)
    let n = 0
    for (const c of sorted) { if (n >= NEED[f][sec]) break; const k = cardKey(c); if (used.has(k)) continue; used.add(k); xi.push(c); n++ }
  }
  return xi
}
// 🧩 COMPLETA O QUE FALTOU, POSIÇÃO POR POSIÇÃO (Diego 01/09): *"a máquina irá
// escolher os piores pra pessoa em cada posição que não for escolhido"*. Quem
// marcou 7 fica com os 7 dele e leva 4 pernas-de-pau; quem não marcou nada leva
// 11. O castigo é por VAGA — nunca joga fora o que a pessoa já tinha feito.
export function completaXI(pais: string, form: Formation, escolhidas: string[]): PoolCard[] {
  const pool = countryPool(pais)
  const todas: PoolCard[] = Object.values(pool).flat()
  const porChave = new Map(todas.map(c => [cardKey(c), c]))
  const meus = escolhidas.map(k => porChave.get(k)).filter((c): c is PoolCard => !!c)
  const usadas = new Set(meus.map(cardKey))
  const xi: PoolCard[] = []
  for (const sec of SECS) {
    const jaTenho = meus.filter(c => c.sec === sec).slice(0, NEED[form][sec])
    xi.push(...jaTenho)
    const faltam = NEED[form][sec] - jaTenho.length
    if (faltam <= 0) continue
    // 🥴 as vagas vazias vão pros PIORES daquela posição
    const piores = [...pool[sec]].sort((a, b) => a.fame - b.fame || a.hi - b.hi || a.lo - b.lo)
    let n = 0
    for (const c of piores) {
      if (n >= faltam) break
      const k = cardKey(c); if (usadas.has(k)) continue
      usadas.add(k); xi.push(c); n++
    }
  }
  return xi
}
export const xiStrength = (xi: PoolCard[]) => xi.reduce((s, c) => s + (c.lo + c.hi) / 2, 0) / Math.max(1, xi.length)

// ── persistência própria (fora do estado do jogo!) ──
// 🔒 `emAndamento` (anti-hack 14/08): a escolha de seleção/convocação fica
// CARIMBADA no momento em que o torneio começa — antes, só gravávamos no FIM
// (final vista), então dava pra assistir os jogos, não gostar, dar F5 e escolher
// OUTRA seleção (relato de usuário: "quando não dá certo eu atualizo e troco").
// Com o carimbo, o F5 volta pro MESMO torneio (mesma seleção, mesmo time, mesmo
// resultado — a simulação é semeada). Limpa quando a final é gravada.
export type CopaSave = { /** Agenda compartilhada das carreiras desde 26/11. */ calendario?: 2; anchor: number; /** 🇧🇷 de quantas em quantas temporadas a Copa volta (4 nas duas carreiras; 10 somente em agenda legada explícita). Sem o campo = 10 */ ciclo?: number; mural: { season: number; selecao: string; campeao: string; voce: boolean }[]; played: number[]; emAndamento?: { season: number; pais: string; xiKeys: string[]; form: Formation; /** 🏺 esta Copa nasceu com cabeça de chave? Copa velha (sem o campo) termina com o sorteio velho — trocar o chaveamento no meio seria o estrago de 04/08 */ potes?: boolean; /** 🌍 quantas seleções esta Copa tem (32 desde 02/10). Copa velha (sem o campo) termina com 24 — crescer no meio mudaria o chaveamento */ n?: number; /** 💪 nasceu com o peso de força novo (14/10)? Copa velha termina com o peso velho */ forte?: boolean; /** ⚽🧠 nasceu com o motor novo decidindo o jogo da sua seleção (carreira, 21/10)? */ m2?: boolean; /** Regra fixada quando o torneio nasceu. */ versaoM2?: VersaoM2; /** 🧊 as 32 seleções CONGELADAS (21/10): carta inteira, pra o torneio ser o mesmo ao reabrir */ ents?: EntCongelada[]; /** ⏯️ a última fase já VISTA (21/10): reabrir continua daqui */ passo?: number } | null }
// 🧊⏯️ COPA QUE NÃO RECOMEÇA (21/10, caso do Gimenes Junior Barranquila: *"eu tinha acabado de eliminar a Inglaterra nas quartas,
// ao invés de ir pra semi a competição reiniciou em um grupo diferente"*). A Copa guardava só a SUA seleção e simulava o resto de
// novo a cada abertura: fechou/recarregou no meio, voltava pro 1º passo — e se o catálogo mudou no meio (carta nova, nível novo),
// o sorteio saía outro. Agora o carimbo leva as 32 seleções com as cartas inteiras (nome·clube·ano·fama·faixa·setor) e a última
// fase vista; reabrir dá o MESMO torneio, do MESMO ponto.
export type EntCongelada = { club: string; you: boolean; pais: string; form?: string; xi: [string, string, number, number, number, number, Sec][] }
export const congela = (e: Entrant): EntCongelada => ({ club: e.club, you: e.you, pais: e.pais, ...(e.form ? { form: e.form } : {}), xi: e.xi.map(c => [c.name, c.club, c.year, c.fame, c.lo, c.hi, c.sec]) })
export function descongela(e: EntCongelada): Entrant {
  const xi: PoolCard[] = e.xi.map(([name, club, year, fame, lo, hi, sec]) => ({ name, club, year, fame, lo, hi, sec }))
  return { club: e.club, you: e.you, pais: e.pais, xi, str: xiStrength(xi), ...(e.form ? { form: e.form } : {}) }
}
const skey = (seed: number) => `llcopa:${seed}`
export function loadCopaSave(seed: number): CopaSave | null {
  try { const r = localStorage.getItem(skey(seed)); return r ? JSON.parse(r) as CopaSave : null } catch { return null }
}
function saveCopaSave(seed: number, s: CopaSave) { try { localStorage.setItem(skey(seed), JSON.stringify(s)) } catch { /* segue */ } }
// 🌍 mural "completo" pra exibição/ranking (Diego 14/08): junta o mural LOCAL
// (fonte de verdade do jogo) com o espelho que anda no save da nuvem
// (`state.copaMundoMural`) — dedup por temporada. Assim, títulos de Copa do
// Mundo continuam contando mesmo se a pessoa trocar de aparelho ou limpar o
// navegador (antes, só existiam no aparelho de origem).
export function mergedMundialMural(seed: number, cloudMural?: { season: number; selecao: string; campeao: string; voce: boolean }[]) {
  const local = loadCopaSave(seed)?.mural ?? []
  // 🏆 REGRA (15/08): TÍTULO SEU GANHA DO RESTO. Antes, quando a mesma edição
  // existia no aparelho e na nuvem, o aparelho vencia sempre — e quem tinha a
  // vitória gravada só na nuvem (trocou de celular, limpou o navegador, ou o
  // aparelho ficou com o resultado de uma re-jogada) aparecia com ZERO Copa do
  // Mundo. Agora, se QUALQUER um dos dois lados diz que VOCÊ foi campeão
  // naquela temporada, é isso que vale. Só dá pra gravar `voce:true` ganhando
  // de verdade (a re-jogada nunca grava nada), então isso não abre brecha.
  const porTemporada = new Map<number, { season: number; selecao: string; campeao: string; voce: boolean }>()
  for (const m of [...local, ...(cloudMural ?? [])]) {
    const atual = porTemporada.get(m.season)
    if (!atual || (m.voce && !atual.voce)) porTemporada.set(m.season, m)
  }
  return [...porTemporada.values()].sort((a, b) => a.season - b.season)
}
// Padrões legados para chamadas explícitas antigas. As duas carreiras passam 1/4.
const COPA_ANCHOR = 100
const COPA_CICLO = 10
function ensureSave(seed: number, anchor = COPA_ANCHOR, ciclo = COPA_CICLO, espelho?:CopaSave['mural']): CopaSave {
  const next=agendaCopaCarreira(loadCopaSave(seed),anchor,ciclo,espelho)
  saveCopaSave(seed,next)
  return next
}
export const isCopaSeason = (s: CopaSave, seasonNo: number) => seasonNo >= s.anchor && (seasonNo - s.anchor) % (s.ciclo ?? COPA_CICLO) === 0
// 🌍 é ano de Copa do Mundo nesta carreira? E ela já foi jogada? (26/09: nos anos
// de Copa, o roteiro do fim de temporada abre NELA, antes do jornal — ordem do
// Diego, pra Bola de Ouro já sair com os gols da Copa.) Lê a MESMA agenda do portão.
/** 🇧🇷 `anchor`: a 1ª temporada de Copa da carreira (1 nas duas carreiras; argumentos legados explícitos preservados) */
export function copaMundoDaTemporada(seed: number, seasonNo: number, anchor = COPA_ANCHOR, ciclo = COPA_CICLO, espelho?:CopaSave['mural']): { ano: boolean; jogada: boolean; proxima:number; emAndamento:boolean } {
  const s = ensureSave(seed, anchor, ciclo,espelho)
  const jogada=s.played.includes(seasonNo),emAndamento=s.emAndamento?.season===seasonNo&&!jogada
  return { ano: isCopaSeason(s, seasonNo)||emAndamento, jogada, emAndamento,proxima:nextCopaSeason(s,isCopaSeason(s,seasonNo)?seasonNo+1:seasonNo) }
}
export const nextCopaSeason = (s: CopaSave, seasonNo: number) => seasonNo <= s.anchor ? s.anchor : s.anchor + Math.ceil((seasonNo - s.anchor) / (s.ciclo ?? COPA_CICLO)) * (s.ciclo ?? COPA_CICLO)

// ── simulação (seedada; resultados só aparecem quando a rodada é jogada) ──
export type Entrant = { uid?:string; club: string; you: boolean; pais: string; xi: PoolCard[]; str: number; /** 🎭 seleção com DONO de gente na sala (online) — pênalti mais lento (25/09) */ humano?: boolean; /** 📐 a formação (o motor novo escala por ela) */ form?: string }
// 🎭 disputa com GENTE (você, ou outro humano no online) anima mais devagar — ver `pensPasso`
export const koTemGente = (entrants: Entrant[], t: { h: number; a: number }) => !!(entrants[t.h]?.you || entrants[t.h]?.humano || entrants[t.a]?.you || entrants[t.a]?.humano)
function poisson(r: () => number, lambda: number) { let k = 0, p = 1; const L = Math.exp(-lambda); do { k++; p *= r() } while (p > L); return Math.min(6, k - 1) }
// 💪 PESO DA FORÇA (14/10, Diego: *"pode ter zebra mas menos… ainda assim depende de uma ótima convocação"*). A força é a
// MÉDIA do XI que foi a campo, então quem convoca mal continua perdendo. 0,05 → 0,08: numa Copa só de máquina, campeã
// fora das 9 mais fortes caiu de ~25% pra ~10%. Só vale pra Copa que NASCEU depois da mudança (`forte`).
export const PESO_FORCA_VELHO = 0.05, PESO_FORCA = 0.08
function playMatch(r: () => number, a: Entrant, b: Entrant, peso = PESO_FORCA_VELHO): [number, number] {
  const adv = a.str - b.str
  return [poisson(r, Math.max(0.25, 1.25 + adv * peso)), poisson(r, Math.max(0.25, 1.25 - adv * peso))]
}
// 🎯 11/09: a disputa é SIMULADA cobrança a cobrança (`penaltis.ts`). Antes
// aqui se sorteavam dois números de 2 a 5 — e saía placar que não existe no
// futebol (5×2, por exemplo: quando chega em 4×2 já acabou, o quinto nem é
// cobrado). Era isso que fazia as bolinhas da tela não fecharem com o placar.
const pens = (r: () => number): [number, number] => disputaPenaltis(r)

type GMatch = { h: number; a: number; gh?: number; ga?: number; ev?: ScoreGoal[]; /** ⚽🧠 decidido pelo motor novo (carreira) */ m2?: EntradaM2 }
type Group = { teams: number[]; matches: GMatch[][] } // matches[rodada][jogo]
// 🏆 JOGO ÚNICO (19/09): cada confronto do mata-mata é UMA partida — `g1`/`ev1`
// na ordem [mandante, visitante]; empate vai direto pros pênaltis (`pen`).
// `g2`/`ev2` ficam no tipo só por causa de save/ficha antiga que ainda carregue
// um confronto de ida e volta — o motor não os produz mais e a tela não os lê.
// (O "placares do confronto na mesma ordem", do bug do Gabriel em 15/08, morreu
// junto com o agregado: com um jogo só não tem coluna pra somar errado.)
type KoTie = { h: number; a: number; g1?: [number, number]; g2?: [number, number]; ev1?: ScoreGoal[]; ev2?: ScoreGoal[]; pen?: [number, number]; winner?: number; /** ⚽🧠 decidido pelo motor novo (carreira) */ m2?: EntradaM2 }

// quem marca: sorteio ponderado no XI (ATA pesa 4 · MEI 2 · defesa 1 · GOL nunca)
function scorerPick(r: () => number, xi: PoolCard[]): string {
  const pool: PoolCard[] = []
  for (const c of xi) {
    const w = c.sec === 'ATA' ? 4 : c.sec === 'MEI' ? 2 : c.sec === 'GOL' ? 0 : 1
    for (let i = 0; i < w; i++) pool.push(c)
  }
  return (pool[Math.floor(r() * pool.length)] ?? xi[xi.length - 1])?.name ?? tr('Craque Misterioso', 'Mystery Star')
}
// ─── 🅰️ QUEM DEU O PASSE, TAMBÉM NA COPA DO MUNDO (Diego 24/08) ────────────
// MESMA regra da liga e das outras copas, com um cuidado extra aqui: o torneio
// inteiro sai de UM gerador com estado (`rng`), e um relatório de 04/08 já
// contou o estrago de mexer nele ("mudou o resultado da Copa"). Por isso a
// assistência tem DADO PRÓPRIO, semeado só com coisas estáveis (semente da
// Copa + o jogo + o autor + o minuto): ela LÊ o gol que já aconteceu e não puxa
// um número sequer do `rng` — placar, artilheiro e campeão continuam idênticos
// em toda Copa do Mundo já jogada e guardada.
const CM_SEM_PASSE = 0.25 // jogada individual / pênalti / rebote
const cmHash = (s: string, h: number) => { for (let i = 0; i < s.length; i++) h = (Math.imul(h ^ s.charCodeAt(i), 0x01000193) >>> 0); return h >>> 0 }
function passePick(base: number, chave: string, xi: PoolCard[], autor: string, min: number, forcado: boolean): string | null {
  const dado = mulberry(cmHash(`${chave}|${autor}|${min}`, (base ^ 0xA551) >>> 0))
  if (!forcado && dado() < CM_SEM_PASSE) return null
  else if (forcado) dado() // queima o mesmo número pra trava não mudar quem é o garçom
  const pool = xi.filter(c => c.name !== autor).map(c => ({
    c, w: (c.sec === 'MEI' ? 5 : c.sec === 'LAT' ? 3 : c.sec === 'ATA' ? 2.4 : c.sec === 'ZAG' ? 0.6 : 0.08) * (0.5 + Math.max(0, ((c.lo + c.hi) / 2 - 40) / 60)),
  }))
  const total = pool.reduce((s, p) => s + p.w, 0)
  if (total <= 0) return null
  let r = dado() * total
  for (const p of pool) { r -= p.w; if (r <= 0) return p.c.name }
  return pool[pool.length - 1]?.c.name ?? null
}
// trava da goleada: seleção que fez 3+ num jogo nunca fica sem nenhum garçom.
function marcaPasses(base: number, chave: string, xi: PoolCard[], evs: ScoreGoal[]) {
  if (!evs.length) return
  const escolhidos = evs.map(e => passePick(base, chave, xi, e.name, e.min, false))
  if (evs.length >= 3 && !escolhidos.some(Boolean)) escolhidos[0] = passePick(base, chave, xi, evs[0].name, evs[0].min, true)
  escolhidos.forEach((a, i) => { if (a) evs[i].assist = a })
}
// minutos + autores dos gols (seedado): alimenta o LiveScoreCard — o gol pinga
// no minuto certo do relógio, com o NOME de quem fez (as lendas convocadas!)
function goalEvents(r: () => number, gh: number, ga: number, home: Entrant, away: Entrant, base = 0, chave = ''): ScoreGoal[] {
  const hEv: ScoreGoal[] = [], aEv: ScoreGoal[] = []
  for (let i = 0; i < gh; i++) hEv.push({ home: true, min: 2 + Math.floor(r() * 89), name: scorerPick(r, home.xi) })
  for (let i = 0; i < ga; i++) aEv.push({ home: false, min: 2 + Math.floor(r() * 89), name: scorerPick(r, away.xi) })
  marcaPasses(base, `${chave}|C`, home.xi, hEv)
  marcaPasses(base, `${chave}|F`, away.xi, aEv)
  return [...hEv, ...aEv].sort((a, b) => a.min - b.min)
}

// 🌍 formato da Copa (19/09): 6 grupos de 4 (turno único = 3 rodadas) → passam os
// 2 primeiros + os 4 melhores 3ºs = 16 → oitavas/quartas/semis/final, cada fase em
// JOGO ÚNICO. Histórico: 4 grupos de 4 ida-volta = 16 · 4 de 5 = 20 · 4 de 6 = 24
// (17/08) sem oitavas · 6 de 4 = 24 COM oitavas (19/09, Diego: *"pra ter as oitavas
// não deveria ter mais grupos? tem muito time no mesmo grupo"*).
// `GROUP_ROUNDS` mora em `copa-passos.ts` porque o relógio da sala conta por ele.
// ⚠️ Mudou o formato → mexer aqui, em `copa-passos.ts` E na cópia do banco.
// 🌍 COPA DE 32 (Diego 02/10: *"vamos fazer 32 países"*): 8 grupos de 4, passam os 2
// primeiros = 16 → oitavas. Os PASSOS não mudam (3 rodadas + mata-mata), então o relógio
// do banco (`esc_copa_preview_clock`) segue igual.
// 🛟 O FORMATO SAI DO TAMANHO DA PRÓPRIA COPA: uma Copa que nasceu com 24 (sala online no
// meio, save de carreira) continua com 6 grupos + os 4 melhores 3ºs até o fim — nunca é
// recalculada com 8 grupos no meio do caminho.
const GROUP_SIZE = 4, GROUP_ROUNDS = RODADAS_GRUPO
export const COPA_TEAMS = 32
// 🇪🇺 16 (31/10, Eurocopa de 16 nas salas): 4 grupos, passam os 2 primeiros = 8 → QUARTAS direto (sem oitavas)
export const formatoCopa = (n: number): { grupos: number; terceiros: number } => n >= 32 ? { grupos: 8, terceiros: 0 } : n <= 16 ? { grupos: 4, terceiros: 0 } : { grupos: 6, terceiros: 4 }
/** 🇪🇺 Copa de 16: o mata-mata começa nas QUARTAS (o passo das oitavas é pulado — na sala, o relógio do banco pula também) */
export const copaSemOitavas = (nTimes: number): boolean => nTimes <= 16
/** quantos 3ºs passam, pelo número de grupos da Copa (6 grupos → 4 · 8 grupos → nenhum) */
export const vagasTerceiros = (nGrupos: number) => nGrupos >= 8 || nGrupos <= 4 ? 0 : 4 // 🇪🇺 4 grupos (Copa de 16) também não tem 3º
/** @deprecated use `vagasTerceiros(grupos)` — fica pra quem importava o número da Copa de 24 */
export const VAGAS_TERCEIROS = 4
const LETRAS_GRUPO = 'ABCDEFGH'

// turno único (round-robin) pra N times — cada um joga contra todos UMA vez. N ímpar
// ganha um "bye" por rodada (o -1 é descartado). Determinístico (a ordem vem de fora).
function roundRobin(teams: number[]): GMatch[][] {
  const t = [...teams]; if (t.length % 2 === 1) t.push(-1)
  const n = t.length, out: GMatch[][] = []
  for (let r = 0; r < n - 1; r++) {
    const rd: GMatch[] = []
    for (let i = 0; i < n / 2; i++) { const h = t[i], a = t[n - 1 - i]; if (h >= 0 && a >= 0) rd.push({ h, a }) }
    out.push(rd)
    t.splice(1, 0, t.pop()!) // rotaciona mantendo o t[0] fixo
  }
  return out
}
// tabela do grupo: pontos → VITÓRIAS → saldo (regra do Diego)
export function groupTable(g: Group, upTo: number) {
  const st: Record<number, { pts: number; w: number; sg: number; gp: number }> = {}
  for (const t of g.teams) st[t] = { pts: 0, w: 0, sg: 0, gp: 0 }
  for (let r = 0; r < upTo; r++) for (const m of (g.matches[r] ?? [])) {
    if (m.gh == null || m.ga == null) continue
    st[m.h].sg += m.gh - m.ga; st[m.a].sg += m.ga - m.gh; st[m.h].gp += m.gh; st[m.a].gp += m.ga
    if (m.gh > m.ga) { st[m.h].pts += 3; st[m.h].w++ } else if (m.ga > m.gh) { st[m.a].pts += 3; st[m.a].w++ } else { st[m.h].pts++; st[m.a].pts++ }
  }
  return [...g.teams].sort((x, y) => st[y].pts - st[x].pts || st[y].w - st[x].w || st[y].sg - st[x].sg || st[y].gp - st[x].gp)
    .map(t => ({ t, ...st[t] }))
}
// 🥉 OS MELHORES TERCEIROS (19/09): os seis 3ºs colocados, na MESMA régua da
// tabela do grupo (pontos → vitórias → saldo → gols); empate total, decide a
// letra do grupo (determinístico, todo aparelho vê o mesmo). Os 4 primeiros
// desta lista passam pras oitavas. É a MESMA função pro motor (rodadas completas)
// e pra tela (só as rodadas já apitadas — nunca vaza a que está rolando).
export function melhoresTerceiros(groups: Group[], upTo: number): { lista: { t: number; g: number; pts: number; w: number; sg: number; gp: number }[]; vagas: Set<number> } {
  const lista = groups.map((g, gi) => ({ g: gi, ...groupTable(g, upTo)[2] })).filter(r => r && r.t != null)
    .sort((x, y) => y.pts - x.pts || y.w - x.w || y.sg - x.sg || y.gp - x.gp || x.g - y.g)
  return { lista, vagas: new Set(lista.slice(0, vagasTerceiros(groups.length)).map(r => r.t)) }
}

// ⏱️ minuto ao vivo compartilhado (mesmo pace do LiveScoreCard: 82% do roundMs)
function useLiveMin(roundKey: number, roundMs: number, finished: boolean): number {
  const [min, setMin] = useState(finished ? 93 : 0)
  useEffect(() => {
    if (finished) { setMin(93); return }
    setMin(0)
    const t0 = Date.now()
    const dur = Math.max(400, roundMs * 0.82)
    const iv = setInterval(() => {
      const p = Math.min(1, (Date.now() - t0) / dur)
      setMin(Math.round(p * 93))
      if (p >= 1) clearInterval(iv)
    }, 250)
    return () => clearInterval(iv)
  }, [roundKey, finished, roundMs])
  return min
}
// jogo dos BOTS rolando (mesma linguagem visual da Copa Legends/Copa dos 8,
// pedido do Diego 11/08: cor real de cada seleção — nada de time apagado —
// + barra de progresso + flash quando alguém acaba de marcar). A cor de cada
// lado vem do NOME (flag+país já entra no hash, cada seleção fica única).
function MiniLive({ nmH, nmA, hPais, aPais, ev, min, bold, privateVisual, homeOwner, awayOwner }: { nmH: string; nmA: string; hPais: string; aPais: string; ev: ScoreGoal[]; min: number; bold?: boolean; privateVisual?: boolean; homeOwner?: string; awayOwner?: string }) {
  const gh = ev.filter(e => e.home && e.min <= min).length
  const ga = ev.filter(e => !e.home && e.min <= min).length
  const done = min >= 93
  const fill = (pais: string): CopaFill => { const hex = paisColor(pais); return { bg: hex, ink: _inkFor(hex), holo: 0, mark: '' } }
  const fH = fill(hPais), fA = fill(aPais)
  // ⚡ "acabou de fazer gol": só olha pro que JÁ tá no placar (min<=min atual) —
  // é destaque visual de algo já revelado, nunca antecipa nada.
  const lastGoalMin = !done ? Math.max(-1, ...ev.filter(e => e.min <= min).map(e => e.min)) : -1
  const justScored = !done && lastGoalMin >= 0 && min - lastGoalMin <= 1
  const barPct = Math.max(0, Math.min(100, Math.round((min / 90) * 100)))
  if (privateVisual) return <CompetitionMatch showOwners goals={ev.filter(g=>done||g.min<=min)} home={nmH} away={nmA} homeOwner={homeOwner} awayOwner={awayOwner} homeCrest={<NationalCrest country={hPais} size={25} />} awayCrest={<NationalCrest country={aPais} size={25} />} homeScore={gh} awayScore={ga} status={done ? tr('ENCERRADO', 'FULL TIME') : `${Math.min(90,min)}′ · ${tr('AO VIVO', 'LIVE')}`} detail={justScored ? tr('⚽ GOL! O placar acabou de mudar.', '⚽ GOAL! The score just changed.') : undefined} />
  return (
    <div style={{ position: 'relative', overflow: 'hidden', border: `2px solid ${justScored ? GOLD : '#000'}`, borderRadius: 12, boxShadow: `2px 2px 0 0 #000`, margin: '5px 0' }}>
      {/* 🎨 faixa branca no meio com o placar (Diego 11/08) — mesmo padrão das
          outras 2 copas: cor cheia só nas laterais, placar em cima do branco. */}
      <div style={{ position: 'relative', display: 'flex', alignItems: 'stretch', overflow: 'hidden', borderTopLeftRadius: 9, borderTopRightRadius: 9 }}>
        <div style={{ flex: 1, minWidth: 0, background: fH.bg, color: fH.ink, padding: '5px 8px', display: 'flex', alignItems: 'center', fontSize: 11, fontWeight: bold ? 900 : 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nmH}</div>
        <div style={{ flex: 'none', background: '#fff', color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3px 9px', fontWeight: 900, fontSize: 12 }}>{gh}×{ga}</div>
        <div style={{ flex: 1, minWidth: 0, background: fA.bg, color: fA.ink, padding: '5px 8px', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', fontSize: 11, fontWeight: bold ? 900 : 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', textAlign: 'right' }}>{nmA}</div>
        {justScored && (
          <>
            <style>{'@keyframes cmGoalFlash{0%{opacity:1}100%{opacity:0}}'}</style>
            <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle, rgba(255,255,255,.5), transparent 70%)', animation: 'cmGoalFlash 1.1s ease', pointerEvents: 'none' }} />
          </>
        )}
      </div>
      <div style={{ padding: '4px 8px 5px' }}>
        {!done && <div style={{ height: 3, borderRadius: 2, background: 'rgba(0,0,0,.15)', margin: '0 0 4px', overflow: 'hidden' }}><div className="ov3-surface" style={{ height: '100%', width: `${barPct}%`, background: GOLD }} /></div>}
        <p style={{ textAlign: 'center', margin: 0 }}>
          <span style={{ ...copaCenterChip, fontWeight: 900, fontSize: 9, color: done ? '#8ff0a8' : justScored ? '#FFD778' : '#ff9a8f' }}>
            {done ? tr('FIM', 'FT') : justScored ? tr('⚽ GOOOL agora!', '⚽ GOOOAL just now!') : `🔴 ${Math.min(90, min)}'`}
          </span>
        </p>
      </div>
    </div>
  )
}

// 🌍 REMONTA O XI a partir das CHAVES (nome|clube|ano). É o mesmo truque do
// carimbo anti-F5 da carreira, agora compartilhado com a COPA ONLINE: o que
// viaja (pro localStorage ou pro banco) são 11 chaves curtas, e a carta inteira
// vem do catálogo — que é igual em todo aparelho, então todo mundo remonta o
// MESMO time. Se alguma carta sumir do catálogo, o buraco é tapado pelo melhor
// disponível (nunca devolve time incompleto, que quebrava o gol).
export function xiPorChaves(pais: string, xiKeys: string[]): PoolCard[] {
  const all: PoolCard[] = Object.values(countryPool(pais)).flat()
  const byKey = new Map(all.map(c => [`${c.name}|${c.club}|${c.year}`, c]))
  const xi = xiKeys.map(k => byKey.get(k)).filter((c): c is PoolCard => !!c)
  const used = new Set(xi.map(c => `${c.name}|${c.club}|${c.year}`))
  for (const c of [...all].sort((a, b) => (b.lo + b.hi) - (a.lo + a.hi))) {
    if (xi.length >= tamTime()) break
    if (!used.has(`${c.name}|${c.club}|${c.year}`)) { xi.push(c); used.add(`${c.name}|${c.club}|${c.year}`) }
  }
  return xi.slice(0, tamTime())
}

// 🌍 o time que a MÁQUINA leva: a melhor escalação possível do país.
// 👥 `semRepetir` (20/10, Copa da live do Fridão): a mesma PESSOA não entra duas vezes no time da máquina — o Passarella
// tem duas cartas (dois clubes) e a Argentina saía com os dois. Também pega o apelido curto da mesma posição ("Gamarra"
// e "Carlos Gamarra", "Rincón" e "Freddy Rincón"). Só vale quando quem chama pede: Copa que já estava rolando termina igual.
export function xiDaMaquina(pais: string, semRepetir = false): { xi: PoolCard[]; form: Formation } {
  const pool = countryPool(pais)
  const form: Formation = formationFits(pool, '4-3-3') ? '4-3-3' : '4-4-2'
  return { xi: semRepetir ? bestXISemRepetir(pool, form) : bestXI(pool, form), form }
}
const semAcento = (s: string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim()
/** a mesma pessoa? nome igual, ou um é só o sobrenome do outro na MESMA posição */
export function mesmaPessoa(a: { name: string; pos?: string }, b: { name: string; pos?: string }): boolean {
  const x = semAcento(a.name), y = semAcento(b.name)
  if (x === y) return true
  if (a.pos !== b.pos) return false
  const ultimo = (n: string) => n.split(/\s+/).pop() ?? n
  return (!x.includes(' ') && ultimo(y) === x) || (!y.includes(' ') && ultimo(x) === y)
}
export function bestXISemRepetir(pool: Record<Sec, PoolCard[]>, f: Formation): PoolCard[] {
  const xi: PoolCard[] = []
  for (const sec of SECS) {
    const sorted = [...pool[sec]].sort((a, b) => b.fame - a.fame || b.hi - a.hi || b.lo - a.lo)
    let n = 0
    for (const c of sorted) { if (n >= NEED[f][sec]) break; if (xi.some(o => mesmaPessoa(o, c))) continue; xi.push(c); n++ }
    // 🛟 país sem gente diferente que chegue na posição (Irlanda): completa com a outra carta da mesma pessoa — nunca time com 10
    for (const c of sorted) { if (n >= NEED[f][sec]) break; if (xi.includes(c)) continue; xi.push(c); n++ }
  }
  return xi
}

// ── componente principal: o portão + o torneio inteiro num modal ──
export function CopaMundoGate({ seasonNo, seed, top16, myPos, onPrize, onCard, onArtilheiro, onStats, agenciaOn, onGoRank, onMural, internationalCareer = false, intlT1 = false, motor2 = false, versaoM2, anchor = COPA_ANCHOR, ciclo = COPA_CICLO, convite = false, muralGuardado }: { muralGuardado?:CopaSave['mural']; /** 🇧🇷 de quantas em quantas temporadas (4 no Brasil Oficial) */ ciclo?: number; /** 🇧🇷 Brasil Oficial (17/11): a Copa usa a agenda `anchor`/`ciclo` e chega por CONVITE — a seleção da mesma posição do seu clube no ranking; aceita ou recusa */ anchor?: number; convite?: boolean; /** ⚽🧠 o motor novo decide o jogo da sua seleção (só carreira) */ motor2?: boolean; versaoM2?: VersaoM2; seasonNo: number; seed: number; top16: { name: string; you: boolean }[]; myPos: number; onArtilheiro?: (nome: string, gols: number, meu?: boolean) => void; onStats?: (linhas: CMStatCarta[]) => void; onPrize?: (coins: number) => void; onCard?: (card: { name: string; club: string; year: number; pos: string; fame: number; folk?: boolean; promessa?: boolean }, key: string) => void; agenciaOn?: boolean; onGoRank?: () => void; onMural?: (entries: { season: number; selecao: string; campeao: string; voce: boolean }[]) => void; internationalCareer?: boolean; /** 🔓 27/11: Libertadores desde a T1 nesta conta (some o bloco da T40) */ intlT1?: boolean }) {
  // 🔗 "(aba Rank)" virou link de verdade (Diego 14/08): antes era só texto
  // solto, a pessoa tinha que sair da tela e procurar a aba na mão.
  const rankLink = onGoRank
    ? <button onClick={onGoRank} style={{ background: 'none', border: 'none', padding: 0, font: 'inherit', fontWeight: 900, color: RED, textDecoration: 'underline', cursor: 'pointer' }}>{tr('→ ver aba Rank', '→ see Rank tab')}</button>
    : <>{tr('(aba Rank)', '(Rank tab)')}</>
  // 🐛 FIX 15/08 (relato do leodiniz85: "ganhei a Copa do Mundo 2× e nenhuma
  // contou"): este `save` era memoizado SÓ pelo seed — depois que o torneio
  // terminava e gravava `played`, o memo continuava VELHO, então `copaNow`
  // seguia true e o botão "DISPUTAR A COPA DO MUNDO" CONTINUAVA NA TELA. A
  // pessoa entrava de novo, escolhia outra seleção (chaveamento novo), ganhava
  // — e a gravação era barrada por `played`, porque a edição já estava
  // decidida. Resultado: a tela cantava "VOCÊ É CAMPEÃO DO MUNDO + 100 moedas"
  // e o jogo não registrava NADA. Agora o portão relê o save quando a Copa
  // fecha: edição decidida = botão some, ninguém joga a mesma Copa 2 vezes.
  const [saveVer, setSaveVer] = useState(0)
  const save = useMemo(() => ensureSave(seed, anchor, ciclo,muralGuardado), [seed, saveVer, anchor, ciclo,muralGuardado])
  // 🌍 BACKFILL do espelho (Diego 14/08): toda vez que essa tela abre, aproveita
  // pra mandar o mural LOCAL inteiro pro save (a ação já dedupa por temporada —
  // só entra o que ainda não tinha). Sem isso, só entrariam títulos NOVOS a
  // partir de hoje; assim, o histórico de quem já tem Copa do Mundo ganha
  // registra também, sem esperar a próxima edição.
  useEffect(() => { if (save.mural.length) onMural?.(save.mural) }, [seed, save.mural.length]) // eslint-disable-line react-hooks/exhaustive-deps
  const [open, setOpen] = useState(false)
  const copaNow = (isCopaSeason(save, seasonNo)||save.emAndamento?.season===seasonNo) && !save.played.includes(seasonNo)
  const retomando=save.emAndamento?.season===seasonNo&&!save.played.includes(seasonNo)
  const inTop16 = Number.isInteger(myPos)&&myPos >= 0&&myPos<COPA_TEAMS
  const proxima = nextCopaSeason(save, isCopaSeason(save, seasonNo) ? seasonNo + 1 : seasonNo)

  // ranking das seleções (nº de cartas — atualiza sozinho quando o baralho engorda)
  const paises16 = useMemo(() => rankingSelecoes().slice(0, COPA_TEAMS).map(p => p.pais), [])

  if (seasonNo < anchor) return (
    <div style={{ ...box('#CBBF9E'), padding: '10px 12px', marginBottom: 10, boxShadow: `3px 3px 0 0 ${INK}` }}>
      {/* 🔓 27/11: quem tem a Libertadores desde a T1 (`intlT1`) não vê o bloco "TEMPORADA 40" */}
      {internationalCareer && !convite && !intlT1 && <div className="ov3-surface" style={{ background: seasonNo >= 40 ? '#E3F2DC' : '#F4ECD6', border: `2.5px solid ${INK}`, borderRadius: 11, padding: '9px 10px', marginBottom: 9 }}>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, margin: 0 }}>{seasonNo >= 40 ? '✓' : '🔒'} TEMPORADA 40 · 🌎 FUTEBOL INTERNACIONAL DE CLUBES</p>
        <p style={{ fontSize: 10, fontWeight: 800, margin: '4px 0' }}>CONMEBOL Libertadores · UEFA Champions League · Mundial de Clubes</p>
        <div className="ov3-surface" style={{ height: 11, border: `2px solid ${INK}`, borderRadius: 999, background: '#fff', overflow: 'hidden', position: 'relative' }}><div style={{ width: `${Math.min(100, seasonNo / 40 * 100)}%`, height: '100%', background: '#1B7A3D' }} /></div>
        <small>{seasonNo >= 40 ? 'Disponível nesta carreira. A campanha nacional define sua prioridade de escolha.' : `Faltam ${40 - seasonNo} temporadas para desbloquear.`}</small>
      </div>}
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, margin: 0, color: 'rgba(0,0,0,.75)', textTransform: 'uppercase' }}>{tr('🔒 Copa do Mundo Legends', '🔒 Legends World Cup')}</p>
      <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.6)', margin: '3px 0 0', lineHeight: 1.45 }}>{convite /* 🤫 Brasil Oficial: o convite não se explica (Diego 17/11: "não precisa dar dicas sobre o ranking") */ ? (getLang() === 'en' ? <>A tournament of national teams: it opens in <b>season {anchor}</b>. When the time comes, a national team may call you to be its coach.</> : <>Torneio de seleções: abre na <b>temporada {anchor}</b>. Quando chegar a hora, uma seleção pode te chamar pra ser o técnico.</>) : getLang() === 'en' ? <>A tournament of national teams, for <b>veterans</b>: unlocks in <b>season {anchor}</b> — and only clubs in the <b>TOP 32 of the club ranking</b> {rankLink} get in. Keep playing and climbing the board.</> : <>Torneio de seleções, coisa de <b>veterano</b>: desbloqueia na <b>temporada {anchor}</b> — e só entra quem estiver no <b>TOP 32 do ranking de clubes</b> {rankLink}. Continue jogando e subindo no mural.</>}</p>
      <div className="ov3-surface" style={{ height: 13, border: `2.5px solid ${INK}`, borderRadius: 999, background: '#fff', marginTop: 7, overflow: 'hidden', position: 'relative' }}>
        <div style={{ position: 'absolute', inset: 0, width: `${Math.min(100, seasonNo / anchor * 100)}%`, background: `linear-gradient(90deg,#FFE79A,${GOLD})`, borderRight: `2px solid ${INK}` }} />
        <b style={{ position: 'absolute', inset: 0, display: 'grid', placeItems: 'center', fontSize: 8.5, fontWeight: 900, color: INK }}>{tr('temporada', 'season')} {seasonNo} {tr('de', 'of')} {anchor}</b>
      </div>
    </div>
  )

  if (!copaNow) return (
    <div style={{ ...box('#fff'), padding: '9px 12px', marginBottom: 10, boxShadow: `3px 3px 0 0 ${INK}`, display: 'flex', alignItems: 'center', gap: 9 }}>
      <span style={{ fontSize: 21 }}>🌍</span>
      <span style={{ fontSize: 10.5, fontWeight: 800, color: 'rgba(0,0,0,.75)', lineHeight: 1.35 }}>
        <b>{getLang() === 'en' ? `Legends World Cup: ${proxima - seasonNo} season${proxima - seasonNo > 1 ? 's' : ''} to go` : `Copa do Mundo Legends: faltam ${proxima - seasonNo} temporada${proxima - seasonNo > 1 ? 's' : ''}`}</b><br />
        {tr('a próxima edição é na temporada', 'the next edition is in season')} <b>{proxima}</b>{save.mural.length > 0 ? <> · 🏅 {tr('mural', 'board')}: {save.mural.filter(m => m.voce).length}× {tr('você', 'you')}</> : null}
      </span>
    </div>
  )

  if (!inTop16&&!retomando) return (
    <div style={{ ...box('#CBBF9E'), padding: '10px 12px', marginBottom: 10, boxShadow: `3px 3px 0 0 ${INK}` }}>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, margin: 0, color: 'rgba(0,0,0,.75)', textTransform: 'uppercase' }}>{tr('🔒 Copa do Mundo Legends — temporada', '🔒 Legends World Cup — season')} {seasonNo}</p>
      <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.6)', margin: '3px 0 0', lineHeight: 1.45 }}>{convite ? (getLang() === 'en' ? <>It's a Cup season, but <b>no national team called you this time</b>. The next edition is in <b>{proxima}</b>.</> : <>É temporada de Copa, mas <b>nenhuma seleção te chamou desta vez</b>. A próxima edição é na <b>{proxima}</b>.</>) : getLang() === 'en' ? <>It's a Cup season, but <b>your club is not in the TOP 32 of the club ranking</b> {rankLink}. Win titles and save money to climb the board — the next edition is in <b>{proxima}</b>.</> : <>É temporada de Copa, mas <b>seu clube não está no TOP 32 do ranking de clubes</b> {rankLink}. Ganhe títulos e junte dinheiro pra subir no mural — a próxima edição é na <b>{proxima}</b>.</>}</p>
    </div>
  )

  return (
    <>
      <style>{'@keyframes cmSheen{0%{background-position:180% 180%}100%{background-position:-80% -80%}}'}</style>
      <button onClick={() => setOpen(true)} style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 13, fontWeight: 900, fontSize: 15, ...OSWALD, background: `linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)`, color: INK, boxShadow: `4px 4px 0 0 ${INK}`, cursor: 'pointer', marginBottom: 9, position: 'relative', overflow: 'hidden' }}>
        <span style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(115deg,transparent 32%,rgba(255,255,255,.7) 48%,transparent 60%)', backgroundSize: '250% 250%', animation: 'cmSheen 2.4s linear infinite' }} />
        <span style={{ position: 'relative' }}>{anchor===1&&ciclo===4?tr('🌍 VER CONVITE DA COPA DO MUNDO','🌍 VIEW WORLD CUP INVITATION'):tr('🌍 DISPUTAR A COPA DO MUNDO', '🌍 PLAY THE WORLD CUP')}</span>
        <span style={{ position: 'relative', display: 'block', fontSize: 9.5, fontWeight: 800, textTransform: 'none', fontFamily: 'system-ui', marginTop: 2 }}>{tr('chegou a hora — ela só volta na temporada', 'the time has come — it only returns in season')} {seasonNo + ciclo}!</span>
      </button>
      {open && <CopaMundo convite={convite} seasonNo={seasonNo} seed={seed} top16={top16} myPos={myPos} paises16={paises16} save={save} motor2={motor2} versaoM2={versaoM2} onPrize={onPrize} onCard={onCard} onArtilheiro={onArtilheiro} onStats={onStats} onMural={onMural} agenciaOn={agenciaOn} onClose={() => { setOpen(false); setSaveVer(v => v + 1) }} />}
    </>
  )
}

// 🧯 BUG 10/08 ("a Copa recomeçou sozinha / não termina"): o Modal era declarado
// DENTRO do CopaMundo — função nova a cada render → o React desmontava e
// REMONTAVA a árvore inteira (CupScreen voltava pra rodada 1, convocação sumia,
// e o prêmio re-disparava em loop). Movido pra fora: identidade estável, fim do
// reinício. NADA visual mudou.
export const CMModal = ({ children, wide = false, cinematic = false, onlineBroadcast = false }: { children: React.ReactNode; wide?: boolean; cinematic?: boolean; /** aplica a mesma pele aprovada da liga, somente na Copa online */ onlineBroadcast?: boolean }) => {const owner=useOwnerLayout();return createPortal(
  <div className={owner?'ov3-modal-overlay':undefined} style={{ position: 'fixed', inset: 0, zIndex: 99996, background: 'rgba(0,0,0,0.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 10, overflowY: 'auto' }}>
    <style>{'@keyframes cmSheen{0%{background-position:180% 180%}100%{background-position:-80% -80%}}'}</style>
    <div className={`${owner?'ov3 ':''}${cinematic ? 'll26-world-modal' : ''}${onlineBroadcast ? ' ll31-cinema ll31-world-online' : ''}`.trim() || undefined} style={{ ...box('#F4ECD6'), color: INK, width: '100%', maxWidth: cinematic ? 1000 : wide ? 430 : 400, maxHeight: '95vh', overflowY: 'auto', padding: 14, margin: 'auto', borderRadius: 18 }}>
      <OwnerMatchScope>{owner&&<OwnerModalBrand/>}{children}</OwnerMatchScope>
    </div>
  </div>, document.body)}

function CopaMundo({ seasonNo, seed, top16, myPos, paises16, save, onPrize, onCard, onArtilheiro, onStats, onMural, agenciaOn, onClose, motor2 = false, versaoM2, convite = false }: { convite?: boolean; motor2?: boolean; versaoM2?: VersaoM2; seasonNo: number; seed: number; top16: { name: string; you: boolean }[]; myPos: number; paises16: string[]; save: CopaSave; onArtilheiro?: (nome: string, gols: number, meu?: boolean) => void; onStats?: (linhas: CMStatCarta[]) => void; onPrize?: (coins: number) => void; onCard?: (card: { name: string; club: string; year: number; pos: string; fame: number; folk?: boolean; promessa?: boolean }, key: string) => void; onMural?: (entries: { season: number; selecao: string; campeao: string; voce: boolean }[]) => void; agenciaOn?: boolean; onClose: () => void }) {
  // (o gerador do torneio mora DENTRO do CupScreen agora — ver comentário lá:
  // um gerador compartilhado com estado fazia o resultado mudar sozinho)
  // 🔒 ANTI-HACK DO F5 (14/08): se ESTA temporada já tem torneio carimbado
  // (emAndamento), volta DIRETO pro torneio com a MESMA seleção e o MESMO time —
  // sem passar pela escolha de novo. Recupera o XI pelo nome|clube|ano no pool
  // do país (catálogo estável); se alguma carta sumir do catálogo, o buraco é
  // preenchido pelo melhor disponível (nunca crasha).
  const carimbo = save.emAndamento && save.emAndamento.season === seasonNo ? save.emAndamento : null
  const restoreXI = (): PoolCard[] | null => {
    if (!carimbo) return null
    const pool = countryPool(carimbo.pais)
    const all: PoolCard[] = Object.values(pool).flat()
    const byKey = new Map(all.map(c => [`${c.name}|${c.club}|${c.year}`, c]))
    const xi = carimbo.xiKeys.map(k => byKey.get(k)).filter((c): c is PoolCard => !!c)
    if (xi.length === tamTime()) return xi
    const used = new Set(xi.map(c => `${c.name}|${c.club}|${c.year}`))
    for (const c of all.sort((a, b) => (b.lo + b.hi) - (a.lo + a.hi))) {
      if (xi.length >= tamTime()) break
      if (!used.has(`${c.name}|${c.club}|${c.year}`)) { xi.push(c); used.add(`${c.name}|${c.club}|${c.year}`) }
    }
    return xi.length === tamTime() ? xi : null
  }
  const restored = carimbo ? restoreXI() : null
  const [phase, setPhase] = useState<'select' | 'convoke' | 'cup'>(restored ? 'cup' : 'select')
  const [myPais, setMyPais] = useState<string | null>(carimbo && restored ? carimbo.pais : null)
  const [myXI, setMyXI] = useState<PoolCard[] | null>(restored)
  const [myForm, setMyForm] = useState<Formation>(carimbo && restored ? carimbo.form : '4-3-3')

  // bots recebem depois de você: cada um leva a melhor seleção livre da posição
  // dele pra baixo (fallback: melhor livre) — só usuário REAL escolhe.
  // 🌍 Copa que começou com 24 (antes de 02/10) termina com 24
  const nCopa = carimbo && restored ? (carimbo.n ?? 24) : COPA_TEAMS
  const montaEntrants = (myPais: string, myXI: PoolCard[], myForm: Formation): Entrant[] => {
    const taken = new Set<string>([myPais])
    const list: Entrant[] = []
    const vagas = top16.slice(0, nCopa)
    if (!vagas.some(c => c.you)) { const eu = top16.find(c => c.you); if (eu) vagas[vagas.length - 1] = eu }
    vagas.forEach((c, i) => {
      if (c.you) { list.push({ club: c.name, you: true, pais: myPais, xi: myXI, str: xiStrength(myXI), form: myForm }); return }
      let pais = paises16.slice(i).find(p => !taken.has(p)) ?? paises16.find(p => !taken.has(p))
      if (!pais) pais = paises16[i] ?? paises16[0] ?? 'Brasil' // nunca deixa seleção sem país (XI vazio quebrava o gol)
      taken.add(pais)
      const pool = countryPool(pais)
      const f: Formation = formationFits(pool, '4-3-3') ? '4-3-3' : '4-4-2'
      const xi = bestXI(pool, f)
      list.push({ club: c.name, you: false, pais, xi, str: xiStrength(xi), form: f })
    })
    return list
  }
  // 🧊 Copa já carimbada com as 32 seleções: usa EXATAMENTE elas (nada de recalcular pelo catálogo de hoje)
  // (lido do APARELHO uma vez só, na abertura: o `save` da tela pode estar velho, e reler a cada render refaria a simulação toda)
  const [congeladas] = useState<EntCongelada[] | null>(() => {
    if (!carimbo || !restored) return null
    const g = loadCopaSave(seed)?.emAndamento
    const ents = g && g.season === seasonNo && g.ents?.length ? g.ents : carimbo.ents
    return ents?.length ? ents : null
  })
  const entrants = useMemo<Entrant[] | null>(() => {
    if (congeladas) return congeladas.map(descongela)
    if (!myPais || !myXI) return null
    return montaEntrants(myPais, myXI, myForm)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [myPais, myXI, myForm, top16, paises16, nCopa, congeladas])

  if (phase === 'select' && convite) {
    // ✉️ CONVITE (Brasil Oficial, Diego 17/11): a seleção da MESMA posição do seu clube no ranking dos 32 te chama. Aceitou = convoca;
    // recusou = a Copa desta temporada fica sem você (a edição conta como passada, o roteiro segue).
    const pais = paises16[myPos] ?? paises16[paises16.length - 1] ?? 'Brasil'
    return (
      <CMModal>
        <ConviteSelecao pais={pais} pos={myPos} clube={top16[myPos]?.name ?? tr('Você', 'You')} onAceita={() => { setMyPais(pais); setPhase('convoke') }}
          onRecusa={() => { const cur = loadCopaSave(seed) ?? save; saveCopaSave(seed, { ...cur, played: [...new Set([...cur.played, seasonNo])] }); onStats?.([]); onClose() }} />
      </CMModal>
    )
  }
  if (phase === 'select') return (
    <CMModal>
      <SelecaoScreen onDecline={() => { const cur=loadCopaSave(seed)??save;saveCopaSave(seed,{...cur,played:[...new Set([...cur.played,seasonNo])]});onStats?.([]);onClose() }} paises16={paises16} myPos={myPos} myClub={top16[myPos]?.name ?? tr('Você', 'You')} onPick={p => { setMyPais(p); setPhase('convoke') }} onClose={onClose} />
    </CMModal>
  )
  if (phase === 'convoke' && myPais) return (
    <CMModal>
      <ConvocacaoScreen pais={myPais} onBack={() => setPhase('select')} onDone={(xi, f) => {
        // 🔒 CARIMBA a escolha AGORA (antes do 1º jogo): F5 daqui pra frente
        // volta pro MESMO torneio — acabou o "atualiza e troca de seleção".
        const cur = loadCopaSave(seed) ?? save
        saveCopaSave(seed, { ...cur, emAndamento: { season: seasonNo, pais: myPais, xiKeys: xi.map(c => `${c.name}|${c.club}|${c.year}`), form: f, potes: true, n: COPA_TEAMS, forte: true, m2: motor2 || undefined, versaoM2: motor2 ? versaoM2 : undefined, ents: montaEntrants(myPais, xi, f).map(congela), passo: 0 } })
        setMyXI(xi); setMyForm(f); setPhase('cup')
      }} />
    </CMModal>
  )
  // 🔒 o carimbo GRAVADO (relido do aparelho): na 1ª abertura o `save` da tela ainda é o de antes da convocação, e a Copa saía
  // sem potes/peso novo — e outra depois de um F5. Lendo o gravado, a 1ª vez e o F5 dão a MESMA Copa.
  const gravado = phase === 'cup' ? loadCopaSave(seed)?.emAndamento : null
  const carimboGravado = gravado && gravado.season === seasonNo ? gravado : carimbo
  // 🧊 Copa carimbada ANTES de 21/10 (sem as 32 guardadas): congela agora, com o que está valendo — dali pra frente não muda mais
  if (phase === 'cup' && entrants && gravado && gravado.season === seasonNo && !gravado.ents?.length) {
    const cur = loadCopaSave(seed)
    if (cur?.emAndamento) saveCopaSave(seed, { ...cur, emAndamento: { ...cur.emAndamento, ents: entrants.map(congela) } })
  }
  if (phase === 'cup' && entrants) return (
    <CMModal wide cinematic={CAREER_VISUAL_RELEASED}>
      <CupScreen entrants={entrants} seasonNo={seasonNo} seed={seed} save={save} passoInicial={carimboGravado?.passo} potes={!!carimboGravado?.potes} forte={!!carimboGravado?.forte} m2={!!carimboGravado?.m2} versaoM2={carimboGravado?.versaoM2} myForm={myForm} onPrize={onPrize} onCard={onCard} onArtilheiro={onArtilheiro} onStats={onStats} onMural={onMural} agenciaOn={agenciaOn} onClose={onClose} />
    </CMModal>
  )
  return null
}

// ── ✉️ tela 1 do Brasil Oficial: o CONVITE da seleção (aceitar ou recusar) ──
export function ConviteSelecao({ pais, clube, onAceita, onRecusa }: { pais: string; pos?: number; clube: string; onAceita: () => void; onRecusa: () => void }) {
  return (
    <>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 19, margin: 0, textAlign: 'center', textTransform: 'uppercase', color: INK }}>{tr('✉️ Chegou um convite', '✉️ An invitation arrived')}</p>
      <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,.65)', textAlign: 'center', margin: '6px 0 12px', lineHeight: 1.45 }}>
        {getLang() === 'en' ? <><b>{pais}</b> wants the coach of <b>{clube}</b> on the bench at the World Cup.</> : <><b>{pais}</b> quer o técnico do <b>{clube}</b> no banco da Copa do Mundo.</>}
      </p>
      <div style={{ ...box('#fff'), padding: '14px 12px', textAlign: 'center', marginBottom: 12, boxShadow: `3px 3px 0 0 ${INK}` }}>
        <div style={{ fontSize: 44, lineHeight: 1 }}>{flagOf(pais)}</div>
        <p style={{ ...OSWALD, fontWeight: 900, fontSize: 22, margin: '6px 0 0', textTransform: 'uppercase', color: INK }}>{pais}</p>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={onRecusa} style={{ flex: 1, border: `3px solid ${INK}`, borderRadius: 12, padding: '11px 8px', fontWeight: 900, ...OSWALD, fontSize: 14, background: '#fff', color: INK, boxShadow: `3px 3px 0 0 ${INK}`, cursor: 'pointer' }}>{tr('Recusar', 'Decline')}</button>
        <button onClick={onAceita} style={{ flex: 1, border: `3px solid ${INK}`, borderRadius: 12, padding: '11px 8px', fontWeight: 900, ...OSWALD, fontSize: 14, background: GOLD, color: INK, boxShadow: `3px 3px 0 0 ${INK}`, cursor: 'pointer' }}>{tr('✓ Aceitar e convocar', '✓ Accept and call up')}</button>
      </div>
      <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', textAlign: 'center', margin: '8px 0 0' }}>{tr('Recusou? A Copa desta temporada segue sem você.', 'Declined? This season’s Cup goes on without you.')}</p>
    </>
  )
}

// ── tela 1: escolha da seleção (trava pela posição no ranking de clubes) ──
export function SelecaoScreen({ paises16, myPos, myClub, onPick, onClose,onDecline }: { onDecline?:()=>void; paises16: string[]; myPos: number; myClub: string; onPick: (p: string) => void; onClose: () => void }) {
  return (
    <>
      <p style={{ ...OSWALD, fontWeight: 900, fontSize: 19, margin: 0, textAlign: 'center', textTransform: 'uppercase' }}>{tr('✉️ Convites de seleções', '✉️ National team invitations')}</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.6)', textAlign: 'center', margin: '4px 0 10px', lineHeight: 1.4 }}>
        {getLang() === 'en' ? <><b>{myClub}</b> is <b>{ordinal(myPos + 1)} in the club ranking</b> — choose a national team invitation <b>from {ordinal(myPos + 1)} down</b>. The rivals get the leftovers, in ranking order.</> : <><b>{myClub}</b> é o <b>{myPos + 1}º do ranking de clubes</b> — você pode aceitar o convite de uma seleção <b>da {myPos + 1}ª pra baixo</b>. Os rivais recebem as que sobrarem, na ordem do ranking.</>}
      </p>
      {paises16.map((p, i) => {
        const locked = !convitesSelecoes(paises16,myPos).includes(p)
        return (
          <button className="ov3-surface" key={p} disabled={locked} onClick={() => onPick(p)}
            style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 9, border: `3px solid ${INK}`, borderRadius: 12, padding: '8px 11px', marginBottom: 6, cursor: locked ? 'not-allowed' : 'pointer', background: locked ? '#CBBF9E' : '#fff', boxShadow: locked ? 'none' : `3px 3px 0 0 ${INK}`, opacity: locked ? 0.75 : 1, textAlign: 'left' }}>
            <span style={{ fontSize: 21 }}>{flagOf(p)}</span>
            <span style={{ ...OSWALD, fontWeight: 900, fontSize: 14, flex: 1, color: locked ? 'rgba(0,0,0,.5)' : INK }}>{ordinal(i + 1)} · {p}</span>
            {locked
              ? <span style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(0,0,0,.55)', textAlign: 'right', lineHeight: 1.25 }}>{getLang() === 'en' ? <>🔒 only for those who finished<br />{ordinal(i + 1)} or better</> : <>🔒 só pra quem chegou<br />em {i + 1}º ou melhor</>}</span>
              : <span style={{ fontSize: 15 }}>👉</span>}
          </button>
        )
      })}
      {onDecline&&<button onClick={onDecline} style={{width:'100%',border:`3px solid ${INK}`,borderRadius:12,padding:'11px 8px',fontWeight:900,...OSWALD,fontSize:14,background:'#fff',color:INK,cursor:'pointer'}}>{tr('Recusar os convites desta Copa','Decline invitations for this Cup')}</button>}
      <p style={{ textAlign: 'center', marginTop: 8 }}><button onClick={onClose} style={{ background: 'none', border: 'none', fontSize: 11, fontWeight: 900, textDecoration: 'underline', color: 'rgba(0,0,0,.5)', cursor: 'pointer' }}>{tr('voltar (a Copa espera você tocar de novo)', 'back (the Cup waits for you to tap again)')}</button></p>
    </>
  )
}

// ── tela 2: CONVOCAÇÃO (mockup aprovado: listão A-Z sem categoria, 11 na veia) ──
export function ConvocacaoScreen({ pais, onBack, onDone, prazoSeg, aoEstourar, poolPronto, emblema, rotuloTime, fecharam, aoMudar }: {
  pais: string; onBack: () => void; onDone: (xi: PoolCard[], f: Formation) => void
  /** 👀 05/12: na DUPLA, cada marcação vai pro parceiro ver ao vivo (`ConvocacaoAoVivo`). Só informa: não decide nada. */
  aoMudar?: (r: RascunhoConvocacao) => void
  /** 🏟️ COPA REGIONAL (10/10): o elenco de um CLUBE em vez do de um país. Sem isto, tudo
      como sempre (a Copa do Mundo continua lendo `countryPool(pais)`). */
  poolPronto?: Record<Sec, PoolCard[]>
  /** o escudo no lugar da bandeira (copa regional) */
  emblema?: ReactNode
  /** "seu clube" no lugar de "sua seleção" (copa regional) */
  rotuloTime?: string
  /** ⏱️ só a COPA DA SALA passa isto: os segundos que faltam pra acabar o tempo */
  prazoSeg?: number
  /** ⏱️ o tempo acabou: leva o que a pessoa JÁ tinha marcado (pode ser 0, 3, 7…).
      O resto das posições a máquina completa com os PIORES — castigo do Diego. */
  aoEstourar?: (parcial: PoolCard[], f: Formation) => void
  /** ✅ 05/11 (Diego): na SALA, quem da sala já fechou a convocação — só o nome, nunca quem convocou (sem spoiler) */
  fecharam?: { nomes: string[]; total: number }
}) {
  const pool = useMemo(() => poolPronto ?? countryPool(pais), [pais, poolPronto])
  const pc = useTelaPC() // 🖥️ 04/11: no PC, 3 colunas (convocacao-pc.css) — celular igual
  const rostosOn = useLegendPresentation() // 🧑 rosto das lendas no campinho (30/09)
  const fits433 = formationFits(pool, '4-3-3')
  const [form, setForm] = useState<Formation>(fits433 ? '4-3-3' : '4-4-2')
  // 🪽 05/11 (Diego: "faltou a formação 352"): o 3-5-2 convoca as MESMAS posições do 5-3-2 (2 LAT · 3 ZAG · 3 MEI · 2 ATA) —
  // é o 5-3-2 com os laterais subindo de ALAS, igual ao rótulo da carreira (formacoes.ts). Pro motor segue '5-3-2'.
  const [alas, setAlas] = useState(false)
  const [tab, setTab] = useState<Sec>('GOL')
  const [q, setQ] = useState('')
  const [sel, setSel] = useState<Record<string, PoolCard>>({}) // cardKey → carta
  const need = NEED[form]
  const total = Object.keys(sel).length
  const bySec = (s: Sec) => Object.values(sel).filter(c => c.sec === s)
  const totalCards = SECS.reduce((n, s) => n + pool[s].length, 0)

  // 🗣️ POR QUE O TOQUE NÃO FEZ NADA (Diego 23/08: "a escalação não tá alterando
  // certo"). Testado na tela: com a posição CHEIA, tocar em outro jogador não
  // fazia NADA e nada explicava — parecia tela travada. Regra do Diego: toda
  // trava diz o PORQUÊ e o CAMINHO pra destravar. Agora diz.
  const [aviso, setAviso] = useState<string | null>(null)
  // ⏱️ ESTOUROU O TEMPO: manda o que estiver marcado, sem perder nada. Quem
  // marcou 7 leva os 7 dele + 4 pernas-de-pau; quem não marcou nada leva 11
  // pernas-de-pau. É o castigo que o Diego pediu, e ele é POR POSIÇÃO.
  const selRef = useRef<Record<string, PoolCard>>({}); selRef.current = sel
  const formRef = useRef<Formation>(form); formRef.current = form
  const estourou = useRef(false)
  useEffect(() => {
    if (prazoSeg === undefined || prazoSeg > 0 || estourou.current) return
    estourou.current = true
    aoEstourar?.(Object.values(selRef.current), formRef.current)
  }, [prazoSeg]) // eslint-disable-line react-hooks/exhaustive-deps
  const toggle = (c: PoolCard) => {
    const k = cardKey(c)
    setSel(prev => {
      const nx = { ...prev }
      if (nx[k]) { delete nx[k]; setAviso(null); return nx }
      // 🧯 10/08: as guardas liam o `sel` do RENDER (velho) — dois toques rápidos
      // passavam do limite da posição e travavam o botão sem explicação. Agora
      // contam no `prev` (o estado de verdade do momento).
      const vals = Object.values(prev)
      const naPos = vals.filter(x => x.sec === c.sec)
      if (naPos.length >= need[c.sec]) { // posição cheia
        setAviso(getLang() === 'en' ? `You already called up ${need[c.sec]} ${need[c.sec] === 1 ? SEC_UM[c.sec] : SEC_LABEL[c.sec].toLowerCase()} — no room left. To add ${c.name}, first tap ${naPos.map(x => x.name).join(' or ')} to remove.` : `Você já convocou ${need[c.sec]} ${need[c.sec] === 1 ? SEC_UM[c.sec] : SEC_LABEL[c.sec].toLowerCase()} — não cabe mais. Pra botar ${c.name}, toque primeiro em ${naPos.map(x => x.name).join(' ou ')} pra tirar.`)
        return prev
      }
      nx[k] = c; setAviso(null); return nx
    })
  }
  const missing = SECS.filter(s => bySec(s).length < need[s]).map(s => `${need[s] - bySec(s).length} ${SEC_LABEL[s].toLowerCase()}`)
  const ready = total === tamTime() && missing.length === 0
  // 🔎 05/12: busca sem acento/caixa/espaço e em TODAS as posições (antes só a aba aberta: procurar 'Neymar' na aba dos goleiros dava vazio)
  const buscando = q.trim().length > 0
  const list = buscando ? SECS.flatMap(s => pool[s]).filter(c => bateBusca(q, c.name, c.club, c.year)) : pool[tab]

  const aoMudarRef = useRef(aoMudar); aoMudarRef.current = aoMudar
  useEffect(() => { aoMudarRef.current?.({ keys: Object.keys(sel), form, ...(alas ? { alas: true } : {}) }) }, [sel, form, alas])
  const switchForm = (f: Formation, ala = false) => {
    if (f === form) { setAlas(ala); return } // 5-3-2 ↔ 3-5-2: mesmas vagas, a convocação fica
    setForm(f); setAlas(ala); setSel({}) // troca de esquema zera a convocação (regras de vaga mudam)
  }

  return (
    <div className={pc ? 'cv-pc' : undefined}>
      {/* ⏱️ 05/12 (Diego, na live do Super Mundial: "o tempo da convocação deveria tá em amarelo em cima e dps vermelho"): a
          convocação abre numa janela por cima da sala e escondia o relógio amarelo da página — agora o MESMO relógio fica no
          topo da janela (amarelo, vermelho nos últimos 15 s). O castigo continua escrito: é POR VAGA, não o time inteiro. */}
      {prazoSeg !== undefined && <RelogioConvocacao seg={Math.max(0, prazoSeg)} total={SEG_CONVOCA_SALA}
        texto={getLang() === 'en' ? <>Time to call up. If it runs out, <b>each empty position</b> gets the <b>WORST player</b> for that slot. What you picked stays.</> : <>Tempo pra convocar. Se acabar, <b>cada vaga vazia</b> leva o <b>PIOR jogador</b> daquela posição. O que você marcou fica.</>} />}
      <div className="cv-top">
      <div style={{ ...box('#0C0C0C'), padding: '9px 11px', display: 'flex', alignItems: 'center', gap: 9, marginBottom: 9, borderRadius: 13 }}>
        {emblema ?? <span style={{ fontSize: 28 }}>{flagOf(pais)}</span>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 15, margin: 0, color: '#fff', textTransform: 'uppercase' }}>{tr('Convocação', 'Call-up')} · {pais}</p>
          <p style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(255,255,255,.65)', margin: '2px 0 0' }}>{totalCards} {tr('jogadores na lista — só nome, clube e ano.', 'players on the list — just name, club and year.')} {tr(`Convoque ${tamTime()}.`, `Call up ${tamTime()}.`)}</p>
        </div>
        <div style={{ background: GOLD, border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 9px', textAlign: 'center', color: INK }}>
          <b style={{ display: 'block', fontSize: 15, lineHeight: 1, ...OSWALD }}>{total}/{tamTime()}</b>
          <span style={{ fontSize: 7, fontWeight: 900, letterSpacing: 1 }}>{tr('CONVOCADOS', 'CALLED UP')}</span>
        </div>
      </div>

      </div>
      <div className="cv-left">
      {/* formação: só esquemas que o país fecha (trava com aviso) */}
      <div className="cv-forms" style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 8 }}>
        {/* 🛡️ 23/11: o 3-5-2 agora é o de verdade ('3-5-2z', 3 ZAG · 5 MEI · 2 ATA) — sai o botão de alas do 5-3-2 */}
        {futsalModo() && <p style={{ flex: 1, margin: 0, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '6px 8px', fontWeight: 900, fontSize: 11.5, ...OSWALD, background: '#1769c2', color: '#fff', textAlign: 'center' }}>{tr('🟦 FUTSAL · goleiro + 2 da Defesa + 2 do Ataque', '🟦 FUTSAL · keeper + 2 Defence + 2 Attack')}</p>}
        {/* ⚽🟦 07/12 (Diego: "na copa não apareceu pra mudar formação"): o DESENHO do futsal se escolhe aqui também; as vagas são as mesmas, então trocar não zera a convocação */}
        {futsalModo() && <div style={{ flex: '1 0 100%', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }} data-futsal-formacoes>
          {FORMACOES_FUTSAL.map(f => { const on = ehFutsal(form) ? form === f : f === 'fs-2-2'; return (
            <button className="ov3-surface" key={f} onClick={() => setForm(f as unknown as Formation)} style={{ border: `2.5px solid ${INK}`, borderRadius: 10, padding: '6px 4px', fontWeight: 900, fontSize: 13, ...OSWALD, cursor: 'pointer', background: on ? GOLD : '#fff', boxShadow: on ? `2px 2px 0 0 ${INK}` : 'none' }}>{rotuloFormacao(f)}</button>) })}
        </div>}
        {(futsalModo() ? [] : FORMACOES_JOGO as Formation[]).map((f): [Formation, boolean] => [f, false]).map(([f, ala]) => {
          const ok = formationFits(pool, f)
          const on = form === f && alas === ala
          const nome = ala ? '3-5-2' : rotuloFormacao(f) /* 🛡️ 23/11: '3-4-3z' é a chave, a tela mostra 3-4-3 */
          return (
            <button className="ov3-surface" key={nome} disabled={!ok} onClick={() => switchForm(f, ala)}
              title={ok ? (ala ? tr('Mesmos jogadores do 5-3-2: os laterais sobem como alas', 'Same players as 5-3-2: the full-backs push up as wing-backs') : undefined) : `${pais} ${tr('não tem elenco pra esse esquema', 'has no squad for this system')}`}
              style={{ flex: '1 0 21%', border: `2.5px solid ${INK}`, borderRadius: 10, padding: '6px 4px', fontWeight: 900, fontSize: 12, ...OSWALD, cursor: ok ? 'pointer' : 'not-allowed', background: !ok ? '#CBBF9E' : on ? GOLD : '#fff', boxShadow: on ? `2px 2px 0 0 ${INK}` : 'none', opacity: ok ? 1 : 0.7 }}>
              {ok ? nome : `🔒 ${nome}`}
            </button>
          )
        })}
      </div>

      <div className="cv-tabs" style={{ display: 'flex', gap: 4, marginBottom: 8 }}>
        {SECS.filter(s => need[s] > 0 || !futsalModo()).map(s => {
          const done = bySec(s).length >= need[s]
          return (
            <button key={s} onClick={() => setTab(s)} style={{ flex: 1, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '4px 2px', fontWeight: 900, fontSize: 10.5, ...OSWALD, cursor: 'pointer', background: done ? GREEN : tab === s ? GOLD : '#fff', color: done ? '#fff' : INK, boxShadow: tab === s ? `2px 2px 0 0 ${INK}` : 'none' }}>
              {tagFutsal(s)}{pc && <span className="cv-tab-nome">{SEC_LABEL[s]}</span>}<span style={{ display: 'block', fontSize: 7.5, fontWeight: 800, opacity: 0.8 }}>{bySec(s).length}/{need[s]}{done ? ' ✓' : ''}</span>
            </button>
          )
        })}
      </div>

      </div>
      <div className="cv-mid">
      {/* 🗣️ o porquê do toque que "não fez nada" — fica logo em cima da lista,
          no lugar exato onde a pessoa tocou (jeito que o Diego pede). */}
      {aviso && (
        <div className="ov3-surface" style={{ border: `2.5px solid ${INK}`, borderRadius: 11, padding: '7px 10px', marginBottom: 8, background: '#FDE9C8', fontWeight: 800, fontSize: 10.5, lineHeight: 1.4 }}>
          ✋ {aviso}
        </div>
      )}

      <input className="ov3-surface" value={q} onChange={e => setQ(e.target.value)} placeholder={tr(`🔎 buscar jogador ou clube (${totalCards} cartas)…`, `🔎 search player or club (${totalCards} cards)…`)}
        style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 11, padding: '7px 11px', fontWeight: 800, fontSize: 12, background: '#fff', marginBottom: 8, boxSizing: 'border-box' }} />

      <div style={{ ...box('#fff'), borderRadius: 12, overflow: 'hidden', marginBottom: 10, boxShadow: `3px 3px 0 0 ${INK}` }}>
        <ListaRolavel className="cv-lista" style={{ maxHeight: 250, overflowY: 'auto' }} deps={[tab, q]}>
          {list.map(c => {
            const k = cardKey(c)
            const on = !!sel[k]
            const full = !on && bySec(c.sec).length >= need[c.sec]
            const versions = pool[c.sec].filter(o => o.name === c.name).length > 1
            // 🔒 quem NÃO cabe mais aparece TRANCADO (cadeado + apagado), não só
            // clarinho: antes ele parecia normal, a pessoa tocava e não acontecia
            // nada. O botão continua clicável DE PROPÓSITO — é o toque que faz
            // aparecer a explicação em cima da lista.
            return (
              <button className="ov3-surface" key={k} onClick={() => toggle(c)}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '6px 10px', border: 'none', borderBottom: '2px solid rgba(0,0,0,.07)', background: on ? '#E9F5EC' : full ? '#EFE7D2' : '#fff', cursor: 'pointer', opacity: full ? 0.62 : 1, textAlign: 'left' }}>
                <span style={{ width: 22, height: 22, border: `2.5px solid ${INK}`, borderRadius: 7, background: on ? GREEN : '#fff', color: on ? '#fff' : 'rgba(0,0,0,.45)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 900, flexShrink: 0 }}>{on ? '✓' : full ? '🔒' : ''}</span>
                <span style={{ ...OSWALD, fontWeight: 900, fontSize: 12.5, textTransform: 'uppercase', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.name}</span>
                {on && <span style={{ background: GREEN, color: '#fff', border: `2px solid ${INK}`, borderRadius: 999, fontSize: 7, fontWeight: 900, padding: '1px 5px', flexShrink: 0 }}>{tr('toque pra tirar', 'tap to remove')}</span>}
                {versions && <span style={{ background: '#7C3AED', color: '#fff', border: `2px solid ${INK}`, borderRadius: 999, fontSize: 7, fontWeight: 900, padding: '1px 5px', flexShrink: 0 }}>{tr('versões', 'versions')}</span>}
                {buscando && <span style={{ border: `2px solid ${INK}`, borderRadius: 999, fontSize: 7.5, fontWeight: 900, padding: '1px 5px', flexShrink: 0, background: '#F4ECD6' }}>{SEC_LABEL[c.sec]}</span>}
                <span style={{ fontSize: 8.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', whiteSpace: 'nowrap', flexShrink: 0 }}>{c.club} · {c.year}</span>
              </button>
            )
          })}
          {list.length === 0 && <p style={{ fontSize: 11, fontWeight: 700, color: 'rgba(0,0,0,.45)', textAlign: 'center', padding: 14 }}>{buscando ? tr('Ninguém com esse nome nesta seleção. Confira a escrita ou apague a busca pra ver todos. 🔎', 'Nobody with that name in this squad. Check the spelling or clear the search to see everyone. 🔎') : tr('ninguém aqui… 🔎', 'nobody here… 🔎')}</p>}
        </ListaRolavel>
      </div>

      </div>
      <div className="cv-right">
      {/* campinho compacto: convocados por linha (ATA/MEI/DEF/GOL, padrão do pregão) */}
      <div style={{ border: `3px solid ${INK}`, borderRadius: 14, overflow: 'hidden', boxShadow: `4px 4px 0 0 ${INK}`, marginBottom: 10 }}>
        <div style={{ background: INK, color: '#fff', height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ ...OSWALD, fontWeight: 900, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{emblema ? '' : `${flagOf(pais)} `}{rotuloTime ?? tr('sua seleção', 'your team')} · {total}/{tamTime()} · {futsalModo() ? `FUTSAL ${ehFutsal(form) ? rotuloFormacao(form) : '2-2'}` : alas ? '3-5-2' : rotuloFormacao(form)}</span>
        </div>
        <PlacaGol lado="cima" alt={24} />
        <div style={{ background: futsalModo() ? 'linear-gradient(160deg,#1f78d6 0%,#1769c2 45%,#125aa8 100%)' : `repeating-linear-gradient(180deg, ${GREEN} 0 34px, #166332 34px 68px)`, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: futsalModo() ? 18 : 10 }}>
          {futsalModo() ? (() => {
            // ⚽🟦 09/12 (Diego: "tô mudando a formação na convocação de copa e não tá mudando nada"): no futsal a quadra segue o DESENHO
            // da formação (1-3 = 1 atrás e 3 na frente…). As vagas continuam 1 · 2 · 2: os 2 da Defesa vêm primeiro, de trás pra frente.
            const linhas = (ehFutsal(form) ? rotuloFormacao(form) : '2-2').split('-').map(Number)
            const quatro: { sec: Sec; c: PoolCard | null }[] = []
            for (const s of ['ZAG', 'ATA'] as Sec[]) { const picked = bySec(s); for (let i = 0; i < need[s]; i++) quatro.push({ sec: s, c: picked[i] ?? null }) }
            let k = 0
            const filas = linhas.map(n => quatro.slice(k, (k += n))).reverse()
            const gol = bySec('GOL')
            filas.push(Array.from({ length: need.GOL }, (_, i) => ({ sec: 'GOL' as Sec, c: gol[i] ?? null })))
            return filas.map((slots, r) => (
              <div key={r} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
                {slots.map((sl, i) => sl.c
                  ? <JogadorNoCampo key={i} nome={sl.c.name} clube={sl.c.club} ano={sl.c.year} tag={tagFutsal(sl.sec)} alt={pc ? 64 : 52} fonteNome={pc ? 11.5 : 10} rosto={rostosOn} />
                  : <VagaNoCampo key={i} tag={tagFutsal(sl.sec)} alt={pc ? 64 : 52} />)}
              </div>))
          })() : (['ATA', 'MEI', 'DEF', 'GOL'] as (Sec | 'DEF')[]).map(row => {
            // 🪽 3-5-2: os laterais desenhados na linha do MEIO, nas pontas (alas); atrás ficam só os 3 zagueiros
            const secs: Sec[] = row === 'DEF' ? (alas ? ['ZAG'] : ['LAT', 'ZAG']) : row === 'MEI' && alas ? ['LAT', 'MEI'] : [row]
            let slots: { sec: Sec; c: PoolCard | null }[] = []
            for (const s of secs) { const picked = bySec(s); for (let i = 0; i < need[s]; i++) slots.push({ sec: s, c: picked[i] ?? null }) }
            if ((row === 'DEF' && !alas) || (row === 'MEI' && alas)) { const lat = slots.filter(x => x.sec === 'LAT'), resto = slots.filter(x => x.sec !== 'LAT'); slots = [...lat.slice(0, 1), ...resto, ...lat.slice(1)] } // 🛡️ 05/12: o 3-4-3 (e o 3-5-2) não têm lateral — antes entrava `undefined` e a convocação da Copa caía
            return (
              <div key={String(row)} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
                {/* 🧍 30/09 (Diego, na live: "nessa tela do campinho onde seleciona jogadores da
                    Copa do Mundo tem que aparecer avatar também das lendas"): a MESMA peça do
                    campinho da carreira e da convocação do Leilão de Clubes — boneco solto na
                    grama, e a lenda que tem rosto no jogo aparece com o rosto. */}
                {slots.map((sl, i) => sl.c
                  ? <JogadorNoCampo key={i} nome={sl.c.name} clube={sl.c.club} ano={sl.c.year} tag={tagFutsal(sl.sec)} alt={pc ? 64 : 52} fonteNome={pc ? 11.5 : 10} rosto={rostosOn} />
                  : <VagaNoCampo key={i} tag={tagFutsal(sl.sec)} alt={pc ? 64 : 52} />)}
              </div>
            )
          })}
        </div>
        <PlacaGol lado="baixo" alt={24} />
      </div>

      {/* ⏱️🥴 O RELÓGIO E O CASTIGO, na cara de quem está convocando (Diego 01/09:
          *"deixar claro CLARO que quem não escolher no tempo, a máquina escolhe
          os piores pra pessoa em cada posição que não for escolhida"*). Repare
          no "em cada posição": quem marcou 7 fica com os 7 dele e leva 4
          pernas-de-pau — o castigo é POR VAGA, não joga fora o que você fez. */}
      {ready ? (
        <button onClick={() => onDone(Object.values(sel), form)} style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 12, fontWeight: 900, fontSize: 14, ...OSWALD, background: `linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)`, boxShadow: `4px 4px 0 0 ${INK}`, cursor: 'pointer', textTransform: 'uppercase' }}>{tr('✅ Fechar convocação (11/11) — bora pra Copa! 🌍', '✅ Close call-up (11/11) — off to the Cup! 🌍')}</button>
      ) : (
        <div style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 11, fontWeight: 900, fontSize: 13, ...OSWALD, background: '#CBBF9E', color: 'rgba(0,0,0,.55)', textAlign: 'center', textTransform: 'uppercase' }}>
          {tr('🔒 Fechar convocação', '🔒 Close call-up')}
          <span style={{ display: 'block', fontSize: 9, fontWeight: 800, fontFamily: 'system-ui', textTransform: 'none', marginTop: 2 }}>{tr('faltam', 'missing')} {missing.join(' · ')} — {pc ? tr('convoque nos cartões ⬅️', 'pick from the cards ⬅️') : tr('convoque na lista ⬆️', 'pick from the list ⬆️')}</span>
        </div>
      )}
      {fecharam && fecharam.total > 1 && (
        <p style={{ fontSize: 11, fontWeight: 800, margin: '9px 0 0', textAlign: 'center', color: 'rgba(0,0,0,.7)', lineHeight: 1.4 }}>
          ✅ {tr('Já fecharam', 'Already done')}: <b>{fecharam.nomes.length} {tr('de', 'of')} {fecharam.total}</b>{fecharam.nomes.length ? ` · ${fecharam.nomes.join(', ')}` : ''}
        </p>
      )}
      <p style={{ textAlign: 'center', marginTop: 8 }}><button onClick={onBack} style={{ background: 'none', border: 'none', fontSize: 11, fontWeight: 900, textDecoration: 'underline', color: 'rgba(0,0,0,.5)', cursor: 'pointer' }}>{tr('← trocar de seleção', '← change national team')}</button></p>
      </div>
    </div>
  )
}

// ── tela 3: o torneio AO VIVO (mesmo ritmo/suspense da liga: relógio, GOOOL,
// pênaltis cobrança a cobrança — nada aparece pronto) ──
// 🌍 O TORNEIO INTEIRO, calculado de uma vez (função PURA — dá pra testar).
// 🔒 SEMENTE PRÓPRIA (bug relatado pelo jogador em 04/08: "mudou o resultado da
// Copa"). Antes isto vivia num useMemo que usava o `rng` COMPARTILHADO da tela de
// cima — um gerador COM ESTADO. Como a lista de participantes nasce de um array
// recriado a cada render, o cálculo refazia o torneio de vez em quando… e, como o
// gerador já tinha avançado, saíam OUTROS placares e OUTRO campeão. Agora o
// gerador nasce AQUI de uma semente fixa: rodar 100 vezes dá SEMPRE o mesmo
// resultado (mesma regra determinística da liga).
// 🏺 OS QUATRO POTES (Diego, 20/09): *"a Copa do Mundo deveria sempre ter os
// países mais fortes sendo cabeça de chave, seja em qualquer modo"*. Ele estava
// certo, e o buraco era grande: o sorteio era um embaralhamento CRU das 24, sem
// pote nenhum. Medido em 20 mil Copas, com o sorteio velho:
//   · 63,8% delas tinham DUAS das 4 mais fortes no mesmo grupo
//   · 4,4% tinham TRÊS juntas
//   · 6,6% das vezes um time do meio pegava 2 gigantes de uma vez
// Ou seja: em 2 de cada 3 Copas existia grupo da morte, e um gigante caía fora
// na primeira fase por azar de sorteio — enquanto do outro lado da chave alguém
// passeava.
//
// Agora é o formato de Copa de 24 de verdade: **4 potes de 6**. O pote 1 (as 6
// mais fortes) espalha UMA em cada grupo; os potes 2, 3 e 4 caem por cima,
// também um por grupo. Dois cabeças de chave nunca se cruzam antes do mata-mata.
//
// 💪 A FORÇA É A DO TIME QUE ENTROU (`str`), não uma lista fixa de países — então
//    quem convoca um baralho bom com um país médio é premiado, e não fica refém
//    do nome da seleção. Vale igual na carreira e no online, que é o que ele
//    pediu ("seja em qualquer modo").
function sorteiaComPotes(entrants: Entrant[], rng: () => number, NUM_GROUPS: number): number[][] {
  const ordem = entrants.map((e, i) => ({ i, s: e.str })).sort((a, b) => b.s - a.s || a.i - b.i)
  const grupos: number[][] = Array.from({ length: NUM_GROUPS }, () => [])
  for (let pote = 0; pote < GROUP_SIZE; pote++) {
    const dentro = ordem.slice(pote * NUM_GROUPS, (pote + 1) * NUM_GROUPS).map(x => x.i)
    // embaralha DENTRO do pote: o pote diz a força, o acaso diz o grupo
    for (let i = dentro.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [dentro[i], dentro[j]] = [dentro[j], dentro[i]] }
    dentro.forEach((t, g) => grupos[g % NUM_GROUPS].push(t))
  }
  return grupos
}

/** @param potes 🏺 sorteio com cabeça de chave. Fica DESLIGADO por padrão de
 *  propósito: a Copa é recalculada da semente toda vez que a tela abre, então
 *  ligar isso numa Copa JÁ ROLANDO trocaria o chaveamento no meio do caminho —
 *  é o mesmo estrago do "mudou o resultado da Copa" de 04/08. Quem liga é o
 *  chamador, e só pra Copa que NASCEU depois da mudança. */
const GOL_CONTRA = ' (contra)'
// ⚽🧠 MOTOR NOVO NA COPA DO MUNDO DA CARREIRA (21/10, Diego: *"carreira = motor novo"*). O jogo da SUA seleção é decidido pelo
// motor v2; a conta antiga roda antes do mesmo jeito (o dado do torneio é gasto igual → os jogos das outras seleções não mudam,
// só o chaveamento que depende de quem passou). Só a carreira liga (`m2`, carimbado quando a Copa nasce); o online nunca.
function jogoM2(entrants: Entrant[], seed: number, seasonNo: number, jogo: string, h: number, a: number, versao?: VersaoM2): { e: EntradaM2; g: [number, number]; ev: ScoreGoal[] } {
  let n = 0
  for (let i = 0; i < jogo.length; i++) n = Math.imul(n ^ jogo.charCodeAt(i), 0x01000193) >>> 0
  const H = entrants[h], A = entrants[a]
  const e = entradaM2({ versao, preservarGuardado:true, partidaId:`mundial:${seed}:${seasonNo}:${n}:${h}:${a}`, seed: sementeM2((seed ^ Math.imul(seasonNo, 2654435761)) >>> 0, 'M', n, h, a), casa: H.xi as never, fora: A.xi as never, fCasa: H.form, fFora: A.form, tatica: [0, 0], bots: [!(H.you || H.humano), !(A.you || A.humano)] })
  const res = resultadoM2(e)
  const ev: ScoreGoal[] = res.gols.map(g => g.contra ? { home: g.home, min: g.min, name: g.nome + GOL_CONTRA } : { home: g.home, min: g.min, name: g.nome, assist: g.assist })
  return { e, g: [res.placar[0], res.placar[1]], ev }
}
/** @param tat ⚔️ a tática de cada time por passo (só o ONLINE manda, lida das linhas CONGELADAS do banco — `copa-taticas.ts`).
 *  Sem ela, a Copa é idêntica à de sempre. */
export function simulaCopaMundo(entrants: Entrant[], seed: number, seasonNo: number, potes = false, forte = false, m2 = false, tat?: QualTatica, versao?: VersaoM2) {
  const peso = forte ? PESO_FORCA : PESO_FORCA_VELHO
  // 🌍 27/11 carreira online: o jogo de QUALQUER seleção de gente (`humano`) usa o motor novo, não só o da tela de quem vê — senão
  // cada aparelho calcularia diferente. Salas online mandam m2=false e a solo não tem `humano`: nada muda nelas.
  const meu = (h: number, a: number) => m2 && (!!entrants[h]?.you || !!entrants[a]?.you || !!entrants[h]?.humano || !!entrants[a]?.humano)
  {
    const rng = mulberry((seed ^ Math.imul(seasonNo, 2654435761) ^ 0xC0FA) >>> 0)
    const aBase = (seed ^ Math.imul(seasonNo, 2654435761) ^ 0x5A5511) >>> 0 // 🅰️ dado das assistências (não encosta no rng)
    // ⚔️ jogo com tática de gente (≠ equilíbrio): sorteado de novo com DADO PRÓPRIO, depois do sorteio normal — o `rng` do
    // torneio já andou igual, então nenhum outro jogo muda. Devolve também o dado, pros pênaltis saírem dele.
    const comTatica = (h: number, a: number, passo: number, chave: string, baseline:{g:[number,number];ev:ScoreGoal[]}): { g: [number, number]; ev: ScoreGoal[]; r: () => number } | null => {
      if (!tat) return null
      const th = tat(h, passo), ta = tat(a, passo)
      const r = dadoDaTatica((seed ^ Math.imul(seasonNo, 2654435761)) >>> 0, chave, th, ta)
      const adv = entrants[h].str - entrants[a].str
      const [fh, fa] = fatoresTatica(th, ta)
      const initial=temTatica(th,ta)?(()=>{const g:[number,number]=[poisson(r,Math.max(0.25,1.25+adv*peso)*fh),poisson(r,Math.max(0.25,1.25-adv*peso)*fa)];return{g,ev:goalEvents(r,g[0],g[1],entrants[h],entrants[a],aBase,chave),r}})():{...baseline,r}
      const planned=applyCupPlans(tat,h,a,passo,(seed^Math.imul(seasonNo,2654435761))>>>0,chave,initial,(home,away,r)=>{
        const hm=cupPlanModifiers(home,entrants[h]),am=cupPlanModifiers(away,entrants[a]),[hf,af]=fatoresTatica(home.posture,away.posture)
        const g:[number,number]=[poisson(r,Math.max(.25,1.25+adv*peso+(hm.attack-am.defence)*.055)*hf),poisson(r,Math.max(.25,1.25-adv*peso+(am.attack-hm.defence)*.055)*af)]
        return{g,ev:goalEvents(r,g[0],g[1],entrants[h],entrants[a],aBase,chave)}
      })
      return planned??(temTatica(th,ta)?initial:null)
    }
    const idx = entrants.map((_, i) => i)
    for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [idx[i], idx[j]] = [idx[j], idx[i]] }
    const { grupos: NUM_GROUPS, terceiros: VAGAS_3 } = formatoCopa(entrants.length)
    const porPote = potes ? sorteiaComPotes(entrants, rng, NUM_GROUPS) : null
    const groups: Group[] = Array.from({ length: NUM_GROUPS }, (_, g) => {
      const teams = porPote ? porPote[g] : idx.slice(g * GROUP_SIZE, g * GROUP_SIZE + GROUP_SIZE)
      const matches = roundRobin(teams) // 6 grupos de 4 = turno único (3 rodadas)
      matches.forEach((rd, ri) => { for (const m of rd) {
        const [gh, ga] = playMatch(rng, entrants[m.h], entrants[m.a], peso)
        m.gh = gh; m.ga = ga
        m.ev = goalEvents(rng, gh, ga, entrants[m.h], entrants[m.a], aBase, `gr${m.h}-${m.a}`)
        if (meu(m.h, m.a)) { const n = jogoM2(entrants, seed, seasonNo, `gr${m.h}-${m.a}`, m.h, m.a, versao); m.gh = n.g[0]; m.ga = n.g[1]; m.ev = n.ev; m.m2 = n.e }
        else { const t = comTatica(m.h, m.a, ri + 1, `gr${m.h}-${m.a}`,{g:[m.gh,m.ga],ev:m.ev??[]}); if (t) { m.gh = t.g[0]; m.ga = t.g[1]; m.ev = t.ev } } // rodada r = passo r+1
      } })
      return { teams, matches }
    })
    // 🥉 16 classificados: os 2 primeiros de cada grupo + os 4 melhores 3ºs
    const terceiros = melhoresTerceiros(groups, GROUP_ROUNDS)
    const q16 = [...groups.flatMap(g => groupTable(g, GROUP_ROUNDS).slice(0, 2).map(r => r.t)), ...terceiros.lista.slice(0, VAGAS_3).map(r => r.t)]
    const grupoDe = (t: number) => groups.findIndex(g => g.teams.includes(t))
    // 🎲 sorteio livre das oitavas, com UMA regra de Copa: quem já se enfrentou no
    // grupo não se reencontra nas oitavas. Tenta algumas vezes (semeado, então todo
    // aparelho tenta igual); se não fechar, vale o último sorteio mesmo.
    let ord = [...q16]
    for (let tent = 0; tent < 40; tent++) {
      ord = [...q16]
      for (let i = ord.length - 1; i > 0; i--) { const j = Math.floor(rng() * (i + 1)); [ord[i], ord[j]] = [ord[j], ord[i]] }
      let ok = true
      for (let k = 0; k < ord.length; k += 2) if (grupoDe(ord[k]) === grupoDe(ord[k + 1])) { ok = false; break }
      if (ok) break
    }
    // 🏆 JOGO ÚNICO (19/09): uma partida por confronto, empate = pênaltis.
    // ⚠️ Antes rodava a volta aqui (`g2`), e o `rng` andava mais: a mesma semente
    // agora dá OUTRO chaveamento/resultado a partir das quartas. Copa já encerrada
    // não muda (o campeão está gravado); Copa no meio do mata-mata no dia do deploy
    // é recalculada igual em todo aparelho — a sala continua vendo a MESMA Copa.
    const mkTie = (h: number, a: number, passo: number): KoTie => {
      const t: KoTie = { h, a }
      t.g1 = playMatch(rng, entrants[h], entrants[a], peso)
      t.ev1 = goalEvents(rng, t.g1[0], t.g1[1], entrants[h], entrants[a], aBase, `ko1-${h}-${a}`)
      if (meu(h, a)) {
        // a disputa da conta antiga gasta o dado igual; a do motor novo sai de um dado próprio
        if (t.g1[0] === t.g1[1]) pens(rng)
        const n = jogoM2(entrants, seed, seasonNo, `ko1-${h}-${a}`, h, a, versao)
        t.g1 = n.g; t.ev1 = n.ev; t.m2 = n.e
        if (t.g1[0] > t.g1[1]) t.winner = h; else if (t.g1[1] > t.g1[0]) t.winner = a
        else { t.pen = pens(mulberry(n.e.seed ^ 0x9E37)); t.winner = t.pen[0] > t.pen[1] ? h : a }
        return t
      }
      if (t.g1[0] > t.g1[1]) t.winner = h; else if (t.g1[1] > t.g1[0]) t.winner = a
      else { t.pen = pens(rng); t.winner = t.pen[0] > t.pen[1] ? h : a }
      // ⚔️ tática: a conta acima já gastou o dado do torneio (pênaltis inclusive); o jogo sai do dado próprio
      const tt = comTatica(h, a, passo, `ko1-${h}-${a}`,{g:t.g1!,ev:t.ev1!})
      if (tt) {
        t.g1 = tt.g; t.ev1 = tt.ev; delete t.pen
        if (tt.g[0] > tt.g[1]) t.winner = h; else if (tt.g[1] > tt.g[0]) t.winner = a
        else { t.pen = pens(tt.r); t.winner = t.pen[0] > t.pen[1] ? h : a }
      }
      return t
    }
    // 🇪🇺 Copa de 16: os 8 classificados (sorteados acima, sem reencontro de grupo) já são as QUARTAS
    const semOit = copaSemOitavas(entrants.length)
    const r16: KoTie[] = semOit ? [] : Array.from({ length: 8 }, (_, k) => mkTie(ord[2 * k], ord[2 * k + 1], PASSO_COPA.OITAVAS))
    const qf = semOit ? Array.from({ length: 4 }, (_, k) => mkTie(ord[2 * k], ord[2 * k + 1], PASSO_COPA.QUARTAS))
      : Array.from({ length: 4 }, (_, k) => mkTie(r16[2 * k].winner!, r16[2 * k + 1].winner!, PASSO_COPA.QUARTAS))
    const sf = [mkTie(qf[0].winner!, qf[1].winner!, PASSO_COPA.SEMI), mkTie(qf[2].winner!, qf[3].winner!, PASSO_COPA.SEMI)]
    const fh = sf[0].winner!, fa = sf[1].winner!
    let fg = playMatch(rng, entrants[fh], entrants[fa], peso)
    let fev = goalEvents(rng, fg[0], fg[1], entrants[fh], entrants[fa], aBase, `final-${fh}-${fa}`)
    let fpen = fg[0] === fg[1] ? pens(rng) : null
    let fm2: EntradaM2 | undefined
    if (meu(fh, fa)) {
      const n = jogoM2(entrants, seed, seasonNo, `final-${fh}-${fa}`, fh, fa, versao)
      fg = n.g; fev = n.ev; fm2 = n.e
      fpen = fg[0] === fg[1] ? pens(mulberry(n.e.seed ^ 0x9E37)) : null
    } else {
      const tt = comTatica(fh, fa, PASSO_COPA.FINAL, `final-${fh}-${fa}`,{g:fg,ev:fev})
      if (tt) { fg = tt.g; fev = tt.ev; fpen = fg[0] === fg[1] ? pens(tt.r) : null }
    }
    const champion = fg[0] > fg[1] ? fh : fg[1] > fg[0] ? fa : (fpen![0] > fpen![1] ? fh : fa)
    return { groups, terceiros, r16, qf, sf, final: { h: fh, a: fa, g: fg, ev: fev, pen: fpen, champion, m2: fm2 } }
  }
}

// ⚽ ARTILHARIA DA COPA DO MUNDO — a mesma conta que a tela sempre mostrou, agora
// em função porque a AGÊNCIA também precisa dela: artilheiro de qualquer competição
// paga 1 🪙 de comissão pro agente (Diego, 20/09). Só LÊ o torneio já simulado —
// não toca no rng, então placar e campeão continuam idênticos.
export function artilhariaDaCopa(world: ReturnType<typeof simulaCopaMundo>): { name: string; goals: number; team: number }[] {
  const tally: Record<string, { goals: number; team: number }> = {}
  const add = (evs: ScoreGoal[] | undefined, h: number, a: number) => { for (const e of evs ?? []) { if (e.name.endsWith(GOL_CONTRA)) continue; const t = e.home ? h : a; const k = e.name + '|' + t; tally[k] = { goals: (tally[k]?.goals ?? 0) + 1, team: t } } }
  for (const g of world.groups) for (const rd of g.matches) for (const m of rd) add(m.ev, m.h, m.a)
  for (const t of [...world.r16, ...world.qf, ...world.sf]) add(t.ev1, t.h, t.a) // jogo único: só uma partida por confronto
  add(world.final.ev, world.final.h, world.final.a)
  return Object.entries(tally).map(([k, v]) => ({ name: k.split('|')[0], ...v })).sort((x, y) => y.goals - x.goals || x.name.localeCompare(y.name))
}

// ⚽🅰️🏃 O QUE CADA CARTA FEZ NA COPA DO MUNDO (Diego 26/09): *"tem que contar
// todos os gols dele ali no jogo… também conta todas as ligas, Copas do Mundo"* —
// e a Bola de Ouro soma tudo. A chave é a CARTA (nome|clube|ano), igual ao resto
// do jogo: a seleção convoca do catálogo, então a carta que joga pela Argentina é
// a MESMA que joga no seu clube. Só LÊ o torneio já simulado (não toca no rng).
// Pênalti de desempate não é gol (fica de fora, como em toda copa do jogo).
export type CMStatCarta = { name: string; club: string; year: number; pais: string; gols: number; ass: number; jogos: number }
export function estatisticasDaCopa(world: ReturnType<typeof simulaCopaMundo>, entrants: Entrant[]): CMStatCarta[] {
  const m = new Map<string, CMStatCarta>()
  const linha = (c: PoolCard, pais: string) => {
    const k = `${c.name}|${c.club}|${c.year}`
    return m.get(k) ?? (m.set(k, { name: c.name, club: c.club, year: c.year, pais, gols: 0, ass: 0, jogos: 0 }), m.get(k)!)
  }
  const jogo = (h: number, a: number, evs: ScoreGoal[] | undefined) => {
    for (const t of [h, a]) for (const c of entrants[t]?.xi ?? []) linha(c, entrants[t].pais).jogos++
    for (const e of evs ?? []) {
      const t = e.home ? h : a
      const xi = entrants[t]?.xi ?? []
      const autor = xi.find(c => c.name === e.name)
      if (autor) linha(autor, entrants[t].pais).gols++
      const garcom = e.assist ? xi.find(c => c.name === e.assist) : undefined
      if (garcom) linha(garcom, entrants[t].pais).ass++
    }
  }
  for (const g of world.groups) for (const rd of g.matches) for (const x of rd) jogo(x.h, x.a, x.ev)
  for (const t of [...world.r16, ...world.qf, ...world.sf]) jogo(t.h, t.a, t.ev1)
  jogo(world.final.h, world.final.a, world.final.ev)
  return [...m.values()]
}

export function CupScreen({ entrants, seasonNo, seed, save, passoInicial, potes, forte, m2, versaoM2, euro, onPrize, onCard, onArtilheiro, onStats, onMural, agenciaOn, online, onClose }: { entrants: Entrant[]; seasonNo: number; seed: number; save: CopaSave; /** ⏯️ carreira: a última fase já vista (reabrir continua daqui) */ passoInicial?: number; /** 🏺 sorteio com cabeça de chave — só pra Copa que NASCEU depois de 20/09 */ potes?: boolean; /** 💪 peso de força novo (Copa nascida depois de 14/10) */ forte?: boolean; /** ⚽🧠 motor novo no jogo da sua seleção (carreira) */ m2?: boolean; versaoM2?: VersaoM2; myForm: Formation; /** 🇪🇺 31/10: é a EUROCOPA da sala (24 seleções) — muda nome, taça, túnel e festa; o formato sai do nº de times */ euro?: 24 | 16; onArtilheiro?: (nome: string, gols: number, meu?: boolean) => void; /** ⚽🅰️ o que cada carta fez na Copa (só carreira) */ onStats?: (linhas: CMStatCarta[]) => void;  online?: { clock?: CopaClockController; seasonKey: string; aoCampeao?: (nome: string, pais: string) => void; /** ⚔️ táticas congeladas da sala (23/10) */ tat?: QualTatica; /** ⚔️ o cartão de tática da pessoa */ taticaSlot?: ReactNode }; onPrize?: (coins: number) => void; onCard?: (card: { name: string; club: string; year: number; pos: string; fame: number; folk?: boolean; promessa?: boolean }, key: string) => void; onMural?: (entries: { season: number; selecao: string; campeao: string; voce: boolean }[]) => void; agenciaOn?: boolean; onClose: () => void }) {
  const previewAccount = useOnlinePreview()
  const privateVisual = previewAccount || (online ? ONLINE_VISUAL_RELEASED : CAREER_VISUAL_RELEASED)
  const privateOnline = privateVisual && !!online
  const ownerVisual=useOwnerLayout()
  const cupPilot=useOwnerFootballPilot()&&!!online
  const [allGroups, setAllGroups] = useState(!!online)
  // tudo pré-computado com a MESMA seed (placares, gols, pênaltis) — mas só é
  // MOSTRADO com o relógio rolando, na velocidade padrão da liga (9s a rodada).
  const tatSala = online?.tat
  const world = useMemo(() => simulaCopaMundo(entrants, seed, seasonNo, potes, forte, m2, tatSala, versaoM2), [entrants, seed, seasonNo, potes, forte, m2, tatSala, versaoM2])
  // 🏆 FESTA DO CAMPEÃO na sala (23/10): quando a Copa acaba, a festa na paleta da Copa do Mundo, 1x por edição
  // 🏆 24/10: na CARREIRA também — só quando a SUA seleção levanta a taça (Diego: "a festa… pode publicar p todos no carreira")
  const festaMundoKey = online ? `esc-festa-mundo-${online.seasonKey}` : `esc-festa-mundo-car-${seed}-${seasonNo}`
  const [festaMundoVista, setFestaMundoVista] = useState(() => { try { return sessionStorage.getItem(festaMundoKey) === '1' } catch { return false } })
  const [pacoteSt, setPacoteSt] = useState<string>('checking') // 🚪 09/12: status do pacote do campeão (fim automático da copa)

  // step = revelações FEITAS (GR = rodadas de grupo): 1..GR rodadas de grupo ·
  // GR+1 sorteio · GR+2 oitavas · GR+3 quartas · GR+4 semis · GR+5 final ·
  // GR+6 cerimônia (jogo único e oitavas desde 19/09 — os números moram em
  // `copa-passos.ts`, junto com a cópia que o relógio da sala usa no banco).
  const GR = GROUP_ROUNDS
  const { SORTEIO, OITAVAS, QUARTAS, SEMI, FINAL, FIM } = PASSO_COPA
  // 🇪🇺 31/10: Copa de 16 (Euro) não tem oitavas — o passo das oitavas é pulado (na sala, o relógio do banco pula junto)
  const semOit = copaSemOitavas(entrants.length)
  const comp: 'mundo' | 'euro' | 'america' = euro === 16 ? 'america' : euro ? 'euro' : 'mundo' // 🌎 19/11: 16 = Copa América
  const synced = privateOnline ? online?.clock : undefined
  const [localStep, setStep] = useState(() => Math.max(0, Math.min(passoInicial ?? 0, PASSO_COPA.FIM - 1))) // ⏯️ 21/10: reabriu, continua da fase em que parou
  const [localLiveDone, setLiveDone] = useState(true)
  const [localRoundKey, setRoundKey] = useState(0)
  const step = synced ? synced.row?.step ?? 0 : localStep
  const assistido = useCopaJogoAssistido(`${online?.seasonKey ?? seed}:${step}`)
  const liveDone = synced ? !!synced.row && !synced.row.running : localLiveDone
  const roundKey = synced ? step : localRoundKey
  const LIVE = passoRodaBola // os passos que rodam bola (jogo único desde 19/09) moram em copa-passos.ts
  // ⏯️ 21/10: a carreira grava a última fase VISTA (jogo rolando que não terminou = a fase de antes, pra ver o jogo de novo do
  // apito). Só enquanto a Copa está carimbada — quando acaba, o carimbo some e não sobra nada.
  useEffect(() => {
    if (online) return
    const visto = liveDone || !LIVE(step) ? step : step - 1
    const cur = loadCopaSave(seed)
    if (!cur?.emAndamento || cur.emAndamento.season !== seasonNo || cur.emAndamento.passo === visto) return
    saveCopaSave(seed, { ...cur, emAndamento: { ...cur.emAndamento, passo: visto } })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [step, liveDone])
  // 🏟️ AMBIENTE DE ESTÁDIO enquanto a Copa do Mundo roda. Ela ficou de fora do som
  // de 18/09 e ninguém tinha notado — a tela é própria, não é a da liga. O Diego
  // pediu o som em *"qualquer modo também"*, e uma final de Copa muda era o avesso
  // disso. Para ao sair da tela, como em todas as outras.
  useEffect(() => { startCrowd(); return () => stopCrowd() }, [])
  // 📣 E APITA EM TODA PARTIDA: Copa do Mundo é copa (*"quando for copa"*), da
  // primeira rodada de grupo até a final. Fora dos jogos (sorteio, cerimônia) o
  // `LIVE` é falso e nada apita.
  useApitoDeLargada('copa-mundo', LIVE(step) ? roundKey : null, true)
  const gRound = Math.min(GR, step)
  const shownRounds = step <= GR && !liveDone ? Math.max(0, gRound - 1) : gRound // tabela/resultados só DEPOIS do apito
  // 🥉 a briga dos terceiros, com o que JÁ apitou (a rodada rolando não entra — zero spoiler)
  const terceirosAgora = useMemo(() => melhoresTerceiros(world.groups, shownRounds), [world, shownRounds])
  const done = step >= FIM
  // 🐛 (07/08, relato de jogador via Diego): "pulei a final, ganhei, mas não veio
  // carta nem troféu". Causa: prêmio/carta só gravavam em `done` (depois do
  // clique EXTRA na "🎉 Cerimônia", que vem DEPOIS da final). O "Pular" na
  // final é 2 toques (1º só corta a animação, mostra o placar; 2º avança) —
  // quem parava no 1º toque (viu que ganhou, achou que acabou) nunca chegava
  // no `done` e o prêmio ficava só "quase". Agora o prêmio conta assim que o
  // placar da FINAL aparece na tela — sem depender do clique da cerimônia.
  const finalSeen = step >= FINAL && liveDone
  const myIdx = entrants.findIndex(isYouE)
  const nm = (i: number) => privateVisual ? entrants[i].pais : `${flagOf(entrants[i].pais)} ${entrants[i].pais}`
  const club = (i: number) => entrants[i].club
  const owner = (i: number) => online ? club(i) : undefined
  const isYou = (i: number) => entrants[i].you

  // 🎮 ritmo IGUAL à liga: AUTO por padrão (a Copa anda sozinha); quem tem o
  // Modo Manual usa os MESMOS controles (🐢/⚡ · pular · próxima fase); quem não
  // tem vê o cadeado do APOIE. Mesma preferência salva (useSimMode) da carreira.
  const hasManual = useHasManual()
  const [manualPref, toggleManual] = useSimMode()
  const manual = synced ? synced.row?.manual ?? false : hasManual && manualPref
  const [speed, setSpeed] = useState(1)
  // ⏱️ 9s é o ROUND_MS da liga. Na COPA DA SALA a rodada mostra VÁRIOS jogos ao
  // mesmo tempo (3 por grupo), e o Diego pegou isso jogando com a turma: *"o
  // tempo tá muito rápido dos jogos da Copa"*. Com 4 grupos rolando juntos não
  // dá tempo de ler nada em 9s — na sala a rodada respira 14s. O controle de
  // velocidade continua ali pra quem quiser correr (ou ir mais devagar ainda).
  // ⏱️ +1s SÓ NO AUTO (15/09, Diego: *"aumente p 1s a simulação dos jogos das Copas nos
  // jogos rolando no modo auto… nos modos online e no off-line do modo carreira"*) —
  // a MESMA regra que a partida da liga segue desde 13/09. No manual quem manda no ritmo
  // é o 🐢/⏩ do técnico. Na sala com relógio sincronizado quem soma o segundo é o banco
  // (`esc_copa_preview_clock`), pra todo mundo ver o mesmo minuto.
  // 🔁 19/09: 15s online / 10s offline (eram 14/9) — o +1s que ele pediu pra TODAS as
// copas. ⚠️ No ONLINE SINCRONIZADO quem manda é `synced.row.duration_ms`, que vem do
// BANCO (`esc_copa_clock_preview`): lá o segundo só entra rodando o SQL de
// `docs/sql/online-copa-clock-mais-1s.sql`. Sem isso, a sala sincronizada segue em 14s.
  // ⏱️ 13/10 (Diego: *"aumente mais 1s em cada jogo da copa"*): sala 16s (o banco manda — `docs/sql/online-copa-clock-16s.sql`;
  // o número daqui só vale sem relógio sincronizado). Carreira segue em 10s.
  const c2d = useCampo2DLigado() // 📺 Campo 2D: o jogo dura 1:30 (sala sincronizada: quem manda ainda é o relógio do banco)
  const vel2dCopa = useVel2DAqui() // ⏩📺 06/11: velocidade ABSOLUTA — 2D offline = a marcha guardada (2×) · sala = 3× ou a do dono (o banco manda quando tem relógio)
  const roundMs = synced?.row?.duration_ms ?? (c2d ? dur2DDaVel(vel2dCopa) : Math.round(((online ? 16000 : 10000) + (manual ? 0 : COPA_AUTO_EXTRA_MS)) / speed))
  // 🥅 BUG DA FINAL (Diego 13/10: *"os pênaltis da Copa do Mundo deram bug na final, não apareceu todas as cobranças"*).
  // A disputa só entrava na tela em `liveDone` — que é DEPOIS de `duration + extra`, e o `extra` era justamente o tempo
  // reservado pra disputa. Ou seja: a reserva passava em branco, a disputa começava no fim dela e a cerimônia (1,6s
  // depois) cortava as cobranças no meio. Nas outras fases a abertura escondia o erro (5–10s de respiro). Agora a disputa
  // entra quando o relógio bate 93' (ainda dentro do `extra`), e como o `extra` cobre a disputa inteira, quando `liveDone` chega ela já
  // acabou: o "avança"/placar dos pênaltis não precisa mais esperar nada (`sobraPens` = 0).
  const sobraPens = (_pen: [number, number], _lento: boolean) => 0

  const localLiveMin = useLiveMin(roundKey, roundMs, liveDone)
  const liveMin = synced ? synced.row ? clockMinute(synced.row, synced.now) : 0 : localLiveMin
  // 🐛 TOQUE DUPLO (bug reportado 04/08: "apertei 2× e a partida voltou"): antes
  // estas funções liam o `step` da renderização (`const s = step + 1`). Dois
  // toques rápidos liam o MESMO número: o 2º não avançava fase nenhuma, mas
  // ainda reiniciava o relógio (roundKey) — e o jogo parecia VOLTAR do zero.
  // Agora o passo é calculado DENTRO do setState (sempre o valor mais novo) e o
  // relógio só reinicia quando a fase realmente mudou.
  const avanca = (jaResolvida: boolean) => {
    if (synced) { if (synced.isHost) void synced.command('next'); return }
    setStep(atual => {
      const s = atual + 1 === OITAVAS && semOit ? QUARTAS : atual + 1
      if (LIVE(s)) { setRoundKey(k => k + 1); setLiveDone(jaResolvida) }
      return s
    })
  }
  // 🎬 TÚNEL DA FINAL NA CARREIRA (24/10, Diego: *"túnel da final e festa são todas as copas"*): quando a SUA seleção está na final,
  // o toque (ou o automático) que leva pra final abre o túnel em tela cheia por 4s ANTES da bola rolar — o relógio da final só
  // começa quando ele fecha (no toque ou no fim da contagem). 1x por edição. Na sala o túnel já existe (é a abertura da fase).
  const tunelMundoKey = `esc-tunel-mundo-car-${seed}-${seasonNo}`
  const [tunelMundo, setTunelMundo] = useState<number | null>(null)
  const tunelMundoPendente = () => { if (synced || online || !(isYou(world.final.h) || isYou(world.final.a))) return false; try { return sessionStorage.getItem(tunelMundoKey) !== '1' } catch { return true } }
  const fechaTunelMundo = () => { setTunelMundo(null); try { sessionStorage.setItem(tunelMundoKey, '1') } catch { /* segue */ } ; avanca(false) }
  useEffect(() => {
    if (tunelMundo == null) return
    if (tunelMundo <= 0) { fechaTunelMundo(); return }
    const t = setTimeout(() => setTunelMundo(x => (x == null ? null : x - 1)), 1000)
    return () => clearTimeout(t)
  }, [tunelMundo]) // eslint-disable-line react-hooks/exhaustive-deps
  const next = () => {
    if (tunelMundo != null) return
    if (step + 1 === FINAL && tunelMundoPendente()) { setTunelMundo(4); return }
    avanca(false)
  }
  // ⏭️ pular (só manual): corta a espera — apito na hora; de novo = próxima fase já resolvida
  const skip = () => {
    if (synced) { if (synced.isHost) void synced.command(synced.row?.running ? 'skip' : 'next'); return }
    if (!liveDone) { setLiveDone(true); return } // 1º toque: só adianta o apito
    avanca(true)
  }
  // relógio da rodada: ritmo da liga (ajustado pela velocidade do manual) +
  // tempo dos pênaltis dos confrontos VISÍVEIS ao vivo — suspense completo.
  useEffect(() => {
    if (synced || liveDone) return
    let extra = 700
    // ⏱️ 11/09 (Diego: *"tem sessão de pênaltis que mal começa e não deixa
    // terminar, principalmente nas fases finais"*): a espera contava SÓ a
    // disputa do SEU confronto (`isYou`). Só que no mata-mata a tela mostra
    // TODOS os confrontos da fase — então, quando quem batia pênalti era outro,
    // a fase virava no meio da animação e a disputa morria pela metade. Agora a
    // espera cobre a disputa mais longa da fase, seja de quem for.
    const penMs = (t: KoTie) => t.pen ? pensRevealDelay(t.pen, koTemGente(entrants, t)) * 1000 : 0
    if (step === OITAVAS) extra += Math.max(0, ...world.r16.map(penMs)) // oitavas (jogo único)
    if (step === QUARTAS) extra += Math.max(0, ...world.qf.map(penMs)) // quartas (jogo único)
    if (step === SEMI) extra += Math.max(0, ...world.sf.map(penMs)) // semis (jogo único)
    if (step === FINAL && world.final.pen) extra += pensRevealDelay(world.final.pen, koTemGente(entrants, world.final)) * 1000 // final
    // 🥅 07/11 (Diego: *"o jogo não pode acabar antes dos pênaltis"*): se a disputa do campinho ainda está rolando (aparelho
    // lento, aba que voltou), o apito da fase espera a última cobrança aparecer — no máximo 30 s a mais, pra nunca prender a Copa
    const due = Date.now() + roundMs + extra
    let t: ReturnType<typeof setTimeout>
    const tenta = () => { if (disputaRolandoNaTela() && Date.now() < due + 30000) t = setTimeout(tenta, 250); else setLiveDone(true) }
    t = setTimeout(tenta, roundMs + extra)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roundKey, !!synced])
  // 🔁 MODO AUTO (padrão, igual à liga): a Copa anda sozinha fase a fase —
  // pequena pausa pós-apito pra ler o resultado, e segue o baile.
  useEffect(() => {
    if (synced || done || manual || !liveDone) return
    // 🎬 na SALA (online) o próximo passo que roda bola espera a abertura (5s); a carreira segue como sempre
    const t = setTimeout(next, online ? respiroAntes(LIVE(step + 1), step, passoComResumo(step + 1)) : step === 0 ? 500 : 1600)
    return () => clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [liveDone, step, manual, done, !!synced])

  // persiste os prêmios UMA vez — assim que o placar da FINAL aparece (não
  // precisa esperar o clique extra da cerimônia — ver comentário no `finalSeen`).
  // 🛡️ 15/08: a edição já estava GRAVADA antes desta partida? Então este
  // torneio é uma re-jogada e não vale — a tela precisa dizer isso na cara, e
  // NUNCA prometer título/prêmio (era o caso do leodiniz85).
  const [jaGravada, setJaGravada] = useState(false)
  useEffect(() => {
    if (!finalSeen) return
    // 🌍 COPA ONLINE — O TÍTULO VALE (Diego 31/08: *"todo título deve valer
    // sempre... e também estante, ranking, tudo igual. Carta também"*). Então ela
    // grava o MESMO que qualquer título do jogo: linha em `esc_results` (é de lá
    // que sai o Rank e o Salão) e a carta do campeão logo abaixo.
    // Cada aparelho grava só o SEU: quem ganhou escreve a própria linha, e a
    // `season_key` (que carrega a sala + a semente daquela Copa) deduplica — dá
    // pra jogar Copa atrás de Copa na mesma sala sem uma apagar a outra.
    // ⚠️ O QUE ELA CONTINUA NÃO FAZENDO: moeda de clube (a sala não tem caixa) e
    // o mural da CARREIRA (`onMural`/localStorage). O mural é da carreira, e
    // misturar sala com carreira foi bug em 17/08 — não volta.
    if (online) {
      const cOn = world.final.champion
      online.aoCampeao?.(entrants[cOn].club, entrants[cOn].pais)
      if (isYou(cOn)) {
        ;(async () => {
          try {
            const { data: { user } } = await supabase.auth.getUser()
            if (!user) return
            const displayName = stripEmoji((user.user_metadata?.display_name as string | undefined) ?? user.email?.split('@')[0] ?? 'Técnico')
            await resilientWrite({ table: 'esc_results', onConflict: 'user_id,season_key', row: {
              user_id: user.id, display_name: displayName,
              mode: 'online', season_key: online.seasonKey,
              champion: true, top_scorer: false, goals: 0,
            } })
          } catch { /* nunca trava a Copa */ }
        })()
      }
      return
    }
    const cur = loadCopaSave(seed) ?? save
    if (cur.played.includes(seasonNo)) { setJaGravada(true); return }
    const c = world.final.champion
    // 🧯 CREDITA ANTES de marcar "já joguei" (bug 10/08): se o app fechar entre os
    // dois, o prêmio não some — o reducer é idempotente por temporada, então
    // re-disparar no reload não dobra. A ordem inversa (played antes) fazia as
    // 100 moedas se perderem pra sempre.
    // 💰 prêmio POR PARTICIPAÇÃO (Diego 11/08): campeão 100 · vice 70 · semi 50 ·
    // quartas 32 · oitavas 20 (degrau novo, 19/09, com as oitavas) · fase de grupos
    // 10. Todo mundo que jogou leva algo (só solo — no online o caixa é do host).
    // O TÍTULO/estrela continua só do campeão (abaixo).
    const cmPrize = myIdx < 0 ? 0
      : world.final.champion === myIdx ? 100
      : (world.final.h === myIdx || world.final.a === myIdx) ? 70
      : world.sf.some(t => t.h === myIdx || t.a === myIdx) ? 50
      : world.qf.some(t => t.h === myIdx || t.a === myIdx) ? 32
      : world.r16.some(t => t.h === myIdx || t.a === myIdx) ? 20
      : 10
    if (cmPrize > 0) onPrize?.(cmPrize)
    // 🕴️🥇 ARTILHEIRO DA COPA paga comissão pro agente — artilheiro de QUALQUER
    // competição vale 1 🪙 (Diego, 20/09). Quem filtra se o cara é cliente (e se
    // está na ATIVA) é o motor; aqui só entregamos o nome e os gols. Cai na mesma
    // trava de "já joguei" que guarda o prêmio, então não paga duas vezes.
    const artilheiro = artilhariaDaCopa(world)[0]
    if (artilheiro && artilheiro.goals > 0) onArtilheiro?.(artilheiro.name, artilheiro.goals, !!entrants[artilheiro.team]?.you) // 3º: jogou pela SUA seleção (prêmio de 30 🪙, 17/10)
    // ⚽🅰️ os números de cada carta vão pra carreira ANTES do "já joguei" (mesma
    // ordem do prêmio): fechou o app no meio, a próxima abertura manda de novo e o
    // reducer grava 1x por temporada.
    onStats?.(estatisticasDaCopa(world, entrants))
    const novaEntrada = { season: seasonNo, selecao: entrants[c].pais, campeao: entrants[c].club, voce: isYou(c) }
    // (emAndamento: limpa o carimbo anti-F5 — o torneio desta temporada acabou de verdade)
    saveCopaSave(seed, { ...cur, played: [...cur.played, seasonNo], mural: [...cur.mural, novaEntrada], emAndamento: null })
    onMural?.([novaEntrada]) // 🌍 espelha a conquista NOVA pro save (nuvem) na hora, sem esperar reabrir a tela
    // 🏆 REGRA DO DIEGO (04/08): campeão do MUNDO também é TÍTULO no ranking
    // Carreira — grava a linha co:solo…:copamundo (mesmo padrão da liga/Copa).
    // 🔒 09/08: só carreira NOVA (agenciaOn) conta pro ranking — mesma regra da
    // liga/Copa Legends. A carta continua garantida pra qualquer carreira.
    if (isYou(c) && agenciaOn) {
      ;(async () => {
        try {
          const { data: { user } } = await supabase.auth.getUser()
          if (!user) return
          const displayName = stripEmoji((user.user_metadata?.display_name as string | undefined) ?? user.email?.split('@')[0] ?? 'Técnico')
          await resilientWrite({ table: 'esc_results', onConflict: 'user_id,season_key', row: {
            user_id: user.id, display_name: displayName,
            mode: 'cpu', season_key: `co:solo${seed}:${seasonNo}:copamundo`,
            champion: true, top_scorer: false, goals: 0,
          } })
        } catch { /* nunca trava a Copa */ }
      })()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finalSeen])

  const nextLabel = !liveDone ? tr('⏳ Deixa o jogo acabar…', '⏳ Let the game finish…') : step < GR ? `${tr('▶️ Rodada', '▶️ Round')} ${step + 1} ${tr('de', 'of')} ${GR}` : step === GR ? tr('🎲 Sortear o mata-mata', '🎲 Draw the knockouts') : step === SORTEIO ? (semOit ? tr('▶️ Jogar as quartas', '▶️ Play the quarter-finals') : tr('▶️ Jogar as oitavas', '▶️ Play the round of 16')) : step === OITAVAS ? tr('▶️ Jogar as quartas', '▶️ Play the quarter-finals') : step === QUARTAS ? tr('▶️ Jogar as semifinais', '▶️ Play the semi-finals') : step === SEMI ? tr('🏆 A GRANDE FINAL', '🏆 THE GRAND FINAL') : tr('🎉 Cerimônia', '🎉 Ceremony')

  // 🎮 NO ONLINE, O CONTROLE FICA COLADO NO JOGO — nunca depois das tabelas.
  // A Copa do Mundo é um modal próprio, por isso não herdava a ordem da Liga e
  // MANUAL/AUTO terminava no rodapé. O relógio sincronizado continua o mesmo.
  const onlineWorldControls = privateOnline && !done ? (
    <section className={ownerVisual?'ov3-clock-controls':'ll27-world-controls ll31-tournament-controls'} aria-label="Ritmo da Copa">
      {!synced ? <p>{tr('Conectando ao ritmo da sala…', 'Connecting to the room\'s pace…')}</p> : <>
        {synced.error && <p role="status">{synced.error}</p>}
        {!synced.row ? <p>{tr('Conectando ao ritmo da sala…', 'Connecting to the room\'s pace…')}</p> : ownerVisual&&synced.isHost ? <OwnerPlayback manual={manual} onToggle={()=>void synced.command(manual?'auto':'manual')} speed={c2d?vel2dBanco(true,synced.row.vel2d):synced.row.speed} onSpeed={v=>void synced.command(c2d?'vel2d':'speed',v)} opts={c2d?VEL2D_SALA_OPTS:undefined} canNext={liveDone&&!synced.busy} onNext={next} onSkip={skip} nextLabel={nextLabel} busy={synced.busy} speedDisabled={synced.row.running} allowAutoSpeed/> : synced.isHost ? <>
          <div className="ll27-world-rhythm">
            <button className={manual ? 'selected' : ''} disabled={synced.busy} onClick={()=>void synced.command('manual')}>MANUAL</button>
            <button className={!manual ? 'selected' : ''} disabled={synced.busy} onClick={()=>void synced.command('auto')}>AUTO</button>
            <select aria-label={tr('Velocidade da Copa', 'Cup speed')} value={c2d ? vel2dBanco(true, synced.row.vel2d) : synced.row.speed} disabled={synced.busy || synced.row.running} onChange={e=>void synced.command(c2d ? 'vel2d' : 'speed',Number(e.target.value))}>
              {c2d ? VEL2D_SALA_OPTS.map(o => <option key={o.v} value={o.v}>{tr(o.pt, o.en)}</option>) /* ⏩📺 06/11: no 2D a marcha é absoluta (o banco: `docs/sql/campo2d-sala-2-5x.sql`) */
                : <><option value={0.25}>¼×</option><option value={0.5}>½×</option><option value={1}>Normal</option><option value={2}>2×</option><option value={3}>3×</option><option value={4}>4×</option></>}
            </select>
          </div>
          <p>{tr('A velocidade pode mudar entre os jogos. Todos acompanham o ritmo do host.', 'Speed can change between games. Everyone follows the host\'s pace.')}</p>
          {/* 🎮 07/12 (Diego): Próxima/Pular só no MANUAL (ou sala Stream) — no automático o painel não tem botão de pular */}
          <SoNoManual manual={!!synced.row.manual}><div className="ll27-world-rhythm ll31-tournament-actions">
            <button className="primary" disabled={synced.busy || !liveDone} onClick={next}>{nextLabel}</button>
            <button disabled={synced.busy} onClick={skip}>{tr('PULAR', 'SKIP')}</button>
          </div></SoNoManual>
        </> : <p>{tr('Ritmo da sala', 'Room pace')}: {manual ? 'manual' : tr('automático', 'auto')} · {c2d ? vel2dBanco(manual, synced.row.vel2d) : synced.row.speed}× · {tr('controlado pelo host', 'controlled by the host')}</p>}
      </>}
      {synced?.row && <TrocaCampo2DSala />}{/* 📺⚡ o dono troca 2D ↔ rápido: vale do próximo passo da Copa (só aparece pro dono) */}
      <button className="ll31-back-room" onClick={onClose}>{tr('VOLTAR À SALA', 'BACK TO THE ROOM')}</button>
    </section>
  ) : null

  // 🥅 07/11 (Diego: "em qualquer competição… a disputa tem que ser no campinho"): com o 📺 2D, a disputa de pênaltis do jogo
  // grande acontece no campinho. Sai SÓ do resultado guardado (placar + nomes → a mesma sequência das bolinhas): todo aparelho da
  // sala vê igual. A cena cabe no tempo que o passo já segura pra disputa (`pensRevealDelay`, o mesmo número do relógio do banco).
  const cfgPen2D = (t: { h: number; a: number; pen?: [number, number] | null; g1?: [number, number] }): ConfigPenaltisCampo | undefined => c2d && t.pen ? {
    id: `mundo:${entrants.length}:${t.h}:${t.a}:${(t.g1 ?? []).join('x')}`, pens: t.pen, aName: entrants[t.h].pais, bName: entrants[t.a].pais,
    aSquad: entrants[t.h].xi, bSquad: entrants[t.a].xi, orcamento: pensRevealDelay(t.pen, koTemGente(entrants, t)),
  } : undefined
  // cartão AO VIVO (o mesmo LiveScoreCard da liga/copa — relógio, GOOOL, bump)
  const live = (h: number, a: number, ev: ScoreGoal[], m2e?: EntradaM2, pen?: CupPenaltyPresentation, escolhido = false) => (
    <div style={{ marginBottom: 8 }}>
      <LiveScoreCard broadcastTransition={cupPilot&&!escolhido?aberturaMundo:undefined} penaltyPanel={pen?.panel} neutro={!isYou(h)&&!isYou(a)} disputaPenaltis={pen?.sessao} estadoPenaltis={pen?.estado} enhancedOnline={privateVisual} displayMinute={synced ? liveMin : undefined} homeName={nm(h)} awayName={nm(a)} homeColor={c2d ? paisColor(entrants[h].pais) : GREEN} awayColor={c2d ? paisColor(entrants[a].pais) : RED} /* 🌍 no 2D cada seleção com a cor dela (Diego 21/10) */
        homeOwner={owner(h)} awayOwner={owner(a)}
        homeEmblem={privateVisual ? <NationalCrest country={entrants[h].pais} size={58} /> : undefined}
        awayEmblem={privateVisual ? <NationalCrest country={entrants[a].pais} size={58} /> : undefined}
        youIsHome={h === myIdx} goals={ev} roundKey={roundKey} roundMs={roundMs} finished={liveDone}
        footTint={{ bg: '#FFF3C2', border: '#f0d98a', holo: 0.5 }} elencos={{ casa: entrants[h].xi, fora: entrants[a].xi, fCasa: entrants[h].form, fFora: entrants[a].form, m2: m2e }} />
    </div>
  )
  // linha compacta de confronto resolvido (ida+volta+pênaltis) — só pós-apito.
  // 🚫 winDelay > 0 (SÓ o seu confronto que foi pra pênaltis): segura o placar dos
  // pênaltis + o "avança" até a última cobrança pipocar na disputa animada de cima
  // — senão o chaveamento entregava quem passou antes de você ver a decisão.
  // 🏆 JOGO ÚNICO (19/09): o confronto resolvido é UMA partida + pênaltis. O
  // `showVolta`/agregado saiu junto com a volta.
  const tieRow = (t: KoTie, showPens = true, winDelay = 0) => {
    const mine = isYou(t.h) || isYou(t.a)
    const fH = { bg: paisColor(entrants[t.h].pais), ink: _inkFor(paisColor(entrants[t.h].pais)), holo: 0, mark: '' } as CopaFill
    const fA = { bg: paisColor(entrants[t.a].pais), ink: _inkFor(paisColor(entrants[t.a].pais)), holo: 0, mark: '' } as CopaFill
    const g = t.g1 ?? [0, 0]
    if (privateVisual) {
      return <CompetitionMatch showOwners goals={t.ev1} home={entrants[t.h].pais} away={entrants[t.a].pais} homeOwner={owner(t.h)} awayOwner={owner(t.a)} homeCrest={<NationalCrest country={entrants[t.h].pais} size={26} />} awayCrest={<NationalCrest country={entrants[t.a].pais} size={26} />} homeScore={g[0]} awayScore={g[1]} mine={mine} status={tr('ENCERRADO · JOGO ÚNICO', 'FULL TIME · ONE-OFF')} detail={<>{showPens&&t.pen?(mine?<Penaltis2D config={cfgPen2D(t)} ativo>{pc=><PensShootout campo={pc.estado} compactOnline pens={t.pen!} aName={entrants[t.h].pais} bName={entrants[t.a].pais} aSquad={entrants[t.h].xi} bSquad={entrants[t.a].xi} lento={koTemGente(entrants, t)} aCrest={<NationalCrest country={entrants[t.h].pais} size={20}/>} bCrest={<NationalCrest country={entrants[t.a].pais} size={20}/>}/>}</Penaltis2D>:<PensShootout compactOnline pens={t.pen} aName={entrants[t.h].pais} bName={entrants[t.a].pais} aSquad={entrants[t.h].xi} bSquad={entrants[t.a].xi} lento={koTemGente(entrants, t)} aCrest={<NationalCrest country={entrants[t.h].pais} size={20}/>} bCrest={<NationalCrest country={entrants[t.a].pais} size={20}/>}/>):null}<span style={winDelay>0?{opacity:0,animation:`cmWinPop .2s ease ${winDelay}s forwards`}:undefined}>{showPens&&t.pen?`${tr('Pênaltis', 'Penalties')} ${t.pen[0]} × ${t.pen[1]} · `:''}{t.winner!=null?<b>{nm(t.winner)} {tr('avança', 'advances')}</b>:''}</span></>} />
    }
    return (
      <div style={{ position: 'relative', overflow: 'hidden', border: `2px solid ${mine ? GOLD : '#000'}`, borderRadius: 12, boxShadow: `2px 2px 0 0 #000`, margin: '5px 0', fontSize: 11, fontWeight: mine ? 900 : 700 }}>
        {/* 🎨 faixa branca no meio com o placar (Diego 11/08) — mesmo padrão das
            outras 2 copas: cor cheia só nas laterais, placar em cima do branco. */}
        <div style={{ position: 'relative', display: 'flex', alignItems: 'stretch', overflow: 'hidden', borderTopLeftRadius: 9, borderTopRightRadius: 9 }}>
          <div style={{ flex: 1, minWidth: 0, background: fH.bg, color: fH.ink, padding: '5px 8px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nm(t.h)}</div>
          <div style={{ flex: 'none', background: '#fff', color: INK, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '3px 9px', fontWeight: 900 }}>{g[0]}×{g[1]}</div>
          <div style={{ flex: 1, minWidth: 0, background: fA.bg, color: fA.ink, padding: '5px 8px', textAlign: 'right', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{nm(t.a)}</div>
        </div>
        <div style={{ padding: '3px 8px 5px', textAlign: 'center', color: INK }}>
          {winDelay > 0 && <style>{'@keyframes cmWinPop{from{opacity:0}to{opacity:1}}'}</style>}
          <span style={winDelay > 0 ? { opacity: 0, animation: `cmWinPop .35s ease ${winDelay.toFixed(2)}s forwards` } : undefined}>{showPens && t.pen ? `${tr('pênaltis', 'penalties')} ${t.pen[0]}×${t.pen[1]} → ` : ''}<b style={{ color: '#1B7A3D' }}>{nm(t.winner!)} {tr('avança', 'advances')}</b></span>
        </div>
      </div>
    )
  }
  // ─── 📊 A TABELA DO GRUPO EM COLUNAS DE VERDADE (Diego 19/09) ───────────────
  // *"tá faltando organizar melhor os pts, vitória e saldo"* — era "6pt 2V +3"
  // corrido, sem cabeçalho. Agora: colunas fixas com PTS · V · SG · GP em cima.
  // *"qual a cor do usuário, amarela? e também é amarela o 3º melhor?"* — era, e
  // brigavam. A cor da LINHA agora é só a zona (verde = classifica · amarelo = 3º
  // entre os melhores); VOCÊ é o contorno ROXO + selo "VOCÊ", a mesma linguagem do
  // "SEU JOGO" (`ll26-fixture-mine`). Nunca mais dourado disputando com amarelo.
  const COLS = '16px 26px minmax(0,1fr) 34px 26px 34px 30px'
  const cabecalhoTabela = () => (
    <div style={{ display: 'grid', gridTemplateColumns: COLS, alignItems: 'center', gap: 6, padding: '0 6px 3px 10px', ...OSWALD, fontWeight: 700, fontSize: 9.5, letterSpacing: .5, color: privateVisual ? 'rgba(0,0,0,.5)' : 'rgba(255,255,255,.5)' }}>
      <span>#</span><span /><span>{tr('SELEÇÃO', 'TEAM')}</span><span style={{ textAlign: 'right' }}>PTS</span><span style={{ textAlign: 'right' }}>{tr('V', 'W')}</span><span style={{ textAlign: 'right' }}>{tr('SG', 'GD')}</span><span style={{ textAlign: 'right' }}>{tr('GP', 'GF')}</span>
    </div>
  )
  const linhaTabela = (r: { t: number; pts: number; w: number; sg: number; gp: number }, i: number, zona: 'verde' | 'amarelo' | null, nota?: string) => {
    const eu = isYou(r.t)
    const fundo = zona === 'verde' ? (privateVisual ? '#D8F0DE' : 'rgba(27,122,61,.35)') : zona === 'amarelo' ? (privateVisual ? '#FFF1BF' : 'rgba(255,196,0,.22)') : 'transparent'
    const barra = zona === 'verde' ? GREEN : zona === 'amarelo' ? GOLD : 'transparent'
    return (
      <div key={r.t} style={{ display: 'grid', gridTemplateColumns: COLS, alignItems: 'center', gap: 6, fontSize: 10.5, fontWeight: eu ? 900 : 600, background: fundo, borderLeft: `4px solid ${barra}`, outline: eu ? '2.5px solid #7C3AED' : undefined, outlineOffset: -2, borderRadius: 8, padding: '4px 6px', marginBottom: 3 }}>
        <span style={{ color: 'rgba(255,255,255,.4)' }}>{i + 1}</span>
        {privateVisual ? <NationalCrest country={entrants[r.t].pais} size={24} /> : <span style={{ width: 10, height: 10, borderRadius: 3, background: paisColor(entrants[r.t].pais), border: '1px solid rgba(255,255,255,.35)' }} />}
        <span style={{ color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{nm(r.t)}{eu && <em style={{ ...OSWALD, fontStyle: 'normal', fontWeight: 900, fontSize: 8.5, background: '#7C3AED', color: '#fff', borderRadius: 5, padding: '1px 5px', marginLeft: 5, verticalAlign: 'middle', display: 'inline-block' }}>{tr('VOCÊ', 'YOU')}</em>}{nota ? <span style={{ color: 'rgba(255,255,255,.4)', fontSize: 8.5 }}> · {nota}</span> : online ? <span style={{ color: 'rgba(255,255,255,.4)', fontSize: 8.5 }}> · {club(r.t)}</span> : null}</span>
        <span style={{ fontWeight: 900, color: '#fff', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.pts}</span>
        <span style={{ color: 'rgba(255,255,255,.7)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.w}</span>
        <span style={{ color: 'rgba(255,255,255,.7)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.sg > 0 ? '+' : ''}{r.sg}</span>
        <span style={{ color: 'rgba(255,255,255,.7)', textAlign: 'right', fontVariantNumeric: 'tabular-nums' }}>{r.gp}</span>
      </div>
    )
  }
  // O confronto em destaque usa o minuto da sala e a mesma apresentação da partida própria.
  const mostraConfronto = (t: KoTie) => {
    const neutro = !!online && !isYou(t.h) && !isYou(t.a)
    const resultado = neutro && liveDone
    return <Penaltis2D key={`${step}:${t.h}:${t.a}`} config={cfgPen2D(t)} ativo={liveMin >= 93 && !!t.pen && !resultado} somenteVisual={neutro}>{pc => <div>
      {live(t.h, t.a, t.ev1!, t.m2, pc)}
      {liveMin >= 93 && t.pen && (
        <div style={{ ...box('#fff'), padding: 8, marginBottom: 8, borderRadius: 12, boxShadow: `3px 3px 0 0 ${INK}` }}>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 11, margin: '0 0 4px', textAlign: 'center' }}>🥅 {t.g1![0]}×{t.g1![1]} {tr('NO TEMPO NORMAL — DECISÃO NOS PÊNALTIS', 'AFTER 90 MINUTES — DECIDED ON PENALTIES')}</p>
          <PensShootout pronto={resultado} campo={pc.estado} compactOnline={privateVisual} aCrest={<NationalCrest country={entrants[t.h].pais} size={20}/>} bCrest={<NationalCrest country={entrants[t.a].pais} size={20}/>} pens={t.pen} aName={entrants[t.h].pais} bName={entrants[t.a].pais} aSquad={entrants[t.h].xi} bSquad={entrants[t.a].xi} lento={koTemGente(entrants, t)} colorOf={paisColor} />
        </div>
      )}
    </div>}</Penaltis2D>
  }

  // 🎬 ABERTURA DA RODADA (Diego 13/10, só na SALA): bola parada e o próximo passo roda bola → o palco mostra o
  // caminho da Copa + os confrontos que vêm (bandeira×bandeira, o seu em destaque) + a contagem. Some ao rolar.
  const proxPasso = step + 1 === OITAVAS && semOit ? QUARTAS : step + 1 // 🇪🇺 Copa de 16: depois do sorteio vêm as quartas
  const aberturaMundo = online && privateVisual && liveDone && !done && LIVE(proxPasso) ? (() => {
    const jogosProx: { h: number; a: number }[] = proxPasso <= GR ? world.groups.flatMap(g => g.matches[proxPasso - 1] ?? [])
      : proxPasso === OITAVAS ? world.r16 : proxPasso === QUARTAS ? world.qf : proxPasso === SEMI ? world.sf : [world.final]
    const minhaEm = (js: { h: number; a: number }[]) => js.some(j => isYou(j.h) || isYou(j.a))
    const ordem: { label: string; passos: number[]; jogos: { h: number; a: number }[] }[] = [
      { label: tr('GRUPOS', 'GROUPS'), passos: Array.from({ length: GR }, (_, i) => i + 1), jogos: world.groups.flatMap(g => g.matches.flat()) },
      ...(semOit ? [] : [{ label: tr('OITAVAS', 'R16'), passos: [OITAVAS], jogos: world.r16 }]), { label: tr('QUARTAS', 'QF'), passos: [QUARTAS], jogos: world.qf },
      { label: 'SEMI', passos: [SEMI], jogos: world.sf }, { label: 'FINAL', passos: [FINAL], jogos: [world.final] },
    ]
    const idxOn = ordem.findIndex(o => o.passos.includes(proxPasso))
    const fases: AberturaFase[] = ordem.map((o, i) => ({ label: i === 0 && proxPasso <= GR ? `${o.label} ${proxPasso}/${GR}` : o.label, estado: i < idxOn ? 'ok' : i === idxOn ? 'on' : '', meu: i <= idxOn && minhaEm(o.jogos) }))
    const meus = jogosProx.filter(j => isYou(j.h) || isYou(j.a)), outros = jogosProx.filter(j => !(isYou(j.h) || isYou(j.a)))
    const lista = [...meus, ...outros.slice(0, 5)]
    const confrontos = lista.map(j => ({ home: entrants[j.h].pais, away: entrants[j.a].pais, mine: isYou(j.h) || isYou(j.a), homeCrest: <NationalCrest country={entrants[j.h].pais} size={30} />, awayCrest: <NationalCrest country={entrants[j.a].pais} size={30} /> }))
    const seg = synced?.row ? aberturaSegundos(synced.row, synced.now) : null
    const total = Math.ceil(respiroAntes(true, step, passoComResumo(proxPasso), proxPasso === FINAL) / 1000)
    const espera = synced?.row?.manual ? (synced.isHost ? tr('▶️ Dê a largada nos controles', '▶️ Kick off from the controls') : tr('⏳ O host dá a largada', '⏳ The host kicks off')) : tr('⚽ Já vai rolar…', '⚽ About to kick off…')
    // ✅❌ RESUMO DA FASE (13/10, mockup nº 2): nos 5s antes da abertura de uma fase NOVA do mata-mata, quem passou
    // e quem caiu. Antes das oitavas é o resumo dos GRUPOS (16 passam, o resto cai, em linha corrida).
    if (synced?.row && resumoAberto(synced.row, synced.now)) {
      const sel = (i: number) => ({ nome: entrants[i].pais, crest: <NationalCrest country={entrants[i].pais} size={18} />, meu: isYou(i) })
      const koIni = semOit ? world.qf : world.r16 // 🇪🇺 o 1º mata-mata (quartas na Copa de 16)
      const fechada: KoTie[] | null = proxPasso === QUARTAS && !semOit ? world.r16 : proxPasso === SEMI ? world.qf : proxPasso === FINAL ? world.sf : null
      const passaram = fechada ? fechada.map(t => sel(t.winner ?? t.h)) : koIni.flatMap(t => [sel(t.h), sel(t.a)])
      const dentro = new Set(fechada ? fechada.map(t => t.winner) : koIni.flatMap(t => [t.h, t.a]))
      const cairam = fechada ? fechada.map(t => sel(t.winner === t.h ? t.a : t.h)) : entrants.map((_, i) => i).filter(i => !dentro.has(i)).map(sel)
      const titulo = proxPasso === OITAVAS || (semOit && proxPasso === QUARTAS) ? tr('FASE DE GRUPOS ENCERRADA', 'GROUP STAGE OVER') : proxPasso === QUARTAS ? tr('OITAVAS ENCERRADAS', 'ROUND OF 16 OVER') : proxPasso === SEMI ? tr('QUARTAS ENCERRADAS', 'QUARTER-FINALS OVER') : tr('SEMIFINAIS ENCERRADAS', 'SEMI-FINALS OVER')
      const proxima = proxPasso === OITAVAS ? tr('OITAVAS', 'ROUND OF 16') : proxPasso === QUARTAS ? tr('QUARTAS', 'QUARTER-FINALS') : proxPasso === SEMI ? tr('SEMIFINAIS', 'SEMI-FINALS') : tr('A FINAL', 'THE FINAL')
      return <ResumoFase titulo={titulo} passaram={passaram} cairam={cairam} proxima={proxima} seg={seg} total={total} cor="#2F6FDB" espera={espera} />
    }
    // 🎬 TÚNEL DA FINAL (23/10): a abertura da final vira o túnel na paleta da Copa do Mundo (mesmo relógio)
    if (proxPasso === FINAL) { const f = world.final; return <TunelFinal onibus={!!online} podePular={!!synced?.isHost} comp={comp} seg={seg} total={total} espera={espera} casa={{ nome: entrants[f.h].pais, crest: <NationalCrest country={entrants[f.h].pais} size={92} /> }} fora={{ nome: entrants[f.a].pais, crest: <NationalCrest country={entrants[f.a].pais} size={92} /> }} /> }
    return <AberturaCopa fases={fases} confrontos={confrontos} mais={Math.max(0, jogosProx.length - lista.length)} seg={seg} total={total} cor="#2F6FDB" espera={espera} />
  })() : null
  // 🚪 09/12: fim pronto = copa acabou + festa vista + pacote do campeão aberto (a tela volta sozinha pra sala — football-cup-view)
  const fimPronto = done && festaMundoVista && (!isYou(world.final.champion) || pacoteSt === 'revealed' || pacoteSt === 'noauth')
  if(cupPilot)return <TemaCompCtx.Provider value={comp}><FimCopaCtx.Provider value={fimPronto}><FootballWorldCupView done={done} world={world} entrants={entrants} euro={euro} step={step} minute={liveMin} finished={liveDone} field={c2d} renderMatch={(g,pc,escolhido)=>live(g.h,g.a,g.ev,undefined,pc,escolhido)} transition={aberturaMundo} controls={onlineWorldControls} tactics={online?.taticaSlot} onClose={onClose} tournamentKey={online!.seasonKey} ceremony={<>
    {finalSeen&&isYou(world.final.champion)&&<CardCollectPrompt motivo={euro===16?'Copa América':euro?'Eurocopa':'Copa do Mundo'} seasonKey={online!.seasonKey} origin="online" onStatus={setPacoteSt}/>}
    {done && (online || isYou(world.final.champion)) && !festaMundoVista && <FestaCampeao comp={comp} nome={nm(world.final.champion)} crest={<NationalCrest country={entrants[world.final.champion].pais} size={150} />}
        mascote={ownerVisual?MASCOTES[mascoteKeyDoTime(entrants[world.final.champion].club)??'']:undefined} lendas={ownerVisual?entrants[world.final.champion].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year})):undefined} souCampeao={isYou(world.final.champion)} souVice={isYou(world.final.h) || isYou(world.final.a)} linha={`${tr('final', 'final')}: ${nm(world.final.h)} ${world.final.g[0]}×${world.final.g[1]} ${nm(world.final.a)}`}
        artilheiro={(() => { const r = artilhariaDaCopa(world)[0]; return r && r.goals > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.goals } : null })()}
        garcom={(() => { const r = [...copaStats(world, step, liveDone).assists].sort((x, y) => y.total - x.total || x.name.localeCompare(y.name))[0]; return r && r.total > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.total } : null })()}
        onDone={() => { setFestaMundoVista(true); try { sessionStorage.setItem(festaMundoKey, '1') } catch { /* segue */ } }} />}
    {done&&<OwnerChampionBanner uid={entrants[world.final.champion].uid} title={euro===16?'Copa América':euro?'Eurocopa':'Copa do Mundo'} name={nm(world.final.champion)} crest={<NationalCrest country={entrants[world.final.champion].pais} size={52}/>} trophy={<Trofeu comp={comp} size={160}/>} own={isYou(world.final.champion)} legends={entrants[world.final.champion].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year}))} mascot={MASCOTES[mascoteKeyDoTime(entrants[world.final.champion].club)??'']} line={`${nm(world.final.h)} ${world.final.g[0]} × ${world.final.g[1]} ${nm(world.final.a)}`}/>}
  </>}/></FimCopaCtx.Provider></TemaCompCtx.Provider>
  return (
    <TemaCompCtx.Provider value={online ? comp : null}>
      <AbasSeOnline on={!!online} entrants={entrants} chave={`${online?.seasonKey ?? 'copa'}:${step}`} crest={(i, n) => <NationalCrest country={entrants[i].pais} size={n} />}
        jogosVistos={[...world.groups.flatMap(g => g.matches.slice(0, shownRounds).flat()).map(m => ({ h: m.h, a: m.a, ev: m.ev ?? [] })),
          ...([[world.r16, OITAVAS], [world.qf, QUARTAS], [world.sf, SEMI]] as const).flatMap(([ts, passo]) => step > passo || (step === passo && liveDone) ? ts.map(t => ({ h: t.h, a: t.a, ev: t.ev1 ?? [] })) : []),
          ...(step === FINAL && liveDone || done ? [{ h: world.final.h, a: world.final.a, ev: world.final.ev }] : [])]}>
      {privateVisual ? <CompetitionStage kind={euro === 16 ? 'america' : euro ? 'euro' : 'world'} title={online ? (euro === 16 ? tr('COPA AMÉRICA LEGENDS', 'LEGENDS COPA AMÉRICA') : euro ? tr('EUROCOPA LEGENDS', 'LEGENDS EURO') : tr('COPA DO MUNDO LEGENDS', 'LEGENDS WORLD CUP')) : `${tr('COPA DO MUNDO LEGENDS · TEMPORADA', 'LEGENDS WORLD CUP · SEASON')} ${seasonNo}`} phase={done ? tr('Campeão definido', 'Champion decided') : step <= GR ? tr('Fase de grupos', 'Group stage') : step === SORTEIO ? tr('Sorteio do mata-mata', 'Knockout draw') : step === OITAVAS ? tr('Oitavas de final', 'Round of 16') : step === QUARTAS ? tr('Quartas de final', 'Quarter-finals') : step === SEMI ? tr('Semifinais', 'Semi-finals') : tr('A grande final', 'The grand final')} detail={step <= GR ? `${tr('Rodada', 'Round')} ${Math.max(1, gRound)} ${tr('de', 'of')} ${GR} · ${vagasTerceiros(world.groups.length) > 0 ? tr(`passam os 2 primeiros de cada grupo + os ${vagasTerceiros(world.groups.length)} melhores 3ºs`, `top 2 of each group + the ${vagasTerceiros(world.groups.length)} best 3rd-placed go through`) : tr('passam os 2 primeiros de cada grupo', 'top 2 of each group go through')}` : step === SORTEIO ? (semOit ? tr('Oito seleções classificadas · sorteio livre · jogo único', 'Eight teams through · open draw · one-off ties') : tr('Dezesseis seleções classificadas · sorteio livre · jogo único', 'Sixteen teams through · open draw · one-off ties')) : step <= SEMI ? tr('Jogo único · empate leva aos pênaltis', 'Single match · a draw goes to penalties') : tr('Jogo único · o campeão ganha uma carta', 'Single match · the champion wins a card')} status={!liveDone ? tr('Bola rolando · resultados revelados no ritmo da partida', 'Ball rolling · results revealed at match pace') : done ? tr('Competição encerrada', 'Competition over') : tr('Confira os resultados e a próxima fase', 'Check the results and the next stage')}>{aberturaMundo}</CompetitionStage> : <div className={privateVisual ? 'll25-world-art ll25-cup-heading' : undefined} style={{ position: 'relative', overflow: 'hidden', border: '3px solid #000', borderRadius: 16, boxShadow: '4px 4px 0 0 #000', padding: '16px 12px', marginBottom: 12, textAlign: 'center', background: 'linear-gradient(155deg,#1a1a1a,#0a0a0a 55%,#000)' }}>
        <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: .5, background: 'radial-gradient(circle at 15% 20%, rgba(255,196,0,.25), transparent 22%), radial-gradient(circle at 85% 75%, rgba(255,196,0,.2), transparent 25%)' }} />
        {!privateVisual && <p style={{ position: 'relative', fontSize: 30, lineHeight: 1, margin: 0 }}>🏆</p>}
        <p style={{ position: 'relative', ...OSWALD, fontWeight: 900, fontSize: 19, margin: '4px 0 0', textTransform: 'uppercase', letterSpacing: .4, background: 'linear-gradient(180deg,#FFE79A,#FFC400 55%,#B8860B)', WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>{tr('Copa do Mundo Legends', 'Legends World Cup')}</p>
        {/* 🙈 no ONLINE esta linha some (Diego 01/09: *"não entendi por que fica
            aparecendo lá em cima, quando começa a Copa, o nome e seleção que eu
            host escolhi... não tem necessidade disso"*). Ele tem razão: na sala a
            pessoa ACABOU de escolher a seleção, e o placar ao vivo logo abaixo já
            diz "VOCÊ". Na carreira a linha fica: lá ela conta a temporada. */}
        {!online && <p style={{ position: 'relative', fontSize: 9.5, fontWeight: 700, color: 'rgba(255,255,255,.6)', margin: '4px 0 0' }}>{tr('temporada', 'season')} {seasonNo} · {tr('Você', 'You')}: <b style={{ color: GOLD }}>{nm(myIdx)}</b> ({club(myIdx)})</p>}
        <div className="ov3-surface" style={{ position: 'relative', height: 2, margin: '9px auto 0', width: '65%', background: 'linear-gradient(90deg,transparent,#FFC400,transparent)' }} />
      </div>}

      {privateVisual && <div className="ll26-world-stage-controls" aria-label="Etapas da Copa"><span aria-current={step <= GR ? 'step' : undefined}>{tr('GRUPOS', 'GROUPS')}</span>{!semOit && <span aria-current={step > GR && step <= OITAVAS ? 'step' : undefined}>{tr('OITAVAS', 'ROUND OF 16')}</span>}<span aria-current={step === QUARTAS || (semOit && step > GR && step < QUARTAS) ? 'step' : undefined}>{tr('QUARTAS', 'QUARTERS')}</span><span aria-current={step === SEMI ? 'step' : undefined}>{tr('SEMIFINAIS', 'SEMI-FINALS')}</span><span aria-current={step > SEMI ? 'step' : undefined}>FINAL</span></div>}
      {/* 📢 19/10 (Diego: "o telão… deve ser em todas as competições… Copa do Mundo"): o MESMO telão da liga, só na sala online */}
      {online && <GiroDaRodada cinema={privateVisual} />}
      <div className="copa-partida">{online?.taticaSlot}</div>
      {step === SORTEIO && onlineWorldControls}
      {/* GRUPOS: SEU jogo ao vivo em cima (relógio da liga); tabela e os outros
          resultados só entram DEPOIS do apito — zero spoiler. */}
      {step >= 1 && step <= GR && (() => {
        const g = world.groups.find(gr => gr.teams.includes(myIdx))
        const m = g?.matches[gRound - 1]?.find(mm => mm.h === myIdx || mm.a === myIdx)
        // 🛌 grupo de 5 → cada seleção FOLGA uma rodada (bye). Sem jogo meu, mostra o aviso.
        if (m) return <div className={liveDone ? 'copa-partida' : 'copa-jogo-fixo'}>{live(m.h, m.a, m.ev ?? [], m.m2)}</div>
        return <div style={{ border: '3px solid #000', borderRadius: 14, boxShadow: '4px 4px 0 0 #000', background: '#111', padding: '8px 11px', marginBottom: 8, textAlign: 'center', fontWeight: 800, fontSize: 11, color: GOLD, ...OSWALD }}>🛌 {nm(myIdx)} {tr('folga nesta rodada — os outros jogos rolam abaixo.', 'rests this round — the other games run below.')}</div>
      })()}
      {step <= GR && <div className="copa-partida">{onlineWorldControls}</div>}
      {step <= SORTEIO && (
        <div data-aba="copa">
          {/* 🔎 O SEU GRUPO VEM PRIMEIRO (Diego 01/09: *"eu era Argentina, porém a
              Argentina tava no grupo lá de baixo, mas o placar tá lá em cima —
              ficou ruim de ver"*). O placar ao vivo é sempre do SEU jogo, então a
              tabela dele tem que estar logo embaixo, não a três grupos de
              distância. A letra do grupo continua a de verdade (A/B/C/D). */}
          {privateVisual && <nav className="ll25-rhythm" aria-label="Grupos do Mundial">
            {myIdx >= 0 && <button className="ll25-button" aria-pressed={!allGroups} onClick={() => setAllGroups(false)}>{tr('MEU GRUPO', 'MY GROUP')}</button>}
            <button className="ll25-button" aria-pressed={allGroups || myIdx < 0} onClick={() => setAllGroups(true)}>{tr('TODOS OS GRUPOS', 'ALL GROUPS')}</button>
          </nav>}
          {world.groups.map((g, gi) => ({ g, gi })).filter(({g}) => !privateVisual || allGroups || myIdx < 0 || g.teams.includes(myIdx)).sort((x, y) =>
            (y.g.teams.includes(myIdx) ? 1 : 0) - (x.g.teams.includes(myIdx) ? 1 : 0)
          ).map(({ g, gi }) => (
            <div key={gi} className={privateVisual ? 'll26-world-group' : undefined} style={{ border: '3px solid #000', borderRadius: 14, background: '#111', boxShadow: '4px 4px 0 0 #000', padding: 10, marginBottom: 8 }}>
              <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: GOLD, textTransform: 'uppercase', letterSpacing: .5, margin: '0 0 7px', display: 'flex', alignItems: 'center', gap: 6 }}>🏴 {tr('GRUPO', 'GROUP')} {LETRAS_GRUPO[gi]}<span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,rgba(255,196,0,.5),transparent)' }} /></p>
              {/* 🟩 verde = classifica (2 por grupo) · 🟨 amarelo = o 3º SÓ enquanto está
                  entre os 4 melhores 3ºs (Diego 19/09: *"faixa clara do 3º lugar em
                  tempo real… a cor amarela"*) — sai da conta, perde a cor. */}
              {cabecalhoTabela()}
              {groupTable(g, shownRounds).map((r, i) => linhaTabela(r, i, i < 2 ? 'verde' : i === 2 && terceirosAgora.vagas.has(r.t) ? 'amarelo' : null))}
              {privateVisual && step >= 1 && step <= GR && <section className="ll26-group-fixtures"><h3>{tr('JOGOS DO GRUPO · RODADA', 'GROUP GAMES · ROUND')} {gRound}</h3>{g.matches[gRound-1]?.map((m,k) => <CompetitionMatch showOwners key={k} goals={(m.ev??[]).filter(g=>liveDone||g.min<=liveMin)} home={entrants[m.h].pais} away={entrants[m.a].pais} homeOwner={owner(m.h)} awayOwner={owner(m.a)} homeCrest={<NationalCrest country={entrants[m.h].pais} size={25} />} awayCrest={<NationalCrest country={entrants[m.a].pais} size={25} />} mine={isYou(m.h)||isYou(m.a)} homeScore={liveDone ? (m.gh ?? 0) : (m.ev??[]).filter(e=>e.home&&e.min<=liveMin).length} awayScore={liveDone ? (m.ga ?? 0) : (m.ev??[]).filter(e=>!e.home&&e.min<=liveMin).length} status={liveDone?tr('ENCERRADO', 'FULL TIME'):`${Math.min(90,liveMin)}′ · ${tr('AO VIVO', 'LIVE')}`} />)}</section>}
              {!privateVisual && step >= 1 && step <= GR && !liveDone && g.matches[gRound - 1]?.filter(m => m.h !== myIdx && m.a !== myIdx).map((m, k) => (
                <MiniLive privateVisual={privateVisual} key={k} homeOwner={owner(m.h)} nmH={nm(m.h)} awayOwner={owner(m.a)} nmA={nm(m.a)} hPais={entrants[m.h].pais} aPais={entrants[m.a].pais} ev={m.ev ?? []} min={liveMin} />
              ))}
              {!privateVisual && shownRounds > 0 && liveDone && (
                <p style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,.5)', margin: '4px 0 0' }}>
                  {tr('rodada', 'round')} {shownRounds}: {g.matches[shownRounds - 1].map(m => `${flagOf(entrants[m.h].pais)} ${m.gh}×${m.ga} ${flagOf(entrants[m.a].pais)}`).join(' · ')}
                </p>
              )}
            </div>
          ))}
          <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', textAlign: 'center', margin: '0 0 8px', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 5 }}><i className="ov3-surface" style={{ width: 11, height: 11, borderRadius: 3, display: 'inline-block', background: '#D8F0DE', borderLeft: `3px solid ${GREEN}`, border: '1px solid rgba(0,0,0,.35)', borderLeftWidth: 3, borderLeftColor: GREEN }} />{tr('verde = classifica (2 por grupo)', 'green = goes through (2 per group)')} <i className="ov3-surface" style={{ width: 11, height: 11, borderRadius: 3, display: 'inline-block', background: '#FFF1BF', border: '1px solid rgba(0,0,0,.35)', borderLeftWidth: 3, borderLeftColor: GOLD, marginLeft: 4 }} />{vagasTerceiros(world.groups.length) > 0 && tr('amarelo = 3º entre os 4 melhores (passa também)', 'yellow = 3rd among the best 4 (also through)')} <i style={{ width: 11, height: 11, borderRadius: 3, display: 'inline-block', border: '2px solid #7C3AED', marginLeft: 4 }} />{tr('roxo = você · desempate: PTS, V, SG, GP', 'purple = you · tie-break: PTS, W, GD, GF')}</p>
          {/* 🥉 A BRIGA DOS TERCEIROS — a tabela cruzada dos seis 3ºs, pra ficar CLARO que
              o melhor terceiro passa (Diego 19/09: *"será que vai ser claro pras pessoas
              que o melhor terceiro colocado passa?"*). Só entra com rodada apitada. */}
          {shownRounds > 0 && vagasTerceiros(world.groups.length) > 0 && (
            <div className={privateVisual ? 'll26-world-group' : undefined} style={{ border: '3px solid #000', borderRadius: 14, background: '#111', boxShadow: '4px 4px 0 0 #000', padding: 10, marginBottom: 8 }}>
              <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: GOLD, textTransform: 'uppercase', letterSpacing: .5, margin: '0 0 3px', display: 'flex', alignItems: 'center', gap: 6 }}>🥉 {tr('OS MELHORES TERCEIROS', 'THE BEST THIRD-PLACED')}<span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,rgba(255,196,0,.5),transparent)' }} /></p>
              <p style={{ fontSize: 10, fontWeight: 700, color: privateVisual ? 'rgba(0,0,0,.6)' : 'rgba(255,255,255,.6)', margin: '0 0 7px', lineHeight: 1.4 }}>{tr(`Os seis 3ºs colocados, lado a lado. Os ${vagasTerceiros(world.groups.length)} melhores também vão pras oitavas — em amarelo. Conta só o que já apitou (rodada ${shownRounds} de ${GR}).`, `The six 3rd-placed teams, side by side. The best ${vagasTerceiros(world.groups.length)} also reach the round of 16 — in yellow. Only finished rounds count (round ${shownRounds} of ${GR}).`)}</p>
              {cabecalhoTabela()}
              {terceirosAgora.lista.map((r, i) => linhaTabela(r, i, i < vagasTerceiros(world.groups.length) ? 'amarelo' : null, `${tr('grupo', 'group')} ${LETRAS_GRUPO[r.g]}`))}
            </div>
          )}
        </div>
      )}

      {/* A seleção do jogo em destaque é local e vale para esta fase. */}
      {step >= OITAVAS && !done && (() => {
        const jogosDaFase = step === OITAVAS ? world.r16 : step === QUARTAS ? world.qf : step === SEMI ? world.sf : []
        const escolha = online ? jogosDaFase.find(t => t.h === assistido.casa) : undefined
        const destaque = escolha ?? jogosDaFase.find(t => isYou(t.h) || isYou(t.a)) ?? (online ? jogosDaFase[0] : undefined)
        // uma fase do chaveamento: ao vivo (MiniLive dos outros) → apito (linhas resolvidas)
        const fase = (ties: KoTie[], passo: number, titulo: string) => (<>
          {privateVisual && step <= passo && <p style={{ ...OSWALD, color: GOLD, fontSize: 13, margin: '12px 0 6px' }}>{titulo} · {tr('JOGO ÚNICO', 'ONE-OFF')}</p>}
          {!privateVisual && step > passo && <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12, margin: '8px 0 4px', color: GOLD }}>{titulo}</p>}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 6 }}>
            {ties.map((t, i) => {
              if (privateVisual && step > passo) return null
              if (step !== passo) return <div key={i}>{tieRow(t)}</div>
              if (t === destaque && (online || (!liveDone && !(liveMin >= 93 && t.pen)))) return null
              // 🥅 07/11 (Diego: *"nada de spoiler"*): quem foi pros pênaltis vira linha já aos 93' — a disputa dele roda DENTRO do
              // tempo que o passo reserva pra ela (antes só começava no apito do passo, e era cortada pela fase seguinte) — e o
              // "Pênaltis X × Y · fulano avança" só aparece quando a última cobrança dela pipocou.
              const card = liveDone || (liveMin >= 93 && t.pen)
                ? tieRow(t, true, t.pen && !liveDone ? pensRevealDelay(t.pen, koTemGente(entrants, t)) : sobraPens(t.pen ?? [0, 0], false))
                : <MiniLive privateVisual={privateVisual} homeOwner={owner(t.h)} nmH={nm(t.h)} awayOwner={owner(t.a)} nmA={nm(t.a)} hPais={entrants[t.h].pais} aPais={entrants[t.a].pais} ev={t.ev1!} min={liveMin} />
              return online ? <CopaAssistirJogo key={i} casa={entrants[t.h].pais} fora={entrants[t.a].pais} encerrado={liveDone} onClick={() => assistido.assistir(t.h)}>{card}</CopaAssistirJogo> : <div key={i}>{card}</div>
            })}
          </div>
        </>)
        const fixo = liveDone ? undefined : 'copa-jogo-fixo'
        return (
          <div className={online ? 'copa-ko-grid copa-partida copa-selecao-ao-vivo' : undefined}>
            {destaque && <div className={fixo} ref={assistido.campo} tabIndex={online ? -1 : undefined} role={online ? 'region' : undefined} aria-label={online ? tr('Partida em destaque', 'Featured match') : undefined}>{mostraConfronto(destaque)}</div>}
            {step === FINAL && <div className={fixo}><Penaltis2D config={cfgPen2D(world.final)} ativo={liveMin >= 93 && !!world.final.pen}>{pc => <>
            {live(world.final.h, world.final.a, world.final.ev, world.final.m2, pc)}
            {liveMin >= 93 && world.final.pen && (
              <div style={{ border: '3px solid #000', borderRadius: 14, background: '#111', boxShadow: '4px 4px 0 0 #000', padding: 8, marginBottom: 8 }}>
                <p style={{ ...OSWALD, fontWeight: 900, fontSize: 11, margin: '0 0 4px', textAlign: 'center', color: GOLD }}>{tr('🥅 FINAL DECIDIDA NOS PÊNALTIS', '🥅 FINAL DECIDED ON PENALTIES')}</p>
                <PensShootout campo={pc.estado} compactOnline={privateVisual} final aCrest={<NationalCrest country={entrants[world.final.h].pais} size={20}/>} bCrest={<NationalCrest country={entrants[world.final.a].pais} size={20}/>} pens={world.final.pen} aName={entrants[world.final.h].pais} bName={entrants[world.final.a].pais} aSquad={entrants[world.final.h].xi} bSquad={entrants[world.final.a].xi} lento={koTemGente(entrants, world.final)} colorOf={paisColor} />
              </div>
            )}</>}</Penaltis2D></div>}
            {onlineWorldControls}
            {(!online || step !== FINAL || liveDone) && <div className={online ? 'copa-outros-lado' : undefined} style={{ border: '3px solid #000', borderRadius: 14, background: '#111', boxShadow: '4px 4px 0 0 #000', padding: 10, marginBottom: 8 }}>
              <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, color: GOLD, textTransform: 'uppercase', letterSpacing: .5, margin: '0 0 7px', display: 'flex', alignItems: 'center', gap: 6 }}>{tr('⚔️ MATA-MATA', '⚔️ KNOCKOUTS')} <span style={{ fontSize: 9, fontWeight: 700, color: 'rgba(255,255,255,.5)', textTransform: 'none' }}>{tr('(sorteio livre — jogo único)', '(open draw — one-off ties)')}</span><span style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,rgba(255,196,0,.5),transparent)' }} /></p>
              {!semOit && fase(world.r16, OITAVAS, tr('OITAVAS DE FINAL', 'ROUND OF 16'))}
              {step >= QUARTAS && fase(world.qf, QUARTAS, tr('QUARTAS DE FINAL', 'QUARTER-FINALS'))}
              {step >= SEMI && fase(world.sf, SEMI, tr('SEMIFINAIS', 'SEMI-FINALS'))}
              {step === FINAL && liveDone && (
                <>
                  <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12, margin: '8px 0 4px', color: GOLD }}>{tr('🏆 FINAL ÚNICA', '🏆 SINGLE FINAL')}</p>
                  {world.final.pen && <style>{'@keyframes cmWinPop{from{opacity:0}to{opacity:1}}'}</style>}
                  <p style={{ fontSize: 12, fontWeight: 900, margin: 0, color: '#fff' }}>{nm(world.final.h)} {world.final.g[0]}×{world.final.g[1]} {nm(world.final.a)}{world.final.pen ? <span style={{ opacity: 0, animation: `cmWinPop .35s ease ${sobraPens(world.final.pen, koTemGente(entrants, world.final)).toFixed(2)}s forwards` }}> · {tr('pênaltis', 'penalties')} {world.final.pen[0]}×{world.final.pen[1]}</span> : ''}</p>
                </>
              )}
            </div>}
          </div>
        )
      })()}

      <div data-aba="copa">{privateVisual && step > OITAVAS && !semOit && <details className="ll26-bracket-history"><summary>{tr('OITAVAS ENCERRADAS · RESULTADOS E CLASSIFICADOS', 'ROUND OF 16 OVER · RESULTS AND QUALIFIERS')}</summary>{world.r16.map(t => <div key={t.h}>{tieRow(t)}</div>)}</details>}
      {privateVisual && step > QUARTAS && <details className="ll26-bracket-history"><summary>{tr('QUARTAS ENCERRADAS · RESULTADOS E CLASSIFICADOS', 'QUARTERS OVER · RESULTS AND QUALIFIERS')}</summary>{world.qf.map(t => <div key={t.h}>{tieRow(t)}</div>)}</details>}
      {privateVisual && step > SEMI && <details className="ll26-bracket-history"><summary>{tr('SEMIFINAIS ENCERRADAS · RESULTADOS E FINALISTAS', 'SEMI-FINALS OVER · RESULTS AND FINALISTS')}</summary>{world.sf.map(t => <div key={t.h}>{tieRow(t)}</div>)}</details>}</div>
      {step === SORTEIO && (
        // `color: INK` de propósito: dentro do modal cinematográfico o texto herda creme,
        // e a caixa é branca — o sorteio ficava ilegível (pego no print de 19/09).
        <div style={{ ...box('#fff'), color: INK, padding: 10, marginBottom: 8, borderRadius: 12, boxShadow: `3px 3px 0 0 ${INK}` }}>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12, margin: '0 0 4px' }}>{semOit ? tr('🎲 O SORTEIO DAS QUARTAS (jogo único · ninguém reencontra o próprio grupo)', '🎲 THE QUARTER-FINAL DRAW (one-off · nobody meets their own group)') : tr('🎲 O SORTEIO DAS OITAVAS (jogo único · ninguém reencontra o próprio grupo)', '🎲 THE ROUND-OF-16 DRAW (one-off · nobody meets their own group)')}</p>
          {(semOit ? world.qf : world.r16).map((t, i) => (
            <div key={i} style={{ borderTop: '2px solid rgba(0,0,0,.08)', padding: '5px 2px', fontSize: 11, fontWeight: isYou(t.h) || isYou(t.a) ? 900 : 700 }}>{nm(t.h)} × {nm(t.a)}{(isYou(t.h) || isYou(t.a)) ? tr(' 👈 VOCÊ', ' 👈 YOU') : ''}</div>
          ))}
        </div>
      )}

      {tunelMundo != null && tunelMundo > 0 && <div style={{ display: 'none' }}><TunelFinal comp={comp} seg={tunelMundo} total={4} onFechar={fechaTunelMundo}
        casa={{ nome: entrants[world.final.h].pais, crest: <NationalCrest country={entrants[world.final.h].pais} size={92} /> }} fora={{ nome: entrants[world.final.a].pais, crest: <NationalCrest country={entrants[world.final.a].pais} size={92} /> }} /></div>}
      {done && (online || isYou(world.final.champion)) && !festaMundoVista && <FestaCampeao comp={comp} nome={nm(world.final.champion)} crest={<NationalCrest country={entrants[world.final.champion].pais} size={150} />}
        mascote={ownerVisual?MASCOTES[mascoteKeyDoTime(entrants[world.final.champion].club)??'']:undefined} lendas={ownerVisual?entrants[world.final.champion].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year})):undefined} souCampeao={isYou(world.final.champion)} souVice={isYou(world.final.h) || isYou(world.final.a)} linha={`${tr('final', 'final')}: ${nm(world.final.h)} ${world.final.g[0]}×${world.final.g[1]} ${nm(world.final.a)}`}
        artilheiro={(() => { const r = artilhariaDaCopa(world)[0]; return r && r.goals > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.goals } : null })()}
        garcom={(() => { const r = [...copaStats(world, step, liveDone).assists].sort((x, y) => y.total - x.total || x.name.localeCompare(y.name))[0]; return r && r.total > 0 ? { nome: r.name, time: entrants[r.team].pais, n: r.total } : null })()}
        onDone={() => { setFestaMundoVista(true); try { sessionStorage.setItem(festaMundoKey, '1') } catch { /* segue */ } }} />}
      {/* CERIMÔNIA */}
      {done && <CampeaoCinemaDe sala={!!online} comp={comp} uid={entrants[world.final.champion].uid} tecnico={entrants[world.final.champion].humano?entrants[world.final.champion].club:undefined} title={comp==='america'?'Copa América':comp==='euro'?'Eurocopa':'Copa do Mundo'} name={nm(world.final.champion)} crest={<NationalCrest country={entrants[world.final.champion].pais} size={52}/>}/>}
      {done && (
        ownerVisual ? <OwnerChampionBanner uid={entrants[world.final.champion].uid} title={comp==='america'?tr('Copa América','Copa América'):comp==='euro'?tr('Eurocopa','Euro'):tr('Copa do Mundo','World Cup')} name={nm(world.final.champion)} crest={<NationalCrest country={entrants[world.final.champion].pais} size={52}/>} trophy={<Trofeu comp={comp} size={210}/>} own={isYou(world.final.champion)} legends={entrants[world.final.champion].xi.filter(c=>c.fame>=5).map(c=>({nome:c.name,club:c.club,year:c.year}))} mascot={MASCOTES[mascoteKeyDoTime(entrants[world.final.champion].club)??'']} line={`${tr('Final','Final')}: ${nm(world.final.h)} ${world.final.g[0]} × ${world.final.g[1]} ${nm(world.final.a)}`}/> : (
        <div style={{ ...box(isYou(world.final.champion) ? `linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)` : '#fff'), padding: 14, marginBottom: 10, borderRadius: 14, textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
          {isYou(world.final.champion) && <span style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(115deg,transparent 32%,rgba(255,255,255,.7) 48%,transparent 60%)', backgroundSize: '250% 250%', animation: 'cmSheen 2.4s linear infinite' }} />}
          <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}><Trofeu comp={comp} size={64} /></div>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 17, margin: '2px 0 0', textTransform: 'uppercase', position: 'relative' }}>{nm(world.final.champion)} {euro === 16 ? tr('CAMPEÃO DA AMÉRICA!', 'CHAMPION OF THE AMERICAS!') : euro ? tr('CAMPEÃO DA EUROPA!', 'EUROPEAN CHAMPION!') : tr('CAMPEÃO DO MUNDO!', 'WORLD CHAMPION!')}</p>
          <p style={{ fontSize: 10.5, fontWeight: 800, margin: '3px 0 0', position: 'relative' }}>{online
            ? (isYou(world.final.champion)
              ? (getLang() === 'en' ? <>YOU ({club(world.final.champion)}) are the {euro === 16 ? 'CHAMPION OF THE AMERICAS' : euro ? 'EUROPEAN CHAMPION' : 'WORLD CHAMPION'}! 🎉 Title saved in your Rank + 🎴 the champion's card below.</> : <>VOCÊ ({club(world.final.champion)}) é o {euro === 16 ? 'CAMPEÃO DA AMÉRICA' : euro ? 'CAMPEÃO DA EUROPA' : 'CAMPEÃO DO MUNDO'}! 🎉 Título gravado no seu Rank + 🎴 a carta do campeão aí embaixo.</>)
              : (getLang() === 'en' ? <>Title for <b>{club(world.final.champion)}</b>. Call again — the seed changes and it's a different Cup. 😤</> : <>Título de <b>{club(world.final.champion)}</b>. Chama de novo que a semente muda e a Copa é outra. 😤</>))
            : jaGravada ? (getLang() === 'en' ? <>⚠️ This edition had ALREADY been decided — what counts is the result on the board. This tournament was just practice: <b>no title, no prize</b>.</> : <>⚠️ Esta edição JÁ tinha sido decidida antes — o que vale é o resultado que está no mural. Este torneio foi só um treino: <b>não conta título nem prêmio</b>.</>) : isYou(world.final.champion) ? (getLang() === 'en' ? <>YOU ({club(world.final.champion)}) made history: ⭐ eternal star on the board{onPrize ? ' + 💰 100 COINS in the club\'s till' : ''}. 🎉</> : <>VOCÊ ({club(world.final.champion)}) entrou pra história: ⭐ estrela eterna no mural{onPrize ? ' + 💰 100 MOEDAS no caixa do clube' : ''}. 🎉</>) : (getLang() === 'en' ? <>Title for {club(world.final.champion)}. The next Cup is in season {seasonNo + (save?.ciclo ?? 10)} — get your finger ready. 😤</> : <>Título de {club(world.final.champion)}. A próxima Copa é na temporada {seasonNo + (save?.ciclo ?? 10)} — treina o dedo. 😤</>)}</p>
          <p style={{ fontSize: 9, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '6px 0 0', position: 'relative' }}>{tr('final', 'final')}: {nm(world.final.h)} {world.final.g[0]}×{world.final.g[1]} {nm(world.final.a)}{world.final.pen ? ` (${tr('pên.', 'pens')} ${world.final.pen[0]}×${world.final.pen[1]})` : ''}</p>
        </div>
        )
      )}
      {/* 🎴 CARTA DO CAMPEÃO DO MUNDO — só pra quem venceu (privada). Igual às
          outras copas: a carta é gravada na conta NA HORA (conta mesmo sem abrir). */}
      {/* 🎴 A CARTA DO CAMPEÃO DO MUNDO — na carreira e TAMBÉM na sala (31/08).
          Muda só a chave (a da sala carrega o código da sala + a semente) e a
          origem: online não leva a carta pro cofre do empresário, que é peça de
          carreira. */}
      {finalSeen && online && isYou(world.final.champion) && (
        <div style={{ marginBottom: 10 }}>
          <CardCollectPrompt motivo={euro === 16 ? tr('🌎 Campeão da Copa América Legends', '🌎 Legends Copa América champion') : euro ? tr('🇪🇺 Campeão da Eurocopa Legends', '🇪🇺 Legends Euro champion') : tr('🌍 Campeão do Mundo Legends', '🌍 Legends World Cup champion')} seasonKey={online.seasonKey} origin="online" />
        </div>
      )}
      {finalSeen && !online && isYou(world.final.champion) && !jaGravada && (
        <div style={{ marginBottom: 10 }}>
          {/* 🌍 REGRA DO DIEGO (04/08): "tudo que é campeão conta carta" — chave de
              CARREIRA (co:solo…:copamundo): a carta SOMA no ranking Carreira da
              home, e o onCard leva pro cofre do empresário, igual liga e Copa.
              🐛 (07/08) gatilho trocado de `done` pra `finalSeen`: a carta
              já grava (persist automático dentro do componente) assim que o
              placar da final aparece, sem depender do clique da cerimônia. */}
          <CardCollectPrompt motivo={tr('🌍 Campeão do Mundo Legends', '🌍 Legends World Cup champion')} seasonKey={`co:solo${seed}:${seasonNo}:copamundo`} origin="cpu" onGuaranteed={c => onCard?.(c, `co:solo${seed}:${seasonNo}:copamundo`)} />
        </div>
      )}
      {done && online && privateVisual && (() => {
        // 🥇 ARTILHEIRO DA COPA EM CARTÃO (13/10, mockup nº 3) — DEPOIS da carta do campeão, que vem primeiro (Diego: *"tem a cartinha que ganha antes"*): o 1º com gols, seleção e carta; 2º e 3º embaixo.
        const linhas: ArtilheiroLinha[] = artilhariaDaCopa(world).slice(0, 3).map(r => {
          const carta = entrants[r.team].xi.find(c => c.name === r.name)
          return { nome: r.name, clube: entrants[r.team].pais, carta: carta ? `${carta.club} ${carta.year}` : undefined, gols: r.goals, crest: <NationalCrest country={entrants[r.team].pais} size={40} />, meu: isYou(r.team) }
        })
        return <ArtilheiroCopaCard titulo={euro === 16 ? tr('ARTILHEIRO DA COPA AMÉRICA', 'COPA AMÉRICA TOP SCORER') : euro ? tr('ARTILHEIRO DA EUROCOPA', 'EURO TOP SCORER') : tr('ARTILHEIRO DA COPA DO MUNDO', 'WORLD CUP TOP SCORER')} linhas={linhas} />
      })()}
      {privateVisual && <details data-aba="copa" className="ll27-copa-stats">
        <summary>{euro === 16 ? tr('ESTATÍSTICAS DA COPA AMÉRICA', 'COPA AMÉRICA STATS') : euro ? tr('ESTATÍSTICAS DA EUROCOPA', 'EURO STATS') : tr('ESTATÍSTICAS DA COPA DO MUNDO', 'WORLD CUP STATS')}</summary>
        <p>{tr('Gols e assistências dos jogos encerrados desta Copa.', 'Goals and assists from the finished games of this Cup.')}</p>
        {Object.entries(copaStats(world,step,liveDone)).map(([kind,rows])=><section key={kind}>
          <h3>{kind==='goals'?tr('ARTILHEIROS', 'TOP SCORERS'):tr('ASSISTÊNCIAS', 'ASSISTS')}</h3>
          {!rows.length && <p>{tr('Nenhum registro nos jogos encerrados.', 'No records in the finished games.')}</p>}
          {rows.map(r=><div key={r.team+'|'+r.name} className={`ll27-stat-row ${isYou(r.team)?'mine':''}`}>
            <NationalCrest country={entrants[r.team].pais} size={24}/>
            <span>{r.name}<small>{entrants[r.team].pais} · {club(r.team)}</small></span><b>{r.total}</b>
          </div>)}
        </section>)}
      </details>}
      {done && !privateVisual && (() => {
        const top = artilhariaDaCopa(world).slice(0, 8)
        return (
          <div style={{ ...box('#fff'), padding: 10, marginBottom: 10, borderRadius: 12, boxShadow: `3px 3px 0 0 ${INK}` }}>
            <p style={{ ...OSWALD, fontWeight: 900, fontSize: 11.5, margin: '0 0 4px', textTransform: 'uppercase' }}>{tr('⚽ Artilharia da Copa', '⚽ Cup top scorers')}</p>
            {top.map((r, i) => (
              <div key={r.name + r.team} style={{ display: 'flex', gap: 6, fontSize: 10.5, fontWeight: entrants[r.team].you ? 900 : 600, background: entrants[r.team].you ? '#FFE9B0' : 'transparent', borderRadius: 6, padding: '2px 5px' }}>
                <span style={{ width: 16 }}>{i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : ordinal(i + 1)}</span>
                <span style={{ flex: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{r.name} <span style={{ fontSize: 9, color: 'rgba(0,0,0,.5)' }}>{flagOf(entrants[r.team].pais)}</span></span>
                <span style={{ fontWeight: 900 }}>{r.goals} {r.goals > 1 ? tr('gols', 'goals') : tr('gol', 'goal')}</span>
              </div>
            ))}
          </div>
        )
      })()}
      {done && (
        <div style={{ ...box('#0C0C0C'), padding: 10, marginBottom: 10, borderRadius: 12 }}>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 11.5, margin: '0 0 4px', color: GOLD, textTransform: 'uppercase' }}>{online ? tr('📜 Campeões desta sala', '📜 Champions of this room') : tr('📜 Mural dos Campeões do Mundo', '📜 World Champions board')}</p>
          {[...save.mural, { season: seasonNo, selecao: entrants[world.final.champion].pais, campeao: entrants[world.final.champion].club, voce: isYou(world.final.champion) }]
            .filter((m, i, arr) => arr.findIndex(x => x.season === m.season) === i)
            .map(m => (
              <p key={m.season} style={{ fontSize: 10.5, fontWeight: m.voce ? 900 : 700, color: m.voce ? GOLD : 'rgba(255,255,255,.85)', margin: '2px 0 0' }}>
                {online ? `${tr('Copa nº', 'Cup no.')} ${m.season}` : `${tr('temporada', 'season')} ${m.season}`} · {flagOf(m.selecao)} {m.selecao} — {m.campeao}{m.voce ? tr(' ⭐ (VOCÊ)', ' ⭐ (YOU)') : ''}
              </p>
            ))}
        </div>
      )}

      {done ? (
        <button onClick={onClose} style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 12, fontWeight: 900, fontSize: 14, ...OSWALD, background: GREEN, color: '#fff', boxShadow: `4px 4px 0 0 ${INK}`, cursor: 'pointer' }}>{online ? tr('▶️ VOLTAR PRA SALA', '▶️ BACK TO THE ROOM') : tr('▶️ VOLTAR PRA CARREIRA', '▶️ BACK TO THE CAREER')}</button>
      ) : !privateOnline && hasManual ? (
        <>
          {manual && <SpeedControls speed={speed} onSet={setSpeed} />}
          <SimControls manual={manual} onToggle={toggleManual} canNext={liveDone} onNext={next} onSkip={skip} nextLabel={nextLabel} sem2d={!!online} />
        </>
      ) : !privateOnline ? (
        <>
          <p style={{ fontSize: 10.5, fontWeight: 800, color: 'rgba(0,0,0,.55)', textAlign: 'center', margin: '0 0 8px' }}>{liveDone ? tr('⚡ A Copa anda sozinha — próxima fase já vem…', '⚡ The Cup runs on its own — next stage coming…') : tr('🟢 bola rolando…', '🟢 ball rolling…')}</p>
          <QuickManualLock />
        </>
      ) : null}
      <div className="copa-fim"><FraseCopa /></div>
      </AbasSeOnline>
    </TemaCompCtx.Provider>
  )
}

// 🗂️ 01/12: as abas do visual anterior (PC) só existem na COPA DA SALA — a carreira segue igual
function AbasSeOnline({ on, children, ...rest }: { on: boolean; children: ReactNode } & Omit<Parameters<typeof AbasCopaAntiga>[0], 'children'>) {
  return on ? <AbasCopaAntiga {...rest}>{children}</AbasCopaAntiga> : <>{children}</>
}
const isYouE = (e: Entrant) => e.you


// ─── 👀 DUPLA: O PARCEIRO VÊ A CONVOCAÇÃO AO VIVO (05/12) ────────────────────────────────────────────────────────────
// Diego (sala dos Gigantes): *"a dupla deve que convoca, mas ele não consegue ver a convocação"*. Quem convoca grava o rascunho
// em `room_players.copa_rascunho` (só a própria linha, com folga de 1,2 s); o parceiro só LÊ e desenha. Nenhum botão, nenhuma ação,
// nenhum assento: quem convoca continua sendo o mesmo, e a ficha da Copa continua saindo só de `copa.xiKeys`.
export type RascunhoConvocacao = { keys: string[]; form: Formation; alas?: boolean }
export function rascunhoValido(r: unknown): RascunhoConvocacao | null {
  if (!r || typeof r !== 'object') return null
  const o = r as Record<string, unknown>
  if (!Array.isArray(o.keys) || !o.keys.every(k => typeof k === 'string') || typeof o.form !== 'string' || !(o.form in NEED)) return null
  return { keys: (o.keys as string[]).slice(0, tamTime()), form: o.form as Formation, ...(o.alas === true ? { alas: true } : {}) }
}
/** quem convoca: devolve o `aoMudar` que grava o rascunho na PRÓPRIA linha da sala (null = não é dupla, não grava nada) */
export function useGravaRascunho(roomId: string, meuUid: string | null | undefined, ehDupla: boolean): ((r: RascunhoConvocacao) => void) | undefined {
  const t = useRef<ReturnType<typeof setTimeout> | null>(null)
  const ult = useRef('')
  useEffect(() => () => { if (t.current) clearTimeout(t.current) }, [])
  if (!ehDupla || !meuUid) return undefined
  return (r: RascunhoConvocacao) => {
    const k = JSON.stringify(r)
    if (k === ult.current) return
    if (t.current) clearTimeout(t.current)
    t.current = setTimeout(() => { ult.current = k; void Promise.resolve(supabase.from('room_players').update({ copa_rascunho: r }).eq('room_id', roomId).eq('user_id', meuUid)).catch(() => {}) }, 1200)
  }
}
/** o parceiro: o campinho de quem convoca, só pra ver */
export function ConvocacaoAoVivo(props: { pais: string; poolPronto?: Record<Sec, PoolCard[]>; rascunho: RascunhoConvocacao | null; nomeAge: string; emblema?: ReactNode; seg?: number }) {
  return useDuplaAoVivo() ? <ConvocacaoAoVivoTela {...props} /> : null
}
export function ConvocacaoAoVivoTela({ pais, poolPronto, rascunho, nomeAge, emblema, seg }: { pais: string; poolPronto?: Record<Sec, PoolCard[]>; rascunho: RascunhoConvocacao | null; nomeAge: string; emblema?: ReactNode; seg?: number }) {
  const pool = useMemo(() => poolPronto ?? countryPool(pais), [pais, poolPronto])
  const rostos = useLegendPresentation()
  const pc = useTelaPC()
  const porChave = useMemo(() => new Map(SECS.flatMap(s => pool[s]).map(c => [cardKey(c), c])), [pool])
  const form: Formation = rascunho?.form ?? '4-3-3'
  const alas = !!rascunho?.alas
  const need = NEED[form]
  const marcadas = (rascunho?.keys ?? []).map(k => porChave.get(k)).filter((c): c is PoolCard => !!c)
  const bySec = (s: Sec) => marcadas.filter(c => c.sec === s)
  const alt = pc ? 60 : 48
  return (
    <div style={{ border: `3px solid ${INK}`, borderRadius: 14, overflow: 'hidden', boxShadow: `4px 4px 0 0 ${INK}`, margin: '10px 0', background: '#fff', maxWidth: 520, marginInline: 'auto' }}>
      <div style={{ background: INK, color: '#fff', padding: '7px 10px', display: 'flex', alignItems: 'center', gap: 8 }}>
        {emblema ?? <span style={{ fontSize: 22 }}>{flagOf(pais)}</span>}
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 13, margin: 0, textTransform: 'uppercase' }}>👀 {tr('Você só assiste', 'You are watching')} · {pais}</p>
          <p style={{ fontSize: 10, fontWeight: 700, margin: '1px 0 0', color: 'rgba(255,255,255,.75)' }}>{tr(`Quem escolhe pela dupla é ${nomeAge}. Você não precisa fazer nada.`, `${nomeAge} picks for your duo. You don't need to do anything.`)}</p>
        </div>
        <div style={{ background: GOLD, color: INK, border: `2px solid ${INK}`, borderRadius: 9, padding: '3px 8px', textAlign: 'center' }}>
          <b style={{ ...OSWALD, fontSize: 14, display: 'block', lineHeight: 1 }}>{marcadas.length}/{tamTime()}</b>
          <span style={{ fontSize: 7, fontWeight: 900 }}>{futsalModo() ? `FUTSAL ${ehFutsal(form) ? rotuloFormacao(form) : '2-2'}` : alas ? '3-5-2' : rotuloFormacao(form)}{seg !== undefined ? ` · ${seg}s` : ''}</span>
        </div>
      </div>
      <PlacaGol lado="cima" alt={20} />
      <div style={{ background: `repeating-linear-gradient(180deg, ${GREEN} 0 34px, #166332 34px 68px)`, padding: '8px 6px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {(['ATA', 'MEI', 'DEF', 'GOL'] as (Sec | 'DEF')[]).map(row => {
          const secs: Sec[] = row === 'DEF' ? (alas ? ['ZAG'] : ['LAT', 'ZAG']) : row === 'MEI' && alas ? ['LAT', 'MEI'] : [row]
          let slots: { sec: Sec; c: PoolCard | null }[] = []
          for (const s of secs) { const picked = bySec(s); for (let i = 0; i < need[s]; i++) slots.push({ sec: s, c: picked[i] ?? null }) }
          if ((row === 'DEF' && !alas) || (row === 'MEI' && alas)) { const lat = slots.filter(x => x.sec === 'LAT'), resto = slots.filter(x => x.sec !== 'LAT'); slots = [...lat.slice(0, 1), ...resto, ...lat.slice(1)] }
          return <div key={String(row)} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
            {slots.map((sl, i) => sl.c ? <JogadorNoCampo key={i} nome={sl.c.name} clube={sl.c.club} ano={sl.c.year} tag={sl.sec} alt={alt} fonteNome={pc ? 11 : 9.5} rosto={rostos} /> : <VagaNoCampo key={i} tag={sl.sec} alt={alt} />)}
          </div>
        })}
      </div>
      <PlacaGol lado="baixo" alt={20} />
      <p style={{ fontSize: 11, fontWeight: 800, color: INK, margin: 0, padding: '7px 10px', textAlign: 'center', background: '#FFF3C4', borderTop: `2px solid ${INK}` }}>{tr(`🤝 Tá tudo certo: é ${nomeAge} quem está montando o time de vocês. Cada jogador que ele marca aparece aqui sozinho.`, `🤝 All good: ${nomeAge} is building your team. Every player they pick shows up here on its own.`)}</p>
    </div>
  )
}
