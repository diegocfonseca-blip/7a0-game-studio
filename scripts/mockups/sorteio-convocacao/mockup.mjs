// Mockup (28/11) do SORTEIO AO VIVO dos clubes nas salas convocadas: o dono escolhe na criação, aperta Iniciar e todos veem o sorteio um a um.
import {createRequire} from 'node:module'; import {writeFileSync} from 'node:fs'
const {chromium}=createRequire(import.meta.url)('/opt/node22/lib/node_modules/playwright')
const R=process.cwd(), E=n=>`file://${R}/public/escudos-clubes/${n}.webp`
const css=`*{box-sizing:border-box}body{margin:0;background:#F4ECD6;font-family:Oswald,system-ui;color:#0C0C0C}
.osw{font-family:Oswald;font-weight:800;text-transform:uppercase}.t{font-family:system-ui;font-weight:700}
h1{margin:0;padding:26px 30px 6px;font-size:34px}.sub{padding:0 30px 18px;font:700 15px system-ui;color:#0009}
.row{display:flex;gap:26px;padding:0 30px 30px;align-items:flex-start}
.ph{width:390px;border:4px solid #000;border-radius:28px;overflow:hidden;box-shadow:6px 6px 0 #000;background:#F4ECD6;flex:none}
.cap{font:800 18px Oswald;text-transform:uppercase;margin:0 0 8px}
.box{border:3px solid #000;border-radius:14px;background:#fff;box-shadow:3px 3px 0 #000;padding:12px;margin:12px}
.opt{border:2.5px solid #000;border-radius:10px;padding:9px 10px;background:#fff}.on{background:#FFC400;box-shadow:2px 2px 0 #000}
.btn{display:block;text-align:center;border:3px solid #000;border-radius:12px;padding:12px;box-shadow:3px 3px 0 #000;font:800 19px Oswald;text-transform:uppercase}
.stage{background:radial-gradient(ellipse at 50% 30%,#2a3f8f,#0b1030 70%);color:#fff;padding:14px 12px 16px;position:relative}
.urnas{display:flex;justify-content:space-around;margin-top:8px}
.urna{width:120px;height:110px;border:3px solid #FFC400;border-radius:50% 50% 18px 18px;background:radial-gradient(circle at 40% 30%,#ffffff33,#ffffff08);position:relative}
.bola{position:absolute;width:26px;height:26px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff,#bbb);border:2px solid #000}
.big{width:150px;height:150px;border-radius:50%;margin:10px auto 6px;border:4px solid #000;background:radial-gradient(circle at 35% 30%,#fff,#cfcfcf 60%,#8a8a8a);display:flex;align-items:center;justify-content:center;box-shadow:0 0 0 6px #FFC40055,0 0 40px #FFC400aa}
.lst{margin:0 12px 12px}.li{display:flex;align-items:center;gap:8px;border:2.5px solid #000;border-radius:10px;background:#fff;padding:6px 8px;margin-top:6px;font:700 13px system-ui}
.li img{height:28px}.q{width:28px;height:28px;border-radius:50%;border:2px dashed #0006;display:inline-flex;align-items:center;justify-content:center;font:800 14px Oswald;color:#0006}
.tag{display:inline-block;background:#FFC400;color:#000;border:2px solid #000;border-radius:8px;padding:2px 8px;font:800 13px Oswald;text-transform:uppercase}
.dk{width:1280px;border:4px solid #000;border-radius:18px;overflow:hidden;box-shadow:6px 6px 0 #000;margin:0 30px 34px}
`
const hdr=(t)=>`<div style="background:#0C0C0C;color:#FFC400;padding:12px 14px" class="osw">${t}</div>`
const lista=(rows)=>rows.map(([n,c,k])=>`<div class="li">${k==='on'?'<span class="tag" style="font-size:11px">AGORA</span>':''}<b style="flex:1">${n}</b>${c?`<img src="${E(c)}">`:`<span class="q">?</span>`}</div>`).join('')
// 1 criação
const f1=`${hdr('🏟️ Criar sala · Liga + Super Mundial')}<div class="box"><div class="osw" style="font-size:17px">🎲 Como cada um pega o clube</div>
<div class="t" style="font-size:12px;color:#0009;margin:2px 0 8px">Vale pra sala inteira e aparece nas regras da sala de espera.</div>
<div class="opt"><div class="osw" style="font-size:15px">🏆 Pela tabela</div><div class="t" style="font-size:12px;color:#0009">O campeão escolhe primeiro, 40 s cada.</div></div>
<div class="opt on" style="margin-top:7px"><div class="osw" style="font-size:15px">✓ 🎲 Sorteio ao vivo</div><div class="t" style="font-size:12px;color:#000a">Acabou a liga, o dono aperta INICIAR e a sala inteira vê o sorteio: técnico por técnico, clube por clube.</div></div></div>
<div class="box" style="background:#fff8dd"><div class="t" style="font-size:12.5px">📜 <b>Regras da sala</b> · Liga de 10 · 🎲 <b>Clubes por sorteio ao vivo</b> · convocação de 11 do clube sorteado</div></div>
<div style="padding:4px 12px 16px"><span class="btn" style="background:#1B7A3D;color:#fff">Criar sala</span></div>`
// 2 antes
const f2=`${hdr('🌍 Super Mundial · Sorteio')}<div class="stage" style="text-align:center"><div class="osw" style="color:#FFC400;font-size:24px">Noite do sorteio</div>
<div class="t" style="font-size:13px;opacity:.8">10 técnicos · 10 clubes na urna</div>
<div class="urnas"><div><div class="urna">${[[20,60],[50,70],[78,58],[34,40],[64,42]].map(([x,y])=>`<div class="bola" style="left:${x}px;top:${y}px"></div>`).join('')}</div><div class="osw" style="font-size:13px;margin-top:6px">🧑‍💼 Técnicos</div></div>
<div><div class="urna">${[[18,62],[48,72],[80,60],[30,38],[62,40],[46,20]].map(([x,y])=>`<div class="bola" style="left:${x}px;top:${y}px;background:radial-gradient(circle at 35% 30%,#FFF3B0,#FFC400)"></div>`).join('')}</div><div class="osw" style="font-size:13px;margin-top:6px">🛡️ Clubes</div></div></div>
<div style="display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-top:12px">${['real-madrid','man-city','bayern','psg','chelsea','inter','flamengo','palmeiras','boca-juniors','river-plate'].map(c=>`<img src="${E(c)}" style="height:30px;filter:drop-shadow(1px 1px 0 #000)">`).join('')}</div></div>
<div style="padding:14px 12px 6px"><span class="btn" style="background:#FFC400">🎲 Iniciar o sorteio</span><div class="t" style="font-size:12px;text-align:center;margin-top:6px;color:#0009">Só o dono vê este botão. Os outros veem:</div></div>
<div class="box" style="text-align:center;margin-top:4px"><div class="osw" style="font-size:15px">⏳ Esperando o dono iniciar o sorteio</div></div>`
// 3 suspense
const f3=`${hdr('🌍 Super Mundial · Sorteio · 4 de 10')}<div class="stage" style="text-align:center">
<div class="t" style="font-size:12px;opacity:.75">1º · a bolinha do técnico</div><div class="osw" style="font-size:28px;color:#FFC400;line-height:1.1">Futpoint FC</div>
<div class="t" style="font-size:12px;opacity:.75;margin-top:8px">2º · a bolinha do clube abrindo…</div>
<div class="big"><div style="text-align:center;color:#000"><div style="font-size:42px;line-height:1">🇩🇪</div><div class="osw" style="font-size:14px">Alemanha</div></div></div>
<div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap"><span class="tag">🇩🇪 país</span><span class="tag" style="background:#fff">🏆 6 Champions</span><span class="tag" style="background:#ffffff55;border-style:dashed">? escudo</span></div>
<div class="t" style="font-size:12px;opacity:.75;margin-top:8px">As pistas saem de 1 em 1 · depois o escudo vira</div></div>
<div class="lst">${lista([['Diego FC','real-madrid'],['Rocha EC','flamengo'],['Mengão do K9','man-city'],['Futpoint FC',null,'on'],['Leão da Estradinha',null],['… mais 5',null]])}</div>`
// 4 revelado
const f4=`${hdr('🌍 Super Mundial · Sorteio · 4 de 10')}<div class="stage" style="text-align:center;background:radial-gradient(ellipse at 50% 35%,#c8102e,#2a0610 72%)">
<div class="osw" style="font-size:22px;color:#FFC400">Futpoint FC</div><div class="t" style="font-size:13px;opacity:.85">vai de</div>
<img src="${E('bayern')}" style="height:140px;margin:8px 0;filter:drop-shadow(4px 4px 0 #000)">
<div class="osw" style="font-size:30px">Bayern de Munique</div><div class="t" style="font-size:12px;opacity:.8">💥 estoura a festa · próximo em 2 s</div></div>
<div class="lst">${lista([['Diego FC','real-madrid'],['Rocha EC','flamengo'],['Mengão do K9','man-city'],['Futpoint FC','bayern'],['Leão da Estradinha',null],['… mais 5',null]])}</div>
<div style="padding:6px 12px 14px"><div class="t" style="font-size:12px;text-align:center;color:#0009">No fim: quadro com os 10 → começa a convocação (11 do clube sorteado)</div></div>`
// desktop
const dk=`<div class="dk">${hdr('🌍 Super Mundial · Sorteio ao vivo · 4 de 10')}<div style="display:flex">
<div class="stage" style="flex:1;text-align:center;padding:26px"><div class="urnas" style="justify-content:center;gap:60px"><div><div class="urna"></div><div class="osw" style="font-size:13px;margin-top:6px">🧑‍💼 Técnicos · 6</div></div>
<div><div class="osw" style="font-size:16px;opacity:.75">Técnico</div><div class="osw" style="font-size:40px;color:#FFC400">Futpoint FC</div>
<div class="big" style="width:190px;height:190px"><div style="text-align:center;color:#000"><div style="font-size:54px;line-height:1">🇩🇪</div><div class="osw" style="font-size:16px">Alemanha</div></div></div>
<div style="display:flex;gap:6px;justify-content:center"><span class="tag">🇩🇪 país</span><span class="tag" style="background:#fff">🏆 6 Champions</span><span class="tag" style="background:#ffffff55;border-style:dashed">? escudo</span></div></div>
<div><div class="urna"></div><div class="osw" style="font-size:13px;margin-top:6px">🛡️ Clubes · 7</div></div></div></div>
<div style="width:360px;padding:12px;border-left:4px solid #000"><div class="osw" style="font-size:17px">📋 Quem já saiu</div>${lista([['Diego FC','real-madrid'],['Rocha EC','flamengo'],['Mengão do K9','man-city'],['Futpoint FC',null,'on'],['Leão da Estradinha',null],['Cr7 Leilão',null],['… mais 4',null]]).replaceAll('class="li"','class="li" style="margin-left:0;margin-right:0"')}</div></div></div>`
const html=`<!doctype html><meta charset="utf-8"><style>${css}</style>
<h1 class="osw">🎲 Sorteio ao vivo dos clubes · salas convocadas</h1><div class="sub">Celular (390) · o dono escolhe na criação → aperta Iniciar → todo mundo vê um a um, com suspense</div>
<div class="row">${[['1 · Criar a sala',f1],['2 · Antes de começar',f2],['3 · O suspense',f3],['4 · O escudo vira',f4]].map(([c,f])=>`<div><div class="cap">${c}</div><div class="ph">${f}</div></div>`).join('')}</div>
<h1 class="osw" style="font-size:26px;padding-top:4px">Computador (1280)</h1><div style="height:10px"></div>${dk}`
writeFileSync(process.env.TMPH,html)
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium'});const p=await b.newPage({viewport:{width:1740,height:900},deviceScaleFactor:1})
await p.goto('file://'+process.env.TMPH);await p.waitForTimeout(500);await p.screenshot({path:'scripts/mockups/sorteio-convocacao/sorteio-ao-vivo.png',fullPage:true});await b.close();console.log('ok')
