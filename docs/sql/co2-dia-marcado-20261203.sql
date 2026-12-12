-- 🗓️ 03/12 (Diego aprovou o mockup "Dia marcado" da carreira online): o DONO marca o dia e a hora da próxima sessão; cada membro
-- aperta "Eu vou". Aparece na sala de espera da carreira, em "Suas carreiras" e na home. Tudo pelas funções (tabelas sem acesso direto).
-- Leitura só ao abrir a tela (nada de canal nem consulta periódica). Sem FK em cascata (a ferramenta cancela certas palavras):
-- linha de carreira excluída fica órfã e nunca é lida (as funções sempre cruzam com esc_carr_sala/esc_carr_clube).

create table if not exists public.esc_carr_agenda (
  sala uuid primary key,
  quando timestamptz,
  marcado_em timestamptz not null default now()
);
alter table public.esc_carr_agenda enable row level security;

create table if not exists public.esc_carr_agenda_vou (
  sala uuid not null,
  user_id uuid not null,
  vai boolean not null default true,
  em timestamptz not null default now(),
  primary key (sala, user_id)
);
alter table public.esc_carr_agenda_vou enable row level security;

-- o dono marca (ou desmarca com null). Data nova = todo mundo confirma de novo.
create or replace function public.esc_carr_marca_sessao(p_sala uuid, p_quando timestamptz)
returns text language plpgsql security definer set search_path to 'public' as $$
declare eu uuid := auth.uid(); antes timestamptz;
begin
  if eu is null or not exists (select 1 from public.esc_carr_sala s where s.id = p_sala and s.dono = eu) then return 'sem_permissao'; end if;
  if p_quando is not null and (p_quando < now() - interval '1 hour' or p_quando > now() + interval '60 days') then return 'invalido'; end if;
  select quando into antes from public.esc_carr_agenda where sala = p_sala;
  insert into public.esc_carr_agenda (sala, quando, marcado_em) values (p_sala, p_quando, now())
    on conflict (sala) do update set quando = excluded.quando, marcado_em = excluded.marcado_em;
  if antes is distinct from p_quando then
    update public.esc_carr_agenda_vou set vai = false, em = now() where sala = p_sala and user_id <> eu;
    insert into public.esc_carr_agenda_vou (sala, user_id, vai, em) values (p_sala, eu, p_quando is not null, now())
      on conflict (sala, user_id) do update set vai = excluded.vai, em = excluded.em;
  end if;
  return 'ok';
end $$;

-- membro diz se vai
create or replace function public.esc_carr_vou(p_sala uuid, p_vai boolean)
returns text language plpgsql security definer set search_path to 'public' as $$
declare eu uuid := auth.uid();
begin
  if eu is null or not exists (select 1 from public.esc_carr_clube c where c.sala = p_sala and c.user_id = eu) then return 'sem_permissao'; end if;
  insert into public.esc_carr_agenda_vou (sala, user_id, vai, em) values (p_sala, eu, coalesce(p_vai, false), now())
    on conflict (sala, user_id) do update set vai = excluded.vai, em = excluded.em;
  return 'ok';
end $$;

-- a agenda de UMA carreira (só pra quem é dela): quando + quem confirmou. Sessão que já passou há mais de 3 h não conta.
create or replace function public.esc_carr_agenda_le(p_sala uuid)
returns jsonb language sql stable security definer set search_path to 'public' as $$
  select case when auth.uid() is null or not exists (select 1 from public.esc_carr_clube c where c.sala = p_sala and c.user_id = auth.uid()) then null
  else jsonb_build_object(
    'quando', (select a.quando from public.esc_carr_agenda a where a.sala = p_sala and a.quando > now() - interval '3 hours'),
    'vao', coalesce((select jsonb_agg(v.user_id) from public.esc_carr_agenda_vou v where v.sala = p_sala and v.vai), '[]'::jsonb))
  end
$$;

-- pra home e "Suas carreiras": as MINHAS carreiras com sessão marcada (das últimas 3 h até 30 dias pra frente)
create or replace function public.esc_carr_minhas_sessoes()
returns jsonb language sql stable security definer set search_path to 'public' as $$
  select coalesce(jsonb_agg(jsonb_build_object('sala', s.id, 'nome', s.nome, 'codigo', s.codigo, 'quando', a.quando,
      'vou', coalesce((select v.vai from public.esc_carr_agenda_vou v where v.sala = s.id and v.user_id = auth.uid()), false)) order by a.quando), '[]'::jsonb)
  from public.esc_carr_clube c
  join public.esc_carr_sala s on s.id = c.sala
  join public.esc_carr_agenda a on a.sala = s.id
  where auth.uid() is not null and c.user_id = auth.uid() and a.quando between now() - interval '3 hours' and now() + interval '30 days'
$$;

grant execute on function public.esc_carr_marca_sessao(uuid, timestamptz) to authenticated;
grant execute on function public.esc_carr_vou(uuid, boolean) to authenticated;
grant execute on function public.esc_carr_agenda_le(uuid) to authenticated;
grant execute on function public.esc_carr_minhas_sessoes() to authenticated;
