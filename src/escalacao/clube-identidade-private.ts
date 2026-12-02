import { useSyncExternalStore } from 'react'
import { ownerPresentationEnabled } from './online-preview'
import { chaveEscudo, ehMeuClube } from './mimos'
import { identidadeValida, type ClubeIdentidade } from './clube-identidade-model'
// Só preferências de apresentação do dono autenticado. Nunca entram no game_state,
// no catálogo de times, no banco de compras ou nos saves de carreira.
const PREFIX='ll-clube-previa-diego-v1:'
const listeners=new Set<()=>void>();let revision=0
const publish=()=>{revision++;listeners.forEach(f=>f())}
const subscribe=(f:()=>void)=>{listeners.add(f);return()=>{listeners.delete(f)}}
export function useIdentidadeRevision(){return useSyncExternalStore(subscribe,()=>revision,()=>0)}
export function lerIdentidadePrivada(nome:string):ClubeIdentidade {
 if(!ownerPresentationEnabled())return {}
 try{return identidadeValida(JSON.parse(localStorage.getItem(PREFIX+chaveEscudo(nome))??'{}'))}catch{return {}}
}
export function identidadeDoMeuClube(nome:string):ClubeIdentidade {
 return ehMeuClube(nome)?lerIdentidadePrivada(nome):{}
}
export function salvarIdentidadePrivada(nome:string,valor:ClubeIdentidade):boolean {
 if(!ownerPresentationEnabled()||!nome.trim())return false
 try{const v=identidadeValida(valor);if(Object.keys(v).length)localStorage.setItem(PREFIX+chaveEscudo(nome),JSON.stringify(v));else localStorage.removeItem(PREFIX+chaveEscudo(nome));publish();return true}catch{return false}
}
