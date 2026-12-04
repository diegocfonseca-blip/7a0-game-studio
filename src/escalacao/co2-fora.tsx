// 📰 03/12 (Diego aprovou o mockup "Enquanto você esteve fora"): quem volta pra carreira online depois de a turma jogar rodadas sem
// ele vê UMA vez, na Central, o jornal O MARTELO com o que rolou: os jogos do seu time, a tabela antes → depois, o artilheiro e os
// clássicos da turma. Some no "Entendi, bora" e não volta (regra dos avisos). Nada aqui muda placar: é só o resumo do que já foi jogado.
import { tr } from './lang'

const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D', RED = '#C2452F'
const OSW: React.CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 900, textTransform: 'uppercase' }

export type ForaJogo = { r: number; adv: string; gf: number; ga: number; classico: boolean }
export type ForaResumo = { clube: string; de: number; ate: number; jogos: ForaJogo[]; posAntes: number | null; posDepois: number | null; artilheiro?: { nome: string; gols: number }; lider?: string; divNome: string }

const resDe = (j: ForaJogo): 'V' | 'E' | 'D' => j.gf > j.ga ? 'V' : j.gf < j.ga ? 'D' : 'E'

export function manchete(f: ForaResumo): string {
  const v = f.jogos.filter(j => resDe(j) === 'V').length, d = f.jogos.filter(j => resDe(j) === 'D').length
  const subiu = f.posAntes != null && f.posDepois != null && f.posDepois < f.posAntes
  const caiu = f.posAntes != null && f.posDepois != null && f.posDepois > f.posAntes
  if (v > d && subiu) return tr(`${f.clube} jogou sem o técnico e subiu pro ${f.posDepois}º lugar`, `${f.clube} played without the boss and climbed to ${f.posDepois}th`)
  if (d > v && caiu) return tr(`Sem o técnico, ${f.clube} escorregou pro ${f.posDepois}º lugar`, `Without the boss, ${f.clube} slipped to ${f.posDepois}th`)
  if (f.posDepois != null) return tr(`${f.clube} jogou sem o técnico e está em ${f.posDepois}º`, `${f.clube} played without the boss and sits ${f.posDepois}th`)
  return tr(`${f.clube} jogou ${f.jogos.length} rodadas sem o técnico`, `${f.clube} played ${f.jogos.length} rounds without the boss`)
}

export function Co2ForaJornal({ f, onOk }: { f: ForaResumo; onOk: () => void }) {
  const classicos = f.jogos.filter(j => j.classico)
  const lin: React.CSSProperties = { display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: `2.5px solid ${INK}`, borderRadius: 11, padding: '7px 9px', marginTop: 6, fontWeight: 800, fontSize: 13, color: INK }
  return (
    <section data-co2-fora style={{ background: '#fffdf5', border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 ${INK}`, overflow: 'hidden', color: INK, marginBottom: 12 }}>
      <div style={{ background: INK, color: '#fff', padding: '8px 12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
        <b style={{ ...OSW, fontSize: 21, letterSpacing: '.04em' }}>O MARTELO</b>
        <small style={{ ...OSW, fontSize: 10.5, color: GOLD, textAlign: 'right' }}>{tr(`Edição de quem voltou · ${f.jogos.length} rodadas`, `Welcome-back edition · ${f.jogos.length} rounds`)}</small>
      </div>
      <div style={{ padding: 12 }}>
        <p style={{ ...OSW, fontSize: 22, lineHeight: 1.05, margin: 0 }}>{manchete(f)}</p>
        <p style={{ fontWeight: 700, fontSize: 12, margin: '6px 0 0', color: '#555' }}>{tr(`Rodadas ${f.de + 1} a ${f.ate} · o time jogou com a última escalação`, `Rounds ${f.de + 1} to ${f.ate} · the team played with the last lineup`)}</p>
        <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.min(5, f.jogos.length) || 1}, 1fr)`, gap: 4, margin: '10px 0 4px' }}>
          {f.jogos.slice(-10).map(j => { const r = resDe(j); return (
            <div key={j.r} title={`${tr('Rodada', 'Round')} ${j.r} · ${j.adv}`} style={{ border: `2px solid ${INK}`, borderRadius: 8, textAlign: 'center', ...OSW, fontSize: 13, padding: '3px 0', background: r === 'V' ? GREEN : r === 'D' ? RED : '#ddd', color: r === 'E' ? INK : '#fff' }}>{r === 'V' ? tr('V', 'W') : r === 'D' ? tr('D', 'L') : tr('E', 'D')} {j.gf}×{j.ga}</div>
          ) })}
        </div>
        {f.posDepois != null && <div style={lin}><span style={{ flex: 1 }}>📊 {tr('Tabela', 'Table')} · {f.divNome}: {f.posAntes != null ? `${f.posAntes}º → ` : ''}<b>{f.posDepois}º</b></span>
          {f.posAntes != null && f.posAntes !== f.posDepois && <span style={{ ...OSW, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 8, padding: '0 7px', background: f.posDepois < f.posAntes ? '#CFE8D6' : '#F7D3CC' }}>{f.posDepois < f.posAntes ? `▲ ${f.posAntes - f.posDepois}` : `▼ ${f.posDepois - f.posAntes}`}</span>}</div>}
        {f.artilheiro && <div style={lin}>⚽ {tr('Artilheiro do time', 'Top scorer')}: {f.artilheiro.nome} ({f.artilheiro.gols})</div>}
        {classicos.map(j => { const r = resDe(j); return <div key={`c${j.r}`} style={lin}>⚔️ {r === 'V' ? tr(`Ganhou o clássico do ${j.adv}`, `Won the derby vs ${j.adv}`) : r === 'D' ? tr(`Perdeu o clássico pro ${j.adv}`, `Lost the derby to ${j.adv}`) : tr(`Empatou o clássico com o ${j.adv}`, `Drew the derby with ${j.adv}`)} ({j.gf}×{j.ga})</div> })}
        {f.lider && <div style={lin}>🔨 {tr(`Líder da ${f.divNome}: ${f.lider}`, `${f.divNome} leader: ${f.lider}`)}</div>}
        <button type="button" onClick={onOk} style={{ width: '100%', marginTop: 10, border: `3px solid ${INK}`, borderRadius: 12, padding: 10, ...OSW, fontSize: 15, background: GOLD, color: INK, boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>{tr('Entendi, bora', 'Got it, let\'s go')}</button>
      </div>
    </section>
  )
}
