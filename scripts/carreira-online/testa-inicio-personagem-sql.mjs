import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const {PGlite}=await import(process.env.CO2_PGLITE_PATH??'/tmp/co2-inicio-pg/node_modules/@electric-sql/pglite/dist/index.js')
const db=new PGlite(),host='00000000-0000-4000-8000-000000000001',guest='00000000-0000-4000-8000-000000000002',outsider='00000000-0000-4000-8000-000000000003',room='00000000-0000-4000-8000-000000000010',token='00000000-0000-4000-8000-000000000099'
await db.exec(`create role anon;create role authenticated;create schema auth;
 create function auth.uid() returns uuid language sql stable as $$select nullif(current_setting('request.jwt.claim.sub',true),'')::uuid$$;
 create table esc_carr_sala(id uuid primary key,dono uuid,comandante uuid,baralho text,temporada int default 1,rodada int default 0,fase text default 'espera',mundo jsonb default '{}',prazo timestamptz,atualizado_em timestamptz);
 create table esc_carr_clube(sala uuid,user_id uuid,assento int,nome text,publico jsonb default '{}',atualizado_em timestamptz,primary key(sala,user_id));
 create table esc_presidente(user_id uuid primary key,visual jsonb);
 create table esc_carr_virada(sala uuid,temporada int,z text,em timestamptz,primary key(sala,temporada));
 create table esc_carr_privado(sala uuid,user_id uuid,dados jsonb,atualizado_em timestamptz,primary key(sala,user_id));
 create function esc_carr_sou_membro(s uuid) returns boolean language sql as $$select exists(select 1 from esc_carr_clube where sala=s and user_id=auth.uid())$$;
 create function esc_carr_aparelho_confere(s uuid,t uuid) returns boolean language sql as $$select t='${token}'::uuid and esc_carr_sou_membro(s)$$;
 insert into esc_carr_sala(id,dono,baralho)values('${room}','${host}','todos');
 insert into esc_carr_clube(sala,user_id,assento,nome)values('${room}','${host}',0,'Neymarzetti'),('${room}','${guest}',1,'Futpoint FC');
 insert into esc_presidente values('${host}','{"version":5,"name":"Diego","outfit":"camiseta-branca"}'),('${guest}','{"version":5,"name":"Futpoint","outfit":"camiseta-branca"}');`)
await db.exec(readFileSync('docs/sql/carreira-online-inicio-personagem-20261201.sql','utf8'))
const as=async uid=>{await db.query("select set_config('request.jwt.claim.sub',$1,false)",[uid])}
const call=async(acao,opts={})=>(await db.query('select esc_carr_inicio_personagem($1,$2,$3,$4,$5,$6,$7) r',[room,opts.token??token,acao,opts.config??null,opts.confirmar??false,opts.forcar??false,opts.foto??null])).rows[0].r
await as(outsider);assert.equal((await call('abrir')).erro,'sem_permissao')
await as(guest);assert.equal((await call('abrir')).erro,'sem_permissao')
await as(host);assert.equal((await call('abrir',{token:host})).erro,'outro_aparelho')
let r=await call('abrir',{config:{modo:'dinamica',bots:3,tempos:{pausa:60,rodada:60}}});assert.equal(r.ok,true)
const first=r.inicio;assert.equal(first.etapa,'personagem');assert.equal(first.clubes.length,2)
assert.ok(Date.parse(first.ate)-Date.now()>28000&&Date.parse(first.ate)-Date.now()<=31000)
assert.equal((await call('abrir')).inicio.ate,first.ate,'Reabrir não reinicia os 30 segundos')
await call('escolher',{confirmar:true});await call('escolher')
let own=(await db.query('select publico from esc_carr_clube where user_id=$1',[host])).rows[0].publico.inicioPresidente
assert.equal(own.visual.name,'Diego');assert.equal(own.confirmado,true,'Sugestão posterior não desfaz confirmação')
await as(guest);await call('escolher',{confirmar:true});assert.equal((await call('fechar',{forcar:true})).erro,'sem_permissao')
await as(host);assert.equal((await call('fechar')).erro,'tempo','Antes de zerar exige confirmação expressa do host')
r=await call('fechar',{forcar:true});assert.equal(r.ok,true);assert.equal(r.inicio.personagens[host].name,'Diego');assert.equal(r.inicio.personagens[guest].name,'Futpoint')
await as(guest);assert.equal((await call('escolher')).erro,'fora_de_hora');assert.equal((await call('iniciar',{foto:'x'})).erro,'sem_permissao')
await as(host);assert.equal((await call('iniciar')).erro,'foto')
assert.equal((await db.query('select count(*)::int n from esc_carr_virada')).rows[0].n,0)
assert.equal((await call('iniciar',{foto:'foto-inicial'})).ok,true)
assert.equal((await call('iniciar',{foto:'não deve substituir'})).ja,true)
assert.equal((await db.query('select z from esc_carr_virada')).rows[0].z,'foto-inicial')
assert.equal((await db.query('select dados from esc_carr_privado')).rows[0].dados.z,'foto-inicial')
const world=(await db.query('select mundo,fase from esc_carr_sala')).rows[0]
assert.deepEqual(world.mundo.ordem,[host,guest]);assert.equal(world.fase,'virada');assert.equal(world.mundo.inicio.etapa,'leilao')
assert.equal((await call('abrir')).erro,'comecou')
const grants=(await db.query("select has_function_privilege('anon','esc_carr_inicio_personagem(uuid,uuid,text,jsonb,boolean,boolean,text)','execute') a,has_function_privilege('authenticated','esc_carr_inicio_personagem(uuid,uuid,text,jsonb,boolean,boolean,text)','execute') b")).rows[0]
assert.equal(grants.a,false);assert.equal(grants.b,true)
// Segunda sala isolada: expirou sem confirmação; usa o personagem salvo ou básico, sem perder clube.
await db.exec(`delete from esc_carr_virada;delete from esc_carr_privado;update esc_carr_sala set mundo='{}',fase='espera';update esc_carr_clube set publico='{}';delete from esc_presidente where user_id='${guest}';`)
await call('abrir',{config:{modo:'livre',bots:0}})
await db.exec("update esc_carr_sala set mundo=jsonb_set(mundo,'{inicio,ate}',to_jsonb((now()-interval '1 second')::text))")
r=await call('fechar');assert.equal(r.ok,true);assert.equal(r.inicio.modo,'livre');assert.equal(r.inicio.personagens[guest].outfit,'camiseta-branca');assert.equal(r.inicio.personagens[guest].name,'Futpoint FC')
assert.equal((await db.query('select count(*)::int n from esc_carr_clube')).rows[0].n,2)
console.log('PASS SQL: 30s sem reinício, confirmação antecipada, host/conta/aparelho, personagem próprio, fallback grátis, prazo esgotado, leilão idempotente e snapshot atômico')
await db.close()
