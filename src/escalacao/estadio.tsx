import {careerStructureImpact,STRUCTURE_VISUALS} from './career-structure-impact'
import {ObrasDoClube,InformacoesDoEstadio} from './clube-organizacao'
import { useState, type ReactNode } from 'react'
import { Saf2Regras, saf2LoanSub } from './saf2-telas' // 🏢➡️⚽ SAF que vira 2º clube (13/10, só com a chave)
import { CareerStadiumView } from './career-stadium-view'
import { CareerSponsorVisual } from './career-sponsor-visual'
// ─── 🏟️ ESTÁDIO — aba da carreira (o estádio que CRESCE na tela) ─────────
// Cada compra APARECE no desenho: torcida enchendo os setores, refletores
// acendendo (anoitece!), telão ligando, loja, estacionamento, cobertura.
// Melhorias destravam em árvore. Renda cai sozinha no fim de cada temporada.
import { sectorNome, extraNome, extraReq, extraPerk, sponsorBetMeta, STADIUM_SECTORS, STADIUM_EXTRAS, STADIUM_STEP, STADIUM_BASE, sectorPct, hasExtra, extraUnlocked, extraNovaOnly, stadiumIncome, stadiumBuiltIncome, stadiumSeats, stadiumLevel, SPONSOR_BET_PAY, sponsorBrandsOfTier, sponsorBrandOf, MASTER_PRAZOS, masterPorTemporada, masterAtivo, masterAnoAtual, masterValor } from './estadiodata'
import type { StadiumSave, SponsorBetTier, SponsorBrand, MasterContrato } from './estadiodata'
import { MASTER_METAS, masterMetaOferta, masterOfertaRenovacao, masterMarcaFora, type MasterContratoHist, type MasterMetaId } from './master-historia' // 🎯📞💔 17/10
import { VADICO_LOGO } from './vadico'
// 🔴 versões com FUNDO TRANSPARENTE dos dois logos que vêm em fundo branco. São usadas
// SÓ na estampa da camisa (Loja): logo com caixa branca na camisa fica adesivo colado.
// As telas antigas seguem com o arquivo original, intocadas.
import VADICO_ALFA from './img/patro-vadico-alfa.webp'
import ERO_ALFA from './img/patro-ero-alfa.webp'
import { ERO_LOGO } from './ero'
import DSOUZA_LOGO from './img/patro-dsouza.webp' // 🐶 dSouza Empreendimentos, 7ª marca do Master (28/10)
import GECG_LOGO from './img/patro-gecg.webp' // ⚽ Grêmio Esportivo Campo Grande, marca do Master no lugar da ERO (23/10)
import { MAXJOIAS_LOGO } from './maxjoias'
import { UOMO_LOGO } from './uomo'
import TIDEX_LOGO from './img/patro-tidex.webp' // 🤖 Tidex, 6ª marca do Master (19/10)
import OITTO_LOGO from './img/patro-oittolabs.webp' // 🧪 OittoLabs, 7ª marca do Master (21/10)
import { REIDASTINTAS_LOGO } from './reidastintas'
import { myApoioPerk, loggedEmail, APOIO_PERKS } from './apoio'
import type { ApoioPerk } from './apoio'
import { useMeuSocio, batizarEstadio } from './manto'
import { stripEmoji } from './apoio'
import { UnlockBanner } from './unlockbanner'
import { lojaLiberada, getSport } from './sport' // 🛍️ Loja do Clube (liberada geral em 15/09) · getSport: nome do andar no basquete
import { fornPorTemporada, fornLiberado, fornOfertas, fornBonusLoja, fornecedorDe, fornAtivo, fornAnoAtual, fornValor, torcidaDoEstadio, TORCIDA_PISO_DIV, type Fornecedor, type FornContrato } from './loja'
import { tr, getLang, ordinal } from './lang' // 🌐 BR/EN (12/09)
import { PassoPill, type PassoVirada } from './passo-virada' // 🪜 PASSO X DE N (15/09)
import {PAVIMENTACAO_ESTADIO,podeInvestirNoProjeto,extraLiberadoNoProjeto,requisitoExtraNoProjeto,setorPagoNoProjeto} from './presidencia-estadio-projeto'
import {estacionamentoDoSave,ESTACIONAMENTO_CUSTO_TOTAL,type EtapaEstacionamento} from './presidencia-estacionamento'
import {PRESIDENCY_PARKING_STAGES_RELEASED} from './presidencia-lotes'

const INK = '#0C0C0C'
const GOLD = '#F5B301'
const GREEN = '#1B7A3D'
const EMPTY = '#EBE2CA'
const OSW = { fontFamily: 'Oswald, sans-serif' } as const
const box = (bg = '#fff'): React.CSSProperties => ({ background: bg, border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 0 ${INK}` })

// geometria das arquibancadas em perspectiva (viewBox 360×312)
const STANDS: Record<string, { pts: number[][]; axis: 'x' | 'y'; from: number; to: number; lx: number; ly: number; rot: number }> = {
  geral:     { pts: [[128, 16], [212, 16], [246, 68], [94, 68]],    axis: 'y', from: 68,  to: 16,  lx: 170, ly: 47,  rot: 0 },
  cadeiras:  { pts: [[94, 244], [246, 244], [212, 296], [128, 296]], axis: 'y', from: 244, to: 296, lx: 170, ly: 275, rot: 0 },
  camarote:  { pts: [[243, 74], [296, 104], [296, 206], [243, 238]], axis: 'x', from: 243, to: 296, lx: 269, ly: 158, rot: 90 },
  visitante: { pts: [[97, 74], [97, 238], [64, 206], [64, 104]],     axis: 'x', from: 97,  to: 64,  lx: 80,  ly: 158, rot: -90 },
}
const P = (a: number[][]) => a.map(p => p.join(',')).join(' ')

// ─── 🤝 PATROCÍNIO POR APOSTA (05/08) ──────────────────────────────────────
// Toda temporada o técnico aposta num nível de meta ANTES de jogar. Bateu a
// meta escolhida → ganha o valor dela. Ficou aquém → NADA. Superou (mirou
// baixo) → só o valor apostado mesmo assim. 3 marcas por nível (identidade).
// ─── 🤝 A HORA DO PATROCÍNIO — ARRUMAÇÃO DE TELA (21/08) ────────────────────
// Reclamação do Diego: *"acho que tá sem graça o visual. E também MUITA
// informação perante as coisas em volta"* + *"não quero mais aparecendo a
// tabela de valores aí — coloque na aba de patrocínio que já existe"*.
//
// Antes: 5 quadros grandes (resultado + fidelidade + faixa preta + 3 níveis com
// 9 marcas) + 2 parágrafos cinzas + a tabela de 5 linhas. Tudo com o MESMO peso,
// então nada gritava "é AQUI que você decide" — parecia uma parede branca.
//
// Agora: UM contrato, DOIS toques.
//   passo 1 → a META (3 fichas, valor grande, uma linha de explicação);
//   passo 2 → só as 3 MARCAS daquele nível (não as 9);
//   a fidelidade virou SELO 🎖️ dentro do botão da marca (o banner sumiu);
//   o resultado da temporada passada virou FAIXA FINA;
//   a régua de valores mudou de casa: aba 🏟️ Clube › 🤝 Patrocínio.
// ⚠️ Só ARRUMAÇÃO: valores, marcas, regra de fidelidade e motor não mudaram.
const META_COR: Record<SponsorBetTier, { bg: string; fg: string; curto: string; linha: string }> = {
  1: { bg: '#CFE3FF', fg: '#123B7A', curto: 'Não cair', linha: 'ficar fora do Z4' },
  2: { bg: '#FFE79A', fg: '#7A5A00', curto: 'Acesso', linha: 'ficar no top 4' },
  3: { bg: GOLD, fg: INK, curto: 'Campeão', linha: 'liga ou copa' },
}
const META_EN: Record<SponsorBetTier, { curto: string; linha: string }> = {
  1: { curto: 'Stay up', linha: 'finish outside the bottom 4' },
  2: { curto: 'Promotion', linha: 'finish in the top 4' },
  3: { curto: 'Champion', linha: 'league or cup' },
}
/** o logo pra ESTAMPAR NA CAMISA: sempre com fundo transparente. */
export const sponsorLogoEstampa = (s: SponsorBrand): string | undefined =>
  s.logo === 'vadico' ? VADICO_ALFA : s.logo === 'ero' ? ERO_ALFA : sponsorLogoSrc(s)
export const sponsorLogoSrc = (s: SponsorBrand) => s.logo === 'dsouza' ? DSOUZA_LOGO : s.logo === 'gecg' ? GECG_LOGO : s.logo === 'ero' ? ERO_LOGO : s.logo === 'vadico' ? VADICO_LOGO : s.logo === 'maxjoias' ? MAXJOIAS_LOGO : s.logo === 'reidastintas' ? REIDASTINTAS_LOGO : s.logo === 'uomo' ? UOMO_LOGO : s.logo === 'tidex' ? TIDEX_LOGO : s.logo === 'oittolabs' ? OITTO_LOGO : undefined
// a marca fiel mora num nível só — o selinho no PASSO 1 avisa em qual, senão
// quem escolhesse outra meta nunca descobriria que perdeu a garantia.
const tierDaMarca = (brandId?: string): SponsorBetTier | undefined => sponsorBrandOf(brandId)?.tier

// ① ficha de META — o valor é o herói, a explicação é UMA linha
function MetaFicha({ tier, div, sel, temFiel, onPick }: { tier: SponsorBetTier; div: string; sel: boolean; temFiel: boolean; onPick: () => void }) {
  const c = getLang() === 'en' ? { ...META_COR[tier], ...META_EN[tier] } : META_COR[tier]
  const meta = sponsorBetMeta(tier)
  const val = (SPONSOR_BET_PAY[div] ?? [0, 0, 0])[tier - 1]
  return (
    <button onClick={onPick} title={meta.desc}
      style={{ flex: 1, minWidth: 0, position: 'relative', border: `3px solid ${INK}`, borderRadius: 14, background: sel ? c.bg : '#fff', boxShadow: sel ? `3px 3px 0 0 ${INK}` : '2px 2px 0 0 rgba(12,12,12,.25)', padding: '10px 5px 9px', textAlign: 'center', cursor: 'pointer', opacity: sel ? 1 : 0.74, transition: 'opacity .12s, background .12s' }}>
      {sel && <span style={{ position: 'absolute', top: -9, left: '50%', transform: 'translateX(-50%)', background: INK, color: GOLD, ...OSW, fontWeight: 900, fontSize: 8, letterSpacing: '.06em', borderRadius: 6, padding: '2px 7px', whiteSpace: 'nowrap' }}>{tr('SUA META', 'YOUR TARGET')}</span>}
      {temFiel && <span title={tr('a marca que quer continuar com você está aqui', 'the brand that wants to stay with you is here')} style={{ position: 'absolute', top: -8, right: -4, background: GREEN, color: '#fff', border: `2px solid ${INK}`, borderRadius: 7, fontSize: 9, padding: '0 4px', fontWeight: 900 }}>🎖️</span>}
      <span style={{ fontSize: 23, lineHeight: 1, display: 'block' }}>{meta.emoji}</span>
      <span style={{ ...OSW, fontWeight: 900, fontSize: 11.5, display: 'block', marginTop: 3, lineHeight: 1.05, color: sel ? c.fg : INK }}>{c.curto}</span>
      <span style={{ fontSize: 8.5, fontWeight: 800, display: 'block', marginTop: 2, lineHeight: 1.2, color: sel ? c.fg : 'rgba(0,0,0,.5)', opacity: sel ? 0.8 : 1 }}>{c.linha}</span>
      <span style={{ ...OSW, fontWeight: 900, fontSize: 17, display: 'block', marginTop: 5, color: sel ? c.fg : INK }}>+{val} <span style={{ fontSize: 12 }}>🪙</span></span>
    </button>
  )
}

// ② botão de MARCA — o selo de fidelidade mora DENTRO dele
function MarcaBtn({ b, on, fiel, minVal, onPick }: { b: SponsorBrand; on: boolean; fiel: boolean; minVal: number; onPick: () => void }) {
  const logo = sponsorLogoSrc(b)
  return (
    <button onClick={onPick}
      style={{ flex: 1, minWidth: 0, position: 'relative', background: on ? INK : '#fff', border: `3px solid ${INK}`, borderRadius: 12, boxShadow: on ? `3px 3px 0 0 ${INK}` : '2px 2px 0 0 rgba(12,12,12,.22)', padding: '10px 5px 8px', textAlign: 'center', cursor: 'pointer', outline: on ? `3px solid ${GOLD}` : 'none', outlineOffset: -6 }}>
      {fiel && <span style={{ position: 'absolute', top: -8, right: -4, background: GREEN, color: '#fff', ...OSW, fontWeight: 900, fontSize: 8, border: `2px solid ${INK}`, borderRadius: 7, padding: '1px 5px', whiteSpace: 'nowrap' }}>{tr('🎖️ FIEL', '🎖️ LOYAL')}</span>}
      <div style={{ height: 40, width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* 🖼️ logo em CHAPA BRANCA sempre (não inverte cor): o PNG de algumas
            marcas (Vadico/ERO) não tem fundo transparente. */}
        {logo ? (
          <div style={{ background: '#fff', borderRadius: 7, padding: '3px 5px', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <img alt={b.name} src={logo} style={{ maxHeight: '100%', maxWidth: '100%', objectFit: 'contain' }} />
          </div>
        ) : <span style={{ fontSize: 26 }}>{b.emoji}</span>}
      </div>
      <span style={{ ...OSW, fontWeight: 900, fontSize: 9.5, display: 'block', marginTop: 4, lineHeight: 1.1, color: on ? '#fff' : INK }}>{b.name}</span>
      {fiel
        ? <span style={{ fontSize: 8, fontWeight: 900, display: 'block', marginTop: 2, color: on ? '#BFF2D3' : GREEN }}>{tr('garante', 'guarantees')} {minVal} 🪙</span>
        : <span style={{ display: 'block', height: 12 }} />}
    </button>
  )
}

// 🎯 O CONTRATO — trava o "Começar a temporada" até fechar meta + marca.
// `fielBrandId` = marca com quem o técnico acertou a meta na temporada passada
// (a mesma regra que `sponsorBetRewards` usa pra garantir o mínimo).
export function SponsorBetBanner({ div, chosen, onPick, fielBrandId, cinematic=false, passo }: { div: string; chosen?: { tier: SponsorBetTier; brandId: string }; onPick: (tier: SponsorBetTier, brandId: string) => void; fielBrandId?: string; cinematic?: boolean; passo?: PassoVirada }) {
  const [tier, setTier] = useState<SponsorBetTier | null>(chosen?.tier ?? null)
  const minVal = (SPONSOR_BET_PAY[div] ?? [0, 0, 0])[0]
  const fielTier = tierDaMarca(fielBrandId)
  const brand = chosen ? sponsorBrandOf(chosen.brandId) : undefined
  // fechado = o que está no passo 2 na tela é exatamente o que está valendo
  const fechado = !!chosen && chosen.tier === tier
  if (cinematic) return <CareerSponsorVisual div={div} chosen={chosen} onPick={onPick} fielBrandId={fielBrandId} passo={passo}/>
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ ...box('#fff'), overflow: 'hidden' }}>
        <div style={{ background: `linear-gradient(150deg,#2B2B2B,${INK})`, padding: '10px 13px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ ...OSW, fontWeight: 900, fontSize: 14, color: GOLD }}>{tr('🤝 PATROCINADOR PONTUAL', '🤝 ONE-SEASON SPONSOR')}</span>
          <span style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(255,255,255,.55)', whiteSpace: 'nowrap' }}>{div === 'V' ? 'VÁRZEA' : `SÉRIE ${div}`}</span>
        </div>

        <div style={{ padding: '13px 11px 11px' }}>
          {/* PASSO 1 — a meta */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 9 }}>
            <span style={{ ...OSW, fontWeight: 900, fontSize: 10, background: INK, color: '#fff', borderRadius: 999, padding: '2px 8px' }}>{tr('PASSO 1', 'STEP 1')}</span>
            <span style={{ ...OSW, fontWeight: 900, fontSize: 12.5 }}>{tr('Onde você quer chegar?', 'How far do you want to go?')}</span>
            {tier && <span style={{ marginLeft: 'auto', ...OSW, fontWeight: 900, fontSize: 12, color: GREEN }}>✓</span>}
          </div>
          <div style={{ display: 'flex', gap: 7, marginBottom: tier ? 12 : 10 }}>
            {([1, 2, 3] as SponsorBetTier[]).map(t => (
              <MetaFicha key={t} tier={t} div={div} sel={tier === t} temFiel={fielTier === t && tier !== t} onPick={() => setTier(t)} />
            ))}
          </div>

          {!tier ? (
            <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', textAlign: 'center', margin: 0, lineHeight: 1.35 }}>
              {getLang() === 'en' ? <>The higher you aim, the more the sponsor pays — but it only pays if you <b>hit</b> the target.</> : <>Quanto mais alto você mira, mais o patrocínio paga — mas só paga se você <b>bater</b> a meta.</>}
            </p>
          ) : (
            <>
              <div style={{ borderTop: '2px dashed rgba(12,12,12,.18)', margin: '0 -11px 10px' }} />
              {/* PASSO 2 — a marca (só as 3 do nível escolhido) */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 9 }}>
                <span style={{ ...OSW, fontWeight: 900, fontSize: 10, background: INK, color: '#fff', borderRadius: 999, padding: '2px 8px' }}>{tr('PASSO 2', 'STEP 2')}</span>
                <span style={{ ...OSW, fontWeight: 900, fontSize: 12.5 }}>{tr('Quem estampa a camisa?', 'Who goes on the shirt?')}</span>
                {fechado && <span style={{ marginLeft: 'auto', ...OSW, fontWeight: 900, fontSize: 12, color: GREEN }}>✓</span>}
              </div>
              <div style={{ display: 'flex', gap: 7 }}>
                {sponsorBrandsOfTier(tier).map(b => (
                  <MarcaBtn key={b.id} b={b} on={chosen?.brandId === b.id} fiel={fielBrandId === b.id} minVal={minVal} onPick={() => onPick(tier, b.id)} />
                ))}
              </div>
              {/* 🎖️ a proposta da fidelidade, em UMA linha, no lugar em que ela importa */}
              {fielTier === tier && !fechado && (
                <p style={{ fontSize: 9.5, fontWeight: 800, color: GREEN, textAlign: 'center', margin: '9px 0 0', lineHeight: 1.35 }}>
                  {getLang() === 'en' ? <>🎖️ <b>{sponsorBrandOf(fielBrandId)?.name}</b> wants to stay with you: pick them and, even if you miss the target, you take <b>{minVal} 🪙</b>.</> : <>🎖️ A <b>{sponsorBrandOf(fielBrandId)?.name}</b> quer continuar com você: escolhendo ela, mesmo sem bater a meta você leva <b>{minVal} 🪙</b>.</>}
                </p>
              )}
              {/* trava explicada: mudou a meta e ainda não escolheu marca → o que vale é o velho */}
              {!!chosen && !fechado && (
                <p style={{ fontSize: 9.5, fontWeight: 800, color: '#B23A2A', textAlign: 'center', margin: '9px 0 0', lineHeight: 1.35 }}>
                  {tr('👆 Escolha a marca pra confirmar a mudança. Por enquanto o que vale é', '👆 Pick the brand to confirm the change. For now what counts is')} <b>{sponsorBetMeta(chosen.tier).emoji} {sponsorBetMeta(chosen.tier).label} · {brand?.name}</b>.
                </p>
              )}
            </>
          )}
        </div>

        {/* ✍️ fechou: carimbo ASSINADO + o combinado em uma linha */}
        {/* paddingTop folgado de propósito: o carimbo flutua ACIMA do conteúdo e
            não pode encostar no valor da direita em tela estreita. */}
        {fechado && (
          <div style={{ position: 'relative', background: '#E6F3EA', borderTop: `3px solid ${INK}`, padding: '17px 12px 11px', display: 'flex', alignItems: 'center', gap: 9 }}>
            <span style={{ fontSize: 19 }}>{sponsorBetMeta(chosen!.tier).emoji}</span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0, lineHeight: 1.1 }}>{tr(`Contrato fechado com a ${brand?.name}`, `Deal signed with ${brand?.name}`)}</p>
              <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '1px 0 0' }}>{sponsorBetMeta(chosen!.tier).label} · {tr('vale a temporada inteira', 'good for the whole season')}</p>
            </div>
            <span style={{ ...OSW, fontWeight: 900, fontSize: 14, background: GREEN, color: '#fff', border: `2.5px solid ${INK}`, borderRadius: 9, padding: '4px 10px', whiteSpace: 'nowrap' }}>+{(SPONSOR_BET_PAY[div] ?? [0, 0, 0])[chosen!.tier - 1]} 🪙</span>
            <span style={{ position: 'absolute', top: -12, right: 14, transform: 'rotate(-9deg)', ...OSW, fontWeight: 900, fontSize: 12, color: '#C2452F', border: '3px solid #C2452F', borderRadius: 8, padding: '2px 9px', background: 'rgba(255,255,255,.85)', letterSpacing: '.06em' }}>{tr('ASSINADO', 'SIGNED')}</span>
          </div>
        )}
      </div>
      {/* a régua saiu daqui — fica dito ONDE ela está (Diego: toda trava/atalho explica o caminho) */}
      <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.45)', textAlign: 'center', margin: '8px 2px 0' }}>
        {getLang() === 'en' ? <>How much does each division pay? It\'s in the <b>🏟️ Club › 🤝 Sponsors</b> tab.</> : <>Quanto paga em cada divisão? Está na aba <b>🏟️ Clube › 🤝 Patrocínio</b>.</>}
      </p>
    </div>
  )
}
// ─── 🏆 PATROCINADOR MASTER (13/09) — contrato de várias temporadas ──────────
// Regras e régua em estadiodata.ts (MASTER_PRAZOS). Aqui só a tela:
//  · SEM contrato cobrindo a temporada → os 4 contratos ABERTOS de uma vez (pedido
//    do Diego: *"já mostrando cada marca, cada temporada e cada valor a pagar… o
//    valor total e o que ele ganhará por temporada, que é só dividir"*);
//  · COM contrato → só a faixa de leitura (quanto paga · temporada n de N).
//  `cinematic` = a cena do escritório (mesmas classes do Pontual); senão, caixinha.
// 🏀 no basquete o "div" é o ANDAR (tierDivKey: D=Street, B=G League, A=NBA) — o
// Patrocinador Master mostra o nome do andar, não "Série X". Futebol: getSport()!=='basquete'.
const divNome = (div: string) => getSport() === 'basquete'
  ? (div === 'A' ? 'NBA' : div === 'B' || div === 'C' ? 'G League' : 'Street League')
  : (div === 'V' ? tr('Várzea', 'Várzea') : `Série ${div}`)
