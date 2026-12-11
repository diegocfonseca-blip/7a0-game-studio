-- 📐 LEILÃO FANTASY — formação sai das posições compradas (11/12, Diego: "4 atacantes, 2 meias, 2 zag e 2 lat = 4-2-4…").
-- Mesma régua de src/escalacao/fantasy/motor.ts (LIMITE_POS / cabe / proximaVagaAuto):
--   1 GOL · até 2 LAT · até 3 ZAG · até 5 MEI · até 4 ATA · defesa (LAT+ZAG) ≥ 3 · meio ≥ 2. Os 11 comprados jogam todos.
-- O lance só entra se o time (comprados + lances abertos) continuar cabendo; a vaga vazia no fechamento é completada
-- na ordem do motor (rumo ao 4-3-3). A coluna `formacao` de esc_fantasy_membros fica parada (ninguém mais lê).

create or replace function public.esc_fantasy_cabe(g int, lat int, zag int, mei int, ata int)
 returns boolean language sql immutable set search_path to 'public'
as $$ select g + lat + zag + mei + ata <= 11 and g <= 1 and lat <= 2 and zag <= 3 and mei <= 5 and ata <= 4
  and (1 - g) + greatest(0, 3 - lat - zag) + greatest(0, 2 - mei) <= 11 - (g + lat + zag + mei + ata) $$;

-- quantos de cada posição o técnico tem (comprados) + lances abertos do dia de mercado (opcional)
create or replace function public.esc_fantasy_conta(p_liga uuid, p_user uuid, p_dia int, p_com_lances boolean, p_menos text default null)
 returns int[] language sql stable security definer set search_path to 'public'
as $$ select array[count(*) filter (where pos = 'GOL'), count(*) filter (where pos = 'LAT'), count(*) filter (where pos = 'ZAG'),
                   count(*) filter (where pos = 'MEI'), count(*) filter (where pos = 'ATA')]::int[]
  from (select k.pos from esc_fantasy_elenco e join esc_fantasy_cartas k on k.id = e.carta where e.liga = p_liga and e.user_id = p_user
        union all
        select k.pos from esc_fantasy_lances x join esc_fantasy_cartas k on k.id = x.carta
        where p_com_lances and x.liga = p_liga and x.user_id = p_user and x.dia = p_dia and x.status = 'aberto' and x.carta is distinct from p_menos) t $$;

create or replace function public.esc_fantasy_cabe_mais(q int[], p_pos text)
 returns boolean language sql immutable set search_path to 'public'
as $$ select esc_fantasy_cabe(q[1] + (p_pos = 'GOL')::int, q[2] + (p_pos = 'LAT')::int, q[3] + (p_pos = 'ZAG')::int,
                              q[4] + (p_pos = 'MEI')::int, q[5] + (p_pos = 'ATA')::int) $$;

-- os 11 que jogam = todos os comprados
create or replace function public.esc_fantasy_onze(p_liga uuid, p_user uuid, p_dia int)
 returns text[] language sql stable security definer set search_path to 'public'
as $$ select coalesce(array_agg(carta), '{}') from esc_fantasy_elenco where liga = p_liga and user_id = p_user $$;

-- a próxima vaga que o jogo completa (mesma ordem do motor: a posição mais longe do 4-3-3 entre as que cabem)
create or replace function public.esc_fantasy_vaga_auto(q int[])
 returns text language sql immutable set search_path to 'public'
as $$ select p from (values ('GOL', 1, 1), ('LAT', 2, 2), ('ZAG', 3, 2), ('MEI', 4, 3), ('ATA', 5, 3)) v(p, i, alvo)
  where q[1] + q[2] + q[3] + q[4] + q[5] < 11 and esc_fantasy_cabe_mais(q, p)
  order by alvo - q[i] desc, i limit 1 $$;

create or replace function public.esc_fantasy_resolve(p_liga uuid, p_dia int)
 returns void language plpgsql security definer set search_path to 'public'
