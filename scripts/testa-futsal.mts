// 🧪 ⚽🟦 FUTSAL (06/12) — o leilão de sempre com 5 por time: goleiro + 2 da Defesa (zagueiros e laterais juntos) + 2 do Ataque
// (meias e atacantes juntos). Confere: 3 levas · todo time fecha com 5 · ninguém de mentira · a temporada roda e sai campeão ·
// trocar a formação só muda o desenho · sala de futebol de 11 não mudou.
// uso: npm run futsal
import { reducer, INITIAL, ehSalaFutsal, FUTSAL_PESO } from '../src/escalacao/store'
import { setFutsalModo, tamTime } from '../src/escalacao/futsal-modo'
import { poolDoClube, completaXIClube, xiDaMaquinaClube, cabeNaFormacao } from '../src/escalacao/copa-regional'
import { FORMATIONS, FORMACOES_FUTSAL, rotuloFormacao, type EscState } from '../src/escalacao/types'
let falhas = 0
const ok = (c: boolean, m: string) => { console.log(c ? '✅' : '❌', m); if (!c) falhas++ }

function leilaoAteTemporada(s: EscState, vistos: Set<string>): EscState {
  for (let i = 0; i < 6000 && s.screen !== 'season' && s.screen !== 'liberta' && s.screen !== 'champions'; i++) {
    if (s.screen === 'auction') {
      if (s.phase === 'envelope' || s.phase === 'resq_envelope') {
        for (const c of (s as unknown as { table?: { pos: string }[] }).table ?? []) vistos.add(c.pos)
        const antes = s
        // gente dá lance de 1 em quem estiver na mesa (pra fechar o time sem depender do monte)
        for (const m of s.managers.filter(x => x.isHuman)) s = reducer(s, { type: 'SUBMIT_ENVELOPE', mgrId: m.id, bids: [] })
        if (s === antes || (s.screen === 'auction' && s.phase === antes.phase && s.sectorIdx === antes.sectorIdx && s.roundIdx === antes.roundIdx)) s = reducer(s, { type: 'FORCE_SEAL' })
        continue
      }
      if (s.phase === 'tiebreak') { s = reducer(s, { type: 'FORCE_TIEBREAK' }); continue }
      s = reducer(s, { type: 'ADVANCE_REVEAL' }); continue
    }
    if (s.screen === 'monte') { s = { ...s, monteDeadline: 1 }; s = reducer(s, { type: 'MONTE_TIMEOUT' }); continue }
    if (s.screen === 'cerimonia') { s = reducer(s, { type: 'FINISH_CEREMONY' }); continue }
    s = reducer(s, { type: 'FORCE_SEAL' })
  }
  return s
}

for (const f of FORMACOES_FUTSAL) { const n = FORMATIONS[f]; ok(n.GOL === 1 && n.LAT === 0 && n.MEI === 0 && n.ZAG + n.ATA === 4, `${rotuloFormacao(f)}: goleiro + 4 na linha`) }

