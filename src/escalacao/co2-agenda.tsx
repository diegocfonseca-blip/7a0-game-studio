// 🗓️ 03/12 (Diego aprovou o mockup "Dia marcado"): o DONO marca o dia e a hora da próxima sessão da carreira online; cada um aperta
// "Eu vou" (ou manda o convite no zap). Aparece na sala de espera da carreira, em "Suas carreiras" e na home. Ninguém é obrigado:
// quem não vem joga com a última escalação (regra de sempre). Leitura só ao abrir a tela — nada de canal nem consulta periódica.
// Banco: `docs/sql/co2-dia-marcado-20261203.sql` (funções esc_carr_marca_sessao / esc_carr_vou / esc_carr_agenda_le / esc_carr_minhas_sessoes).
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { getLang, tr } from './lang'
import { co2Envia, useCo2 } from './co2'

const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D'
const OSW: React.CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 900, textTransform: 'uppercase' }

export type Co2Sessao = { sala: string; nome: string; codigo: string; quando: string; vou: boolean }

export async function co2AgendaLe(sala: string): Promise<{ quando: string | null; vao: string[] } | null> {
  try { const { data, error } = await supabase.rpc('esc_carr_agenda_le', { p_sala: sala }); return error || !data ? null : data as { quando: string | null; vao: string[] } } catch { return null }
}
export async function co2MinhasSessoes(): Promise<Co2Sessao[]> {
  try { const { data, error } = await supabase.rpc('esc_carr_minhas_sessoes'); return error || !Array.isArray(data) ? [] : data as Co2Sessao[] } catch { return [] }
}
async function marca(sala: string, quando: string | null): Promise<string> {
  try { const { data, error } = await supabase.rpc('esc_carr_marca_sessao', { p_sala: sala, p_quando: quando }); return error ? 'erro' : String(data) } catch { return 'erro' }
}
async function vou(sala: string, vai: boolean): Promise<string> {
  try { const { data, error } = await supabase.rpc('esc_carr_vou', { p_sala: sala, p_vai: vai }); return error ? 'erro' : String(data) } catch { return 'erro' }
}

/** "sexta, 05/12 · 21h" (PT) / "Fri 05/12 · 9pm"-ish (EN) — no fuso do aparelho */
export function quandoTxt(iso: string, curto = false): string {
  const d = new Date(iso)
  const en = getLang() === 'en'
  const dia = d.toLocaleDateString(en ? 'en-GB' : 'pt-BR', { weekday: curto ? 'short' : 'long' }).replace('.', '').replace('-feira', '')
  const dm = `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}`
  const h = d.getMinutes() ? `${d.getHours()}h${String(d.getMinutes()).padStart(2, '0')}` : `${d.getHours()}h`
  return `${dia}, ${dm} · ${h}`
}
const paraInput = (iso: string | null) => {
  const d = iso ? new Date(iso) : (() => { const x = new Date(Date.now() + 86400000); x.setHours(21, 0, 0, 0); return x })()
  const p = (n: number) => String(n).padStart(2, '0')
  return { dia: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, hora: `${p(d.getHours())}:${p(d.getMinutes())}` }
}

