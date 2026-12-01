// 🚪 ANO SEM DIVISÃO (Brasil Oficial, 01/12 — mockup `scripts/mockups/ano-sem-divisao/`, Diego: "Ok").
// O seu clube não renovou a vaga na Série D: este ano ele joga o estadual (e as copas que o estadual der) e o resto do ano passa
// sem jogo seu. A volta pra D sai da classificação do estadual (`serie-d-oficial.ts`). Esta tela SÓ aparece nesse caso — a Central
// de quem está numa série não muda nada.
import { tr } from './lang'

export type LinhaCorrida = { pos: number; nome: string; eu: boolean; elite: string | null; vaga: boolean }
export type BotaoSemDiv = { label: string; sub?: string; onClick: () => void; alts?: { label: string; onClick: () => void }[] }

const INK = '#0C0C0C', CREME = '#F4ECD6', GOLD = '#FFC400', VERDE = '#1B7A3D', VERM = '#C2452F'
const OSW = { fontFamily: 'Oswald, sans-serif', textTransform: 'uppercase' as const }
const card = (bg = CREME): React.CSSProperties => ({ background: bg, color: INK, border: `3px solid ${INK}`, borderRadius: 18, boxShadow: `4px 4px 0 ${INK}`, padding: 14, marginBottom: 14 })
const selo = (bg: string): React.CSSProperties => ({ ...OSW, display: 'inline-block', fontWeight: 900, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 999, padding: '2px 10px', marginBottom: 8, background: bg, color: '#fff' })
const h2: React.CSSProperties = { ...OSW, fontWeight: 900, fontSize: 18, margin: '0 0 6px' }
const p: React.CSSProperties = { fontSize: 13.5, fontWeight: 600, lineHeight: 1.4, margin: 0 }

