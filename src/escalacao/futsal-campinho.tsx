// ⚽🟦 O CAMPINHO DO FUTSAL (06/12, mockup `scripts/mockups/futsal/futsal.png`) — a quadra azul com os 5 (goleiro + 2 da Defesa + 2 do
// Ataque) no DESENHO da formação escolhida, e as formações embaixo pra trocar. Mesmo molde do campinho da Kings (`kings-campinho.tsx`):
// arquivo pequeno, usado no leilão de sempre (`YourPitch`) e na partida. As vagas são sempre 1 · 2 · 2 — a formação muda quem fica onde
// e puxa um pouco o time pro ataque ou pra defesa (`FUTSAL_PESO`, store.tsx).
import { FORMACOES_FUTSAL, rotuloFormacao, type FormationKey, type Sector } from './types'
import { tr } from './lang'

const INK = '#0C0C0C', GOLD = '#FFC400'
const OSW = { fontFamily: 'Oswald, sans-serif', fontWeight: 900 as const, textTransform: 'uppercase' as const }
export interface CartaFutsal { name: string; pos: Sector; fame: number }
type Tier = { grad: string; ink: string }
const sobrenome = (n: string) => { const l = n.replace(/\s*\(.*?\)\s*/g, ' ').trim(); return l.split(' ').pop() || l }
/** onde ficam os 4 de linha (x%, y%), na ordem do elenco: os 2 da Defesa, depois os 2 do Ataque — o MESMO desenho do Campo 2D */
export const FUTSAL_DESENHO: Record<string, [number, number][]> = {
  'fs-2-2': [[30, 66], [70, 66], [30, 30], [70, 30]],
  'fs-1-2-1': [[50, 68], [20, 46], [80, 46], [50, 24]],
  'fs-3-1': [[22, 69], [50, 72], [78, 64], [50, 28]],
  'fs-1-3': [[50, 68], [20, 38], [80, 32], [50, 24]],
  'fs-2-1-1': [[30, 68], [70, 68], [50, 47], [50, 24]],
  'fs-1-1-2': [[50, 70], [50, 49], [30, 26], [70, 26]],
}
/** o que a formação puxa no jogo — os MESMOS pesos do motor (`FUTSAL_PESO`, store.tsx; a trava `npm run futsal` confere) */
export const FUTSAL_EFEITO: Record<string, string> = { 'fs-2-2': '⚖️ equilibrado', 'fs-1-2-1': '🔥 +ataque', 'fs-3-1': '🧱 ++defesa', 'fs-1-3': '🔥 ++ataque', 'fs-2-1-1': '🧱 +defesa', 'fs-1-1-2': '🔥 +ataque' }
export const FUTSAL_APELIDO: Record<string, [string, string]> = {
  'fs-2-2': ['Quadrado', 'Square'], 'fs-1-2-1': ['Losango', 'Diamond'], 'fs-3-1': ['Fechado', 'Locked'],
  'fs-1-3': ['Pra cima', 'All-out'], 'fs-2-1-1': ['Dois fixos', 'Two back'], 'fs-1-1-2': ['Dupla na frente', 'Two up'],
}

