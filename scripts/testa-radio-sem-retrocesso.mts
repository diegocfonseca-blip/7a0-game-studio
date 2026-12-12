import assert from 'node:assert/strict'
import { criaEmissor, criaReceptor } from '../src/escalacao/radio-pedaco'
import { estadoDeJogoDaSala } from '../src/escalacao/online-state-validation'
import { packTxt } from '../src/escalacao/netpack'

const identidade = (_k: string, valor: unknown) => valor
const tx = criaEmissor(identidade)
const antigo = tx.emite({ screen: 'auction', fase: 'envelope' }, true)
const atual = tx.emite({ screen: 'season', rodada: 1 }, true)
assert.ok('cheio' in antigo && 'cheio' in atual)
const rx = criaReceptor<Record<string, unknown>>(identidade)
assert.equal((rx.recebe(antigo.cheio) as Record<string, unknown>).screen, 'auction')
assert.equal((rx.recebe(atual.cheio) as Record<string, unknown>).screen, 'season')
assert.equal(rx.recebe(antigo.cheio), null, 'base antiga atrasada não pode devolver o campeonato ao envelope')
console.log('✅ base antiga não substitui a fase atual')

// Emissor não é coroa: outro aparelho pode aparecer sem perder o direito de
// enviar atualizações NOVAS. A comparação de sequência é por emissor, nunca
// por relógio de aparelho ou pela ordem em que as abas foram vistas.
{
  const outro = criaEmissor(identidade)
  const receptor = criaReceptor<Record<string, unknown>>(identidade)
  receptor.recebe(atual.cheio)
  const deOutro = outro.reenviaBase({ screen: 'season', rodada: 5 })
  receptor.recebe(deOutro)
  const novoDoPrimeiro = tx.reenviaBase({ screen: 'season', rodada: 6 })
  assert.equal((receptor.recebe(novoDoPrimeiro) as Record<string, unknown>).rodada, 6)
  assert.equal(receptor.recebe(atual.cheio), null)
  assert.equal(receptor.recebe(deOutro), null)
}

// Aba antiga no deploy: sem o novo identificador também não pode ressuscitar
// uma base que o cliente já substituiu. O formato legado continua legível.
{
  const legado = criaReceptor<Record<string, unknown>>(identidade)
  const { e: _a, ...a } = antigo.cheio
  const { e: _b, ...b } = atual.cheio
  assert.equal((legado.recebe(a) as Record<string, unknown>).screen, 'auction')
  assert.equal((legado.recebe(b) as Record<string, unknown>).screen, 'season')
  assert.equal(legado.recebe(a), null)
  assert.equal(legado.recebe({ b: a.b, s: 100, d: packTxt('{"c":{},"r":[]}') }), null, 'pedaço de base aposentada não dispara outro pedido de estado')
}

// O cliente chegou quando B já existia: A nunca foi vista por ele, mas o
// emissor é o mesmo e seu número de sequência é anterior.
{
  const novo = criaReceptor<Record<string, unknown>>(identidade)
  novo.recebe(atual.cheio)
  assert.equal(novo.recebe(antigo.cheio), null)
}

// Um F5 legítimo reinicia a sequência. Pode voltar para um leilão NOVO; o
// pacote atrasado do emissor anterior não pode desfazer essa retomada.
{
  const reinicio = criaEmissor(identidade).emite({ screen: 'auction', seed: 999 }, true)
  assert.ok('cheio' in reinicio)
  assert.equal((rx.recebe(reinicio.cheio) as Record<string, unknown>).seed, 999)
  assert.equal(rx.recebe(atual.cheio), null)
}

