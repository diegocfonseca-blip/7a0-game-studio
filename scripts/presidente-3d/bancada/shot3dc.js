const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});const p=await b.newPage({viewport:{width:720,height:480}});
p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});
for(const a of process.argv.slice(2)){const [r,c,zoom,out,tom]=a.split(':');await p.goto(`http://127.0.0.1:8766/ver3dm.html?dir=${process.env.DIR||"out"}&r=${r}&c=${c}&zoom=${zoom}${tom?'&tom='+tom:''}`);
 await p.waitForFunction(()=>document.title.startsWith('ok')||document.title.startsWith('erro'),{timeout:90000});const t=await p.title();if(t!=='ok')console.log(a,t);await p.screenshot({path:__dirname+'/'+out})}
await b.close()})();