as $$
declare l record; m record; pos text; c record; preco int; q int[];
begin
  perform pg_advisory_xact_lock(hashtext('esc_fantasy_resolve_' || p_liga || '_' || p_dia));
  if exists (select 1 from esc_fantasy_fechados where liga = p_liga and dia = p_dia) then return; end if;
  for l in select x.*, k.pos from esc_fantasy_lances x join esc_fantasy_cartas k on k.id = x.carta
           where x.liga = p_liga and x.dia = p_dia and x.status = 'aberto' order by x.valor desc, x.criado_em loop
    if exists (select 1 from esc_fantasy_lances y where y.liga = p_liga and y.dia = p_dia and y.carta = l.carta and y.status = 'levou') then
      update esc_fantasy_lances set status = 'perdeu' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    elsif not exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = l.carta)
      and (select bolso from esc_fantasy_membros where liga = p_liga and user_id = l.user_id) >= l.valor
      and esc_fantasy_cabe_mais(esc_fantasy_conta(p_liga, l.user_id, p_dia, false), l.pos) then
      insert into esc_fantasy_elenco (liga, carta, user_id, pago) values (p_liga, l.carta, l.user_id, l.valor);
      update esc_fantasy_membros set bolso = bolso - l.valor where liga = p_liga and user_id = l.user_id;
      update esc_fantasy_lances set status = 'levou' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    else
      update esc_fantasy_lances set status = 'perdeu' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    end if;
  end loop;
  for l in select x.*, k.pos from esc_fantasy_lances x join esc_fantasy_cartas k on k.id = x.carta
           where x.liga = p_liga and x.dia = p_dia and x.status = 'perdeu' and x.planob is not null
           order by coalesce(x.planob_valor, 0) desc, x.criado_em loop
    if not exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = l.planob)
      and coalesce(l.planob_valor, 0) >= esc_fantasy_preco(l.planob, esc_fantasy_dia_preco(p_dia))
      and (select bolso from esc_fantasy_membros where liga = p_liga and user_id = l.user_id) >= coalesce(l.planob_valor, 0)
      and esc_fantasy_cabe_mais(esc_fantasy_conta(p_liga, l.user_id, p_dia, false), l.pos) then
      insert into esc_fantasy_elenco (liga, carta, user_id, pago) values (p_liga, l.planob, l.user_id, l.planob_valor);
      update esc_fantasy_membros set bolso = bolso - l.planob_valor where liga = p_liga and user_id = l.user_id;
      update esc_fantasy_lances set status = 'planob' where liga = p_liga and user_id = l.user_id and dia = p_dia and carta = l.carta;
    end if;
  end loop;
  -- vaga vazia: o livre mais barato da posição que o jogo escolhe (cobrado do bolso; sem dinheiro, de graça)
  for m in select * from esc_fantasy_membros where liga = p_liga loop
    loop
      q := esc_fantasy_conta(p_liga, m.user_id, p_dia, false);
      pos := esc_fantasy_vaga_auto(q);
      exit when pos is null;
      select k.* into c from esc_fantasy_cartas k
        where k.pos = pos and not exists (select 1 from esc_fantasy_elenco e where e.liga = p_liga and e.carta = k.id)
        order by esc_fantasy_preco(k.id, esc_fantasy_dia_preco(p_dia)), k.hi desc, k.id limit 1;
      exit when c.id is null;
      preco := esc_fantasy_preco(c.id, esc_fantasy_dia_preco(p_dia));
      if (select bolso from esc_fantasy_membros where liga = p_liga and user_id = m.user_id) < preco then preco := 0; end if;
      insert into esc_fantasy_elenco (liga, carta, user_id, pago) values (p_liga, c.id, m.user_id, preco);
      update esc_fantasy_membros set bolso = bolso - preco where liga = p_liga and user_id = m.user_id;
      insert into esc_fantasy_escalacao (liga, user_id, dia, cartas, auto) values (p_liga, m.user_id, p_dia, '{}', array[c.id])
        on conflict (liga, user_id, dia) do update set auto = esc_fantasy_escalacao.auto || excluded.auto;
    end loop;
  end loop;
  update esc_fantasy_lances set status = 'nada' where liga = p_liga and dia = p_dia and status = 'aberto';
  if p_dia <> -1000 then
    for m in select * from esc_fantasy_membros where liga = p_liga loop
      insert into esc_fantasy_escalacao (liga, user_id, dia, cartas, capitao)
      values (p_liga, m.user_id, p_dia, esc_fantasy_onze(p_liga, m.user_id, p_dia), m.capitao)
      on conflict (liga, user_id, dia) do update set cartas = excluded.cartas, capitao = excluded.capitao;
      update esc_fantasy_escalacao set capitao = null where liga = p_liga and user_id = m.user_id and dia = p_dia and not (capitao = any(cartas));
    end loop;
  end if;
  insert into esc_fantasy_fechados (liga, dia) values (p_liga, p_dia);
