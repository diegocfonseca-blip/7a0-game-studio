# Vagas dos estaduais: Série D e Copa do Nordeste (pesquisa 01/12/2026)

Pedido do Diego (01/12): *"Pesquisar a regra real de cada estadual do modo: quem vai pra Série D e quem vai pra Copa do Nordeste"* e
*"Fazer a Série D se renovar todo ano pelos estaduais, como no real"*. Código: `src/escalacao/serie-d-oficial.ts`.
Travas: `scripts/testa-serie-d-oficial.mts` (12 temporadas, regra pura) e `scripts/testa-serie-d-virada.mts` (motor de verdade, 3 viradas).

## Série D do ano seguinte (regulamento CBF, 96 clubes)

| Origem | Quantos | Fonte |
|---|---|---|
| Rebaixados da Série C | 2 (2026–27), 4/6 depois | Série D 2026 (pt.wikipedia) |
| Chegaram à 3ª fase da D e não subiram | 26 (32 − 6) | futebolinterior, diariodopara ("os 32 da 3ª fase já garantiram vaga na D 2027") |
| Federações pelo estadual (e copas estaduais) | 64: SP 4 · RJ, MG, RS, PR, CE, GO, SC, BA 3 · demais 18 estados 2 | Série D 2026 (pt.wikipedia), es.wikipedia Serie D 2027 |
| Ranking Nacional de Clubes (melhor sem divisão) | o que sobra até 96 | soesporte, futebolinterior |

Repasse: se o clube do estadual já tem vaga (ou está na A/B/C), a vaga vai pro **seguinte da classificação final** (escrito no Baiano,
Paraibano, Alagoano e Gauchão 2026).

## Por estadual do modo (2026 → 2027)

| Estado | Vagas D | Critério real (fonte) | No jogo |
|---|---|---|---|
| SP Paulista | 4 | 3 pelo Paulistão (melhores sem divisão) + 1 Copa Paulista | 4 pela classificação ⚠️ Copa Paulista não existe no modo |
| RJ Carioca | 3 | 2 pelo Carioca + 1 Copa Rio | 3 pela classificação ⚠️ Copa Rio |
| MG Mineiro | 3 | ⚠️ INCERTO (regulamento não achado) | melhores sem divisão |
| RS Gaúcho | 3 | 2 melhores do Gauchão + 1 campeão da Copa FGF (FGF, REC 2026) | 3 pela classificação ⚠️ Copa FGF |
| PR Paranaense | 3 | melhores sem divisão (São Joseense 2027 marcado na tabela) | melhores sem divisão |
| SC Catarinense | 3 | 2 melhores sem divisão + Copa SC (en.wikipedia) | 3 pela classificação ⚠️ Copa SC |
| GO Goiano | 3 | semifinalista sem divisão + playoff dos eliminados nas quartas | melhores sem divisão ⚠️ playoff |
| BA Baiano | 3 | "os três melhores clubes sem divisão nacional" (REC FBF) | igual |
| CE Cearense | 3 | "mais bem posicionados na Classificação Geral, excluindo Ceará, Floresta e Fortaleza" | igual |
| PE Pernambucano | 2 | os 2 mais bem colocados na classificação final sem A/B/C (FPF) | igual |
| PB Paraibano | 2* | "os três clubes mais bem posicionados na classificação final"; repasse ao seguinte | 2 ⚠️ a página diz 3, a cota CBF diz 2 |
| AM Amazonense | 2* | "os quatro primeiros colocados" | 2 ⚠️ a página diz 4, a cota CBF diz 2 |
| AL Alagoano | 2 | campeão e vice; repasse pela classificação final (FAF) | igual (pela classificação) |
| SE Sergipano | 2 | campeão + campeão da Copa Governo do Estado | 2 pela classificação ⚠️ copa estadual |
| MA Maranhense | 2 | pela classificação (Moto, 4º, ficou com vaga) | igual |
| PA Paraense | 2 | ⚠️ INCERTO (regulamento não achado) | melhores sem divisão |
| MT Mato-Grossense | 2 | ⚠️ INCERTO (Copa FMF existe) | melhores sem divisão |

Estados sem estadual no modo (AC, AP, DF, ES, MS, PI, RN, RO, RR, TO): ficam os clubes deles que estão no modo, primeiro quem jogou a D
(pela campanha), depois quem está fora. ⚠️ régua do jogo.

Réguas do jogo (não dá pra reproduzir o real): Ranking Nacional de Clubes → melhor campanha na D do ano; copas estaduais → seguinte da
classificação; **os 20 clubes com técnico (o seu e os rivais da sua turma) nunca saem da pirâmide** (a vaga na D fica guardada).

## Copa do Nordeste 2027 (20 clubes)

| Estado | Real 2027 (fonte) | No jogo hoje (`nordeste-oficial.ts`) |
|---|---|---|
| PE | campeão e vice (FPF: Sport e Náutico) | ✅ igual |
| PB | os dois finalistas (Botafogo-PB e Sousa) | ✅ igual |
| AL | campeão e vice, critério CBF (CRB e ASA) | ✅ igual |
| MA | IAPE e Maranhão (campeão e vice) | ✅ igual |
| BA | campeão, vice + o melhor baiano no Ranking Nacional de Clubes | ⚠️ 3º do estadual (ranking não simulado) |
| CE | 3 vagas, critério CBF (2026: Fortaleza, Ceará + Ferroviário pelo ranking) | ⚠️ 3º do estadual |
| SE | só o campeão (regulamento Sergipão 2026) | ⚠️ campeão e vice (não se sabe pra quem vai a 20ª vaga) |
| PI, RN | sem estadual no modo | par real de 2026 |

A regra "líder da 1ª fase + finalistas" que um jogador contou **não existe no Pernambucano 2026** (FPF: campeão e vice).

## Fontes
- pt.wikipedia: Série D 2026; Paulista, Carioca, Paranaense, Baiano, Pernambucano, Cearense, Goiano, Amazonense, Paraibano, Sergipano 2026
- FPF-PE: https://www.fpf-pe.com.br/pt/noticias/view.php?q=11961 · FGF: REC Gauchão 2026 e REC Copa FGF 2026 (fgf.com.br)
- futebolinterior.com.br (Série D muda completamente, 96 clubes) · soesporte.com.br (Série D 2026) · diariodopara.com.br (31 classificados 3ª fase)
- tnh1.com.br (Guia do Alagoano 2026) · imirante.com (MA define representantes 2027) · maisgoias.com.br (playoff Série D 2027)