// Uma base perdida continua pedindo recuperação. Corrupção da base nova não
// aposenta a última base boa; repetir a base boa recupera sem reiniciar o jogo.
{
  const novo = criaReceptor<Record<string, unknown>>(identidade)
  assert.equal(novo.recebe({ b: 'ausente', s: 20, d: packTxt('{"c":{},"r":[]}') }), 'pede')
  novo.recebe(atual.cheio)
  assert.throws(() => novo.recebe({ ...atual.cheio, b: 'corrompida', s: 99, z: packTxt('{') }))
  assert.equal(novo.recebe(atual.cheio), null)
  const recuperacao = tx.emite({ screen: 'season', rodada: 2 }, true)
  assert.ok('cheio' in recuperacao)
  assert.equal((novo.recebe(recuperacao.cheio) as Record<string, unknown>).rodada, 2)
}

// Vinte receptores: mudanças de base, saltos de fase, perdas e repetição dos
// dois pacotes anteriores. Em nenhuma entrega atrasada a tela pode retroceder.
{
  const dono = criaEmissor(identidade)
  const pessoas = Array.from({ length: 20 }, () => criaReceptor<Record<string, unknown>>(identidade))
  const antigos: ReturnType<typeof dono.reenviaBase>[] = []
  for (let rodada = 0; rodada < 60; rodada++) {
    const pacote = dono.reenviaBase({ screen: rodada < 20 ? 'auction' : 'season', rodada })
    for (const [i, pessoa] of pessoas.entries()) {
      // Perder uma base inteira não impede ler a próxima.
      if ((i + rodada) % 7 === 0) continue
      assert.equal((pessoa.recebe(pacote) as Record<string, unknown>).rodada, rodada)
      for (const anterior of antigos.slice(-2)) assert.equal(pessoa.recebe(anterior), null)
    }
    antigos.push(pacote)
  }
}

// Os pedaços continuam relativos à base (não ao último pedaço): perder um
// deles não muda o elenco nem exige reiniciar a seleção.
{
  const dono = criaEmissor(identidade), pessoa = criaReceptor<Record<string, unknown>>(identidade)
  const st = { screen: 'season', elenco: Array.from({ length: 80 }, (_, id) => ({ id, nome: 'Jogador local ' + id })), tactic: 'equilibrio' }
  const inicial = dono.emite(st)
  assert.ok('cheio' in inicial)
  pessoa.recebe(inicial.cheio)
  const perdido = dono.emite({ ...st, tactic: 'retranca' })
  const maisNovo = dono.emite({ ...st, tactic: 'ataque' })
  assert.ok('pedaco' in perdido && 'pedaco' in maisNovo)
  assert.equal((pessoa.recebe(maisNovo.pedaco) as Record<string, unknown>).tactic, 'ataque')
  assert.equal(pessoa.recebe(perdido.pedaco), null)
  assert.equal(pessoa.recebe(inicial.cheio), null)
}

{
  const jogo = { screen: 'season', managers: [{ id: 0 }], roomId: 'sala-a', onlineMode: 'online' }
  assert.equal(estadoDeJogoDaSala(jogo, 'sala-a'), true)
  for (const screen of ['intro', 'lobby', 'setup', 'album', 'ranking']) {
    assert.equal(estadoDeJogoDaSala({ ...jogo, screen }, 'sala-a'), false, screen + ' é navegação local')
  }
  for (const screen of ['streamIntro', 'auction', 'monte', 'convocacao', 'cerimonia', 'season', 'end', 'draft', 'liberta']) {
    assert.equal(estadoDeJogoDaSala({ ...jogo, screen }, 'sala-a'), true, screen + ' continua sincronizando')
  }
  assert.equal(estadoDeJogoDaSala(jogo, 'sala-b'), false, 'um canal velho não altera outra sala')
  assert.equal(estadoDeJogoDaSala({ screen: 'season' }, 'sala-a'), false)
  assert.equal(estadoDeJogoDaSala(null, 'sala-a'), false)
  assert.equal(estadoDeJogoDaSala({ ...jogo, onlineMode: 'cpu' }, 'sala-a'), false)
  assert.equal(estadoDeJogoDaSala({ screen: 'season', managers: [{ id: 0 }] }, 'sala-a'), true, 'formato antigo sem metadados locais continua aceito')
}
console.log('✅ 20 receptores, compatibilidade antiga, F5, recuperação e telas locais protegidos')
