// 🎬 CENAS COM FESTA NAS SALAS ONLINE (01/12, mockup `scripts/mockups/cenas-sala-online.png`, Diego: "faz esses 4 aqui" →
// "é somente o trecho do vídeo"). Trechos GRAVADOS das cenas 3D da carreira (`scripts/grava-cenas-sala.mjs`), tocando como vídeo:
//  · ônibus-abertura → abertura da liga, no quadro da rodada 1 (o dono segura a largada até o fim do trecho ou aperta PULAR);
//  · ônibus-final    → fundo do túnel da final das copas (o relógio é o de sempre, nada a mais);
//  · festa-liga / festa-copa → fundo da animação de campeão (liga e copas) — a mesma comemoração, agora com o pódio em festa.
// Nenhum 3D roda na sala: é um mp4 pequeno, que só desce pra quem chega naquele momento. Some sozinho se o vídeo não carregar.
import { useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react'
import { useT } from './lang'
import { Escudo } from './escudos'

export type NomeCena = 'onibus-abertura' | 'onibus-final' | 'festa-liga' | 'festa-copa'
export const srcCena = (n: NomeCena) => `${import.meta.env.BASE_URL}cenas-sala/${n}-v1.mp4`
/** quanto a abertura segura a largada (o trecho tem ~6 s) */
export const CENA_ABERTURA_MS = 6500

const INK = '#0C0C0C', GOLD = '#FFC400'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 700 as const, textTransform: 'uppercase' as const }

/** o vídeo da cena, cobrindo o quadro; erro de carga = some (fica o fundo de sempre por baixo) */
export function VideoCena({ nome, style, loop = false }: { nome: NomeCena; style?: CSSProperties; loop?: boolean }) {
  const [erro, setErro] = useState(false)
  if (erro) return null
  return <video src={srcCena(nome)} autoPlay muted playsInline loop={loop} preload="auto" aria-hidden onError={() => setErro(true)}
    style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', pointerEvents: 'none', ...style }} />
}

/** ① ABERTURA DA LIGA: o quadro da rodada 1 vira a chegada dos ônibus, com os escudos dos técnicos de gente */
export function CenaAbertura({ times, souDono, onPular, extra }: { times: string[]; souDono: boolean; onPular: () => void; extra?: ReactNode }) {
  const t = useT()
  return (
    <div style={{ position: 'relative', height: 'min(62vw, 360px)', minHeight: 230, border: `4px solid ${GOLD}`, borderRadius: 18, overflow: 'hidden', background: '#0b2a14', boxShadow: `4px 4px 0 ${INK}` }}>
      <style>{'@keyframes caEsc{from{opacity:0;transform:translateY(16px) scale(.6)}to{opacity:1;transform:none}}@keyframes caTit{from{opacity:0;transform:translateY(-12px)}to{opacity:1;transform:none}}'}</style>
      <VideoCena nome="onibus-abertura" />
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#000a 0%,transparent 30%,transparent 62%,#000c 100%)', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', left: 0, right: 0, top: 12, textAlign: 'center', animation: 'caTit .5s both' }}>
        <b style={{ ...OSW, display: 'block', fontSize: 30, lineHeight: 1, color: GOLD, textShadow: `3px 3px 0 ${INK}` }}>{t('Abertura da liga', 'League opening')}</b>
        <small style={{ ...OSW, fontSize: 11, letterSpacing: '.2em', color: '#fff' }}>{t('os técnicos chegando ao estádio', 'the managers arriving at the stadium')}</small>
      </div>
      <div style={{ position: 'absolute', left: 8, right: 8, bottom: 10, display: 'flex', alignItems: 'flex-end', gap: 8 }}>
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexWrap: 'wrap', gap: 6, justifyContent: 'flex-start' }}>
          {times.slice(0, 20).map((n, i) => (
            <span key={n + i} title={n} style={{ display: 'flex', filter: 'drop-shadow(2px 2px 0 #000)', animation: `caEsc .45s ${(0.5 + i * 0.22).toFixed(2)}s both` }}><Escudo nome={n} size={30} /></span>
          ))}
        </div>
        {souDono
          ? <button type="button" onClick={onPular} style={{ ...OSW, flex: 'none', border: `3px solid ${INK}`, borderRadius: 12, background: GOLD, color: INK, fontSize: 14, padding: '8px 11px', boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>⏩ {t('Pular', 'Skip')}</button>
          : <span style={{ ...OSW, flex: 'none', fontSize: 11, color: '#fff', background: '#0C0C0Ccc', borderRadius: 9, padding: '5px 8px' }}>{t('o dono dá a largada', 'the host starts it')}</span>}
      </div>
      {extra}
    </div>
  )
}

