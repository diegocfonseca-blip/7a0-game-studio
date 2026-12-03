import assert from 'node:assert/strict'
import fs from 'node:fs'
import vm from 'node:vm'
import ts from 'typescript'
import * as THREE from 'three'

function load(path,extra={}){const exports={};vm.runInNewContext(ts.transpileModule(fs.readFileSync(path,'utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,jsx:ts.JsxEmit.ReactJSX}}).outputText,{exports,require:n=>{assert.equal(n,'three');return THREE},...extra});return exports}
const model=load('src/escalacao/clube-identidade-model.ts')
const selos=load('src/escalacao/selos-clubes.ts')
const reais=load('src/escalacao/cores-clubes-reais.ts',{require:n=>n==='./selos-clubes'?selos:n==='./data'?{clubCanon:n=>n}:{escudoDe:()=>({c1:'#999999'})}})
for(const n of ['Inter','Inter de Milão','INTER DE MILAO','Internazionale'])assert.equal(reais.coresReaisConhecidas(n)[0],selos.SELOS.Inter.c1)
assert.equal(reais.coresReaisConhecidas('Palmeiras')[0],'#006437')
assert.equal(reais.coresReaisConhecidas('Flamengo')[0],'#C8102E')
for(const n of ['Flamengo do Sertão','Inter de Bailão','Palmeiras Vila Yolanda','Inter de Milhão'])assert.equal(reais.coresReaisConhecidas(n),null,'parody keeps its own colours')
for(const [n,s]of Object.entries(selos.SELOS))assert.equal(reais.coresReaisConhecidas(n)[0],s.c1)
assert.equal(model.identidadeValida({bandeirao:{cores:['#000000','#ffffff'],padrao:'linhas'}}).bandeirao.padrao,'linhas')
assert.equal(model.identidadeValida({bandeirao:{cores:['red','#ffffff'],padrao:'linhas'}}).bandeirao,undefined)
let dono=false
const deps={
 'react/jsx-runtime':{},'./escudos':{nomeLimpo:n=>n,escudoDe:()=>({c1:'#888888',c2:'#eeeeee'})},
 './cores-clubes-reais':reais,'./selos-clubes':selos,'./data':{clubCanon:n=>n},
 './online-preview':{ownerPresentationEnabled:()=>dono},'./clube-identidade-private':{identidadeDoMeuClube:()=>({})},
 './clube-identidade-model':model,'./campo2d-bandeiroes.css':{},
}
const bandeiras=load('src/escalacao/campo2d-bandeiroes.tsx',{require:n=>{assert.ok(n in deps,n);return deps[n]}})
const kit=['#ffffff','#123456']
assert.equal(bandeiras.coresBandeiraoCampo2D('Palmeiras',kit),kit,'other accounts keep prior kit precedence')
dono=true
assert.equal(bandeiras.coresBandeiraoCampo2D('Palmeiras',kit)[0],'#006437','principal sees official colour even with away kit')
assert.equal(bandeiras.coresBandeiraoCampo2D('Inter de Milão',kit)[0],selos.SELOS.Inter.c1)
assert.equal(bandeiras.coresBandeiraoCampo2D('Flamengo do Sertão',kit),kit,'fictional club keeps own kit')
assert.ok(!model.fundoBandeirao({cores:['#ffffff'],padrao:'faixa'}).includes('undefined'))

for(const bad of [{cores:['red','#ffffff'],padrao:'faixa'},{cores:['#000000','#ffffff'],padrao:'no-crest'},{cores:['#000000'],padrao:'liso'}])assert.equal(model.identidadeValida({onibus:bad}).onibus,undefined)
for(const padrao of ['liso','faixa','linhas']){
 const images=[],ctx=new Proxy({},{get:(o,k)=>o[k]??(()=>{})})
 const {pintarOnibusClube}=load('src/escalacao/onibus-pintura.ts',{document:{createElement(){return{getContext:()=>ctx}}}})
 const root=new THREE.Group(),used=[]
 pintarOnibusClube({root,setColor:c=>used.push(c),setSecondaryColor:c=>used.push(c)},{cores:['#FFFFFF','#FFFFFF','#000000'],padrao},(g,x,y,h)=>images.push({x,y,h}))
 assert.equal(root.children.length,4,'both sides, rear and roof are always present')
 assert.equal(images.length,3,'crest drawn on side texture, rear and roof even with identical colours')
 assert.ok(images.every(p=>p.h>0))
 assert.deepEqual(used,['#FFFFFF','#FFFFFF'])
 assert.ok(root.children.every(m=>m.scale.x===1),'no mirrored crests')
 assert.ok(root.getObjectByName('escudo-teto').position.y>3.72)
 assert.ok(root.getObjectByName('escudo-traseira').position.z< -6.45)
}
const final=fs.readFileSync('src/escalacao/cenas-sala/final-3d.ts','utf8')
assert.ok(final.includes('const pintura=identidadeDoMeuClube(t.nome).onibus'))
assert.ok(final.includes('else {\n // adesivo lateral'),'automatic bus uses unchanged path')
assert.ok(final.includes('FINAL_DUR=8'),'final timing preserved')
console.log('Ônibus: dados inválidos rejeitados, 4 faces com escudo, cores iguais, sem espelhar e final automática preservada.')
