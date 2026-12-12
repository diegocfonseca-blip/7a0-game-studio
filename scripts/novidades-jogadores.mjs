// ─── 🎴 MUDANÇAS DO BARALHO, AUTOMÁTICAS (Diego 16/08) ────────────────────
//
// Pedido do Diego, com estas palavras: *"Jogadores mesma coisa: sempre que eu
// incluir, remover ou mudar níveis ou categorias, joga automático na área de
// recém-lançados também"*.
//
// Como funciona, sem mágica:
//   1. Este script LÊ o baralho de verdade (`data.ts`, os TRÊS catálogos:
//      Brasil, Europa e Resto do Mundo).
//   2. Compara com a FOTO da última vez (`scripts/catalogo-snapshot.json`).
//   3. Escreve o que mudou em `src/escalacao/novidades-jogadores.ts` — entrou,
//      saiu, mudou de nível, virou/deixou de ser promessa ou folclórico.
//   4. Tira uma foto nova pra próxima comparação.
//
// Ou seja: ninguém escreve novidade de jogador na mão. Mexeu no baralho, roda
// `npm run novidades` e a home já conta. A foto mora FORA do `src/` de
// propósito — ela não entra no bundle, então isso custa **0 KB** pra quem joga
// (só o arquivinho das mudanças, que é curto).
//
// ⚠️ A foto é a memória. Se ela sumir, a primeira rodada acha que TODO mundo é
// novo — por isso ela é versionada no git junto com o baralho.
import { createServer } from 'vite'
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..')
const FOTO = join(raiz, 'scripts', 'catalogo-snapshot.json')
const SAIDA = join(raiz, 'src', 'escalacao', 'novidades-jogadores.ts')

const hoje = new Date().toLocaleDateString('en-CA', { timeZone: 'America/Sao_Paulo' })

// 🤫 CALADOS — mudança de baralho que é CONSERTO DE BUG, e conserto de bug não
// aparece pra quem joga. Regra do Diego: *"menos bugs, que nunca lance"*. A foto
// (`catalogo-snapshot.json`) ATUALIZA normal — só a linha da home não sai, então
// a mudança nunca mais é reclamada nas próximas rodadas do comando.
// Formato: `'<tipo>|<nome>'`, com um porquê do lado.
const CALADOS = new Set([
  'saiu|Kevin Keegan', // 08/12: a carta virou Hamburg 1979 (troca de clube, não saída)
  'saiu|Marcel Desailly', // 08/12: a carta virou Milan 1994 (troca de clube, não saída)
  'saiu|Erazo', // 28/08: era carta DUPLICADA do Frickson Erazo (mesma pessoa, Flamengo 2014)
  'saiu|Alan Ruschel', // 28/08: tinha 2016 E 2017; ficou só a de 2016, senão o nome repetia no post da Chape
  // 03/09: NÃO é bug — é a MESMA carta trocando de clube/ano (Real Madrid 2002 →
  // Juventus 1998, pedido do Diego). A foto compara por nome+clube+ano, então
  // uma troca dessas vira "saiu" + "entrou" da mesma pessoa no mesmo dia, e a
  // home ficaria dizendo que o Zidane saiu do jogo — o que é mentira. A linha
  // honesta está escrita à mão em `novidades.ts`.
  'saiu|Zinedine Zidane',
  'entrou|Zinedine Zidane',
])

// nível como a pessoa vê na carta (o mesmo vocabulário do jogo)
const NIVEL = { 5: 'lenda', 4: 'craque', 3: 'bom jogador', 2: 'bom jogador', 1: 'foi profissional' }
const nivelDe = c => (c.promessa ? 'promessa' : NIVEL[c.fame] ?? '—')

function achatar(cat, baralho) {
  const out = {}
  for (const pos of Object.keys(cat)) {
    for (const c of cat[pos]) {
      out[`${baralho}|${c.name}|${c.club}|${c.year}`] = { n: c.name, p: pos, f: c.fame, pr: !!c.promessa, fo: !!c.folk }
    }
  }
  return out
}

