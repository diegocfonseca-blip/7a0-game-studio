import assert from 'node:assert/strict'
import { INITIAL, reducer } from '../src/escalacao/store'
import { usaPregaoVisualPublico } from '../src/escalacao/pregao-visual-policy'
let state = reducer(structuredClone(INITIAL), {type:'START',teamName:'Visitante FC',formation:'4-3-3',rivals:3,career:false,league:'br',copaMode:'liga_copa',intro:true,pregaoAberto:true} as never)
state = reducer(state,{type:'START_STREAM_AUCTION'} as never)
assert(usaPregaoVisualPublico(state), 'uma carta pública sem depender da conta')
assert(usaPregaoVisualPublico({...state,pa:{...state.pa!,duplo:true}}), 'duas cartas públicas')
assert(usaPregaoVisualPublico({...state,sport:'basquete'})) // 🏀 12/12: o basquete usa o mesmo pregão de cara nova
assert(usaPregaoVisualPublico(state,true)) // 🏀 12/12: o parâmetro do basquete não exclui mais
assert(!usaPregaoVisualPublico({...state,pa:undefined}))
assert(usaPregaoVisualPublico({...state,leilaoClubes:true}), 'pacotes também usam a apresentação pública')
const pack=reducer(structuredClone(INITIAL),{type:'START',teamName:'Visitante FC',formation:'4-3-3',rivals:7,career:false,league:'todos',copaMode:'liga_copa',intro:false,pregaoAberto:true,clubes:true} as never)
assert(pack.currentCards[0]?.pacote)
assert(usaPregaoVisualPublico(pack))
assert(usaPregaoVisualPublico({...pack,pa:{...pack.pa!,duplo:true}}))
for (const formation of ['kings','pokemon'] as const) {
 const managers = state.managers.map((m,i)=>i===state.youIdx?{...m,formation}:m)
 assert(!usaPregaoVisualPublico({...state,managers}), `${formation} mantém apresentação própria`)
}
assert(!usaPregaoVisualPublico({...state,pa:{...state.pa!,vice:{} as never}}))
console.log('OK: liberação pública de uma/duas cartas; formatos especiais preservados')
