// ─── 📣 AVISO PRA UMA CONTA (21/10, moderação) ────────────────────────────────────────────────────────────────────
// Diego, sobre a "Sala do Nazistaisaque卍": *"preciso que envie um banner pra essa pessoa que não é permitido criar sala com
// cunho de preconceito… quando ele ver e apertar X não aparece mais pra ele"*. O Diego (ou a sessão, a pedido dele) grava a
// linha em `esc_avisos_conta`; a conta lê os SEUS avisos ainda não vistos UMA vez por login, e o X marca como visto no banco
// (`esc_aviso_visto`) — então não volta nem em outro aparelho. Leitura pequena, nada de canal.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { supabase } from '../lib/supabase'
import { tr, getLang } from './lang'
import { releConta } from './conta-vez' // 📉 30/10: só relê quando a conta muda (ou foi pagar)
import { MENSAIS } from './planos-regras'
import { assinarMensal } from './vendria-checkout'

type Aviso = { id: number; titulo: string; texto: string }
// 🌐 03/11: aviso automático vem nos dois idiomas, separados por " ||| " (PT ||| EN) — mostra o do botão BR/EN
const lado = (t: string) => { const [pt, en] = t.split(' ||| '); return getLang() === 'en' && en ? en : pt }
// ⏳ 08/12 (Diego: "não tem como ser até quando ele ver e aí sim começa a contar?"): o prazo do aviso conta de quando a pessoa VÊ.
// `{PRAZO}` no texto vira o dia de amanhã (Brasília). Quem fecha no ✕ grava `visto_em`, e a entrega do manto (vigia de pagamentos)
// conta a partir dali: pagou até o fim do dia seguinte ao que viu = ganha.
const amanha = () => { const d = new Date(Date.now() - 3 * 3600e3 + 864e5); return `${String(d.getUTCDate()).padStart(2, '0')}/${String(d.getUTCMonth() + 1).padStart(2, '0')}` }
const comPrazo = (t: string) => t.split('{PRAZO}').join(amanha())
const reais = (v: number) => 'R$ ' + v.toFixed(2).replace('.', ',')
// 🎽 08/12 (mockup scripts/mockups/aviso-renovar-manto-*.png, Diego: "Sim"): o aviso de assinar com manto de presente já mostra os
// dois planos mensais, com o que cada um dá e o botão que abre o pagamento. Os benefícios são os MESMOS da Loja (loja-clube.tsx).
function PlanosMensais() {
  const planos = [
    { id: 'craque_salas' as const, nome: tr('⭐ Craque Salas', '⭐ Star Rooms'), fundo: '#fff', bt: '#7C3AED', rec: false,
      itens: [tr('Salas à vontade + Campo 2D', 'Unlimited rooms + 2D Pitch'), tr('Até 3 Ligas da Turma e 3 Ligas Draft', 'Up to 3 Crew Leagues and 3 Draft Leagues'), tr('Seu presidente, seu clã e nome prata', 'Your president, clan and silver name')] },
    { id: 'craque_completo' as const, nome: tr('👑 Lenda', '👑 Legend'), fundo: '#E6F2E9', bt: '#1B7A3D', rec: true,
      itens: [tr('Tudo do Craque Salas', 'Everything in Star Rooms'), tr('Nome dourado + nível e olheiro até Lenda', 'Gold name + levels and scout up to Legend'), tr('Modo Manual da carreira + 4 carreiras salvas', 'Career Manual Mode + 4 saved careers'), tr('Crie até 4 ligas de cada formato', 'Create up to 4 leagues of each format')] },
  ]
  const osw: React.CSSProperties = { fontFamily: 'Oswald, sans-serif', fontWeight: 800, textTransform: 'uppercase' }
  return <>
    <div style={{ display: 'grid', gap: 10, padding: '4px 14px 12px' }}>
      {planos.map(p => <div key={p.id} style={{ background: p.fundo, border: '3px solid #0C0C0C', borderRadius: 12, boxShadow: '3px 3px 0 #000', padding: '10px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <b style={{ ...osw, fontSize: 19 }}>{p.nome}{p.rec && <i style={{ ...osw, fontStyle: 'normal', fontSize: 10, background: '#FFC400', border: '2px solid #000', borderRadius: 6, padding: '1px 6px', marginLeft: 6, verticalAlign: 'middle' }}>{tr('Recomendado', 'Recommended')}</i>}</b>
          <span style={{ ...osw, fontSize: 20 }}>{reais(MENSAIS[p.id].preco)}<small style={{ fontSize: 11 }}>{tr('/mês', '/month')}</small></span>
        </div>
        <ul style={{ margin: '6px 0 8px', paddingLeft: 18, fontSize: 12.5, lineHeight: 1.45, fontWeight: 600 }}>{p.itens.map(x => <li key={x}>{x}</li>)}</ul>
        <button type="button" onClick={() => void assinarMensal(p.id, tr)} style={{ ...osw, width: '100%', border: '2px solid #0C0C0C', borderRadius: 9, boxShadow: '2px 3px 0 #000', padding: 10, fontSize: 14, color: '#fff', background: p.bt, cursor: 'pointer' }}>
          {tr(`Assinar por ${reais(MENSAIS[p.id].preco)}/mês →`, `Subscribe for ${reais(MENSAIS[p.id].preco)}/month →`)}</button>
      </div>)}
    </div>
    <p style={{ margin: '0 14px 14px', fontSize: 11, color: '#55594c', fontWeight: 600 }}>{tr('O manto chega sozinho depois que o pagamento entrar. Escolha as cores em Loja do Clube → Seu clube.', 'The kit arrives on its own once the payment goes through. Pick the colours in Club Shop → Your club.')}</p>
  </>
}

export function AvisoConta() {
  const [avisos, setAvisos] = useState<Aviso[]>([])
  useEffect(() => {
    let vivo = true
    const le = async () => {
      try {
        const { data: u } = await supabase.auth.getUser()
        if (!u.user) { if (vivo) setAvisos([]); return }
        const { data } = await supabase.from('esc_avisos_conta').select('id, titulo, texto').is('visto_em', null).order('id').limit(5)
        if (vivo) setAvisos(Array.isArray(data) ? data as Aviso[] : [])
        // 🔤 03/11: se o banco trocou o nome (reserva de quem tem plano), relê a conta pra tela já mostrar o nome novo
        if (Array.isArray(data) && data.some((x: Aviso) => x.titulo.startsWith('🔤'))) void supabase.auth.refreshSession().then(() => {}, () => {})
      } catch { /* sem rede: tenta no próximo login */ }
    }
    void le()
    const { data: sub } = supabase.auth.onAuthStateChange((ev, s) => { if ((ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') && releConta('aviso-conta', s?.user?.id)) void le() })
    return () => { vivo = false; sub.subscription.unsubscribe() }
  }, [])
  const a = avisos[0]
  if (!a) return null
  const planos = a.titulo.startsWith('🎽 Assine hoje')
  const fecha = () => {
    setAvisos(l => l.slice(1))
    void supabase.rpc('esc_aviso_visto', { p_id: a.id }).then(() => {}, () => {})
  }
  return createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 99990, background: 'rgba(0,0,0,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 16 }}>
      <div role="alertdialog" style={{ width: '100%', maxWidth: 440, maxHeight: 'calc(100vh - 32px)', overflowY: 'auto', background: '#F4ECD6', color: '#0C0C0C', border: '4px solid #0C0C0C', borderRadius: 16, boxShadow: '4px 4px 0 #000' }}>
        <div style={{ background: '#C2452F', color: '#fff', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 12px', borderBottom: '3px solid #0C0C0C' }}>
          <b style={{ flex: 1, fontFamily: 'Oswald, sans-serif', fontWeight: 800, fontSize: 18, textTransform: 'uppercase', lineHeight: 1.1 }}>{comPrazo(lado(a.titulo))}</b>
          <button onClick={fecha} aria-label={tr('fechar', 'close')} style={{ background: '#fff', color: '#0C0C0C', border: '2px solid #0C0C0C', borderRadius: 10, width: 34, height: 34, fontWeight: 900, fontSize: 16, cursor: 'pointer', flex: 'none' }}>✕</button>
        </div>
        <p style={{ margin: 0, padding: planos ? '14px 14px 8px' : '14px 14px 16px', fontSize: 14.5, fontWeight: 600, lineHeight: 1.45 }}>{comPrazo(lado(a.texto))}</p>
        {planos && <PlanosMensais />}
      </div>
    </div>,
    document.body,
  )
}
