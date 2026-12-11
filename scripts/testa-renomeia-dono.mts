// 🧪 troca do nome do clube na carreira salva do dono (renomeia-dono.ts): o clube dele leva tudo junto e o bot do assento do
// batismo vira um nome neutro (sem xará do próprio clube). Uso: npx tsx --import ./scripts/node-stub-reg.mjs scripts/testa-renomeia-dono.mts
import { trocaNomeNoSave } from '../src/escalacao/renomeia-dono.ts'
import { migrateTeamNames } from '../src/escalacao/store.tsx'
let f = 0
const ok = (c: boolean, m: string) => { console.log(c ? '✅' : '❌', m); if (!c) f++ }
const save = () => ({
  managers: [{ id: 0, isHuman: true, teamName: 'Real Torres EC', name: 'Marcelo', squad: [] }, { id: 1, isHuman: false, teamName: 'Campo de Terra SC', squad: [] }, { id: 2, isHuman: false, teamName: 'Flamengo', squad: [] }],
  careerPlacements: { 'Real Torres EC': 'D', 'Campo de Terra SC': 'V', Flamengo: 'A' },
  careerHonors: { 'Real Torres EC': { A: 0, B: 0, C: 0, D: 2, V: 3 } },
  clubCash: { 'Real Torres EC': 38, 'Campo de Terra SC': 5 },
  careerRivals: [{ team: 'Campo de Terra SC' }],
  news: ['Real Torres EC vence de virada'],
}) as any
const E = 'marcelinho77augusto77@gmail.com'
const a = migrateTeamNames(trocaNomeNoSave(save(), E))
const eu = a.managers.find((m: any) => m.isHuman)
ok(eu.teamName === 'Sporting Alagoas', 'clube do dono vira Sporting Alagoas')
ok(a.careerPlacements['Sporting Alagoas'] === 'D', 'a divisão dele vai junto (Série D)')
ok(a.careerHonors['Sporting Alagoas']?.D === 2 && a.careerHonors['Sporting Alagoas']?.V === 3, 'os títulos vão junto')
ok(a.clubCash['Sporting Alagoas'] === 38, 'o caixa vai junto')
const bot = a.managers.find((m: any) => m.id === 1)
ok(bot.teamName === 'Campo Batido FC' && a.careerPlacements['Campo Batido FC'] === 'V' && a.clubCash['Campo Batido FC'] === 5, 'o bot do assento vira Campo Batido FC com a Várzea e o caixa dele')
ok(a.managers.filter((m: any) => m.teamName === 'Sporting Alagoas').length === 1, 'nenhum xará do clube dele na tabela')
ok(!JSON.stringify(a).includes('Real Torres'), 'não sobra "Real Torres" em lugar nenhum')
ok(trocaNomeNoSave(save(), 'outra@conta.com').managers[0].teamName === 'Real Torres EC', 'outra conta: nada muda')
const b = trocaNomeNoSave(a, E)
ok(JSON.stringify(b) === JSON.stringify(a), 'abrir de novo não muda mais nada')
console.log(f ? `\n❌ ${f} falha(s)` : '\n✅ troca de nome do dono: tudo junto, sem xará, uma vez só')
process.exit(f ? 1 : 0)
