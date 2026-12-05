// ─── 📰 O MARTELO · EDIÇÃO DA SALA (rápido online) ──────────────────────────
// Ideia do Diego (27/08): *"quando acabar liga e copa, aparecer o jornal O
// Martelo igual quando tem no modo carreira… um banner com quem ganhou a liga, a
// copa, e rebaixamento ou lanterna. Ou quem ficou a uma posição de se
// classificar… e seria apenas sobre os USUÁRIOS, falando deles"*.
//
// 🔀 A DIFERENÇA PRO JORNAL DA CARREIRA (`jornal.tsx`): lá o jornal fala do time
// do jogador contra times de CPU, e a manchete sai de uma tabela de 80 (uma por
// posição da pirâmide). Aqui os outros times são GENTE — então cada pessoa ganha
// a linha dela, e a Copa entra JUNTO com a liga na mesma linha.
//
// ⚖️ POR QUE LIGA E COPA NA MESMA LINHA (decidido com o Diego): a linha só da
// liga MENTE. Alguém pode terminar em 8º e ser campeão da Copa — zoar o 8º lugar
// de quem levantou taça é errado. Então a Copa manda no tom da frase.
//
// 🎯 O DRAMA DA NOITE é quem ficou a UMA posição da Copa. O corte não é fixo em
// 8: é `copaN(n)` lá no screens.tsx (40% da liga). Por isso as vagas chegam aqui
// por PROP — nada de repetir a fórmula e ela sair do lugar depois.
//
// 🃏 ORDEM: este jornal entra DEPOIS da tela do campeão, nunca no lugar dela — é
// ao montar aquela tela que a carta é gravada na conta.
import { useMemo, useRef, useState } from 'react'
import type { EscState, LeagueTeam, QuickCopaState } from './types'
import { sortedTable, topScorers, championsTabela, posicaoNaChave } from './store'
import { Escudo } from './escudos'
import './online-visual.css'
import onlineVictoryArt from './img/online-jornal-v20.webp'
import { JornalOnlineVisual, buildOnlineSalaBlob } from './jornal-online-visual'
// 🌐 BR/EN (12/09): o jornal sai no idioma do site. As notas são traduzidas
// pelo SENTIDO (zoeira de redação), não palavra por palavra.
import { tr, ordinal, useLang, getLang } from './lang'
import { AnuncioMartelo } from './patrocinio-visual' // 📰 anúncio do fim do jornal (16/10)

const INK = '#0C0C0C', PAPEL = '#FBF6E9', VERM = '#B23A2A', GOLD = '#FFC400', GREEN = '#1B7A3D', ROXO = '#7C3AED'
const SERIF = { fontFamily: "Georgia, 'Times New Roman', serif" } as const
const COND = { fontFamily: 'Oswald, sans-serif' } as const

// ── como cada um foi na Copa ────────────────────────────────────────────────
export type CopaStatus = 'campeao' | 'vice' | 'caiu' | 'fora'
export interface CopaRunSala { status: CopaStatus; fase?: string; vs?: string; pens?: boolean }

const NOME_FASE: Record<string, string> = { repescao: 'no repescão', r32: 'na rodada de 32', oitavas: 'nas oitavas', quartas: 'nas quartas', semis: 'na semifinal', final: 'na final' }
const NOME_FASE_EN: Record<string, string> = { repescao: 'in the playoff', r32: 'in the round of 32', oitavas: 'in the round of 16', quartas: 'in the quarters', semis: 'in the semi-final', final: 'in the final' }

// Lê o chaveamento e diz, pra cada id, até onde foi. `bracket` guarda as fases já
// fechadas; `ties` é a fase em andamento (no fim, já entrou no bracket).
export function runsDaCopa(copa: QuickCopaState | null | undefined): Map<number, CopaRunSala> {
  const out = new Map<number, CopaRunSala>()
  if (!copa) return out
  const fases = [...copa.bracket]
  if (copa.phase !== 'done' && copa.ties.length) fases.push({ phase: copa.phase as Exclude<typeof copa.phase, 'done'>, ties: copa.ties })
  for (const { phase, ties } of fases) {
    for (const t of ties) {
      if (t.winner == null) continue
      const perdedor = t.winner === t.aId ? t.bId : t.aId
      const nomeVencedor = t.winner === t.aId ? t.aName : t.bName
      const pens = !!t.pens
      if (phase === 'final') {
        out.set(t.winner, { status: 'campeao' })
        out.set(perdedor, { status: 'vice', vs: nomeVencedor, pens })
      } else {
        out.set(perdedor, { status: 'caiu', fase: getLang() === 'en' ? (NOME_FASE_EN[phase] ?? `in the ${phase}`) : (NOME_FASE[phase] ?? `na ${phase}`), vs: nomeVencedor, pens })
        if (!out.has(t.winner)) out.set(t.winner, { status: 'caiu' }) // provisório: some quando ele aparece na fase seguinte
      }
    }
  }
  return out
}

// ── a linha de cada técnico ─────────────────────────────────────────────────
export interface LinhaSala {
  id: number; time: string; quem: string; pos: number; pts: number; /** 🏀 campanha V-D no lugar dos pontos */ vd?: string
  humano: boolean; voce: boolean
  nota: string
  destaque?: 'ouro' | 'roxo' | 'vermelho' | 'cinza'
}

// escolhe uma frase da lista de um jeito estável (mesma sala = mesma frase)
const pick = (arr: string[], semente: number) => arr[Math.abs(semente) % arr.length]

