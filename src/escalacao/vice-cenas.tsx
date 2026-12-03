// ─── 🎬 VICE CITY: CADA CARTA DE GOLPE VIRA CENA (03/12) ─────────────────────────────────────────────────────────────
//
// Diego: *"as cartas ganhando vida… de um usuário pro outro"*. Mockups `scripts/mockups/vice-cenas-mockup.webm` (as 5 cenas, aprovadas:
// *"gostei aparecendo ali igual vc fez"*) e `vice-cenas-top4.webm`. Regras dele:
//  · SEM golpe, a tela é a de sempre (o pregão, quantas faltam…). O topo com os escudos SÓ aparece NA HORA do golpe e some depois.
//  · O topo mostra SÓ 4, mesmo com 20 na sala: o SEU sempre e os envolvidos nos últimos golpes (quem entra vira e ocupa a vaga do
//    mais antigo) — fica a dúvida de quem vai levar até a cena chegar.
//  · A cena NO LUGAR da faixa de texto (o mesmo teatro não aparece duas vezes); a frase do feed vira a legenda embaixo dos escudos.
//  · O pregão NÃO para, e não existe mensagem nova no canal: cada aparelho monta a cena pelo feed que já chega (`g`/`de`/`para`).
//  · Só Diego e Futpoint por enquanto (`useViceCenas`); os outros seguem com a faixa.
// Tudo aqui é desenho: nenhuma regra, nenhum dispatch. Camada fixa, sem clique.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { Escudo } from './escudos'
import { useT } from './lang'
import { playChute, playCoin, playGolpe, playSireneCurta } from './sound'
import type { Manager } from './types'

export type FeedCena = { id: number; pt: string; en: string; g?: string; de?: number; para?: number; volta?: 'colete' | 'fuga' }
export const VICE_CENA_MS = 3600

const INK = '#0C0C0C', NEON = '#ff4fd8', CIANO = '#4ff3ff', OURO = '#ffd24d'

/** os 4 do topo: o seu sempre + os 3 envolvidos mais recentes (quem chega entra no lugar do mais antigo) */
export function proximoTopo(atual: number[], euId: number, envolvidos: number[]): number[] {
  const outros = atual.filter(x => x !== euId)
  for (const e of envolvidos) {
    if (e === euId || outros.includes(e)) continue
    if (outros.length >= 3) outros.shift() // sai o mais antigo
    outros.push(e)
  }
  return [euId, ...outros].slice(0, 4)
}

// a memória do topo vive entre uma cena e outra (o componente só existe durante a cena)
let memTopo: number[] = []
const sleep = (ms: number) => new Promise(r => setTimeout(r, ms))
const som = (f: () => void) => { try { f() } catch { /* som nunca quebra o jogo */ } }

