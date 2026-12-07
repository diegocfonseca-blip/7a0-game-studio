import type {EscState} from './types'
/** Shared management, without changing rosters, sports or division formats. */
export function carreiraSoloFutebol(s:Pick<EscState,'careerOnline'|'onlineMode'|'sport'|'co2'>):boolean{
 return !!s.careerOnline&&s.onlineMode!=='online'&&s.sport!=='basquete'&&!s.co2
}
/** 🌐 07/12 (Diego: *"tudo que fizemos pro modo carreira deve ser feito tb pro carreira online"*): carreira online (co2) de futebol.
 *  A gestão vale lá também, mas a temporada de início NÃO é decidida por cada aparelho: só o DONO carimba (`preparaGestaoCo2`)
 *  e o carimbo chega nos outros pela foto da virada (`DO_LEILAO` em carreira-online-v2.ts). Sem carimbo = regra antiga. */
export function carreiraOnlineFutebol(s:Pick<EscState,'careerOnline'|'onlineMode'|'sport'|'co2'>):boolean{
 return !!s.co2&&!!s.careerOnline&&s.onlineMode!=='online'&&s.sport!=='basquete'
}
export function gestaoDesde(s:EscState):number|undefined{return s.oficial?s.oficial.economiaDesde:s.careerManagementSince}
export function gestaoAtiva(s:EscState):boolean{return (carreiraSoloFutebol(s)||carreiraOnlineFutebol(s))&&s.seasonNo>=(gestaoDesde(s)??Infinity)}
/** Old seasons finish under their original rules. No retrospective payroll/results. */
export function preparaGestaoCarreira(s:EscState):boolean{
 if(!carreiraSoloFutebol(s)||s.oficial||s.careerManagementSince!=null)return false
 s.careerManagementSince=(s.seasonNo??1)+(s.round>0||s.copaXiSeason===s.seasonNo||Object.values(s.careerCupLive??{}).some(c=>c.season===s.seasonNo)?1:0)
 return true
}

/** 🌐 Carreira online: só o aparelho que COMANDA carimba, ao abrir o leilão de todos (CO2_ABRE_VIRADA), e vale a partir da
 *  PRÓXIMA temporada — a que está começando já teve a janela de contratos de cada um pela regra antiga. Nunca no meio de uma
 *  temporada, nunca muda resultado passado. Idempotente. */
export function preparaGestaoCo2(s:EscState):boolean{
 if(!carreiraOnlineFutebol(s)||!s.co2?.comanda||s.co2.espelho||s.oficial||s.careerManagementSince!=null)return false
 s.careerManagementSince=(s.seasonNo??1)+1
 return true
}

/** Also covers the older offline career, without enabling new Agency rules. */
export function carreiraSemLimite(s:Pick<EscState,'onlineMode'|'sport'|'careerDivision'>):boolean{return s.onlineMode!=='online'&&s.sport!=='basquete'&&!!s.careerDivision}