export function Co2DiaMarcado({ salaId, nome, codigo, souDono, meuUid, dono, clubes }: { salaId: string; nome: string; codigo: string; souDono: boolean; meuUid: string | null; dono: string; clubes: { user_id: string; nome: string }[] }) {
  const [ag, setAg] = useState<{ quando: string | null; vao: string[] } | null>(null)
  const [rev, setRev] = useState(0)
  const [ed, setEd] = useState(() => paraInput(null))
  const [editando, setEditando] = useState(false)
  const [msg, setMsg] = useState('')
  const [indo, setIndo] = useState(false)
  const agendaRev = useCo2().agendaRev ?? 0 // 🗓️ 05/12: quem está dentro da carreira vê na hora o dia marcado e quem confirmou
  useEffect(() => { let vivo = true; void co2AgendaLe(salaId).then(a => { if (vivo) { setAg(a); if (a?.quando) setEd(paraInput(a.quando)) } }); return () => { vivo = false } }, [salaId, rev, agendaRev])
  if (!ag) return null
  const quando = ag.quando
  const euVou = !!meuUid && ag.vao.includes(meuUid)
  const salva = async (limpa = false) => {
    if (indo) return
    const d = limpa ? null : new Date(`${ed.dia}T${ed.hora}`)
    if (d && (isNaN(d.getTime()) || d.getTime() < Date.now() - 60_000)) { setMsg(tr('Escolha um dia e uma hora que ainda não passaram.', 'Pick a day and time that haven\'t passed yet.')); return }
    setIndo(true); setMsg('')
    const r = await marca(salaId, d ? d.toISOString() : null)
    setIndo(false)
    if (r === 'ok') { setEditando(false); setRev(v => v + 1); co2Envia('agenda') }
    else setMsg(r === 'invalido' ? tr('Dá pra marcar até 60 dias pra frente.', 'You can schedule up to 60 days ahead.') : tr('Não deu agora. Tenta de novo.', 'Didn\'t work. Try again.'))
  }
  const confirma = async (vai: boolean) => { if (indo) return; setIndo(true); const r = await vou(salaId, vai); setIndo(false); if (r === 'ok') { setRev(v => v + 1); co2Envia('agenda') } else setMsg(tr('Não deu agora. Tenta de novo.', 'Didn\'t work. Try again.')) }
  const zap = () => {
    if (!quando) return
    const txt = tr(`🗓️ Carreira "${nome}" no Leilão Legends: ${quandoTxt(quando)}. Bora? Código ${codigo}. https://leilaolegends.com`, `🗓️ Career "${nome}" on Leilão Legends: ${quandoTxt(quando)}. You in? Code ${codigo}. https://leilaolegends.com`)
    const nav = navigator as Navigator & { share?: (d: { text: string }) => Promise<void> }
    if (nav.share) void nav.share({ text: txt }).catch(() => {}); else { try { window.open(`https://wa.me/?text=${encodeURIComponent(txt)}`, '_blank', 'noopener') } catch { /* sem janela */ } }
  }
  const chip = (bg: string, txt: string) => <span style={{ ...OSW, fontSize: 11, border: `2px solid ${INK}`, borderRadius: 8, padding: '0 7px', background: bg, color: INK, flex: 'none' }}>{txt}</span>
  const campo: React.CSSProperties = { width: '100%', border: `2.5px solid ${INK}`, borderRadius: 10, padding: '7px 8px', fontWeight: 800, fontSize: 14, background: '#fff', color: INK }
  const btn = (bg: string, cor = INK): React.CSSProperties => ({ width: '100%', border: `3px solid ${INK}`, borderRadius: 12, padding: 10, ...OSW, fontSize: 15, background: bg, color: cor, boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer', marginTop: 8 })
  return (
    <div data-co2-dia-marcado style={{ border: `3px solid ${INK}`, borderRadius: 16, background: quando ? '#F4ECD6' : '#fff', boxShadow: `4px 4px 0 ${INK}`, padding: 12, color: INK }}>
      {quando && !editando ? <>
        <p style={{ ...OSW, fontSize: 18, margin: 0 }}>🗓️ {quandoTxt(quando)}</p>
        <p style={{ fontWeight: 800, fontSize: 12.5, margin: '2px 0 0' }}>{tr('Próxima sessão da carreira · marcada pelo dono', 'Next career session · set by the owner')}</p>
        <div style={{ display: 'grid', gap: 6, marginTop: 8 }}>
          {clubes.map(c => (
            <div key={c.user_id} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', border: `2.5px solid ${INK}`, borderRadius: 11, padding: '6px 9px', fontWeight: 800, fontSize: 13 }}>
              <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{c.nome}</span>
              {c.user_id === dono ? chip(GOLD, tr('Dono', 'Owner')) : ag.vao.includes(c.user_id) ? chip('#CFE8D6', tr('✅ vou', '✅ in')) : chip('#fff', tr('ainda não', 'not yet'))}
            </div>
          ))}
        </div>
        {!souDono && <button type="button" disabled={indo} onClick={() => void confirma(!euVou)} style={btn(euVou ? '#fff' : GREEN, euVou ? INK : '#fff')}>{euVou ? tr('Não vou mais', 'Can\'t make it') : tr('✅ Eu vou', '✅ I\'m in')}</button>}
        <button type="button" onClick={zap} style={btn('#fff')}>📤 {tr('Mandar no zap', 'Share on WhatsApp')}</button>
        {souDono && <p style={{ textAlign: 'center', margin: '8px 0 0' }}>
          <button type="button" onClick={() => setEditando(true)} style={{ background: 'none', border: 'none', fontWeight: 800, fontSize: 12.5, textDecoration: 'underline', cursor: 'pointer', color: INK }}>{tr('✏️ Remarcar', '✏️ Reschedule')}</button>
          {' · '}
          <button type="button" disabled={indo} onClick={() => void salva(true)} style={{ background: 'none', border: 'none', fontWeight: 800, fontSize: 12.5, textDecoration: 'underline', cursor: 'pointer', color: '#C2452F' }}>{tr('Desmarcar', 'Cancel')}</button>
        </p>}
      </> : souDono ? <>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <p style={{ ...OSW, fontSize: 13, margin: 0 }}>👑 {tr('Próxima sessão', 'Next session')}</p>
          {chip(GOLD, tr('Só o dono marca', 'Owner sets it'))}
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6, marginTop: 8 }}>
          <input type="date" aria-label={tr('Dia', 'Day')} value={ed.dia} onChange={e => setEd(v => ({ ...v, dia: e.target.value }))} style={campo} />
          <input type="time" aria-label={tr('Hora', 'Time')} value={ed.hora} onChange={e => setEd(v => ({ ...v, hora: e.target.value }))} style={campo} />
        </div>
        <button type="button" disabled={indo} onClick={() => void salva()} style={btn(GOLD)}>📌 {tr('Marcar pra turma', 'Set it for the crew')}</button>
        {editando && <p style={{ textAlign: 'center', margin: '6px 0 0' }}><button type="button" onClick={() => setEditando(false)} style={{ background: 'none', border: 'none', fontWeight: 800, fontSize: 12, textDecoration: 'underline', cursor: 'pointer', color: INK }}>{tr('Voltar', 'Back')}</button></p>}
        <p style={{ fontWeight: 700, fontSize: 11, margin: '6px 0 0', color: 'rgba(0,0,0,.6)' }}>{tr('Aparece pra turma aqui, em "Suas carreiras" e na home. Ninguém é obrigado: quem não vem joga com a última escalação.', 'Shows to the crew here, in "Your careers" and on the home screen. Nobody has to come: whoever doesn\'t plays with their last lineup.')}</p>
      </> : <p style={{ fontWeight: 800, fontSize: 12.5, margin: 0 }}>🗓️ {tr('O dono ainda não marcou a próxima sessão.', 'The owner hasn\'t set the next session yet.')}</p>}
      {msg && <p style={{ fontWeight: 800, fontSize: 12, margin: '6px 0 0', color: '#B23B2E' }}>{msg}</p>}
    </div>
  )
}