export function CentralSemDivisao({ clube, temporada, estadual, cota, corrida, resultado, botao, agenda, serieD, onSerieD }: {
  clube: string
  temporada: number
  /** nome do estadual na tela (ex.: Pernambucano) */
  estadual: string
  /** quantas vagas o estado tem na Série D */
  cota: number
  /** a classificação final do estadual (só depois de jogado) */
  corrida: LinhaCorrida[] | null
  /** depois do estadual: 'vaga' = já garantiu · 'talvez' = depende da Série D · null = estadual ainda não acabou */
  resultado: 'vaga' | 'talvez' | null
  botao: BotaoSemDiv | null
  agenda: { quando: string; oQue: string }[]
  serieD: { rotulo: string; linhas: { nome: string; pts: number }[] } | null
  onSerieD: () => void
}) {
  const sn = temporada
  return (
    <div className="ll-c-semdiv" data-ano-sem-divisao>
      <div className="ll-c-semdiv-grid">
        <div>
          {resultado === 'vaga' ? (
            <div style={card('#d5ebd9')}><span style={selo(VERDE)}>{tr('✅ Vaga garantida', '✅ Spot secured')}</span>
              <p style={p}>{tr(`O ${clube} ficou entre os ${cota} melhores sem divisão no ${estadual}: `, `${clube} finished among the best ${cota} clubs without a division in the ${estadual}: `)}<b>{tr(`volta pra Série D na temporada ${sn + 1}`, `back to Série D in season ${sn + 1}`)}</b>.</p></div>
          ) : resultado === 'talvez' ? (
            <div style={card('#FFF3C4')}><span style={selo(VERM)}>{tr('⏳ Vaga em aberto', '⏳ Spot still open')}</span>
              <p style={p}>{tr(`O ${clube} ficou fora dos ${cota} melhores sem divisão no ${estadual}. `, `${clube} finished outside the best ${cota} clubs without a division in the ${estadual}. `)}<b>{tr('Ainda pode voltar', 'It can still come back')}</b>{tr(': se um clube na sua frente garantir a vaga pela própria Série D, a vaga dele desce pra você. Sai na virada.', ': if a club ahead of you secures its spot through the Série D itself, its spot passes down to you. Decided at the turn of the season.')}</p></div>
          ) : (
            <div style={card('#FFF3C4')}><span style={selo(VERM)}>{tr('🚪 Fora das séries este ano', '🚪 Out of the national leagues this year')}</span>
              <p style={p}>{tr(`O ${clube} não renovou a vaga na `, `${clube} did not renew its spot in the `)}<b>Série D</b>{tr('. Este ano o clube joga o ', '. This year the club plays the ')}<b>{estadual}</b>{tr(' — é ele que dá a vaga de volta.', ' — that is what gives the spot back.')}</p>
              <p style={{ ...p, marginTop: 8 }}>🎯 <b>{tr('Pra voltar:', 'To come back:')}</b> {tr(`ficar entre os ${cota} melhores do estadual que não estão na A, B ou C.`, `finish among the best ${cota} of the state league that are not in Série A, B or C.`)}</p></div>
          )}
          {botao && (
            <div style={card()}>
              <button type="button" data-sem-div-botao onClick={botao.onClick} style={{ ...OSW, display: 'block', width: '100%', background: GOLD, color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: 11, fontWeight: 900, fontSize: 16, cursor: 'pointer' }}>{botao.label}</button>
              {botao.alts && <div style={{ display: 'flex', gap: 8, marginTop: 8 }}>{botao.alts.map(a => <button key={a.label} type="button" onClick={a.onClick} style={{ ...OSW, flex: 1, background: GOLD, color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: 9, fontWeight: 900, fontSize: 13, cursor: 'pointer' }}>{a.label}</button>)}</div>}
              {botao.sub && <p style={{ ...p, fontSize: 12, opacity: .7, marginTop: 7, textAlign: 'center' }}>{botao.sub}</p>}
            </div>
          )}
          <div style={card()}><h2 style={h2}>{tr('📅 Seu ano', '📅 Your year')}</h2>
            {agenda.map((a, i) => <div key={i} style={{ display: 'flex', gap: 8, padding: '8px 0', borderTop: i ? '2px dashed rgba(0,0,0,.15)' : 0, fontSize: 13, fontWeight: 700 }}><span style={{ ...OSW, fontWeight: 900, width: 72, flex: 'none', fontSize: 12 }}>{a.quando}</span><span>{a.oQue}</span></div>)}
            <p style={{ ...p, fontSize: 11.5, opacity: .65, marginTop: 6 }}>{tr('Mercado, elenco e clube continuam abertos o ano todo.', 'Market, squad and club stay open all year.')}</p>
          </div>
        </div>
        <div>
          {corrida && (
            <div style={card()}><h2 style={h2}>{tr('🎯 Corrida pela Série D', '🎯 Race for Série D')}</h2>
              <p style={{ ...p, fontSize: 12, opacity: .7, marginBottom: 6 }}>{tr(`${estadual} · só conta quem está sem divisão · ${cota} vagas`, `${estadual} · only clubs without a division count · ${cota} spots`)}</p>
              {corrida.map(l => (
                <div key={l.nome} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '6px 8px', borderRadius: 9, marginTop: 3, fontWeight: 700, fontSize: 13, opacity: l.elite ? .55 : 1, background: l.eu ? '#fff6d6' : l.vaga ? '#d5ebd9' : 'transparent', border: l.vaga ? `2px solid ${VERDE}` : '2px solid transparent', outline: l.eu ? `3px solid ${GOLD}` : undefined }}>
                  <b style={{ ...OSW, width: 26 }}>{l.pos}º</b><span style={{ flex: 1 }}>{l.nome}</span>
                  <small style={{ fontWeight: 800, fontSize: 11, opacity: .75 }}>{l.elite ? tr(`Série ${l.elite} — não conta`, `Série ${l.elite} — doesn't count`) : l.vaga ? tr('✅ vaga', '✅ spot') : ''}</small>
                </div>
              ))}
            </div>
          )}
          {serieD && (
            <div style={card()}><h2 style={h2}>{tr('👀 Série D · de fora', '👀 Série D · from outside')}</h2>
              <p style={{ ...p, fontSize: 12, opacity: .7, marginBottom: 6 }}>{serieD.rotulo}</p>
              {serieD.linhas.map((l, i) => <div key={l.nome} style={{ display: 'flex', gap: 8, padding: '5px 8px', fontWeight: 700, fontSize: 13 }}><b style={{ ...OSW, width: 26 }}>{i + 1}º</b><span style={{ flex: 1 }}>{l.nome}</span><small style={{ fontWeight: 800 }}>{l.pts} pts</small></div>)}
              <button type="button" onClick={onSerieD} style={{ ...OSW, display: 'block', width: '100%', marginTop: 8, background: '#fff', color: INK, border: `3px solid ${INK}`, borderRadius: 12, boxShadow: `3px 3px 0 ${INK}`, padding: 9, fontWeight: 900, fontSize: 13, cursor: 'pointer' }}>{tr('Ver a Série D inteira →', 'See the whole Série D →')}</button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
