import { useSyncExternalStore } from 'react'
import { supabase } from '../lib/supabase'
import { identidadeContaId, identidadePodeLerPrevia } from './clube-identidade-conta'
import { chaveEscudo, ehMeuClube, meuEscudoBatismo } from './mimos'
import { identidadeValida, type ClubeIdentidade } from './clube-identidade-model'

// 🎨 04/12 (Diego, opção A): a personalização do clube é da CONTA, só de quem tem PLANO, e a SALA INTEIRA vê.
//  · a minha vem do servidor (`esc_identidade_minha`) e vale em qualquer aparelho; o navegador guarda só uma cópia pra abrir rápido;
//  · gravar passa pelo servidor (`esc_identidade_salvar`), que recusa sem plano;
//  · a dos outros chega pela sala (`esc_identidades_sala`, pela CONTA de quem está sentado — `registraIdentidadesDaSala`,
//    chamado no store junto com os mimos). Plano acabou = o servidor para de mandar = volta o visual padrão.
// O nome dos arquivos/funções ficou "private" pra não mexer em quem já usa (`identidadeDoMeuClube` agora serve qualquer clube da sala).
const PREFIX = 'll-clube-identidade-v1:'
const PREVIA = 'll-clube-previa-diego-v1:'
const listeners = new Set<() => void>()
let revision = 0
const avisa = () => { revision++; listeners.forEach(listener => listener()) }

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

export function useIdentidadeRevision() {
  return useSyncExternalStore(subscribe, () => revision, () => 0)
}

// ── a MINHA ─────────────────────────────────────────────────────────────────────────────────────────────────────
let minha: ClubeIdentidade = {}
let minhaConta = ''
let pago: boolean | null = null // null = ainda perguntando

function copiaLocal(id: string): ClubeIdentidade | null {
  try { const v = localStorage.getItem(PREFIX + id); return v === null ? null : identidadeValida(JSON.parse(v)) } catch { return null }
}
function guardaLocal(id: string, v: ClubeIdentidade) {
  try { if (Object.keys(v).length) localStorage.setItem(PREFIX + id, JSON.stringify(v)); else localStorage.removeItem(PREFIX + id) } catch { /* sem espaço: segue só na memória */ }
}
/** a prévia antiga do Diego (antes de 04/12 ficava por NOME de clube) — só pra não perder o que ele já tinha montado */
function previaAntiga(): ClubeIdentidade | null {
  if (!identidadePodeLerPrevia()) return null
  try {
    for (const clube of [meuEscudoBatismo()]) {
      if (!clube) continue
      const v = localStorage.getItem(PREVIA + chaveEscudo(clube))
      if (v !== null) return identidadeValida(JSON.parse(v))
    }
  } catch { /* ignora */ }
  return null
}

async function carregaMinha(id: string) {
  try {
    const { data, error } = await supabase.rpc('esc_identidade_minha')
    if (id !== identidadeContaId()) return
    if (error || !data) { pago = pago ?? false; avisa(); return }
    const r = data as { pago?: boolean; dados?: unknown }
    pago = !!r.pago
    let v = identidadeValida(r.dados)
    // primeira vez com plano: o que já estava montado no aparelho (ou a prévia antiga) sobe pra conta
    if (pago && !Object.keys(v).length) {
      const local = copiaLocal(id) ?? previaAntiga()
      if (local && Object.keys(local).length) { v = local; void supabase.rpc('esc_identidade_salvar', { p_dados: local }).then(() => {}, () => {}) }
    }
    minha = pago ? v : {}
    guardaLocal(id, minha)
    avisa()
  } catch { pago = pago ?? false; avisa() }
}
function garanteConta() {
  const id = identidadeContaId()
  if (id === minhaConta) return
  minhaConta = id
  pago = null
  minha = id ? (copiaLocal(id) ?? {}) : {}
  if (id) void carregaMinha(id)
}
supabase.auth.onAuthStateChange(() => { setTimeout(() => { garanteConta(); avisa() }, 0) })

/** tem plano pra personalizar? (null = ainda conferindo) */
export function podePersonalizar(): boolean | null { garanteConta(); return minhaConta ? pago : false }
export function usePodePersonalizar(): boolean | null { useIdentidadeRevision(); return podePersonalizar() }

/** a personalização da MINHA conta (o `nome` fica por compatibilidade: é uma só, vale pro clube que eu estiver usando) */
export function lerIdentidadePrivada(_nome: string): ClubeIdentidade {
  garanteConta()
  return minha
}

/** grava na conta. Devolve false se não tem conta ou não tem plano (a tela mostra os planos). O servidor confere de novo. */
export function salvarIdentidadePrivada(_nome: string, valor: ClubeIdentidade): boolean {
  garanteConta()
  const id = minhaConta
  if (!id || pago === false) return false
  const antes = minha
  minha = identidadeValida(valor)
  guardaLocal(id, minha)
  avisa()
  void Promise.resolve(supabase.rpc('esc_identidade_salvar', { p_dados: minha })).then(({ data, error }) => {
    const r = (data ?? {}) as { ok?: boolean; erro?: string }
    if (error || !r.ok) { // não gravou (sem plano/sem rede): volta como estava, pra não mostrar uma coisa que os outros não veem
      if (r.erro === 'plano') pago = false
      minha = antes; guardaLocal(id, minha); avisa()
    }
  }, () => { minha = antes; guardaLocal(id, minha); avisa() })
  return true
}

// ── a dos OUTROS (sala) ─────────────────────────────────────────────────────────────────────────────────────────
let daSala = new Map<string, ClubeIdentidade>()
/** store.tsx: o que o SERVIDOR disse da personalização de cada clube da sala (pelo nome do clube daquele assento) */
export function registraIdentidadesDaSala(linhas: { clube: string; dados: unknown }[]): void {
  const m = new Map<string, ClubeIdentidade>()
  for (const l of linhas) {
    if (!l.clube || !l.clube.trim()) continue
    const v = identidadeValida(l.dados)
    if (Object.keys(v).length) m.set(chaveEscudo(l.clube), v)
  }
  daSala = m
  avisa()
}
export function limpaIdentidadesDaSala(): void { if (daSala.size) { daSala = new Map(); avisa() } }

/** a personalização do clube `nome` — o meu (da minha conta) ou o de quem está na sala comigo. {} = visual padrão */
export function identidadeDoMeuClube(nome: string): ClubeIdentidade {
  if (ehMeuClube(nome)) return lerIdentidadePrivada(nome)
  return daSala.get(chaveEscudo(nome)) ?? {}
}
export const identidadeDoClube = identidadeDoMeuClube
