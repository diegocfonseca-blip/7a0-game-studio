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


let owner=false,mine=false
const P=load('src/escalacao/clube-identidade-private.ts',{'react':{useSyncExternalStore:()=>0},'./online-preview':{ownerPresentationEnabled:()=>owner},'./mimos':{chaveEscudo:n=>n.toLowerCase(),ehMeuClube:()=>mine},'./clube-identidade-model':M})
const value={escudo:{modo:'custom',shape:0,pat:1,c1:'#000000',c2:'#ffffff',simbolo:'inicial',emoji:'🦇'},camisa:{cores:['#000000','#ffffff'],padrao:'laterais'}}
assert.equal(P.salvarIdentidadePrivada('Meu clube',value),false,'other accounts cannot save')
owner=true;assert.equal(P.salvarIdentidadePrivada('Meu clube',value),true)
assert.equal(P.identidadeDoMeuClube('Outro clube').escudo,undefined,'catalog teams remain unchanged')
mine=true;assert.equal(P.identidadeDoMeuClube('Meu clube').escudo.simbolo,'inicial')
owner=false;assert.equal(P.lerIdentidadePrivada('Meu clube').escudo,undefined,'logout hides preferences')
owner=true;P.salvarIdentidadePrivada('Meu clube',{...value,escudo:undefined});assert.equal(P.lerIdentidadePrivada('Meu clube').escudo,undefined,'restore removes override while keeping kit')
assert.equal(P.lerIdentidadePrivada('Meu clube').camisa.padrao,'horizontais','saved side stripes open as horizontal stripes')
P.salvarIdentidadePrivada('Meu clube',{});assert.equal(map.size,0,'restoring everything removes the private record')
const comBus={...value,onibus:{cores:['#000000','#ffffff'],padrao:'linhas'},bandeirao:{cores:['#006437','#ffffff'],padrao:'faixa'}}
P.salvarIdentidadePrivada('Meu clube',comBus)
assert.equal(P.lerIdentidadePrivada('Meu clube').onibus.padrao,'linhas')
mine=false;assert.equal(P.identidadeDoMeuClube('Outro clube').onibus,undefined)
owner=false;assert.equal(P.lerIdentidadePrivada('Meu clube').onibus,undefined)
owner=true;mine=true
const semBus={...P.lerIdentidadePrivada('Meu clube')};delete semBus.onibus
P.salvarIdentidadePrivada('Meu clube',semBus)
assert.ok(P.lerIdentidadePrivada('Meu clube').bandeirao,'restoring bus keeps giant flag')
assert.ok(P.lerIdentidadePrivada('Meu clube').camisa&&P.lerIdentidadePrivada('Meu clube').escudo,'restoring bus keeps kit and crest')
P.salvarIdentidadePrivada('Meu clube',{})
const ui=fs.readFileSync('src/escalacao/clube-identidade-preview.tsx','utf8')
assert.ok(!ui.includes('type="text"')&&!ui.includes('maxlength'),'no manual initials field')
assert.ok(!ui.includes('supabase.rpc')&&!ui.includes("type: 'SET_TEMA'"),'preview never writes purchases, saves or shared themes')
console.log('Identidade: validação, acesso privado, outros clubes intactos e restauração OK.')
