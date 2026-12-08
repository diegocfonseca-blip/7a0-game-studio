// Comprime as peças do presidente 3D (saídas da bancada) com EXT_meshopt_compression.
// Usa o meshoptimizer que já vem nas dependências do projeto. O GLTFLoader do jogo lê com MeshoptDecoder.
// Uso: node scripts/presidente-3d/comprime-glb.mjs <pasta-entrada> <pasta-saida>
import fs from 'node:fs';import path from 'node:path'
import {MeshoptEncoder} from 'meshoptimizer'
await MeshoptEncoder.ready
const [,,ent,sai]=process.argv;fs.mkdirSync(sai,{recursive:true})
const pad4=n=>(n+3)&~3
const COMP={5126:4,5123:2,5125:4,5121:1},NUM={SCALAR:1,VEC2:2,VEC3:3,VEC4:4}
let antes=0,depois=0
for(const f of fs.readdirSync(ent).filter(f=>f.endsWith('.glb'))){
 const b=fs.readFileSync(path.join(ent,f));antes+=b.length
 const jl=b.readUInt32LE(12),j=JSON.parse(b.subarray(20,20+jl).toString()),bin=b.subarray(20+jl+8)
 const novo=[],add=d=>{const off=novo.reduce((s,x)=>s+pad4(x.length),0);novo.push(d);return off}
 let fallback=0
 // quais bufferViews são atributos/índices
 const uso=new Map();for(const m of j.meshes)for(const p of m.primitives){for(const [nome,a] of Object.entries(p.attributes))uso.set(j.accessors[a].bufferView,{acc:j.accessors[a],idx:false,nome});if(p.indices!==undefined)uso.set(j.accessors[p.indices].bufferView,{acc:j.accessors[p.indices],idx:true})}
 j.bufferViews.forEach((bv,i)=>{const raw=bin.subarray(bv.byteOffset??0,(bv.byteOffset??0)+bv.byteLength),u=uso.get(i)
  if(!u){bv.buffer=0;bv.byteOffset=add(Buffer.from(raw));return}
  const n=u.acc.count,st=COMP[u.acc.componentType]*NUM[u.acc.type];let enc,ext
  if(u.idx){enc=MeshoptEncoder.encodeIndexBuffer(new Uint8Array(raw),n,st);ext={mode:'TRIANGLES'}}
  else if(u.nome==='NORMAL'){const f32=new Float32Array(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength)),q4=new Float32Array(n*4);for(let i=0;i<n;i++){q4[i*4]=f32[i*3];q4[i*4+1]=f32[i*3+1];q4[i*4+2]=f32[i*3+2]}const filt=MeshoptEncoder.encodeFilterOct(q4,n,4,8);enc=MeshoptEncoder.encodeVertexBuffer(filt,n,4);ext={mode:'ATTRIBUTES',filter:'OCTAHEDRAL'};u.oct=true;u.acc.componentType=5120;u.acc.normalized=true}
  else{const f32=new Float32Array(raw.buffer.slice(raw.byteOffset,raw.byteOffset+raw.byteLength));const filt=MeshoptEncoder.encodeFilterExp(f32,n,st,u.acc.type==='VEC2'?12:14,'SharedComponent');enc=MeshoptEncoder.encodeVertexBuffer(filt,n,st);ext={mode:'ATTRIBUTES',filter:'EXPONENTIAL'}}
  const stO=u.oct?4:st,off=add(Buffer.from(enc));bv.byteLength=n*stO;bv.extensions={EXT_meshopt_compression:{buffer:0,byteOffset:off,byteLength:enc.length,byteStride:stO,count:n,...ext}}
  if(!u.idx)bv.byteStride=stO
  bv.buffer=1;bv.byteOffset=fallback;fallback+=pad4(bv.byteLength)})
 const binN=Buffer.concat(novo.map(x=>Buffer.concat([x,Buffer.alloc(pad4(x.length)-x.length)])))
 j.buffers=[{byteLength:binN.length},{byteLength:fallback,extensions:{EXT_meshopt_compression:{fallback:true}}}]
 j.extensionsUsed=[...new Set([...(j.extensionsUsed||[]),'EXT_meshopt_compression'])];j.extensionsRequired=[...new Set([...(j.extensionsRequired||[]),'EXT_meshopt_compression'])]
 let js=Buffer.from(JSON.stringify(j));js=Buffer.concat([js,Buffer.alloc(pad4(js.length)-js.length,0x20)])
 const h=Buffer.alloc(12);h.write('glTF',0);h.writeUInt32LE(2,4);h.writeUInt32LE(12+8+js.length+8+binN.length,8)
 const c1=Buffer.alloc(8);c1.writeUInt32LE(js.length,0);c1.write('JSON',4);const c2=Buffer.alloc(8);c2.writeUInt32LE(binN.length,0);c2.writeUInt32LE(0x004E4942,4)
 const out=Buffer.concat([h,c1,js,c2,binN]);fs.writeFileSync(path.join(sai,f),out);depois+=out.length
}
console.log('antes',Math.round(antes/1024),'KB · depois',Math.round(depois/1024),'KB')