// ───────────────────────── 🎬 CENAS 3D AO VIVO (01/12, Diego: só ele e o Futpoint por enquanto) ─────────────────────────
// Não dá pra gravar antes: cada final e cada campeão têm escudo, cores, mascote, presidente e lendas diferentes. A cena é
// montada NO APARELHO (o mesmo three.js do estádio), num canvas que ocupa o quadro do placar/campo 2D. Carrega sob demanda
// (só quem chega no momento baixa), e qualquer erro = some e fica a arte de sempre por baixo. Nada vai pela rede da sala.
import { createPortal } from 'react-dom'
import { useEffect, useLayoutEffect, useRef } from 'react'
import type { CompId } from './competicoes-visual'
import type { DadosFesta } from './cenas-sala/festa-3d'
import type { TimeFinal } from './cenas-sala/final-3d'
import { mantoDoClube } from './batismos'
import { escudoDe } from './escudos'
import { coresReaisConhecidas } from './cores-clubes-reais'
import { ownerPresentationEnabled } from './online-preview'
import { cenasSalaLiberadas, onSportChange } from './sport'

/** aparelho fraco (celular estreito ou poucos núcleos) desenha a versão leve */
export const cenaLeve = () => { try { return matchMedia('(max-width: 760px)').matches || (navigator.hardwareConcurrency || 8) <= 4 } catch { return true } }

/** as 2 cores do clube: o manto do batismo; sem manto, as do escudo desenhado */
export function coresDoClube(nome: string): [string, string] {
  const m = mantoDoClube(nome); if (m) return m
  const real=ownerPresentationEnabled()?coresReaisConhecidas(nome):null;if(real)return real
  try { const e = escudoDe(nome) as unknown as { c1?: string; c2?: string }; if (e?.c1 && e?.c2) return [e.c1, e.c2] } catch { /* */ }
  return ['#1b7a3d', '#f4ecd6']
}

/** transforma um nó React (o <Escudo/>, a mascote) numa imagem pro 3D: procura <img> ou <svg> dentro dele */
export function useImagemDoNo(no: ReactNode): { el: ReactNode; img: CanvasImageSource | null; pronto: boolean } {
  const ref = useRef<HTMLDivElement>(null)
  const [img, setImg] = useState<CanvasImageSource | null>(null)
  const [pronto, setPronto] = useState(!no)
  useLayoutEffect(() => {
    if (!no) { setPronto(true); return }
    let vivo = true
    const tenta = (n: number) => {
      const box = ref.current; if (!box || !vivo) return
      const im = box.querySelector('img'), sv = box.querySelector('svg')
      const ok = (i: HTMLImageElement) => { if (vivo) { setImg(i); setPronto(true) } }
      const falha = () => { if (vivo) setPronto(true) }
      if (im && im.src) { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => ok(i); i.onerror = falha; i.src = im.currentSrc || im.src; return }
      if (sv) {
        const c = sv.cloneNode(true) as SVGSVGElement; const r = sv.getBoundingClientRect()
        if (!c.getAttribute('xmlns')) c.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
        if (!c.getAttribute('width')) c.setAttribute('width', String(Math.round(r.width || 200)))
        if (!c.getAttribute('height')) c.setAttribute('height', String(Math.round(r.height || 240)))
        const i = new Image(); i.onload = () => ok(i); i.onerror = falha
        i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c)); return
      }
      if (n < 20) setTimeout(() => tenta(n + 1), 50); else falha()
    }
    tenta(0)
    return () => { vivo = false }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps -- o nó muda de identidade a cada desenho: pega a imagem UMA vez (o escudo não muda no meio da cena)
  const el = no ? <div ref={ref} aria-hidden style={{ position: 'fixed', left: -9999, top: 0, width: 260, height: 300, pointerEvents: 'none', opacity: 0 }}>{no}</div> : null
  return { el, img, pronto }
}