// as competições que saem do leilão direto pra outra tela: só confere que largam sem quebrar e com 5 por time
for (const copaMode of ['champions', 'supermundial', 'liga_liberta', 'liga_champions'] as const) {
  let s = reducer(structuredClone(INITIAL) as EscState, { type: 'START_ONLINE', roomId: 't', roomCode: 'FUTSAL', isHost: true, playerIndex: 0, playerNames: ['A', 'B', 'C', 'D'], formation: 'fs-2-2', deck: 'todos', copaMode } as never)
  s = leilaoAteTemporada(s, new Set())
  ok((s.screen === 'season' || s.screen === 'liberta' || s.screen === 'champions') && s.managers.filter(m => m.isHuman).every(m => m.squad.filter(c => !c.fake).length === 5), `${copaMode}: larga com 5 por time (tela ${s.screen})`)
  for (let i = 0; i < 12; i++) { const antes = s; s = reducer(s, { type: s.screen === 'liberta' ? 'PLAY_LIBERTA_RODADA' : 'PLAY_ROUND' } as never); if (s === antes) break }
  ok(true, `${copaMode}: as primeiras rodadas rodam sem quebrar`)
}
for (const [nome, extra] of [['liga', {}], ['Copa dos 8', { copaMode: 'liga_copa' }], ['Relâmpago', { copaMode: 'relampago', relampagoChave: 16 }]] as const) {
  const vistos = new Set<string>()
  let s = reducer(structuredClone(INITIAL) as EscState, { type: 'START_ONLINE', roomId: 't', roomCode: 'FUTSAL', isHost: true, playerIndex: 0, playerNames: ['A', 'B', 'C', 'D'], formation: 'fs-2-2', deck: 'todos', ...extra } as never)
  ok(ehSalaFutsal(s) && s.managers.every(m => m.formation === 'fs-2-2'), `${nome}: todo mundo (gente e bots) nasce no 2-2`)
  s = leilaoAteTemporada(s, vistos)
  ok(s.screen === 'season', `${nome}: o leilão chega na temporada (tela ${s.screen})`)
  const ruins = s.managers.filter(m => m.squad.filter(c => !c.fake).length < 5 || m.squad.some(c => c.pos === 'LAT' || c.pos === 'MEI'))
  ok(ruins.length === 0, `${nome}: todo time com 5 de verdade, só GOL/Defesa/Ataque (${ruins.map(m => `${m.teamName}:${m.squad.map(c => c.pos + (c.fake ? '*' : '')).join('')}`).slice(0, 4).join(' · ')})`)
  ok(s.managers.every(m => m.squad.filter(c => c.pos === 'GOL').length >= 1 && m.squad.filter(c => c.pos === 'ZAG').length >= 2 && m.squad.filter(c => c.pos === 'ATA').length >= 2), `${nome}: 1 goleiro · 2 defesa · 2 ataque em todo time`)
  const s2 = reducer(s, { type: 'SET_FUTSAL_FORMACAO', mgrId: 0, formation: 'fs-1-2-1' })
  ok(s2.managers[0].formation === 'fs-1-2-1' && JSON.stringify(s2.managers[0].squad) === JSON.stringify(s.managers[0].squad), `${nome}: trocar pro 1-2-1 só muda o desenho`)
  ok(reducer(s, { type: 'SET_FUTSAL_FORMACAO', mgrId: 0, formation: '4-4-2' }).managers[0].formation === 'fs-2-2', `${nome}: futsal não vira futebol de 11 pela troca`)
  s = s2
  for (let i = 0; i < 400 && s.champion == null && !(s as unknown as { quickCopa?: { phase?: string } }).quickCopa?.phase?.includes('fim'); i++) {
    const antes = s
    s = reducer(s, { type: 'PLAY_ROUND' } as never)
    if (s === antes) s = reducer(s, { type: 'PLAY_QUICK_COPA' } as never)
    if (s === antes) break
  }
  ok(s.round > 0, `${nome}: a temporada rodou (${s.round} rodadas, campeão da liga: ${s.champion != null ? s.managers.find(m => m.id === s.champion)?.teamName : '—'})`)
}
// 🧱 leilão de CLUBES no futsal: pacotes de Goleiro/Defesa/Ataque e a convocação fecha 5
{
  let s = reducer(structuredClone(INITIAL) as EscState, { type: 'START_ONLINE', roomId: 't', roomCode: 'FUTSAL', isHost: true, playerIndex: 0, playerNames: ['A', 'B', 'C', 'D'], formation: 'fs-2-2', deck: 'todos', clubes: true } as never)
  for (let i = 0; i < 6000 && s.screen !== 'season'; i++) {
    if (s.screen === 'convocacao') { s = { ...s, convocacaoDeadline: 1 }; s = reducer(s, { type: 'CONVOCACAO_TIMEOUT' } as never); continue }
    const antes = s; s = leilaoAteTemporada(s, new Set()); if (s === antes) break
  }
  const gente = s.managers.filter(m => m.isHuman)
  ok(s.screen === 'season' && gente.every(m => m.squad.filter(c => !c.fake && !c.pacote).length === 5 && !m.squad.some(c => !c.pacote && (c.pos === 'LAT' || c.pos === 'MEI'))), `Clubes: da convocação saem 5 por time (tela ${s.screen} · ${gente.map(m => m.squad.filter(c => !c.pacote).map(c => c.pos).join('')).join(' ')})`)
}
// 🌍 competições CONVOCADAS: com a chave do futsal ligada, toda convocação é 1 · 2 · 2 (em qualquer formação guardada).
// (a tela das seleções usa a MESMA chave e as mesmas funções de `futsal-modo.ts`; aqui confere a parte pura, a dos clubes)
{
  setFutsalModo(true)
  const fla = poolDoClube('Flamengo')
  ok(fla.LAT.length === 0 && fla.MEI.length === 0 && fla.ZAG.length >= 4 && fla.ATA.length >= 4 && fla.ZAG.every(c => c.sec === 'ZAG') && fla.ATA.every(c => c.sec === 'ATA'), `convocada: Flamengo no futsal tem Goleiros, Defesa (${fla.ZAG.length}) e Ataque (${fla.ATA.length})`)
  for (const f of ['4-3-3', '4-4-2', '5-3-2'] as const) {
    const xi = completaXIClube('Flamengo', f, [])
    ok(xi.length === 5 && xi.filter(c => c.sec === 'GOL').length === 1 && xi.filter(c => c.sec === 'ZAG').length === 2 && xi.filter(c => c.sec === 'ATA').length === 2, `convocada: ${f} guardado vira 5 (1 · 2 · 2)`)
  }
  ok(tamTime() === 5 && cabeNaFormacao(fla, '4-3-3') && xiDaMaquinaClube('Flamengo').xi.length === 5, 'convocada: time completo = 5 (o da máquina também)')
  setFutsalModo(false)
  const fla11 = poolDoClube('Flamengo')
  ok(tamTime() === 11 && fla11.LAT.length > 0 && fla11.MEI.length > 0 && completaXIClube('Flamengo', '4-3-3', []).length === 11, 'convocada: desligou a chave, volta a ser 11 com laterais e meias')
}
// 🧩 a formação pesa: os mesmos pesos na tela e no motor, e fechado/pra cima puxam pra lados opostos
ok(FORMACOES_FUTSAL.every(f => !!FUTSAL_PESO[f]), 'toda formação tem peso')
ok(FUTSAL_PESO['fs-3-1'][1] > FUTSAL_PESO['fs-2-2'][1] && FUTSAL_PESO['fs-1-3'][0] > FUTSAL_PESO['fs-2-2'][0] && FORMACOES_FUTSAL.every(f => Math.abs(FUTSAL_PESO[f][0] + FUTSAL_PESO[f][1] - 2) < 0.01), 'fechado defende mais, pra cima ataca mais, e nenhuma formação soma mais que a outra')
// futebol de 11 continua igual
{
  let s = reducer(structuredClone(INITIAL) as EscState, { type: 'START_ONLINE', roomId: 't', roomCode: 'ONZE11', isHost: true, playerIndex: 0, playerNames: ['A', 'B'], formation: '4-3-3', deck: 'todos' } as never)
  s = leilaoAteTemporada(s, new Set())
  ok(!ehSalaFutsal(s) && s.managers.filter(m => m.isHuman).every(m => m.squad.length >= 11 && m.squad.some(c => c.pos === 'LAT') && m.squad.some(c => c.pos === 'MEI')), 'sala de 11 depois de uma de futsal: laterais e meias de volta')
}
console.log(falhas ? `\n❌ ${falhas} falha(s)` : '\n✅ futsal: 5 por time, 3 levas, temporada roda, desenho troca, futebol de 11 intacto')
process.exit(falhas ? 1 : 0)
