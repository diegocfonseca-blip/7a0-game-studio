import {createRequire} from 'node:module'
const {chromium}=createRequire('/home/user/7a0-game-studio/package.json')('playwright')
const b=await chromium.launch(),p=await b.newPage({viewport:{width:1280,height:900},deviceScaleFactor:1})
for(const t of ['hoje','a','b','c']){await p.goto('file://'+new URL('./mockup.html',import.meta.url).pathname+'?t='+t);await p.waitForTimeout(700);await p.screenshot({path:new URL(`./tela-${t}.png`,import.meta.url).pathname,fullPage:true})}
await b.close()
