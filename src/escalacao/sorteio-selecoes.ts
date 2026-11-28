// 🎲🌍 PISTAS DO SORTEIO AO VIVO DAS SELEÇÕES (28/11, Diego: *"Todos convocando sim"*) — Copa do Mundo, Eurocopa e Copa América.
// Só FATO conhecido (regra "não inventar"): continente/confederação e títulos de verdade. Onde a resposta é discutível
// (Rep. Tcheca × Tchecoslováquia, Rússia × URSS na Euro), a pista cai pro continente e não afirma nada.
import { getLang } from './lang'
import { countryPool } from './copa-mundo'

const SUL = ['Brasil', 'Argentina', 'Uruguai', 'Colômbia', 'Equador', 'Paraguai', 'Chile', 'Peru', 'Bolívia', 'Venezuela']
const CONCACAF = ['México', 'EUA', 'Estados Unidos', 'Canadá', 'Costa Rica', 'Jamaica', 'Panamá', 'Honduras', 'Haiti', 'Trinidad e Tobago']
const AFRICA = ['Senegal', 'Camarões', 'Costa do Marfim', 'Gana', 'Marrocos', 'Argélia', 'Nigéria', 'Egito', 'Mali', 'Angola', 'África do Sul', 'Congo', 'Zimbábue', 'Guiné', 'Libéria', 'Gabão', 'RD Congo', 'Togo', 'Cabo Verde', 'Tunísia']
const ASIA = ['Japão', 'Coreia do Sul', 'China', 'Arábia Saudita', 'Irã', 'Austrália', 'Catar', 'Iraque']
const CONT = new Map<string, [string, string, string]>()
for (const p of SUL) CONT.set(p, ['🌎', 'América do Sul', 'South America'])
for (const p of CONCACAF) CONT.set(p, ['🌎', 'América do Norte e Central', 'North & Central America'])
for (const p of AFRICA) CONT.set(p, ['🌍', 'África', 'Africa'])
for (const p of ASIA) CONT.set(p, ['🌏', 'Ásia e Oceania', 'Asia & Oceania'])

/** títulos de Eurocopa (até 2024) — só os sem discussão de herança */
const EUROS: Record<string, number> = { Espanha: 4, Alemanha: 3, Itália: 2, França: 2, Holanda: 1, Dinamarca: 1, Grécia: 1, Portugal: 1 }
const EURO_DISCUTIVEL = new Set(['Rep. Tcheca', 'Rússia', 'Eslováquia'])

const en = () => getLang() === 'en'
function continente(pais: string): string {
  const c = CONT.get(pais) ?? ['🌍', 'Europa', 'Europe']
  return `${c[0]} ${en() ? c[2] : c[1]}`
}
function craque(pais: string): string | null {
  let melhor: { name: string; v: number } | null = null
  for (const sec of Object.values(countryPool(pais))) for (const c of sec) { const v = (c.lo + c.hi) / 2; if (!melhor || v > melhor.v) melhor = { name: c.name, v } }
  return melhor ? `⭐ ${melhor.name}` : null
}

/** as 2 pistas da bolinha: 1ª vaga, 2ª o craque. Euro: 1ª = títulos de Euro (a Europa inteira tem o mesmo continente). */
export function pistasDaSelecao(pais: string, euro?: 24 | 16): string[] {
  let p1: string
  if (euro === 24) {
    const n = EUROS[pais]
    p1 = n ? (en() ? `🏆 ${n} Euro title${n > 1 ? 's' : ''}` : `🏆 ${n} Euro${n > 1 ? 's' : ''}`)
      : EURO_DISCUTIVEL.has(pais) ? continente(pais) : (en() ? '🏆 never won the Euro' : '🏆 nunca ganhou a Euro')
  } else p1 = continente(pais) // Copa do Mundo e Copa América (aqui separa América do Sul × Concacaf)
  return [p1, craque(pais)].filter((x): x is string => !!x)
}
