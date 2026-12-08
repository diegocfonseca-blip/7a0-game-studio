// 🧑‍💼 Presidente 3D (08/12) — catálogo puro: liga as peças do jogo aos arquivos 3D em public/presidente-3d/.
// Regra do Diego: o 3D aparece SÓ na hora de escolher o personagem; no resto do jogo continua a imagem.
// Cada cabeça é cabelo + barba feitos JUNTOS no Tripo (emendar barba de um boneco com cabelo de outro ficou ruim).
// Corpo (r-*.glb) e cabeça (c-*.glb) já saem no mesmo tamanho e posição; o corte é logo abaixo do queixo.
// Peças geradas por scripts/presidente-3d/comprime-glb.mjs a partir da bancada (ver docs/pendencias.md, 08/12).
import type { TomPele } from './presidente-pele'

export const CABELO_3D: Readonly<Record<string, string>> = {
  'none': 'careca',
  'marcelo-2017-hair': '01-marcelo', 'puyol-2010-hair': '02-puyol', 'pirlo-2006-hair': '03-pirlo',
  'ronaldinho-2005-hair': '04-ronaldinho', 'classic-hair': '05-classico', 'neymar-2011-hair': '06-neymar',
  'messi-2023-hair': '07-messi', 'cristiano-2014-hair': '08-cristiano', 'dani-2011-hair': '09-dani-alves',
  'ronaldo-frontal-hair': '10-ronaldo', 'beckham-curtains-hair': '11-beckham', 'maldini-1994-hair': '12-maldini',
  'kaka-2007-hair': '13-kaka', 'maradona-1987-hair': '14-maradona', 'batistuta-1998-hair': '15-batistuta',
  'didi-1958-hair': '16-didi', 'vini-2024-hair': '17-vini', 'valderrama-1988-hair': '18-valderrama',
  'gullit-1988-hair': '19-gullit', 'vozinha-2026-hair': '20-vozinha',
}
export const BARBA_3D: Readonly<Record<string, string>> = {
  'none': 'sem',
  'marcelo-2017-beard': '01-marcelo', 'classic-beard': '02-classica', 'messi-2023-beard': '03-messi',
  'dani-2011-beard': '04-dani-bigode-cavanhaque', 'valderrama-1988-moustache': '05-valderrama-bigode',
  'gullit-1988-moustache': '06-gullit-bigode', 'vozinha-2026-beard': '07-vozinha',
}
/** cabeças que já existem em 3D. As outras ainda esperam o Tripo (créditos) ou foto nova. */
// fora por enquanto (defeito no recorte, volta quando refizer): 02-puyol__05 · 03-pirlo__03 · 03-pirlo__05 · 04-ronaldinho__06 ·
// 04-ronaldinho__07 · 06-neymar__07 · careca__sem (nuca acinzentada)
/** 🟢 08/12 (Diego: "pode publicar p mim e todos já"): o 3D no editor vale pra todo mundo. `false` = só a conta dele. */
export const PRESIDENTE_3D_GERAL = true

export const CABECAS_3D: ReadonlySet<string> = new Set([
  '01-marcelo__03-messi','01-marcelo__04-dani-bigode-cavanhaque','01-marcelo__05-valderrama-bigode','01-marcelo__06-gullit-bigode','01-marcelo__07-vozinha',
  '02-puyol__01-marcelo','02-puyol__02-classica','02-puyol__03-messi','02-puyol__06-gullit-bigode','02-puyol__07-vozinha',
  '03-pirlo__01-marcelo','03-pirlo__02-classica','03-pirlo__04-dani-bigode-cavanhaque','03-pirlo__06-gullit-bigode','03-pirlo__07-vozinha',
  '04-ronaldinho__01-marcelo','04-ronaldinho__02-classica','04-ronaldinho__03-messi','04-ronaldinho__05-valderrama-bigode',
  '05-classico__01-marcelo','05-classico__02-classica','05-classico__03-messi','05-classico__04-dani-bigode-cavanhaque','05-classico__05-valderrama-bigode','05-classico__06-gullit-bigode','05-classico__07-vozinha',
  '06-neymar__01-marcelo','06-neymar__02-classica','06-neymar__03-messi','06-neymar__04-dani-bigode-cavanhaque','06-neymar__05-valderrama-bigode','06-neymar__06-gullit-bigode',
  '07-messi__01-marcelo','07-messi__02-classica','07-messi__03-messi','07-messi__06-gullit-bigode','07-messi__07-vozinha',
  '08-cristiano__01-marcelo','08-cristiano__02-classica','08-cristiano__03-messi','08-cristiano__04-dani-bigode-cavanhaque','08-cristiano__05-valderrama-bigode','08-cristiano__06-gullit-bigode','08-cristiano__07-vozinha',
  '09-dani-alves__01-marcelo','09-dani-alves__02-classica','09-dani-alves__03-messi','09-dani-alves__04-dani-bigode-cavanhaque','09-dani-alves__05-valderrama-bigode','09-dani-alves__06-gullit-bigode',
  'careca__02-classica',
])
/** roupa do jogo → corpo 3D (os nomes antigos do jogo têm arte própria) */
const ROUPA_3D_ALIAS: Readonly<Record<string, string>> = { polo: 'polo-azul', terno: 'terno-verde', social: 'social-branca', casual: 'camiseta-preta', agasalho: 'jaqueta-esportiva' }
export const ROUPAS_3D: ReadonlySet<string> = new Set([
  'astro-rock','astronauta','blazer-classico','blazer-vinho','camiseta-branca','camiseta-preta','cavaleiro-clube','dia-jogo','dono-lua',
  'executivo-futurista','gala-dourada','inverno-estadio','jaqueta-couro','jaqueta-esportiva','jaqueta-metalica','lenda-varzea','magico',
  'magnata-retro','mestre-envelopes','polo-azul','polo-verde','presidente-cibernetico','presidente-motoqueiro','presidente-raiz',
  'professor-varzea','rei-pregao','resenha-domingo','smoking-branco','social-azul','social-branca','streetwear','terno-verde','traje-real',
])
export function cabeca3D(hair: string, beard: string): string | null {
  const c = CABELO_3D[hair], b = BARBA_3D[beard]
  if (!c || !b) return null
  const id = `${c}__${b}`
  return CABECAS_3D.has(id) ? id : null
}
export function roupa3D(outfit: string): string | null {
  const id = ROUPA_3D_ALIAS[outfit] ?? outfit
  return ROUPAS_3D.has(id) ? id : null
}
/** o visual inteiro tem 3D? (sem isso o editor mostra a imagem de sempre) */
export function visual3D(v: { outfit: string; hair: string; beard: string }): { corpo: string; cabeca: string } | null {
  const corpo = roupa3D(v.outfit), cabeca = cabeca3D(v.hair, v.beard)
  return corpo && cabeca ? { corpo, cabeca } : null
}
export const arquivoCorpo3D = (id: string) => `presidente-3d/r-${id}.glb`
export const arquivoCabeca3D = (id: string) => `presidente-3d/c-${id}.glb`
export type Visual3D = { outfit: string; hair: string; beard: string; skinTone?: TomPele }
