-- ✅ APLICADO 30/10 (Diego: "não quero deixar o Arruda ganhar pts no ranking qd jogar c/ as contas dele").
-- 🕵️ CONTAS LIGADAS: duas (ou mais) contas da MESMA pessoa ficam no mesmo `grupo`. Título ganho numa sala em que
-- TODOS os outros humanos são do mesmo grupo NÃO conta pro ranking (semana, prêmio da semana, rank online, clãs).
-- Continua valendo na Sala de Troféus/perfil (esc_tacas_online, esc_perfil_publico não mudaram).
-- Quem não está na lista não muda NADA (caminho rápido: `not in (select conta::text ...)` antes da função).
-- Pra ligar mais uma pessoa: insert into esc_contas_ligadas (conta, grupo, motivo) values (<uuid>, '<grupo>', '<por quê>');
-- Ninguém é colocado aqui por suspeita: só com prova (no 1º caso, a 2ª conta tinha o nome dele no e-mail).
create table if not exists public.esc_contas_ligadas (
  conta uuid primary key, grupo text not null, motivo text, criado_em timestamptz not null default now());
alter table public.esc_contas_ligadas enable row level security; -- sem política: só as funções leem

create or replace function public.esc_titulo_vale(hr jsonb, uid text) returns boolean
language plpgsql stable security definer set search_path = public as $$
declare g text;
begin
  if uid is null then return true; end if;
  select grupo into g from esc_contas_ligadas where conta::text = uid;
  if g is null then return true; end if;
  return not exists (select 1 from jsonb_array_elements(coalesce(hr, '[]'::jsonb)) o where o->>'user_id' is distinct from uid)
    or exists (
      select 1 from jsonb_array_elements(coalesce(hr, '[]'::jsonb)) o
      where o->>'user_id' is distinct from uid
        and not exists (select 1 from esc_contas_ligadas b where b.grupo = g and b.conta::text = o->>'user_id'));
end $$;

insert into public.esc_contas_ligadas (conta, grupo, motivo) values
  ('778abaf0-3e09-4723-8b3f-5d955f0912ae', 'geovany', 'Tricolor do Arruda FC (principal) — Diego 30/10'),
  ('da5d1de7-6aad-4886-b32e-54f8f3f077d3', 'geovany', 'Cobra Coral do Arruda / G_1MPACT (2ª conta) — Diego 30/10')
on conflict (conta) do nothing;

-- E nas 4 funções do ranking (esc_rank_online, esc_titulos_por_uid, esc_vitrine_salas, esc_fecha_semanas) entrou,
-- no filtro de cada título:
--   and (x->>'user_id' is null or x->>'user_id' not in (select conta::text from esc_contas_ligadas)
--        or esc_titulo_vale(g.human_results, x->>'user_id'))
-- Medido: vitrine ~0,09s (sem o caminho rápido ia a 0,4–0,7s — não tirar o `not in`).

-- 🔁 30/10, mesmo dia (Diego: "volte os títulos dele, só não deixa contar mais pra frente"): a regra NÃO é retroativa.
-- Coluna `desde` (default now()) e a função ganhou o 3º parâmetro com a data do título; título de ANTES do `desde` conta.
alter table public.esc_contas_ligadas add column if not exists desde timestamptz not null default now();
-- esc_titulo_vale(hr jsonb, uid text, quando timestamptz): igual à de cima + `if g is null or quando < d then return true`.
-- Nas 4 funções a chamada virou esc_titulo_vale(g.human_results, x->>'user_id', g.created_at).

-- ✅ 02/11 (Diego: "não conte mais pro ranking qd ele jogar c/ esse usuário") — vigia de conta dupla: Mengão Malvadão
-- (batismo, atilasoaresjr21) × "Pirocas" (alesoaresnutricionista, criada 30/10): 18 temporadas só os dois em 7 dias, 16 ligas a 0.
-- Grupo 'atila', desde 02/11 21:05 UTC (não retroativo). Davi × Miguel ("camilo") ficou só anotado, sem ligar.
-- insert into esc_contas_ligadas (conta, grupo, motivo) values ('01efa1d2-cae1-41d8-abb1-18c44dfb179e','atila',…), ('0d7d200d-b9e6-407e-a894-bce62289aa8c','atila',…);