// A Copa manda no tom. Quando a campanha na Copa é FORTE (campeão ou vice), ela
// vira a manchete da linha e a liga vira detalhe — senão a linha mentiria.
function notaDe(
  t: LeagueTeam, pos: number, n: number, copa: CopaRunSala | undefined,
  vagasCopa: number, zonaDebaixo: number, copaNome: string, seed: number,
): { nota: string; destaque?: LinhaSala['destaque'] } {
  const s = seed + pos
  const sg = t.gf - t.ga
  const ultimo = pos === n
  const en = getLang() === 'en'
  const o = ordinal(pos) // "8º" / "8th"

  // 1) campeão da Copa — sempre a manchete da linha
  if (copa?.status === 'campeao') {
    if (pos === 1) return { nota: en ? `🏆🥇 DID THE DOUBLE. League champion and ${copaNome} champion. Left nothing for anyone.` : `🏆🥇 FEZ OS DOIS. Campeão da liga e campeão da ${copaNome}. Não sobrou nada pra ninguém.`, destaque: 'ouro' }
    // ⚠️ "o último a passar" SÓ quando ele é mesmo o último classificado — o teste
    // pegou essa frase saindo pra quem não era, e frase que mente é bug.
    if (pos === vagasCopa) return { nota: en ? `🥇 ${copaNome.toUpperCase()} CHAMPION. Got in as the LAST qualifier, in ${o}, and finished with the trophy in hand. Nobody remembers the ${o} place anymore.` : `🥇 CAMPEÃO DA ${copaNome.toUpperCase()}. Entrou como o ÚLTIMO classificado, em ${pos}º, e terminou com a taça na mão. O ${pos}º lugar ninguém mais lembra.`, destaque: 'roxo' }
    return { nota: en ? `🥇 ${copaNome.toUpperCase()} CHAMPION. Finished ${o} in the league and settled the score in the knockout.` : `🥇 CAMPEÃO DA ${copaNome.toUpperCase()}. Foi ${pos}º na liga e cobrou a conta no mata-mata.`, destaque: 'roxo' }
  }
  // 2) vice da Copa
  if (copa?.status === 'vice') {
    const p = copa.pens ? (en ? ' on penalties' : ' nos pênaltis') : ''
    if (pos === 1) return { nota: en ? `🏆 League champion, but lost the ${copaNome} final to ${copa.vs}${p}. Bittersweet.` : `🏆 Campeão da liga, mas perdeu a final da ${copaNome} pro ${copa.vs}${p}. Ficou o gosto amargo.`, destaque: 'ouro' }
    return { nota: en ? `🥈 Reached the ${copaNome} final and lost to ${copa.vs}${p}. ${o} in the league — the trophy would have fixed everything.` : `🥈 Chegou na final da ${copaNome} e perdeu pro ${copa.vs}${p}. ${pos}º na liga — a taça teria consertado tudo.` }
  }

  // 3) campeão da liga (sem Copa forte)
  if (pos === 1) return {
    nota: copa?.status === 'caiu' && copa.fase
      ? (en ? `🏆 LEAGUE CHAMPION. Took the trophy and the card — but went out ${copa.fase} of the ${copaNome} to ${copa.vs}. Nobody's perfect.` : `🏆 CAMPEÃO DA LIGA. Levou a taça e a carta — mas caiu ${copa.fase} da ${copaNome} pro ${copa.vs}. Ninguém é perfeito.`)
      : pick(en ? [
        '🏆 CHAMPION. Lifted the trophy and took the card home. End of story.',
        '🏆 CHAMPION. Led from start to finish and still takes a new card to the album.',
        '🏆 CHAMPION. The auction was theirs, the title was theirs. Eternal bragging rights.',
      ] : [
        '🏆 CAMPEÃO. Levantou a taça e levou a carta pro álbum. Fim de papo.',
        '🏆 CAMPEÃO. Comandou do começo ao fim e ainda leva carta nova pro álbum.',
        '🏆 CAMPEÃO. O pregão foi dele, o campeonato foi dele. Resenha eterna.',
      ], s), destaque: 'ouro',
  }

  // 4) o drama: primeiro de fora da Copa
  if (vagasCopa > 0 && pos === vagasCopa + 1) return {
    nota: pick(en ? [
      `❗ ONE PLACE short of the ${copaNome}. Missed out by nothing and will spend the week thinking about it.`,
      `❗ First one out of the ${copaNome}. One more win and they were in.`,
      `❗ Stopped in ${o} — exactly one spot below the ${copaNome} cut. Cruel.`,
    ] : [
      `❗ A UMA POSIÇÃO da ${copaNome}. Ficou de fora por nada e vai passar a semana pensando nisso.`,
      `❗ Primeiro de fora da ${copaNome}. Uma vitória a mais e estava lá dentro.`,
      `❗ Parou em ${pos}º — exatamente uma casa depois do corte da ${copaNome}. Cruel.`,
    ], s), destaque: 'vermelho',
  }

  // 5) lanterna
  if (ultimo) return {
    nota: pick(en ? [
      '🏮 BOTTOM OF THE TABLE. Spent everything on one position and forgot the rest of the team.',
      '🏮 BOTTOM OF THE TABLE. The auction promised, the table did not forgive.',
      '🏮 BOTTOM OF THE TABLE. Got the maths wrong at the auction and paid for it all season.',
    ] : [
      '🏮 LANTERNA. Gastou tudo em uma posição e esqueceu do resto do time.',
      '🏮 LANTERNA. O leilão prometia, a tabela não perdoou.',
      '🏮 LANTERNA. Fez as contas erradas no pregão e pagou a temporada inteira.',
    ], s), destaque: 'cinza',
  }

  // 6) caiu na Copa (linha combinada — é aqui que liga e copa se cruzam)
  if (copa?.status === 'caiu' && copa.fase) {
    const p = copa.pens ? (en ? ' on penalties' : ' nos pênaltis') : ''
    if (pos === 2) return { nota: en ? `🥈 League runner-up and still went out ${copa.fase} of the ${copaNome} to ${copa.vs}${p}. A night to forget.` : `🥈 Vice da liga e ainda caiu ${copa.fase} da ${copaNome} pro ${copa.vs}${p}. Noite pra esquecer.` }
    return { nota: en ? `${o} in the league and out ${copa.fase} of the ${copaNome} to ${copa.vs}${p}.` : `${pos}º na liga e caiu ${copa.fase} da ${copaNome} pro ${copa.vs}${p}.` }
  }

  // 7) só a liga
  if (pos === 2) return { nota: pick(en ? [
    '🥈 Runner-up. Fought the whole season and watched the trophy go past in the final stretch.',
    '🥈 Runner-up. One little push short — and that push was worth a card.',
    '🥈 Runner-up. Second place is first among the losers, and they know it.',
  ] : [
    '🥈 Vice. Brigou o campeonato inteiro e viu a taça passar na frente na reta final.',
    '🥈 Vice. Faltou um empurrãozinho — e o empurrãozinho valia uma carta.',
    '🥈 Vice. Segundo lugar é o primeiro dos perdedores, e ele sabe disso.',
  ], s) }
  if (pos === 3 || pos === 4) return { nota: pick(en ? [
    'Made the podium while complaining about the referee every single round.',
    'Came close. Close is worth no trophy, no card, nothing.',
    'A big-club campaign — just never turned respect into silverware.',
  ] : [
    'Pódio conquistado reclamando do juiz em todas as rodadas.',
    'Chegou perto. Perto não vale taça, não vale carta, não vale nada.',
    'Campanha de gente grande — faltou transformar respeito em troféu.',
  ], s) }
  if (pos <= vagasCopa) return { nota: pick(en ? [
    `Made the ${copaNome} and that was it. Went through the motions.`,
    `Qualified for the ${copaNome} and stopped there. Something, at least.`,
    'Pretty team on paper, lukewarm campaign on the pitch.',
  ] : [
    `Entrou na ${copaNome} e foi isso. Cumpriu tabela.`,
    `Se classificou pra ${copaNome} e parou por aí. Já é alguma coisa.`,
    'Time bonito no papel, campanha morna no campo.',
  ], s) }
  if (pos >= zonaDebaixo) return { nota: pick(en ? [
    'Escaped the drop by a whisker and swears it was all under control.',
    'Spent the season looking down. And looked far too closely.',
    `Goal difference ${sg >= 0 ? '+' : ''}${sg}. The attack never showed up, and the defence left with it.`,
  ] : [
    'Escapou do fundo no sufoco e jura que estava tudo sob controle.',
    'Passou a temporada olhando pra baixo. E olhou de perto demais.',
    `Saldo de ${sg >= 0 ? '+' : ''}${sg}. O ataque não veio, a defesa foi embora junto.`,
  ], s) }
  return { nota: pick(en ? [
    'Nobody remembers mid-table. Not even their own fans.',
    'No joy, no sorrow. Coffee with no sugar.',
    'Played, scored points, nobody noticed.',
  ] : [
    'Ninguém lembra do meio da tabela. Nem a própria torcida.',
    'Nem alegria, nem tristeza. Café sem açúcar.',
    'Jogou, pontuou, ninguém notou.',
  ], s) }
}

// ⭐ a nota de cada técnico na SÓ CHAMPIONS: quem manda no tom é até onde foi no mata-mata
// (igual à regra da Copa lá em cima), e a tabela de 36 vira detalhe.
function notaChampions(pos: number, n: number, run: CopaRunSala | undefined, seed: number): { nota: string; destaque?: LinhaSala['destaque'] } {
  const s = seed + pos
  const en = getLang() === 'en'
  const o = ordinal(pos)
  const p = run?.pens ? (en ? ' on penalties' : ' nos pênaltis') : ''
  // 🏆 A NOTA DO CAMPEÃO TEM QUE CASAR COM A POSIÇÃO (26/09). O Futpoint foi
  // campeão sendo 5º e o jornal escreveu *"terminou a tabela em 5º e não soltou
  // mais"* — o Diego pegou: *"ficou estranho ele falar que ficou em 5º e não
  // soltou mais"*. E está estranho mesmo: "não soltou mais" é frase de quem
  // LIDEROU, não de quem foi 5º. Agora são três notas, cada uma dizendo a
  // verdade do caminho: 1º na tabela · entre os 8 (direto pras oitavas) · pelo
  // repescão.
  if (run?.status === 'campeao') {
    if (pos === 1) return { nota: en
      ? `🏆 CHAMPIONS LEAGUE WINNER. Topped the table of 36 and confirmed it in the bracket. The big-eared trophy is theirs.`
      : `🏆 CAMPEÃO DA CHAMPIONS. Terminou a tabela de 36 em 1º e confirmou na chave. A orelhuda é dele.`, destaque: 'ouro' }
    return pos <= 8
      ? { nota: en
        ? `🏆 CHAMPIONS LEAGUE WINNER. ${o} in the table, straight into the round of 16 — and did not stop until the end. The big-eared trophy is theirs.`
        : `🏆 CAMPEÃO DA CHAMPIONS. Fez ${pos}º na tabela, foi direto pras oitavas e não parou mais. A orelhuda é dele.`, destaque: 'ouro' }
      : { nota: en
        ? `🏆 CHAMPIONS LEAGUE WINNER — through the PLAYOFF. ${o} in the table, went the long way and lifted it anyway.`
        : `🏆 CAMPEÃO DA CHAMPIONS — vindo do REPESCÃO. Foi ${pos}º na tabela, pegou o caminho mais longo e levantou mesmo assim.`, destaque: 'ouro' }
  }
  if (run?.status === 'vice') return { nota: en ? `🥈 Reached the final and lost to ${run.vs}${p}. So close to the big-eared trophy.` : `🥈 Chegou na final e perdeu pro ${run.vs}${p}. Bateu na trave da orelhuda.`, destaque: 'roxo' }
  if (run?.status === 'caiu' && run.fase) {
    const caiuRep = pos > 8 && pos <= 24 && /repesc|playoff/.test(run.fase)
    if (caiuRep) return { nota: en ? `${o} in the table and out ${run.fase} to ${run.vs}${p}. The round of 16 was right there.` : `${pos}º na tabela e caiu ${run.fase} pro ${run.vs}${p}. As oitavas estavam logo ali.` }
    return { nota: en ? `${o} in the table and out ${run.fase} to ${run.vs}${p}.` : `${pos}º na tabela e caiu ${run.fase} pro ${run.vs}${p}.` }
  }
  if (pos === n) return { nota: pick(en ? [
    '🏮 BOTTOM OF THE TABLE OF 36. Came to the Champions as a tourist and left with the photos.',
    '🏮 BOTTOM OF THE TABLE OF 36. Eight games, eight lessons.',
  ] : [
    '🏮 LANTERNA DA TABELA DE 36. Veio pra Champions de turista e voltou só com as fotos.',
    '🏮 LANTERNA DA TABELA DE 36. Oito jogos, oito lições.',
  ], s), destaque: 'cinza' }
  if (pos === 25) return { nota: en ? `❗ ONE PLACE short of the playoff. ${o} — the first one out. Cruel.` : `❗ A UMA POSIÇÃO do repescão. ${pos}º, o primeiro de fora. Cruel.`, destaque: 'vermelho' }
  if (pos > 24) return { nota: pick(en ? [
    `Out in the table: ${o}. Not even the playoff wanted them.`,
    `${o} in the table of 36. Eight games and back home early.`,
  ] : [
    `Ficou fora na tabela: ${pos}º. Nem o repescão quis saber.`,
    `${pos}º na tabela de 36. Oito jogos e voltou cedo pra casa.`,
  ], s) }
  return { nota: en ? `${o} in the table.` : `${pos}º na tabela.` }
}

