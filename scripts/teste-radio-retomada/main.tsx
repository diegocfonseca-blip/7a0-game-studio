// Bancada isolada: usa o provider real e transporte em memória, sem conta/sala real.
import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { EscProvider, useEsc, reducer, INITIAL, sanitize } from '../../src/escalacao/store'
import { supabase } from '../../src/lib/supabase'
import { criaEmissor } from '../../src/escalacao/radio-pedaco'
import { pack } from '../../src/escalacao/netpack'

const W = window as any, canais: any[] = []
const uid = '11111111-1111-4111-8111-111111111111'
function consulta() {
  const q: any = new Proxy({}, { get(_, k) {
    if (k === 'then') return (ok: any, bad: any) => Promise.resolve({ data: null, error: null }).then(ok, bad)
    return () => q
  } }); return q
}
Object.assign(supabase.auth, {
  getSession: async () => ({ data: { session: null }, error: null }),
  getUser: async () => ({ data: { user: { id: uid } }, error: null }),
  onAuthStateChange: () => ({ data: { subscription: { unsubscribe() {} } } }),
})
Object.assign(supabase, {
  from: consulta, rpc: consulta, getChannels: () => canais.filter(c => c.state !== 'closed'),
  removeChannel: async (c: any) => { c.state = 'closed' },
  channel: (nome: string) => {
    const c: any = { topic: 'realtime:' + nome, state: 'joining', sent: [], tracks: 0, handlers: [],
      on(tipo: string, filtro: any, cb: any) { c.handlers.push({ tipo, filtro, cb }); return c },
      subscribe(cb: any) { c.status = cb; queueMicrotask(() => { c.state = 'joined'; cb?.('SUBSCRIBED') }); return c },
      async track() { c.tracks++ }, async untrack() {}, async unsubscribe() { c.state = 'closed' },
      async send(m: any) { c.sent.push(m); return 'ok' }, presenceState: () => ({}),
      async httpSend(event: string, payload: any) { c.sent.push({ event, payload }); return { success: true } },
      // Intencionalmente permite entregar após fechar: simula callback já na fila.
      entrega(event: string, payload: any) { c.handlers.filter((h: any) => h.tipo === 'broadcast' && h.filtro.event === event).forEach((h: any) => h.cb({ payload })) },
    }; canais.push(c); return c
  },
})
W.canais = canais
const base = reducer(INITIAL, { type: 'START_ONLINE', roomId: 'sala-a', roomCode: 'LOCAL1', isHost: true,
  playerIndex: 0, playerNames: ['Dono local', 'Convidado local'], seatUids: ['dono-local', uid], youUid: 'dono-local', formation: '4-3-3', liga: true, manual: true })
let tx = criaEmissor((_k, v) => v)
W.foto = (mudancas: any, cheio = true) => {
  const r = tx.emite(sanitize({ ...base, ...mudancas }) as any, cheio)
  return 'cheio' in r ? r.cheio : r.pedaco
}
W.fotoLegada = (mudancas: any) => ({ z: pack(sanitize({ ...base, ...mudancas })) })
W.fotoAposAcao = (acao: any) => W.foto(reducer({ ...base, screen: 'season', round: 3 }, acao))
function Prova() {
  const ctx = useEsc()
  useEffect(() => { W.estado = ctx.state; W.ctx = ctx }, [ctx])
  W.entrar = (roomId = 'sala-a', isHost = false) => ctx.dispatch({ type: 'RESTORE_ONLINE', state: { ...base, roomId, simManual: true }, roomId, roomCode: 'LOCAL1', isHost, playerIndex: isHost ? 0 : 1, youUid: isHost ? 'dono-local' : uid })
  return <pre>{JSON.stringify({ tela: ctx.state.screen, sala: ctx.state.roomId, meuTime: ctx.state.youIdx, dono: ctx.state.isHost })}</pre>
}
createRoot(document.getElementById('root')!).render(<EscProvider><Prova /></EscProvider>)
