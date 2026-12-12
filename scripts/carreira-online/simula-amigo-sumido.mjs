// 🌐 01/12: leilão de ABERTURA da carreira online com o convidado sumido (não dá lance nem pesca no monte).
// Mostra com quantos jogadores cada clube de gente termina. Só memória, rede bloqueada.   node scripts/carreira-online/simula-amigo-sumido.mjs
import { createServer } from 'vite'
globalThis.fetch = async () => { throw Error('rede bloqueada') }
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'silent' })
try {
  const { reducer, INITIAL } = await vite.ssrLoadModule('/src/escalacao/store.tsx')
  let s = reducer(structuredClone(INITIAL), { type: 'START_CAREER_SOLO', teamName: 'Neymarzetti', formation: '4-3-3', rivals: 3, league: 'todos', co2: { sala: 'sim', nomes: ['Neymarzetti', 'Futpoint FC'], assento: 0 } })
  const passos = {}
  for (let i = 0; i < 4000 && (s.screen === 'auction' || s.screen === 'monte' || s.screen === 'cerimonia'); i++) {
    const k = s.screen + ':' + s.phase; passos[k] = (passos[k] ?? 0) + 1
    if (s.screen === 'cerimonia') { s = reducer({ ...s, cerimoniaDeadline: 1 }, { type: 'FINISH_CEREMONY' }); continue }
    if (s.screen === 'monte') {
      if (process.env.ENCERRA) { s = reducer(s, { type: 'CO2_ENCERRA_MONTE' }); continue } // o dono encerra o monte na 1ª vez
      const vez = s.monteOrder[s.monteIdx]
      if (vez === 0) { const c = s.monte.find(c => { const m = s.managers[0]; return m.squad.filter(x => x.pos === c.pos).length < 6 }); s = c ? reducer(s, { type: 'MONTE_PICK', mgrId: 0, cardId: c.id }) : reducer(s, { type: 'MONTE_PASS', mgrId: 0 }) }
      else s = reducer({ ...s, monteDeadline: 1 }, { type: 'MONTE_TIMEOUT' })
      continue
    }
    if (s.phase === 'envelope' || s.phase === 'resq_envelope') {
      if (!s.submitted.includes(0)) s = reducer(s, { type: 'SUBMIT_ENVELOPE', mgrId: 0, bids: s.currentCards.slice(0, 3).map(c => ({ cardId: c.id, amount: 3 })) })
      s = reducer({ ...s, phaseDeadline: 1 }, { type: 'FORCE_SEAL' }); continue
    }
    if (s.phase === 'reveal' || s.phase === 'resq_reveal') { s = reducer(s, { type: 'ADVANCE_REVEAL' }); continue }
    if (s.phase === 'tiebreak') { s = reducer({ ...s, phaseDeadline: 1 }, { type: 'FORCE_TIEBREAK' }); continue }
    console.log('parou em', s.screen, s.phase); break
  }
  console.log('tela final:', s.screen, '· passos', JSON.stringify(passos))
  for (const m of s.managers.filter(m => m.isHuman)) {
    const pos = ['GOL', 'LAT', 'ZAG', 'MEI', 'ATA'].map(p => `${p} ${m.squad.filter(c => c.pos === p).length}`).join(' · ')
    console.log(`${m.teamName}: ${m.squad.length} jogadores (${pos}) · caixa ${m.money}`)
  }
  const fut = s.managers.find(m => m.teamName === 'Futpoint FC')
  if (s.screen !== 'season' || fut.squad.filter(c => !c.fake).length < 11 || fut.money !== 100) { console.log('❌ o convidado sumido não saiu com 11 de graça'); process.exitCode = 1 }
  else console.log('✅ ninguém sai do leilão sem time (11 sobras de graça)')
} finally { await vite.close() }