// 🚌⏸️ 02/12 (Diego: "pode deixar com 8, porém mantenha o botão de pular pro host… só pode ir pro jogo quando acabar ou ele pular. Se não,
// espera acabar a animação"): enquanto os ônibus da final estão na tela, o APARELHO DO DONO segura o "próximo passo" (é ele que manda o
// comando de sempre — nada muda no banco nem no canal). Solta quando o vídeo acaba, quando o 3D falha, quando o dono aperta PULAR ou, por
// segurança, 25 s depois de abrir (a sala nunca fica presa). Convidado nunca segura nada: quem decide é o dono.
let finalAte = 0, finalTimer: ReturnType<typeof setTimeout> | undefined
const ouvFinal = new Set<() => void>()
const avisaFinal = () => ouvFinal.forEach(f => f())
export const FINAL_SEGURA_TETO_MS = 25000
/** os ônibus da final ainda estão passando (só o dono usa isso pra segurar o apito) */
export const finalSegura = () => finalAte > Date.now()
export function useFinalSegura(): boolean { return useSyncExternalStore(f => { ouvFinal.add(f); return () => { ouvFinal.delete(f) } }, finalSegura, () => false) }
function seguraFinal(ms: number) { finalAte = Date.now() + ms; clearTimeout(finalTimer); finalTimer = setTimeout(avisaFinal, ms + 50); avisaFinal() }
/** solta o apito da final (vídeo acabou, falhou, ou o dono apertou PULAR) */
export function soltaFinal() { if (!finalAte) return; finalAte = 0; clearTimeout(finalTimer); avisaFinal() }

type Montada = { renderAt: (t: number) => void; resize: (w: number, h: number) => void; dispose: () => void; dur: number }
/** o canvas 3D: monta a cena, toca uma vez (fica parada no último quadro) e libera tudo ao sair */
export function Cena3D({ monta, style, onPronta, onFim }: { monta: (cv: HTMLCanvasElement, leve: boolean) => Promise<Montada>; style?: CSSProperties; onPronta?: () => void; /** 02/12: tocou até o fim (ou não deu pra tocar) */ onFim?: () => void }) {
  const cv = useRef<HTMLCanvasElement>(null)
  const [vis, setVis] = useState(false), [erro, setErro] = useState(false)
  const montaRef = useRef(monta); montaRef.current = monta
  const prontaRef = useRef(onPronta); prontaRef.current = onPronta
  const fimRef = useRef(onFim); fimRef.current = onFim
  useEffect(() => {
    const el = cv.current; if (!el) return
    let vivo = true, raf = 0, cena: Montada | null = null, ro: ResizeObserver | null = null
    montaRef.current(el, cenaLeve()).then(c => {
      if (!vivo) { c.dispose(); return }
      cena = c; setVis(true); prontaRef.current?.()
      ro = new ResizeObserver(() => c.resize(el.clientWidth, el.clientHeight)); ro.observe(el)
      const t0 = performance.now()
      const loop = (agora: number) => { const t = Math.min((agora - t0) / 1000, c.dur); try { c.renderAt(t) } catch { setErro(true); fimRef.current?.(); return } if (t < c.dur) raf = requestAnimationFrame(loop); else fimRef.current?.() }
      raf = requestAnimationFrame(loop)
    }).catch(() => { if (vivo) { setErro(true); fimRef.current?.() } })
    return () => { vivo = false; cancelAnimationFrame(raf); ro?.disconnect(); try { cena?.dispose() } catch { /* */ } }
  }, [])
  if (erro) return null
  return <canvas ref={cv} aria-hidden style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', display: 'block', opacity: vis ? 1 : 0, transition: 'opacity .35s', pointerEvents: 'none', ...style }} />
}

/** 🚌 a chegada dos dois finalistas (quem não está na final também vê) */
export function CenaFinal3D({ comp, casa, fora }: { comp: CompId; casa: { nome: string; crest: ReactNode }; fora: { nome: string; crest: ReactNode } }) {
  const a = useImagemDoNo(casa.crest), b = useImagemDoNo(fora.crest)
  const pronto = a.pronto && b.pronto
  // ⏸️ segura o apito desde que a cena aparece na tela até ela acabar (teto de segurança); saiu da tela, solta
  useEffect(() => { seguraFinal(FINAL_SEGURA_TETO_MS); return () => soltaFinal() }, [])
  return <>{a.el}{b.el}{pronto && <Cena3D onFim={soltaFinal} monta={async (cv, leve) => {
    const m = await import('./cenas-sala/final-3d')
    const t = (nome: string, img: CanvasImageSource | null): TimeFinal => { const [c1, c2] = coresDoClube(nome); return { nome, c1, c2, escudo: img } }
    return m.montarFinal(cv, t(casa.nome, a.img), t(fora.nome, b.img), comp, leve)
  }} />}</>
}

