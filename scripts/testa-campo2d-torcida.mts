import assert from 'node:assert/strict'
import {lugaresTorcida2D,reacaoTorcida2D} from '../src/escalacao/campo2d-torcida'
import {coresBandeiraoCampo2D,BandeiroesCampo2D} from '../src/escalacao/campo2d-bandeiroes'
import {createElement} from 'react'
import {renderToStaticMarkup} from 'react-dom/server'
import {escudoDe} from '../src/escalacao/escudos'
const faixas=[{x:0,y:0,w:900,h:64},{x:0,y:600,w:900,h:64}]
for(const horizontal of [true,false]) for(const lotacao of [0,.1,.35,.7,1]) {
 const f=horizontal?faixas:[{x:0,y:0,w:22,h:700},{x:380,y:0,w:22,h:700}]
 const seats=lugaresTorcida2D(f,horizontal,5,lotacao).flat()
 for(const lado of [0,1]){const s=seats.filter(p=>p.lado===lado);assert.equal(s.filter(p=>p.ocupado).length,Math.round(s.length*lotacao))}
 assert.deepEqual(lugaresTorcida2D(f,horizontal,5,lotacao),lugaresTorcida2D(f,horizontal,5,lotacao))
 const rival=seats.filter(p=>p.lado===1).length/seats.length;assert(rival>.28&&rival<.31)
}
assert(lugaresTorcida2D(faixas,true,5,NaN).flat().every(p=>p.ocupado))
assert.equal(reacaoTorcida2D({bola:{y:8,dono:{lado:0}}}).lado,0)
assert.equal(reacaoTorcida2D({bola:{y:98,dono:{lado:1}}}).lado,1)
assert.equal(reacaoTorcida2D({bola:{y:8,dono:{lado:0,grupo:'GOL'}}}).tipo,'normal')
assert.equal(reacaoTorcida2D({festa:{lado:1},bola:{y:0}}, {lado:0}).tipo,'gol')
assert.equal(reacaoTorcida2D({bola:{y:50}}, {lado:1}).tipo,'quase')
assert.deepEqual(coresBandeiraoCampo2D('Flamengo',['#abcdef']),['#C8102E','#111111'])
assert.deepEqual(coresBandeiraoCampo2D('Meu Clube',['#123456','#654321']),['#123456','#654321'])
const generico=escudoDe('Cidade Nova FC');assert.deepEqual(coresBandeiraoCampo2D('Cidade Nova FC',['#ff00ff']),[generico.c1,generico.c2])
for(const horizontal of [true,false]) {
 const html=renderToStaticMarkup(createElement(BandeiroesCampo2D,{clubes:[{nome:'Flamengo',cores:['#C8102E','#111111'],escudo:createElement('span',{'data-escudo-certo':true})},{nome:'Cidade Nova FC',cores:[generico.c1,generico.c2]}],horizontal,parado:true}))
 assert.match(html,/data-escudo-certo/);assert.match(html,/Cidade Nova FC/);assert.match(html,/paused/);assert.match(html,/<svg/)
}
console.log('OK: lotação exata por torcida, determinismo/70-30, reação por lado e gol, cores/escudos reais e genéricos, pausa')
