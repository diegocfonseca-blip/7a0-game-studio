-- ⚔️ 03/12 (print do Diego: "Nenhum clã ainda" na aba Clãs). APLICADO.
-- O esc_cla_ranking chamava esc_cla_json por clã, e cada chamada recalculava a semana inteira (esc_clas_semana) e o campeão
-- passado: ~0,45 s por clã × 18 clãs = mais de 8 s → tempo esgotado no servidor, a lista guardada parou em 10h08 e o celular
-- recebia vazio. Agora a semana, o campeão e a contagem de membros saem UMA vez: 0,75 s. O JSON de cada clã é o mesmo de antes.
create or replace function public.esc_cla_ranking() returns jsonb
language plpgsql security definer set search_path to 'public' as $function$
declare c_valor jsonb; c_em timestamptz; v jsonb; v_camp bigint;
begin
  select valor, em into c_valor, c_em from esc_cache_rpc where chave = 'cla_ranking';
  if c_em is not null and c_em > now() - interval '5 minutes' then return c_valor; end if;
  if not pg_try_advisory_xact_lock(7731001) then return coalesce(c_valor, '[]'::jsonb); end if;
  v_camp := esc_cla_campeao_passado();
  with sem as (select cla_id, titulos from esc_clas_semana(0)),
       gente as (select cla_id, count(*) n from esc_cla_gente() group by cla_id),
       top as (select cla_id, titulos, rank() over (order by titulos desc) as pos from sem)
  select coalesce(jsonb_agg(jsonb_build_object('id', c.id, 'nome', c.nome, 'emblema', c.emblema, 'aberto', c.aberto, 'lider', c.lider,
      'lider_nome', esc_nome_conta(c.lider), 'membros', coalesce(g.n, 0), 'titulos', t.titulos, 'campeao', c.id = v_camp,
      'extra', c.extra, 'descricao', c.descricao, 'limite', esc_cla_limite(c.id), 'plano', esc_cla_limite(c.id) - 22, 'pos', t.pos)
      order by t.pos, c.id), '[]'::jsonb) into v
  from top t join esc_clas c on c.id = t.cla_id left join gente g on g.cla_id = c.id where t.pos <= 20;
  insert into esc_cache_rpc (chave, valor, em) values ('cla_ranking', v, now()) on conflict (chave) do update set valor = excluded.valor, em = excluded.em;
  return v;
end $function$;
