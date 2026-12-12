// 🧱 CONVOCAÇÃO DO LEILÃO DE CLUBES (27/09, Etapa 1 — só a conta de teste vê).
// Acabou o pregão: você tem UM pacote por setor ("Goleiros do Palmeiras" etc.).
// Aqui escolhe, na formação que travou antes do leilão, quem joga — no molde da
// convocação da Copa do Mundo. Regras do Diego pra esta tela:
//  · nada de nível: sem dourado, sem coroa, lista em ORDEM ALFABÉTICA;
//  · quem não for convocado vai pros bots (o motor faz isso no CONVOCAR_CLUBES).
// Setor sem pacote (ninguém ganhou nem no monte) o motor completa com sobra DE
// VERDADE — nunca jogador de mentira.
import { rotuloFormacao } from './types'
import { SeloPacote } from './selo-clube' // 🧱 selo estilo B dos clubes reais (28/09) · 🏳️ selo do pacote (31/10)
import { useEffect, useMemo, useRef, useState } from 'react'
import { useEsc, vagasBase, formacaoCabeNosPacotes } from './store'
import { POS_LABELS } from './sportcfg'
import { Shell, Box, nomePacote, CaixaDuplaTrava } from './screens'
import { useT, getLang } from './lang'
import { JogadorNoCampo, VagaNoCampo } from './jogadorcampo' // 🧍 a MESMA peça do campinho da carreira (boneco solto na grama)
import { useLegendPresentation } from './presentation-release'
import { agoraSala } from './relogio' // ⏱️ no online o relógio é o do DONO da sala
import { logTravaSalva } from './analytics'
import { SECTORS, FORMACOES_JOGO, FORMACOES_FUTSAL, FORMATIONS, ehFutsal, duplaPodeAgir, type Card, type FormationKey, type Sector, type WonCard } from './types'
import { QuemEJogador } from './quem-e-jogador'
import { PlacaGol } from './patrocinio-visual' // 🏟️ placas atrás dos gols (17/10)
import { useTelaPC } from './sport'
import './convocacao-pc.css' // 🖥️ 04/11: no PC, 3 colunas (só desenho)

const GOLD = '#FFC400', INK = '#0C0C0C', GREEN = '#1B7A3D'
const OSWALD = { fontFamily: 'Oswald, sans-serif' } as const
const SEC_PT: Record<Sector, [string, string]> = { GOL: ['goleiro', 'goleiros'], LAT: ['lateral', 'laterais'], ZAG: ['zagueiro', 'zagueiros'], MEI: ['meia', 'meias'], ATA: ['atacante', 'atacantes'] }
const SEC_EN: Record<Sector, [string, string]> = { GOL: ['goalkeeper', 'goalkeepers'], LAT: ['full-back', 'full-backs'], ZAG: ['centre-back', 'centre-backs'], MEI: ['midfielder', 'midfielders'], ATA: ['forward', 'forwards'] }
const secNome = (s: Sector, n: number, bb = false) => {
  if (bb) { const l = POS_LABELS.basquete[s][n === 1 ? 'singular' : 'plural']; return (getLang() === 'en' ? l.en : l.pt).toLowerCase() } // 🏀 armador(es), ala…
  return (getLang() === 'en' ? SEC_EN : SEC_PT)[s][n === 1 ? 0 : 1]
}

