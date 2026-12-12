import { cartasFutsalDoBaralho } from '../src/escalacao/futsal-baralho'
// 🧪 ⚽🟦 FUTSAL (06/12) — o leilão de sempre com 5 por time: goleiro + 2 da Defesa (zagueiros e laterais juntos) + 2 do Ataque
// (meias e atacantes juntos). Confere: 3 levas · todo time fecha com 5 · ninguém de mentira · a temporada roda e sai campeão ·
// trocar a formação só muda o desenho · sala de futebol de 11 não mudou.
// uso: npm run futsal
import { reducer, INITIAL, ehSalaFutsal, FUTSAL_PESO, chavesDoBaralhoAtivo } from '../src/escalacao/store'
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
// 🃏 07/12 (Diego): as cartas SÓ DO FUTSAL (Falcão, Manoel Tobias, Ricardinho, Leozinho) entram no 5 contra 5 e em mais nenhum leilão
{
  const so = ['Falcão|Malwee/Jaraguá', 'Manoel Tobias|Vasco', 'Ricardinho|Inter Movistar', 'Leozinho|Magnus']
  const tem = (deck: string, formation: string) => { reducer(structuredClone(INITIAL) as EscState, { type: 'START_ONLINE', roomId: 't', roomCode: 'FZ', isHost: true, playerIndex: 0, playerNames: ['A', 'B'], formation, deck } as never); const k = chavesDoBaralhoAtivo(); return so.filter(c => k.has(c)) }
  ok(tem('todos', 'fs-2-2').length === 4, `cartas do futsal: as 4 no futsal com o baralho Todos (${tem('todos', 'fs-2-2').join(', ')})`)
  ok(JSON.stringify(tem('br', 'fs-2-2')) === JSON.stringify(['Falcão|Malwee/Jaraguá', 'Manoel Tobias|Vasco', 'Leozinho|Magnus']), 'cartas do futsal: baralho Brasil leva só as de clube brasileiro')
  ok(JSON.stringify(tem('eu', 'fs-2-2')) === JSON.stringify(['Ricardinho|Inter Movistar']), 'cartas do futsal: baralho Europa leva só o Ricardinho')
  ok(tem('todos', '4-3-3').length === 0 && tem('br', '4-4-2').length === 0, 'cartas do futsal: NENHUMA no leilão de 11')
  const isTobias = (c: { name: string; club: string; year: number }) => c.name === 'Manoel Tobias' && c.club === 'Vasco' && c.year === 2000
  const tobias = cartasFutsalDoBaralho('br', 'ATA').find(isTobias)
  ok(tobias?.fame === 5 && tobias.lo === 94 && tobias.hi === 99 && !cartasFutsalDoBaralho('br', 'ZAG').some(isTobias), 'Manoel Tobias: Lenda do Ataque 94–99, ausente da Defesa')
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
// 🏆 CONVOCADAS DO COMEÇO AO FIM (07/12, Diego: *"então testa"*): a ficha é montada, cada time entra com 5 (o de gente com a
// convocação dele ou com o castigo; o de máquina com os melhores), o torneio inteiro roda e sai campeão — Libertadores, Champions,
// Super Mundial e regional, 40 sementes cada. E todo gol é de alguém que está em campo.
{
  setFutsalModo(true)
  const L: any = await import('../src/escalacao/liberta-sala'), CH: any = await import('../src/escalacao/champions-sala'), MU: any = await import('../src/escalacao/mundial-sala'), RG: any = await import('../src/escalacao/copa-regional')
  const lugares = Array.from({ length: 20 }, (_, i) => ({ id: i, nome: `Time ${i + 1}`, humano: i < 4 }))
  const uid = new Map(lugares.filter(l => l.humano).map(l => [l.id, `u${l.id}`]))
  const cincoDe = (clube: string) => { const p = RG.poolDoClube(clube); return [p.GOL[0], p.ZAG[0], p.ZAG[1], p.ATA[0], p.ATA[1]].map((c: any) => `${c.name}|${c.club}|${c.year}`) }
  const confere = (nome: string, ents: any[], gols: any[]) => {
    const ruins = ents.filter(e => e.xi.length !== 5 || e.xi.filter((c: any) => c.sec === 'GOL').length !== 1 || e.xi.filter((c: any) => c.sec === 'ZAG').length !== 2 || e.xi.filter((c: any) => c.sec === 'ATA').length !== 2)
    if (ruins.length) ok(false, `${nome}: time fora do 1 · 2 · 2 (${ruins.slice(0, 3).map(e => `${e.pais}:${e.xi.map((c: any) => c.sec).join('')}`).join(' · ')})`)
    const emCampo = new Set(ents.flatMap(e => e.xi.map((c: any) => c.name)))
    const fantasma = gols.filter(g => g && typeof g.name === 'string' && g.name && !emCampo.has(g.name))
    if (fantasma.length) ok(false, `${nome}: gol de quem não está em campo (${fantasma.slice(0, 3).map(g => g.name).join(', ')})`)
  }
  const golsDe = (m: unknown): any[] => { const out: any[] = []; const anda = (v: any) => { if (!v || typeof v !== 'object') return; if (Array.isArray(v)) { v.forEach(anda); return } if (Array.isArray(v.ev)) out.push(...v.ev); Object.values(v).forEach(anda) }; anda(m); return out }
  let n = 0
  for (let seed = 1; seed <= 40; seed++) {
    // Libertadores: u0 convocou os 5 dele · u1 escolheu clube e não convocou (castigo) · u2/u3 não escolheram nada
    const pl = new Map([['u0', { pais: 'Peñarol', form: '4-3-3', xiKeys: cincoDe('Peñarol') }], ['u1', { pais: 'Universitario', form: '4-4-2', xiKeys: [] }]])
    const fl = L.montaFichaLiberta(lugares, uid, pl, seed * 7919, 1), el = L.entrantesLiberta(fl, 'u0'), ml = L.simulaLibertaSala(el, fl.seed)
    confere('Libertadores', el, golsDe(ml)); if (seed === 1) ok(JSON.stringify(el[0].xi.map((c: any) => `${c.name}|${c.club}|${c.year}`).sort()) === JSON.stringify(cincoDe('Peñarol').sort()), 'Libertadores: quem convocou joga com os 5 que escolheu')
    if (!(ml.campeao >= 0 && ml.campeao < el.length)) ok(false, `Libertadores seed ${seed}: sem campeão`)
    const pc = new Map([['u0', { pais: 'Kairat', form: '4-3-3', xiKeys: [] }]])
    const fc = CH.montaFichaChampions(lugares, uid, pc, seed, 1), ec = CH.entrantesChampions(fc, 'u0'), mc = CH.simulaChampionsSala(ec, seed)
    confere('Champions', ec, golsDe(mc)); if (!(mc.campeao >= 0 && mc.campeao < ec.length)) ok(false, `Champions seed ${seed}: sem campeão`)
    const pm = new Map([['u0', { pais: 'Fluminense', form: '4-3-3', xiKeys: cincoDe('Fluminense') }]])
    const fm = MU.montaFichaMundial(lugares, uid, pm, seed * 31, 1), em = MU.entrantesMundial(fm, 'u0'), mm = MU.simulaMundialSala(em, fm.seed)
    confere('Super Mundial', em, golsDe(mm)); if (!(mm.campeao >= 0 && mm.campeao < em.length)) ok(false, `Super Mundial seed ${seed}: sem campeão`)
    const er = ['Flamengo', 'Fluminense', 'Vasco', 'Botafogo', 'Palmeiras', 'Corinthians', 'São Paulo', 'Santos'].map(c => ({ club: c, you: false, pais: c, xi: RG.xiDaMaquinaClube(c).xi, str: RG.forcaDoXI(RG.xiDaMaquinaClube(c).xi) }))
    const mr = RG.simulaRegional(er, seed)
    confere('Regional', er, golsDe(mr)); if (!(mr.campeao >= 0 && mr.campeao < er.length)) ok(false, `Regional seed ${seed}: sem campeão`)
    n++
  }
  ok(n === 40, 'convocadas do começo ao fim: Libertadores, Champions, Super Mundial e regional rodam 40 vezes com 5 por time e saem com campeão')
  setFutsalModo(false)
}
// 🤝 DUPLAS no futsal: cada um lacra só a leva dele (Goleiro · Defesa · Ataque); o parceiro é recusado; o time fecha com 5
{
  const duplas = { 0: { ownerUid: 'a1', ownerName: 'A1', partnerUid: 'a2', partnerName: 'A2', cats: { GOL: 'a1', ZAG: 'a2', ATA: 'a1', LAT: 'a2', MEI: 'a2', MONTE: 'a1', CONV: 'a1' } }, 1: { ownerUid: 'b1', ownerName: 'B1', partnerUid: 'b2', partnerName: 'B2', cats: { GOL: 'b2', ZAG: 'b1', ATA: 'b2', LAT: 'b1', MEI: 'b1', MONTE: 'b2', CONV: 'b1' } } }
  let s = reducer(structuredClone(INITIAL) as EscState, { type: 'START_ONLINE', roomId: 't', roomCode: 'FUTSAL', isHost: true, playerIndex: 0, playerNames: ['A1|A2', 'B1|B2'], seatUids: ['a1', 'b1'], duplasMode: true, duplas, youUid: 'a1', formation: 'fs-2-2', deck: 'todos' } as never)
  let recusou = 0, aceitou = 0, levas = new Set<string>()
  for (let i = 0; i < 6000 && s.screen !== 'season'; i++) {
    if (s.screen === 'auction' && (s.phase === 'envelope' || s.phase === 'resq_envelope')) {
      const pos = (s.currentCards?.[0] as { pos?: string } | undefined)?.pos ?? ''
      levas.add(pos)
      for (const m of s.managers.filter(x => x.isHuman)) {
        const d = (s.duplas as any)?.[m.id]; const dono = d?.cats?.[pos], outro = dono === d?.ownerUid ? d?.partnerUid : d?.ownerUid
        const mesa = (s.currentCards ?? []).slice(0, 2).map((c: any) => ({ cardId: c.id, amount: 3 + m.id }))
        const r1 = reducer(s, { type: 'SUBMIT_ENVELOPE', mgrId: m.id, bids: mesa, by: outro } as never); if (r1 === s || !r1.submitted.includes(m.id)) recusou++; else ok(false, `dupla: o parceiro lacrou a leva ${pos} que não é dele`)
        const antes = s; s = reducer(s, { type: 'SUBMIT_ENVELOPE', mgrId: m.id, bids: mesa, by: dono } as never); if (s !== antes) aceitou++
      }
      continue
    }
    const antes = s; s = leilaoAteTemporada(s, new Set()); if (s === antes) break
  }
  ok(s.screen === 'season' && recusou > 0 && aceitou > 0 && !levas.has('LAT') && !levas.has('MEI'), `dupla: quem manda lacra (${aceitou}×), o parceiro é barrado (${recusou}×), só 3 levas (${[...levas].join(' · ')})`)
  ok(s.managers.filter(m => m.isHuman).every(m => m.squad.filter(c => !c.fake).length === 5), 'dupla: os dois times fecham com 5')
}
// 🧭 quem fica onde (07/12): os 2 primeiros da lista são da Defesa, os 2 últimos do Ataque. Defensor nunca é o mais adiantado e
// atacante nunca é o último homem — na quadra do jogo (`FUTSAL_VAGAS`: profundidade 1 = atrás) e no campinho (lido do arquivo: y maior = atrás).
{
  const { FUTSAL_VAGAS } = await import('../src/escalacao/campo2d-motor')
  const { readFileSync } = await import('node:fs')
  const fonte = readFileSync(new URL('../src/escalacao/futsal-campinho.tsx', import.meta.url), 'utf8')
  for (const f of FORMACOES_FUTSAL) {
    const v = FUTSAL_VAGAS[f].map(x => x[1])
    ok(Math.min(v[2], v[3]) < Math.min(v[0], v[1]) && Math.max(v[0], v[1]) > Math.max(v[2], v[3]), `${rotuloFormacao(f)} na quadra: o mais adiantado é do Ataque e o último homem é da Defesa`)
    const m = fonte.match(new RegExp(`'${f}': \\[\\[(\\d+), (\\d+)\\], \\[(\\d+), (\\d+)\\], \\[(\\d+), (\\d+)\\], \\[(\\d+), (\\d+)\\]\\]`))
    const y = m ? [m[2], m[4], m[6], m[8]].map(Number) : []
    ok(y.length === 4 && Math.min(y[2], y[3]) < Math.min(y[0], y[1]) && Math.max(y[0], y[1]) > Math.max(y[2], y[3]), `${rotuloFormacao(f)} no campinho: idem (${y.join(' ')})`)
  }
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