function montaEdicaoChampions(state: EscState): EdicaoSala {
  const ch = state.champions!
  const table = championsTabela(ch)
  const n = table.length
  const en = getLang() === 'en'
  const runs = runsDaCopa(state.quickCopa)
  const mgr = (id: number) => state.managers.find(m => m.id === id)
  const seed = Math.abs(state.seed | 0)
  const offline = state.onlineMode !== 'online'
  const meuId = state.managers[state.youIdx]?.id
  const champ = state.quickCopa?.champion ?? null
  const final = state.quickCopa?.bracket.find(b => b.phase === 'final')?.ties[0]
  const viceId = final && final.winner != null ? (final.winner === final.aId ? final.bId : final.aId) : null
  // 👥 quem ganha linha: online = os USUÁRIOS + campeão + vice + lanterna; offline = top 5
  // da tabela + você + campeão + vice + lanterna (mesma ideia do jornal da liga)
  const linhas: LinhaSala[] = []
  table.forEach((t, i) => {
    const pos = i + 1
    const m = mgr(t.id)
    const humano = !!m?.isHuman
    const chave = t.id === champ?.id || t.id === viceId || pos === n
    if (offline) { if (pos > 5 && t.id !== meuId && !chave) return }
    else if (!humano && !chave) return
    const { nota, destaque } = notaChampions(pos, n, runs.get(t.id), seed)
    linhas.push({ id: t.id, time: t.name, quem: m?.name ?? '', pos, pts: t.pts, humano, voce: t.id === meuId, nota, destaque })
  })
  // o campeão sobe pro topo das notas (ele pode ter vindo do repescão, lá do meio da tabela)
  linhas.sort((a, b) => (b.id === champ?.id ? 1 : 0) - (a.id === champ?.id ? 1 : 0) || a.pos - b.pos)
  const tc = champ ? table.find(t => t.id === champ.id) : undefined
  const campeaoLiga = tc ? { nome: tc.name, quem: mgr(tc.id)?.name ?? '', pts: tc.pts, w: tc.w, d: tc.d, l: tc.l, gf: tc.gf, ga: tc.ga } : null
  const tN = table[n - 1]
  const lanterna = tN && n > 1 ? { nome: tN.name, quem: mgr(tN.id)?.name ?? '', pts: tN.pts } : null
  const sc = [...(state.quickCopa?.scorers ?? ch.scorers ?? [])].sort((a, b) => b.goals - a.goals || a.name.localeCompare(b.name))[0]
  const artilheiro = sc ? { nome: sc.name, time: sc.teamName, gols: sc.goals } : null
  const posC = tc ? table.indexOf(tc) + 1 : 0
  const manchete = campeaoLiga
    ? (en ? `${campeaoLiga.nome.toUpperCase()} IS THE CHAMPIONS LEAGUE WINNER!` : `${campeaoLiga.nome.toUpperCase()} É O CAMPEÃO DA CHAMPIONS!`)
    : (en ? 'FULL TIME IN THE CHAMPIONS' : 'FIM DE JOGO NA CHAMPIONS')
  const linhaFina = campeaoLiga
    ? (posC > 8
      ? (en ? `${n} clubs, 8 rounds, a playoff and the knockouts — and the big-eared trophy went to the one who came through the playoff: ${campeaoLiga.nome}, ${ordinal(posC)} in the table.` : `${n} clubes, 8 rodadas, repescão e mata-mata — e a orelhuda ficou com quem veio do repescão: o ${campeaoLiga.nome}, ${posC}º na tabela.`)
      : (en ? `${n} clubs, 8 rounds, a playoff and the knockouts — and the big-eared trophy went to ${campeaoLiga.nome}, ${ordinal(posC)} in the table.` : `${n} clubes, 8 rodadas, repescão e mata-mata — e a orelhuda ficou com o ${campeaoLiga.nome}, ${posC}º na tabela.`))
    : (en ? 'The table is closed.' : 'A tabela fechou.')
  return { linhas, campeaoLiga, campeaoCopa: null, mesmoDono: false, artilheiro, lanterna, manchete, linhaFina, copaNome: 'Champions', nTecnicos: linhas.filter(l => l.humano).length, offline, soChampions: true }
}

// ⚡ EDIÇÃO DO RELÂMPAGO: sem liga — quem manda é a chave. Linhas = as pessoas da sala (+ campeão e vice), em ordem de até
// onde chegaram; manchete do campeão; o "lanterna" não existe (perdeu na estreia é só eliminado).
function montaEdicaoRelampago(state: EscState): EdicaoSala {
  const qc = state.quickCopa!
  const en = getLang() === 'en'
  const sm = state.copaMode === 'supermundial' // 🌍 05/12: Só Super Mundial (grupos + mata-mata em jogo único)
  const pos = posicaoNaChave(qc)
  const mgr = (id: number) => state.managers.find(m => m.id === id)
  const nomeDe = (id: number) => state.league.find(t => t.id === id)?.name ?? mgr(id)?.teamName ?? '?'
  const offline = state.onlineMode !== 'online'
  const meuId = state.managers[state.youIdx]?.id
  const champ = qc.champion ?? null
  const final = qc.bracket.find(b => b.phase === 'final')?.ties[0]
  const viceId = final && final.winner != null ? (final.winner === final.aId ? final.bId : final.aId) : null
  const fase = (p: number) => p === 1 ? (en ? 'Champion' : 'Campeão') : p === 2 ? (en ? 'Runner-up' : 'Vice') : p === 3 ? (en ? 'Out in the semis' : 'Caiu na semi')
    : p === 5 ? (en ? 'Out in the quarters' : 'Caiu nas quartas') : p === 9 ? (en ? 'Out in the round of 16' : 'Caiu nas oitavas') : (en ? 'Out in the round of 32' : 'Caiu na rodada de 32')
  const linhas: LinhaSala[] = []
  for (const [id, p] of [...pos.entries()].sort((a, b) => a[1] - b[1])) {
    const m = mgr(id)
    const humano = !!m?.isHuman
    const chave = id === champ?.id || id === viceId
    if (offline) { if (p > 3 && id !== meuId && !chave) continue }
    else if (!humano && !chave) continue
    linhas.push({ id, time: nomeDe(id), quem: m?.name ?? '', pos: p, pts: 0, humano, voce: id === meuId, nota: `${fase(p)}.`, destaque: p === 1 ? 'ouro' : p === 2 ? 'roxo' : undefined })
  }
  const placar = final ? `${final.aName} ${final.legs.reduce((a, g) => a + g[0], 0)} × ${final.legs.reduce((a, g) => a + g[1], 0)} ${final.bName}${final.pens ? ` (${en ? 'pens' : 'pên.'} ${final.pens[0]}×${final.pens[1]})` : ''}` : ''
  const campeaoLiga = champ ? { nome: champ.name, quem: mgr(champ.id)?.name ?? '', pts: 0, w: 0, d: 0, l: 0, gf: 0, ga: 0 } : null
  const sc = [...(qc.scorers ?? [])].sort((a, b) => b.goals - a.goals || a.name.localeCompare(b.name))[0]
  const artilheiro = sc ? { nome: sc.name, time: sc.teamName, gols: sc.goals } : null
  const n = pos.size
  const manchete = campeaoLiga
    ? (sm ? (en ? `${campeaoLiga.nome.toUpperCase()} WINS THE SUPER CLUB WORLD CUP!` : `${campeaoLiga.nome.toUpperCase()} É O CAMPEÃO DO SUPER MUNDIAL!`) : en ? `${campeaoLiga.nome.toUpperCase()} WINS THE LIGHTNING KNOCKOUT!` : `${campeaoLiga.nome.toUpperCase()} É O CAMPEÃO DO RELÂMPAGO!`)
    : (sm ? (en ? 'FULL TIME IN THE SUPER CLUB WORLD CUP' : 'FIM DE JOGO NO SUPER MUNDIAL') : en ? 'FULL TIME IN THE LIGHTNING KNOCKOUT' : 'FIM DE JOGO NO RELÂMPAGO')
  const linhaFina = campeaoLiga
    ? sm ? (en ? `32 clubs in the 2025 format, groups and one-off knockouts — and the final went to ${campeaoLiga.nome}${placar ? ` (${placar})` : ''}.` : `32 clubes no formato de 2025, grupos e mata-mata em jogo único — e a final ficou com o ${campeaoLiga.nome}${placar ? ` (${placar})` : ''}.`) : (en ? `${n} clubs, no league, two legs every round — and the final went to ${campeaoLiga.nome}${placar ? ` (${placar})` : ''}.` : `${n} clubes, sem liga, ida e volta em toda fase — e a final ficou com o ${campeaoLiga.nome}${placar ? ` (${placar})` : ''}.`)
    : (en ? 'The draw is closed.' : 'A chave fechou.')
  return { linhas, campeaoLiga, campeaoCopa: null, mesmoDono: false, artilheiro, lanterna: null, manchete, linhaFina, copaNome: sm ? (en ? 'Super Club World Cup' : 'Super Mundial') : en ? 'Lightning Knockout' : 'Relâmpago', ...(sm ? { soSuperMundial: true } : {}), nTecnicos: linhas.filter(l => l.humano).length, offline, soRelampago: true, subCampeao: placar ? `${en ? 'final' : 'final'}: ${placar}` : undefined }
}

