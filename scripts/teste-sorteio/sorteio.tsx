// 🧪 Bancada do sorteio ao vivo (28/11): ?v=antes | ?t=<ms desde o início> (o sorteio parado naquele instante)
import { createRoot } from 'react-dom/client'
import '../../src/index.css'
import '../../src/escalacao/online-match-visual.css'
import { SorteioAoVivo, PalcoAntesDoSorteio, urnaDeClubes, pistaDoCraque } from '../../src/escalacao/sorteio-clubes'
import { clubesMundial, nomeClubeMundial, confedDoClube } from '../../src/escalacao/mundial-sala'
const q = new URLSearchParams(location.search)
const nomes: Record<string, string> = { a: 'Diego FC', b: 'Futpoint FC', c: 'Mengão do K9', d: 'Leão da Estradinha', e: 'Cr7 Leilão', f: 'Fabulous EC' }
const forte = clubesMundial()
const dados = { sorteio: [['a', forte[3]], ['c', forte[0]], ['b', forte[5]], ['f', forte[1]], ['d', forte[4]], ['e', forte[2]]].map(([uid, clube]) => ({ uid, clube })), desde: new Date(Date.now() - Number(q.get('t') ?? 0)).toISOString() }
createRoot(document.getElementById('root')!).render(q.get('v') === 'antes'
  ? <PalcoAntesDoSorteio nTecnicos={6} urna={urnaDeClubes(forte, 6)} souDono={q.get('dono') !== '0'} comecando={false} aoIniciar={() => {}} nomeClube={nomeClubeMundial} />
  : <SorteioAoVivo dados={dados} meuUid="b" nomeDe={u => nomes[u] ?? u} nomeClube={nomeClubeMundial} pistas={c => [`🌍 ${confedDoClube(c)}`, pistaDoCraque(c)].filter((x): x is string => !!x)} />)
