-- Preparação de 30 s. Só toca salas que optarem pelo novo início.
-- Não cria tabela nem muda política dos modos existentes.
create or replace function public.esc_carr_inicio_personagem(
 p_sala uuid,p_token uuid,p_acao text,p_config jsonb default null,
 p_confirmar boolean default false,p_forcar boolean default false,p_foto text default null
) returns jsonb language plpgsql security definer set search_path=public as $$
declare
 eu uuid:=auth.uid(); s public.esc_carr_sala; ini jsonb; c record; v jsonb;
 pessoas jsonb:='{}'; lista jsonb; ord jsonb; agora timestamptz:=clock_timestamp();
begin
 if eu is null or not public.esc_carr_sou_membro(p_sala) then return jsonb_build_object('erro','sem_permissao');end if;
 if not public.esc_carr_aparelho_confere(p_sala,p_token) then return jsonb_build_object('erro','outro_aparelho');end if;
 select * into s from public.esc_carr_sala where id=p_sala for update;
 if not found then return jsonb_build_object('erro','sala');end if;
 ini:=s.mundo->'inicio';
 if p_acao='iniciar' and s.dono=eu and ini->>'etapa'='leilao' then return jsonb_build_object('ok',true,'ja',true,'inicio',ini);end if;
 if jsonb_array_length(coalesce(s.mundo->'ordem','[]'))>0 then return jsonb_build_object('erro','comecou');end if;
 if p_acao='abrir' then
  if s.dono<>eu then return jsonb_build_object('erro','sem_permissao');end if;
  if ini is not null then return jsonb_build_object('ok',true,'inicio',ini);end if;
  select jsonb_agg(jsonb_build_object('uid',user_id,'nome',nome,'assento',assento) order by assento) into lista from public.esc_carr_clube where sala=p_sala;
  if coalesce(jsonb_array_length(lista),0)<2 then return jsonb_build_object('erro','poucos');end if;
  ini:=jsonb_build_object('id',gen_random_uuid(),'etapa','personagem','ate',agora+interval '30 seconds','clubes',lista,
   'modo',case when p_config->>'modo'='livre' then 'livre' else 'dinamica' end,
   'bots',least(5,greatest(0,coalesce((p_config->>'bots')::integer,3))),
   'baralho',case when s.baralho='br' then 'br' else 'todos' end,
   'tempos',coalesce(p_config->'tempos','{"pausa":60,"rodada":60}'::jsonb));
  update public.esc_carr_sala set mundo=jsonb_build_object('ordem','[]'::jsonb,'inicio',ini),fase='preparo',comandante=dono,
   prazo=agora+interval '30 seconds',atualizado_em=agora where id=p_sala;
 elsif p_acao='escolher' then
  if ini->>'etapa' is distinct from 'personagem' or not exists(select 1 from jsonb_array_elements(ini->'clubes') x where x->>'uid'=eu::text) then return jsonb_build_object('erro','fora_de_hora');end if;
  if not p_confirmar and exists(select 1 from public.esc_carr_clube where sala=p_sala and user_id=eu and publico->'inicioPresidente'->>'id'=ini->>'id') then return jsonb_build_object('ok',true,'inicio',ini);end if;
  -- O cliente não envia peças nem personagem de outra conta. Usa o cadastro já validado do próprio usuário.
  select visual into v from public.esc_presidente where user_id=eu;
  if v is null or coalesce(btrim(v->>'name'),'')='' then
   select jsonb_build_object('version',5,'name',left(nome,40),'outfit','camiseta-branca','appearance',jsonb_build_object('version',16,'hair','none','beard','none')) into v from public.esc_carr_clube where sala=p_sala and user_id=eu;
  end if;
  update public.esc_carr_clube set publico=jsonb_set(coalesce(publico,'{}'),'{inicioPresidente}',jsonb_build_object('id',ini->>'id','visual',v,'confirmado',p_confirmar)),atualizado_em=agora where sala=p_sala and user_id=eu;
 elsif p_acao='fechar' then
  if s.dono<>eu then return jsonb_build_object('erro','sem_permissao');end if;
  if ini->>'etapa'='pronto' then return jsonb_build_object('ok',true,'inicio',ini);end if;
  if ini->>'etapa' is distinct from 'personagem' then return jsonb_build_object('erro','fora_de_hora');end if;
  if (ini->>'ate')::timestamptz>agora and not p_forcar then return jsonb_build_object('erro','tempo');end if;
  for c in select x->>'uid' uid,x->>'nome' nome from jsonb_array_elements(ini->'clubes') x loop
   v:=null;
   select publico->'inicioPresidente'->'visual' into v from public.esc_carr_clube where sala=p_sala and user_id=c.uid::uuid and publico->'inicioPresidente'->>'id'=ini->>'id';
   if v is null then select visual into v from public.esc_presidente where user_id=c.uid::uuid;end if;
   if v is null or coalesce(btrim(v->>'name'),'')='' then v:=jsonb_build_object('version',5,'name',left(c.nome,40),'outfit','camiseta-branca','appearance',jsonb_build_object('version',16,'hair','none','beard','none'));end if;
   pessoas:=pessoas||jsonb_build_object(c.uid,v);
  end loop;
  ini:=ini||jsonb_build_object('etapa','pronto','personagens',pessoas);
  update public.esc_carr_sala set mundo=jsonb_set(mundo,'{inicio}',ini),atualizado_em=agora where id=p_sala;
 elsif p_acao='iniciar' then
  if s.dono<>eu then return jsonb_build_object('erro','sem_permissao');end if;
  if ini->>'etapa' is distinct from 'pronto' then return jsonb_build_object('erro','fora_de_hora');end if;
  if p_foto is null or length(p_foto)<1 or octet_length(p_foto)>2097152 then return jsonb_build_object('erro','foto');end if;
  select jsonb_agg(x->>'uid' order by (x->>'assento')::integer) into ord from jsonb_array_elements(ini->'clubes') x;
  ini:=ini||jsonb_build_object('etapa','leilao');
  -- Foto recuperável + abertura do mundo na mesma transação; resposta perdida não recria o leilão.
  -- 01/12 (sala do Diego + Futpoint presa em "Preparando o leilão"): a trava "uma carreira por aparelho" de esc_carr_privado lê
  -- o aparelho desta sessão; sem isto ela recusava o próprio dono ('carreira_aberta_em_outro_aparelho'). O aparelho já foi conferido acima.
  perform set_config('co2.aparelho',p_token::text,true);
  insert into public.esc_carr_virada(sala,temporada,z,em) values(p_sala,1,p_foto,agora) on conflict(sala,temporada) do nothing;
  insert into public.esc_carr_privado(sala,user_id,dados,atualizado_em) values(p_sala,eu,jsonb_build_object('z',p_foto,'at',floor(extract(epoch from agora)*1000),'t',1,'r',0),agora) on conflict(sala,user_id) do nothing;
  update public.esc_carr_sala set mundo=jsonb_build_object('ordem',ord,'v',1,'inicio',ini,'modo',ini->>'modo','bots',ini->'bots','tempos',ini->'tempos'),
   fase='virada',temporada=1,rodada=0,prazo=null,comandante=dono,atualizado_em=agora where id=p_sala;
 else return jsonb_build_object('erro','acao');
 end if;
 return jsonb_build_object('ok',true,'inicio',ini);
end $$;
revoke all on function public.esc_carr_inicio_personagem(uuid,uuid,text,jsonb,boolean,boolean,text) from public,anon;
grant execute on function public.esc_carr_inicio_personagem(uuid,uuid,text,jsonb,boolean,boolean,text) to authenticated;
