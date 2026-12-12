create function public.esc_protege_tema_escudo_plano()
returns trigger
language plpgsql
security definer
set search_path = ''
as $$
declare
  tema_novo text := new.game_state ->> 'tema';
  tema_anterior jsonb;
  permitido boolean;
begin
  if tema_novo is null or not starts_with(tema_novo, 'escudo-plano:') then
    return new;
  end if;

  if tg_op = 'UPDATE' then
    tema_anterior := old.game_state -> 'tema';
    if tema_anterior is not distinct from new.game_state -> 'tema' then
      return new;
    end if;
  end if;

  if auth.uid() = new.host_id and char_length(tema_novo) <= 900 then
    select coalesce((public.esc_direitos_de(u.email) ->> 'pago')::boolean, false)
      into permitido
      from auth.users u where u.id = new.host_id;
  end if;

  if permitido is not true then
    if tema_anterior is null then
      new.game_state := new.game_state - 'tema';
    else
      new.game_state := jsonb_set(new.game_state, '{tema}', tema_anterior);
    end if;
  end if;
  return new;
end;
$$;

revoke all on function public.esc_protege_tema_escudo_plano() from public, anon, authenticated;

create trigger esc_protege_tema_escudo_plano_trg
before insert or update of game_state on public.game_rooms
for each row execute function public.esc_protege_tema_escudo_plano();

create function public.esc_troca_tema_espera(p_sala uuid, p_tema text)
returns boolean
language sql
security invoker
set search_path = ''
as $$
  with alterada as (
    update public.game_rooms as sala
    set game_state = case
      when p_tema is null then coalesce(sala.game_state, '{}'::jsonb) - 'tema'
      else jsonb_set(coalesce(sala.game_state, '{}'::jsonb), '{tema}', to_jsonb(p_tema))
    end
    where sala.id = p_sala and sala.host_id = auth.uid() and sala.status = 'waiting'
      and (p_tema is null or char_length(p_tema) <= 900)
    returning sala.game_state ->> 'tema' as tema
  )
  select exists (select 1 from alterada where tema is not distinct from p_tema);
$$;

revoke all on function public.esc_troca_tema_espera(uuid, text) from public, anon;
grant execute on function public.esc_troca_tema_espera(uuid, text) to authenticated;
