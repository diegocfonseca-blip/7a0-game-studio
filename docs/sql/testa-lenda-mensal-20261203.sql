begin;
do $test$
declare c int; res text; em text; fn text;
begin
 perform set_config('request.jwt.claim.role','service_role',true);
 foreach c in array array[990,1189,495,694,1490,1689,745,944,1690,1889,845,1044] loop
  res := public.esc_vendria_aplica(jsonb_build_object('data',jsonb_build_object('subscription',jsonb_build_object(
   'customer',jsonb_build_object('email','__lenda_price_check__@example.invalid'),
   'billing',jsonb_build_object('values',jsonb_build_object('subtotal',jsonb_build_object('amountInCents',c)))))));
  if res <> 'sem_prazo' then raise exception 'MAPPING_%_%',c,res; end if;
 end loop;
 select email into em from auth.users where email is not null limit 1;
 for c in 2..4 loop
  begin
   if c=2 then perform public.esc_mp_criar_pedido(em,'lenda');
   elsif c=3 then perform public.esc_mp_criar_pedido(em,'lenda',null);
   else perform public.esc_mp_criar_pedido(em,'lenda',null,null); end if;
   raise exception 'VENDA_VITALICIO_NAO_BLOQUEADA';
  exception when others then
   if sqlerrm <> 'OFERTA_ENCERRADA_LENDA_MENSAL' then raise; end if;
  end;
 end loop;
 if exists(select 1 from esc_assinatura_mensal m where m.conta_ok and m.valido_ate>now()
 and public.esc_direitos_de(m.email)->>'mensal_plano'='craque_completo'
 and public.esc_direitos_de(m.email)->>'tier' <> 'ouro') then raise exception 'COMPLETO_SEM_OURO'; end if;
 perform set_config('request.jwt.claim.role','authenticated',true);
 begin
  perform public.esc_vendria_aplica('{}'::jsonb); raise exception 'WEBHOOK_SEM_TRAVA';
 exception when others then if sqlerrm <> 'SO_SERVIDOR' then raise; end if; end;
end $test$;
select 'ok' as testes_lenda_sem_cobranca,
count(*) filter (where plano='craque_completo' and conta_ok and valido_ate>now()) as lendas_mensais_ativos,
count(*) filter (where plano='craque_salas' and conta_ok and valido_ate>now()) as salas_ativos
from public.esc_assinatura_mensal;
rollback;