export function CampinhoFutsal({ elenco, formacao, tier, onTrocar }: { elenco: CartaFutsal[]; formacao: FormationKey | string; tier: (fame: number) => Tier; /** quem pode trocar o desenho (o dono do time) */ onTrocar?: (f: FormationKey) => void }) {
  const desenho = FUTSAL_DESENHO[formacao as string] ?? FUTSAL_DESENHO['fs-2-2']
  const gol = elenco.find(e => e.pos === 'GOL'), def = elenco.filter(e => e.pos === 'ZAG' || e.pos === 'LAT').slice(0, 2), ata = elenco.filter(e => e.pos === 'ATA' || e.pos === 'MEI').slice(0, 2)
  const vagas: { c?: CartaFutsal; tag: string; x: number; y: number }[] = [
    ...[0, 1].map(i => ({ c: def[i], tag: 'DEF', x: desenho[i][0], y: desenho[i][1] })),
    ...[0, 1].map(i => ({ c: ata[i], tag: 'ATA', x: desenho[2 + i][0], y: desenho[2 + i][1] })),
    { c: gol, tag: 'GOL', x: 50, y: 88 },
  ]
  return (<div style={{ width: '100%', maxWidth: 330, margin: '0 auto' }} data-campinho-futsal={formacao}>
    <div style={{ position: 'relative', width: '100%', aspectRatio: '1 / 1.3', border: `3px solid ${INK}`, borderRadius: 14, overflow: 'hidden', boxShadow: `4px 4px 0 ${INK}`, background: 'linear-gradient(160deg,#1f78d6 0%,#1769c2 45%,#125aa8 100%)' }}>
      <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: '5.5%', background: '#0f4c8a', color: '#fff', ...OSW, fontSize: 9, letterSpacing: '.15em', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2, whiteSpace: 'nowrap' }}>🟦 FUTSAL · {rotuloFormacao(formacao)}</div>
      <svg viewBox="0 0 100 130" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
        <g fill="none" stroke="rgba(255,255,255,.9)" strokeWidth="0.9"><rect x="6" y="9" width="88" height="115" rx="1.5" /><line x1="6" y1="66.5" x2="94" y2="66.5" /><circle cx="50" cy="66.5" r="10" />
          <path d="M26 9 A24 24 0 0 0 74 9" /><path d="M26 124 A24 24 0 0 1 74 124" /></g>
        <g fill="#fff"><circle cx="50" cy="66.5" r="1" /><circle cx="50" cy="26" r=".9" /><circle cx="50" cy="107" r=".9" /></g>
      </svg>
      {vagas.map(({ c, tag, x, y }, i) => {
        const t = c ? tier(c.fame) : null
        return (
          <div key={i} style={{ position: 'absolute', left: `${x}%`, top: `${y}%`, transform: 'translate(-50%,-50%)', width: 82, textAlign: 'center', zIndex: 3, transition: 'left .35s ease, top .35s ease' }}>
            <div style={{ border: `3px ${c ? 'solid' : 'dashed'} ${INK}`, borderRadius: 10, boxShadow: c ? `2px 3px 0 ${INK}` : 'none', padding: '3px 3px 4px', background: c && t ? t.grad : 'rgba(255,255,255,.4)' }}>
              <span style={{ ...OSW, display: 'inline-block', fontSize: 9.5, background: c ? INK : 'rgba(0,0,0,.55)', color: '#fff', borderRadius: 6, padding: '1px 6px' }}>{tag}</span>
              {c && t ? <div style={{ ...OSW, fontSize: 12, lineHeight: 1, color: t.ink, textTransform: 'none', marginTop: 2 }}>{sobrenome(c.name)}</div> : <div style={{ ...OSW, fontSize: 10, lineHeight: 1, color: 'rgba(0,0,0,.6)', marginTop: 2 }}>{tr('vaga', 'open')}</div>}
            </div>
          </div>
        )
      })}
    </div>
    {onTrocar && <div style={{ marginTop: 8 }}>
      <p style={{ ...OSW, fontSize: 11, margin: '0 0 4px', textAlign: 'center' }}>{tr('🧩 Formação (vale a partir do próximo jogo)', '🧩 Shape (applies from the next match)')}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 6 }}>
        {FORMACOES_FUTSAL.map(f => { const on = f === formacao; return (
          <button key={f} type="button" onClick={() => { if (!on) onTrocar(f) }} data-futsal-formacao={f}
            style={{ ...OSW, border: `3px solid ${INK}`, borderRadius: 10, padding: '4px 2px', background: on ? GOLD : '#fff', color: INK, boxShadow: on ? `2px 2px 0 ${INK}` : 'none', cursor: on ? 'default' : 'pointer', lineHeight: 1.05 }}>
            <span style={{ fontSize: 15, display: 'block' }}>{rotuloFormacao(f)}</span>
            <span style={{ fontSize: 9, fontWeight: 700, textTransform: 'none', opacity: .7 }}>{tr(...FUTSAL_APELIDO[f])}</span>
            <span style={{ fontSize: 8.5, fontWeight: 800, textTransform: 'none', display: 'block', marginTop: 1 }}>{FUTSAL_EFEITO[f]}</span>
          </button>) })}
      </div>
    </div>}
  </div>)
}