const server = await createServer({ server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' })
const data = await server.ssrLoadModule('/src/escalacao/data.ts')
await server.close()

// 🌎 O baralho MUNDO entra aqui desde 12/09 (pedido do Diego: *"o gerador de
// novidades tb tem q ter baralho mundo sim"*). Ele não tem seletor próprio na
// tela, mas a CARREIRA e o "todos juntos" usam ele, então carta nova de lá é
// novidade pra quem joga igual às outras.
const agora = { ...achatar(data.CATALOG, 'BR'), ...achatar(data.CATALOG_EU, 'EU'), ...achatar(data.CATALOG_WORLD, 'MUNDO') }
// o baralho vem do próprio começo da chave (antes era um startsWith('EU'), que
// mandaria todo o MUNDO pra 'BR' calado)
const baralhoDaChave = k => k.split('|')[0]
const antes = existsSync(FOTO) ? JSON.parse(readFileSync(FOTO, 'utf8')) : null

const mudancas = []
if (antes) {
  for (const [k, c] of Object.entries(agora)) {
    const a = antes[k]
    const baralho = baralhoDaChave(k)
    if (!a) { mudancas.push({ tipo: 'entrou', nome: c.n, baralho, nivel: nivelDe({ fame: c.f, promessa: c.pr }) }); continue }
    if (a.f !== c.f || a.pr !== c.pr) {
      const de = nivelDe({ fame: a.f, promessa: a.pr }), pra = nivelDe({ fame: c.f, promessa: c.pr })
      if (de !== pra) mudancas.push({ tipo: 'nivel', nome: c.n, baralho, de, para: pra })
    }
    if (a.fo !== c.fo) mudancas.push({ tipo: c.fo ? 'virou-folk' : 'saiu-folk', nome: c.n, baralho })
  }
  for (const [k, a] of Object.entries(antes)) {
    if (!agora[k]) mudancas.push({ tipo: 'saiu', nome: a.n, baralho: baralhoDaChave(k) })
  }
}

// tira os CALADOS antes de escrever na home (a foto já foi atualizada acima)
const caladas = mudancas.filter(m => CALADOS.has(`${m.tipo}|${m.nome}`))
if (caladas.length) mudancas.splice(0, mudancas.length, ...mudancas.filter(m => !CALADOS.has(`${m.tipo}|${m.nome}`)))

// junta com o que já estava escrito, pra mudança de semanas atrás não sumir
// só porque hoje ninguém mexeu no baralho.
let antigas = []
if (existsSync(SAIDA)) {
  const m = readFileSync(SAIDA, 'utf8').match(/export const MUDANCAS_JOGADORES: MudancaJogador\[\] = (\[[\s\S]*?\n\])/)
  if (m) { try { antigas = JSON.parse(m[1]) } catch {
    try { antigas = JSON.parse(m[1].replace(/(\w+):/g, '"$1":').replace(/'/g, '"').replace(/,(\s*[\]}])/g, '$1')) } catch { antigas = [] }
  } }
}
let todas = [...mudancas.map(m => ({ ...m, data: hoje })), ...antigas]
  // guarda no máximo 120 dias e 60 linhas — o resto é história velha
  .filter(m => Date.parse(m.data) >= Date.now() - 120 * 86400000)
  .slice(0, 60)

// ─── 🫧 ENTROU E SAIU NO MESMO DIA = NÃO ACONTECEU ──────────────────────────
// Achado em 22/09: eu criei duas cartas do Pinga de manhã, o Diego mandou tirar
// à tarde (*"deixe apenas o Pinga zagueiro do Internacional de 1984"*), e a home
// ia anunciar "Pinga entrou · Pinga saiu · Pinga saiu · Pinga (Vasco) entrou ·
// Pinga (Vasco) saiu" — cinco linhas sobre uma carta que jogador nenhum chegou a
// ver. É irmão da regra do Diego de 16/08 (*"bug nunca vira novidade"*): a home
// conta o que MUDOU PRO JOGADOR, e carta que nasceu e morreu no mesmo dia não
// mudou nada pra ninguém.
// Some o par inteiro (o entrou E o saiu), não só um dos dois.
const naoAconteceu = new Set()
for (const m of todas) {
  if (m.tipo !== 'entrou') continue
  if (todas.some(o => o.tipo === 'saiu' && o.nome === m.nome && o.baralho === m.baralho && o.data === m.data)) {
    naoAconteceu.add(`${m.nome}|${m.baralho}|${m.data}`)
  }
}
const sumiram = todas.filter(m => (m.tipo === 'entrou' || m.tipo === 'saiu') && naoAconteceu.has(`${m.nome}|${m.baralho}|${m.data}`)).length
if (sumiram) todas = todas.filter(m => !((m.tipo === 'entrou' || m.tipo === 'saiu') && naoAconteceu.has(`${m.nome}|${m.baralho}|${m.data}`)))

writeFileSync(SAIDA, `// ⚠️ ARQUIVO GERADO — não edite na mão.
// Sai do \`npm run novidades\`, que compara o baralho de hoje com a foto em
// \`scripts/catalogo-snapshot.json\`. Mexeu em jogador (entrou, saiu, mudou de
// nível ou de categoria)? Rode o comando e a home conta sozinha.
export interface MudancaJogador { data: string; tipo: 'entrou' | 'saiu' | 'nivel' | 'virou-folk' | 'saiu-folk'; nome: string; baralho: 'BR' | 'EU' | 'MUNDO'; nivel?: string; de?: string; para?: string }
export const MUDANCAS_JOGADORES: MudancaJogador[] = ${JSON.stringify(todas, null, 2)}
`)
writeFileSync(FOTO, JSON.stringify(agora))

const conta = t => mudancas.filter(m => m.tipo === t).length
console.log(antes
  ? `✅ ${mudancas.length} mudança(s) no baralho: ${conta('entrou')} entrou · ${conta('saiu')} saiu · ${conta('nivel')} mudou de nível · ${conta('virou-folk') + conta('saiu-folk')} mudou de categoria`
  : `📸 Primeira foto do baralho tirada (${Object.keys(agora).length} cartas). Da próxima vez que alguém mexer, a mudança sai sozinha.`)
console.log(`   ${SAIDA.replace(raiz + '/', '')} · ${todas.length} linha(s) na home`)
if (caladas.length) console.log(`   🤫 ${caladas.length} calada(s) de propósito (conserto de bug não vira novidade): ${caladas.map(m => `${m.nome} (${m.tipo})`).join(', ')}`)
if (sumiram) console.log(`   🫧 ${sumiram} linha(s) sumiram: carta que entrou E saiu no MESMO dia não virou novidade (ninguém chegou a ver)`)