/** 🏆 a festa do campeão (tema pela competição; mascote/presidente/lendas só se o clube tiver) */
export function CenaFesta3D({ dados, crest, mascote }: { dados: Omit<DadosFesta, 'escudo' | 'mascote'>; crest?: ReactNode; mascote?: ReactNode }) {
  const e = useImagemDoNo(crest), m = useImagemDoNo(mascote)
  const [esperou, setEsperou] = useState(false) // o presidente vem do servidor: dá um tempinho pra ele chegar antes de montar
  useEffect(() => { const id = setTimeout(() => setEsperou(true), 900); return () => clearTimeout(id) }, [])
  const pronto = e.pronto && m.pronto && esperou
  return <>{e.el}{m.el}{pronto && <Cena3D monta={async (cv, leve) => {
    const mod = await import('./cenas-sala/festa-3d')
    return mod.montarFesta(cv, { ...dados, escudo: e.img, mascote: m.img }, leve)
  }} />}</>
}

/** onde a cena entra: no quadro do placar ou do campo 2D que estiver na tela (marcado com data-cena-host); sem quadro à vista, tela cheia */
export function NoQuadroDoJogo({ children, onToque }: { children: ReactNode; onToque?: () => void }) {
  const [host, setHost] = useState<HTMLElement | null | undefined>(undefined)
  useLayoutEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>('[data-cena-host]')).filter(el => { const r = el.getBoundingClientRect(); return r.width > 120 && r.height > 120 && r.bottom > 0 && r.top < innerHeight })
    els.sort((x, y) => { const a = x.getBoundingClientRect(), b = y.getBoundingClientRect(); return b.width * b.height - a.width * a.height })
    setHost(els[0] ?? null)
  }, [])
  if (host === undefined) return null
  if (host) return createPortal(<div onClick={onToque} style={{ position: 'absolute', inset: 0, zIndex: 60, overflow: 'hidden', borderRadius: 'inherit', background: '#05070f' }}>{children}</div>, host)
  // sem placar/campo na tela (fim da temporada): um quadro do TAMANHO do placar no meio da tela, nunca tela cheia
  const largo = innerWidth >= 760
  return createPortal(
    <div onClick={onToque} style={{ position: 'fixed', inset: 0, zIndex: 100050, background: 'rgba(5,7,15,.72)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 12 }}>
      <div style={{ position: 'relative', width: 'min(800px, 100%)', aspectRatio: largo ? '16 / 9' : '4 / 3.6', maxHeight: '80vh', border: `4px solid ${INK}`, borderRadius: 16, boxShadow: `5px 5px 0 ${INK}`, overflow: 'hidden', background: '#05070f' }}>{children}</div>
    </div>, document.body)
}

// 🔥 01/12 (Diego: na sala do Futpoint a final ficou PRETA ~5 s e os ônibus só apareceram quando o jogo já começava). A cena
// monta no aparelho (código, letreiro, ônibus, e o 1º desenho compila os "shaders" da placa de vídeo) e no celular isso leva
// segundos. Então, pra quem tem as cenas ligadas, o jogo AQUECE tudo uma vez, com calma, logo depois do login (na home, sem
// jogo rolando): baixa as duas cenas e monta a final escondida num quadro pequeno, desenha e joga fora. Na final de verdade o
// código já está aqui e a placa já conhece os desenhos. Custa um instante na home, uma vez por página.
let aquecida = false
function aqueceCenas(): void {
  if (aquecida || !cenasSalaLiberadas() || typeof document === 'undefined') return
  aquecida = true
  const vai = () => {
    // (02/12: a festa 3D do campeão saiu — só a final é aquecida)
    void import('./cenas-sala/final-3d').then(async m => {
      const cv = document.createElement('canvas'); cv.width = 320; cv.height = 200
      cv.style.cssText = 'position:fixed;left:-9999px;top:0;width:320px;height:200px;pointer-events:none;opacity:0'
      document.body.appendChild(cv)
      try {
        const c = await m.montarFinal(cv, { nome: 'A', c1: '#1B7A3D', c2: '#FFC400' }, { nome: 'B', c1: '#C2452F', c2: '#ffffff' }, 'liberta', cenaLeve())
        c.renderAt(1); c.renderAt(c.dur * .8); c.dispose()
      } catch { /* aquecer é só bônus */ } finally { cv.remove() }
    }).catch(() => {})
  }
  setTimeout(() => { const ri = (window as unknown as { requestIdleCallback?: (f: () => void, o?: { timeout: number }) => void }).requestIdleCallback; if (ri) ri(vai, { timeout: 4000 }); else vai() }, 6000)
}
if (typeof window !== 'undefined') { aqueceCenas(); onSportChange(aqueceCenas) }
