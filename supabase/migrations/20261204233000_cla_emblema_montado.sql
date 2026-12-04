-- 🎨 04/12 (Diego: "ou ele usa o escudo de batismo ou troca por outro… o escudo de batismo ele nunca perderá… mais opções de cores
-- e emojis"): o LÍDER de qualquer clã troca o emblema por um pronto (e:N) ou por um MONTADO (k:cor1-cor2-formato-desenho-emoji).
-- O escudo do batismo/pago (escudo:…) fica guardado em `emblema_fixo` e o líder volta pra ele quando quiser.
alter table public.esc_clas add column if not exists emblema_fixo text;
update public.esc_clas set emblema_fixo = emblema where emblema like 'escudo:%' and emblema_fixo is null;

create or replace function public.esc_cla_guarda_escudo() returns trigger language plpgsql set search_path = public as $$
begin
  if new.emblema like 'escudo:%' then new.emblema_fixo := new.emblema; end if;
  return new;
end $$;
create trigger esc_cla_guarda_escudo_trg before insert or update of emblema on public.esc_clas
for each row execute function public.esc_cla_guarda_escudo();

create or replace function public.esc_cla_emblema(p_emblema text, p_cla bigint) returns jsonb language plpgsql security definer set search_path = public as $$
declare c bigint := public.esc_cla_meu_alvo(p_cla); k esc_clas;
begin
  if c is null then return jsonb_build_object('erro', 'nao_pode'); end if;
  select * into k from esc_clas where id = c;
  if k.lider <> auth.uid() then return jsonb_build_object('erro', 'nao_pode'); end if;
  if not (coalesce(p_emblema, '') ~ '^e:[0-7]$'
       or coalesce(p_emblema, '') ~ '^k:([0-9]|1[0-7])-([0-9]|1[0-7])-[0-3]-[0-3]-([0-9]|[1-3][0-9]|4[0-7])$'
       or (k.emblema_fixo is not null and p_emblema = k.emblema_fixo)) then
    return jsonb_build_object('erro', 'nao_pode'); end if;
  update esc_clas set emblema = p_emblema where id = c;
  update esc_cache_rpc set em = now() - interval '1 hour' where chave = 'cla_ranking';
  return jsonb_build_object('ok', true);
end $$;
grant execute on function public.esc_cla_emblema(text, bigint) to authenticated;

create or replace function public.esc_cla_emblema_fixo(p_cla bigint) returns text language sql stable security definer set search_path = public as $$
  select emblema_fixo from esc_clas where id = p_cla
$$;
grant execute on function public.esc_cla_emblema_fixo(bigint) to authenticated;