// 🎯 a meta da marca, no papel e na faixa (17/10)
function MetaCaixa({ meta, bonus, compacta = false }: { meta: MasterMetaId; bonus: number; compacta?: boolean }) {
  const m = MASTER_METAS[meta]
  return (
    <span style={{ alignSelf: 'stretch', display: 'block', marginTop: compacta ? 0 : 4, background: '#fff3c4', border: '2px dashed #b38600', borderRadius: 6, padding: '3px 4px', color: INK, textAlign: 'center' }}>
      <span style={{ display: 'block', ...OSW, fontWeight: 700, fontSize: 7.5, letterSpacing: '.06em', color: '#7a5b00' }}>🎯 {tr('META DA MARCA', 'BRAND GOAL')}</span>
      <span style={{ display: 'block', ...OSW, fontWeight: 700, fontSize: 11.5, lineHeight: 1.1 }}>{m.emoji} {tr(m.pt, m.en)}</span>
      <span style={{ display: 'block', fontSize: 9.5, fontWeight: 800, color: GREEN }}>{tr(`bateu? +${bonus} 🪙 de bônus`, `hit it? +${bonus} 🪙 bonus`)}</span>
    </span>
  )
}
function MasterPapel({ brandId, anos, div, sel, onPick, meta }: { brandId: string; anos: number; div: string; sel: boolean; onPick: () => void; meta?: { meta: MasterMetaId; bonus: number } }) {
  const b = sponsorBrandOf(brandId)
  const logo = b ? sponsorLogoSrc(b) : undefined
  const porTemp = masterPorTemporada(div, anos)
  const total = porTemp * anos
  const m = meta ? MASTER_METAS[meta.meta] : null
  // 📐 17/10 (Diego: "várias coisas parecem apertadas"): no celular o papel é DEITADO (marca e prazo à esquerda, valor à
  // direita, a meta numa faixa embaixo, um por linha); em tela larga (container ≥ 720px) vira o papel em pé, 5 lado a lado.
  return (
    <button className={`mp-papel${sel ? ' sel' : ''}`} onClick={onPick} aria-pressed={sel}>
      <span className="mp-top">
        <span className="mp-logo">{logo ? <img src={logo} alt="" /> : <span style={{ fontSize: 22 }}>{b?.emoji}</span>}</span>
        <span className="mp-nome"><b>{b?.name ?? brandId}</b><span className="mp-anos">{anos} {anos > 1 ? tr('TEMPORADAS', 'SEASONS') : tr('TEMPORADA', 'SEASON')}</span></span>
        <span className="mp-valor"><strong>+{porTemp} 🪙</strong><small>{tr('por temporada', 'per season')}</small><small>{total} {tr('no total', 'in total')}</small></span>
      </span>
      {m && meta && <span className="mp-meta"><span className="mp-meta-t">🎯 {tr('META', 'GOAL')}</span><b>{m.emoji} {tr(m.pt, m.en)}</b><i>{tr(`bateu? +${meta.bonus} 🪙`, `hit it? +${meta.bonus} 🪙`)}</i></span>}
    </button>
  )
}
const CSS_MASTER_PAPEL = `.mp-wrap{container-type:inline-size}
.mp-grade{display:grid;grid-template-columns:1fr;gap:8px}
.mp-papel{width:100%;height:100%;background:#f6efdc;color:${INK};border:3px solid ${INK};border-radius:8px;box-shadow:3px 3px 0 rgba(0,0,0,.55);padding:8px 10px;display:flex;flex-direction:column;gap:6px;cursor:pointer;text-transform:none;font:inherit;text-align:left}
.mp-papel.sel{border-color:#7c3aed;outline:3px solid #7c3aed;outline-offset:1px;box-shadow:3px 3px 0 ${INK}}
.mp-top{display:flex;align-items:center;gap:10px}
.mp-logo{width:54px;height:30px;flex-shrink:0;display:flex;align-items:center;justify-content:center;background:#fff;border-radius:6px;padding:2px 4px}
.mp-logo img{max-width:100%;max-height:100%;object-fit:contain}
.mp-nome{flex:1;min-width:0;display:flex;flex-direction:column;align-items:flex-start;gap:2px}
.mp-nome b{font-family:Oswald,sans-serif;font-weight:700;font-size:16px;line-height:1.05}
.mp-anos{font-family:Oswald,sans-serif;font-weight:700;font-size:10.5px;background:${INK};color:${GOLD};border-radius:5px;padding:1px 7px}
.mp-valor{text-align:right;flex-shrink:0;display:flex;flex-direction:column;line-height:1.1}
.mp-valor strong{font-family:Oswald,sans-serif;font-weight:700;font-size:22px;color:${GREEN};line-height:1}
.mp-valor small{font-size:9.5px;font-weight:700;opacity:.7}
.mp-meta{display:flex;align-items:center;gap:6px;flex-wrap:wrap;background:#fff3c4;border:2px dashed #b38600;border-radius:6px;padding:4px 7px}
.mp-meta-t{font-family:Oswald,sans-serif;font-weight:700;font-size:8.5px;letter-spacing:.06em;color:#7a5b00}
.mp-meta b{font-family:Oswald,sans-serif;font-weight:700;font-size:12.5px;flex:1;min-width:0}
.mp-meta i{font-style:normal;font-size:10.5px;font-weight:800;color:${GREEN};white-space:nowrap}
@container (min-width:720px){
  .mp-grade{grid-template-columns:repeat(var(--mp-n),1fr)}
  .mp-papel{text-align:center;padding:10px 7px}
  .mp-top{flex-direction:column;gap:5px}
  .mp-logo{width:80%}
  .mp-nome{align-items:center}
  .mp-valor{text-align:center;margin-top:2px}
  .mp-meta{flex-direction:column;gap:1px;margin-top:auto;text-align:center}
  .mp-meta b{font-size:12px}
}`
// a faixa de leitura: contrato correndo (início de temporada e aba Clube)
export function MasterFaixa({ contrato, seasonNo, recemAssinado }: { contrato: MasterContrato; seasonNo: number; recemAssinado?: boolean }) {
  const b = sponsorBrandOf(contrato.brandId)
  const logo = b ? sponsorLogoSrc(b) : undefined
  const ano = masterAnoAtual(contrato, seasonNo)
  const faltam = contrato.anos - ano
  const en = getLang() === 'en'
  const valor = masterValor(contrato)
  return (
    <div style={{ position: 'relative', background: '#160e08', color: '#f4ecd6', border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 ${INK}`, padding: recemAssinado ? '24px 14px 12px' : '12px 14px', marginBottom: 12 }}>
      {recemAssinado && <span style={{ position: 'absolute', top: -12, right: 14, transform: 'rotate(-9deg)', ...OSW, fontWeight: 900, fontSize: 12, color: '#C2452F', border: '3px solid #C2452F', borderRadius: 8, padding: '2px 9px', background: 'rgba(255,255,255,.9)', letterSpacing: '.06em' }}>{tr('ASSINADO', 'SIGNED')}</span>}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ ...OSW, fontWeight: 600, fontSize: 10, letterSpacing: '.08em', color: GOLD }}>🏆 {tr('PATROCINADOR MASTER', 'MASTER SPONSOR')} · {divNome(contrato.div).toUpperCase()}</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 4 }}>
            {logo && <span style={{ background: '#fff', borderRadius: 6, padding: '2px 5px', display: 'inline-flex' }}><img src={logo} alt="" style={{ height: 20, width: 'auto', maxWidth: 84, objectFit: 'contain' }} /></span>}
            <span style={{ ...OSW, fontWeight: 700, fontSize: 19, lineHeight: 1.1 }}>{b?.name ?? contrato.brandId}</span>
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ ...OSW, fontWeight: 700, fontSize: 24, lineHeight: 1, color: GOLD }}>+{valor} 🪙</div>
          <div style={{ fontSize: 9.5, fontWeight: 700, opacity: .75 }}>{tr('por temporada', 'per season')} · {valor * contrato.anos} {tr('no total', 'in total')}</div>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 4, margin: '10px 0 6px' }}>
        {Array.from({ length: contrato.anos }, (_, i) => <div key={i} style={{ flex: 1, height: 9, border: `2px solid ${GOLD}`, borderRadius: 4, background: i < ano ? GOLD : 'transparent' }} />)}
      </div>
      <div style={{ fontSize: 12, fontWeight: 700 }}>
        {en ? <>Season <b>{ano}</b> of <b>{contrato.anos}</b> of the contract · {faltam === 0 ? <b>last one — new offers next season</b> : <><b>{faltam}</b> to go</>}</> : <>Temporada <b>{ano}</b> de <b>{contrato.anos}</b> do contrato · {faltam === 0 ? <b>a última — temporada que vem chegam contratos novos</b> : <>{faltam === 1 ? 'falta' : 'faltam'} <b>{faltam}</b></>}</>}
      </div>
      {(contrato as MasterContratoHist).meta && (contrato as MasterContratoHist).bonus ? <div style={{ margin: '6px 0 2px' }}><MetaCaixa meta={(contrato as MasterContratoHist).meta!} bonus={(contrato as MasterContratoHist).bonus!} compacta /></div> : null}
      <div style={{ fontSize: 11.5, lineHeight: 1.45, opacity: .8, marginTop: 3 }}>
        {en ? <>Signed in {divNome(contrato.div)}. The amount is the one from the division where you signed and <b>does not change</b> if you go up or down. New offers only when it ends.</> : <>Fechado na {divNome(contrato.div)}. O valor é o da divisão onde você assinou e <b>não muda</b> se subir ou cair. Proposta nova só quando acabar.</>}
      </div>
    </div>
  )
}
export function MasterBanner({ div, contrato, seasonNo, onPick, cinematic = false, passo, seed = 0, mgrId = 0, intl = false, semCopa = false, onRenovar, onMercado }: { div: string; contrato?: MasterContrato; seasonNo: number; onPick: (brandId: string) => void; cinematic?: boolean; passo?: PassoVirada; seed?: number; mgrId?: number; intl?: boolean; semCopa?: boolean; onRenovar?: () => void; onMercado?: () => void }) {
  const [sel, setSel] = useState<string | undefined>(undefined)
  const en = getLang() === 'en'
  const ant = contrato as MasterContratoHist | undefined
  if (masterAtivo(contrato, seasonNo)) return <MasterFaixa contrato={contrato} seasonNo={seasonNo} recemAssinado={contrato.desde === seasonNo} />
  // 📞 a marca liga pra renovar (foi bem durante o contrato) — decide isto ANTES dos papéis (a mesma regra do motor)
  const renova = masterOfertaRenovacao(ant, seasonNo, div, seed, mgrId, intl, semCopa)
  if (renova && onRenovar && onMercado) return <MasterLigacao oferta={renova} contrato={ant} cinematic={cinematic} passo={passo} onRenovar={onRenovar} onMercado={onMercado} />
  // 💔/🔎 a marca que rescindiu ou que você recusou não volta nesta virada
  const fora = masterMarcaFora(ant, seasonNo)
  const prazos = MASTER_PRAZOS.filter(p => p.brandId !== fora)
  const avisoFora = fora && ant ? (ant.rescindido != null
    ? tr(`💔 A ${sponsorBrandOf(fora)?.name ?? fora} rescindiu quando o time caiu e pagou ${ant.multa ?? 0} 🪙 de multa. Ela não volta nesta temporada.`, `💔 ${sponsorBrandOf(fora)?.name ?? fora} walked away when the team went down and paid a ${ant.multa ?? 0} 🪙 fee. It won't be back this season.`)
    : tr(`🔎 Você recusou a ${sponsorBrandOf(fora)?.name ?? fora} — ela foi embora. Estes são os outros contratos.`, `🔎 You turned down ${sponsorBrandOf(fora)?.name ?? fora} — it's gone. These are the other contracts.`)) : null
  const escolhido = prazos.find(p => p.brandId === sel)
  const bEsc = escolhido ? sponsorBrandOf(escolhido.brandId) : undefined
  const porTemp = escolhido ? masterPorTemporada(div, escolhido.anos) : 0
  const total = escolhido ? porTemp * escolhido.anos : 0
  const primeira = !contrato
  const grade = (
    <div className="mp-wrap">
      <style>{CSS_MASTER_PAPEL}</style>
      <div className="mp-grade" style={{ ['--mp-n' as string]: prazos.length } as React.CSSProperties}>
        {prazos.map(p => (
          <MasterPapel key={p.brandId} brandId={p.brandId} anos={p.anos} div={div} sel={sel === p.brandId} onPick={() => setSel(p.brandId)} meta={masterMetaOferta(seed, seasonNo, mgrId, p.brandId, div, intl, semCopa)} />
        ))}
      </div>
    </div>
  )
  const explica = escolhido
    ? (en ? <><b>{total} coins over {escolhido.anos} season{escolhido.anos > 1 ? 's' : ''} = +{porTemp} per season</b>, guaranteed. The amount locks in {divNome(div)}, where you sign: go up or down, it stays the same until season {escolhido.anos}. Then the contract ends and new offers arrive, at the division you are in.</>
      : <><b>{total} moedas em {escolhido.anos} temporada{escolhido.anos > 1 ? 's' : ''} = +{porTemp} por temporada</b>, garantidas. O valor trava na {divNome(div)}, onde você assina: subiu ou caiu, continua igual até a {escolhido.anos}ª temporada. Depois o contrato acaba e chegam contratos novos, já na divisão em que você estiver.</>)
    : (en ? <>Each brand offers its own term and its own goal: hit the goal in a season, earn the bonus. Do well and the brand calls to renew; go down and it may walk away.</>
      : <>Cada marca oferece o seu prazo e a sua meta: bateu a meta no ano, ganha o bônus. Foi bem, a marca liga pra renovar; caiu, ela pode ir embora.</>)
  const rodape = primeira
    ? tr('Começa já na 1ª temporada. Depois só volta quando um contrato termina — com os valores da divisão em que você estiver.', 'Starts in season 1. It only comes back when a contract ends — at the amounts of the division you are in.')
    : tr('Seu contrato anterior acabou. Estes são os valores da sua divisão de hoje.', 'Your previous contract ended. These are the amounts for your current division.')
  const btnTxt = escolhido ? `✍️ ${tr('ASSINAR', 'SIGN')} · ${bEsc?.name?.toUpperCase()} · ${escolhido.anos} ${escolhido.anos > 1 ? tr('TEMPORADAS', 'SEASONS') : tr('TEMPORADA', 'SEASON')}` : tr('ESCOLHA UM CONTRATO ACIMA', 'CHOOSE A CONTRACT ABOVE')
  if (cinematic) {
    return (
      <section className="ll29-sponsor ll36-sponsor" aria-label={tr('Patrocinador Master', 'Master sponsor')}>
        <header><PassoPill passo={passo} /><small>{divNome(div).toUpperCase()} · {primeira ? tr('PRIMEIRA VEZ', 'FIRST TIME') : tr('CONTRATO ACABOU', 'CONTRACT ENDED')}</small><h2>{tr('PATROCINADOR MASTER', 'MASTER SPONSOR')}</h2><p>{tr('Contratos na mesa — cada um com o seu prazo e a sua meta. Escolha um.', 'Contracts on the desk — each with its own term and goal. Pick one.')}</p></header>
        {avisoFora && <p style={{ margin: '0 14px 10px', background: '#3a1410', border: '2px solid #E8503A', borderRadius: 10, padding: '7px 10px', fontSize: 12, fontWeight: 700, color: '#ffd9d0' }}>{avisoFora}</p>}
        <div style={{ padding: '0 14px 12px' }}>{grade}</div>
        <div className="ll36-office"><article className="ll36-paper">
          {escolhido ? <>
            {bEsc && sponsorLogoSrc(bEsc) && <img className="ll35-contract-logo" src={sponsorLogoSrc(bEsc)} alt="" />}
            <h3>{bEsc?.name}</h3>
            <p>{escolhido.anos} {escolhido.anos > 1 ? tr('temporadas', 'seasons') : tr('temporada', 'season')} · {total} {tr('no total', 'in total')} · {divNome(div)}</p>
            <strong>+{porTemp}/{tr('TEMPORADA', 'SEASON')}</strong>
            <span className="ll35-signature">{tr('Assinatura do presidente', 'President\'s signature')}</span>
          </> : <><h3>{tr('Contrato Master', 'Master contract')}</h3><p>{tr('Escolha um dos contratos acima.', 'Pick one of the contracts above.')}</p></>}
        </article></div>
        <div className="ll29-sponsor-bottom">
          <p>{explica}</p>
          <button disabled={!escolhido} onClick={() => escolhido && onPick(escolhido.brandId)}>{btnTxt}</button>
          <small>{rodape}</small>
        </div>
      </section>
    )
  }
  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ ...box('#fff'), overflow: 'hidden' }}>
        <div style={{ background: 'linear-gradient(150deg,#1b1b2e,#3b2d6e)', padding: '10px 13px', color: '#fff' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
            <span style={{ ...OSW, fontWeight: 900, fontSize: 14, color: GOLD }}>🏆 {tr('PATROCINADOR MASTER', 'MASTER SPONSOR')}</span>
            <span style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(255,255,255,.6)', whiteSpace: 'nowrap' }}>{divNome(div).toUpperCase()} · {primeira ? tr('PRIMEIRA VEZ', 'FIRST TIME') : tr('CONTRATO ACABOU', 'CONTRACT ENDED')}</span>
          </div>
          <p style={{ fontSize: 10.5, fontWeight: 700, opacity: .85, margin: '3px 0 0' }}>{tr('Contratos na mesa — cada um com o seu prazo e a sua meta. Escolha um.', 'Contracts on the desk — each with its own term and goal. Pick one.')}</p>
        </div>
        <div style={{ padding: '12px 11px 11px' }}>
          {avisoFora && <p style={{ margin: '0 0 10px', background: '#FFE3DD', color: INK, border: `2px solid ${INK}`, borderRadius: 10, padding: '7px 10px', fontSize: 11.5, fontWeight: 700 }}>{avisoFora}</p>}
          {grade}
          <p style={{ fontSize: 10.5, fontWeight: 700, lineHeight: 1.45, margin: '10px 0 0', color: 'rgba(0,0,0,.7)' }}>{explica}</p>
          <button disabled={!escolhido} onClick={() => escolhido && onPick(escolhido.brandId)}
            style={{ width: '100%', marginTop: 10, border: `3px solid ${INK}`, borderRadius: 12, padding: '11px 10px', fontWeight: 900, fontSize: 13.5, ...OSW, background: escolhido ? GOLD : '#cfc6ae', color: escolhido ? INK : 'rgba(0,0,0,.45)', boxShadow: `3px 3px 0 0 ${INK}`, cursor: escolhido ? 'pointer' : 'default' }}>{btnTxt}</button>
          <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', textAlign: 'center', margin: '8px 0 0', lineHeight: 1.35 }}>{rodape}</p>
        </div>
      </div>
    </div>
  )
}
// 📞 A LIGAÇÃO DA MARCA (17/10, tela 2 do mockup `master-historia.png`): o contrato acabou e o clube foi bem
function MasterLigacao({ oferta, contrato, cinematic, passo, onRenovar, onMercado }: { oferta: NonNullable<ReturnType<typeof masterOfertaRenovacao>>; contrato?: MasterContratoHist; cinematic: boolean; passo?: PassoVirada; onRenovar: () => void; onMercado: () => void }) {
  const b = sponsorBrandOf(oferta.brandId)
  const logo = b ? sponsorLogoSrc(b) : undefined
  const m = MASTER_METAS[oferta.meta]
  const fala = contrato?.meta
    ? tr(`“Presidente, que parceria! A gente quer continuar com vocês — e paga mais.”`, `“President, what a partnership! We want to keep going with you — and we'll pay more.”`)
    : tr(`“Presidente, o time foi bem com a nossa marca. A gente quer continuar — e paga mais.”`, `“President, the team did well with our brand. We want to keep going — and we'll pay more.”`)
  return (
    <div style={{ marginBottom: 12, background: cinematic ? '#16120d' : '#fff', color: cinematic ? '#f6efdc' : INK, border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 ${INK}`, padding: 14 }}>
      <PassoPill passo={passo} />
      <div style={{ ...OSW, fontWeight: 900, fontSize: 20, color: cinematic ? GOLD : INK, margin: '4px 0 8px' }}>📞 {tr('LIGAÇÃO DA MARCA', 'THE BRAND IS CALLING')}</div>
      <div style={{ background: '#f6efdc', color: INK, border: `3px solid ${INK}`, borderRadius: 12, padding: 12, boxShadow: `3px 3px 0 ${INK}` }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {logo && <img src={logo} alt="" style={{ height: 30, width: 'auto', maxWidth: 90, objectFit: 'contain' }} />}
          <div><b style={{ ...OSW, fontWeight: 700, fontSize: 17, display: 'block' }}>{b?.name ?? oferta.brandId}</b><small style={{ fontSize: 10.5, fontWeight: 700, opacity: .65 }}>{tr('fim do contrato', 'contract ended')} · {divNome(oferta.div)}</small></div>
        </div>
        <p style={{ fontSize: 13.5, lineHeight: 1.4, fontStyle: 'italic', margin: '10px 0' }}>{fala}</p>
        <div style={{ background: INK, color: '#fff', borderRadius: 10, padding: 10, textAlign: 'center' }}>
          <span style={{ display: 'block', ...OSW, fontWeight: 700, fontSize: 10, letterSpacing: '.08em', color: GOLD }}>{tr('PROPOSTA DE RENOVAÇÃO', 'RENEWAL OFFER')}</span>
          <strong style={{ display: 'block', ...OSW, fontWeight: 700, fontSize: 24, color: '#7CE39A' }}>+{oferta.porTemporada} 🪙 {tr('por temporada', 'per season')}</strong>
          <small style={{ fontSize: 11, fontWeight: 600, opacity: .85 }}>{oferta.anos} {oferta.anos > 1 ? tr('temporadas', 'seasons') : tr('temporada', 'season')} · {tr('meta nova', 'new goal')}: {m.emoji} {tr(m.pt, m.en)} (+{oferta.bonus} 🪙)</small>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 10 }}>
          <button onClick={onRenovar} style={{ ...OSW, fontWeight: 700, fontSize: 14, border: `3px solid ${INK}`, borderRadius: 10, padding: '10px 4px', background: GOLD, color: INK, boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>✍️ {tr('RENOVAR', 'RENEW')}</button>
          <button onClick={onMercado} style={{ ...OSW, fontWeight: 700, fontSize: 14, border: `3px solid ${INK}`, borderRadius: 10, padding: '10px 4px', background: '#fff', color: INK, boxShadow: `3px 3px 0 ${INK}`, cursor: 'pointer' }}>🔎 {tr('OUVIR O MERCADO', 'HEAR OTHER OFFERS')}</button>
        </div>
        <p style={{ fontSize: 11, fontWeight: 600, opacity: .7, margin: '8px 0 0', lineHeight: 1.35 }}>{tr(`Ouvir o mercado abre os outros contratos — pode vir melhor ou pior. A ${b?.name ?? ''} não espera: se recusar, ela vai embora.`, `Hearing other offers opens the other contracts — could be better or worse. ${b?.name ?? ''} won't wait: turn it down and it leaves.`)}</p>
      </div>
    </div>
  )
}
// 📊 a régua do Master pra aba Clube › Patrocínio: TOTAL do contrato por marca × divisão
export function MasterRegua({ div }: { div?: string }) {
  const rows: [string, string][] = [['V', '🌱 Várzea'], ['D', 'Série D'], ['C', 'Série C'], ['B', 'Série B'], ['A', 'Série A']]
  // 📏 UMA COLUNA POR MARCA, contada da lista — não escrita na mão.
  //    Era '1.15fr 1fr 1fr 1fr 1fr' (rótulo + 4 marcas). Quando a Uomo Concetto
  //    entrou como 5ª, em 23/09, a tabela ficaria com uma coluna a menos e os
  //    números escorregariam pra célula errada. Agora sai do tamanho da lista.
  const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: `1.15fr ${'1fr '.repeat(MASTER_PRAZOS.length).trim()}`, gap: 3 }
  return (
    <div style={{ ...box('#fff'), overflow: 'hidden', marginTop: 10 }}>
      <div style={{ background: '#FBF6E9', padding: '10px 12px', borderBottom: `2.5px solid ${INK}` }}>
        <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0 }}>🏆 {tr('A régua do Master', 'The Master scale')}</p>
        <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '2px 0 0' }}>{tr('Total do contrato (e por temporada), na divisão em que você assina.', 'Contract total (and per season), at the division where you sign.')}</p>
      </div>
      <div style={{ padding: '11px 12px' }}>
        <div style={{ fontSize: 10.5 }}>
          <div style={{ ...grid, ...OSW, fontWeight: 900, color: 'rgba(0,0,0,.45)', fontSize: 8, textTransform: 'uppercase', lineHeight: 1.15 }}>
            <span>{tr('Divisão', 'Division')}</span>
            {MASTER_PRAZOS.map(p => <span key={p.brandId} style={{ textAlign: 'center' }}>{(sponsorBrandOf(p.brandId)?.name ?? p.brandId).split(' ')[0]}<br />{p.anos} {p.anos > 1 ? 'temps' : 'temp'}</span>)}
          </div>
          {rows.map(([d, label]) => (
            <div key={d} style={{ ...grid, fontWeight: 800, padding: '4px 3px', borderTop: '1px solid rgba(0,0,0,.08)', background: d === div ? '#FFF6DE' : undefined, alignItems: 'center' }}>
              <span>{label}</span>
              {MASTER_PRAZOS.map(p => { const v = masterPorTemporada(d, p.anos); return <span key={p.brandId} style={{ textAlign: 'center', lineHeight: 1.1, color: p.anos === 5 ? '#7C3AED' : INK }}>{v * p.anos}<br /><span style={{ fontSize: 8.5, fontWeight: 600, opacity: .65 }}>{v}/{tr('temp', 'seas')}</span></span> })}
            </div>
          ))}
        </div>
        <div style={{ marginTop: 10, background: '#FBF6E9', border: '2px solid rgba(12,12,12,.15)', borderRadius: 10, padding: '9px 10px' }}>
          <p style={{ fontSize: 10, fontWeight: 700, margin: 0, lineHeight: 1.5 }}>
            {getLang() === 'en' ? <>
              <b>How it works:</b> each brand offers its own term. One season pays a bit more than the 🛡️ "stay up" bet of your division; every extra season adds <b>half</b> of that bet per season — Vadico (5 seasons) pays more than a 👑 champion would, <b>guaranteed</b>. The amount <b>locks in at the division where you sign</b>, up or down, until the contract ends. No early exit: new offers only when it ends. It adds up with the one-season sponsor.
            </> : <>
              <b>Como funciona:</b> cada marca oferece o seu prazo. Uma temporada paga um pouco mais que a aposta 🛡️ "não cair" da sua divisão; cada temporada a mais soma <b>metade</b> dessa aposta por temporada — a Vadico (5 temporadas) paga mais que um 👑 campeão pagaria, <b>garantido</b>. O valor <b>trava na divisão em que você assina</b>, suba ou caia, até o contrato acabar. Sem rescisão: proposta nova só quando terminar. Soma com o Patrocinador Pontual.
            </>}
          </p>
        </div>
      </div>
    </div>
  )
}
// 🧾 status pra aba Clube (só leitura — a escolha é no contrato de início).
// `completo` (só na sub-aba 🤝 Patrocínio) traz junto a régua de valores e o
// "como funciona", que saíram da tela de início de temporada.
// `soRegua` (23/08): só a tabela de valores + "como funciona", SEM o cabeçalho
// da aposta — pra régua poder morar DEPOIS do card da TV na aba Patrocínio
// (Diego achou confuso o tabelão na frente e a TV escondida lá embaixo).
export function SponsorBetStatus({ bet, div, completo, soRegua }: { bet?: { tier: SponsorBetTier; brandId: string }; div?: string; completo?: boolean; soRegua?: boolean }) {
  if (!bet && !completo && !soRegua) return null
  const meta = bet ? sponsorBetMeta(bet.tier) : undefined
  const brand = bet ? sponsorBrandOf(bet.brandId) : undefined
  const val = bet && div ? (SPONSOR_BET_PAY[div] ?? [0, 0, 0])[bet.tier - 1] : undefined
  if (!completo && !soRegua) {
    return (
      <div style={{ ...box('#fff'), padding: 12, marginTop: 10, display: 'flex', alignItems: 'center', gap: 10 }}>
        <span style={{ fontSize: 22 }}>{meta!.emoji}</span>
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0 }}>{tr('🤝 Pontual', '🤝 One-season')}: {meta!.label}</p>
          <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '2px 0 0' }}>{brand?.name} · {tr('aposta da temporada', 'season bet')}</p>
        </div>
        {val != null && <span style={{ ...OSW, fontWeight: 900, fontSize: 13, background: GREEN, color: '#fff', border: `2px solid ${INK}`, borderRadius: 8, padding: '3px 9px', whiteSpace: 'nowrap' }}>+{val} 🪙</span>}
      </div>
    )
  }
  const rows: [string, string][] = [['V', '🌱 Várzea'], ['D', 'Série D'], ['C', 'Série C'], ['B', 'Série B'], ['A', 'Série A']]
  const grid: React.CSSProperties = { display: 'grid', gridTemplateColumns: '1.25fr 1fr 1fr 1fr', gap: 4 }
  return (
    <div style={{ ...box('#fff'), overflow: 'hidden', marginTop: 10 }}>
      {soRegua ? (
        <div style={{ background: '#FBF6E9', padding: '10px 12px', borderBottom: `2.5px solid ${INK}` }}>
          <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0 }}>{tr('📊 A régua do Pontual', '📊 The one-season scale')}</p>
          <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '2px 0 0' }}>{tr('Quanto cada aposta paga, divisão por divisão.', 'How much each bet pays, division by division.')}</p>
        </div>
      ) : bet ? (
        <div style={{ background: '#E6F3EA', padding: '10px 12px', borderBottom: `2.5px solid ${INK}`, display: 'flex', alignItems: 'center', gap: 9 }}>
          <span style={{ fontSize: 19 }}>{meta!.emoji}</span>
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0, lineHeight: 1.1 }}>{tr('Patrocinador Pontual desta temporada', 'This season\'s one-season sponsor')}</p>
            <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '1px 0 0' }}>{brand?.name} · {meta!.label.toLowerCase()}</p>
          </div>
          {val != null && <span style={{ ...OSW, fontWeight: 900, fontSize: 13, background: GREEN, color: '#fff', border: `2px solid ${INK}`, borderRadius: 8, padding: '3px 9px', whiteSpace: 'nowrap' }}>+{val} 🪙</span>}
        </div>
      ) : (
        <div style={{ background: '#FBF6E9', padding: '10px 12px', borderBottom: `2.5px solid ${INK}` }}>
          <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0 }}>{tr('🤝 Patrocinador Pontual', '🤝 One-season sponsor')}</p>
          <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '2px 0 0' }}>{tr('A escolha acontece antes de começar a temporada.', 'The choice happens before the season starts.')}</p>
        </div>
      )}
      <div style={{ padding: '11px 12px' }}>
        <p style={{ ...OSW, fontWeight: 900, fontSize: 10, color: 'rgba(0,0,0,.5)', letterSpacing: '.05em', margin: '0 0 6px' }}>{tr('QUANTO PAGA EM CADA DIVISÃO', 'HOW MUCH EACH DIVISION PAYS')}</p>
        <div style={{ fontSize: 10.5 }}>
          <div style={{ ...grid, ...OSW, fontWeight: 900, color: 'rgba(0,0,0,.45)', fontSize: 8.5, textTransform: 'uppercase' }}>
            <span>{tr('Divisão', 'Division')}</span><span style={{ textAlign: 'center' }}>{tr('🛡️ Não cair', '🛡️ Stay up')}</span><span style={{ textAlign: 'center' }}>📈 Top 4</span><span style={{ textAlign: 'center' }}>{tr('👑 Campeão', '👑 Champion')}</span>
          </div>
          {rows.map(([d, label]) => {
            const [t1, t2, t3] = SPONSOR_BET_PAY[d] ?? [0, 0, 0]
            return (
              <div key={d} style={{ ...grid, fontWeight: 800, padding: '4px 3px', borderTop: '1px solid rgba(0,0,0,.08)', background: d === div ? '#FFF6DE' : undefined }}>
                <span>{label}</span><span style={{ textAlign: 'center' }}>{t1}</span><span style={{ textAlign: 'center' }}>{t2}</span><span style={{ textAlign: 'center' }}>{t3}</span>
              </div>
            )
          })}
        </div>
        <div style={{ marginTop: 10, background: '#FBF6E9', border: '2px solid rgba(12,12,12,.15)', borderRadius: 10, padding: '9px 10px' }}>
          <p style={{ fontSize: 10, fontWeight: 700, margin: 0, lineHeight: 1.5 }}>
            {getLang() === 'en' ? <>
            <b>How it works:</b> doubles with every division you climb. Fell <b>short</b> of the target (bet "stay up" and went down)? Pays nothing.
            <b> Beat</b> the target (bet "stay up" and won the title)? Pays only what you bet — aim low, get low.<br />
            <b>🎖️ Loyalty:</b> hit the target with a brand and picked them again? They guarantee your division\'s minimum even if you miss.
            </> : <>
            <b>Como funciona:</b> dobra a cada divisão que você sobe. Ficou <b>aquém</b> da meta (apostou "não cair" e caiu)? Não paga nada.
            <b> Superou</b> a meta (apostou "não cair" e foi campeão)? Paga só o que você apostou — mirou baixo, levou baixo.<br />
            <b>🎖️ Fidelidade:</b> acertou a meta com uma marca e escolheu ela de novo? Ela garante o mínimo da sua divisão mesmo se você não bater.
            </>}
          </p>
        </div>
      </div>
    </div>
  )
}
// 🌱 barro (0%) → grama de elite (100%, um triz mais viva que o verde de sempre —
// pedido do Diego: "igual quase", só um pouco mais bonita quando completa).
const DIRT: [RGB, RGB] = [[138, 106, 69], [122, 78, 46]]
const GRASS: [RGB, RGB] = [[59, 191, 110], [23, 122, 62]]
type RGB = [number, number, number]
const lerpHex = (a: [RGB, RGB], b: [RGB, RGB], t: number, i: 0 | 1) => {
  const c = (x: number, y: number) => Math.round(x + (y - x) * t)
  return '#' + [c(a[i][0], b[i][0]), c(a[i][1], b[i][1]), c(a[i][2], b[i][2])].map(v => v.toString(16).padStart(2, '0')).join('')
}
// buracos de terra que vão fechando conforme o % do gramado sobe (cada um
// "cicatriza" na sua faixa de progresso — dá a sensação de obra acontecendo)
const GRASS_HOLES: { x: number; y: number; rx: number; ry: number; at: number }[] = [
  { x: .18, y: .18, rx: 13, ry: 8, at: 20 }, { x: .68, y: .30, rx: 16, ry: 10, at: 40 },
  { x: .30, y: .62, rx: 14, ry: 9, at: 60 }, { x: .74, y: .80, rx: 11, ry: 7, at: 80 },
  { x: .12, y: .50, rx: 9, ry: 6, at: 100 },
]
export function StadiumSvg({ st, perkOverride, bb = false }: { st: StadiumSave | undefined; perkOverride?: ApoioPerk; bb?: boolean }) {
  const night = hasExtra(st, 'refl')
  const gramaPct = sectorPct(st, 'grama')
  const gt = gramaPct / 100
  // tier de apoio: as arquibancadas vestem a COR do time (setor pronto E em
  // construção), com varredura de brilho quando a categoria tem holo.
  // perkOverride força um tier (usado na PRÉVIA "veja o seu dourado").
  const perk = perkOverride ?? myApoioPerk()
  // sem tier: arquibancadas na cor BEGE de todo mundo (o ouro virou artigo do APOIE)
  const [f0, f1] = perk ? perk.svgFull : APOIO_PERKS.bege.svgFull
  const [v0, v1] = perk ? perk.svgPart : APOIO_PERKS.bege.svgPart
  const parts: string[] = []
  parts.push('<defs>')
  for (const k in STANDS) parts.push(`<clipPath id="stc${k}"><polygon points="${P(STANDS[k].pts)}"/></clipPath>`)
  // 🏀 basquete = piso de MADEIRA (quadra); ⚽ futebol = gramado (terra→grama).
  parts.push(`<linearGradient id="stgr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bb ? '#d8ab68' : lerpHex(DIRT, GRASS, gt, 0)}"/><stop offset="1" stop-color="${bb ? '#b8894a' : lerpHex(DIRT, GRASS, gt, 1)}"/></linearGradient>`)
  parts.push(`<linearGradient id="stau" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${f0}"/><stop offset="1" stop-color="${f1}"/></linearGradient>`)
  parts.push(`<linearGradient id="stvd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${v0}"/><stop offset="1" stop-color="${v1}"/></linearGradient>`)
  parts.push('<pattern id="stcrowd" width="8" height="8" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="#0C0C0C" opacity=".25"/><circle cx="6" cy="6" r="1.4" fill="#fff" opacity=".55"/></pattern>')
  parts.push('<radialGradient id="stbeam" cx="50%" cy="0%" r="100%"><stop offset="0" stop-color="#FFE9A3" stop-opacity=".5"/><stop offset="1" stop-color="#FFE9A3" stop-opacity="0"/></radialGradient>')
  if (perk && perk.holo > 0) {
    // faixa de luz que atravessa o estádio de leve, em loop (SMIL — sem CSS)
    parts.push(`<linearGradient id="stsh" gradientUnits="userSpaceOnUse" x1="-140" y1="0" x2="-40" y2="60">
      <stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity="${(perk.holo * 0.55).toFixed(2)}"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
      <animate attributeName="x1" values="-140;400" dur="3.6s" repeatCount="indefinite"/>
      <animate attributeName="x2" values="-40;500" dur="3.6s" repeatCount="indefinite"/>
    </linearGradient>`)
  }
  parts.push('</defs>')
  parts.push(`<rect width="360" height="312" rx="10" fill="${night ? '#2b3a4e' : '#dfeee3'}"/>`)
  parts.push('<ellipse cx="180" cy="298" rx="160" ry="10" fill="#000" opacity=".16"/>')
  // gramado
  const px = 105, py = 75, pw = 130, ph = 160, cx = px + pw / 2, cy = py + ph / 2
  parts.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="5" fill="url(#stgr)" stroke="${bb ? '#8a5f2c' : '#123f22'}" stroke-width="2.5"/>`)
  if (!bb) {
    for (let i = 0; i < pw; i += 13) if ((i / 13) % 2 === 0) parts.push(`<rect x="${px + i}" y="${py}" width="13" height="${ph}" fill="#fff" opacity="${(0.02 + 0.07 * gt).toFixed(2)}"/>`)
    // 🕳️ buracos de terra que vão fechando conforme o gramado melhora (0% = todos
    // abertos, terra pura; 100% = nenhum, igual o campo bonito de sempre)
    for (const h of GRASS_HOLES) {
      const windowStart = h.at - 20
      const scale = Math.max(0, Math.min(1, (h.at - gramaPct) / (h.at - windowStart)))
      if (scale <= 0) continue
      parts.push(`<ellipse cx="${(px + h.x * pw).toFixed(1)}" cy="${(py + h.y * ph).toFixed(1)}" rx="${(h.rx * scale).toFixed(1)}" ry="${(h.ry * scale).toFixed(1)}" fill="#5c4530" opacity="${(0.55 + 0.25 * scale).toFixed(2)}"/>`)
    }
  }
  const W = 'rgba(255,255,255,.85)'
  parts.push(`<rect x="${px + 6}" y="${py + 6}" width="${pw - 12}" height="${ph - 12}" fill="none" stroke="${W}" stroke-width="1.6"/>`)
  parts.push(`<line x1="${px}" y1="${cy}" x2="${px + pw}" y2="${cy}" stroke="${W}" stroke-width="1.6"/>`)
  parts.push(`<circle cx="${cx}" cy="${cy}" r="${bb ? 15 : 19}" fill="none" stroke="${W}" stroke-width="1.6"/><circle cx="${cx}" cy="${cy}" r="2.2" fill="${W}"/>`)
  if (bb) {
    // 🏀 garrafão + círculo de lance livre + aro (dourado) nos dois lados da quadra
    for (const top of [true, false]) {
      const ky = top ? py + 6 : py + ph - 6 - 40
      parts.push(`<rect x="${cx - 16}" y="${ky}" width="32" height="40" fill="rgba(255,255,255,.08)" stroke="${W}" stroke-width="1.6"/>`)
      parts.push(`<circle cx="${cx}" cy="${top ? ky + 40 : ky}" r="12" fill="none" stroke="${W}" stroke-width="1.6"/>`)
      parts.push(`<circle cx="${cx}" cy="${top ? py + 12 : py + ph - 12}" r="3.6" fill="none" stroke="${GOLD}" stroke-width="2.4"/>`)
    }
  } else {
    parts.push(`<rect x="${px + 34}" y="${py + 6}" width="62" height="17" fill="none" stroke="${W}" stroke-width="1.6"/>`)
    parts.push(`<rect x="${px + 34}" y="${py + ph - 23}" width="62" height="17" fill="none" stroke="${W}" stroke-width="1.6"/>`)
  }
  // arquibancadas (enchem de torcida conforme o investimento)
  for (const k in STANDS) {
    const s2 = STANDS[k], p = sectorPct(st, k), full = p >= 100
    parts.push(`<polygon points="${P(s2.pts)}" fill="${EMPTY}" opacity="${p > 0 ? 1 : .55}"/>`)
    if (p > 0) {
      const f = p / 100
      let r: string
      if (s2.axis === 'y') { const y0 = s2.from + (s2.to - s2.from) * f; r = `x="0" y="${Math.min(s2.from, y0)}" width="360" height="${Math.abs(s2.from - y0)}"` }
      else { const x0 = s2.from + (s2.to - s2.from) * f; r = `x="${Math.min(s2.from, x0)}" y="0" width="${Math.abs(s2.from - x0)}" height="312"` }
      parts.push(`<rect ${r} fill="${full ? 'url(#stau)' : 'url(#stvd)'}" clip-path="url(#stc${k})"/>`)
      parts.push(`<rect ${r} fill="url(#stcrowd)" clip-path="url(#stc${k})"/>`)
      if (perk && perk.holo > 0) parts.push(`<rect ${r} fill="url(#stsh)" clip-path="url(#stc${k})"/>`)
    }
    parts.push(`<polygon points="${P(s2.pts)}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"${p === 0 ? ' stroke-dasharray="5 4"' : ''}/>`)
    if (hasExtra(st, 'cober') && full) {
      const e = s2.pts
      parts.push(`<line x1="${e[0][0]}" y1="${e[0][1]}" x2="${e[1][0]}" y2="${e[1][1]}" stroke="#20242c" stroke-width="7" stroke-linecap="round"/>`)
    }
    const tc = full ? INK : (p > 0 ? '#fff' : '#8a8266')
    const tr = s2.rot ? ` transform="rotate(${s2.rot} ${s2.lx} ${s2.ly})"` : ''
    parts.push(`<text x="${s2.lx}" y="${s2.ly}"${tr} text-anchor="middle" font-family="Oswald,sans-serif" font-weight="900" fill="${tc}"><tspan x="${s2.lx}" font-size="12">${k.toUpperCase()}</tspan><tspan x="${s2.lx}" dy="13" font-size="11">${p}%</tspan></text>`)
  }
  // refletores (torres + fachos, céu anoitece)
  const TW: [number, number][] = [[70, 38], [290, 38], [70, 272], [290, 272]]
  for (const t of TW) {
    if (night) parts.push(`<polygon points="${t[0]},${t[1]} ${t[0] - 34},${t[1] < 150 ? t[1] + 90 : t[1] - 90} ${t[0] + 34},${t[1] < 150 ? t[1] + 80 : t[1] - 80}" fill="url(#stbeam)"/>`)
    parts.push(`<line x1="${t[0]}" y1="${t[1]}" x2="${t[0]}" y2="${t[1] + (t[1] < 150 ? -16 : 16)}" stroke="${INK}" stroke-width="3"/>`)
    parts.push(`<rect x="${t[0] - 9}" y="${t[1] + (t[1] < 150 ? -26 : 8)}" width="18" height="10" rx="3" fill="${night ? GOLD : '#9a9483'}" stroke="${INK}" stroke-width="2.5"/>`)
  }
  if (hasExtra(st, 'telao')) {
    parts.push(`<rect x="306" y="14" width="44" height="30" rx="4" fill="#0C0C0C" stroke="${INK}" stroke-width="3"/>`)
    parts.push(`<text x="328" y="30" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="900" font-size="11" fill="#37D067">${bb ? '88' : '1×0'}</text>`)
    parts.push(`<text x="328" y="41" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="900" font-size="7" fill="${GOLD}">${bb ? 'CESTA!' : 'GOL!'}</text>`)
    parts.push(`<line x1="328" y1="44" x2="328" y2="54" stroke="${INK}" stroke-width="3"/>`)
  }
  if (hasExtra(st, 'loja')) {
    parts.push(`<rect x="12" y="262" width="46" height="32" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/>`)
    for (let a = 0; a < 4; a++) parts.push(`<rect x="${12 + a * 11.5}" y="258" width="11.5" height="9" fill="${a % 2 ? GOLD : GREEN}" stroke="${INK}" stroke-width="2"/>`)
    parts.push(`<text x="35" y="283" text-anchor="middle" font-family="Oswald,sans-serif" font-weight="900" font-size="9" fill="${INK}">LOJA</text>`)
  }
  if (hasExtra(st, 'estac')) {
    parts.push(`<rect x="304" y="258" width="48" height="38" rx="4" fill="#8f8b7d" stroke="${INK}" stroke-width="3"/>`)
    for (const c of [[310, 264, '#E8503A'], [328, 264, '#2563EB'], [310, 280, '#F4ECD6']] as [number, number, string][]) {
      parts.push(`<rect x="${c[0]}" y="${c[1]}" width="14" height="9" rx="2.5" fill="${c[2]}" stroke="${INK}" stroke-width="1.8"/>`)
    }
  }
  return <svg viewBox="0 0 360 312" style={{ width: '100%', height: 'auto', display: 'block' }} dangerouslySetInnerHTML={{ __html: parts.join('') }} />
}

// 🏢 SAF: lançada pra TODOS (era gate de teste fechado — validado com os
// primeiros donos). loggedEmail() segue sendo checado só pra exigir login.
const LOAN_POS: Record<string, string> = { GOL: 'GOL', LAT: 'LAT', ZAG: 'ZAG', MEI: 'MEI', ATA: 'ATA' }
const fmtN = (n: number, l: 'pt' | 'en') => n.toLocaleString(l === 'en' ? 'en-US' : 'pt-BR')
function StructurePreview({st,id,kind,occupancy,store}:{st?:StadiumSave;id:string;kind:'sector'|'extra';occupancy?:number;store:boolean}){
 const value=careerStructureImpact(st,id,kind,occupancy??100,store)
 if(!value)return null
 return <details data-career-structure-impact={id} style={{fontSize:11,lineHeight:1.5,marginTop:8}}><summary style={{...OSW,cursor:'pointer',fontWeight:800}}>{tr('Antes de investir: o que muda?','Before investing: what changes?')}</summary>
  <p>{tr(`Próximo investimento: ${value.cost} moedas · obra de ${Math.round(value.progress)}% para ${Math.round(value.nextProgress)}%.`,`Next investment: ${value.cost} coins · construction from ${Math.round(value.progress)}% to ${Math.round(value.nextProgress)}%.`)}</p>
  <p>{tr(`Capacidade do estádio: ${value.seats.toLocaleString('pt-BR')} → ${value.nextSeats.toLocaleString('pt-BR')} lugares.`,`Stadium capacity: ${value.seats.toLocaleString('en-US')} → ${value.nextSeats.toLocaleString('en-US')} seats.`)}</p>
  {value.parking&&<p>{tr(`Vagas de estacionamento: ${value.parking.before} → ${value.parking.after}.`,`Parking spaces: ${value.parking.before} → ${value.parking.after}.`)}</p>}
  <p>{value.variable?tr('A loja rende com camisas e fornecedor; não há retorno fixo prometido nesta projeção.','The shop earns from shirts and the kit supplier; this projection promises no fixed return.'):tr(`Projeção de aumento nesta etapa: +${value.nextIncome-value.income} ${value.nextIncome-value.income===1?'moeda':'moedas'} por temporada, à mesma lotação. A lotação futura pode mudar.`,`Projected increase for this stage: +${value.nextIncome-value.income} ${value.nextIncome-value.income===1?'coin':'coins'} per season, at the same attendance. Future attendance may change.`)}</p>
  <p>{tr('Manutenção adicional: esta obra não tem cobrança específica nas regras atuais.','Additional upkeep: this upgrade has no separate charge under the current rules.')}</p>
  {STRUCTURE_VISUALS[id]&&<p><b>{tr('No mapa: ','On the map: ')}</b>{tr(...STRUCTURE_VISUALS[id])}</p>}
 </details>
}
export function StadiumTab({ st, coins, onInvest, onBuild, onInvestParking, medicoOn, filial, filialOptions, filialInfo, onBuyFilial, onSellFilial, filialSale, mySquad, filialSquad, loanableOutIds, loanableInIds, onLoanTo, loanContratoAviso, onLoanToRenovando, onLoanFrom, onReturnLoan, loanSlots = 1, trimNotice, onDismissTrimNotice, torcidaPct, chuvaHoje, divClube, cinematic = false, presidencyView, museumImprovement, initialSection, clubPage, saf2, bb = false, atalhos, nomeReal }: {
  /** 🇧🇷 05/12 Brasil Oficial: o nome REAL do estádio do clube (a aba dizia 'Estádio Municipal' e a Central 'Maracanã') */
  nomeReal?: string
  clubPage?: 'map' | 'works' | 'business'
  /** 🧭 22/11: atalhos logo embaixo do mapa (só na página do mapa) — recebe se dá pra pagar alguma obra e o % pronto */
  atalhos?: (obra: boolean, pronto: number) => ReactNode
  initialSection?: 'sectors' | 'extras'
  museumImprovement?: ReactNode
  presidencyView?: ReactNode
  cinematic?: boolean
  bb?: boolean // 🏀 basquete: quadra no lugar do gramado + nome de arena (texto já é bilíngue via getLang)
  // 🏢➡️⚽ SAF que vira 2º clube (13/10, só com `useSaf2()`): troca as regras velhas pelas novas, mostra o
  // painel novo (relógio das 10 temporadas · assumir o comando · vender pela divisão) e a trava da janela
  // dos empréstimos. Sem esta prop a seção da SAF fica EXATAMENTE como sempre foi.
  saf2?: { painel: ReactNode; loanLock?: string | null; buyLock?: string | null; buyLockExtra?: ReactNode; semComando?: boolean; precoSaf?: number }
  st: StadiumSave | undefined
  coins: number
  onInvest: (sector: string) => void
  onBuild: (ext: string) => void
  /** Fornecido somente pelo acesso privado; a flag de lançamento continua independente. */
  onInvestParking?: (expectedStage: EtapaEstacionamento) => void
  // 🏗️ melhorias NOVAS (retrátil, praça, chopp, estação, hotel) SÓ nas carreiras
  // novas (agenciaOn). Carreira antiga nem VÊ — regra nova nunca muda o meio da
  // carreira de ninguém. (O nome vem do Dep. Médico, que era a 1ª obra gateada e
  // saiu do jogo em 12/09 — o prop continua gateando as outras.)
  medicoOn?: boolean
  filial?: { team: string; since: number; earned?: number; loanOut?: { id: string; name: string; pos: string }[]; loanIn?: { id: string; name: string; pos: string }[] } | null
  filialOptions?: string[]
  filialInfo?: { div: string; pos: number } | null
  onBuyFilial?: (team: string) => void
  onSellFilial?: () => void
  filialSale?: { value: number; div: string; titles: number; divBonus: number; titleBonus: number; paid: number }
  mySquad?: { id: string; name: string; pos: string; emprestado?: string }[]
  filialSquad?: { id: string; name: string; pos: string; emprestado?: string }[]
  loanableOutIds?: Set<string>
  loanableInIds?: Set<string>
  onLoanTo?: (cardId: string) => void
  // ⏳ TRAVA DO CONTRATO ACABANDO (18/08): antes de emprestar, a tela pergunta se
  // aquele jogador está com o contrato vencendo. Se estiver, em vez de emprestar
  // direto abre a caixa pra renovar ali mesmo — porque na SAF o contrato sai da
  // janela de renovação e ele nunca mais venceria (era o hack do "esconde na SAF").
  // Sem esta prop, a tela se comporta como sempre.
  loanContratoAviso?: (cardId: string) => { nome: string; pos: string; clube: string; ano: number; jaVenceu: boolean; opcoes: { anos: number; custo: number }[] } | null
  onLoanToRenovando?: (cardId: string, anos: number) => void
  onLoanFrom?: (cardId: string) => void
  onReturnLoan?: (cardId: string) => void // 🏢 traz UM empréstimo de volta na hora
  loanSlots?: number // 🏢 vagas de empréstimo por lado (cresce com a divisão)
  trimNotice?: number | null // 🏢 quantos voltaram sozinhos na última virada por rebaixamento
  onDismissTrimNotice?: () => void
  // 🎟️ LOTAÇÃO (Diego 12/08): clima do PRÓXIMO jogo — só visual/sabor, nunca
  // mexe na bilheteria garantida por temporada (essa é fixa, ver `income`
  // acima). torcidaPct = base (o torcidômetro do clube); chuvaHoje = sorteio
  // determinístico do dia (feito na tela-mãe, por seed+rodada). Sem Camarote,
  // chuva reduz a lotação DESSE jogo; com Camarote, protege.
  torcidaPct?: number
  /** 🧍 divisão do clube — o piso da torcida cresce com ela (TORCIDA_PISO_DIV) */
  divClube?: string
  chuvaHoje?: boolean
}) {
  const [buying, setBuying] = useState(false)
  const [pickOut, setPickOut] = useState(false)
  // ⏳ jogador escolhido pra emprestar que está com o contrato acabando (null = ninguém)
  const [travaCt, setTravaCt] = useState<{ cardId: string; nome: string; pos: string; clube: string; ano: number; jaVenceu: boolean; opcoes: { anos: number; custo: number }[] } | null>(null)
  const [pickIn, setPickIn] = useState(false)
  const [sellingSaf, setSellingSaf] = useState(false)
  const lvl = stadiumLevel(st, bb)
  const seats = stadiumSeats(st)
  const income = stadiumIncome(st)
  // 🧍 A TORCIDA (Diego 16/09). O jogo JÁ calculava este número e nunca mostrava.
  // Motivo de mostrar: medido em `scripts/bilheteria-comeco.mjs`, um investimento
  // de 20 moedas mexe a bilheteria em MENOS DE UMA MOEDA — a pessoa gasta e lê
  // "+0". A torcida, não: o Geral sozinho traz 21.500 lugares, então ela sobe aos
  // MILHARES a cada clique. É o mesmo esforço mostrado por um número que se move.
  // E não é enfeite: é exatamente esta torcida que vira venda de camisa na 🛍️ Loja.
  const torcida = torcidaDoEstadio(st, divClube)
  // o teto da barrinha é a Série A com o estádio cheio (o camarote conta dobrado)
  const torcidaMax = TORCIDA_PISO_DIV.A + seats.max + 16000
  // 🏟️ nome batizado pelo sócio (esc_socios via manto.ts): troca SÓ o texto do
  // título — o desenho do estádio segue intocado e primeiro, como sempre.
  const meuSocio = useMeuSocio()
  const nomeEstadio = meuSocio?.ativo && meuSocio.estadioNome ? meuSocio.estadioNome : null
  // ✏️ sócio batiza o PRÓPRIO estádio aqui mesmo (pedido do Diego 09/08 — sem
  // passar pelo painel). O formzinho abre ABAIXO do desenho (StadiumSvg é
  // sagrado: sempre primeiro). Quem não é sócio não vê nada disso.
  const [structurePage, setStructurePage] = useState<'sectors' | 'extras'>(initialSection??'sectors')
  const [edEstadio, setEdEstadio] = useState(false)
  const [nomeTmp, setNomeTmp] = useState('')
  const [salvandoNome, setSalvandoNome] = useState(false)
  const [erroNome, setErroNome] = useState<string | null>(null)
  // acentos da aba (badge de nível, bilheteria, barras) na cor do tier de apoio
  const perk = myApoioPerk()
  const ACC = perk?.solid ?? GREEN
  const ACCB = perk ? INK : '#14351f'
  // 🏥 lista de melhorias da CARREIRA: sem agenciaOn o médico não existe (nem no
  // % pronto, nem na exigência da SAF — senão save antigo travava em 91%).
  // (o 🏟️ retrátil segue o MESMO gate do médico: só carreiras novas veem/exigem)
  const extras = medicoOn ? STADIUM_EXTRAS : STADIUM_EXTRAS.filter(e => !extraNovaOnly(e.k))
  const projectLayout=!!presidencyView||!!clubPage
  const parkingStages = PRESIDENCY_PARKING_STAGES_RELEASED && !!onInvestParking
  const parking = estacionamentoDoSave(st)
  const totalPieces = STADIUM_SECTORS.length + extras.length
  const prontoPct = Math.round((STADIUM_SECTORS.reduce((a, s) => a + sectorPct(st, s.k) / 100, 0) + extras.reduce((sum,e)=>sum+(parkingStages&&e.k==='estac'&&parking.valid?parking.progress:Number(hasExtra(st,e.k))),0)) / totalPieces * 100)
  return (
    <>
      {clubPage!=='works'&&clubPage!=='business'&&<>
      {/* 🖥️ `ll-est-box` (23/10): no computador da carreira o estádio fica à esquerda e os números ao lado (career-desktop.css) */}
      <div className="ll-est-box" style={{ ...box('#FBF6E9'), padding: 12, marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 6 }}>
          <span style={{ fontWeight: 900, fontSize: 15, textTransform: 'uppercase', ...OSW }}>
            {nomeEstadio ? <>🏟️ {nomeEstadio}</> : nomeReal ? <>🏟️ {nomeReal}</> : lvl.name}
            {meuSocio?.ativo && (
              <button type="button" aria-label={tr('Editar nome do estádio','Edit stadium name')} onClick={() => { setNomeTmp(nomeEstadio ?? ''); setErroNome(null); setEdEstadio(v => !v) }}
                style={{ marginLeft: 7, border: `2px solid ${INK}`, borderRadius: 8, background: '#fff', fontSize: 11, padding: '1px 6px', verticalAlign: 'middle' }}>✏️</button>
            )}
          </span>
          <span style={{ background: ACC, color: '#fff', border: `2px solid ${ACCB}`, borderRadius: 999, padding: '2px 10px', fontSize: 10.5, fontWeight: 900, textTransform: 'uppercase', ...OSW }}>{tr('nível', 'level')} {lvl.n}</span>
        </div>
        {presidencyView ?? (cinematic ? <CareerStadiumView st={st}><StadiumSvg st={st} bb={bb} /></CareerStadiumView> : <StadiumSvg st={st} bb={bb} />)}
        {clubPage==='map'&&atalhos?.(STADIUM_SECTORS.some(s => {
          if (projectLayout ? setorPagoNoProjeto(st, s.k) : sectorPct(st, s.k) >= 100) return false
          if (projectLayout && !podeInvestirNoProjeto(st, s.k)) return false
          return coins >= Math.min(STADIUM_STEP, Math.max(0, s.cost - (st?.inv[s.k] ?? 0)))
        }), prontoPct)}
        {edEstadio && meuSocio?.ativo && (
          <div style={{ border: `2.5px solid ${INK}`, borderRadius: 12, background: '#fff', boxShadow: `2px 2px 0 0 ${INK}`, padding: '9px 10px', marginTop: 8 }}>
            <p style={{ fontWeight: 900, fontSize: 12, ...OSW }}>{bb ? tr('🎫 Batiza tua arena — mimo de sócio', '🎫 Name your arena — member perk') : tr('🎫 Batiza teu estádio — mimo de sócio', '🎫 Name your stadium — member perk')}</p>
            <input value={nomeTmp} maxLength={24} placeholder={tr('Ex.: Caldeirão do Alface', 'E.g.: The Lettuce Cauldron')}
              onChange={e => setNomeTmp(stripEmoji(e.target.value))}
              style={{ width: '100%', border: `2.5px solid ${INK}`, borderRadius: 10, padding: '7px 9px', fontWeight: 900, fontSize: 14, marginTop: 6, background: '#FBF6E9', ...OSW }} />
            <div style={{ display: 'flex', gap: 6, marginTop: 7 }}>
              <button disabled={salvandoNome} onClick={async () => {
                setSalvandoNome(true); setErroNome(null)
                const r = await batizarEstadio(nomeTmp)
                setSalvandoNome(false)
                if (r.ok) setEdEstadio(false)
                else setErroNome(r.erro ?? tr('não deu — tenta de novo', 'didn\'t work — try again'))
              }} style={{ flex: 1, border: `2.5px solid ${INK}`, borderRadius: 10, background: GREEN, color: '#fff', fontWeight: 900, fontSize: 12.5, padding: '7px 0', textTransform: 'uppercase', boxShadow: `2px 2px 0 0 ${INK}`, opacity: salvandoNome ? 0.6 : 1, ...OSW }}>{salvandoNome ? tr('salvando…', 'saving…') : tr('✅ Salvar nome', '✅ Save name')}</button>
              <button onClick={() => setEdEstadio(false)} style={{ border: `2.5px solid ${INK}`, borderRadius: 10, background: '#fff', fontWeight: 900, fontSize: 12.5, padding: '7px 12px', ...OSW }}>{tr('cancelar', 'cancel')}</button>
            </div>
            {erroNome && <p style={{ fontWeight: 800, fontSize: 10.5, color: '#C2452F', marginTop: 5 }}>⚠️ {erroNome}</p>}
            <p style={{ fontWeight: 700, fontSize: 10, color: 'rgba(0,0,0,.5)', marginTop: 5, lineHeight: 1.35 }}>{tr('O nome aparece aqui no clube e na capa do jornal. Apagar tudo e salvar volta ao nome padrão.', 'The name shows here at the club and on the newspaper cover. Clear it and save to go back to the default name.')}</p>
          </div>
        )}
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 8 }}>
          <div><b style={{ fontSize: 23, fontWeight: 900 }}>{seats.now.toLocaleString('pt-BR')}</b> <span style={{ fontSize: 11.5, color: 'rgba(0,0,0,.55)', fontWeight: 800 }}>{clubPage==='map'?tr('lugares construídos','built seats'):<>/ {seats.max.toLocaleString('pt-BR')} {tr('lugares', 'seats')}</>}</span></div>
          <span style={{ background: GOLD, border: `2.5px solid ${INK}`, borderRadius: 999, padding: '4px 11px', fontSize: 12, fontWeight: 900, ...OSW }}>{prontoPct}% {tr('pronto', 'done')}</span>
        </div>
        <InformacoesDoEstadio organized={clubPage==='map'}>
        <div style={{ marginTop: 9, background: '#fff', border: `2.5px solid ${INK}`, borderRadius: 11, padding: '8px 11px' }}>
          <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: .8, textTransform: 'uppercase', color: 'rgba(0,0,0,.55)', ...OSW }}>{tr('🧍 Torcida do clube', '🧍 Club support')}</span>
            <b style={{ fontSize: 19, fontWeight: 900, color: ACC }}>{torcida.toLocaleString('pt-BR')}</b>
          </div>
          <div style={{ height: 11, background: 'rgba(12,12,12,.10)', border: `2px solid ${INK}`, borderRadius: 7, overflow: 'hidden', marginTop: 5 }}>
            <i style={{ display: 'block', height: '100%', width: `${Math.round(torcida / torcidaMax * 100)}%`, background: ACC }} />
          </div>
          <p style={{ fontSize: 9.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '5px 1px 0', lineHeight: 1.35 }}>
            {getLang() === 'en'
              ? <>This is <b>how many people support your club</b> — not how many fit in the {bb ? 'arena' : 'ground'}. It grows two ways: <b>the division you play in</b> and <b>every seat you build</b>. <b>Support is who buys shirts</b> at the 🛍️ Club Store — the more people, the more you sell.</>
              : <>Isto é <b>quanta gente torce pelo seu clube</b> — não é quanta gente cabe {bb ? 'na arena' : 'no estádio'}. Ela cresce de dois jeitos: <b>a divisão em que você joga</b> e <b>cada lugar que você constrói</b>. <b>É a torcida que compra camisa</b> na 🛍️ Loja do Clube — quanto mais gente, mais você vende.</>}</p>
        </div>
        <UnlockBanner k="estadio" tag={tr('🏟️ sistema completo', '🏟️ full system')} title={bb ? tr('Sua arena já rende', 'Your arena already earns') : tr('Seu estádio já rende', 'Your stadium already earns')}>
          {getLang() === 'en' ? <>Every club already sells tickets, even without building ANYTHING — the base of <b>+{STADIUM_BASE} 🪙 per season</b> lands in the till by itself. Each stand you build ADDS on top — and unlocks income per category over at the Agency.</> : <>Todo clube já vende ingresso, mesmo sem construir NADA — a base de <b>+{STADIUM_BASE} 🪙 por temporada</b> cai sozinha no caixa. Cada setor que você constrói SOMA em cima dela — e destrava a renda por categoria lá na Agência.</>}
        </UnlockBanner>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8, background: ACC, color: '#fff', border: `2px solid ${ACCB}`, borderRadius: 10, padding: '7px 11px' }}>
          <span style={{ fontSize: 10.5, fontWeight: 800, letterSpacing: .8, textTransform: 'uppercase', opacity: .92, ...OSW }}>{tr('🎟️ Bilheteria por temporada', '🎟️ Gate money per season')}{medicoOn ? tr(' (potencial)', ' (potential)') : ''}</span>
          <b style={{ fontSize: 17 }}>+{income}</b>
        </div>
        <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '7px 2px 0', lineHeight: 1.35 }}>
          {getLang() === 'en'
            ? (medicoOn
              ? <><b>Guaranteed floor +{STADIUM_BASE}</b>{stadiumBuiltIncome(st) > 0 ? <> · built +{stadiumBuiltIncome(st)}</> : ''} = <b>+{income}</b> if SOLD OUT. 🎟️ You earn as your <b>league position</b> fills the {bb ? 'arena' : 'stadium'}: Top 4 sells out (full income), bottom 4 empties (floor only). The floor never drops.</>
              : <><b>{bb ? 'Arena base' : 'Stadium base'} +{STADIUM_BASE}</b>{stadiumBuiltIncome(st) > 0 ? <> · built +{stadiumBuiltIncome(st)}</> : ''} = <b>+{income}/season</b>. Every club already sells tickets — building <b>adds on top of the base</b>. Lands in the till by itself at the end of each season; a finished upgrade earns forever.</>)
            : medicoOn
            ? <><b>Piso garantido +{STADIUM_BASE}</b>{stadiumBuiltIncome(st) > 0 ? <> · construído +{stadiumBuiltIncome(st)}</> : ''} = <b>+{income}</b> se LOTAR. 🎟️ Você fatura conforme a <b>colocação</b> enche {bb ? 'a arena' : 'o estádio'}: Top 4 lota (renda cheia), {bb ? 'os 4 últimos esvaziam' : 'Z4 esvazia'} (só o piso). O piso nunca cai.</>
            : <><b>{bb ? 'Base da arena' : 'Base do estádio'} +{STADIUM_BASE}</b>{stadiumBuiltIncome(st) > 0 ? <> · construído +{stadiumBuiltIncome(st)}</> : ''} = <b>+{income}/temporada</b>. Todo clube já vende ingresso — construir <b>soma em cima da base</b>. Cai sozinha no caixa ao fim de cada temporada; melhoria pronta rende pra sempre.</>}</p>
        </InformacoesDoEstadio>
      </div>

      {/* 🎟️ LOTAÇÃO (Diego 12/08): só clima do próximo jogo — nunca desconta a
          bilheteria fixa acima. Sem Camarote, chuva esfria o público SÓ desse
          jogo; com Camarote, protege. */}
      <InformacoesDoEstadio organized={clubPage==='map'} label={tr('Público do próximo jogo','Next match attendance')}>
      {torcidaPct != null && (() => {
        // 🐛 CORRIGIDO (relato do jogador Amauri, 12/08): 'camarote' é SETOR (st.inv),
        // não extra — então hasExtra('camarote') dava SEMPRE falso e a chuva punia
        // todo mundo, até com camarote 100%. Agora protege quem tem o Camarote pronto
        // OU a Cobertura (☂️) OU a Cobertura Retrátil — telhado protege da chuva.
        const temCobertura = sectorPct(st, 'camarote') >= 100 || hasExtra(st, 'cober') || hasExtra(st, 'retratil')
        const chuvaAtiva = !!chuvaHoje && !temCobertura
        const estacaoBump = hasExtra(st, 'estacao') ? 8 : 0 // 🚇 acesso fácil: +8% de lotação
        const lotacaoPct = Math.min(100, (chuvaAtiva ? Math.max(20, torcidaPct - 32) : torcidaPct) + estacaoBump)
        const cor = lotacaoPct >= 55 ? '#1B7A3D' : lotacaoPct >= 30 ? '#E8A200' : '#C2452F'
        return (
          <div style={{ ...box('#FBF6E9'), padding: 12, marginBottom: 12 }}>
            <div style={{ fontWeight: 900, fontSize: 12, textTransform: 'uppercase', letterSpacing: .8, color: 'rgba(0,0,0,.6)', marginBottom: 7, ...OSW }}>{tr('🎟️ Lotação do próximo jogo', '🎟️ Next match attendance')}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span style={{ fontSize: 26, lineHeight: 1 }}>{chuvaAtiva ? '🌧️' : chuvaHoje ? '☂️' : '🏟️'}</span>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ height: 10, borderRadius: 6, background: '#e6dcc2', border: `1.5px solid ${INK}`, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${lotacaoPct}%`, background: cor, transition: 'width .35s ease' }} />
                </div>
              </div>
              <span style={{ fontWeight: 900, fontSize: 17, ...OSW }}>{lotacaoPct}%</span>
            </div>
            <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '7px 0 0', lineHeight: 1.4 }}>
              {chuvaAtiva
                ? tr('🌧️ Chuva hoje — sem cobertura, parte da torcida fica em casa. Construa o Camarote ou a Cobertura (☂️) que protege o público na chuva.', '🌧️ Rain today — with no roof, part of the crowd stays home. Build the Box Seats or the Roof (☂️) to shelter the crowd from the rain.')
                : chuvaHoje
                  ? tr('☂️ Chuva lá fora, mas a sua cobertura segura a casa cheia hoje.', '☂️ Raining outside, but your roof keeps the house full today.')
                  : tr('Segue o clima da torcida — nunca mexe na bilheteria garantida por temporada (essa é fixa, ali em cima).', 'Follows the fans\' mood — never touches the guaranteed gate money per season (that one is fixed, up there).')}
            </p>
          </div>
        )
      })()}

      </InformacoesDoEstadio>
      </>}
      {clubPage!=='map'&&clubPage!=='business'&&<>
      {clubPage==='works'&&<div className="clube-obras-intro"><strong>{coins.toLocaleString('pt-BR')} 🪙</strong><p>{tr('Caixa disponível do clube no comando. Cada obra mostra o preço do próximo investimento.','Available balance of the managed club. Each upgrade shows the next investment price.')}</p></div>}
      {cinematic && <nav className="ll32-structure-tabs" aria-label={bb ? 'Obras da arena' : 'Obras do estádio'}><button aria-pressed={structurePage === 'sectors'} onClick={() => setStructurePage('sectors')}>{tr('Setores', 'Stands')}</button><button aria-pressed={structurePage === 'extras'} onClick={() => setStructurePage('extras')}>{tr('Melhorias', 'Upgrades')}</button></nav>}
      <section className={cinematic&&!clubPage ? 'll32-works-grid' : undefined} hidden={cinematic && structurePage !== 'sectors'}>
      <p style={{ fontWeight: 900, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(0,0,0,.5)', margin: '0 2px 8px', ...OSW }}>{tr('🧱 Arquibancadas — investe aos poucos', '🧱 Stands — invest bit by bit')}</p>
      {/* 🌱 O GRAMADO SAIU DAQUI (Diego 16/09). Ele tem ZERO lugares — não é
          arquibancada, e ficava na lista como se fosse. Vai lá pra baixo, junto das
          melhorias, que é onde ele sempre devia ter estado.
          ⚠️ NO DADO ele continua sendo um SETOR (`STADIUM_SECTORS`), de propósito:
          mover de verdade mudaria o `sectorsDone()`, e quem já tinha o gramado pronto
          poderia ver obras RE-TRANCAREM (a Cobertura pede 4 setores, o Hotel pede
          todos). Isto aqui é mudança de LUGAR NA TELA, não de regra — ninguém perde
          progresso nem desbloqueio. */}
      <ObrasDoClube enabled={!!clubPage}>
      {STADIUM_SECTORS.filter(s => s.k !== 'grama').map(s => {
        const p = sectorPct(st, s.k), full = projectLayout ? setorPagoNoProjeto(st,s.k) : p >= 100
        const locked = projectLayout && !podeInvestirNoProjeto(st,s.k)
        // 🐛 CORRIGIDO (relato de jogador, 12/08): Cadeiras (90) e Camarote (150)
        // não são múltiplos de 20 — o ÚLTIMO clique já cobrava só o restante
        // (o reducer sempre fez `Math.min(STADIUM_STEP, custo - investido)`,
        // nunca cobrou 1 moeda a mais que o "custo total"), mas o BOTÃO sempre
        // dizia "+20" mesmo quando ia cobrar menos — parecia que o total ia
        // estourar o custo informado, gerando essa dúvida. Agora o botão mostra
        // o valor REAL do próximo clique, e a trava de "sem grana" usa esse
        // valor (senão travava um clique final barato só por ter menos de 20).
        const investedRaw = st?.inv[s.k] ?? 0
        const stepPay = Math.min(STADIUM_STEP, Math.max(0, s.cost - investedRaw))
        const poor = coins < stepPay
        return (
          <div key={s.k} data-work-done={full||undefined} style={{ ...box('#FBF6E9'), borderRadius: 14, padding: '10px 11px', marginBottom: 9, display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 7 }}>
                <span style={{ fontWeight: 900, fontSize: 14.5, ...OSW }}>{presidencyView && s.k==='camarote' ? tr('Camarotes e 2º andar','Boxes and upper tier') : bb && s.k==='grama' ? tr('🪵 Piso da quadra','🪵 Court floor') : sectorNome(s)}</span>
                <span style={{ fontSize: 11.5, fontWeight: 900, color: '#14512b' }}>{p}%</span>
              </div>
              <div style={{ height: 9, background: '#e6dcc2', border: `1.5px solid ${INK}`, borderRadius: 6, overflow: 'hidden', margin: '5px 0 4px' }}>
                <div style={{ height: '100%', width: `${p}%`, background: full ? GOLD : ACC, transition: 'width .35s ease' }} />
              </div>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.5)' }}>{tr('custo total', 'total cost')} {s.cost} 💰 · {tr('rende', 'earns')} <b style={{ color: ACC }}>+{s.inc}/{tr('temp', 'season')}</b>{typeof torcidaPct === 'number' && torcidaPct < 100 ? <span style={{ opacity: .75 }}> {tr(`(hoje +${Math.floor(s.inc * torcidaPct / 100)} — estádio ${torcidaPct}% cheio)`, `(today +${Math.floor(s.inc * torcidaPct / 100)} — stadium ${torcidaPct}% full)`)}</span> : null}{s.seats > 0 ? <> · {s.seats.toLocaleString('pt-BR')} {tr('lugares', 'seats')}</> : null}</div>
              {!bb&&!full&&<StructurePreview st={st} id={s.k} kind="sector" occupancy={torcidaPct} store={lojaLiberada()}/>}
              {locked&&<p style={{fontSize:11,margin:'4px 0 0'}}>{tr('Conclua Geral, Cadeiras e Visitante para construir o 2º andar.','Finish Terraces, Seats and Away end before the upper tier.')}</p>}
            </div>
            {clubPage&&!full&&<p className="clube-obra-context" data-insuficiente={poor}>{locked?tr('Conclua primeiro o andar inferior.','Complete the lower tier first.'):poor?tr(`Faltam ${stepPay-coins} moedas.`,`You need ${stepPay-coins} more coins.`):tr(`Após investir: ${coins-stepPay} moedas.`,`After investing: ${coins-stepPay} coins.`)}</p>}
            <button onClick={() => !full && !poor && !locked && onInvest(s.k)} disabled={full || poor || locked}
              style={{ flex: 'none', minWidth: 88, border: 'none', borderRadius: 10, padding: '9px 11px', fontWeight: 900, fontSize: 12.5, cursor: full || poor || locked ? 'default' : 'pointer', lineHeight: 1.15, ...OSW, background: full ? GOLD : poor || locked ? '#d9cfb4' : INK, color: full ? INK : poor || locked ? '#7d7358' : '#fff' }}>
              {full ? tr('✅ pronto', '✅ done') : locked ? tr('🔒 1º andar','🔒 Lower tier') : <>{tr('Investir', 'Invest')}<span style={{ display: 'block', fontSize: 9, opacity: .85 }}>+{stepPay} 💰</span></>}
            </button>
          </div>
        )
      })}

      </ObrasDoClube>
      </section>
      <section className={cinematic&&!clubPage ? 'll32-works-grid' : undefined} hidden={cinematic && structurePage !== 'extras'}>
      <p style={{ fontWeight: 900, fontSize: 12, textTransform: 'uppercase', letterSpacing: 1, color: 'rgba(0,0,0,.5)', margin: '14px 2px 8px', ...OSW }}>{tr('✨ Melhorias — pagam e destravam 🔓', '✨ Upgrades — they pay and unlock 🔓')}</p>
      <ObrasDoClube enabled={!!clubPage}>
      {/* 🌱 o GRAMADO mora aqui desde 16/09 (ver o comentário lá em cima) */}
      {(() => {
        const s = STADIUM_SECTORS.find(x => x.k === 'grama')!
        const p = sectorPct(st, s.k), full = p >= 100
        const stepPay = Math.min(STADIUM_STEP, Math.max(0, s.cost - (st?.inv[s.k] ?? 0)))
        const poor = coins < stepPay
        return (
          <div data-work-done={full||undefined} style={{ ...box('#FBF6E9'), borderRadius: 14, padding: '10px 11px', marginBottom: 9, display: 'flex', alignItems: 'center', gap: 11 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 7 }}>
                <span style={{ fontWeight: 900, fontSize: 14.5, ...OSW }}>{bb && s.k==='grama' ? tr('🪵 Piso da quadra','🪵 Court floor') : sectorNome(s)}</span>
                <span style={{ fontSize: 11.5, fontWeight: 900, color: '#14512b' }}>{p}%</span>
              </div>
              <div style={{ height: 9, background: '#e6dcc2', border: `1.5px solid ${INK}`, borderRadius: 6, overflow: 'hidden', margin: '5px 0 4px' }}>
                <div style={{ height: '100%', width: `${p}%`, background: full ? GOLD : ACC, transition: 'width .35s ease' }} />
              </div>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.5)' }}>{tr('custo total', 'total cost')} {s.cost} 💰 · {tr('rende', 'earns')} <b style={{ color: ACC }}>+{s.inc}/{tr('temp', 'season')}</b> · <b>{tr('sem lugares', 'no seats')}</b></div>
              {!bb&&!full&&<StructurePreview st={st} id={s.k} kind="sector" occupancy={torcidaPct} store={lojaLiberada()}/> }
            </div>
            {clubPage&&!full&&<p className="clube-obra-context" data-insuficiente={poor}>{poor?tr(`Faltam ${stepPay-coins} moedas.`,`You need ${stepPay-coins} more coins.`):tr(`Após investir: ${coins-stepPay} moedas.`,`After investing: ${coins-stepPay} coins.`)}</p>}
            <button onClick={() => !full && !poor && onInvest(s.k)} disabled={full || poor}
              style={{ flex: 'none', minWidth: 88, border: 'none', borderRadius: 10, padding: '9px 11px', fontWeight: 900, fontSize: 12.5, cursor: full || poor ? 'default' : 'pointer', lineHeight: 1.15, ...OSW, background: full ? GOLD : poor ? '#d9cfb4' : INK, color: full ? INK : poor ? '#7d7358' : '#fff' }}>
              {full ? tr('✅ pronto', '✅ done') : <>{tr('Investir', 'Invest')}<span style={{ display: 'block', fontSize: 9, opacity: .85 }}>+{stepPay} 💰</span></>}
            </button>
          </div>
        )
      })()}
      {(projectLayout ? extras.flatMap(e=>e.k==='loja'?[e,PAVIMENTACAO_ESTADIO]:[e]) : extras).map(e => {
        if(e.k==='estac'&&parkingStages){
          const unlocked=hasExtra(st,'loja'),poor=!Number.isSafeInteger(coins)||coins<parking.nextCost
          const disabled=!parking.valid||parking.complete||!unlocked||poor
          return <div key={e.k} data-work-done={parking.complete||undefined} data-parking-stage={parking.stage} style={{...box('#FBF6E9'),borderRadius:14,padding:'10px 11px',marginBottom:9,display:'flex',alignItems:'center',gap:11}}>
            <div style={{flex:1,minWidth:0}}>
              <div style={{fontWeight:900,fontSize:14.5,...OSW}}>{extraNome(e)}</div>
              {parking.valid?<>
                <p style={{fontSize:12,fontWeight:900,margin:'4px 0'}}>{tr('Etapa','Stage')} {parking.stage}/4 · {parking.capacity} {tr('vagas','spaces')}</p>
                <div role="progressbar" aria-label={tr('Etapas do estacionamento','Parking stages')} aria-valuemin={0} aria-valuemax={4} aria-valuenow={parking.stage} style={{height:9,background:'#e6dcc2',border:`1.5px solid ${INK}`,borderRadius:6,overflow:'hidden',margin:'5px 0'}}><div style={{height:'100%',width:`${parking.stage*25}%`,background:parking.complete?GOLD:ACC}}/></div>
                <p style={{fontSize:10.5,fontWeight:700,margin:'4px 0',color:'rgba(0,0,0,.65)'}}>{tr('Investido','Invested')} {parking.investment}/{ESTACIONAMENTO_CUSTO_TOTAL} 💰 · {tr('cada etapa abre novas vagas','each stage opens more spaces')}</p>
                <p style={{fontSize:10.5,fontWeight:700,margin:'4px 0',color:'rgba(0,0,0,.65)'}}>{parking.complete?tr('Renda +4/temp · requisito da estação concluído','Income +4/season · station requirement complete'):tr('Renda +4/temp e acesso à compra da estação na etapa 4/4.','Income +4/season and access to the station purchase at stage 4/4.')}</p>
                {!parking.complete&&!unlocked&&<p style={{fontSize:11,margin:'4px 0'}}>{tr('Construa a Loja do Clube para começar.','Build the Club Store to begin.')}</p>}
                {!parking.complete&&unlocked&&poor&&<p style={{fontSize:11,margin:'4px 0'}}>{tr(`São necessárias ${parking.nextCost} moedas para a próxima etapa.`,`The next stage requires ${parking.nextCost} coins.`)}</p>}
                {!bb&&!parking.complete&&unlocked&&<StructurePreview st={st} id="estac" kind="extra" occupancy={torcidaPct} store={lojaLiberada()}/>}
              </>:<p role="status" style={{fontSize:11,margin:'4px 0'}}>{tr('Não foi possível conferir a obra. Reabra a carreira antes de investir.','The construction could not be verified. Reopen your career before investing.')}</p>}
            </div>
            <button type="button" disabled={disabled} onClick={()=>!disabled&&onInvestParking?.(parking.stage)} style={{flex:'none',minWidth:88,border:'none',borderRadius:10,padding:'9px 11px',fontWeight:900,fontSize:12.5,cursor:disabled?'default':'pointer',lineHeight:1.15,...OSW,background:parking.complete?GOLD:disabled?'#d9cfb4':INK,color:parking.complete?INK:disabled?'#7d7358':'#fff'}}>
              {parking.complete?tr('✅ completo','✅ complete'):!parking.valid?tr('Indisponível','Unavailable'):!unlocked?'🔒':<>{tr('Ampliar','Expand')}<span style={{display:'block',fontSize:9,opacity:.85}}>−{parking.nextCost} 💰</span></>}
            </button>
          </div>
        }
        const done = hasExtra(st, e.k), unlocked = projectLayout ? extraLiberadoNoProjeto(st,e.k) : extraUnlocked(st,e.k), poor = coins < e.cost
        // 🛍️ com a LOJA DO CLUBE de verdade ligada (teste fechado), a obra da loja
        // deixa de prometer "+6/temp": ela passou a render pela VENDA DE CAMISAS e
        // pelo patrocínio de material. Ordem do Diego (15/09): *"diz ali que rende 6
        // moedas; agora não renderá mais… pode trocar a info por isso"*.
        // Pra quem não é tester nada muda — o texto e o +6 seguem como sempre.
        const lojaNova = e.k === 'loja' && lojaLiberada()
        const rendeTxt = e.k==='asfalto' ? tr('pavimenta ruas internas, calçadas e acessos','paves internal streets, sidewalks and access routes') : lojaNova
          ? tr('rende com a venda de camisas e o fornecedor de material', 'earns from shirt sales and the kit supplier')
          : null
        return (
          <div key={e.k} data-work-done={done||undefined} style={{ ...box('#FBF6E9'), borderRadius: 14, padding: '10px 11px', marginBottom: 9, display: 'flex', alignItems: 'center', gap: 11, opacity: done || unlocked ? 1 : .55, borderStyle: done || unlocked ? 'solid' : 'dashed', boxShadow: done || unlocked ? `4px 4px 0 0 ${INK}` : 'none' }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontWeight: 900, fontSize: 14.5, ...OSW }}>{e.k==='asfalto' ? tr('🛣️ Ruas internas e calçadas','🛣️ Internal streets and sidewalks') : extraNome(e)}</div>
              <div style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.5)', marginTop: 2 }}>
                {/* 🏥 melhoria SEM renda (perk): mostra o benefício, nunca "+0/temp" */}
                {/* 💡 A RENDA E A GRAÇA APARECEM JUNTAS (Diego 16/09). ⚠️ ANTES o
                    `perk` SUBSTITUÍA a renda — e isso acontecia justo com as CINCO
                    melhorias que mais rendem: Retrátil (+10), Hotel (+9), Praça (+7),
                    Choperia (+6) e Estação (+5). A pessoa comparava o Estacionamento
                    ("rende +4/temp") com a Praça ("o food court do estádio") e achava
                    que a Praça era enfeite, quando ela rende quase o dobro.
                    E a OBRA TRANCADA passou a mostrar preço e renda também: sem isso
                    não dava pra planejar pra que obra juntar dinheiro. */}
                {done ? <b style={{ color: ACC }}>{rendeTxt ?? tr(`rendendo +${e.inc}/temp`, `earning +${e.inc}/season`)}{extraPerk(e) ? <span style={{ fontWeight: 700, color: 'rgba(0,0,0,.5)' }}> · {extraPerk(e)}</span> : null}</b>
                  : unlocked ? <>{tr('custa', 'costs')} {e.cost} 💰 · <b style={{ color: ACC }}>{rendeTxt ?? tr(`rende +${e.inc}/temp`, `earns +${e.inc}/season`)}</b>{extraPerk(e) ? <> · {extraPerk(e)}</> : null}</>
                  : <>{tr('🔒 destrava com:', '🔒 unlocks with:')} <b style={{ color: '#9a4b00' }}>{projectLayout ? requisitoExtraNoProjeto(e.k,getLang()==='en')??extraReq(e) : extraReq(e)}</b> · {tr('custaria', 'would cost')} {e.cost} 💰 · {rendeTxt??tr(`renderia +${e.inc}/temp`, `would earn +${e.inc}/season`)}{extraPerk(e) ? <> · {extraPerk(e)}</> : null}</>}
              </div>
              {!bb&&!done&&<StructurePreview st={st} id={e.k} kind="extra" occupancy={torcidaPct} store={lojaLiberada()}/>}
            </div>
            {clubPage&&!done&&unlocked&&<p className="clube-obra-context" data-insuficiente={poor}>{poor?tr(`Faltam ${e.cost-coins} moedas.`,`You need ${e.cost-coins} more coins.`):tr(`Após construir: ${coins-e.cost} moedas.`,`After building: ${coins-e.cost} coins.`)}</p>}
            <button onClick={() => !done && unlocked && !poor && onBuild(e.k)} disabled={done || !unlocked || poor}
              style={{ flex: 'none', minWidth: 88, border: 'none', borderRadius: 10, padding: '9px 11px', fontWeight: 900, fontSize: 12.5, cursor: !done && unlocked && !poor ? 'pointer' : 'default', lineHeight: 1.15, ...OSW, background: done ? GOLD : (!unlocked || poor) ? '#d9cfb4' : INK, color: done ? INK : (!unlocked || poor) ? '#7d7358' : '#fff' }}>
              {done ? tr('✅ feito', '✅ built') : !unlocked ? '🔒' : <>{tr('Construir', 'Build')}<span style={{ display: 'block', fontSize: 9, opacity: .85 }}>−{e.cost} 💰</span></>}
            </button>
          </div>
        )
      })}
      </ObrasDoClube>
      </section>
      {museumImprovement}
      </>}
      {clubPage!=='map'&&clubPage!=='works'&&<>
      {onBuyFilial && (() => {
        // 🔐 a SAF EXIGE login (direitos ligados à conta). Antes, sem login a seção
        // SUMIA — e o jogador não entendia (ele só via a SAF "desaparecer"). Agora
        // ela SEMPRE aparece: sem login, fica apagada com "faça login" (a sessão
        // pode ter expirado mesmo pra quem já jogou online). Só some se não for solo.
        const logged = !!loggedEmail()
        const allDone = STADIUM_SECTORS.every(x => sectorPct(st, x.k) >= 100) && extras.every(e => hasExtra(st, e.k))
        const precoSaf = saf2?.precoSaf ?? 2000
        const canBuy = logged && allDone && coins >= precoSaf
        const regras = saf2 ? <Saf2Regras semComando={saf2.semComando} /> : getLang() === 'en' ? (
          <ul style={{ margin: '7px 0 0', paddingLeft: 16, fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.7)', lineHeight: 1.55 }}>
            <li>💰 The SAF costs <b>2,000</b> · one-off purchase · the rights are yours <b>forever in this career</b> (no selling, no swapping)</li>
            <li>🏆 Entitled to <b>50% of campaign profits</b> (title and promotion) — they land in your till at the turn of the season</li>
            <li>📉 <b>Relegation hurts</b>: 50% of the relegation fine comes out of YOUR till</li>
            <li>🙅 <b>Nothing</b> from the club\'s buying/selling profits on the market — campaign only</li>
            <li>⚖️ The SAF club <b>never bids in your auction</b>: a life of its own, up and down on merit</li>
            <li>📈 Does it get promoted? Your cut grows with it (higher-division prizes pay more)</li>
            <li>🔄 <b>Loans grow with the division</b> (lending AND borrowing): Série D <b>1</b> · C <b>2</b> · B <b>3</b> · A <b>4</b> per side. <b>They carry over</b> from one season to the next — bring them back whenever you like. Only the <b>surplus</b> returns by itself if you go down a division</li>
            <li>👥 Borrowing takes your squad past 22 — <b>up to 26 in Série A</b></li>
          </ul>
        ) : (
          <ul style={{ margin: '7px 0 0', paddingLeft: 16, fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.7)', lineHeight: 1.55 }}>
            <li>💰 A SAF custa <b>2.000</b> · compra única · os direitos são seus <b>pra sempre nesta carreira</b> (não vende, não troca)</li>
            <li>🏆 Direito a <b>50% dos lucros de campanha</b> (título e acesso) — caem no seu caixa na virada da temporada</li>
            <li>📉 <b>Queda dói</b>: 50% da multa de rebaixamento sai do SEU caixa</li>
            <li>🙅 <b>Nada</b> dos lucros de compra/venda do clube no mercado — só campanha</li>
            <li>⚖️ O clube da SAF <b>nunca disputa seu leilão</b>: vida própria, sobe e desce por mérito</li>
            <li>📈 Ela sobe de série? Sua comissão cresce junto (prêmio de série alta paga mais)</li>
            <li>🔄 <b>Empréstimos crescem com a divisão</b> (emprestar E pegar): Série D <b>1</b> · C <b>2</b> · B <b>3</b> · A <b>4</b> por lado. <b>Ficam valendo</b> de uma temporada pra outra — traga de volta quando quiser. Só volta sozinho o <b>excedente</b> se você cair de divisão</li>
            <li>👥 Pegando emprestado, seu elenco passa de 22 — <b>até 26 na Série A</b></li>
          </ul>
        )
        if (filial) {
          return (
          <div style={{ ...box('#FFF6DE'), borderRadius: 14, padding: '11px 12px', marginTop: 14 }}>
            <UnlockBanner k="saf" tag={tr('🏢 sistema completo', '🏢 full system')} title={tr('Você comprou a SAF', 'You bought the SAF')}>
              {getLang() === 'en' ? <>It\'s a Série D club that becomes YOURS: its own till and squad, but <b>50% of what it earns (or loses) lands in your till too.</b> It loans players both ways and unlocks the <b>👑 Legend</b> category over at the Agency (+6 🪙 per card).</> : <>É um clube da Série D que passa a ser SEU: caixa e elenco próprios, mas <b>50% do que ela ganha (ou perde) cai no seu caixa também.</b> Ela empresta jogadores pros dois lados e destrava a categoria <b>👑 Lenda</b> lá na Agência (+6 🪙 por carta).</>}
            </UnlockBanner>
            <p style={{ fontWeight: 900, fontSize: 14.5, margin: 0, ...OSW }}>{tr('💼 SUA SAF', '💼 YOUR SAF')}</p>
            <p style={{ fontWeight: 900, fontSize: 13, margin: '5px 0 2px', ...OSW }}>⚽ {filial.team}{filialInfo ? <span style={{ fontWeight: 700, fontSize: 10.5, color: 'rgba(0,0,0,.55)' }}> · Série {filialInfo.div} · {ordinal(filialInfo.pos)}</span> : null}</p>
            <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: 0 }}>{tr(`Dono da SAF desde a T${filial.since} · direito a 50% dos lucros de campanha (título/acesso rende; queda desconta)`, `SAF owner since S${filial.since} · entitled to 50% of campaign profits (title/promotion pays; relegation deducts)`)}</p>
            <p style={{ fontSize: 11.5, fontWeight: 900, color: (filial.earned ?? 0) >= 0 ? GREEN : '#B23B2E', margin: '4px 0 0', ...OSW }}>{tr('💼 Comissões acumuladas:', '💼 Commissions so far:')} {(filial.earned ?? 0) >= 0 ? '+' : ''}{filial.earned ?? 0} 🪙</p>

            {/* 🔄 JANELA DE EMPRÉSTIMO — propriedade nunca muda; agora o empréstimo PERSISTE */}
            <div style={{ marginTop: 10, borderTop: '2px dashed rgba(0,0,0,.15)', paddingTop: 9 }}>
              <p style={{ fontWeight: 900, fontSize: 12, margin: '0 0 2px', ...OSW }}>{tr('🔄 Janela de empréstimo', '🔄 Loan window')}</p>
              {saf2 ? <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '0 0 7px' }}>{tr(`Até ${loanSlots} por lado nesta divisão (D 1 · C 2 · B 3 · A 4)`, `Up to ${loanSlots} per side in this division (D 1 · C 2 · B 3 · A 4)`)} · {saf2LoanSub()}</p> : <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '0 0 7px' }}>{getLang() === 'en' ? <>Up to <b>{loanSlots}</b> {loanSlots === 1 ? 'player' : 'players'} per side in this division · grows with promotion (D 1 · C 2 · B 3 · A 4) · <b>stays until you bring them back</b> (doesn\'t vanish at the turn of the season)</> : <>Até <b>{loanSlots}</b> {loanSlots === 1 ? 'jogador' : 'jogadores'} por lado nesta divisão · cresce ao acessar (D 1 · C 2 · B 3 · A 4) · <b>fica valendo até você trazer de volta</b> (não some sozinho na virada)</>}</p>}
              {saf2?.loanLock && <p style={{ fontSize: 10.5, fontWeight: 800, background: '#FDE9C8', border: `2px solid ${INK}`, borderRadius: 9, padding: '6px 9px', margin: '0 0 7px', lineHeight: 1.4 }}>🔒 {saf2.loanLock}</p>}

              {/* 🏢 aviso: rebaixou e perdeu vaga → alguns voltaram sozinhos */}
              {!saf2 && (trimNotice ?? 0) > 0 && (
                <div style={{ background: '#FDE9C8', border: `2px solid ${INK}`, borderRadius: 9, padding: '7px 9px', marginBottom: 7, fontSize: 10.5, fontWeight: 800, lineHeight: 1.4, position: 'relative' }}>
                  {getLang() === 'en' ? <>⚠️ You went down a division and the SAF lost a slot: <b>{trimNotice}</b> {trimNotice === 1 ? 'loan went' : 'loans went'} back by themselves. The rest still stands.</> : <>⚠️ Você caiu de divisão e a SAF perdeu vaga: <b>{trimNotice}</b> {trimNotice === 1 ? 'empréstimo voltou' : 'empréstimos voltaram'} sozinho pro lugar. O resto continua valendo.</>}
                  {onDismissTrimNotice && (
                    <button onClick={onDismissTrimNotice} aria-label="Ok" style={{ position: 'absolute', top: 2, right: 5, background: 'transparent', border: 'none', fontSize: 15, fontWeight: 900, lineHeight: 1, cursor: 'pointer', padding: '2px 4px' }}>×</button>
                  )}
                </div>
              )}

              {/* empresta PRA SAF (várias vagas conforme a divisão) */}
              {(filial.loanOut ?? []).map(lo => (
                <div key={lo.id} style={{ background: '#fff', border: `2px solid ${INK}`, borderRadius: 9, padding: '6px 9px', marginBottom: 6, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ flex: 1, minWidth: 0 }}>📤 <b>{lo.name}</b> ({lo.pos}) {tr('jogando na SAF', 'playing at the SAF')}</span>
                  {onReturnLoan && (
                    <button onClick={() => onReturnLoan(lo.id)} style={{ flex: 'none', border: `1.5px solid ${INK}`, borderRadius: 7, padding: '4px 8px', fontWeight: 900, fontSize: 10, ...OSW, background: GOLD, color: INK, cursor: 'pointer' }}>{tr('↩️ trazer de volta', '↩️ bring back')}</button>
                  )}
                </div>
              ))}
              {(filial.loanOut ?? []).length < loanSlots && onLoanTo && (mySquad?.length ?? 0) > 0 ? (
                <div style={{ marginBottom: 6 }}>
                  <button onClick={() => setPickOut(o => !o)} style={{ border: `2px solid ${INK}`, borderRadius: 9, padding: '7px 10px', fontWeight: 900, fontSize: 11, ...OSW, background: '#fff', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
                    📤 {pickOut ? '▾' : '▸'} {tr('Emprestar um jogador pra SAF', 'Loan a player to the SAF')} <span style={{ opacity: .55 }}>({(filial.loanOut ?? []).length}/{loanSlots})</span>
                  </button>
                  {pickOut && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 5, maxHeight: 160, overflowY: 'auto' }}>
                      {/* ninguém elegível: explica o PORQUÊ (antes abria vazio e parecia bug) */}
                      {(mySquad ?? []).filter(c => loanableOutIds?.has(c.id)).length === 0 && (
                        <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: 0, padding: '4px 2px', lineHeight: 1.35 }}>{getLang() === 'en' ? <>🔒 Nobody available right now: loaning out can\'t leave your <b>starting XI short</b> in any position. Sign reserves (or bring someone back) and try again.</> : <>🔒 Ninguém disponível agora: emprestar não pode deixar seu <b>time titular incompleto</b> em nenhuma posição. Contrate reservas (ou traga alguém de volta) e tente de novo.</>}</p>
                      )}
                      {(mySquad ?? []).filter(c => loanableOutIds?.has(c.id)).map(c => (
                        <button key={c.id} onClick={() => {
                          // ⏳ contrato acabando? não empresta direto — abre a caixa
                          // pra decidir (renovar agora ou deixar no elenco).
                          const av = loanContratoAviso?.(c.id)
                          if (av) { setTravaCt({ cardId: c.id, ...av }); setPickOut(false); return }
                          onLoanTo(c.id); setPickOut(false)
                        }}
                          style={{ display: 'flex', justifyContent: 'space-between', border: '1.5px solid rgba(0,0,0,.25)', borderRadius: 7, padding: '5px 8px', fontSize: 10.5, fontWeight: 700, background: '#fff', cursor: 'pointer' }}>
                          <span>{c.name}</span><span style={{ opacity: .5 }}>{LOAN_POS[c.pos] ?? c.pos}</span>
                        </button>
                      ))}
                      {(mySquad ?? []).filter(c => loanableOutIds?.has(c.id)).length === 0 && (
                        <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.45)', margin: '2px 0' }}>{tr('Nenhum jogador sobra sem abrir buraco no seu titular agora.', 'No player can go without opening a hole in your XI right now.')}</p>
                      )}
                    </div>
                  )}
                </div>
              ) : null}

              {/* ⏳🏢 CAIRA DA TRAVA: o técnico escolheu emprestar alguém com o contrato
                  acabando. Em vez de só barrar, resolve aqui: renova e empresta num
                  toque, ou deixa no elenco pra decidir na janela de contratos.
                  (Mockup aprovado pelo Diego 18/08.) */}
              {travaCt && (
                <div style={{ border: `2.5px solid ${INK}`, borderRadius: 12, padding: 11, marginBottom: 8, background: '#FCFBF4', boxShadow: `2px 2px 0 ${INK}` }}>
                  <span style={{ display: 'inline-block', ...OSW, fontWeight: 900, fontSize: 10, background: '#C2452F', color: '#fff', borderRadius: 999, padding: '2px 9px', marginBottom: 7 }}>{tr('⏳ Contrato', '⏳ Contract')} {travaCt.jaVenceu ? tr('encerrado', 'ended') : tr('acabando', 'ending')}</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 2 }}>
                    <span style={{ ...OSW, fontWeight: 900, fontSize: 9.5, background: INK, color: '#fff', borderRadius: 5, padding: '2px 6px' }}>{travaCt.pos}</span>
                    <span style={{ ...OSW, fontWeight: 900, fontSize: 15 }}>{travaCt.nome}</span>
                  </div>
                  <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '0 0 9px' }}>{travaCt.clube} · {travaCt.ano} — {travaCt.jaVenceu ? tr('contrato já encerrou', 'contract already ended') : tr('contrato vence no fim desta temporada', 'contract expires at the end of this season')}</p>
                  <div style={{ border: `2.5px solid ${INK}`, borderRadius: 10, background: '#FFF3CF', padding: '9px 10px', marginBottom: 9 }}>
                    <p style={{ fontSize: 11, fontWeight: 700, lineHeight: 1.5, margin: 0 }}>{getLang() === 'en' ? <>At the SAF his contract <b>doesn\'t run</b> — he disappears from your renewal window and you no longer decide anything about him. To loan him, <b>renew first</b>.</> : <>Na SAF o contrato dele <b>não corre</b> — some da sua janela de renovação e você não decide mais nada sobre ele. Pra emprestar, <b>renove antes</b>.</>}</p>
                  </div>
                  <div style={{ display: 'flex', gap: 6, marginBottom: 6 }}>
                    {travaCt.opcoes.map(o => (
                      <button key={o.anos} onClick={() => { onLoanToRenovando?.(travaCt.cardId, o.anos); setTravaCt(null) }}
                        style={{ flex: 1, border: `2.5px solid ${INK}`, borderRadius: 10, padding: '8px 4px', ...OSW, fontWeight: 900, fontSize: 12, lineHeight: 1.25, cursor: 'pointer', background: o.anos >= 10 ? GOLD : '#EAF6EE', color: INK }}>
                        {tr('Renovar', 'Renew')} {o.anos} {getLang() === 'en' ? (o.anos > 1 ? 'years' : 'year') : `ano${o.anos > 1 ? 's' : ''}`}<br />{o.custo} 🪙 · {tr('e emprestar', 'and loan')}
                      </button>
                    ))}
                  </div>
                  <button onClick={() => setTravaCt(null)}
                    style={{ width: '100%', border: `2.5px solid ${INK}`, borderRadius: 10, padding: '8px 4px', ...OSW, fontWeight: 900, fontSize: 12.5, background: '#fff', color: INK, cursor: 'pointer' }}>{tr('↩️ Deixar no elenco por enquanto', '↩️ Keep in the squad for now')}</button>
                  <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '8px 0 0', lineHeight: 1.45, textAlign: 'center' }}>{getLang() === 'en' ? <>Kept in the squad, he shows up as usual in the <b>contracts window</b> at the end of the season, with renew or let go.</> : <>Deixando no elenco, ele aparece normal na <b>janela de contratos</b> no fim da temporada, com renovar ou deixar ir.</>}</p>
                </div>
              )}

              {/* pega emprestado DA SAF (várias vagas conforme a divisão) */}
              {(filial.loanIn ?? []).map(li => (
                <div key={li.id} style={{ background: '#fff', border: `2px solid ${INK}`, borderRadius: 9, padding: '6px 9px', marginBottom: 6, fontSize: 11, fontWeight: 800, display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ flex: 1, minWidth: 0 }}>📥 <b>{li.name}</b> ({li.pos}) {tr('jogando com você', 'playing for you')}</span>
                  {onReturnLoan && (
                    <button onClick={() => onReturnLoan(li.id)} style={{ flex: 'none', border: `1.5px solid ${INK}`, borderRadius: 7, padding: '4px 8px', fontWeight: 900, fontSize: 10, ...OSW, background: GOLD, color: INK, cursor: 'pointer' }}>{tr('↩️ devolver pra SAF', '↩️ return to the SAF')}</button>
                  )}
                </div>
              ))}
              {(filial.loanIn ?? []).length < loanSlots && onLoanFrom && (filialSquad?.length ?? 0) > 0 ? (
                <div>
                  <button onClick={() => setPickIn(o => !o)} style={{ border: `2px solid ${INK}`, borderRadius: 9, padding: '7px 10px', fontWeight: 900, fontSize: 11, ...OSW, background: '#fff', width: '100%', textAlign: 'left', cursor: 'pointer' }}>
                    📥 {pickIn ? '▾' : '▸'} {tr('Pegar um jogador da SAF', 'Borrow a player from the SAF')} <span style={{ opacity: .55 }}>({(filial.loanIn ?? []).length}/{loanSlots})</span>
                  </button>
                  {pickIn && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 4, marginTop: 5, maxHeight: 160, overflowY: 'auto' }}>
                      {/* ninguém elegível: a SAF também não pode ficar com o XI dela furado */}
                      {(filialSquad ?? []).filter(c => loanableInIds?.has(c.id)).length === 0 && (
                        <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: 0, padding: '4px 2px', lineHeight: 1.35 }}>{getLang() === 'en' ? <>🔒 Nobody available right now: the SAF needs to keep <b>its own starting XI complete</b>. Tip: loan one of YOUR players to it first — that frees up the position to pull someone from there.</> : <>🔒 Ninguém disponível agora: a SAF precisa manter o <b>time titular dela completo</b>. Dica: empreste um jogador SEU pra ela primeiro — aí abre folga na posição pra puxar alguém de lá.</>}</p>
                      )}
                      {(filialSquad ?? []).filter(c => loanableInIds?.has(c.id)).map(c => (
                        <button key={c.id} onClick={() => { onLoanFrom(c.id); setPickIn(false) }}
                          style={{ display: 'flex', justifyContent: 'space-between', border: '1.5px solid rgba(0,0,0,.25)', borderRadius: 7, padding: '5px 8px', fontSize: 10.5, fontWeight: 700, background: '#fff', cursor: 'pointer' }}>
                          <span>{c.name}</span><span style={{ opacity: .5 }}>{LOAN_POS[c.pos] ?? c.pos}</span>
                        </button>
                      ))}
                      {(filialSquad ?? []).filter(c => loanableInIds?.has(c.id)).length === 0 && (
                        <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.45)', margin: '2px 0' }}>{tr('A SAF não tem ninguém sobrando pra emprestar agora.', 'The SAF has nobody spare to loan right now.')}</p>
                      )}
                    </div>
                  )}
                </div>
              ) : null}
            </div>
            {regras}
            {saf2?.painel}

            {/* 💸 VENDER A SAF — valor progressivo (divisão + títulos), com o porquê */}
            {onSellFilial && filialSale && (
              <div style={{ marginTop: 11, borderTop: '2px dashed rgba(0,0,0,.15)', paddingTop: 10 }}>
                {!sellingSaf ? (
                  <button onClick={() => setSellingSaf(true)}
                    style={{ width: '100%', border: `2px solid ${INK}`, borderRadius: 10, padding: '9px 0', fontWeight: 900, fontSize: 12.5, ...OSW, background: '#fff', color: INK, cursor: 'pointer' }}>
                    {tr('💸 Vender a SAF · vale', '💸 Sell the SAF · worth')} <b style={{ color: GREEN }}>{filialSale.value}</b> 🪙 {tr('agora', 'now')}
                  </button>
                ) : (
                  <div style={{ background: '#fff', border: `2.5px solid ${INK}`, borderRadius: 12, boxShadow: `2px 2px 0 0 ${INK}`, padding: '11px 12px' }}>
                    <p style={{ ...OSW, fontWeight: 900, fontSize: 14, margin: '0 0 2px' }}>{tr('💼 Vender a SAF', '💼 Sell the SAF')} · {filial.team}</p>
                    <p style={{ ...OSW, fontWeight: 900, fontSize: 20, color: GREEN, margin: '2px 0 8px' }}>{tr('💰 Você recebe agora:', '💰 You receive now:')} {filialSale.value} 🪙</p>
                    <p style={{ fontSize: 9.5, fontWeight: 900, letterSpacing: .6, textTransform: 'uppercase', color: 'rgba(0,0,0,.45)', margin: '0 0 4px' }}>{tr('Como calculamos', 'How we work it out')}</p>
                    <div style={{ fontSize: 11.5, fontWeight: 700, color: '#5a5647', lineHeight: 1.7 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>• {tr('Base', 'Base')}</span><span>+1.000</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>• {filialSale.div === 'V' ? 'Várzea' : `Série ${filialSale.div}`} {tr('(divisão atual)', '(current division)')}</span><span>+{filialSale.divBonus}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>• {filialSale.titles} {getLang() === 'en' ? (filialSale.titles === 1 ? 'SAF title' : 'SAF titles') : `${filialSale.titles === 1 ? 'título' : 'títulos'} da SAF`} (+250 {tr('cada', 'each')})</span><span>+{filialSale.titleBonus}</span></div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', borderTop: '1px solid rgba(0,0,0,.15)', marginTop: 3, paddingTop: 3, fontWeight: 900, color: INK }}><span>Total</span><span>{filialSale.value} 🪙{filialSale.value >= 2500 ? tr(' (teto)', ' (cap)') : ''}</span></div>
                    </div>
                    <p style={{ fontSize: 11, fontWeight: 800, margin: '7px 0 0', color: filialSale.value - filialSale.paid >= 0 ? GREEN : '#B23B2E' }}>
                      {tr('Você pagou', 'You paid')} {filialSale.paid} → {filialSale.value - filialSale.paid >= 0 ? tr(`lucro de +${filialSale.value - filialSale.paid} 📈`, `profit of +${filialSale.value - filialSale.paid} 📈`) : tr(`prejuízo de −${filialSale.paid - filialSale.value} 📉`, `loss of −${filialSale.paid - filialSale.value} 📉`)}
                    </p>
                    <p style={{ fontSize: 10, fontWeight: 700, color: 'rgba(0,0,0,.5)', margin: '6px 0 9px' }}>{tr('⚠️ Empréstimos ativos voltam na hora. Depois de vender, dá pra comprar outra SAF.', '⚠️ Active loans come back immediately. After selling, you can buy another SAF.')}</p>
                    <div style={{ display: 'flex', gap: 7 }}>
                      <button onClick={() => setSellingSaf(false)} style={{ flex: 1, border: `2px solid ${INK}`, borderRadius: 10, padding: '9px 0', fontWeight: 900, fontSize: 12, ...OSW, background: '#fff', color: INK, cursor: 'pointer' }}>{tr('Cancelar', 'Cancel')}</button>
                      <button onClick={() => { if (window.confirm(tr(`Vender a SAF do ${filial.team} por ${filialSale.value} 🪙?`, `Sell the ${filial.team} SAF for ${filialSale.value} 🪙?`))) { onSellFilial(); setSellingSaf(false) } }} style={{ flex: 1.4, border: `2px solid ${INK}`, borderRadius: 10, padding: '9px 0', fontWeight: 900, fontSize: 12.5, ...OSW, background: GREEN, color: '#fff', boxShadow: `2px 2px 0 0 ${INK}`, cursor: 'pointer' }}>{tr('Vender', 'Sell')} · +{filialSale.value} 🪙</button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          )
        }
        return (
          <div style={{ ...box('#FBF6E9'), borderRadius: 14, padding: '11px 12px', marginTop: 14, opacity: (allDone && logged) ? 1 : .6, borderStyle: (allDone && logged) ? 'solid' : 'dashed', boxShadow: (allDone && logged) ? `4px 4px 0 0 ${INK}` : 'none' }}>
            <p style={{ fontWeight: 900, fontSize: 14.5, margin: 0, ...OSW }}>{tr('💼 COMPRAR UMA SAF', '💼 BUY A SAF')}</p>
            <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '3px 0 6px' }}>
              {getLang() === 'en' ? (!logged
                ? <>🔒 <b style={{ color: '#9a4b00' }}>Log in</b> (or log in again — your session may have dropped) to buy the SAF. Your career progress stays saved to the account.</>
                : allDone
                ? <>Buy the <b>SAF of a Série D club</b> and become its owner: you acquire the right to <b>50% of its campaign profits</b> (and take on half the loss on relegation). The club keeps playing on its own — no auction against you. And you <b>loan and borrow players</b> from it: <b>more slots as you climb divisions</b> (D 1 · C 2 · B 3 · A 4).</>
                : <>🔒 unlocks with: <b style={{ color: '#9a4b00' }}>Stadium 100% complete</b> (stands + upgrades) · the SAF costs {fmtN(precoSaf, 'en')} 💰</>) : !logged
                ? <>🔒 <b style={{ color: '#9a4b00' }}>Faça login</b> (ou entre de novo — sua sessão pode ter caído) pra comprar a SAF. Seu progresso da carreira fica salvo na conta.</>
                : allDone
                ? <>Compre a <b>SAF de um clube da Série D</b> e vire dono: você adquire o direito a <b>50% dos lucros de campanha</b> dele (e assume metade do prejuízo na queda). O clube segue jogando por conta própria — sem leilão contra você. E você <b>empresta e pega jogadores</b> dele: <b>+vagas conforme você sobe de série</b> (D 1 · C 2 · B 3 · A 4).</>
                : <>🔒 destrava com: <b style={{ color: '#9a4b00' }}>Estádio 100% completo</b> (setores + melhorias) · a SAF custa {fmtN(precoSaf, 'pt')} 💰</>}
            </p>
            {logged && allDone && regras}
            {logged && allDone && <div style={{ height: 7 }} />}
            {logged && allDone && !buying && saf2?.buyLock && (
              <p style={{ fontSize: 10.5, fontWeight: 800, background: '#FDE9C8', border: `2px solid ${INK}`, borderRadius: 9, padding: '7px 9px', margin: 0, lineHeight: 1.4 }}>🔒 {saf2.buyLock}{saf2.buyLockExtra ? <> {saf2.buyLockExtra}</> : null}</p>
            )}
            {logged && allDone && !buying && !saf2?.buyLock && (
              <button onClick={() => canBuy && setBuying(true)} disabled={!canBuy}
                style={{ width: '100%', border: 'none', borderRadius: 10, padding: '10px 0', fontWeight: 900, fontSize: 13.5, ...OSW, background: canBuy ? INK : '#d9cfb4', color: canBuy ? '#fff' : '#7d7358', cursor: canBuy ? 'pointer' : 'default' }}>
                {canBuy ? tr(`💼 Comprar a SAF de um clube · −${fmtN(precoSaf, 'pt')} 💰`, `💼 Buy a club's SAF · −${fmtN(precoSaf, 'en')} 💰`) : tr(`Junte ${fmtN(precoSaf, 'pt')} 💰 (tem ${coins})`, `Save up ${fmtN(precoSaf, 'en')} 💰 (you have ${coins})`)}
              </button>
            )}
            {logged && allDone && buying && (
              <div>
                <p style={{ fontSize: 11, fontWeight: 900, margin: '2px 0 6px', ...OSW }}>{tr('Escolha o clube (Série D atual):', 'Pick the club (current Série D):')}</p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6 }}>
                  {(filialOptions ?? []).map(t => (
                    <button key={t} onClick={() => { if (window.confirm(saf2 ? tr(`Comprar a SAF do ${t} por ${fmtN(precoSaf, 'pt')} 💰? O bot continua no comando dela; você é o sócio.`, `Buy the ${t} SAF for ${fmtN(precoSaf, 'en')} 💰? The bot stays in charge; you are the partner.`) : tr(`Comprar a SAF do ${t} por ${fmtN(precoSaf, 'pt')} 💰? Você vira dono dos direitos dele pra sempre nesta carreira.`, `Buy the ${t} SAF for ${fmtN(precoSaf, 'en')} 💰? You own its rights forever in this career.`))) { onBuyFilial(t); setBuying(false) } }}
                      style={{ border: `2px solid ${INK}`, borderRadius: 9, padding: '8px 4px', fontWeight: 900, fontSize: 11, ...OSW, background: '#fff', cursor: 'pointer', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{t}</button>
                  ))}
                </div>
                <button onClick={() => setBuying(false)} style={{ width: '100%', marginTop: 7, background: 'transparent', border: 'none', fontWeight: 800, fontSize: 11, color: 'rgba(0,0,0,.5)', textDecoration: 'underline', cursor: 'pointer' }}>{tr('cancelar', 'cancel')}</button>
              </div>
            )}
          </div>
        )
      })()}
      {!clubPage&&<p style={{ textAlign: 'center', fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.45)', margin: '10px 2px 4px' }}>{tr('🏟️ O desenho lá em cima é o teu progresso — cada compra aparece nele.', '🏟️ The drawing up there is your progress — every purchase shows up in it.')}</p>}
      </>}
    </>
  )
}

