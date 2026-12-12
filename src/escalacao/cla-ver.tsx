// 👆 JANELA DO CLÃ (21/10, Diego: "no ranking dos clãs, aperto no Futpoint e abre um modal pra ver quem são os usuários… e
// entrar (sem cadeado) ou pedir pra entrar (com cadeado)… se já tiver 22, aparece escrito"). Abre do ranking dos clãs da
// lista de salas. Quem decide tudo é o banco (`esc_cla_ver` lê, `esc_cla_entrar` entra/pede, com as MESMAS travas da aba
// ⚔️ Clã: trocar de clã pergunta antes, presidente com gente não sai, "sempre são dois"). Tocar num membro abre o perfil dele.
import { useEffect, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { tr } from './lang'
import { limiteDo, ENTROU_CLA, EmblemaCla, esqueceClas, msgErro, msgTrava } from './cla'
import { abrePerfilSolto, contaValida } from './amigos'
import { PresidenteDaConta, PresidenteEmPeDaConta } from './presidente-avatar'
import './cla-ver.css'
import { Escudo } from './escudos'
import { SeloFake } from './apoio'
import { TrofeuPerfil } from './trofeus-perfil'
import type { CompId } from './competicoes-visual'

const INK = '#0C0C0C', GOLD = '#FFC400', GREEN = '#1B7A3D', RED = '#E8503A', CLA_OURO = '#E9C46A'
const OSW: CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 800, textTransform: 'uppercase' }
const bt = (bg: string, cor: string): CSSProperties => ({ ...OSW, fontSize: 14, background: bg, color: cor, border: `2px solid ${INK}`, borderRadius: 10, padding: '10px 12px', boxShadow: `2px 2px 0 ${INK}`, cursor: 'pointer', width: '100%' })

type Ver = { id: number; nome: string; emblema: string; aberto: boolean; lider: string; lider_nome: string; membros: number; titulos: number; limite?: number; plano?: number; pos: number | null
  descricao?: string | null; campeao: boolean; sou: boolean; pedi: boolean; lista: { uid: string; nome: string; titulos: number }[]; fakes?: string[] }
type Resp = { ok?: boolean; erro?: string; pedido?: boolean; atual?: string; preso?: boolean; ate?: string; cla?: string }

