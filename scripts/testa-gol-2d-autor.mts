import assert from 'node:assert/strict'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {avatarDoGolCampo2D,FestaGolCampo2D,type FestaCampo2D} from '../src/escalacao/campo2d-festa'
const gol:FestaCampo2D={lado:0,autor:'Romário',min:23,assist:'Kaká',jogador:{name:'Romário',club:'Vasco',year:2000,fame:5}}
assert(avatarDoGolCampo2D(gol))
for(const patch of [{fame:4},{fake:true},{promessa:true},{club:'Outro clube'},{year:1900},{name:'Zico'}]) assert.equal(avatarDoGolCampo2D({...gol,jogador:{...gol.jogador!,...patch}}),undefined)
assert.equal(avatarDoGolCampo2D({...gol,jogador:undefined}),undefined)
const festa={...gol,mascote:createElement('span',{'data-mascote-original':true},'Mascote'),escudo:createElement('span',{'data-escudo-original':true},'Escudo')}
const campo=renderToStaticMarkup(createElement(FestaGolCampo2D,{festa,larg:360,destacarAutor:true}))
assert.match(campo,/data-avatar-autor-gol/);assert.match(campo,/ROMÁRIO/);assert.match(campo,/Kaká/)
assert.doesNotMatch(campo,/data-mascote-original|data-escudo-original/)
const comum=renderToStaticMarkup(createElement(FestaGolCampo2D,{festa:{...festa,jogador:{...gol.jogador!,fame:2}},larg:360,destacarAutor:true}))
assert.match(comum,/ROMÁRIO/);assert.doesNotMatch(comum,/data-avatar-autor-gol|data-mascote-original/)
const mapa=renderToStaticMarkup(createElement(FestaGolCampo2D,{festa,larg:360}))
assert.match(mapa,/data-mascote-original/);assert.doesNotMatch(mapa,/data-avatar-autor-gol/)
console.log('OK: identidade/categoria do autor, nome em todo gol, sem mascote só no 2D; HUD existente preservado')
