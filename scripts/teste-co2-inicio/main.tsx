// Bancada local; a automação bloqueia todas as conexões externas e simula as respostas.
import React,{useEffect} from 'react'
import {createRoot} from 'react-dom/client'
import {EscProvider,useEsc} from '../../src/escalacao/store'
import {co2Abrir,useCo2} from '../../src/escalacao/co2'
import {Co2InicioPreparacao} from '../../src/escalacao/co2-inicio-tela'
import '../../src/index.css'
function Page(){useEffect(()=>{void co2Abrir('00000000-0000-4000-8000-000000000010').catch(e=>console.error(e))},[]);const sn=useCo2(),{state}=useEsc();if(state.co2)return <p data-testid="leilao-aberto">{state.screen} · {state.careerPresidentBase?.name} · {state.managers.filter(m=>m.isHuman).length}</p>;return sn.mundo?.inicio?<Co2InicioPreparacao inicio={sn.mundo.inicio} onSair={()=>{}}/>:<p>Abrindo bancada…</p>}
createRoot(document.getElementById('root')!).render(<EscProvider><Page/></EscProvider>)
