const {chromium}=require('playwright');const fs=require('fs');
(async()=>{const b=await chromium.launch({args:['--use-gl=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage();p.on('console',m=>{if(m.type()==='error')console.log('ERR',m.text())});
await p.goto('http://127.0.0.1:8766/processa2.html');await p.waitForFunction(()=>document.title==='pronto');
console.log(JSON.stringify(await p.evaluate(()=>processa('corpo-base-v1','base'))));
const so=process.argv.slice(2);
const ns=fs.readdirSync(__dirname+'/g').filter(f=>/^(roupa|cabeca)-/.test(f)).map(f=>f.replace('.glb','')).filter(n=>!so.length||so.some(s=>n.includes(s)));
for(const n of ns){const tipo=n.startsWith('roupa')?'roupa':'cabeca';const r=await p.evaluate(([n,t])=>processa(n,t),[n,tipo]);
 fs.writeFileSync(__dirname+'/'+(process.env.OUT||'out')+'/'+n+'.glb',Buffer.from(r.b64,'base64'));console.log(n,r.skin.join(','),r.fica+'/'+r.total,'alt='+r.alt.toFixed(4),Math.round(Buffer.from(r.b64,'base64').length/1024)+'KB')}
await b.close()})();
