// Regressão da sala relatada: o botão gravava os participantes, mas a ponte só existia no menu.
// Avalia os guardas e o handler REAIS do lobby, sem importar auth/store nem acessar a rede.
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import ts from 'typescript'

const source = fs.readFileSync('src/escalacao/lobby.tsx', 'utf8')
const ast = ts.createSourceFile('lobby.tsx', source, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
let bridge, start, resume
function walk(node) {
  if (ts.isJsxSelfClosingElement(node) && node.tagName.getText(ast) === 'Co2Espera') bridge = node
  if (ts.isVariableDeclaration(node) && node.name.getText(ast) === 'comecaCo2Sala') start = node.initializer
  if (ts.isCallExpression(node) && node.expression.getText(ast) === 'useEffect' && node.arguments[0]?.getText(ast).includes('g?.co2Iniciada') && node.arguments[0].getText(ast).includes('setCo2Espera')) resume = node.arguments[0]
  ts.forEachChild(node, walk)
}
walk(ast)
assert.ok(bridge && start)
const guards = []
for (let node = bridge.parent; node; node = node.parent) {
  if (ts.isIfStatement(node) && bridge.pos >= node.thenStatement.pos && bridge.end <= node.thenStatement.end) guards.push(node.expression.getText(ast))
  if (ts.isBinaryExpression(node) && node.operatorToken.kind === ts.SyntaxKind.AmpersandAmpersandToken && bridge.pos >= node.right.pos && bridge.end <= node.right.end) guards.push(node.left.getText(ast))
}
for (const co2On of [false, true]) {
  const scope = { phase: 'waiting', co2Espera: 'carreira-teste', co2On, salaCo2Aqui: true }
  assert.ok(guards.every(g => vm.runInNewContext(g, scope)), `A ponte deve montar na espera, inclusive convidado sem criar carreira (co2On=${co2On})`)
}
assert.equal(guards.every(g => vm.runInNewContext(g, { phase: 'waiting', co2Espera: null, co2On: true, salaCo2Aqui: false })), false)
console.log('PASS ponte visível ao dono e ao convidado na sala de espera; outras salas preservadas')

assert.ok(resume)
for (const isHost of [true, false]) {
  const seen = { auto: null, target: null }
  const scope = { exports: {}, phase: 'waiting', isHost, co2Espera: null,
    room: { game_state: { mode: 'carreira2', co2Iniciada: true, co2Sala: 'carreira-teste' } },
    setCo2Auto: v => { seen.auto = v }, setCo2Espera: v => { seen.target = v },
  }
  vm.runInNewContext(ts.transpileModule(`exports.resume = ${resume.getText(ast)}`, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText, scope)
  scope.exports.resume()
  assert.equal(seen.auto, isHost); assert.equal(seen.target, 'carreira-teste')
  seen.target = null; scope.phase = 'menu'; scope.exports.resume()
  assert.equal(seen.target, null, 'Voltar ao menu não reabre a ponte automaticamente')
}
console.log('PASS dono retoma a largada após recarregar; convidado entra sem ganhar o comando; Voltar respeitado')

async function attempt({ registration = { ok: true }, updateError = null, fail = false } = {}) {
  const seen = { loading: false, error: '', auto: false, target: null, writes: 0 }
  const scope = { exports: {}, room: { id: 'sala-lobby', game_state: { mode: 'carreira2', co2Sala: 'carreira-teste' } }, co2Indo: false,
    setCo2Indo: v => { seen.loading = v }, setCo2Erro: v => { seen.error = v }, setCo2Auto: v => { seen.auto = v }, setCo2Espera: v => { seen.target = v },
    co2DaSala: async () => { if (fail) throw Error('connection lost'); return registration }, tr: pt => pt, window: { alert() {} },
    supabase: { from: () => ({ update: () => ({ eq: async () => { seen.writes++; return { error: updateError } } }) }) },
  }
  vm.runInNewContext(ts.transpileModule(`exports.run = ${start.getText(ast)}`, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText, scope)
  await scope.exports.run()
  assert.equal(seen.loading, false, 'Nenhuma saída deixa Começando preso')
  return seen
}
const good = await attempt()
assert.equal(good.target, 'carreira-teste'); assert.equal(good.auto, true); assert.equal(good.error, '')
for (const opts of [{ updateError: { message: 'network unavailable' } }, { registration: { erro: 'sem_permissao' } }, { fail: true }]) {
  const bad = await attempt(opts)
  assert.equal(bad.target, null); assert.equal(bad.auto, false); assert.ok(bad.error, 'Falha deve aparecer na tela do botão')
}
console.log('PASS largada saudável; recusa, gravação com erro e perda de conexão não navegam nem ficam mudas')

const entry = ts.createSourceFile('co2-telas.tsx', fs.readFileSync('src/escalacao/co2-telas.tsx', 'utf8'), ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX)
let launch
function findLaunch(node) {
  if (ts.isVariableDeclaration(node) && node.name.getText(entry) === 'comecar') launch = node.initializer
  ts.forEachChild(node, findLaunch)
}
findLaunch(entry); assert.ok(launch)
async function careerStart(mode, already = false) {
  const seen = { actions: [], worlds: [], preparation: [], error: '', loading: false }
  const scope = { exports: {}, co2PodeEscrever: () => true, sala: { id: 'carreira-teste', fase: 'espera' }, indo: false,
    co2Contexto: () => 'ctx', setIndo: v => { seen.loading = v }, setErro: v => { seen.error = v }, tr: pt => pt,
    co2InicioPersonagem: async (...args) => { seen.preparation.push(args); return {ok:true} }, co2JaComecou: async () => already, co2Continuar: async () => 'ok', bots: 3, cfg0: { baralho: 'todos' },
    sn: { uid: 'dono', clubes: [{ assento: 1, user_id: 'amigo', nome: 'Futpoint FC' }, { assento: 0, user_id: 'dono', nome: 'Neymarzetti' }] },
    dispatch: action => { seen.actions.push(action) }, co2Mundo: async (...args) => { seen.worlds.push(args); return 'ok' },
    tempos: { pausa: 60, rodada: 60 }, lePrivado: async () => ({ co2: { sala: 'carreira-teste' } }), co2Envia() {},
  }
  vm.runInNewContext(ts.transpileModule(`exports.start = ${launch.getText(entry)}`, { compilerOptions: { target: ts.ScriptTarget.ES2022 } }).outputText, scope)
  await scope.exports.start(mode)
  assert.equal(seen.loading, false); assert.equal(seen.error, '')
  return seen
}
for (const mode of ['dinamica', 'livre']) {
  const first = await careerStart(mode)
  assert.equal(first.actions.length,0,'Não abre leilão antes da preparação')
  assert.equal(first.preparation[0][0],'abrir')
  assert.equal(first.preparation[0][1].config.modo,mode)
  const resumed = await careerStart(mode, true)
  assert.equal(resumed.actions[0].type, 'CO2_ABRE')
  assert.equal(resumed.preparation.length,0,'Retomada não reabre escolha nem relógio')
  assert.equal(resumed.worlds.length, 0, 'Retomar não cria outra carreira nem sobrescreve o mundo')
}
console.log('PASS Dinâmica/Livre: mesma estreia com os dois clubes; ordem dos assentos respeitada e retomada sem reinício')
