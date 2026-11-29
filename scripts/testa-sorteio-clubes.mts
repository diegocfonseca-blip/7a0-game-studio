// 🎲 trava do sorteio ao vivo dos clubes (28/11): só técnicos de gente, clube único, sempre os N mais fortes, tempo certo
import { montaSorteio, duracaoSorteioMs, urnaDeClubes, SORTEIO_INTRO_MS, SORTEIO_POR_MS, SORTEIO_FIM_MS } from '../src/escalacao/sorteio-clubes-regra'
let falhas = 0
const ok = (c: boolean, m: string) => { if (!c) { falhas++; console.log('❌', m) } }
const clubes = Array.from({ length: 32 }, (_, i) => `Clube${i}`)
for (let n = 1; n <= 20; n++) for (let k = 0; k < 50; k++) {
  const uids = Array.from({ length: n }, (_, i) => `u${i}`)
  const d = montaSorteio(uids, clubes, 0)
  ok(d.sorteio.length === n, `n=${n}: todo técnico de gente sai no sorteio`)
  ok(new Set(d.sorteio.map(x => x.uid)).size === n && d.sorteio.every(x => uids.includes(x.uid)), `n=${n}: só os técnicos da sala, sem repetir`)
  ok(new Set(d.sorteio.map(x => x.clube)).size === n, `n=${n}: clube nunca repete`)
  ok(d.sorteio.every(x => clubes.indexOf(x.clube) < n), `n=${n}: só os ${n} clubes mais fortes`)
}
ok(urnaDeClubes(clubes, 6).join() === clubes.slice(0, 6).join(), 'urna = os N mais fortes')
ok(duracaoSorteioMs(10) === SORTEIO_INTRO_MS + 10 * SORTEIO_POR_MS + SORTEIO_FIM_MS, 'duração')
ok(montaSorteio(['a', 'b', 'c'], ['X', 'Y'], 0).sorteio.length === 2, 'menos clubes que gente: nunca inventa clube')
console.log(falhas ? `❌ ${falhas} falhas` : '✅ sorteio dos clubes ok')
process.exit(falhas ? 1 : 0)
