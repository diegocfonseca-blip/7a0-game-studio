// ─── 👤 MEU PERFIL NA HOME (02/12) ─────────────────────────────────────────────────────────────────────────────
//
// Diego: *"o meu perfil está escondido… na home tá escrito amigos… o personagem e todas suas coisas parece meio
// escondido"*. Mockup aprovado ("Ok pode fazer. P todo mundo"): o cartão "Amigos" da home vira "👤 Meu perfil", com o
// boneco do presidente na cor do PRÓPRIO plano, nome, selo do plano (nenhum selo diz grátis), resumo de títulos e
// rankings, "Ver meu perfil →" (o mesmo perfil completo dos Amigos) e 4 atalhos: Presidente · Mantos e mascote ·
// Álbum · Amigos e clã. A Loja continua do lado, só pra comprar.
//
// · Sem conta: o mesmo cartão, com a silhueta e o botão de entrar/criar conta (o resto pede conta).
// · Quem ainda não montou o presidente: aparece o boneco básico (careca, camiseta branca — o grátis de 10/11) e o
//   atalho do presidente vira "Monte seu presidente", destacado.
// · Os dados vêm da MESMA função do perfil (`esc_perfil_publico2`), uma leitura ao abrir a home.
import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabase'
import { useT } from './lang'
import { APOIO_PERKS, ApoioSheen, vesteCor, CORES_EXTRA, type ApoioTier, type CorExtra } from './apoio'
import { useImagemBusto, usePresidenteDe } from './presidente-avatar'
import type { PresidenteBaseSave } from './presidencia-carreira'
import { ROUPA_GRATIS } from './presidente-avulsas'
import { abrePerfilSolto } from './amigos'
import { LojaButton, LojaPorPedido } from './loja-clube'

type Resumo = {
  uid: string; nome: string; tier: ApoioTier | null; fundador_n: number | null; cor?: string | null
  titulos?: { ligas?: number; copas?: number; supercopas?: number; libertadores?: number; champions?: number; mundial?: number; copa_mundo?: number; salas?: number } | null
  rank?: { pos: number } | null; sempre?: { pos: number; titulos: number } | null
}

const BASICO: PresidenteBaseSave = { version: 5, name: '', outfit: ROUPA_GRATIS, appearance: { version: 16, hair: 'none', beard: 'none' } } // careca, sem barba, camiseta branca

function useMeuResumo(): { uid: string | null; p: Resumo | null; pronto: boolean } {
  const [uid, setUid] = useState<string | null>(null)
  const [pronto, setPronto] = useState(false)
  const [p, setP] = useState<Resumo | null>(null)
  useEffect(() => {
    let vivo = true
    const le = (u: string | null) => {
      if (!vivo) return
      setUid(u); setPronto(true)
      if (!u) { setP(null); return }
      supabase.rpc('esc_perfil_publico2', { p_uid: u }).then(({ data }) => { if (vivo && data) setP(data as Resumo) }, () => {})
    }
    supabase.auth.getUser().then(({ data }) => le(data?.user?.id ?? null), () => le(null))
    const { data: sub } = supabase.auth.onAuthStateChange((ev, s) => { if (ev === 'SIGNED_IN' || ev === 'SIGNED_OUT') le(s?.user?.id ?? null) })
    return () => { vivo = false; sub?.subscription.unsubscribe() }
  }, [])
  return { uid, p, pronto }
}

export function PerfilNaHome({ onAccount, onAlbum, onFriends }: { onAccount: () => void; onAlbum: () => void; onFriends?: () => void }) {
  const t = useT()
  const { uid, p, pronto } = useMeuResumo()
  const visual = usePresidenteDe(uid)
  const perk = vesteCor(APOIO_PERKS[p?.tier && APOIO_PERKS[p.tier] ? p.tier : 'bege'], p?.cor && p.cor in CORES_EXTRA ? p.cor as CorExtra : null)
  const busto = useImagemBusto(uid ? (visual ?? BASICO) : null)
  const abrirPerfil = () => { if (uid) abrePerfilSolto(uid) }

  if (pronto && !uid) return (
    <div className="hv3-perfil">
      <div className="pf-av" style={{ background: APOIO_PERKS.bege.grad }} aria-hidden="true"><span className="pf-vazio">👤</span></div>
      <div className="pf-nm">
        <strong>👤 {t('MEU PERFIL', 'MY PROFILE')}</strong>
        <em>{t('Entre na sua conta pra ter seu presidente, seus títulos, álbum e amigos.', 'Sign in to get your president, titles, album and friends.')}</em>
        <button type="button" className="pf-ver" onClick={onAccount}>{t('ENTRAR OU CRIAR CONTA →', 'SIGN IN OR SIGN UP →')}</button>
      </div>
    </div>
  )

  const t1 = p?.titulos
  const carreira = (t1?.ligas ?? 0) + (t1?.copas ?? 0) + (t1?.supercopas ?? 0) + (t1?.libertadores ?? 0) + (t1?.champions ?? 0) + (t1?.mundial ?? 0) + (t1?.copa_mundo ?? 0)
  const titulos = carreira + (t1?.salas ?? 0)
  const selo = p?.fundador_n != null ? `🖋 ${t('FUNDADOR', 'FOUNDER')} Nº ${p.fundador_n}` : p?.tier === 'ouro' ? `👑 ${t('LENDA', 'LEGEND')}` : p?.tier === 'prata' ? '⭐ CRAQUE' : null
  return (
    <div className="hv3-perfil">
      <LojaPorPedido />
      <button type="button" className="pf-av" onClick={abrirPerfil} aria-label={t('Ver meu perfil', 'View my profile')} style={{ background: perk.grad }}>
        {perk.holo > 0 && <ApoioSheen holo={perk.holo} dur={3} />}
        {busto ? <img src={busto} alt="" draggable={false} /> : <span className="pf-vazio" aria-hidden="true">👤</span>}
      </button>
      <div className="pf-nm">
        <button type="button" className="pf-nome" onClick={abrirPerfil}><strong>👤 {t('MEU PERFIL', 'MY PROFILE')}{p?.nome ? ` · ${p.nome}` : ''}</strong></button>
        {selo && <small style={{ background: perk.grad }}>{selo}</small>}
        {p && <span className="pf-res">
          <b>🏆 {titulos} {titulos === 1 ? t('título', 'title') : t('títulos', 'titles')}</b>
          {p.rank && <b>📊 #{p.rank.pos} {t('carreira', 'career')}</b>}
          {p.sempre && <b>🔨 #{p.sempre.pos} online</b>}
        </span>}
        <button type="button" className="pf-ver" onClick={abrirPerfil}>{t('VER MEU PERFIL →', 'VIEW MY PROFILE →')}</button>
      </div>
      <div className="pf-at">
        <LojaButton ancora="loja-presidente" className={visual ? undefined : 'pf-destaque'}><b aria-hidden="true">🧑‍💼</b>{visual ? t('PRESIDENTE', 'PRESIDENT') : t('MONTE SEU PRESIDENTE', 'CREATE YOUR PRESIDENT')}</LojaButton>
        <LojaButton ancora="loja-mantos"><b aria-hidden="true">🎽</b>{t('MANTOS E MASCOTE', 'KITS AND MASCOT')}</LojaButton>
        <button type="button" onClick={onAlbum}><b aria-hidden="true">📖</b>{t('ÁLBUM', 'ALBUM')}</button>
        {onFriends && <button type="button" onClick={onFriends}><b aria-hidden="true">👥</b>{t('AMIGOS E CLÃ', 'FRIENDS AND CLAN')}</button>}
      </div>
    </div>
  )
}
