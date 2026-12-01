// 🎬 CENAS COM FESTA NAS SALAS ONLINE (01/12, mockup `scripts/mockups/cenas-sala-online.png`, Diego: "faz esses 4 aqui" →
// "é somente o trecho do vídeo"). Trechos GRAVADOS das cenas 3D da carreira (`scripts/grava-cenas-sala.mjs`), tocando como vídeo:
//  · ônibus-abertura → abertura da liga, no quadro da rodada 1 (o dono segura a largada até o fim do trecho ou aperta PULAR);
//  · ônibus-final    → fundo do túnel da final das copas (o relógio é o de sempre, nada a mais);
//  · festa-liga / festa-copa → fundo da animação de campeão (liga e copas) — a mesma comemoração, agora com o pódio em festa.
// Nenhum 3D roda na sala: é um mp4 pequeno, que só desce pra quem chega naquele momento. Some sozinho se o vídeo não carregar.
import { useState, type CSSProperties, type ReactNode } from 'react'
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
