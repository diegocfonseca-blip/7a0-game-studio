// 🧪 Bancada (01/12): a FINAL e as FESTAS DE CAMPEÃO (liga e copas) no celular e no computador.
//   ?v=cinema|festa3d|antiga|tunel  &c=liga|liberta|champions|mundo  &host=1 (página com o quadro do jogo, como nas copas)
import '../../src/index.css'
import { createRoot } from 'react-dom/client'
import { TunelFinal, FestaCampeao, type CompId } from '../../src/escalacao/competicoes-visual'
import { CampeaoCinema, temaDoTitulo } from '../../src/escalacao/campeao-cinema'
import { Escudo } from '../../src/escalacao/escudos'
const q = new URLSearchParams(location.search), v = q.get('v') ?? 'cinema', c = (q.get('c') ?? 'liga') as CompId, host = q.get('host') === '1'
const NOME = 'Tricolor do Arruda FC', TIT: Record<string, string> = { liga: 'Série A', liberta: 'Libertadores', champions: 'Champions', mundo: 'Copa do Mundo', copa8: 'Copa dos 8' }
const crest = <Escudo nome={NOME} size={Number(q.get('s') ?? 150)} />
const pagina = (filho: JSX.Element) => host ? <div style={{ background: '#0b0f14', minHeight: '100vh', color: '#fff', padding: 16, display: 'flex', gap: 16, flexWrap: 'wrap' }}>
  <div style={{ flex: '1 1 600px', maxWidth: 820 }}><div style={{ fontFamily: 'Oswald', fontSize: 22, marginBottom: 8 }}>FINAL · {TIT[c]}</div>
    <div data-cena-host="" style={{ position: 'relative', width: '100%', aspectRatio: '16/10', border: '3px solid #000', borderRadius: 14, overflow: 'hidden', background: '#1b5e20' }} />
    <div style={{ marginTop: 10, background: '#222', borderRadius: 12, padding: 12 }}>Próxima rodada…</div></div>
  <div style={{ flex: '0 1 320px', background: '#222', borderRadius: 12, padding: 12, minHeight: 300 }}>Outros jogos</div>{filho}</div> : filho
const el = v === 'tunel'
  ? <div style={{ background: '#0b0f14', minHeight: '100vh', padding: 16 }}><div style={{ maxWidth: 760, margin: '0 auto' }}>
      <TunelFinal comp={c} seg={3} total={5} espera="⚽ Já vai rolar…" casa={{ nome: NOME, crest: <Escudo nome={NOME} size={92} /> }} fora={{ nome: 'Flamengo', crest: <Escudo nome="Flamengo" size={92} /> }} />
    </div></div>
  : v === 'antiga' ? <FestaCampeao comp={c} nome={NOME} crest={crest} linha="final: 2×1" onDone={() => {}} artilheiro={{ nome: 'Ronaldo', time: NOME, n: 8 }} garcom={{ nome: 'Rivaldo', time: NOME, n: 5 }} />
  : <CampeaoCinema chave={v + c} tema={temaDoTitulo(TIT[c] ?? 'Série A')} nome={NOME} crest={crest} retratos={[]} festa={v === 'festa3d' ? { comp: c, nome: NOME, c1: '#C2452F', c2: '#0C0C0C', lendas: [] } : undefined} />
createRoot(document.getElementById('root')!).render(pagina(el))