// ── monta a edição inteira a partir do estado ───────────────────────────────
// bandeirinha do país no nome do campeão do mundo — o jornal é imagem, então
// aqui é texto puro mesmo (o mapa completo mora em copa-mundo.tsx).
const BANDEIRA_JORNAL: Record<string, string> = {
  Brasil: '🇧🇷', Argentina: '🇦🇷', França: '🇫🇷', Espanha: '🇪🇸', Inglaterra: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', Alemanha: '🇩🇪',
  Holanda: '🇳🇱', Itália: '🇮🇹', Portugal: '🇵🇹', México: '🇲🇽', Uruguai: '🇺🇾', Colômbia: '🇨🇴',
  Bélgica: '🇧🇪', Paraguai: '🇵🇾', Equador: '🇪🇨', Japão: '🇯🇵', Senegal: '🇸🇳', Chile: '🇨🇱',
  Peru: '🇵🇪', Dinamarca: '🇩🇰', Camarões: '🇨🇲', EUA: '🇺🇸', Croácia: '🇭🇷', 'Coreia do Sul': '🇰🇷',
  Escócia: '🏴󠁧󠁢󠁳󠁣󠁴󠁿', Sérvia: '🇷🇸', Turquia: '🇹🇷', Irlanda: '🇮🇪', Suécia: '🇸🇪', Argélia: '🇩🇿', Gana: '🇬🇭', 'Costa do Marfim': '🇨🇮',
}
const flagDoPais = (p: string) => BANDEIRA_JORNAL[p] ?? ''

export interface EdicaoSala {
  linhas: LinhaSala[]
  campeaoLiga: { nome: string; quem: string; pts: number; w: number; d: number; l: number; gf: number; ga: number } | null
  campeaoCopa: { nome: string; quem: string } | null
  mesmoDono: boolean
  artilheiro: { nome: string; time: string; gols: number } | null
  lanterna: { nome: string; quem: string; pts: number; vd?: string } | null
  /** 🏀 nome da liga na faixa do campeão (Street League / G League / NBA) no lugar de "LIGA LEGENDS" */
  ligaNome?: string
  manchete: string
  linhaFina: string
  copaNome: string
  nTecnicos: number
  draftTemp?: number // 📋 Liga Draft (02/11): a edição é da temporada N da Liga Draft (cada temporada é uma temporada nova)
  bb?: boolean // 🏀 edição do BidLegends: nome do jornal, CESTINHA/pontos (default → futebol idêntico)
  // 🖥️ OFFLINE (jogo rápido contra a CPU, Diego 04/09: "no modo rápido offline
  // tem q ter jornal tb"). Muda DUAS coisas, e só: quem ganha linha na redação
  // (offline você é o único humano — a regra de sala deixaria 3 linhas) e as
  // palavras. Palavra de sala não pode vazar pro offline: não tem "sala", não
  // tem "os outros técnicos", não tem "noite".
  offline: boolean
  // ⭐ SÓ CHAMPIONS (25/09, Diego: *"quando acaba tem jornal também, né? Porque no partida
  // rápida não teve"*). Não tem liga: o destaque principal (`campeaoLiga`) passa a ser o
  // CAMPEÃO DA CHAMPIONS, a "posição" de cada um é a da TABELA DE 36 e as etiquetas trocam
  // "liga" por "Champions/tabela". Mesmo jornal, mesma cara — só o conteúdo muda.
  soChampions?: boolean
  // ⚡ MATA-MATA RELÂMPAGO (28/10): também não tem liga. O destaque é o campeão do mata-mata, a "posição" é até onde cada um
  // chegou na chave e a linha de baixo do campeão é a FINAL (não pontos). Mesmo jornal, mesma cara.
  soRelampago?: boolean
  /** 🌍 05/12: Só Super Mundial (usa a mesma edição do Relâmpago, com o nome certo) */
  soSuperMundial?: boolean
  subCampeao?: string // texto embaixo do campeão quando não é "N pontos" (Relâmpago: o placar da final)
}

