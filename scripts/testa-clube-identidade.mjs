import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
const load=(file,requires={})=>{const out={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(file,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports:out,require:n=>{assert.ok(n in requires,`Unexpected dependency: ${n}`);return requires[n]},localStorage:storage,JSON,Set});return out}
const map=new Map(),storage={getItem:k=>map.get(k)??null,setItem:(k,v)=>map.set(k,v),removeItem:k=>map.delete(k)}
const M=load('src/escalacao/clube-identidade-model.ts')
assert.deepEqual(JSON.parse(JSON.stringify(M.identidadeValida({escudo:{modo:'custom',shape:99,c1:'red'}}))),{})
assert.deepEqual(JSON.parse(JSON.stringify(M.identidadeValida({camisa:{cores:['not-a-colour'],padrao:'liso'}}))),{})

const { desenharMarcadorCampo2D } = load('src/escalacao/campo2d-marcador.ts', {
 './clube-identidade-model': M,
})
const retangulos = []
const canvas = new Proxy({
 fillRect(x, y, largura, altura) {
  retangulos.push({ x, y, largura, altura, cor: this.fillStyle })
 },
}, { get: (alvo, chave) => alvo[chave] ?? (() => {}) })
desenharMarcadorCampo2D(canvas, 50, 50, 50, {
 name: '', color: '#139ea7', stripes: ['#f4ecd6', '#ffc400'],
 pattern: 'horizontais', number: '10', portrait: null, owned: false,
})
const faixas = retangulos.filter(r => ['#139ea7', '#f4ecd6', '#ffc400'].includes(r.cor))
assert.equal(faixas.length, 7)
assert.ok(faixas.every(r => r.x === 0 && r.largura === 100 && r.altura < r.largura))
assert.ok(faixas.every((r, i) => i === 0 || r.y > faixas[i - 1].y))


let account = '', principal = false, meuClube = 'Meu clube'
const P = load('src/escalacao/clube-identidade-private.ts', {
 'react': {useSyncExternalStore:()=>0},
 './clube-identidade-conta': {
  identidadePodeLerPrevia:()=>principal,
  identidadeContaId:()=>account,
 },
 './mimos': {
  chaveEscudo:n=>n.toLowerCase(),
  ehMeuClube:n=>n===meuClube,
  meuEscudoBatismo:()=>principal?'Clube do Diego':null,
 },
 './clube-identidade-model':M,
})
const value = {
 escudo:{modo:'custom',shape:0,pat:1,c1:'#000000',c2:'#ffffff',simbolo:'inicial',emoji:'🦇'},
 camisa:{cores:['#000000','#ffffff'],padrao:'laterais'},
 onibus:{cores:['#000000','#ffffff'],padrao:'linhas'},
 bandeirao:{cores:['#006437','#ffffff'],padrao:'faixa'},
}

assert.equal(P.salvarIdentidadePrivada('Meu clube',value),false,'visitor cannot persist preferences')
account = 'conta-a'
assert.equal(P.salvarIdentidadePrivada('Meu clube',value),true,'ordinary logged-in accounts can customize')
assert.equal(P.identidadeDoMeuClube('Outro clube').escudo,undefined,'do not repaint an opponent')
assert.equal(P.identidadeDoMeuClube('Meu clube').escudo.simbolo,'inicial')
assert.equal(P.identidadeDoMeuClube('Meu clube').camisa.padrao,'horizontais')
meuClube = 'Outro nome do meu clube'
assert.equal(P.identidadeDoMeuClube(meuClube).bandeirao.padrao,'faixa')
account = 'conta-b'
assert.equal(P.lerIdentidadePrivada(meuClube).escudo,undefined,'same club name and browser never reuse the other account’s design')
P.salvarIdentidadePrivada(meuClube,{camisa:{cores:['#aaaaaa','#eeeeee'],padrao:'liso'}})
account = ''
assert.equal(P.identidadeDoMeuClube(meuClube).camisa,undefined,'logout hides saved preferences')
account = 'conta-a'
assert.equal(P.identidadeDoMeuClube(meuClube).camisa.cores[0],'#000000')
P.salvarIdentidadePrivada(meuClube,{...P.lerIdentidadePrivada(meuClube),onibus:undefined})
assert.equal(P.lerIdentidadePrivada(meuClube).onibus,undefined)
assert.ok(P.lerIdentidadePrivada(meuClube).bandeirao && P.lerIdentidadePrivada(meuClube).escudo)
P.salvarIdentidadePrivada(meuClube,{})
assert.equal(map.has('ll-clube-identidade-v1:conta-a'),false)
assert.equal(map.has('ll-clube-identidade-v1:conta-b'),true)

storage.setItem('ll-clube-previa-diego-v1:clube do diego',JSON.stringify(value))
assert.equal(P.lerIdentidadePrivada('Clube do Diego').escudo,undefined,'legacy preview belongs to Diego alone')
account = 'conta-diego'
principal = true
assert.equal(P.lerIdentidadePrivada('Outro nome').escudo.simbolo,'inicial','legacy saved design carries over')
P.salvarIdentidadePrivada('Outro nome',{})
assert.equal(P.lerIdentidadePrivada('Clube do Diego').escudo,undefined,'restore does not resurrect old preview')

const ui=fs.readFileSync('src/escalacao/clube-identidade-preview.tsx','utf8')
const shop=fs.readFileSync('src/escalacao/temas-loja.tsx','utf8')
const lobby=fs.readFileSync('src/escalacao/lobby.tsx','utf8')
assert.ok(!ui.includes('type="text"')&&!ui.includes('maxlength'),'initials come from the club name')
assert.ok(ui.includes('Incluído em qualquer plano ativo') && lobby.includes('esc_troca_tema_espera'))
assert.ok(!ui.includes('commit({tema')&&lobby.includes('!canLiga || nbaSala'),'theme requires the host and an active plan')
assert.ok(shop.includes('produto="tema_clube"')&&!shop.includes('escudoIncluido'),'paid theme keeps the existing checkout')
console.log('Identidade pública: escudo, manto, ônibus e bandeirão por conta, restauração, migração da prévia e tema por plano OK.')