-- ✅ 08/11 (Diego: "pare de contar pts pro ranking qd jogar Ice Nugets com essa conta… não tira títulos, só não conte mais se jogar só
-- eles dois sozinhos — igual Mengão Malvadão e Arruda"): Ice Nugets (lucianolj1380697) × Gabiru FC (juniorsilvasp7, criada 07/11 17:13):
-- sala "Eu e eu" (JWKSLQ, Liga Draft, só os dois), 100 temporadas de 07/11 17:25 a 08/11 06:52, 94 a 5. Grupo 'icenugets', desde 08/11
-- 06:58 UTC (não retroativo).
-- insert into esc_contas_ligadas (conta, grupo, motivo) values ('076876f0-855f-45e7-b0aa-a46c7ceb2883','icenugets',…), ('b1eb10d0-31a1-44e8-b9a2-3c224ab48e76','icenugets',…);
-- 🔁 08/11, mesmo dia (Diego: "ele está em primeiro no ranking… não precisa todos, só ao ponto dele não ficar entre os 3 primeiros"):
-- `desde` do grupo 'icenugets' voltou pra 2026-11-07 22:45:01 UTC (o 25º título da fazenda). Ficam valendo os 12 títulos de sala
-- de verdade + 24 da sala só dos dois = 36 na semana (o 3º lugar, Corinthians Pe, tem 38). Nenhum título foi apagado.
-- update esc_contas_ligadas set desde = '2026-11-07 22:45:01.199276+00' where grupo = 'icenugets';

-- 🕵️ 09/11 (Diego: "tire todos C prime"): Oliveira FC 30 criava a sala, a conta Prime FC (mesmo aparelho/internet) entrava,
-- saía no começo e ele jogava SOZINHO contra os robôs (~30 salas só no dia 09/11). Ligar não bastava: a regra deixava valer
-- título "sozinho". Nova coluna `solo_nao_vale`: no grupo marcado, título jogando sozinho também NÃO conta. Só vale pra quem
-- tem a marca (os outros grupos seguem iguais). Desfazer: update esc_contas_ligadas set solo_nao_vale=false where grupo='oliveira30'.
alter table esc_contas_ligadas add column if not exists solo_nao_vale boolean not null default false;
-- (as duas versões de esc_titulo_vale ganharam: sozinho na sala → return not coalesce(solo_nao_vale,false))
insert into esc_contas_ligadas (conta, grupo, motivo, criado_em, desde, solo_nao_vale) values
 ('56ed8d29-974a-4f47-b457-411249927ad2','oliveira30','Oliveira FC 30', now(), '2026-09-24', true),
 ('665e49ba-70f1-474b-ac1a-3bc1838fd97c','oliveira30','Prime FC (apoio)', now(), '2026-09-24', true)
on conflict do nothing;

-- ✅ 27/11 (Diego: "Sim pode fazer… 2") — vigia de conta dupla: felipefazzio × felipesatzingersantos (criada 20/11): 29 temporadas
-- só os dois em 7 dias, 29 ligas a 0; a 2ª conta tem 50 salas, todas só com ele. Grupo 'felipefazzio', desde 27/11 22:05 UTC (não retroativo).
-- insert into esc_contas_ligadas (conta, grupo, motivo) values ('01b01b57-2016-4e1c-8e66-a1af624243c7','felipefazzio',…), ('eff9a1dc-94b3-4034-8cc4-5e1a5d3674a6','felipefazzio',…);

-- ✅ 30/11 (Diego: "B" = tirar de TUDO, ranking e Sala de Troféus) — vigia de conta dupla:
-- caso 1 joaocarlospereiradacunha70 × josecarlosdacunha845 (grupo 'carloscunha') e caso 2 davi777708 × juliagabrielly7777hj
-- (criada 30/11, grupo 'davi7777'). As temporadas em que SÓ os dois jogaram (48 + 10 linhas de game_champions) foram copiadas
-- pra esc_backup_titulos_duplas e apagadas de game_champions. Salas com outras pessoas ficaram intactas. Contas ligadas desde 30/11.
-- Devolver: insert into game_champions select <colunas de game_champions> from esc_backup_titulos_duplas where grupo = '<grupo>';
--           delete from esc_contas_ligadas where grupo = '<grupo>';

-- ✅ 08/12 (Diego: "sim", depois da vigia): Atletico Laranjal (joao.eduardo.lucas…) × Jeka Ofc (joaomatheus…): 35 temporadas só os dois
-- em 7 dias, 31 ligas a 0; no 07/12 foram 25 seguidas em 78 min, mesma operadora e mesma hora. Grupo 'laranjal', desde 08/12 19:08 UTC
-- (não retroativo). insert into esc_contas_ligadas (conta, grupo, motivo) values ('27d95bd7-…','laranjal',…), ('d9fb3d4a-…','laranjal',…);
-- 🔁 08/12, mesmo dia (Diego: "todos q ele jogou sozinho c o jeka pode tirar"): RETROATIVO — `desde` do grupo 'laranjal' foi pra
-- 2026-11-08 00:00 UTC (antes do 1º jogo da Jeka Ofc). Os títulos dele em sala com outras pessoas continuam valendo.
-- update esc_contas_ligadas set desde = '2026-11-08 00:00:00+00' where grupo = 'laranjal';

-- ✅ 10/12 (Diego: "tira os títulos que ele jogou apenas com o Nog dessa semana de agora apenas, só quando tava os dois na sala sozinhos"):
-- Barbeiro FC (victor_santos7) × Nog FC (contaotv7, criada 26/11, 106 temporadas só com ele, 94×8). Grupo 'barbeiro', desde 2026-12-07 03:00 UTC
-- (segunda 0h de Brasília). Saíram os 104 títulos da semana (todos na sala dos dois); ele foi de 1º da Série A (107 pts) pra 0 pts. Cabuloso FC e
-- Cruzeiro (contas citadas na análise) NÃO foram ligadas. Títulos de antes de 07/12 seguem valendo.
-- insert into esc_contas_ligadas (conta, grupo, motivo, desde) values ('9829a43c-…','barbeiro',…,'2026-12-07 03:00+00'), ('d2723b5f-…','barbeiro',…,'2026-12-07 03:00+00');