/** 🏠 na home: as minhas carreiras com sessão marcada (uma linha cada, no máximo 2) */
export function Co2SessaoNaHome({ onEntrar }: { onEntrar: () => void }) {
  const [ss, setSs] = useState<Co2Sessao[]>([])
  useEffect(() => { let vivo = true; void supabase.auth.getSession().then(({ data }) => { if (data.session && vivo) void co2MinhasSessoes().then(s => { if (vivo) setSs(s) }) }); return () => { vivo = false } }, [])
  if (!ss.length) return null
  return (
    <div data-co2-sessao-home style={{ display: 'grid', gap: 6 }}>
      {ss.slice(0, 2).map(s => (
        <div key={s.sala} style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#fff', color: INK, border: `3px solid ${INK}`, borderRadius: 12, padding: '7px 10px', boxShadow: `3px 3px 0 ${INK}` }}>
          <span style={{ flex: 1, minWidth: 0, fontWeight: 800, fontSize: 12.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>🗓️ <b>🌐 {s.nome}</b> · {quandoTxt(s.quando, true)}{s.vou ? ` · ${tr('✅ você vai', '✅ you\'re in')}` : ''}</span>
          <button type="button" onClick={onEntrar} style={{ ...OSW, fontSize: 12, border: `2px solid ${INK}`, borderRadius: 8, padding: '3px 10px', background: GOLD, color: INK, cursor: 'pointer', flex: 'none' }}>{tr('Entrar', 'Open')}</button>
        </div>
      ))}
    </div>
  )
}
