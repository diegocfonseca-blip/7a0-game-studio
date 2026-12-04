import { useSyncExternalStore } from 'react'
import { identidadeContaId, identidadePodeLerPrevia } from './clube-identidade-conta'
import { chaveEscudo, ehMeuClube, meuEscudoBatismo } from './mimos'
import { identidadeValida, type ClubeIdentidade } from './clube-identidade-model'

// As preferências só afetam a apresentação do próprio clube neste aparelho.
const PREFIX = 'll-clube-identidade-v1:'
const PREVIA = 'll-clube-previa-diego-v1:'
const listeners = new Set<() => void>()
let revision = 0

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function useIdentidadeRevision() {
  return useSyncExternalStore(subscribe, () => revision, () => 0)
}

export function lerIdentidadePrivada(nome: string): ClubeIdentidade {
  const id = identidadeContaId()
  if (!id) return {}
  try {
    const atual = localStorage.getItem(PREFIX + id)
    if (atual !== null) return identidadeValida(JSON.parse(atual))
    if (!identidadePodeLerPrevia()) return {}
    const nomes = [nome, meuEscudoBatismo()]
    for (const clube of nomes) {
      if (!clube) continue
      const previa = localStorage.getItem(PREVIA + chaveEscudo(clube))
      if (previa !== null) return identidadeValida(JSON.parse(previa))
    }
  } catch { return {} }
  return {}
}

export function identidadeDoMeuClube(nome: string): ClubeIdentidade {
  return ehMeuClube(nome) ? lerIdentidadePrivada(nome) : {}
}

export function salvarIdentidadePrivada(nome: string, valor: ClubeIdentidade): boolean {
  const id = identidadeContaId()
  if (!id || !nome.trim()) return false
  try {
    const atuais = identidadeValida(valor)
    // Empty preferences also supersede Diego's older preview, so restoring is durable.
    if (Object.keys(atuais).length || identidadePodeLerPrevia()) {
      localStorage.setItem(PREFIX + id, JSON.stringify(atuais))
    } else {
      localStorage.removeItem(PREFIX + id)
    }
    revision++
    listeners.forEach(listener => listener())
    return true
  } catch { return false }
}