// 🌍 `mundo` = o campeão da COPA DO MUNDO da sala (01/09). Quando ele vem, o
// jornal trata a Copa do Mundo exatamente como já tratava a Copa dos 8 e a
// Libertadores — manchete de "noite de dois donos", banner do campeão da copa e
// as resenhas cruzando os dois títulos. Foi o que o Diego cobrou: *"o jornal
// deve contemplar o campeão da liga e as resenhas + a Copa do Mundo, igual você
// fez nos outros"*.
// 🏟️ 11/10: a COPA REGIONAL entra pelo mesmo `mundo`, com `copa` = o nome dela (Copa do
// Nordeste…). Aí o `pais` é o CLUBE que a pessoa pegou e vai entre parênteses, sem bandeira.
// Pedido do Diego: *"tudo deve ser igual… troféus, motor, tudo parecido c outros modos"*.
export function montaEdicao(state: EscState, vagasCopa: number, zonaDebaixo: number, mundo?: { nome: string; pais: string; copa?: string } | null): EdicaoSala {
  if (state.copaMode === 'champions' && state.champions) return montaEdicaoChampions(state)
  if ((state.copaMode === 'relampago' || state.copaMode === 'supermundial') && state.quickCopa) return montaEdicaoRelampago(state) // 🌍 05/12: Só Super Mundial também não tem liga — o mata-mata dele roda no mesmo quickCopa
  const table = sortedTable(state.league)
  const n = table.length
  // "Rio × São Paulo" vira "Copa Rio × São Paulo" (EN: "Rio × São Paulo Cup"), pra manchete fechar
  const copaRegional = !mundo?.copa ? '' : getLang() === 'en' ? (/cup/i.test(mundo.copa) ? mundo.copa : `${mundo.copa} Cup`) : (/^copa/i.test(mundo.copa) ? mundo.copa : `Copa ${mundo.copa}`)
  const bb = state.sport === 'basquete' // 🏀 o mata-mata do basquete é a pós-temporada (Playoffs)
  const copaNome = bb ? tr('pós-temporada', 'Playoffs') : copaRegional ? copaRegional : mundo ? tr('Copa do Mundo', 'World Cup') : state.copaMode === 'liga_liberta' ? 'Libertadores' : tr('Copa dos 8', 'Cup of 8')
  const en = getLang() === 'en'
  const runs = runsDaCopa(state.quickCopa)
  const mgr = (id: number) => state.managers.find(m => m.id === id)
  const seed = Math.abs(state.seed | 0)

  // 👥 QUEM GANHA LINHA.
  // • ONLINE: só os USUÁRIOS (pedido do Diego) — mas o campeão e o lanterna
  //   entram mesmo sendo bot, senão o jornal esconderia quem ganhou.
  // • OFFLINE: você é o ÚNICO humano, então essa mesma regra deixaria o jornal
  //   com 3 linhas. Aqui entram o TOP 5 + você + o lanterna (escolha do Diego,
  //   04/09, no mockup das duas opções).
  const offline = state.onlineMode !== 'online'
  const meuId = state.managers[state.youIdx]?.id
  const linhas: LinhaSala[] = []
  table.forEach((t, i) => {
    const pos = i + 1
    const m = mgr(t.id)
    const humano = !!m?.isHuman
    if (offline) { if (pos > 5 && pos !== n && t.id !== meuId) return }
    else if (!humano && pos !== 1 && pos !== n) return
    const { nota, destaque } = notaDe(t, pos, n, runs.get(t.id), vagasCopa, zonaDebaixo, copaNome, seed)
    linhas.push({
      id: t.id, time: t.name, quem: m?.name ?? '', pos, pts: t.pts, ...(bb ? { vd: `${t.w}-${t.l}` } : {}),
      humano, voce: t.id === state.managers[state.youIdx]?.id, nota, destaque,
    })
  })

  const t1 = table[0]
  const tN = table[n - 1]
  const campeaoLiga = t1 ? { nome: t1.name, quem: mgr(t1.id)?.name ?? '', pts: t1.pts, w: t1.w, d: t1.d, l: t1.l, gf: t1.gf, ga: t1.ga } : null
  const champCopa = state.quickCopa?.champion ?? null
  // 🌍 na sala com Copa do Mundo, o "campeão da copa" é o campeão do MUNDO. O nome
  // que vem gravado é o do TIME da liga (é ele que vira seleção), então o cruzamento
  // com o campeão da liga continua funcionando sem gambiarra.
  const timeDoMundo = mundo ? table.find(t => t.name === mundo.nome) ?? null : null
  const campeaoCopa = mundo
    ? { nome: mundo.copa ? `${mundo.nome}${mundo.pais ? ` (${mundo.pais})` : ''}` : `${mundo.nome} ${flagDoPais(mundo.pais)}`.trim(), quem: timeDoMundo ? mgr(timeDoMundo.id)?.name ?? '' : '' }
    : champCopa ? { nome: champCopa.name, quem: mgr(champCopa.id)?.name ?? '' } : null
  const mesmoDono = mundo ? !!(t1 && mundo.nome === t1.name) : !!(champCopa && t1 && champCopa.id === t1.id)
  const art = topScorers(state, 1)[0]
  const artilheiro = art ? { nome: art.name, time: art.teamName, gols: art.goals } : null
  const lanterna = tN && n > 1 ? { nome: tN.name, quem: mgr(tN.id)?.name ?? '', pts: tN.pts, ...(bb ? { vd: `${tN.w}-${tN.l}` } : {}) } : null

  // manchete: muda quando os dois títulos têm donos diferentes
  // ✏️ 26/09 (Diego: *"texto muito estranho… uma sala inteira sem saber de quem foi a
  //    noite"*): a linha fina agora diz direto que a taça foi dividida.
  let manchete: string, linhaFina: string
  if (campeaoCopa && campeaoLiga && !mesmoDono) {
    manchete = en
      ? `A ${offline ? 'SEASON' : 'NIGHT'} WITH TWO OWNERS: ${campeaoLiga.nome.toUpperCase()} TAKES THE LEAGUE, ${campeaoCopa.nome.toUpperCase()} TAKES THE ${copaRegional ? copaRegional.toUpperCase() : 'CUP'}!`
      : `${offline ? 'TEMPORADA' : 'NOITE'} DE DOIS DONOS: O ${campeaoLiga.nome.toUpperCase()} LEVA A LIGA, O ${campeaoCopa.nome.toUpperCase()} LEVA A ${copaRegional ? copaRegional.toUpperCase() : 'COPA'}!`
    linhaFina = en
      ? (offline
        ? `The trophies were split this season. The league went to ${campeaoLiga.nome}, and the ${copaNome} went to ${campeaoCopa.nome}. Each one gets their own party.`
        : `The trophies were split tonight. The league went to ${campeaoLiga.nome}, and the ${copaNome} went to ${campeaoCopa.nome}. Each one gets their own party.`)
      : offline
        ? `Taça dividida na temporada. A liga ficou com o ${campeaoLiga.nome}, e a ${copaNome} foi pro ${campeaoCopa.nome}. Cada um com a sua festa.`
        : `Taça dividida na noite. A liga ficou com o ${campeaoLiga.nome}, e a ${copaNome} foi pro ${campeaoCopa.nome}. Cada um com a sua festa.`
  } else if (campeaoCopa && campeaoLiga && mesmoDono) {
    manchete = en ? `${campeaoLiga.nome.toUpperCase()} DOES THE DOUBLE AND LEAVES NOTHING FOR ANYONE!` : `${campeaoLiga.nome.toUpperCase()} FAZ OS DOIS E NÃO DEIXA NADA PRA NINGUÉM!`
    linhaFina = en
      ? `League champion and ${copaNome} champion in the same ${offline ? 'season' : 'night'}. The other ${Math.max(0, n - 1)} have some explaining to do.`
      : `Campeão da liga e campeão da ${copaNome} na mesma ${offline ? 'temporada' : 'noite'}. Os outros ${Math.max(0, n - 1)} que se expliquem.`
  } else if (campeaoLiga && state.minhaLigaDraft) {
    // 📋 LIGA DRAFT (02/11, Diego: *"o jornal… tem que condizer com a liga draft… cada temporada vai ser uma temporada nova"*)
    manchete = en ? `${campeaoLiga.nome.toUpperCase()} WINS SEASON ${state.seasonNo} OF THE DRAFT LEAGUE!` : `${campeaoLiga.nome.toUpperCase()} É O CAMPEÃO DA TEMPORADA ${state.seasonNo} DA LIGA DRAFT!`
    linhaFina = en
      ? `${campeaoLiga.pts} points in ${Math.max(2, (n - 1) * 2)} rounds. Now comes draft night — the champion picks first.`
      : `${campeaoLiga.pts} pontos em ${Math.max(2, (n - 1) * 2)} rodadas. Agora vem a noite do draft — o campeão escolhe primeiro.`
  } else if (campeaoLiga) {
    manchete = en ? `${campeaoLiga.nome.toUpperCase()} IS THE ${offline ? 'TOURNAMENT' : 'ROOM'} CHAMPION!` : `${campeaoLiga.nome.toUpperCase()} É O CAMPEÃO ${offline ? 'DO TORNEIO' : 'DA SALA'}!`
    linhaFina = en
      ? `${bb ? `${campeaoLiga.w}-${campeaoLiga.l}` : `${campeaoLiga.pts} points`} and the trophy. ${offline ? 'The rest of the pack' : 'The rest of the room'} will have to wait for the next auction.`
      : `${bb ? `${campeaoLiga.w}-${campeaoLiga.l}` : `${campeaoLiga.pts} pontos`} e a taça. ${offline ? 'O resto do pelotão' : 'O resto da sala'} vai ter que esperar o próximo pregão.`
  } else {
    manchete = en ? (offline ? 'FULL TIME' : 'FULL TIME IN THE ROOM') : offline ? 'FIM DE JOGO' : 'FIM DE JOGO NA SALA'
    linhaFina = en ? 'The table is closed.' : 'A tabela fechou.'
  }

  return { linhas, campeaoLiga, campeaoCopa, mesmoDono, artilheiro, lanterna, manchete, linhaFina, copaNome, nTecnicos: linhas.filter(l => l.humano).length, offline, ...(bb ? { bb, ligaNome: !state.nbaCareer ? 'NBA' : state.nbaTier === 'nba' ? 'NBA' : state.nbaTier === 'gleague' ? 'G LEAGUE' : 'STREET LEAGUE', ...(campeaoLiga ? { subCampeao: `${campeaoLiga.w}-${campeaoLiga.l}` } : {}) } : {}), ...(state.minhaLigaDraft ? { draftTemp: state.seasonNo } : {}) }
}

// ── a capa na tela ──────────────────────────────────────────────────────────
const corDestaque: Record<NonNullable<LinhaSala['destaque']>, string> = {
  ouro: GOLD, roxo: ROXO, vermelho: '#E8503A', cinza: '#7A7460',
}

