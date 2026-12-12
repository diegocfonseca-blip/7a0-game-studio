// 📊 07/12 (Diego: "faça um banner p todos q entrarem c a novidade e c botão p cair direto lá no ranking de divisões. P pessoa descobrir
// onde o time dela tá"). Janela que abre UMA vez na home (fechou no ✕ ou foi ver, não volta: `avisoFechado`), mostra em que divisão o
// time da pessoa está (ou que ela está na Fila) e leva direto pra tabela (`IR_DIVISOES` → `RankingDivisoes` rola até ela).
// Tirar de todo mundo: BANNER_DIVISOES_LIGADO = false.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { useT } from './lang'
import { avisoFechado, fechaAviso } from './avisos-fechados'
import { useDivisoesLiberado } from './sport'
import { IR_DIVISOES } from './ranking-divisoes'

export const BANNER_DIVISOES_LIGADO = true
const AVISO = 'banner-divisoes-20261207'
const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', VERDE = '#1B7A3D', ROXO = '#7C3AED', RED = '#C2452F'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 700, textTransform: 'uppercase' } as const
const DIVS: Record<number, { pt: string; en: string; cor: string; fg: string }> = {
  1: { pt: 'Série A', en: 'Série A', cor: INK, fg: GOLD }, 2: { pt: 'Série B', en: 'Série B', cor: ROXO, fg: '#fff' },
  3: { pt: 'Série C', en: 'Série C', cor: VERDE, fg: '#fff' }, 4: { pt: 'Série D', en: 'Série D', cor: RED, fg: '#fff' },
  5: { pt: 'Várzea', en: 'Amateur', cor: '#9b927c', fg: '#fff' },
}

export function BannerDivisoes({ onIr }: { onIr: () => void }) {
  const t = useT()
  const liberado = useDivisoesLiberado()
  const [aberto, setAberto] = useState(() => BANNER_DIVISOES_LIGADO && !avisoFechado(AVISO))
  const [eu, setEu] = useState<{ div: number; pos: number } | null | undefined>(undefined)
  const [anon, setAnon] = useState(false)
  useEffect(() => {
    if (!aberto || !liberado) return
    let vivo = true
    void supabase.auth.getUser().then(({ data }) => {
      if (!data?.user) { if (vivo) { setAnon(true); setEu(null) } return }
      void supabase.rpc('esc_div_painel', { p_div: null }).then(({ data: d }) => {
        if (!vivo) return
        const e = (d as { eu?: { div: number; pos: number } | null } | null)?.eu
        setEu(e ?? null)
      })
    })
    return () => { vivo = false }
  }, [aberto, liberado])
  // 🔎 08/12 (auditoria AdSense, Diego "faça o 2"): quem entra SEM conta (1º acesso e o robô do Google) não vê janela por cima da home;
  // só aparece pra quem está logado, e só depois de achar o time (sem piscar "procurando…").
  if (!aberto || !liberado || anon || eu === undefined) return null
  const fecha = () => { fechaAviso(AVISO); setAberto(false) }
  const ir = () => { fechaAviso(AVISO); setAberto(false); try { sessionStorage.setItem(IR_DIVISOES, '1') } catch { /* segue */ } onIr() }
  const d = eu && eu.div <= 5 ? DIVS[eu.div] : null
  return createPortal(
    <div role="dialog" aria-modal="true" onClick={fecha} style={{ position: 'fixed', inset: 0, zIndex: 100030, background: 'rgba(8,6,3,.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div onClick={e => e.stopPropagation()} style={{ position: 'relative', width: '100%', maxWidth: 420, background: CREME, color: INK, border: `4px solid ${INK}`, borderRadius: 22, boxShadow: `6px 6px 0 ${INK}`, padding: '18px 18px 16px', boxSizing: 'border-box' }}>
        <button onClick={fecha} aria-label={t('Fechar', 'Close')} style={{ position: 'absolute', top: 10, right: 10, width: 34, height: 34, borderRadius: 999, border: `3px solid ${INK}`, background: '#fff', fontWeight: 900, cursor: 'pointer' }}>✕</button>
        <span style={{ ...OSW, display: 'inline-block', fontSize: 12, letterSpacing: '.1em', background: ROXO, color: '#fff', border: `2.5px solid ${INK}`, borderRadius: 9, padding: '3px 10px', boxShadow: `2px 2px 0 ${INK}` }}>🔨 {t('Novidade', 'New')}</span>
        <h2 style={{ ...OSW, fontSize: 30, lineHeight: 1, margin: '10px 0 4px' }}>📊 {t('Ranking com divisões!', 'Ranking with divisions!')}</h2>
        <p style={{ margin: 0, fontSize: 13, fontWeight: 700, lineHeight: 1.4 }}>{t('Série A até a Várzea, 20 times em cada. Toda segunda à 0h os 4 primeiros sobem e os 4 últimos caem.', 'Série A down to the Amateur division, 20 teams each. Every Monday at midnight the top 4 go up and the bottom 4 go down.')}</p>
        <div style={{ display: 'flex', gap: 4, margin: '12px 0' }}>
          {[1, 2, 3, 4, 5].map(n => (
            <span key={n} style={{ ...OSW, flex: 1, textAlign: 'center', fontSize: 11, padding: '5px 0', borderRadius: 8, border: `2.5px solid ${INK}`, background: DIVS[n].cor, color: DIVS[n].fg, transform: eu && eu.div === n ? 'translateY(-3px)' : undefined, boxShadow: eu && eu.div === n ? `2px 3px 0 ${INK}` : undefined }}>{t(DIVS[n].pt, DIVS[n].en)}</span>
          ))}
        </div>
        <div style={{ background: INK, color: CREME, borderRadius: 14, padding: '10px 12px', textAlign: 'center', minHeight: 44 }}>
          {eu === undefined ? <span style={{ fontSize: 13, fontWeight: 700 }}>{t('Procurando o seu time…', 'Looking for your team…')}</span>
            : d ? <><span style={{ fontSize: 12, fontWeight: 700 }}>{t('Seu time começa na', 'Your team starts in')}</span><br /><b style={{ ...OSW, fontSize: 26, color: GOLD }}>{t(d.pt, d.en)}</b></>
              : anon ? <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.35 }}>{t('Entre na sua conta pra ver em que divisão o seu time está.', 'Log in to see which division your team is in.')}</span>
            : eu === null ? <span style={{ fontSize: 13, fontWeight: 700, lineHeight: 1.35 }}>🎟️ {t('Você está na Fila. Ganhe títulos na semana: os 4 que mais pontuarem entram na Várzea!', 'You are in the queue. Win titles this week: the top 4 scorers join the Amateur division!')}</span>
            : <span style={{ fontSize: 13, fontWeight: 700 }}>🎟️ {t(`Você é o ${eu.pos}º da Fila. Os 4 primeiros entram na Várzea!`, `You are #${eu.pos} in the queue. The top 4 join the Amateur division!`)}</span>}
        </div>
        <button onClick={ir} style={{ ...OSW, display: 'block', width: '100%', marginTop: 14, fontSize: 17, background: GOLD, color: INK, border: `3px solid ${INK}`, borderRadius: 14, boxShadow: `3px 3px 0 ${INK}`, padding: '11px', cursor: 'pointer' }}>📊 {t('Ver minha divisão', 'See my division')} →</button>
      </div>
    </div>,
    document.body,
  )
}
