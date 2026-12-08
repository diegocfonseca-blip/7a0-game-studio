-- 🖋 08/12 (Diego: "o escudo de batismo, mascote, gala e etc não é pelo nome, é sim pelo e-mail"): a tabela das divisões e o perfil
-- público achavam o escudo pelo NOME do time (o Duarte FC jogando como "São Duarte FC" saía com escudo genérico e o perfil mostrava o
-- clube da última carreira, Santa Cruz). Esta função devolve, pra cada conta, o clube do BATISMO pelo e-mail (esc_socios.escudo_time,
-- sócio em dia). Só o nome do clube batizado sai (já é público no Salão dos Batismos); o e-mail nunca sai do servidor.
create or replace function public.esc_batismos_das_contas(p_uids uuid[])
 returns jsonb language sql stable security definer set search_path to 'public'
as $$
  select coalesce(jsonb_object_agg(u.id::text, s.escudo_time), '{}'::jsonb)
  from auth.users u join esc_socios s on lower(s.email) = lower(u.email)
  where u.id = any(p_uids[1:200]) and coalesce(trim(s.escudo_time), '') <> '' and (s.valido_ate is null or s.valido_ate > now())
$$;
grant execute on function public.esc_batismos_das_contas(uuid[]) to anon, authenticated;