// ─── 👟 FORNECEDOR DE MATERIAL — irmão do Master, na aba Patrocínio ────────
// O Diego pegou o meu erro (15/09): eu tinha posto o CONTRATO dentro da Loja, e
// ele esperava o contrato aqui, junto do Master e do Pontual. Palavras dele:
// *"ué, não entendi… não era contrato igual tem lá na área de patrocínio Master e
// Pontual? Achei que aqui [na Loja] era só pra ver o visual de como ficou"*.
// Ele tem razão: a Loja é a VITRINE; contrato mora com contrato.
// Então este componente é o espelho do MasterBanner — mesma cena de escritório,
// mesmas classes de CSS, mesmo jeito de escolher e assinar.
function FornPapel({ f, div, sel, onPick }: { f: Fornecedor; div: string; sel: boolean; onPick: () => void }) {
  const ok = fornLiberado(f, div)
  const porTemp = fornPorTemporada(div, f.anos)
  const total = porTemp * f.anos
  return (
    <button onClick={() => ok && onPick()} aria-pressed={sel} disabled={!ok}
      style={{ background: ok ? '#f6efdc' : '#cfc6ae', color: ok ? INK : 'rgba(0,0,0,.5)', border: `3px solid ${sel ? '#7c3aed' : INK}`, outline: sel ? '3px solid #7c3aed' : 'none', outlineOffset: 1, borderRadius: 6, padding: '9px 6px 7px', textAlign: 'center', boxShadow: ok ? `3px 3px 0 ${sel ? INK : 'rgba(0,0,0,.55)'}` : 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: ok ? 'pointer' : 'not-allowed', minHeight: 0, textTransform: 'none', font: 'inherit' }}>
      <span style={{ ...OSW, fontWeight: 600, fontSize: 7.5, letterSpacing: '.08em' }}>{tr('MATERIAL ESPORTIVO', 'KIT SUPPLIER')}</span>
      <span style={{ height: 26, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>{f.simb}</span>
      <span style={{ ...OSW, fontWeight: 700, fontSize: 15, lineHeight: 1.05 }}>{f.nome}</span>
      {ok ? <>
        <span style={{ ...OSW, fontWeight: 700, fontSize: 11, background: INK, color: GOLD, borderRadius: 5, padding: '1px 7px', marginTop: 1 }}>{f.anos} {f.anos > 1 ? tr('TEMPORADAS', 'SEASONS') : tr('TEMPORADA', 'SEASON')}</span>
        <span style={{ ...OSW, fontWeight: 700, fontSize: 24, lineHeight: 1, marginTop: 4 }}>{total} 🪙</span>
        <span style={{ fontSize: 9.5, fontWeight: 600, opacity: .75 }}>{tr('no total', 'in total')}</span>
        <span style={{ ...OSW, fontWeight: 700, fontSize: 12, color: GREEN, marginTop: 2 }}>= +{porTemp} {tr('por temporada', 'per season')}</span>
        <span style={{ ...OSW, fontWeight: 700, fontSize: 10, color: '#7c3aed' }}>+{Math.round(f.loja * 100)}% {tr('na loja', 'on store')}</span>
      </> : <>
        <span style={{ fontSize: 20, marginTop: 6 }}>🔒</span>
        {/* 🔒 a trava diz o porquê E o caminho (regra permanente do Diego) */}
        <span style={{ fontSize: 9.5, fontWeight: 700, lineHeight: 1.3, marginTop: 3 }}>{tr(`só fecha da ${divNome(f.desde)} pra cima`, `only signs from ${divNome(f.desde)} up`)}</span>
      </>}
      <span style={{ alignSelf: 'stretch', borderTop: '1px solid #897b5d', marginTop: 5, paddingTop: 3, fontSize: 8, fontWeight: 500, color: '#62573f' }}>{!ok ? tr('suba de divisão', 'go up a division') : sel ? tr('toque em ASSINAR embaixo', 'tap SIGN below') : tr('toque pra escolher', 'tap to choose')}</span>
    </button>
  )
}
/** a faixa de leitura: contrato de material correndo */
export function FornFaixa({ contrato, seasonNo }: { contrato: FornContrato; seasonNo: number }) {
  const f = fornecedorDe(contrato.fornId)
  const ano = fornAnoAtual(contrato, seasonNo)
  const faltam = contrato.anos - ano
  return (
    <div style={{ background: '#160e08', color: '#f4ecd6', border: `3px solid ${INK}`, borderRadius: 16, boxShadow: `4px 4px 0 ${INK}`, padding: '12px 14px', marginBottom: 12 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <div style={{ minWidth: 0 }}>
          <div style={{ ...OSW, fontWeight: 600, fontSize: 10, letterSpacing: '.08em', color: GOLD }}>👟 {tr('FORNECEDOR DE MATERIAL', 'KIT SUPPLIER')} · {divNome(contrato.div).toUpperCase()}</div>
          <div style={{ ...OSW, fontWeight: 700, fontSize: 20, lineHeight: 1.1, marginTop: 2 }}>{f?.simb} {f?.nome ?? contrato.fornId}</div>
          <div style={{ fontSize: 10.5, fontWeight: 700, opacity: .8, marginTop: 2 }}>
            {tr('temporada', 'season')} {ano} {tr('de', 'of')} {contrato.anos} · {faltam > 0 ? tr(`faltam ${faltam}`, `${faltam} to go`) : tr('última', 'last one')} · +{Math.round(fornBonusLoja(contrato) * 100)}% {tr('nas vendas da loja', 'on store sales')}
          </div>
        </div>
        <div style={{ textAlign: 'right', flex: 'none' }}>
          <div style={{ ...OSW, fontWeight: 700, fontSize: 26, lineHeight: 1, color: GOLD }}>+{fornValor(contrato)}</div>
          <div style={{ fontSize: 9, fontWeight: 700, opacity: .7 }}>{tr('por temporada', 'per season')}</div>
        </div>
      </div>
      <p style={{ fontSize: 10, fontWeight: 700, opacity: .75, margin: '8px 0 0', lineHeight: 1.4 }}>
        {tr(`Fechado na ${divNome(contrato.div)}. O valor é o da divisão onde você assinou e não muda se subir ou cair. Proposta nova só quando acabar.`,
          `Signed in ${divNome(contrato.div)}. The amount is the one from the division where you signed and does not change if you go up or down. New offers only when it ends.`)}
      </p>
    </div>
  )
}
/** os 4 contratos de material, na cena do escritório (igual ao Master) */
export function FornBanner({ div, contrato, seasonNo, seed = 0, temLoja, onPick, cinematic = false, onIrEstrutura, passo }: {
  div: string; contrato?: FornContrato; seasonNo: number; seed?: number; temLoja: boolean
  onPick: (fornId: string) => void; cinematic?: boolean; onIrEstrutura?: () => void; passo?: PassoVirada
}) {
  const [sel, setSel] = useState<string | undefined>(undefined)
  if (fornAtivo(contrato, seasonNo)) return <FornFaixa contrato={contrato} seasonNo={seasonNo} />
  // 🔒 SEM LOJA NÃO HÁ FORNECEDOR (ordem do Diego): marca de material patrocina quem
  // vende camisa. A trava diz o porquê e o caminho, e leva pro lugar de resolver.
  if (!temLoja) return (
    <div style={{ ...box('#fff'), padding: '10px 12px', marginBottom: 12 }}>
      <p style={{ ...OSW, fontWeight: 900, fontSize: 12, margin: 0 }}>👟 {tr('Fornecedor de material', 'Kit supplier')}</p>
      <p style={{ fontSize: 10.5, fontWeight: 700, color: 'rgba(0,0,0,.55)', margin: '2px 0 0', lineHeight: 1.45 }}>
        {tr('Nenhuma marca patrocina quem ainda não vende camisa. Construa a 🛍️ Loja do Clube (2 setores prontos + 80 🪙) e as propostas chegam.',
          'No brand sponsors a club that does not sell shirts yet. Build the 🛍️ Club Store (2 finished stands + 80 🪙) and the offers arrive.')}
      </p>
      {onIrEstrutura && <button onClick={onIrEstrutura} style={{ width: '100%', marginTop: 8, border: `2.5px solid ${INK}`, borderRadius: 11, padding: 8, ...OSW, fontWeight: 900, fontSize: 12, background: GOLD, color: INK, boxShadow: `2px 2px 0 ${INK}`, cursor: 'pointer' }}>{tr('Ir pra 🏗️ Estrutura', 'Go to 🏗️ Facilities')}</button>}
    </div>
  )
  // 🎲 as 4 da vez: sorteadas no andar (veja fornOfertas em loja.ts). A marca que
  // já era dele sai da grade — ela aparece na faixa de RENOVAR, logo acima.
  const ofertas = fornOfertas(div, seed, seasonNo)
  const esc = ofertas.find(f => f.id === sel)
  const porTemp = esc ? fornPorTemporada(div, esc.anos) : 0
  const total = esc ? porTemp * esc.anos : 0
  const grade = <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
    {ofertas.map(f => <FornPapel key={f.id} f={f} div={div} sel={sel === f.id} onPick={() => setSel(f.id)} />)}
  </div>
  const explica = esc
    ? tr(`${total} moedas em ${esc.anos} temporada${esc.anos > 1 ? 's' : ''} = +${porTemp} por temporada, e +${Math.round(esc.loja * 100)}% em tudo que a loja vender. O valor trava na ${divNome(div)}: subiu ou caiu, continua igual até o fim.`,
      `${total} coins over ${esc.anos} season${esc.anos > 1 ? 's' : ''} = +${porTemp} per season, plus +${Math.round(esc.loja * 100)}% on everything the store sells. The amount locks in ${divNome(div)}: up or down, it stays until the end.`)
    : tr('Cada marca oferece o seu prazo. Além da moeda por temporada, ela aumenta TUDO que a sua loja vender — e o valor trava na sua divisão de hoje.',
      'Each brand offers its own term. Beyond the coins per season, it boosts everything your store sells — and the amount locks in at your current division.')
  const btnTxt = esc ? `✍️ ${tr('ASSINAR', 'SIGN')} · ${esc.nome.toUpperCase()} · ${esc.anos} ${esc.anos > 1 ? tr('TEMPORADAS', 'SEASONS') : tr('TEMPORADA', 'SEASON')}` : tr('ESCOLHA UM CONTRATO ACIMA', 'CHOOSE A CONTRACT ABOVE')
  const corpo = <>
    {grade}
    <p style={{ fontSize: 10.5, fontWeight: 700, lineHeight: 1.45, margin: '10px 0 0', color: 'rgba(0,0,0,.7)' }}>{explica}</p>
    <button disabled={!esc} onClick={() => esc && onPick(esc.id)}
      style={{ width: '100%', marginTop: 10, border: `3px solid ${INK}`, borderRadius: 12, padding: '11px 10px', fontWeight: 900, fontSize: 13.5, ...OSW, background: esc ? GOLD : '#cfc6ae', color: esc ? INK : 'rgba(0,0,0,.45)', boxShadow: `3px 3px 0 0 ${INK}`, cursor: esc ? 'pointer' : 'default' }}>{btnTxt}</button>
  </>
  if (cinematic) return (
    <section className="ll29-sponsor ll36-sponsor" aria-label={tr('Fornecedor de material', 'Kit supplier')}>
      <header><PassoPill passo={passo} /><small>{divNome(div).toUpperCase()} · {contrato ? tr('CONTRATO ACABOU', 'CONTRACT ENDED') : tr('PRIMEIRA VEZ', 'FIRST TIME')}</small><h2>{tr('FORNECEDOR DE MATERIAL', 'KIT SUPPLIER')}</h2><p>{tr('Quem veste o seu time. Quatro marcas na mesa — cada uma com o seu prazo.', 'Who kits out your team. Four brands on the desk — each with its own term.')}</p></header>
      <div style={{ padding: '0 14px 12px' }}>{grade}</div>
      <div className="ll36-office"><article className="ll36-paper">
        {esc ? <>
          <small className="ll35-contract-heading">{tr('CONTRATO DE MATERIAL ESPORTIVO', 'KIT SUPPLY CONTRACT')}</small>
          <h3>{esc.simb} {esc.nome}</h3>
          <p>{esc.anos} {esc.anos > 1 ? tr('temporadas', 'seasons') : tr('temporada', 'season')} · {total} {tr('no total', 'in total')} · {divNome(div)}</p>
          <strong>+{porTemp}/{tr('TEMPORADA', 'SEASON')}</strong>
          <span className="ll35-signature">{tr('Assinatura do presidente', 'President\'s signature')}</span>
        </> : <><h3>{tr('Contrato de material', 'Kit contract')}</h3><p>{tr('Escolha uma das quatro marcas acima.', 'Pick one of the four brands above.')}</p></>}
      </article></div>
      <div className="ll29-sponsor-bottom">
        <p>{explica}</p>
        <button disabled={!esc} onClick={() => esc && onPick(esc.id)}>{btnTxt}</button>
        <small>{tr('Soma com o Master e com o Pontual. Proposta nova só quando este acabar.', 'Adds up with the Master and the one-season sponsor. New offers only when this one ends.')}</small>
      </div>
    </section>
  )
  return <div style={{ marginBottom: 12 }}><div style={{ ...box('#fff'), overflow: 'hidden' }}>
    <div style={{ background: 'linear-gradient(150deg,#1b2e1b,#2d6e3b)', padding: '10px 13px', color: '#fff' }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
        <span style={{ ...OSW, fontWeight: 900, fontSize: 14, color: GOLD }}>👟 {tr('FORNECEDOR DE MATERIAL', 'KIT SUPPLIER')}</span>
        <span style={{ fontSize: 8.5, fontWeight: 800, color: 'rgba(255,255,255,.6)', whiteSpace: 'nowrap' }}>{divNome(div).toUpperCase()}</span>
      </div>
      <p style={{ fontSize: 10.5, fontWeight: 700, opacity: .85, margin: '3px 0 0' }}>{tr('Quem veste o seu time. Quatro marcas na mesa.', 'Who kits out your team. Four brands on the desk.')}</p>
    </div>
    <div style={{ padding: '12px 11px 11px' }}>{corpo}</div>
  </div></div>
}
