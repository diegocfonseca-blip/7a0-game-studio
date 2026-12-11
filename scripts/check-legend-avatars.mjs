import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
import ts from 'typescript'
const catalog=JSON.parse(fs.readFileSync('src/escalacao/legend-avatars.json','utf8'))
const exports={}
vm.runInNewContext(ts.transpileModule(fs.readFileSync('src/escalacao/legend-avatars.ts','utf8'),{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022,esModuleInterop:true}}).outputText,{exports,require:path=>path==='./basketball-avatars.json'?JSON.parse(fs.readFileSync('src/escalacao/basketball-avatars.json','utf8')):catalog})
assert.equal(catalog.length,224)
const paths=new Set()
for(const p of catalog){
 assert.equal(exports.legendAvatar(p.name,p.club,p.year)?.src,p.src)
 assert.equal(exports.legendAvatar(p.name,p.club,p.year+100),undefined)
 assert.equal(exports.legendAvatar(p.name,'Outro Clube',p.year),undefined)
 assert.ok(fs.existsSync('public'+p.src),p.src)
 assert.ok(fs.statSync('public'+p.src).size<=60000,p.src)
 paths.add(p.src)
}
assert.equal(paths.size,catalog.length)
for(const [name,club,year] of [
 ['Gérson Canhotinha de Ouro','Botafogo',1968],['Cerezo','Atlético-MG',1980],["Samuel Eto'o",'Barcelona',2006],
 ['Rio Ferdinand','Man United',2008],['Petr Čech','Chelsea',2005],['Patrick Vieira','Arsenal',2001],
 ['Edwin van der Sar','Man United',2009],['Eden Hazard','Chelsea',2015],['Ademir da Guia','Palmeiras',1972],
 ['Kevin Keegan','Liverpool',1977],['Kevin Keegan','Hamburg',1979],['Marcel Desailly','Milan',1994],['Thibaut Courtois','Real Madrid',2022],
 ['Casemiro','Real Madrid',2017],['David Villa','Barcelona',2010],['David Villa','Valencia',2009],['Gareth Bale','Real Madrid',2018],
 ['Gerard Piqué','Barcelona',2011],['Matthias Sammer','Dortmund',1996],
 ['Filippo Inzaghi','Milan',2003],['Sergio Agüero','Man City',2015],
 ['Lipão','Furia',2025],
 ['Falcão','Malwee/Jaraguá',2004],['Manoel Tobias','Vasco',2000],
 ['Ricardinho','Inter Movistar',2017],
 ['Mohamed Salah','Liverpool',2019],['Sepp Maier','Bayern',1974],
 ['Giacinto Facchetti','Inter',1965],['Francisco Gento','Real Madrid',1960],
 ['Giuseppe Meazza','Inter',1934],['Raymond Kopa','Real Madrid',1958],
 ['Antoine Griezmann','Atlético de Madrid',2018],
])assert.ok(exports.legendAvatar(name,club,year),name)
assert.equal(exports.legendAvatar('Pessoa sem arte','Palmeiras',1972),undefined)
assert.equal(exports.legendAvatar('David Beckham'),undefined)
assert.equal(exports.legendAvatar('Leozinho','Magnus',2019),undefined)
assert.equal(exports.legendAvatar('Frank Rijkaard','Milan',1989)?.src,exports.legendAvatar('Frank Rijkaard','Milan',1990)?.src)
assert.notEqual(exports.legendAvatar('Falcão','Internacional',1979)?.src,exports.legendAvatar('Falcão','Malwee/Jaraguá',2004)?.src)
console.log(`PASS ${catalog.length} identities, exact seasons, aliases, real assets, <=60KB and legacy fallback`)
