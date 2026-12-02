// 🧪 Bancada (01/12): a FINAL e as FESTAS DE CAMPEÃO (liga e copas) no celular e no computador.
//   ?v=cinema|festa3d|antiga|tunel  &c=liga|liberta|champions|mundo  &host=1 (página com o quadro do jogo, como nas copas)
import '../../src/index.css'
import { createRoot } from 'react-dom/client'
import { TunelFinal, FestaCampeao, type CompId } from '../../src/escalacao/competicoes-visual'
import { CampeaoCinema, temaDoTitulo, useFestaTocando } from '../../src/escalacao/campeao-cinema'
import { useState } from 'react'
import { Escudo } from '../../src/escalacao/escudos'
const q = new URLSearchParams(location.search), v = q.get('v') ?? 'cinema', c = (q.get('c') ?? 'liga') as CompId, host = q.get('host') === '1'
const NOME = 'Tricolor do Arruda FC', TIT: Record<string, string> = { liga: 'Série A', liberta: 'Libertadores', champions: 'Champions', mundo: 'Copa do Mundo', copa8: 'Copa dos 8' }
const crest = <Escudo nome={NOME} size={Number(q.get('s') ?? 150)} />
const pagina = (filho: JSX.Element) => host ? <div style={{ background: '#0b0f14', minHeight: '100vh', color: '#fff', padding: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
  <div style={{ flex: '1 1 600px', maxWidth: 820 }}><div style={{ fontFamily: 'Oswald', fontSize: 22, marginBottom: 8 }}>FINAL · {TIT[c]}</div>
    <div data-cena-host="" style={{ position: 'relative', width: '100%', aspectRatio: '16/10', border: '3px solid #000', borderRadius: 14, overflow: 'hidden', background: '#1b5e20' }} />
    <div style={{ marginTop: 10, background: '#222', borderRadius: 12, padding: 12 }}>Próxima rodada…</div></div>
  <div style={{ flex: '0 1 320px', background: '#222', borderRadius: 12, padding: 12, minHeight: 300 }}>Outros jogos</div>{filho}</div> : filho
// ?v=fila: o fim da temporada com vídeo da liga + festa antiga da liga (mesmo título → não repete) + festa da copa (espera o vídeo) + o
// "pacote" (aqui um aviso que só aparece quando nenhuma festa está tocando)
function Fila() {
  const tocando = useFestaTocando()
  const [liga, setLiga] = useState(true), [copa, setCopa] = useState(true)
  ;(window as unknown as { __log: string[] }).__log ??= []
  const log = (window as unknown as { __log: string[] }).__log
  return <>
    <CampeaoCinema chave={`liga|${NOME}`} tema="liga" nome={NOME} crest={<Escudo nome={NOME} size={52} />} retratos={[]} onDone={() => log.push('cinema-fim')} />
    {liga ? <FestaCampeao key="liga" comp="liga" nome={NOME} crest={crest} onDone={() => { log.push('festa-liga-pulou'); setLiga(false) }} /> : copa ? <FestaCampeao key="copa" comp="copa8" nome={NOME} crest={crest} onDone={() => { log.push('festa-copa-fim'); setCopa(false) }} /> : null}
    <div id="pacote" style={{ position: 'fixed', bottom: 10, left: 10, zIndex: 1, background: tocando ? '#C2452F' : '#1B7A3D', color: '#fff', padding: 8 }}>{tocando ? 'pacote esperando' : 'PACOTE ABERTO'}</div>
  </>
}
const el = v === 'fila' ? <Fila /> : v === 'tunel'
  ? <div style={{ background: '#0b0f14', minHeight: '100vh', padding: 16 }}><div style={{ maxWidth: 760, margin: '0 auto' }}>
      <TunelFinal onibus={q.get("o") === "1"} podePular={q.get("p") === "1"} comp={c} seg={3} total={5} espera="⚽ Já vai rolar…" casa={{ nome: NOME, crest: <Escudo nome={NOME} size={92} /> }} fora={{ nome: 'Flamengo', crest: <Escudo nome="Flamengo" size={92} /> }} />
    </div></div>
  : v === 'antiga' ? <FestaCampeao comp={c} nome={NOME} crest={crest} linha="final: 2×1" onDone={() => {}} artilheiro={{ nome: 'Ronaldo', time: NOME, n: 8 }} garcom={{ nome: 'Rivaldo', time: NOME, n: 5 }} />
  : <CampeaoCinema chave={v + c} tema={temaDoTitulo(TIT[c] ?? 'Série A')} nome={NOME} crest={crest} retratos={[]} festa={v === 'festa3d' ? { comp: c, nome: NOME, c1: '#C2452F', c2: '#0C0C0C', lendas: [] } : undefined} />
createRoot(document.getElementById('root')!).render(pagina(el))