export function ClaVer({ id, onClose }: { id: number; onClose: () => void }) {
  const [c, setC] = useState<Ver | null | 'erro'>(null)
  const fakes = new Set(c && c !== 'erro' ? c.fakes ?? [] : []) // 🎭 02/11: quem o banco marcou como nome fake
  const [logado, setLogado] = useState(false)
  const [msg, setMsg] = useState('')
  const [troca, setTroca] = useState<string | null>(null) // já está em outro clã: pergunta antes de trocar
  const [ocupado, setOcupado] = useState(false)
  const carrega = () => { supabase.rpc('esc_cla_ver', { p_cla: id }).then(({ data, error }) => setC(error || !data ? 'erro' : data as Ver), () => setC('erro')) }
  useEffect(() => { carrega(); supabase.auth.getUser().then(({ data }) => setLogado(!!data?.user), () => {}) }, [id])
  const entra = async (trocar: boolean) => {
    setOcupado(true); setMsg(''); setTroca(null)
    try {
      const { data, error } = await supabase.rpc('esc_cla_entrar', { p_cla: id, p_trocar: trocar })
      const r = (data ?? {}) as Resp
      if (!error && r.erro === 'confirmar') {
        if (r.preso) setMsg(`⚠️ ${tr(`Você é o presidente do ${r.atual}: antes, passe a presidência ou feche o clã em 👥 Amigos → ⚔️ Clã.`, `You are the president of ${r.atual}: first hand over or close it in 👥 Friends → ⚔️ Clan.`)}`)
        else setTroca(r.atual ?? '')
      } else if (!error && r.erro === 'trava') setMsg(`⚠️ ${msgTrava(r.ate, r.cla)}`)
      else if (!error && r.erro === 'cheio') setMsg(`⚠️ ${tr('Você já está em 2 clãs, que é o máximo. Saia de um em 👥 Amigos → ⚔️ Clã.', 'You are already in 2 clans, the max. Leave one in 👥 Friends → ⚔️ Clan.')}`)
      else if (error || !r.ok) setMsg(`⚠️ ${msgErro(r.erro)}`)
      else { setMsg(r.pedido ? tr('📨 Pedido enviado — o presidente do clã decide.', '📨 Request sent — the clan president decides.') : tr(ENTROU_CLA[0], ENTROU_CLA[1])); esqueceClas() }
    } catch { setMsg(`⚠️ ${msgErro(null)}`) } finally { setOcupado(false); carrega() }
  }
  const cheio = c && c !== 'erro' && c.membros >= limiteDo(c)
  return createPortal(
    // 📄 04/12 (mockup scripts/mockups/perfil-tela-cheia/cla-v2.png, Diego: "Ok pode fazer"): o clã abre em PÁGINA INTEIRA, não mais
    // na janelinha. Celular: uma coluna. Computador: 3 colunas (cabeçalho + pódio · troféus · membros).
    <div role="dialog" aria-modal="true" className="cla-pagina">
      <div className="cla-pagina-topo"><button onClick={onClose} className="cla-pagina-voltar">← {tr('Voltar', 'Back')}</button><span>⚔️ {c && c !== 'erro' ? c.nome : tr('Clã', 'Clan')}</span></div>
      <div className="cla-pagina-corpo">
        {c === null && <p style={{ textAlign: 'center', fontWeight: 800, margin: '24px 0' }}>{tr('carregando…', 'loading…')}</p>}
        {c === 'erro' && <p style={{ textAlign: 'center', fontWeight: 800, margin: '24px 0' }}>{tr('Esse clã não está mais no ar.', 'This clan is no longer around.')}</p>}
        {c && c !== 'erro' && <div className="cla-pagina-grade"><div className="cla-col">
          <div style={{ background: 'linear-gradient(150deg,#262626,#0c0c0c)', color: '#fff', border: `3px solid ${INK}`, borderRadius: 14, padding: 10, display: 'flex', gap: 12, alignItems: 'center' }}>
            <EmblemaCla emblema={c.emblema} size={58} />
            <div style={{ minWidth: 0 }}>
              <b style={{ ...OSW, fontSize: 20, color: CLA_OURO, display: 'block', lineHeight: 1.05 }}>{c.nome}{c.campeao ? ' 🏆' : ''}</b>
              <span style={{ fontSize: 11.5, fontWeight: 700 }}>👑 {c.lider_nome} · {c.membros}/{limiteDo(c)} · {c.aberto ? tr('🔓 aberto', '🔓 open') : tr('🔒 fechado', '🔒 closed')}</span>
            </div>
          </div>
          {c.descricao && <p style={{ fontSize: 12.5, fontWeight: 700, fontStyle: 'italic', margin: '8px 2px 0', lineHeight: 1.35, overflowWrap: 'anywhere' }}>“{c.descricao}”</p>}
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {[[c.pos ? `${c.pos}º` : '—', tr('na semana', 'this week')], [`${c.titulos} 🏆`, tr('títulos da semana', 'titles this week')]].map(([a, b]) => (
              <div key={b} style={{ flex: 1, background: '#fff', border: `2px solid ${INK}`, borderRadius: 10, textAlign: 'center', padding: 5 }}><b style={{ ...OSW, fontSize: 17 }}>{a}</b><br /><span style={{ fontSize: 10.5, fontWeight: 700 }}>{b}</span></div>
            ))}
          </div>
          <PodioCla lista={c.lista} />
          </div><div className="cla-col">
          <SalaTrofeusCla id={c.id} />
          <div style={{ marginTop: 10 }}>
            {c.sou ? <p style={{ ...OSW, textAlign: 'center', fontSize: 14, color: GREEN, margin: 0 }}>✅ {tr('Você está neste clã', 'You are in this clan')}</p>
              : !logado ? <p style={{ textAlign: 'center', fontSize: 12.5, fontWeight: 800, margin: 0 }}>{tr('Entre na sua conta pra participar de um clã.', 'Log in to join a clan.')}</p>
              : cheio ? <p style={{ ...OSW, textAlign: 'center', fontSize: 14, background: '#eee', border: `2px solid ${INK}`, borderRadius: 10, padding: 10, margin: 0, color: '#555' }}>🔒 {c.aberto ? tr(`Clã cheio: ${c.membros}/${limiteDo(c)} · cada membro com plano abre +1 vaga`, `Clan full: ${c.membros}/${limiteDo(c)} · each member with a plan opens +1 slot`) : tr(`Clã fechado com ${c.membros}/${limiteDo(c)}`, `Clan closed with ${c.membros}/${limiteDo(c)}`)}</p>
              : c.pedi ? <p style={{ ...OSW, textAlign: 'center', fontSize: 14, color: '#7a6b4a', margin: 0 }}>⏳ {tr('Pedido enviado — o presidente decide', 'Request sent — the president decides')}</p>
              : troca !== null ? <div style={{ background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: 10 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, margin: '0 0 8px' }}>{tr(`Você já participa do ${troca}. Se seguir, você sai dele e ${c.aberto ? `entra no ${c.nome}` : `o pedido vai pro presidente do ${c.nome}`}.`, `You are already in ${troca}. If you go on, you leave it and ${c.aberto ? `join ${c.nome}` : `the request goes to the ${c.nome} president`}.`)}</p>
                  <p style={{ fontSize: 11.5, fontWeight: 700, margin: '0 0 8px', color: '#5a4a2a' }}>⚔️⚔️ {tr('Quer ficar nos dois? Libere a 2ª vaga por R$ 4,90 na 🛒 Loja do Clube.', 'Want to stay in both? Unlock the 2nd slot for R$ 4.90 in the 🛒 Club Shop.')}</p>
                  <button disabled={ocupado} style={bt(GREEN, '#fff')} onClick={() => void entra(true)}>✅ {tr(`Sim, ir pro ${c.nome}`, `Yes, go to ${c.nome}`)}</button>
                  <button style={{ ...bt('#fff', INK), marginTop: 6 }} onClick={() => setTroca(null)}>{tr(`Não, ficar no ${troca}`, `No, stay in ${troca}`)}</button>
                </div>
              : c.aberto ? <button disabled={ocupado} style={bt(GREEN, '#fff')} onClick={() => void entra(false)}>⚔️ {tr('Entrar no clã', 'Join the clan')}</button>
              : <button disabled={ocupado} style={bt(GOLD, INK)} onClick={() => void entra(false)}>🔒 {tr('Pedir pra entrar', 'Ask to join')}</button>}
            {msg && <p style={{ fontSize: 12.5, fontWeight: 800, margin: '8px 0 0', color: msg.startsWith('⚠️') ? RED : GREEN }}>{msg}</p>}
          </div>
          </div><div className="cla-col">
          <div style={{ background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '6px 10px', marginTop: 8 }}>
            <p style={{ ...OSW, fontSize: 12, margin: '2px 0 4px' }}>👥 {tr('Membros', 'Members')} <span style={{ fontWeight: 600, textTransform: 'none', fontSize: 10.5, color: '#777' }}>· {tr('toque pra ver o perfil', 'tap to see the profile')}</span></p>
            {/* 🎭 02/11 (Diego: "somente o q tem email q deve ter os escudos"): conta grátis com nome de batismo/plano alheio = escudo genérico + 🎭 FAKE */}
            {c.lista.map((m, i) => (
              <button key={m.uid} onClick={() => { if (contaValida(m.uid)) abrePerfilSolto(m.uid) }} style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', padding: '7px 0', border: 'none', borderTop: i ? '1px dashed #d8ccaa' : 'none', background: 'transparent', color: INK, cursor: 'pointer', textAlign: 'left' }}>
                <span style={{ ...OSW, width: 24, textAlign: 'center', fontSize: 13 }}>{i < 3 && m.titulos > 0 ? ['🥇', '🥈', '🥉'][i] : `${i + 1}º`}</span>
                {/* 🧑‍💼 02/11 (mockup scripts/mockups/cla-membros-presidente.png, Diego: "Sim"): clã é lista de GENTE → o presidente;
                    quem não tem boneco leva o ESCUDO do clube no MESMO círculo (régua de 14/10: escudo = clube · presidente = pessoa) */}
                <PresidenteDaConta uid={m.uid} size={34} reserva={<span style={{ width: 34, height: 34, flex: 'none', borderRadius: '50%', border: `2px solid ${INK}`, background: '#fff', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}><Escudo nome={m.nome} size={24} automatic={fakes.has(m.uid)} /></span>} />
                <b style={{ flex: 1, minWidth: 0, fontSize: 13.5, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.nome}{fakes.has(m.uid) && <SeloFake />}{m.uid === c.lider ? ' 👑' : ''}</b>
                <span style={{ ...OSW, fontSize: 13 }}>{m.titulos} 🏆</span>
                <span style={{ fontSize: 13, color: '#999' }}>›</span>
              </button>
            ))}
          </div>
        </div></div>}
      </div>
    </div>,
    document.body,
  )
}

// 🏅 PÓDIO DA SEMANA NO CLÃ (04/12): os 3 membros com mais títulos na semana, em pé no pódio (2º · 1º · 3º). Tocar abre o perfil.
// Só aparece com pelo menos 1 título na semana; quem não montou boneco aparece com o básico.
function PodioCla({ lista }: { lista: Ver['lista'] }) {
  const top = lista.filter(m => m.titulos > 0).slice(0, 3)
  if (!top.length) return null
  const lugares = [top[1], top[0], top[2]]
  const cfg = [{ alt: 96, base: 44, cor: '#D7D7E3', med: '🥈' }, { alt: 118, base: 62, cor: GOLD, med: '🥇' }, { alt: 88, base: 32, cor: '#E8B07A', med: '🥉' }]
  return (
    <div style={{ background: '#fff', border: `3px solid ${INK}`, borderRadius: 12, padding: '6px 10px 0', marginTop: 8 }}>
      <p style={{ ...OSW, fontSize: 12, margin: '2px 0 6px' }}>🏅 {tr('Pódio da semana no clã', 'Clan podium this week')}</p>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: 4 }}>
        {lugares.map((m, k) => m ? (
          <button key={m.uid} onClick={() => { if (contaValida(m.uid)) abrePerfilSolto(m.uid) }} style={{ flex: '1 1 0', maxWidth: 120, minWidth: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'transparent', border: 'none', padding: 0, cursor: 'pointer', color: INK }}>
            <PresidenteEmPeDaConta uid={m.uid} altura={cfg[k].alt} />
            <span style={{ ...OSW, fontSize: 11, maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.nome}</span>
            <span style={{ ...OSW, width: '100%', height: cfg[k].base, background: cfg[k].cor, border: `3px solid ${INK}`, borderBottom: 'none', borderRadius: '8px 8px 0 0', fontSize: 13, display: 'flex', justifyContent: 'center', paddingTop: 3 }}>{cfg[k].med} {m.titulos}</span>
          </button>
        ) : <span key={k} style={{ flex: '1 1 0', maxWidth: 120 }} />)}
      </div>
    </div>
  )
}

// 🏛️ SALA DE TROFÉUS DO CLÃ (26/11, mockup scripts/mockups/cla-sala-trofeus.png, Diego: "Sim"): soma as taças do online dos
// membros ATUAIS (mesma régua do perfil: `esc_cla_tacas` = `esc_tacas_online` de cada um) + as semanas do clã no pódio dos clãs.
// Cara própria (fundo escuro e dourado) pra não parecer o perfil de uma pessoa. Só leitura; sem resposta do banco, não aparece.
type Tacas = { liga: number; copa: number; libertadores: number; champions: number; relampago: number; mundial: number; regional: number; membros: number; ouro: number; prata: number; bronze: number }
function SalaTrofeusCla({ id }: { id: number }) {
  const [t, setT] = useState<Tacas | null>(null)
  useEffect(() => { setT(null); supabase.rpc('esc_cla_tacas', { p_cla: id }).then(({ data, error }) => setT(error || !data ? null : data as Tacas), () => setT(null)) }, [id])
  if (!t) return null
  const itens: [CompId, number, string][] = [
    ['liga', t.liga, tr('Liga', 'League')], ['copa8', t.copa, tr('Copa dos 8', 'Cup of 8')], ['liberta', t.libertadores, 'Libertadores'],
    ['champions', t.champions, 'Champions'], ['relampago', t.relampago, tr('Relâmpago', 'Lightning')], ['mundo', t.mundial, tr('Copa do Mundo', 'World Cup')],
    ['riosp', t.regional, tr('Regionais', 'Regionals')],
  ]
  const total = itens.reduce((a, [, n]) => a + n, 0)
  const OURO = '#E9C46A'
  return (
    <div style={{ marginTop: 10, background: 'radial-gradient(120% 80% at 50% 0%,#3b2f12 0%,#14110a 55%,#0c0c0c 100%)', border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 ${INK}`, padding: '10px 10px 12px', color: '#fff' }}>
      <p style={{ ...OSW, fontSize: 16, color: OURO, margin: 0, letterSpacing: .4 }}>🏛️ {tr('Sala de Troféus do Clã', 'Clan Trophy Room')}</p>
      <p style={{ fontSize: 11, color: '#cfc4a4', fontWeight: 700, margin: '2px 0 8px' }}>{tr(`Tudo que os ${t.membros} membros já ganharam no online`, `Everything the ${t.membros} members have won online`)}</p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 7 }}>
        {itens.map(([comp, n, nome]) => (
          <div key={comp} style={{ background: 'linear-gradient(180deg,#2a2416,#17140c)', border: `2px solid ${OURO}`, borderRadius: 12, textAlign: 'center', padding: '6px 2px', minWidth: 0 }}>
            <div style={{ height: 46, display: 'flex', alignItems: 'center', justifyContent: 'center', filter: n > 0 ? 'drop-shadow(0 2px 4px rgba(255,196,0,.4))' : 'grayscale(1)', opacity: n > 0 ? 1 : .4 }}><TrofeuPerfil comp={comp} nome={nome} /></div>
            <b style={{ ...OSW, fontSize: 20, color: '#FFC400', display: 'block', lineHeight: 1.1 }}>{n.toLocaleString('pt-BR')}</b>
            <span style={{ fontSize: 10.5, color: '#eadfbd', fontWeight: 700 }}>{nome}</span>
          </div>
        ))}
        <div style={{ ...OSW, gridColumn: 'span 2', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', background: '#FFC400', color: INK, border: `2px solid ${INK}`, borderRadius: 12, padding: 6, fontSize: 15, lineHeight: 1.1 }}>
          🏆 {total.toLocaleString('pt-BR')} {tr('títulos no total', 'titles in total')}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 10, marginTop: 10, ...OSW, fontSize: 14 }}>
        {([['🥇', t.ouro], ['🥈', t.prata], ['🥉', t.bronze]] as const).map(([m, n]) => <span key={m} style={{ background: '#1d1a12', border: '2px solid #5a4a1f', borderRadius: 999, padding: '3px 10px' }}>{m} {n}</span>)}
      </div>
      <p style={{ textAlign: 'center', fontSize: 10.5, color: '#bfb491', fontWeight: 700, margin: '4px 0 0' }}>{tr('semanas do clã no pódio do ranking de clãs', 'weeks the clan finished on the clan podium')}</p>
    </div>
  )
}