export function ViceCenaTopo({ cena, managers, euId, onFim }: { cena: FeedCena; managers: Manager[]; euId: number; onFim: () => void }) {
  const t = useT()
  const topoRef = useRef<number[]>(memTopo[0] === euId ? memTopo : [euId])
  const [topo, setTopo] = useState<number[]>(() => topoRef.current)
  const [virando, setVirando] = useState<number[]>([])
  const palco = useRef<HTMLDivElement>(null)
  const nome = (id?: number) => managers.find(m => m.id === id)?.teamName ?? ''

  useEffect(() => {
    let vivo = true
    const fx: HTMLElement[] = []
    const el = palco.current!
    const slot = (id?: number) => document.querySelector<HTMLElement>(`[data-vcn-mgr="${id}"]`)
    const pos = (id?: number) => {
      const s = slot(id)
      const base = el.getBoundingClientRect()
      if (!s) return { x: base.width / 2, y: 40 }
      const r = s.getBoundingClientRect()
      return { x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2 - 8 }
    }
    const mesa = () => { const b = el.getBoundingClientRect(); return { x: b.width / 2, y: Math.min(window.innerHeight * .45, 320) } }
    const sprite = (html: string, x: number, y: number, size = 40, flip = false) => {
      const d = document.createElement('div')
      d.className = 'vcn-fx'
      d.style.cssText = `left:${x}px;top:${y}px;font-size:${size}px;transform:translate(-50%,-50%)${flip ? ' scaleX(-1)' : ''}`
      d.innerHTML = html; el.appendChild(d); fx.push(d); return d
    }
    const vai = async (d: HTMLElement, x: number, y: number, ms: number, ease = 'cubic-bezier(.45,0,.3,1)') => {
      d.style.transition = `left ${ms}ms ${ease},top ${ms}ms ${ease},opacity .3s`
      void d.offsetWidth; d.style.left = x + 'px'; d.style.top = y + 'px'; await sleep(ms)
    }
    const treme = (id?: number) => { const s = slot(id); if (!s) return; s.classList.remove('vcn-treme'); void s.offsetWidth; s.classList.add('vcn-treme') }
    const brilho = (id: number | undefined, cor: string, ms = 1400) => { const s = slot(id); if (!s) return; s.style.boxShadow = `0 0 18px 6px ${cor}`; setTimeout(() => { s.style.boxShadow = '' }, ms) }
    const pinga = (x: number, y: number, emoji: string, n = 5) => { for (let i = 0; i < n; i++) setTimeout(() => { if (!vivo) return; const c = sprite(emoji, x + (i % 2 ? 8 : -8), y, 16); c.style.transition = 'top .7s ease-in,opacity .7s'; requestAnimationFrame(() => { c.style.top = (y + 60) + 'px'; c.style.opacity = '0' }) }, i * 120) }
    const cartinha = (txt: string) => `<div class="vcn-mini">${txt}</div>`

    ;(async () => {
      // 1) o topo aparece e quem chega vira
      const novo = proximoTopo(topoRef.current, euId, [cena.de, cena.para].filter((x): x is number => typeof x === 'number'))
      const entram = novo.filter(x => !topoRef.current.includes(x))
      topoRef.current = novo; memTopo = novo; setTopo(novo); setVirando(entram)
      await sleep(entram.length ? 520 : 260)
      if (!vivo) return
      const a = pos(cena.de), b = pos(cena.para), g = cena.g ?? ''
      // 2) a cena
      if (cena.volta === 'colete') {
        const p = sprite('💥', a.x, a.y + 34, 30); await vai(p, b.x, b.y + 30, 650)
        const sh = sprite('🛡️', b.x, b.y, 44); brilho(cena.para, CIANO); som(playChute)
        await vai(p, a.x, a.y + 30, 650); treme(cena.de); sh.style.opacity = '0'
      } else if (cena.volta === 'fuga') {
        const p = sprite('💥', a.x, a.y + 34, 30); await vai(p, b.x - 10, b.y + 34, 650)
        const h = sprite('🚁', -60, b.y - 8, 52); await vai(h, b.x, b.y - 8, 520, 'ease-out')
        await vai(p, b.x, b.y + 16, 200)
        await Promise.all([vai(h, a.x, a.y - 8, 800), vai(p, a.x, a.y + 16, 800)]); treme(cena.de); p.style.opacity = '0'
        await vai(h, (el.clientWidth || 400) + 80, a.y - 30, 520, 'ease-in')
      } else switch (g) {
        case 'blitz': { const c = sprite('🚓', a.x, a.y + 34, 40, true); await vai(c, b.x, b.y + 34, 850); slot(cena.para)?.classList.add('vcn-gyro'); treme(cena.para); som(() => playSireneCurta(1)); await sleep(1100); break }
        case 'barreira': { const c = sprite('🚧', b.x, b.y - 90, 40); await vai(c, b.x, b.y + 34, 500, 'cubic-bezier(.5,0,.6,1.5)'); sprite('🚧', b.x - 26, b.y + 34, 30); sprite('🚧', b.x + 26, b.y + 34, 30); treme(cena.para); await sleep(1100); break }
        case 'roubo': { const c = sprite('🚗', a.x, a.y + 34, 40, true); await vai(c, b.x, b.y + 34, 750); const m = sprite(cartinha('🃏'), b.x, b.y, 10); treme(cena.para); await vai(m, b.x, b.y + 26, 220); c.style.transform = 'translate(-50%,-50%)'; await Promise.all([vai(c, a.x, a.y + 34, 750), vai(m, a.x, a.y + 26, 750)]); brilho(cena.de, OURO); m.style.opacity = '0'; await sleep(400); break }
        case 'assalto': case 'lavagem': {
          const s = sprite(g === 'assalto' ? '💰' : '💸', b.x, b.y, 30); treme(cena.para); await sleep(250); s.style.fontSize = '50px'
          const go = vai(s, (a.x + b.x) / 2, Math.max(a.y, b.y) + 70, 600, 'ease-out')
          pinga(b.x, b.y + 20, '🪙'); await go; await vai(s, a.x, a.y, 550, 'ease-in'); s.style.opacity = '0'; brilho(cena.de, OURO); som(playCoin); await sleep(500); break }
        case 'cadeia': {
          const m = sprite(cartinha('🃏'), b.x + 18, b.y - 14, 10); const gr = sprite('<div class="vcn-grade"></div>', b.x + 18, b.y - 120, 10)
          await vai(gr, b.x + 18, b.y - 14, 450, 'cubic-bezier(.5,1.6,.6,1)'); treme(cena.para); await sleep(450); gr.style.opacity = '0'
          const ms = mesa(); await vai(m, ms.x, ms.y, 800); m.style.transition = 'transform .35s,opacity .35s'; m.style.transform = 'translate(-50%,-50%) scale(2.6)'; await sleep(350); m.style.opacity = '0'; await sleep(300); break }
        case 'multa': { const p = sprite('🧾', a.x, a.y, 34); await vai(p, b.x, b.y, 700); sprite('<b class="vcn-carimbo">+30%</b>', b.x, b.y + 30, 14); treme(cena.para); await sleep(1100); break }
        case 'tanque': { const p = sprite('⛽', b.x, b.y - 80, 38); await vai(p, b.x, b.y + 30, 450); sprite('<b class="vcn-carimbo">MÁX 10</b>', b.x, b.y + 30, 14); treme(cena.para); await sleep(1300); break }
        case 'tiroteio': { for (let i = 0; i < 5; i++) { if (!vivo) return; const f = sprite('💥', b.x + (i % 2 ? 18 : -18), b.y + (i % 3) * 8 - 10, 26); setTimeout(() => { f.style.opacity = '0' }, 160); treme(cena.para); await sleep(170) } sprite('🧊', b.x, b.y + 30, 34); await sleep(900); break }
        case 'delacao': { const p = sprite('👮', a.x, a.y + 30, 34); await vai(p, b.x - 24, b.y + 30, 700); sprite('📢', b.x + 18, b.y + 26, 30); brilho(cena.para, '#ff3b3b'); await sleep(1200); break }
        case 'sequestro': { const c = sprite('🚕', a.x, a.y + 34, 40, true); const m1 = sprite(cartinha('🃏'), a.x, a.y + 26, 10); await Promise.all([vai(c, b.x, b.y + 34, 750), vai(m1, b.x, b.y + 26, 750)]); const m2 = sprite(cartinha('⭐'), b.x, b.y + 26, 10); treme(cena.para); c.style.transform = 'translate(-50%,-50%)'; await Promise.all([vai(c, a.x, a.y + 34, 750), vai(m2, a.x, a.y + 26, 750)]); brilho(cena.de, OURO); await sleep(300); break }
        case 'pneu': { const p = sprite('🛞', a.x, a.y + 34, 34); p.classList.add('vcn-gira'); await vai(p, b.x, b.y + 34, 750); sprite('💨', b.x + 20, b.y + 26, 28); treme(cena.para); await sleep(1100); break }
        case 'jacare': { const p = sprite('🐊', a.x, a.y + 36, 38, true); await vai(p, b.x, b.y + 36, 1100, 'linear'); p.classList.add('vcn-espreita'); await sleep(1000); break }
        case 'jacare_bote': { const p = sprite('🐊', b.x, b.y + 36, 46); treme(cena.para); const m = sprite(cartinha('👑'), b.x, b.y, 10); await sleep(350); await Promise.all([vai(p, a.x, a.y + 36, 800), vai(m, a.x, a.y + 10, 800)]); brilho(cena.de, OURO); await sleep(400); break }
        case 'npc': { const p = sprite('🤖', a.x, a.y + 30, 32); await vai(p, b.x, b.y + 30, 1000, 'linear'); treme(cena.para); await sleep(800); break }
        case 'parceria': { const c1 = sprite('❤️', a.x, a.y + 30, 34); const c2 = sprite('❤️', b.x, b.y + 30, 34); const mx = (a.x + b.x) / 2; await Promise.all([vai(c1, mx - 14, Math.max(a.y, b.y) + 58, 700), vai(c2, mx + 14, Math.max(a.y, b.y) + 58, 700)]); sprite('💞', mx, Math.max(a.y, b.y) + 58, 40); brilho(cena.de, '#ff4f8b'); brilho(cena.para, '#ff4f8b'); await sleep(900); break }
        case 'contrabando': { const p = sprite('📦', b.x, b.y - 100, 34); await vai(p, b.x, b.y + 26, 600, 'cubic-bezier(.5,0,.6,1.4)'); brilho(cena.para, OURO); await sleep(900); break }
        // as do próprio bolso (sem alvo): a carta acende em cima de quem usou
        default: {
          const ICONE: Record<string, string> = { colete: '🛡️', fuga: '🚁', esconderijo: '🏚️', mergulho: '🤿', propina: '💵', x9: '📡', funilaria: '🎨', bolsa: '🎲', missao: '💼', loja: '🔫', sniper: '🎯', trapaca: '🎮', paraquedas: '🪂' }
          const p = sprite(ICONE[g] ?? '🌴', a.x, a.y - 70, 46); await vai(p, a.x, a.y + 30, 500, 'cubic-bezier(.5,0,.6,1.4)')
          if (g === 'trapaca') { sprite('<b class="vcn-carimbo" style="background:#E8503A">TRAPACEIRO!</b>', a.x, a.y + 62, 14); brilho(cena.de, '#E8503A') }
          else if (g === 'sniper') { const mira = sprite('🎯', a.x, a.y, 30); for (const id of topoRef.current) { if (!vivo) return; const q = pos(id); await vai(mira, q.x, q.y, 260) } }
          else brilho(cena.de, CIANO)
          await sleep(1000)
        }
      }
      if (cena.de !== euId && cena.para === euId) som(playGolpe)
      await sleep(350)
      if (vivo) onFim()
    })()
    return () => { vivo = false; fx.forEach(d => d.remove()); document.querySelectorAll('.vcn-gyro').forEach(x => x.classList.remove('vcn-gyro')) }
  }, [cena.id]) // eslint-disable-line react-hooks/exhaustive-deps

  // 📍 03/12 (Diego): no celular o topo mora NO LUGAR da fileira GOL·LAT·ZAG·MEI·ATA (a `ViceCenaVaga` dentro da barra de cima),
  // pra não ficar por cima de nada; no computador a fileira fica e a vaga vem logo embaixo dela. Sem a vaga, cai no fixo de antes.
  const vaga = typeof document !== 'undefined' ? document.getElementById('vice-cena-vaga') : null
  const topoEl = (
    <div className={vaga ? 'vcn-topo vcn-na-vaga' : 'vcn-topo'}>
      {topo.map(id => (
        <div key={id} data-vcn-mgr={id} className={`vcn-slot${id === euId ? ' vcn-eu' : ''}${virando.includes(id) ? ' vcn-vira' : ''}`}>
          <div className="vcn-esc"><Escudo nome={nome(id)} size={30} /></div>
          <b>{id === euId ? t('VOCÊ', 'YOU') : nome(id)}</b>
        </div>
      ))}
    </div>
  )
  const legEl = <div className={vaga ? 'vcn-leg vcn-na-vaga' : 'vcn-leg'} key={cena.id}>{t(cena.pt, cena.en)}</div>
  return (
    <>
      <style>{CSS}</style>
      {vaga && createPortal(topoEl, vaga)/* a frase já está no quadro VICE CITY logo abaixo — sem legenda aqui, a barra não muda de altura */}
      <div ref={palco} aria-hidden style={{ position: 'fixed', left: 0, right: 0, top: 0, bottom: 0, zIndex: 61, pointerEvents: 'none', overflow: 'hidden' }}>
        {!vaga && <>{topoEl}{legEl}</>}
      </div>
    </>
  )
}

