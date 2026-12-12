// 🏀 trava (12/12): o "Mude o plano" do basquete usa a MESMA conta do futebol, com as posições do basquete.
// Garrafão = ala-pivô (MEI) + pivô (ATA) · Bola de 3 = armador (GOL) + ala-armador (LAT) + ala (ZAG). Rodar: npm run basquete-plano
import assert from 'node:assert/strict'
const { footballPlanModifiers, DEFAULT_FOOTBALL_PLAN } = await import('../src/escalacao/football-live-tactics.ts')
const c = (pos: string, v: number) => ({ id: pos + v, pos, lo: v, hi: v }) as never
const pivos = [c('GOL', 70), c('LAT', 70), c('ZAG', 70), c('MEI', 95), c('ATA', 95)]
const chutadores = [c('GOL', 95), c('LAT', 95), c('ZAG', 95), c('MEI', 70), c('ATA', 70)]
const p = (attack: string) => ({ ...DEFAULT_FOOTBALL_PLAN, attack }) as never
assert.ok(footballPlanModifiers(p('middle'), pivos, [], true).attack > 0, 'garrafão rende com pivôs fortes')
assert.ok(footballPlanModifiers(p('middle'), chutadores, [], true).attack < 0, 'garrafão não rende com pivôs fracos')
assert.ok(footballPlanModifiers(p('wings'), chutadores, [], true).attack > 0, 'bola de 3 rende com armadores fortes')
assert.ok(footballPlanModifiers(p('wings'), pivos, [], true).attack < 0, 'bola de 3 não rende com armadores fracos')
// futebol igual a antes: 'middle' = só MEI, 'wings' = LAT + ATA
assert.equal(footballPlanModifiers(p('middle'), pivos, []).attack, footballPlanModifiers(p('middle'), pivos, [], false).attack, 'futebol não mudou')
console.log('TUDO OK — Mude o plano do basquete: Garrafão pelos pivôs, Bola de 3 pelos armadores; futebol igual')
