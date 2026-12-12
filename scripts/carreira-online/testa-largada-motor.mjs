// Só cria estados em memória. Bloqueia qualquer acesso à rede antes de carregar o motor.
import assert from 'node:assert/strict'
import { createServer } from 'vite'
globalThis.fetch = async () => { throw Error('Rede bloqueada no teste da largada') }
const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom', logLevel: 'silent' })
try {
  const { reducer, INITIAL } = await vite.ssrLoadModule('/src/escalacao/store.tsx')
  const initial = structuredClone(INITIAL)
  initial.careerTitles = 99
  initial.careerDivision = 'A'
  initial.careerPresident = { name: 'Presidente do save anterior', outfit: 'terno' }
  const host = reducer(initial, { type: 'START_CAREER_SOLO', teamName: 'Neymarzetti', formation: '4-3-3', rivals: 3,
    league: 'todos', co2: { sala: 'teste-sem-banco', nomes: ['Neymarzetti', 'Futpoint FC'], assento: 0 } })
  const humans = host.managers.filter(m => m.isHuman)
  assert.equal(humans.length, 2)
  assert.deepEqual(humans.map(m => m.teamName), ['Neymarzetti', 'Futpoint FC'])
  assert.equal(host.managers.length, 20)
  for (const m of humans) {
    assert.equal(host.careerPlacements[`m${m.id}`], 'V', 'Ambos começam na Várzea')
    assert.equal(m.money, 100)
    assert.equal(m.squad.length, 0, 'Os jogadores serão comprados no novo leilão')
  }
  assert.equal(host.careerTitles, 0)
  assert.equal(host.careerPresident, undefined, 'Hoje o online não preenche o personagem por conta própria')
  assert.equal(host.screen, 'auction')
  assert.equal(host.youIdx, 0); assert.equal(host.co2.comanda, true)
  const guest = reducer(structuredClone(INITIAL), { type: 'CO2_ESPELHO', newState: structuredClone(host), meuId: 1 })
  assert.equal(guest.youIdx, 1)
  assert.equal(guest.managers[guest.youIdx].teamName, 'Futpoint FC')
  assert.equal(guest.co2.comanda, false)
  assert.equal(guest.co2.espelho, true)
  assert.equal(guest.co2.sala, host.co2.sala)
  assert.deepEqual(guest.careerPlacements, host.careerPlacements)
  const own={version:5,name:'Futpoint',outfit:'camiseta-branca',appearance:{version:16,hair:'none',beard:'none'}}
  const minted=reducer(structuredClone(INITIAL),{type:'START_CAREER_SOLO',teamName:'Neymarzetti',formation:'4-3-3',rivals:3,presidentBase:{...own,name:'Diego'},co2:{sala:'teste-sem-banco',nomes:['Neymarzetti','Futpoint FC'],assento:0}})
  assert.equal(minted.careerPresidentBase.name,'Diego','Cadastro congelado não depende de permissões locais ainda carregando')
  host.careerPresidentBase={...own,name:'Diego'}
  host.careerPresident={name:'Diego',outfit:'terno'}
  const mirror=reducer(structuredClone(INITIAL),{type:'CO2_ESPELHO',newState:structuredClone(host),meuId:1,presidentBase:own})
  assert.equal(mirror.careerPresidentBase.name,'Futpoint')
  const season={...structuredClone(host),screen:'season'}
  for(const type of ['CO2_ASSUME','CO2_NOVO']){
    const state=reducer(type==='CO2_ASSUME'?mirror:structuredClone(INITIAL),{type,newState:season,meuId:1,presidentBase:own})
    assert.equal(state.careerPresident.name,'Futpoint',type)
    assert.equal(state.careerPresidentBase.name,'Futpoint',type)
    assert.equal(state.youIdx,1)
    assert.equal(state.co2.comanda,false)
  }
  console.log('PASS identidade: convidado conserva o próprio personagem no leilão e na Central, sem copiar o dono')
  console.log('PASS motor real: 2 humanos na Várzea + 18 CPUs, 100 moedas por humano, novo leilão sem herdar carreira anterior')
  console.log('PASS dois pontos de vista: dono Neymarzetti, convidado Futpoint FC; comando não é transferido')
} finally { await vite.close() }