/** 📍 a vaga das cenas na barra de cima (Vice City, só quem tem as cenas): parada, uma faixa fina; no golpe, os escudos entram aqui */
export function ViceCenaVaga() {
  const t = useT()
  return (
    <div id="vice-cena-vaga" className="vcn-vaga">
      <style>{CSS}</style>
      <div className="vcn-idle">🌴 {t('VICE CITY · os golpes aparecem aqui', 'VICE CITY · heists show up here')}</div>
    </div>
  )
}

const CSS = `
.vcn-topo{position:absolute;left:50%;top:70px;transform:translateX(-50%);width:min(460px,calc(100% - 20px));display:grid;grid-template-columns:repeat(4,1fr);gap:7px;animation:vcnEntra .3s ease-out}
@keyframes vcnEntra{0%{opacity:0;transform:translate(-50%,-14px)}100%{opacity:1;transform:translate(-50%,0)}}
.vcn-slot{background:rgba(20,6,40,.9);border:2px solid ${NEON};border-radius:12px;padding:6px 4px 5px;text-align:center;box-shadow:3px 3px 0 #000;transition:box-shadow .3s}
.vcn-slot.vcn-eu{border-color:${OURO}}
.vcn-slot b{display:block;font:700 10.5px Oswald,sans-serif;color:#fff;margin-top:3px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;text-transform:uppercase}
.vcn-esc{height:32px;display:flex;align-items:center;justify-content:center}
.vcn-vira{animation:vcnVira .5s ease-out}
@keyframes vcnVira{0%{transform:rotateY(90deg)}100%{transform:none;box-shadow:0 0 16px ${CIANO}}}
.vcn-treme{animation:vcnTreme .4s}
@keyframes vcnTreme{0%,100%{transform:none}25%{transform:translate(4px,-2px)}50%{transform:translate(-4px,2px)}75%{transform:translate(3px,1px)}}
.vcn-gyro{animation:vcnGyro .3s steps(2) infinite}
@keyframes vcnGyro{0%{box-shadow:0 0 18px 7px #ff2b2b}100%{box-shadow:0 0 18px 7px #2b6bff}}
.vcn-fx{position:absolute;line-height:1;filter:drop-shadow(2px 3px 0 rgba(0,0,0,.6));z-index:2}
.vcn-mini{width:24px;height:32px;border-radius:5px;background:linear-gradient(#ffe27a,#f8b703);border:2px solid ${INK};font-size:13px;display:grid;place-items:center;box-shadow:0 0 10px ${OURO}}
.vcn-grade{width:40px;height:52px;border:3px solid #222;border-radius:5px;background:repeating-linear-gradient(90deg,#222 0 4px,transparent 4px 10px)}
.vcn-carimbo{display:inline-block;font:700 13px Oswald,sans-serif;color:#fff;background:${INK};border:2px solid ${OURO};border-radius:6px;padding:1px 6px;transform:rotate(-6deg);white-space:nowrap}
.vcn-gira{animation:vcnGira .5s linear infinite}
@keyframes vcnGira{to{rotate:360deg}}
.vcn-espreita{animation:vcnEsp 1s ease-in-out infinite alternate}
@keyframes vcnEsp{0%{opacity:.55}100%{opacity:1}}
.vcn-vaga{position:relative;height:60px;display:flex;flex-direction:column;justify-content:center;gap:4px;margin-top:6px}
.vcn-idle{max-width:520px;width:100%;margin:0 auto;box-sizing:border-box;font:700 11px Oswald,sans-serif;letter-spacing:.12em;color:#ff4fd8;text-align:center;background:#1b0b3a;border:2px solid #ff4fd8;border-radius:10px;padding:6px 8px}
.vcn-vaga:has(.vcn-topo) .vcn-idle{display:none}
.vcn-topo.vcn-na-vaga .vcn-slot{padding:3px 3px 2px}
.vcn-topo.vcn-na-vaga,.vcn-leg.vcn-na-vaga{position:static;transform:none;width:100%;max-width:520px;margin:0 auto;animation:vcnEntraV .3s ease-out}
@keyframes vcnEntraV{0%{opacity:0;transform:translateY(-8px)}100%{opacity:1;transform:none}}
.vcn-leg.vcn-na-vaga{padding:4px 8px;font-size:11.5px;border-width:2px}
.vcn-leg{position:absolute;left:50%;top:150px;transform:translateX(-50%);width:min(460px,calc(100% - 20px));background:${INK};border:3px solid ${NEON};border-radius:12px;padding:6px 10px;
  font:800 12.5px/1.3 Arial,sans-serif;color:#fff;text-align:center;box-shadow:3px 3px 0 #000;animation:vcnEntra .35s ease-out}
@media (prefers-reduced-motion:reduce){.vcn-gyro,.vcn-gira,.vcn-espreita,.vcn-treme,.vcn-vira{animation:none}}
`