end $$;

create or replace function public.esc_fantasy_lance(p_liga uuid, p_carta text, p_valor int, p_planob text default null, p_planob_valor int default null)
 returns jsonb language plpgsql security definer set search_path to 'public'
as $$
declare d int; m record; vagas int; soma int; pos text;
begin
  select * into m from esc_fantasy_membros where liga = p_liga and user_id = auth.uid();
  if m.user_id is null then return jsonb_build_object('erro', 'membro'); end if;
  if (select status from esc_fantasy_ligas where id = p_liga) not in ('leilao', 'rodando') then return jsonb_build_object('erro', 'fechado'); end if;
  d := esc_fantasy_dia_mercado(p_liga);
  select k.pos into pos from esc_fantasy_cartas k where k.id = p_carta;
  if pos is null then return jsonb_build_object('erro', 'carta'); end if;
  if exists (select 1 from esc_fantasy_elenco where liga = p_liga and carta = p_carta) then return jsonb_build_object('erro', 'tem_dono'); end if;
  if p_valor < esc_fantasy_preco(p_carta, esc_fantasy_dia_preco(d)) then return jsonb_build_object('erro', 'minimo', 'preco', esc_fantasy_preco(p_carta, esc_fantasy_dia_preco(d))); end if;
  if p_planob is not null and ((select k.pos from esc_fantasy_cartas k where k.id = p_planob) is distinct from pos or p_planob = p_carta) then
    return jsonb_build_object('erro', 'planob_pos'); end if;
  if not esc_fantasy_cabe_mais(esc_fantasy_conta(p_liga, auth.uid(), d, true, p_carta), pos) then
    return jsonb_build_object('erro', 'posicao'); end if;
  vagas := 11 - (select count(*) from esc_fantasy_elenco where liga = p_liga and user_id = auth.uid());
  if not exists (select 1 from esc_fantasy_lances where liga = p_liga and user_id = auth.uid() and dia = d and carta = p_carta and status = 'aberto')
     and (select count(*) from esc_fantasy_lances where liga = p_liga and user_id = auth.uid() and dia = d and status = 'aberto') >= vagas then
    return jsonb_build_object('erro', 'vagas'); end if;
  soma := coalesce((select sum(valor) from esc_fantasy_lances where liga = p_liga and user_id = auth.uid() and dia = d and status = 'aberto' and carta <> p_carta), 0);
  if soma + p_valor > m.bolso then return jsonb_build_object('erro', 'bolso'); end if;
  insert into esc_fantasy_lances (liga, user_id, dia, carta, valor, planob, planob_valor)
  values (p_liga, auth.uid(), d, p_carta, p_valor, p_planob, case when p_planob is null then null else greatest(coalesce(p_planob_valor, 1), esc_fantasy_preco(p_planob, esc_fantasy_dia_preco(d))) end)
  on conflict (liga, user_id, dia, carta) do update set valor = excluded.valor, planob = excluded.planob, planob_valor = excluded.planob_valor, status = 'aberto', criado_em = now();
  return jsonb_build_object('ok', true);
end $$;
