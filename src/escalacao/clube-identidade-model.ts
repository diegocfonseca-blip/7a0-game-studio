/** Prévia de identidade: dados opcionais, sem migrar clubes ou saves. */
export const CORES_IDENTIDADE = ['#0C0C0C','#FFFFFF','#C2452F','#8E1B1B','#E8503A','#F28C28','#FFC400','#F2E14C','#1B7A3D','#0E5A32','#7BC043','#2B6CFF','#0E3E86','#5BC0EB','#7C3AED','#E84C9A','#8B5A2B','#9AA0A6'] as const
export const EMOJIS_IDENTIDADE = ['🦇','🐊','🦁','🐺','🦅','🐷','🐯','🐟','🐓','🐉','🐸','🦈','🔥','⚡','⭐','👑','💀','👽','⚽','🌙','🌪️','❤️','🌵','🎮','🏙️','⚓','🧤','🍀','🦍','🐮'] as const
export type PadraoIdentidade = 'listras'|'liso'|'diagonal'|'laterais'|'horizontais'

/** Sete faixas deitadas, de ponta a ponta, compartilhadas pela camisa e peça. */
export function faixasHorizontais(cores:string[]) {
 const [cor='#888888',detalhe=cor,filete]=cores
 const seq=filete?[cor,detalhe,filete,detalhe]:[cor,detalhe]
 return Array.from({length:7},(_,i)=>({x:0,y:i/7,largura:1,altura:1/7,cor:seq[i%seq.length]}))
}
export interface EscudoIdentidade { modo:'auto'|'custom';shape:number;pat:number;c1:string;c2:string;c3?:string;simbolo:'nome'|'inicial'|'emoji';emoji:string }
export interface OnibusIdentidade { cores:string[];padrao:'liso'|'faixa'|'linhas' }
export interface ClubeIdentidade { escudo?:EscudoIdentidade;camisa?:{cores:string[];padrao:PadraoIdentidade};onibus?:OnibusIdentidade;bandeirao?:OnibusIdentidade;tema?:'escudo'|'mascote'|`c:${string}` }
export const hexIdentidade=(c:unknown):c is string=>typeof c==='string'&&/^#[0-9a-f]{6}$/i.test(c)
export function identidadeValida(raw:unknown):ClubeIdentidade {
 const r=raw&&typeof raw==='object'?raw as Record<string,unknown>:{};const out:ClubeIdentidade={}
 const e=r.escudo as EscudoIdentidade|undefined
 if(e&&['auto','custom'].includes(e.modo)&&Number.isInteger(e.shape)&&e.shape>=0&&e.shape<4&&Number.isInteger(e.pat)&&e.pat>=0&&e.pat<=6&&hexIdentidade(e.c1)&&hexIdentidade(e.c2)&&['nome','inicial','emoji'].includes(e.simbolo)&&EMOJIS_IDENTIDADE.includes(e.emoji as typeof EMOJIS_IDENTIDADE[number]))out.escudo={modo:e.modo,shape:e.shape,pat:e.pat,c1:e.c1,c2:e.c2,...(hexIdentidade(e.c3)?{c3:e.c3}:{}),simbolo:e.simbolo,emoji:e.emoji}
 const c=r.camisa as ClubeIdentidade['camisa'];if(c&&Array.isArray(c.cores)&&c.cores.length>=2&&c.cores.length<=3&&c.cores.every(hexIdentidade)&&['listras','liso','diagonal','laterais','horizontais'].includes(c.padrao))out.camisa={cores:c.cores.slice(),padrao:c.padrao==='laterais'?'horizontais':c.padrao}
 if(r.tema==='escudo'||r.tema==='mascote'||(typeof r.tema==='string'&&/^c:[a-z0-9-]+$/.test(r.tema)))out.tema=r.tema as ClubeIdentidade['tema']
 const bus=r.onibus as OnibusIdentidade|undefined
 if(bus&&Array.isArray(bus.cores)&&bus.cores.length>=2&&bus.cores.length<=3&&bus.cores.every(hexIdentidade)&&['liso','faixa','linhas'].includes(bus.padrao))out.onibus={cores:bus.cores.slice(),padrao:bus.padrao}
 const bandeira=r.bandeirao as OnibusIdentidade|undefined
 if(bandeira&&Array.isArray(bandeira.cores)&&bandeira.cores.length>=2&&bandeira.cores.length<=3&&bandeira.cores.every(hexIdentidade)&&['liso','faixa','linhas'].includes(bandeira.padrao))out.bandeirao={cores:bandeira.cores.slice(),padrao:bandeira.padrao}
 return out
}

export function fundoBandeirao(p:OnibusIdentidade){const[a,b=a,c=b]=p.cores;return p.padrao==='liso'?a:p.padrao==='faixa'?`linear-gradient(100deg,${a} 0 36%,${b} 36% 64%,${a} 64%)`:`linear-gradient(100deg,${a} 0 65%,${b} 65% 70%,${a} 70% 77%,${c} 77% 81%,${a} 81%)`}
