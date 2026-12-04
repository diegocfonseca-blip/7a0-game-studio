import { useSyncExternalStore } from 'react'
import { supabase } from '../lib/supabase'
import { ownerPresentationEmail } from './online-preview'

let contaId = ''
let donoDaPrevia = false
const listeners = new Set<() => void>()

// São preferências locais. A sessão identifica a chave do navegador e
// não habilita produtos, planos nem ações em sala.
supabase.auth.onAuthStateChange((_evento, sessao) => {
  const id = sessao?.user.id ?? ''
  const principal = !!id && ownerPresentationEmail(sessao?.user.email)
  if (contaId === id && donoDaPrevia === principal) return
  contaId = id
  donoDaPrevia = principal
  listeners.forEach(listener => listener())
})

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export const identidadeContaId = () => contaId
export const identidadePodeLerPrevia = () => donoDaPrevia

export function useIdentidadeContaId() {
  return useSyncExternalStore(subscribe, identidadeContaId, () => '')
}
