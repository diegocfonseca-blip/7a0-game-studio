// 🧪 Bancada do sorteio ao vivo (28/11): ?v=antes | ?t=<ms desde o início> (o sorteio parado naquele instante)
import { createRoot } from 'react-dom/client'
import '../../src/index.css'
import '../../src/escalacao/screens' // a ordem certa dos módulos (igual ao jogo)
import '../../src/escalacao/online-match-visual.css'
import { SorteioAoVivo, PalcoAntesDoSorteio, urnaDeClubes, pistaDoCraque } from '../../src/escalacao/sorteio-clubes'
import { clubesMundial, nomeClubeMundial, confedDoClube } from '../../src/escalacao/mundial-sala'
import { pistasDaSelecao } from '../../src/escalacao/sorteio-selecoes'
import { rankingSelecoes } from '../../src/escalacao/paises'
import { NationalCrest } from '../../src/escalacao/national-crest'
const q = new URLSearchParams(location.search)
const nomes: Record<string, string> = { a: 'Tubarões FC', b: 'Furacão da Vila', c: 'Pé de Ouro EC', d: 'Galáticos da Zona', e: 'Real Várzea', f: 'Bonde do Martelo' }
const sel = q.get('sel') // '' = Copa do Mundo · '24' Euro · '16' Copa América
const euro = sel === '24' ? 24 : sel === '16' ? 16 : undefined
const AME = ['Brasil', 'Argentina', 'Uruguai', 'Colômbia', 'Equador', 'Paraguai', 'Chile', 'Peru', 'México', 'EUA']
const EUR = ['Inglaterra', 'França', 'Espanha', 'Itália', 'Alemanha', 'Holanda', 'Portugal', 'Bélgica', 'Croácia', 'Dinamarca']
const forte = sel !== null ? (euro === 16 ? AME : euro ? EUR : rankingSelecoes().slice(0, 32).map(p => p.pais)) : clubesMundial()
const dados = { sorteio: [['a', forte[3]], ['c', forte[0]], ['b', forte[5]], ['f', forte[1]], ['d', forte[4]], ['e', forte[2]]].map(([uid, clube]) => ({ uid, clube })), desde: new Date(Date.now() - Number(q.get('t') ?? 0)).toISOString() }
const esc = sel !== null ? (c: string, n: number) => <NationalCrest country={c} size={n} /> : undefined
const nome = sel !== null ? (c: string) => c : nomeClubeMundial
const pis = sel !== null ? (c: string) => pistasDaSelecao(c, euro) : (c: string) => [`🌍 ${confedDoClube(c)}`, pistaDoCraque(c)].filter((x): x is string => !!x)
createRoot(document.getElementById('root')!).render(q.get('v') === 'antes'
  ? <PalcoAntesDoSorteio nTecnicos={6} urna={urnaDeClubes(forte, 6)} souDono={q.get('dono') !== '0'} comecando={false} aoIniciar={() => {}} nomeClube={nome} selecao={sel !== null} escudo={esc} />
  : <SorteioAoVivo dados={dados} meuUid="b" nomeDe={u => nomes[u] ?? u} nomeClube={nome} pistas={pis} selecao={sel !== null} escudo={esc} />)
