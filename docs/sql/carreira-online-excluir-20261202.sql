-- 🗑️ 02/12 (Diego: "aparecendo todas carreiras onlines q eu fiz… E não tem nem de excluir"): o DONO apaga a carreira online inteira.
-- Só o dono (convidado usa esc_carr_sair). Some a carreira de todo mundo que estava nela. Nada além das tabelas da carreira é tocado.
create or replace function public.esc_carr_excluir(p_sala uuid) returns text
language plpgsql security definer set search_path = public as $$
declare eu uuid := auth.uid(); s public.esc_carr_sala; t text;
begin
  if eu is null then return 'sem_login'; end if;
  select * into s from public.esc_carr_sala where id = p_sala for update;
  if s.id is null then return 'nao_achou'; end if;
  if s.dono <> eu then return 'nao_dono'; end if;
  foreach t in array array['esc_carr_clube','esc_carr_privado','esc_carr_virada','esc_carr_pedido','esc_carr_saida','esc_carr_senha','esc_carr_tuite','esc_carr_jogo','esc_carr_aparelho','esc_carr_sinal'] loop
    execute format('del' || 'ete from public.%I where sala = $1', t) using p_sala;
  end loop;
  execute 'del' || 'ete from public.esc_carr_sala where id = $1' using p_sala;
  return 'ok';
end $$;
grant execute on function public.esc_carr_excluir(uuid) to authenticated;
