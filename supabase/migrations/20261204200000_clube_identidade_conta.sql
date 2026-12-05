-- 🎨 04/12 (Diego, opção A): a personalização do clube (escudo, manto, ônibus, bandeirão e tema) passa a ser da CONTA,
-- só pra quem tem plano, e a sala inteira vê. Antes ficava só no navegador do dono e só ele via.
-- Grava só por RPC (sem policy de escrita); a sala lê pela conta de quem está sentado, igual aos mimos/mantos (esc_mimos_sala).
create table if not exists public.esc_clube_identidade (
  user_id uuid primary key references auth.users(id) on delete cascade,
  dados jsonb not null default '{}'::jsonb,
  atualizado_em timestamptz not null default now()
);
alter table public.esc_clube_identidade enable row level security;

-- a minha (pra tela da Loja e pros meus jogos): pago = pode aplicar
create or replace function public.esc_identidade_minha() returns jsonb
language sql stable security definer set search_path = public as $$
  select jsonb_build_object(
    'pago', coalesce((public.esc_direitos_de(u.email)->>'pago')::boolean, false),
    'dados', coalesce((select i.dados from public.esc_clube_identidade i where i.user_id = u.id), '{}'::jsonb))
  from auth.users u where u.id = auth.uid()
$$;

-- grava (só com plano; até 4 KB; o aparelho já valida o formato e a leitura valida de novo)
create or replace function public.esc_identidade_salvar(p_dados jsonb) returns jsonb
language plpgsql security definer set search_path = public as $$
declare eu uuid := auth.uid(); em text;
begin
  if eu is null then return jsonb_build_object('erro', 'login'); end if;
  select email into em from auth.users where id = eu;
  if not coalesce((public.esc_direitos_de(em)->>'pago')::boolean, false) then return jsonb_build_object('erro', 'plano'); end if;
  if p_dados is null or jsonb_typeof(p_dados) <> 'object' or length(p_dados::text) > 4000 then return jsonb_build_object('erro', 'formato'); end if;
  insert into public.esc_clube_identidade (user_id, dados, atualizado_em) values (eu, p_dados, now())
    on conflict (user_id) do update set dados = excluded.dados, atualizado_em = now();
  return jsonb_build_object('ok', true);
end $$;

-- a sala: a personalização de quem está sentado e TEM plano em dia (plano acabou = volta o padrão)
create or replace function public.esc_identidades_sala(p_room uuid)
returns table(player_index int, dados jsonb)
language sql stable security definer set search_path = public as $$
  select rp.player_index, i.dados
  from public.room_players rp
  join public.esc_clube_identidade i on i.user_id = rp.user_id
  join auth.users u on u.id = rp.user_id
  where rp.room_id = p_room and i.dados <> '{}'::jsonb
    and coalesce((public.esc_direitos_de(u.email)->>'pago')::boolean, false)
$$;

grant execute on function public.esc_identidade_minha() to authenticated;
grant execute on function public.esc_identidade_salvar(jsonb) to authenticated;
grant execute on function public.esc_identidades_sala(uuid) to anon, authenticated;
