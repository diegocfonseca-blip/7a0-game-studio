// 🎁 29/11 (Diego): faixa da home chamando pro SORTEIO do plano 🖋 Fundador no Instagram — *"amanhã é o último dia… direcionando
// diretamente p postagem… principalmente pra qm não tem plano… mascote, escudo e entrada de gala personalizada… se a pessoa fechar N
// aparece mais"*. Arte de exemplo = o batismo do Neymarzetti (escudo + mascote, já no jogo). Some sozinha depois do último dia
// (`ULTIMO_DIA`), some pra sempre no ✕ (`fechaAviso`) e não aparece pra quem JÁ é Fundador. Tirar de todo mundo: `BANNER_SORTEIO_LIGADO = false`.
import { useState, type CSSProperties } from 'react'
import { useT } from './lang'
import { avisoFechado, fechaAviso } from './avisos-fechados'
import { usePlanoConta } from './presidente-conta'
import escudoImg from './img/neymarzetti-escudo.webp'
import mascoteImg from './img/neymarzetti-mascote.webp'

export const BANNER_SORTEIO_LIGADO = true
const LINK = 'https://www.instagram.com/reel/DfdRxfKhJJU/'
const CHAVE = 'sorteio-fundador-1129'
/** o último dia do sorteio, no horário de Brasília (a faixa some quando ele acaba) */
const ULTIMO_DIA = '2026-11-29'
const INK = '#0C0C0C', GOLD = '#FFC400', CREME = '#F4ECD6', VERMELHO = '#C2452F', VERDE = '#1B7A3D'
const OSW: CSSProperties = { fontFamily: 'Oswald, sans-serif', textTransform: 'uppercase' }

/** dia de hoje em Brasília (AAAA-MM-DD) */
function hojeBrasilia(agora = Date.now()): string {
  return new Date(agora - 3 * 3600_000).toISOString().slice(0, 10)
}

export function BannerSorteio({ agora }: { agora?: number } = {}) {
  const t = useT()
  const plano = usePlanoConta()
  const [fechado, setFechado] = useState(() => avisoFechado(CHAVE))
  const hoje = hojeBrasilia(agora)
  if (!BANNER_SORTEIO_LIGADO || fechado || hoje > ULTIMO_DIA || plano === 'fundador') return null
  const ehHoje = hoje === ULTIMO_DIA
  const fecha = () => { fechaAviso(CHAVE); setFechado(true) }
  return (
    <div style={{ position: 'relative', margin: '8px auto 10px', maxWidth: 560, width: '100%', boxSizing: 'border-box' }}>
      <a href={LINK} target="_blank" rel="noopener noreferrer" aria-label={t('Concorrer ao sorteio do plano Fundador no Instagram', 'Enter the Founder plan giveaway on Instagram')}
        style={{ display: 'flex', alignItems: 'center', gap: 10, border: `3px solid ${INK}`, borderRadius: 14, background: `linear-gradient(100deg, ${INK} 0%, #2A2410 100%)`, boxShadow: `3px 3px 0 ${INK}`, padding: '10px 34px 10px 8px', color: '#fff', textDecoration: 'none', overflow: 'hidden' }}>
        <span aria-hidden="true" style={{ flex: 'none', position: 'relative', width: 64, height: 64 }}>
          <img src={escudoImg} alt="" style={{ position: 'absolute', left: 0, top: 4, height: 50, width: 'auto' }} />
          <img src={mascoteImg} alt="" style={{ position: 'absolute', right: -6, bottom: -4, height: 44, width: 'auto', filter: 'drop-shadow(1px 2px 0 #000)' }} />
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'inline-block', background: VERMELHO, border: `2px solid ${INK}`, borderRadius: 7, padding: '1px 7px', ...OSW, fontWeight: 900, fontSize: 11, color: '#fff', boxShadow: `2px 2px 0 ${INK}` }}>
            {ehHoje ? t('⏳ Hoje é o último dia', '⏳ Today is the last day') : t('⏳ Amanhã é o último dia', '⏳ Tomorrow is the last day')}
          </span>
          <span style={{ display: 'block', ...OSW, fontWeight: 900, fontSize: 15.5, lineHeight: 1.1, marginTop: 4, color: CREME }}>
            {t('🎁 Sorteio do plano ', '🎁 Giveaway: the ')}<b style={{ color: GOLD }}>{t('🖋 Fundador', '🖋 Founder plan')}</b>
          </span>
          <span style={{ display: 'block', fontFamily: 'Inter, system-ui, sans-serif', fontWeight: 700, fontSize: 11.5, lineHeight: 1.35, color: '#EDE3C6', marginTop: 2 }}>
            {t('O plano mais top: escudo, mascote e entrada de gala feitos pro SEU clube. Ainda não tem plano? É sua chance!', 'The top plan: crest, mascot and grand entrance made for YOUR club. No plan yet? This is your chance!')}
          </span>
          <span style={{ display: 'inline-block', marginTop: 6, background: VERDE, color: '#fff', border: `2px solid ${INK}`, borderRadius: 10, padding: '5px 10px', ...OSW, fontWeight: 800, fontSize: 12.5, boxShadow: `2px 2px 0 ${INK}`, whiteSpace: 'nowrap' }}>
            {t('👉 Aperte aqui e concorra', '👉 Tap here to enter')}
          </span>
        </span>
      </a>
      <button type="button" onClick={fecha} aria-label={t('Fechar', 'Close')}
        style={{ position: 'absolute', top: 6, right: 6, width: 26, height: 26, borderRadius: 8, border: `2px solid ${INK}`, background: CREME, color: INK, fontWeight: 900, fontSize: 13, lineHeight: 1, cursor: 'pointer', boxShadow: `2px 2px 0 ${INK}` }}>✕</button>
    </div>
  )
}
