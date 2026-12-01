import type { PresidenteBaseSave } from './presidencia-carreira'
export type Co2Inicio = {
 id: string; etapa: 'personagem' | 'pronto' | 'leilao'; ate: string;
 clubes: { uid: string; nome: string; assento: number }[];
 modo: 'dinamica' | 'livre'; bots: number; baralho: 'br' | 'todos'; tempos: { pausa: number; rodada: number };
 personagens?: Record<string, PresidenteBaseSave>;
}
export function inicioRestante(inicio: Pick<Co2Inicio,'ate'>, agora = Date.now()): number {
 const prazo = Date.parse(inicio.ate)
 return Number.isFinite(prazo) ? Math.max(0,Math.ceil((prazo-agora)/1000)) : 0
}
export function inicioBasico(nome: string): PresidenteBaseSave {
 return { version:5,name:nome.trim().slice(0,40)||'Presidente',outfit:'camiseta-branca',appearance:{version:16,hair:'none',beard:'none'} }
}
