-- ✏️ 04/12 (Diego: "pra quem criou sim, ele pode editar"): o LÍDER troca o nome do clã. Mesmas travas de criar (3–20 letras, sem
-- FC/EC no fim, sem palavrão, nome livre) + no máximo 1 troca a cada 7 dias. Clã com o escudo do batismo leva o nome do clube: não troca.
alter table public.esc_clas add column if not exists nome_trocado_em timestamptz;
create or replace function public.esc_cla_renomear(p_cla bigint, p_nome text) returns jsonb
language plpgsql security definer set search_path = public as $$
declare c bigint := esc_cla_meu_alvo(p_cla); k esc_clas; nm text := esc_cla_sem_fc(btrim(regexp_replace(coalesce(p_nome, ''), '\s+', ' ', 'g')));
begin
  if c is null then return jsonb_build_object('erro', 'nao_pode'); end if;
  select * into k from esc_clas where id = c;
  if k.lider <> auth.uid() then return jsonb_build_object('erro', 'nao_pode'); end if;
  if k.emblema like 'escudo:%' then return jsonb_build_object('erro', 'nome_escudo'); end if;
  if k.nome_trocado_em is not null and k.nome_trocado_em > now() - interval '7 days' then
    return jsonb_build_object('erro', 'nome_espera', 'ate', k.nome_trocado_em + interval '7 days'); end if;
  if char_length(nm) < 3 or char_length(nm) > 20 then return jsonb_build_object('erro', 'tamanho'); end if;
  if esc_nome_ofensivo(nm) then return jsonb_build_object('erro', 'ofensivo'); end if;
  if lower(nm) = k.nome_norm then return jsonb_build_object('erro', 'nome_igual'); end if;
  if exists (select 1 from esc_clas where id <> c and (ativo or guardado) and nome_norm = lower(nm)) then return jsonb_build_object('erro', 'nome_em_uso'); end if;
  update esc_clas set nome = nm, nome_norm = lower(nm), nome_trocado_em = now() where id = c;
  update esc_cache_rpc set em = now() - interval '1 hour' where chave = 'cla_ranking'; -- o ranking mostra o nome novo na próxima leitura
  return jsonb_build_object('ok', true, 'nome', nm);
end $$;
grant execute on function public.esc_cla_renomear(bigint, text) to authenticated;