export function EscConvocacaoClubes() {
  const { state, dispatch } = useEsc()
  const t = useT()
  const pc = useTelaPC() // 🖥️ 04/11 (mockup convocacao-desktop.png): ≥1100px = 3 colunas; celular igual
  const me = state.managers[state.youIdx]
  // 🏀 19/10: as vagas vêm da MESMA régua do motor (`aplicaConvocacao` usa `baseSlots`): formação no futebol,
  // 1 por posição no quinteto do basquete. Antes a tela lia a formação e no basquete pediria 2 laterais.
  const bb = state.sport === 'basquete'
  // ⚽ 04/11 (Diego): na convocação dá pra trocar de formação — acende só a que os pacotes fecham (não vale em dupla nem no basquete)
  const [form, setForm] = useState<FormationKey>(me?.formation ?? '4-3-3')
  // 🪽 05/11: 3-5-2 = as MESMAS vagas do 5-3-2, com os laterais desenhados como alas (pro motor segue '5-3-2')
  const [alas, setAlas] = useState(false)
  const formRef = useRef(form); formRef.current = form
  const vagas = (s: Sector) => vagasBase(form, s)
  const tagDe = (s: Sector) => bb ? POS_LABELS.basquete[s].tag : s
  const nomeSec = (s: Sector, n: number) => secNome(s, n, bb)
  // o pacote de cada setor (a carta-pacote que você arrematou)
  const lotes = useMemo(() => {
    const r: Partial<Record<Sector, WonCard>> = {}
    for (const c of (me?.squad ?? []) as WonCard[]) if (c.pacote) r[c.pos] = c
    return r
  }, [me])
  // 🤝 DUPLA (12/10): cada um convoca as posições DELE — a mesma divisão 3 e 3 do pregão.
  // As do parceiro aparecem com 🔒 e o nome dele (ver tudo, mexer só no seu).
  const dupla = me ? state.duplas?.[me.id] : undefined
  const emDupla = !!dupla?.partnerUid
  const meuSetor = (s: Sector) => !me || duplaPodeAgir(state.duplas, me.id, s, state.youUid)
  const quemNoSetor = (s: Sector) => {
    if (!dupla) return ''
    const u = dupla.soloUid ?? dupla.cats?.[s]
    return ((u === dupla.ownerUid ? dupla.ownerName : dupla.partnerName) ?? '').replace(/\p{Extended_Pictographic}/gu, '').trim()
  }
  const meusSetores = SECTORS.filter(meuSetor)
  const parceiroUid = dupla ? (dupla.ownerUid === state.youUid ? dupla.partnerUid : dupla.ownerUid) : undefined
  const parceiroSumiu = emDupla && !dupla?.soloUid && !!parceiroUid && Array.isArray(state.presenceUids) && state.presenceUids.length > 0 && !state.presenceUids.includes(parceiroUid)
  const poolDe = (s: Sector): Card[] => [...(lotes[s]?.pacote?.cartas ?? [])].sort((a, b) => a.name.localeCompare(b.name))
  // quantos DÁ pra convocar no setor (pacote menor que as vagas? o motor completa o resto)
  const precisa = (s: Sector) => (meuSetor(s) ? Math.min(vagas(s), poolDe(s).length) : 0)
  const [tab, setTab] = useState<Sector>(() => SECTORS.find(s => lotes[s] && meuSetor(s)) ?? SECTORS.find(s => lotes[s]) ?? 'GOL')
  const [sel, setSel] = useState<Record<string, Sector>>({}) // id da carta → setor
  const [aviso, setAviso] = useState<string | null>(null)
  const doSetor = (s: Sector) => poolDe(s).filter(c => sel[c.id])
  const total = Object.keys(sel).length
  const alvo = SECTORS.reduce((n, s) => n + precisa(s), 0)
  const faltando = SECTORS.filter(s => doSetor(s).length < precisa(s)).map(s => `${precisa(s) - doSetor(s).length} ${nomeSec(s, precisa(s) - doSetor(s).length)}`)
  const pronto = faltando.length === 0

  // ⏱️ 90s (pedido do Diego 27/09). Acabou o tempo: manda o que já estiver marcado — a vaga
  // vazia a máquina completa com o PIOR do pacote (castigo que o Diego escolheu).
  const rostosOn = useLegendPresentation()
  const [agora, setAgora] = useState(agoraSala())
  useEffect(() => { const iv = setInterval(() => setAgora(agoraSala()), 250); return () => clearInterval(iv) }, [])
  const prazo = state.convocacaoDeadline ?? null
  const seg = prazo ? Math.max(0, Math.ceil((prazo - agora) / 1000)) : null
  const fechei = !!me && ((state.convocacaoFeitos ?? []).includes(me.id) || (emDupla && (state.convocacaoDuplaFeitos ?? []).includes(`${me.id}:${state.youUid}`)))
  const selRef = useRef(sel); selRef.current = sel
  const mandou = useRef(false)
  // 📮 16/10 (Diego, caso do Arroganthi: "apertei fechar, não fechou e o time mudou"): o pedido de fechar ia
  // pro dono UMA vez, sem reenvio e sem resposta na tela. Se o recado se perdia, o relógio estourava e o jogo
  // dava o PIOR de cada pacote pra ele. Ordem dele: *"ele tem que apertar o botão e tem que funcionar fechar"*.
  // Agora: apertou → "Enviando…" e a lista ATUAL é reenviada a cada 3s até o dono confirmar (igual ao envelope);
  // o dono aceita a lista mais nova enquanto a convocação está aberta (reducer, CONVOCAR_CLUBES).
  const [enviando, setEnviando] = useState(false)
  const enviar = () => {
    if (!me) return
    mandou.current = true; setEnviando(true)
    dispatch({ type: 'CONVOCAR_CLUBES', mgrId: me.id, cartas: Object.keys(selRef.current), by: state.youUid, formacao: formRef.current })
  }
  useEffect(() => {
    if (!me || seg === null || seg > 0 || fechei || mandou.current) return
    enviar()
  }, [seg, fechei]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (!enviando || fechei || !me) return
    let n = 0
    const iv = setInterval(() => {
      n++
      if (n === 1 && state.onlineMode === 'online') logTravaSalva('convocacao', 2, state.roomId, state.isHost) // 🧊 1º reenvio = notícia: o 1º tiro se perdeu
      dispatch({ type: 'CONVOCAR_CLUBES', mgrId: me.id, cartas: Object.keys(selRef.current), by: state.youUid, formacao: formRef.current })
    }, 3_000)
    return () => clearInterval(iv)
  }, [enviando, fechei]) // eslint-disable-line react-hooks/exhaustive-deps
  const humanos = state.managers.filter(m => m.isHuman && m.modoClubes)
  const faltamFechar = humanos.filter(m => !(state.convocacaoFeitos ?? []).includes(m.id))

  if (!me) return null
  if (fechei || !me.modoClubes) {
    return (
      <Shell>
        <Box className="p-5 text-center space-y-2">
          <p style={{ ...OSWALD, fontWeight: 900, fontSize: 20, textTransform: 'uppercase', margin: 0 }}>{t('✅ Convocação fechada', '✅ Call-up closed')}</p>
          <p style={{ fontSize: 12, fontWeight: 800, color: 'rgba(0,0,0,.6)', margin: 0 }}>
            {faltamFechar.length
              ? t(`Esperando ${faltamFechar.length === 1 ? 'mais 1 técnico' : `mais ${faltamFechar.length} técnicos`}: ${faltamFechar.map(m => m.teamName).join(', ')}`, `Waiting for ${faltamFechar.length} more: ${faltamFechar.map(m => m.teamName).join(', ')}`)
              : t('Todo mundo fechou — já vai começar.', 'Everyone is done — starting now.')}
          </p>
          {emDupla && !(state.convocacaoFeitos ?? []).includes(me.id) && (
            <p style={{ fontSize: 12, fontWeight: 800, color: '#5B3DB8', margin: 0 }}>{t(`🤝 A sua parte está feita. Falta ${quemNoSetor(SECTORS.find(s => !meuSetor(s)) ?? 'GOL') || 'seu parceiro'} fechar as posições dele.`, `🤝 Your part is done. Waiting for ${quemNoSetor(SECTORS.find(s => !meuSetor(s)) ?? 'GOL') || 'your partner'} to finish theirs.`)}</p>
          )}
          {seg !== null && faltamFechar.length > 0 && <p style={{ ...OSWALD, fontWeight: 900, fontSize: 26, margin: 0 }}>⏱️ {seg}s</p>}
        </Box>
        {faltamFechar.length > 0 && <QuemEJogador />}{/* 🃏 23/11: joguinho enquanto a turma fecha (some sozinho quando a convocação acaba) */}
      </Shell>
    )
  }
  const toggle = (c: Card, s: Sector) => {
    if (!meuSetor(s)) return // 🤝 setor do parceiro: só ele marca (o host também recusa)
    setSel(prev => {
      const nx = { ...prev }
      if (nx[c.id]) { delete nx[c.id]; setAviso(null); return nx }
      const naPos = poolDe(s).filter(x => prev[x.id])
      if (naPos.length >= vagas(s)) {
        setAviso(getLang() === 'en'
          ? `Your ${bb ? 'five' : form} has room for ${vagas(s)} ${nomeSec(s, vagas(s))}. To call up ${c.name}, first tap ${naPos.map(x => x.name).join(' or ')} to remove.`
          : `Seu ${bb ? 'quinteto' : form} tem vaga pra ${vagas(s)} ${nomeSec(s, vagas(s))}. Pra convocar ${c.name}, toque primeiro em ${naPos.map(x => x.name).join(' ou ')} pra tirar.`)
        return prev
      }
      nx[c.id] = s; setAviso(null); return nx
    })
  }
  const lista = poolDe(tab)
  const lote = lotes[tab]

  return (
    <Shell>
      <div className={pc ? 'cv-pc' : 'space-y-3'}>
        <div className="cv-top space-y-3">
        <div style={{ background: INK, border: `3px solid ${INK}`, borderRadius: 13, padding: '9px 11px', display: 'flex', alignItems: 'center', gap: 9, boxShadow: `4px 4px 0 0 ${INK}` }}>
          <span style={{ fontSize: 26 }}>🧱</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ ...OSWALD, fontWeight: 900, fontSize: 16, margin: 0, color: '#fff', textTransform: 'uppercase' }}>{t('Convocação', 'Call-up')} · {me.teamName}</p>
            <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,.7)', margin: '2px 0 0' }}>{bb ? t('Escolha quem joga dentro dos pacotes que você levou: 1 por posição, o seu quinteto. Quem ficar de fora vai pros outros times.', 'Pick who plays from the packs you won: 1 per position, your starting five. Whoever is left out goes to the other teams.') : t(`Escolha quem joga dentro dos pacotes que você levou. Formação: ${emDupla ? form : (alas ? '3-5-2' : form) + ' (dá pra trocar logo abaixo)'}. Quem ficar de fora vai pros outros times.`, `Pick who plays from the packs you won. Formation: ${emDupla ? form : (alas ? '3-5-2' : form) + ' (you can switch below)'}. Whoever is left out goes to the other teams.`)}</p>
          </div>
          <div style={{ background: GOLD, border: `2px solid ${INK}`, borderRadius: 10, padding: '4px 9px', textAlign: 'center', color: INK }}>
            <b style={{ display: 'block', fontSize: 15, lineHeight: 1, ...OSWALD }}>{total}/{alvo}</b>
            <span style={{ fontSize: 7, fontWeight: 900, letterSpacing: 1 }}>{t('CONVOCADOS', 'CALLED UP')}</span>
          </div>
        </div>

        {/* ⏱️ O RELÓGIO NO TOPO, GRUDADO (Diego 27/09: "de forma mais clara e prática"):
            fica à vista enquanto a pessoa rola a lista, e diz o castigo numa frase só. */}
        {seg !== null && (
          <div style={{ position: 'sticky', top: 6, zIndex: 5, border: `3px solid ${INK}`, borderRadius: 12, background: seg <= 15 ? '#E8503A' : GOLD, color: seg <= 15 ? '#fff' : INK, boxShadow: `3px 3px 0 0 ${INK}`, padding: '7px 10px', display: 'flex', alignItems: 'center', gap: 10 }}>
            <b style={{ ...OSWALD, fontWeight: 900, fontSize: 28, lineHeight: 1, minWidth: 58, textAlign: 'center' }}>{seg}s</b>
            <p style={{ fontSize: 11.5, fontWeight: 800, margin: 0, lineHeight: 1.3 }}>
              {t('Não escolheu a tempo? O sistema escolhe o PIOR do pacote pra você.', "Didn't pick in time? The system picks the WORST of the pack for you.")}
            </p>
          </div>
        )}

        </div>
        <div className="cv-left space-y-3">
        {/* ⚽🟦 07/12: no futsal escolhe o DESENHO aqui (as vagas não mudam, a convocação fica) */}
        {!bb && !emDupla && ehFutsal(form) && (
          <div data-futsal-formacoes>
            <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12, margin: '0 0 4px', textTransform: 'uppercase' }}>{t('🟦 Formação', '🟦 Formation')}</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 5 }}>
              {FORMACOES_FUTSAL.map(f => { const on = form === f; return (
                <button className="ov3-surface" key={f} onClick={() => { setForm(f); setAviso(null) }} style={{ border: `2.5px solid ${INK}`, borderRadius: 9, padding: '6px 4px', ...OSWALD, fontWeight: 900, fontSize: 13, cursor: 'pointer', background: on ? GOLD : '#fff', boxShadow: on ? `2px 2px 0 0 ${INK}` : 'none' }}>{rotuloFormacao(f)}</button>) })}
            </div>
          </div>
        )}
        {!bb && !emDupla && !ehFutsal(form) /* ⚽🟦 futsal: as vagas são sempre 1·2·2 — o desenho troca depois, na partida */ && (
          <div>
            <p style={{ ...OSWALD, fontWeight: 900, fontSize: 12, margin: '0 0 4px', textTransform: 'uppercase' }}>{t('⚽ Formação', '⚽ Formation')}</p>
            <div className="cv-forms" style={{ display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {/* 🛡️ 23/11: o 3-5-2 agora é o de verdade ('3-5-2z') — sai o botão de alas do 5-3-2 */}
              {FORMACOES_JOGO.map((f): [FormationKey, boolean] => [f, false]).map(([f, ala]) => {
                const ok = formacaoCabeNosPacotes((me.squad ?? []) as WonCard[], f)
                const falta = ok ? null : SECTORS.find(sec => (lotes[sec]?.pacote?.cartas.length ?? 0) < FORMATIONS[f][sec])
                const on = form === f && alas === ala, nome = ala ? '3-5-2' : rotuloFormacao(f) /* 🛡️ 23/11: '3-4-3z' é a chave, a tela mostra 3-4-3 */
                return (
                  <button className="ov3-surface" key={nome} disabled={!ok} onClick={() => { if (f === form) { setAlas(ala); return } setForm(f); setAlas(ala); setSel({}); setAviso(null) }}
                    title={falta ? t(`Seu pacote de ${nomeSec(falta, 2)} não tem gente pra ${nome}`, `Your ${nomeSec(falta, 2)} pack is too small for ${nome}`) : (ala ? t('Mesmos jogadores do 5-3-2: os laterais sobem como alas', 'Same players as 5-3-2: the full-backs push up as wing-backs') : undefined)}
                    style={{ flex: '1 0 21%', border: `2.5px solid ${INK}`, borderRadius: 9, padding: '6px 4px', ...OSWALD, fontWeight: 900, fontSize: 13, cursor: ok ? 'pointer' : 'not-allowed', background: !ok ? '#CBBF9E' : on ? GOLD : '#fff', boxShadow: on ? `2px 2px 0 0 ${INK}` : 'none', opacity: ok ? 1 : .6 }}>
                    {ok ? nome : `🔒 ${nome}`}
                  </button>
                )
              })}
            </div>
            <p className="ov3-page-muted" style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '3px 0 0' }}>{t('Acende só a formação que os seus pacotes fecham. Trocar limpa a convocação.', 'Only formations your packs can fill light up. Switching clears the call-up.')}</p>
          </div>
        )}

        <div className="cv-tabs" style={{ display: 'flex', gap: 4 }}>
          {SECTORS.filter(s => !ehFutsal(form) || vagas(s) > 0).map(s => {
            const ok = meuSetor(s) && doSetor(s).length >= precisa(s)
            return (
              <button key={s} onClick={() => { setTab(s); setAviso(null) }} style={{ flex: 1, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '4px 2px', fontWeight: 900, fontSize: 11, ...OSWALD, cursor: 'pointer', background: ok ? GREEN : tab === s ? GOLD : '#fff', color: ok ? '#fff' : INK, boxShadow: tab === s ? `2px 2px 0 0 ${INK}` : 'none' }}>
                {tagDe(s)}{pc && <span className="cv-tab-nome">{lotes[s] ? nomePacote(lotes[s]!) : t('sem pacote', 'no pack')}</span>}<span style={{ display: 'block', fontSize: 8, fontWeight: 800, opacity: 0.85 }}>{meuSetor(s) ? `${doSetor(s).length}/${vagas(s)}${ok ? ' ✓' : ''}` : `🔒 ${quemNoSetor(s).split(' ')[0] || '—'}`}</span>
              </button>
            )
          })}
        </div>

        </div>
        <div className="cv-mid space-y-3">
        {emDupla && !meuSetor(tab) && (
          <CaixaDuplaTrava quem={quemNoSetor(tab)} parceiroSumiu={parceiroSumiu}
            assumir={() => dispatch({ type: 'DUPLA_SOLO', mgrId: me.id, ficouUid: state.youUid ?? '' })}
            titulo={t(`🔒 Quem convoca os ${nomeSec(tab, 2)} é ${quemNoSetor(tab) || 'seu parceiro'}`, `🔒 ${quemNoSetor(tab) || 'Your partner'} calls up the ${nomeSec(tab, 2)}`)}
            texto={t('Você vê o pacote, mas quem marca aqui é ele. As abas sem 🔒 são as suas.', 'You can see the pack, but your partner picks here. The tabs without 🔒 are yours.')} />
        )}
        {emDupla && meuSetor(tab) && meusSetores.length < SECTORS.length && (
          <p style={{ fontSize: 10.5, fontWeight: 800, color: '#5B3DB8', margin: 0 }}>{t(`🤝 Você convoca: ${meusSetores.map(tagDe).join(' · ')}. O resto é com ${quemNoSetor(SECTORS.find(s => !meuSetor(s)) ?? 'GOL') || 'seu parceiro'}.`, `🤝 You call up: ${meusSetores.map(tagDe).join(' · ')}. The rest is up to ${quemNoSetor(SECTORS.find(s => !meuSetor(s)) ?? 'GOL') || 'your partner'}.`)}</p>
        )}
        <Box className="p-0 overflow-hidden" shadow={3}>
          {lote ? (
            <div className="cv-pack ov3-surface" style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderBottom: `3px solid ${INK}`, background: '#FFF4CF' }}>
              <SeloPacote c={lote} size={pc ? 60 : 44} />
              <div style={{ minWidth: 0, flex: 1 }}>
                <p style={{ ...OSWALD, fontWeight: 900, fontSize: 14, margin: 0, textTransform: 'uppercase', lineHeight: 1.1 }}>{nomePacote(lote)}</p>
                <p style={{ fontSize: 10, fontWeight: 800, color: 'rgba(0,0,0,.55)', margin: '2px 0 0' }}>{meuSetor(tab) ? t(`Convoque ${precisa(tab)} de ${lista.length}`, `Call up ${precisa(tab)} of ${lista.length}`) : t(`${lista.length} no pacote · 🔒 ${quemNoSetor(tab)} escolhe`, `${lista.length} in the pack · 🔒 ${quemNoSetor(tab)} picks`)}</p>
              </div>
            </div>
          ) : (
            <p style={{ fontSize: 11.5, fontWeight: 800, padding: 12, margin: 0, lineHeight: 1.4 }}>
              {t(`Você não levou pacote de ${nomeSec(tab, 2)} (nem no leilão, nem no monte). O jogo completa essas ${vagas(tab)} vagas com jogadores de verdade que sobraram — nada de perna-de-pau.`, `You didn't win a ${nomeSec(tab, 1)} pack (neither in the auction nor in the pile). The game fills these ${vagas(tab)} spots with real leftover players — no fillers.`)}
            </p>
          )}
          {aviso && (
            <div className="ov3-surface" style={{ borderBottom: `2px solid ${INK}`, padding: '7px 10px', background: '#FDE9C8', fontWeight: 800, fontSize: 10.5, lineHeight: 1.4 }}>✋ {aviso}</div>
          )}
          <div className="cv-lista">
          {lista.map(c => {
            const on = !!sel[c.id]
            const cheio = !on && doSetor(tab).length >= vagas(tab)
            const travado = !meuSetor(tab)
            return (
              <button className="ov3-surface" key={c.id} onClick={() => toggle(c, tab)} disabled={travado}
                style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', border: 'none', borderBottom: '2px solid rgba(0,0,0,.07)', background: on ? '#E9F5EC' : cheio ? '#EFE7D2' : '#fff', cursor: travado ? 'default' : 'pointer', opacity: cheio || travado ? 0.62 : 1, textAlign: 'left' }}>
                <span style={{ width: 22, height: 22, border: `2.5px solid ${INK}`, borderRadius: 7, background: on ? GREEN : '#fff', color: on ? '#fff' : 'rgba(0,0,0,.45)', display: 'grid', placeItems: 'center', fontSize: 11, fontWeight: 900, flexShrink: 0 }}>{on ? '✓' : cheio || travado ? '🔒' : ''}</span>
                <span style={{ ...OSWALD, fontWeight: 900, fontSize: 13.5, textTransform: 'uppercase', flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: INK }}>{c.name}</span>
                <span style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', whiteSpace: 'nowrap', flexShrink: 0 }}>{pc ? `${c.club} · ${c.year}` : c.year}</span>
              </button>
            )
          })}
          </div>
        </Box>
        </div>
        <div className="cv-right space-y-3">

        {/* 🏀 basquete: a QUADRA com o quinteto numa linha (PG · SG · SF · PF · C), madeira como a quadra da arena */}
        {bb ? (
        <div style={{ border: `3px solid ${INK}`, borderRadius: 14, overflow: 'hidden', boxShadow: `4px 4px 0 0 ${INK}` }}>
          <div style={{ background: INK, color: '#fff', height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ ...OSWALD, fontWeight: 900, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{me.teamName} · {t('quinteto', 'starting five')}</span>
          </div>
          <div style={{ background: 'repeating-linear-gradient(90deg,#C98A4B 0 26px,#BF7F40 26px 52px)', padding: '14px 6px', display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
            {SECTORS.map(s => { const c = doSetor(s)[0]; return c
              ? <JogadorNoCampo key={s} nome={c.name} clube={c.club} ano={c.year} tag={tagDe(s)} alt={52} fonteNome={10} rosto={false} />
              : <VagaNoCampo key={s} tag={tagDe(s)} alt={52} /> })}
          </div>
        </div>
        ) : (
        <div style={{ border: `3px solid ${INK}`, borderRadius: 14, overflow: 'hidden', boxShadow: `4px 4px 0 0 ${INK}` }}>
          <div style={{ background: INK, color: '#fff', height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ ...OSWALD, fontWeight: 900, fontSize: 11, textTransform: 'uppercase', letterSpacing: 0.5 }}>{me.teamName} · {ehFutsal(form) ? `FUTSAL ${rotuloFormacao(form)}` : alas ? '3-5-2' : rotuloFormacao(form)}</span>
          </div>
          <PlacaGol lado="cima" alt={24} />
          {/* ⚽🟦 futsal: a quadra azul, sem a linha do meio (07/12, Diego: "não apareceu o de futsal") */}
          <div style={{ background: ehFutsal(form) ? 'linear-gradient(160deg,#1f78d6 0%,#1769c2 45%,#125aa8 100%)' : `repeating-linear-gradient(180deg, ${GREEN} 0 34px, #166332 34px 68px)`, padding: '10px 8px', display: 'flex', flexDirection: 'column', gap: ehFutsal(form) ? 18 : 10 }}>
            {ehFutsal(form) ? (() => {
              // ⚽🟦 09/12 (Diego: "mudando a formação na convocação e não muda nada"): a quadra segue o desenho da formação (1-3 = 1 atrás e
              // 3 na frente…). Vagas seguem 1 · 2 · 2: os da Defesa primeiro, de trás pra frente.
              const linhas = rotuloFormacao(form).split('-').map(Number)
              const quatro: { s: Sector; c: Card | null }[] = []
              for (const s of ['ZAG', 'ATA'] as Sector[]) { const p = doSetor(s); for (let i = 0; i < vagas(s); i++) quatro.push({ s, c: p[i] ?? null }) }
              let k = 0
              const filas = linhas.map(n => quatro.slice(k, (k += n))).reverse()
              const gol = doSetor('GOL')
              filas.push(Array.from({ length: vagas('GOL') }, (_, i) => ({ s: 'GOL' as Sector, c: gol[i] ?? null })))
              return filas.map((slots, r) => (
                <div key={r} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
                  {slots.map((sl, i) => sl.c
                    ? <JogadorNoCampo key={i} nome={sl.c.name} clube={sl.c.club} ano={sl.c.year} tag={sl.s === 'ZAG' ? 'DEF' : sl.s} alt={pc ? 64 : 52} fonteNome={pc ? 11.5 : 10} rosto={rostosOn} />
                    : <VagaNoCampo key={i} tag={sl.s === 'ZAG' ? 'DEF' : sl.s} alt={pc ? 64 : 52} />)}
                </div>))
            })() : (['ATA', 'MEI', 'DEF', 'GOL'] as const).map(row => {
              // 🪽 3-5-2: laterais nas pontas da linha do meio (alas); atrás só os 3 zagueiros
              const secs: Sector[] = row === 'DEF' ? (alas ? ['ZAG'] : ['LAT', 'ZAG']) : row === 'MEI' && alas ? ['LAT', 'MEI'] : [row]
              let slots: { s: Sector; c: Card | null }[] = []
              for (const s of secs) { const p = doSetor(s); for (let i = 0; i < vagas(s); i++) slots.push({ s, c: p[i] ?? null }) }
              if (((row === 'DEF' && !alas) || (row === 'MEI' && alas)) && vagas('LAT') === 2) { const lat = slots.filter(x => x.s === 'LAT'), resto = slots.filter(x => x.s !== 'LAT'); slots = [lat[0], ...resto, lat[1]] }
              return (
                <div key={row} style={{ display: 'flex', justifyContent: 'center', alignItems: 'flex-end', gap: 4 }}>
                  {/* 🧍 igual ao campinho da carreira (Diego 27/09: "da mesma forma que do carreira, sem
                      fundo"): boneco solto na grama; a lenda que tem rosto no jogo aparece com o rosto */}
                  {slots.map((sl, i) => sl.c
                    ? <JogadorNoCampo key={i} nome={sl.c.name} clube={sl.c.club} ano={sl.c.year} tag={ehFutsal(form) && sl.s === 'ZAG' ? 'DEF' : sl.s} alt={pc ? 64 : 52} fonteNome={pc ? 11.5 : 10} rosto={rostosOn} />
                    : <VagaNoCampo key={i} tag={ehFutsal(form) && sl.s === 'ZAG' ? 'DEF' : sl.s} alt={pc ? 64 : 52} />)}
                </div>
              )
            })}
          </div>
          <PlacaGol lado="baixo" alt={24} />
        </div>
        )}

        {pronto ? (
          <button onClick={enviar} disabled={enviando}
            style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 12, fontWeight: 900, fontSize: 15, ...OSWALD, background: enviando ? '#E9F5EC' : `linear-gradient(150deg,#FFE79A,${GOLD} 55%,#E8A200)`, boxShadow: `4px 4px 0 0 ${INK}`, cursor: enviando ? 'default' : 'pointer', textTransform: 'uppercase', color: INK }}>
            {enviando ? t('⏳ Enviando pro dono da sala…', '⏳ Sending to the room owner…') : t('✅ Fechar convocação', '✅ Close call-up')}
            {enviando && <span style={{ display: 'block', fontSize: 9.5, fontWeight: 800, fontFamily: 'system-ui', textTransform: 'none', marginTop: 2 }}>{t('Sua lista está guardada e vai de novo a cada 3s até ele confirmar. Pode ajustar: vale a última.', 'Your list is kept and re-sent every 3s until they confirm. You can still adjust: the latest one counts.')}</span>}
          </button>
        ) : (
          <div style={{ width: '100%', border: `3px solid ${INK}`, borderRadius: 14, padding: 11, fontWeight: 900, fontSize: 13, ...OSWALD, background: '#CBBF9E', color: 'rgba(0,0,0,.55)', textAlign: 'center', textTransform: 'uppercase' }}>
            {t('🔒 Fechar convocação', '🔒 Close call-up')}
            <span style={{ display: 'block', fontSize: 9.5, fontWeight: 800, fontFamily: 'system-ui', textTransform: 'none', marginTop: 2 }}>{t('faltam', 'missing')} {faltando.join(' · ')} — {pc ? t('escolha nos pacotes ⬅️', 'pick in the packs ⬅️') : t('escolha nas abas ⬆️', 'pick in the tabs ⬆️')}</span>
          </div>
        )}
        {state.onlineMode === 'online' && humanos.length > 1 && (() => {
          // ✅ 05/11 (Diego): quem da sala já fechou — só o nome, nunca quem convocou (sem spoiler)
          const ja = humanos.filter(m => (state.convocacaoFeitos ?? []).includes(m.id))
          return <p className="ov3-page-muted" style={{ fontSize: 11, fontWeight: 800, margin: 0, textAlign: 'center', color: 'rgba(0,0,0,.7)', lineHeight: 1.4 }}>✅ {t('Já fecharam', 'Already done')}: <b>{ja.length} {t('de', 'of')} {humanos.length}</b>{ja.length ? ` · ${ja.map(m => m.teamName).join(', ')}` : ''}</p>
        })()}
        </div>
      </div>
    </Shell>
  )
}