function Banner({ faixa, tag, time, sub, c1, c2, fita }: { faixa: string; tag: string; time: string; sub: string; c1: string; c2: string; fita: string }) {
  return (
    <div className="newspaper-champion" style={{ flex: 1, minWidth: 0, background: `linear-gradient(160deg,${c1},${c2})`, border: `3px solid ${INK}`, borderRadius: 10, padding: '14px 10px 12px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 14, right: -40, transform: 'rotate(34deg)', background: fita, borderTop: `2px solid ${INK}`, borderBottom: `2px solid ${INK}`, ...COND, fontWeight: 700, fontSize: 8.5, padding: '2px 46px', letterSpacing: '.08em' }}>{tag}</div>
      <p style={{ ...COND, fontWeight: 700, fontSize: 8.5, color: 'rgba(255,255,255,.75)', letterSpacing: '.12em', margin: '0 0 8px' }}>{faixa}</p>
      <Escudo nome={time} size={54} />
      <p style={{ ...SERIF, fontWeight: 700, fontSize: 15, color: '#fff', margin: '9px 0 0', textAlign: 'center', lineHeight: 1.1 }}>{time}</p>
      <p style={{ ...SERIF, fontStyle: 'italic', fontSize: 10.5, color: 'rgba(255,255,255,.82)', margin: '3px 0 0', textAlign: 'center', lineHeight: 1.3 }}>{sub}</p>
    </div>
  )
}

export function JornalDaSala({ ed, onCompartilhar, compartilhando }: { ed: EdicaoSala; onCompartilhar: () => void; compartilhando: boolean }) {
  if (!ed.offline) return <JornalOnlineVisual ed={ed} onCompartilhar={onCompartilhar} compartilhando={compartilhando} />
  return (
    <div className={ed.offline ? undefined : 'online-newspaper'} style={{ background: PAPEL, border: `4px solid ${INK}`, borderRadius: 14, boxShadow: `5px 5px 0 0 ${INK}`, padding: '14px 14px 12px' }}>
      {/* cabeçalho */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8 }}>
        <span className="newspaper-masthead" style={{ ...SERIF, fontWeight: 700, fontSize: 26, lineHeight: 1 }}>O <span style={{ color: VERM }}>MARTELO</span></span>
        <span style={{ ...COND, fontWeight: 700, fontSize: 8.5, color: 'rgba(0,0,0,.6)', textAlign: 'right', lineHeight: 1.4 }}>
          {ed.offline ? tr('EDIÇÃO DO TORNEIO', 'TOURNAMENT EDITION') : tr('EDIÇÃO DA SALA', 'ROOM EDITION')}<br />{ed.offline ? tr('CONTRA A MÁQUINA', 'AGAINST THE MACHINE') : tr(`${ed.nTecnicos} TÉCNICO${ed.nTecnicos === 1 ? '' : 'S'}`, `${ed.nTecnicos} MANAGER${ed.nTecnicos === 1 ? '' : 'S'}`)} · {tr('1 MOEDA', '1 COIN')}</span>
      </div>
      <div style={{ borderTop: `3px solid ${INK}`, borderBottom: `1.5px solid ${INK}`, height: 4, margin: '8px 0 6px' }} />
      <div style={{ display: 'flex', justifyContent: 'space-between', ...COND, fontWeight: 700, fontSize: 9, paddingBottom: 6, borderBottom: `3px solid ${INK}`, color: 'rgba(0,0,0,.72)' }}>
        <span>{ed.bb ? tr('🏀 O DIÁRIO DO BIDLEGENDS', '🏀 THE BIDLEGENDS DAILY') : tr('⚽ O DIÁRIO DO LEILÃO LEGENDS', '⚽ THE LEILÃO LEGENDS DAILY')}</span><span>{tr('FIM DE JOGO', 'FULL TIME')}</span>
      </div>

      {/* manchete */}
      <h2 style={{ ...SERIF, fontWeight: 700, fontSize: 22, lineHeight: 1.12, margin: '12px 0 0', textTransform: 'uppercase' }}>{ed.manchete}</h2>
      <p style={{ ...SERIF, fontStyle: 'italic', fontSize: 12.5, lineHeight: 1.4, margin: '8px 0 12px', color: 'rgba(0,0,0,.78)' }}>{ed.linhaFina}</p>

      {/* banner(s) dos campeões */}
      <div className="newspaper-champions" style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {ed.campeaoLiga && (
          <Banner faixa={ed.soSuperMundial ? tr('SUPER MUNDIAL', 'SUPER CLUB WORLD CUP') : ed.soRelampago ? tr('MATA-MATA RELÂMPAGO', 'LIGHTNING KNOCKOUT') : ed.soChampions ? 'CHAMPIONS LEAGUE' : ed.ligaNome ?? 'LIGA LEGENDS'} tag={tr('CAMPEÃO', 'CHAMPION')} time={ed.campeaoLiga.nome}
            sub={`${ed.campeaoLiga.quem ? tr(`o time do ${ed.campeaoLiga.quem} · `, `${ed.campeaoLiga.quem}'s team · `) : ''}${ed.subCampeao ?? `${ed.campeaoLiga.pts} ${tr('pontos', 'points')}`}`}
            c1="#2E9E5B" c2="#14532d" fita="#DFF3E3" />
        )}
        {ed.campeaoCopa && !ed.mesmoDono && (
          <Banner faixa={ed.copaNome.toUpperCase()} tag={tr('CAMPEÃO', 'CHAMPION')} time={ed.campeaoCopa.nome}
            sub={ed.campeaoCopa.quem ? tr(`o time do ${ed.campeaoCopa.quem}`, `${ed.campeaoCopa.quem}'s team`) : tr('campeão do mata-mata', 'knockout champion')}
            c1="#8B5CF6" c2="#4C1D95" fita="#EDE7FF" />
        )}
      </div>

      {/* os donos da noite (offline: do torneio — não tem "noite" de sala) */}
      <div style={{ border: `3px solid ${INK}`, borderRadius: 8, overflow: 'hidden', marginBottom: 12 }}>
        <p style={{ ...COND, fontWeight: 700, fontSize: 11, background: INK, color: GOLD, padding: '7px 10px', letterSpacing: '.05em' }}>{ed.offline ? tr('🏆 OS DONOS DO TORNEIO', '🏆 OWNERS OF THE TOURNAMENT') : tr('🏆 OS DONOS DA NOITE', '🏆 OWNERS OF THE NIGHT')}</p>
        <div style={{ background: '#fff' }}>
          {([
            ed.campeaoLiga && ['🏆', ed.soSuperMundial ? tr('CAMPEÃO DO SUPER MUNDIAL', 'SUPER CLUB WORLD CUP WINNER') : ed.soRelampago ? tr('CAMPEÃO DO RELÂMPAGO', 'LIGHTNING KNOCKOUT WINNER') : ed.soChampions ? tr('CAMPEÃO DA CHAMPIONS', 'CHAMPIONS LEAGUE WINNER') : tr('CAMPEÃO DA LIGA', 'LEAGUE CHAMPION'), ed.campeaoLiga.nome, `${ed.campeaoLiga.quem} · ${ed.subCampeao ?? `${ed.campeaoLiga.pts} ${tr('pontos', 'points')}`}`, GOLD],
            ed.campeaoCopa && ['🥇', tr(`CAMPEÃO DA ${ed.copaNome.toUpperCase()}`, `${ed.copaNome.toUpperCase()} CHAMPION`), ed.campeaoCopa.nome, ed.campeaoCopa.quem, ROXO],
            ed.artilheiro && (ed.bb
              ? ['🏀', ed.offline ? tr('CESTINHA DO TORNEIO', 'TOURNAMENT TOP SCORER') : tr('CESTINHA DA SALA', 'ROOM TOP SCORER'), ed.artilheiro.nome, `${ed.artilheiro.time} · ${ed.artilheiro.gols} ${tr('pontos', 'points')}`, GREEN]
              : ['⚽', ed.offline ? tr('ARTILHEIRO DO TORNEIO', 'TOURNAMENT TOP SCORER') : tr('ARTILHEIRO DA SALA', 'ROOM TOP SCORER'), ed.artilheiro.nome, `${ed.artilheiro.time} · ${ed.artilheiro.gols} ${tr('gols', 'goals')}`, GREEN]),
            ed.lanterna && ['🏮', tr('LANTERNA', 'BOTTOM'), ed.lanterna.nome, `${ed.lanterna.quem} · ${ed.lanterna.vd ?? `${ed.lanterna.pts} ${tr('pontos', 'points')}`}`, '#7A7460'],
          ].filter(Boolean) as [string, string, string, string, string][]).map(([ic, rot, nome, sub, cor]) => (
            <div key={rot} style={{ display: 'flex', gap: 8, alignItems: 'center', padding: '8px 10px', borderTop: '1.5px solid rgba(0,0,0,.1)', borderLeft: `6px solid ${cor}` }}>
              <span style={{ fontSize: 17, flex: 'none' }}>{ic}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ ...COND, fontWeight: 700, fontSize: 8.5, color: 'rgba(0,0,0,.45)', margin: 0, letterSpacing: '.05em' }}>{rot}</p>
                <p style={{ ...SERIF, fontWeight: 700, fontSize: 14, margin: 0, lineHeight: 1.15 }}>{nome}
                  {sub && <span style={{ ...SERIF, fontStyle: 'italic', fontWeight: 400, fontSize: 11, color: 'rgba(0,0,0,.6)', marginLeft: 5 }}>{sub}</span>}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* as notas da redação */}
      <div className="newspaper-notes" style={{ border: `3px solid ${INK}`, borderRadius: 8, overflow: 'hidden' }}>
        <p style={{ ...COND, fontWeight: 700, fontSize: 11, background: VERM, color: '#fff', padding: '7px 10px', letterSpacing: '.05em' }}>{tr('📝 AS NOTAS DA REDAÇÃO', '📝 NOTES FROM THE NEWSROOM')}</p>
        <div style={{ background: '#fff' }}>
          {ed.linhas.map(l => {
            const cor = l.destaque ? corDestaque[l.destaque] : null
            return (
              <div key={l.id} style={{ display: 'flex', gap: 8, alignItems: 'flex-start', padding: '8px 10px', borderTop: '1.5px solid rgba(0,0,0,.1)', borderLeft: `6px solid ${cor ?? 'transparent'}`, background: cor ? `${cor}1f` : undefined }}>
                <span style={{ ...COND, fontWeight: 700, fontSize: 13, width: 26, flex: 'none', textAlign: 'center', color: cor ?? 'rgba(0,0,0,.4)' }}>{ordinal(l.pos)}</span>
                <div style={{ minWidth: 0, flex: 1 }}>
                  <p style={{ ...SERIF, fontWeight: 700, fontSize: 13, margin: 0, lineHeight: 1.15 }}>{l.time}
                    {l.voce && <span style={{ ...COND, fontSize: 8.5, background: INK, color: GOLD, borderRadius: 4, padding: '1px 5px', marginLeft: 5 }}>{tr('VOCÊ', 'YOU')}</span>}
                    {l.quem && <span style={{ ...COND, fontWeight: 700, fontSize: 9.5, color: 'rgba(0,0,0,.45)', marginLeft: 5 }}>{l.quem}{ed.soRelampago ? '' : ` · ${l.vd ?? `${l.pts} pts`}`}</span>}</p>
                  <p style={{ ...SERIF, fontSize: 11.5, margin: '2px 0 0', lineHeight: 1.35, color: 'rgba(0,0,0,.78)' }}>{l.nota}</p>
                </div>
              </div>
            )
          })}
        </div>
      </div>

      <AnuncioMartelo />
      {/* 🥇 rodapé dourado — é ele que vai junto na imagem compartilhada */}
      <div style={{ marginTop: 12, background: `linear-gradient(100deg,#FFD44A,${GOLD} 45%,#E0A800)`, border: `3px solid ${INK}`, borderRadius: 8, padding: '9px 8px', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(115deg,transparent 32%,rgba(255,255,255,.55) 48%,transparent 63%)' }} />
        <p style={{ ...COND, fontWeight: 700, fontSize: 16, position: 'relative', letterSpacing: '.03em' }}>{ed.bb ? '🏀 bidlegendsarena.com' : '🔨 leilaolegends.com'}</p>
      </div>

      <button className="newspaper-share" onClick={onCompartilhar} disabled={compartilhando}
        style={{ marginTop: 12, width: '100%', background: GREEN, color: '#fff', border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 0 ${INK}`, padding: '11px 0', ...COND, fontWeight: 700, fontSize: 15 }}>
        {compartilhando ? tr('⏳ montando a imagem…', '⏳ building the image…') : tr('📲 Compartilhar o jornal', '📲 Share the newspaper')}
      </button>
    </div>
  )
}

// ── a mesma capa desenhada em CANVAS, pra virar imagem PNG ──────────────────
// (mesma técnica do jornal da carreira: `jornal.tsx` → buildJornalBlob)
export async function buildSalaBlob(ed: EdicaoSala): Promise<Blob | null> {
  if (!ed.offline) return buildOnlineSalaBlob(ed)
  const W = 1080
  const cv = document.createElement('canvas')
  const x = cv.getContext('2d')
  if (!x) return null
  try { await document.fonts.load('700 60px Oswald') } catch { /* segue */ }
  // Cenário decorativo: as notícias, nomes e resultados continuam dinâmicos.
  // Falha de imagem não impede compartilhar o jornal.
  const victory = !ed.offline ? await new Promise<HTMLImageElement | null>(resolve => {
    const img = new Image(); const timer = setTimeout(() => resolve(null), 2500)
    img.onload = () => { clearTimeout(timer); resolve(img) }
    img.onerror = () => { clearTimeout(timer); resolve(null) }
    img.src = onlineVictoryArt
  }) : null
  const SER = "Georgia, 'Times New Roman', serif", OSW = 'Oswald, sans-serif'
  const L = 52, R = W - 52, MAXW = R - L

  const wrap = (t: string, font: string, maxW: number): string[] => {
    x.font = font
    const out: string[] = []; let line = ''
    for (const w of t.split(' ')) {
      const test = line ? line + ' ' + w : w
      if (x.measureText(test).width > maxW && line) { out.push(line); line = w } else line = test
    }
    if (line) out.push(line)
    return out
  }
  // 1ª passada: mede a altura necessária (a lista de notas varia com a sala)
  const hManchete = wrap(ed.manchete, `700 54px ${SER}`, MAXW).length * 60
  const hFina = wrap(ed.linhaFina, `italic 26px ${SER}`, MAXW).length * 34
  const nDonos = [ed.campeaoLiga, ed.campeaoCopa, ed.artilheiro, ed.lanterna].filter(Boolean).length
  let hNotas = 56
  for (const l of ed.linhas) hNotas += 40 + wrap(l.nota, `22px ${SER}`, MAXW - 80).length * 28
  const H = 250 + hManchete + hFina + 230 + (56 + nDonos * 74) + 26 + hNotas + 26 + 110 + 40
  cv.width = W; cv.height = H

  // papel
  x.fillStyle = PAPEL; x.fillRect(0, 0, W, H)
  x.strokeStyle = INK; x.lineWidth = 6; x.strokeRect(12, 12, W - 24, H - 24)
  let y = 108
  // masthead
  x.textAlign = 'left'; x.font = `700 62px ${SER}`
  x.fillStyle = INK; x.fillText('O ', L, y)
  x.fillStyle = VERM; x.fillText('MARTELO', L + x.measureText('O ').width, y)
  x.textAlign = 'right'; x.fillStyle = '#3a3527'; x.font = `700 20px ${OSW}`
  x.fillText(ed.offline ? tr('EDIÇÃO DO TORNEIO', 'TOURNAMENT EDITION') : tr('EDIÇÃO DA SALA', 'ROOM EDITION'), R, y - 30)
  x.fillText(tr(`${ed.nTecnicos} TÉCNICO${ed.nTecnicos === 1 ? '' : 'S'} · PREÇO: 1 MOEDA`, `${ed.nTecnicos} MANAGER${ed.nTecnicos === 1 ? '' : 'S'} · PRICE: 1 COIN`), R, y - 4)
  y += 20
  x.strokeStyle = INK; x.lineWidth = 3
  x.beginPath(); x.moveTo(L, y); x.lineTo(R, y); x.stroke()
  x.beginPath(); x.moveTo(L, y + 7); x.lineTo(R, y + 7); x.stroke()
  y += 40
  x.textAlign = 'left'; x.font = `700 21px ${OSW}`; x.fillStyle = '#3a3527'
  x.fillText(ed.bb ? tr('🏀 O DIÁRIO DO BIDLEGENDS', '🏀 THE BIDLEGENDS DAILY') : tr('⚽ O DIÁRIO DO LEILÃO LEGENDS', '⚽ THE LEILÃO LEGENDS DAILY'), L, y)
  x.textAlign = 'right'; x.fillText(tr('FIM DE JOGO', 'FULL TIME'), R, y)
  y += 14
  x.lineWidth = 1.5; x.beginPath(); x.moveTo(L, y); x.lineTo(R, y); x.stroke()

  // manchete
  y += 60
  x.textAlign = 'left'; x.fillStyle = INK
  for (const ln of wrap(ed.manchete, `700 54px ${SER}`, MAXW)) { x.font = `700 54px ${SER}`; x.fillText(ln, L, y); y += 60 }
  y += 6
  x.fillStyle = 'rgba(0,0,0,.78)'
  for (const ln of wrap(ed.linhaFina, `italic 26px ${SER}`, MAXW)) { x.font = `italic 26px ${SER}`; x.fillText(ln, L, y); y += 34 }

  // banners dos campeões
  y += 20
  const bh = 200
  const dois = !!(ed.campeaoLiga && ed.campeaoCopa && !ed.mesmoDono)
  const bw = dois ? (MAXW - 16) / 2 : MAXW
  const desenhaBanner = (bx: number, faixa: string, time: string, sub: string, c1: string, c2: string) => {
    const g = x.createLinearGradient(bx, y, bx + bw, y + bh)
    g.addColorStop(0, c1); g.addColorStop(1, c2)
    x.fillStyle = g; x.fillRect(bx, y, bw, bh)
    if (victory) {
      const cropH = victory.width * bh / bw
      const sourceH = Math.min(victory.height, cropH)
      const sourceW = Math.min(victory.width, sourceH * bw / bh)
      x.drawImage(victory, (victory.width-sourceW)/2, 0, sourceW, sourceH, bx, y, bw, bh)
      x.fillStyle = 'rgba(0,0,0,.48)'; x.fillRect(bx,y,bw,bh)
    }
    x.strokeStyle = INK; x.lineWidth = 4; x.strokeRect(bx, y, bw, bh)
    x.textAlign = 'center'
    x.font = `700 17px ${OSW}`; x.fillStyle = 'rgba(255,255,255,.75)'
    x.fillText(faixa, bx + bw / 2, y + 34)
    x.font = `700 34px ${SER}`; x.fillStyle = '#fff'
    x.fillText(time, bx + bw / 2, y + 106)
    x.font = `italic 20px ${SER}`; x.fillStyle = 'rgba(255,255,255,.85)'
    x.fillText(sub, bx + bw / 2, y + 146)
    x.font = `700 20px ${OSW}`; x.fillStyle = GOLD
    x.fillText(tr('🏆 CAMPEÃO', '🏆 CHAMPION'), bx + bw / 2, y + 180)
  }
  if (ed.campeaoLiga) desenhaBanner(L, ed.soSuperMundial ? tr('SUPER MUNDIAL', 'SUPER CLUB WORLD CUP') : ed.soRelampago ? tr('MATA-MATA RELÂMPAGO', 'LIGHTNING KNOCKOUT') : ed.soChampions ? 'CHAMPIONS LEAGUE' : ed.ligaNome ?? 'LIGA LEGENDS', ed.campeaoLiga.nome, `${ed.campeaoLiga.quem ? tr(`o time do ${ed.campeaoLiga.quem} · `, `${ed.campeaoLiga.quem}'s team · `) : ''}${ed.subCampeao ?? `${ed.campeaoLiga.pts} ${tr('pontos', 'points')}`}`, '#2E9E5B', '#14532d')
  if (dois && ed.campeaoCopa) desenhaBanner(L + bw + 16, ed.copaNome.toUpperCase(), ed.campeaoCopa.nome, ed.campeaoCopa.quem ? tr(`o time do ${ed.campeaoCopa.quem}`, `${ed.campeaoCopa.quem}'s team`) : tr('campeão do mata-mata', 'knockout champion'), '#8B5CF6', '#4C1D95')
  y += bh + 30

  // os donos da noite
  x.fillStyle = INK; x.fillRect(L, y, MAXW, 46)
  x.textAlign = 'left'; x.font = `700 24px ${OSW}`; x.fillStyle = GOLD
  x.fillText(ed.offline ? tr('🏆 OS DONOS DO TORNEIO', '🏆 OWNERS OF THE TOURNAMENT') : tr('🏆 OS DONOS DA NOITE', '🏆 OWNERS OF THE NIGHT'), L + 14, y + 32)
  let dy = y + 46
  const donos: [string, string, string, string, string][] = []
  if (ed.campeaoLiga) donos.push(['🏆', ed.soSuperMundial ? tr('CAMPEÃO DO SUPER MUNDIAL', 'SUPER CLUB WORLD CUP WINNER') : ed.soRelampago ? tr('CAMPEÃO DO RELÂMPAGO', 'LIGHTNING KNOCKOUT WINNER') : ed.soChampions ? tr('CAMPEÃO DA CHAMPIONS', 'CHAMPIONS LEAGUE WINNER') : tr('CAMPEÃO DA LIGA', 'LEAGUE CHAMPION'), ed.campeaoLiga.nome, `${ed.campeaoLiga.quem} · ${ed.subCampeao ?? `${ed.campeaoLiga.pts} ${tr('pontos', 'points')}`}`, GOLD])
  if (ed.campeaoCopa) donos.push(['🥇', tr(`CAMPEÃO DA ${ed.copaNome.toUpperCase()}`, `${ed.copaNome.toUpperCase()} CHAMPION`), ed.campeaoCopa.nome, ed.campeaoCopa.quem, ROXO])
  if (ed.artilheiro) donos.push(ed.bb
    ? ['🏀', ed.offline ? tr('CESTINHA DO TORNEIO', 'TOURNAMENT TOP SCORER') : tr('CESTINHA DA SALA', 'ROOM TOP SCORER'), ed.artilheiro.nome, `${ed.artilheiro.time} · ${ed.artilheiro.gols} ${tr('pontos', 'points')}`, GREEN]
    : ['⚽', ed.offline ? tr('ARTILHEIRO DO TORNEIO', 'TOURNAMENT TOP SCORER') : tr('ARTILHEIRO DA SALA', 'ROOM TOP SCORER'), ed.artilheiro.nome, `${ed.artilheiro.time} · ${ed.artilheiro.gols} ${tr('gols', 'goals')}`, GREEN])
  if (ed.lanterna) donos.push(['🏮', tr('LANTERNA', 'BOTTOM'), ed.lanterna.nome, `${ed.lanterna.quem} · ${ed.lanterna.vd ?? `${ed.lanterna.pts} ${tr('pontos', 'points')}`}`, '#7A7460'])
  for (const [ic, rot, nome, sub, cor] of donos) {
    x.fillStyle = '#fff'; x.fillRect(L, dy, MAXW, 74)
    x.fillStyle = cor; x.fillRect(L, dy, 9, 74)
    x.font = `28px ${SER}`; x.fillStyle = INK; x.fillText(ic, L + 24, dy + 46)
    x.font = `700 15px ${OSW}`; x.fillStyle = 'rgba(0,0,0,.45)'; x.fillText(rot, L + 74, dy + 26)
    x.font = `700 26px ${SER}`; x.fillStyle = INK; x.fillText(nome, L + 74, dy + 56)
    const nw = x.measureText(nome).width
    if (sub) { x.font = `italic 19px ${SER}`; x.fillStyle = 'rgba(0,0,0,.6)'; x.fillText(sub, L + 74 + nw + 12, dy + 55) }
    x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 1.5
    x.beginPath(); x.moveTo(L, dy + 74); x.lineTo(R, dy + 74); x.stroke()
    dy += 74
  }
  x.strokeStyle = INK; x.lineWidth = 4; x.strokeRect(L, y, MAXW, dy - y)
  y = dy + 26

  // as notas da redação
  const notasTop = y
  x.fillStyle = VERM; x.fillRect(L, y, MAXW, 46)
  x.textAlign = 'left'; x.font = `700 24px ${OSW}`; x.fillStyle = '#fff'
  x.fillText(tr('📝 AS NOTAS DA REDAÇÃO', '📝 NOTES FROM THE NEWSROOM'), L + 14, y + 32)
  let ny = y + 46
  for (const l of ed.linhas) {
    const linhasNota = wrap(l.nota, `22px ${SER}`, MAXW - 80)
    const alt = 40 + linhasNota.length * 28
    x.fillStyle = '#fff'; x.fillRect(L, ny, MAXW, alt)
    const cor = l.destaque ? corDestaque[l.destaque] : null
    if (cor) { x.fillStyle = cor + '2b'; x.fillRect(L, ny, MAXW, alt); x.fillStyle = cor; x.fillRect(L, ny, 9, alt) }
    x.font = `700 22px ${OSW}`; x.fillStyle = cor ?? 'rgba(0,0,0,.4)'
    x.fillText(ordinal(l.pos), L + 20, ny + 30)
    x.font = `700 23px ${SER}`; x.fillStyle = INK
    x.fillText(l.time, L + 74, ny + 30)
    const tw = x.measureText(l.time).width
    if (l.quem) { x.font = `700 15px ${OSW}`; x.fillStyle = 'rgba(0,0,0,.45)'; x.fillText(ed.soRelampago ? l.quem : `${l.quem} · ${l.vd ?? `${l.pts} pts`}`, L + 74 + tw + 12, ny + 29) }
    x.font = `22px ${SER}`; x.fillStyle = 'rgba(0,0,0,.78)'
    let ly = ny + 58
    for (const ln of linhasNota) { x.fillText(ln, L + 74, ly); ly += 28 }
    x.strokeStyle = 'rgba(0,0,0,.12)'; x.lineWidth = 1.5
    x.beginPath(); x.moveTo(L, ny + alt); x.lineTo(R, ny + alt); x.stroke()
    ny += alt
  }
  x.strokeStyle = INK; x.lineWidth = 4; x.strokeRect(L, notasTop, MAXW, ny - notasTop)
  y = ny + 26

  // 🥇 rodapé dourado
  const g = x.createLinearGradient(L, y, R, y + 84)
  g.addColorStop(0, '#FFD44A'); g.addColorStop(0.45, GOLD); g.addColorStop(1, '#E0A800')
  x.fillStyle = g; x.fillRect(L, y, MAXW, 84)
  x.strokeStyle = INK; x.lineWidth = 5; x.strokeRect(L, y, MAXW, 84)
  x.fillStyle = INK; x.font = `700 36px ${OSW}`; x.textAlign = 'center'
  x.fillText(ed.bb ? '🏀 bidlegendsarena.com' : '🔨 leilaolegends.com', W / 2, y + 54)

  return new Promise(res => cv.toBlob(b => res(b), 'image/png'))
}

// ── o bloco pronto pro EscEnd: capa + compartilhar ──────────────────────────
export function JornalDaSalaBloco({ state, vagasCopa, zonaDebaixo, mundo }: { state: EscState; vagasCopa: number; zonaDebaixo: number; mundo?: { nome: string; pais: string; copa?: string } | null }) {
  const [lang] = useLang() // 🌐 o jornal é remontado quando a pessoa troca BR/EN
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const ed = useMemo(() => montaEdicao(state, vagasCopa, zonaDebaixo, mundo), [state, vagasCopa, zonaDebaixo, mundo, lang])
  const [busy, setBusy] = useState(false)
  const travaRef = useRef(false)

  async function compartilhar() {
    if (travaRef.current) return
    travaRef.current = true; setBusy(true)
    try {
      const blob = await buildSalaBlob(ed)
      // 🏀 18/11 (Diego: *"faça todos"*): o jornal do basquete leva o link e a marca do BidLegends
      const txt = ed.bb ? tr(`📰 "${ed.manchete}" — BidLegends. Monta o teu time: https://bidlegendsarena.com`, `📰 "${ed.manchete}" — BidLegends. Build your team: https://bidlegendsarena.com`)
        : tr(`📰 "${ed.manchete}" — Leilão Legends. Monta o teu time: https://leilaolegends.com`, `📰 "${ed.manchete}" — Leilão Legends. Build your team: https://leilaolegends.com`)
      if (blob) {
        const file = new File([blob], ed.offline ? 'o-martelo-torneio.png' : 'o-martelo-sala.png', { type: 'image/png' })
        const sd = { files: [file], title: 'O MARTELO', text: txt }
        if (navigator.canShare?.(sd)) { try { await navigator.share(sd) } catch { /* cancelou */ } return }
        // sem share de arquivo (desktop): baixa a imagem
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a'); a.href = url; a.download = ed.offline ? 'o-martelo-torneio.png' : 'o-martelo-sala.png'; a.click()
        setTimeout(() => URL.revokeObjectURL(url), 4000)
        return
      }
      if (navigator.share) { try { await navigator.share({ text: txt }) } catch { /* cancelou */ } }
    } catch { /* imagem falhou — não trava a tela */ }
    finally { travaRef.current = false; setBusy(false) }
  }

  if (!ed.campeaoLiga) return null
  return <JornalDaSala ed={ed} onCompartilhar={compartilhar} compartilhando={busy} />
}
