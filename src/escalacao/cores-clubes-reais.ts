// 🎽 CORES DOS CLUBES DE VERDADE NAS COPAS CONVOCADAS (26/11, print do Diego: *"cores erradas dos times oficiais convocados"*).
// A Libertadores da sala no Campo 2D vestia Flamengo de verde e Palmeiras de vermelho: as copas convocadas mandavam o verde/vermelho
// FIXO de "casa × fora" em vez da camisa do clube. Agora a cor é a do CLUBE:
//   1º os selos do Leilão de Clubes (`SELOS`, cores já aprovadas) · 2º esta tabela (os que não estão lá, pela camisa titular
//   conhecida) · 3º o escudo genérico de sempre (`escudoDe`), pros poucos sem referência segura (Ipatinga, River-PI) — não se chuta cor.
// Camisa parecida dos dois lados quem resolve é o Campo 2D (`camisasDoJogo`: o visitante vai de 2ª cor / reserva).
import { SELOS } from './selos-clubes'
import { clubCanon } from './data'
import { escudoDe } from './escudos'

export const CORES_CLUBES_REAIS: Record<string, [string, string]> = {
  // 🌎 Libertadores
  'Racing': ['#6CACE4', '#FFFFFF'], 'Independiente': ['#D50032', '#FFFFFF'], 'Estudiantes': ['#D50032', '#FFFFFF'],
  'San Lorenzo': ['#1B3F8F', '#C8102E'], "Newell's Old Boys": ['#D50032', '#111111'], 'Rosario Central': ['#003DA5', '#FFD100'],
  'Argentinos Juniors': ['#E4002B', '#FFFFFF'], 'Peñarol': ['#FFD100', '#111111'], 'Nacional-URU': ['#FFFFFF', '#002F6C'],
  'Colo-Colo': ['#FFFFFF', '#111111'], 'Olimpia': ['#FFFFFF', '#111111'], 'Cerro Porteño': ['#C8102E', '#003DA5'],
  'Libertad': ['#111111', '#FFFFFF'], 'Emelec': ['#0055A4', '#FFFFFF'], 'Millonarios': ['#0033A0', '#FFFFFF'],
  'Universitario': ['#F2E6C8', '#8B1A2B'],
  // 🌍 Super Mundial
  'Salzburg': ['#FFFFFF', '#D50032'], 'Urawa Reds': ['#E60012', '#111111'], 'Al Ain': ['#5B2C83', '#FFFFFF'],
  'Ulsan HD': ['#0047AB', '#FFD100'], 'Wydad': ['#D50032', '#FFFFFF'], 'Espérance': ['#C8102E', '#FFD100'],
  'Mamelodi Sundowns': ['#FFD100', '#007A33'], 'Monterrey': ['#002D72', '#FFFFFF'], 'Seattle Sounders': ['#5D9741', '#236192'],
  'Pachuca': ['#0033A0', '#FFFFFF'], 'LAFC': ['#111111', '#C39E6D'], 'Auckland City': ['#1D3A8A', '#FFFFFF'],
  // ⭐ Champions
  'Athletic Bilbao': ['#E30613', '#FFFFFF'], 'Atalanta': ['#1E71B8', '#111111'], 'Eintracht Frankfurt': ['#E1000F', '#111111'],
  'Union SG': ['#FFD100', '#003DA5'], 'Brugge': ['#005CA9', '#111111'], 'Galatasaray': ['#A90432', '#FDB912'],
  'Slavia Praga': ['#C8102E', '#FFFFFF'], 'Copenhagen': ['#FFFFFF', '#003DA5'], 'Bodø/Glimt': ['#FFE600', '#111111'],
  'Qarabağ': ['#111111', '#FFFFFF'], 'Pafos': ['#1A3E8C', '#FFFFFF'], 'Kairat': ['#FFD100', '#111111'],
  // 🏟️ regionais
  'America-RJ': ['#C8102E', '#FFFFFF'], 'Madureira': ['#FFD100', '#003DA5'], 'Volta Redonda': ['#FFD100', '#111111'],
  'Portuguesa': ['#D50032', '#00843D'], 'Juventude': ['#00843D', '#FFFFFF'], 'Caxias': ['#7A1F3D', '#FFFFFF'],
  'Figueirense': ['#111111', '#FFFFFF'], 'Avaí': ['#0055A4', '#FFFFFF'], 'Criciúma': ['#FFD100', '#111111'],
  'Paraná': ['#0033A0', '#C8102E'], 'Londrina': ['#4BA3DD', '#FFFFFF'], 'ABC': ['#FFFFFF', '#111111'],
  'América-RN': ['#C8102E', '#FFFFFF'], 'Botafogo-PB': ['#111111', '#FFFFFF'], 'CRB': ['#C8102E', '#FFFFFF'],
  'CSA': ['#0033A0', '#FFFFFF'], 'Confiança': ['#0033A0', '#FFFFFF'], 'Sampaio Corrêa': ['#FFD100', '#00843D'],
  'Moto Club': ['#C8102E', '#111111'],
  // 🇧🇷 Brasil Oficial (07/12, Diego: bandeirão do Brasiliense saía azul). Cada cor com fonte aberta; INCERTO fica no escudo genérico.
  'Galvez': ['#FFD100', '#00843D'], // Amarelo e Verde (cores da bandeira acreana; uniforme 1 amarelo) · fonte: https://pt.wikipedia.org/wiki/Galvez_Esporte_Clube
  'Independência': ['#C8102E', '#00843D'], // Vermelho e Verde (+ branco; listras do uniforme) · fonte: https://pt.wikipedia.org/wiki/Independência_Futebol_Clube
  'Vasco-AC': ['#FFFFFF', '#111111'], // Branco e Preto (uniforme com faixa diagonal) · fonte: https://pt.wikipedia.org/wiki/Associação_Desportiva_Vasco_da_Gama
  'ASA': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://www.tribunadosertao.com.br/geral/2016/09/25/186019-asa-comemora-64-anos-de-existencia-bravura-e-galhardia
  'Coruripe': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Associação_Atlética_Coruripe
  'Cruzeiro-AL': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Cruzeiro_Arapiraca
  'CSE': ['#00843D', '#C8102E'], // Verde e Vermelho (+ branco) · fonte: https://pt.wikipedia.org/wiki/Clube_Sociedade_Esportiva
  'Murici': ['#00843D', '#FFFFFF'], // Verde e Branco (Verdão / alviverde) · fonte: https://en.wikipedia.org/wiki/Murici_Futebol_Clube
  'Penedense': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Sport_Club_Penedense
  'Amazonas': ['#FFD100', '#111111'], // Amarelo e Preto · fonte: https://pt.wikipedia.org/wiki/Amazonas_Futebol_Clube
  'Itacoatiara': ['#111111', '#C9A227'], // Preto e Dourado · fonte: https://pt.wikipedia.org/wiki/Itacoatiara_Futebol_Clube
  'Manauara': ['#111111', '#F26522'], // Preto e Laranja (+ branco) · fonte: https://pt.wikipedia.org/wiki/Manauara_Esporte_Clube
  'Manaus': ['#00843D', '#111111'], // Verde e Preto (+ branco) · fonte: https://pt.wikipedia.org/wiki/Manaus_Futebol_Clube
  'Nacional-AM': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Nacional_Futebol_Clube_(Amazonas)
  'Parintins': ['#0033A0', '#C8102E'], // Azul e Vermelho · fonte: https://pt.wikipedia.org/wiki/Parintins_Futebol_Clube
  'Princesa do Solimões': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (rubro amazonense) · fonte: https://pt.wikipedia.org/wiki/Princesa_do_Solimões_Esporte_Clube
  'São Raimundo-AM': ['#0033A0', '#FFFFFF'], // Azul royal e Branco · fonte: https://pt.wikipedia.org/wiki/São_Raimundo_Esporte_Clube_(Amazonas)
  'Oratório': ['#6CACE4', '#FFFFFF'], // Azul celeste e Branco · fonte: https://pt.wikipedia.org/wiki/Oratório_Recreativo_Clube
  'Trem': ['#C8102E', '#111111'], // Vermelho e Preto (rubro-negro amapaense) · fonte: https://pt.wikipedia.org/wiki/Trem_Desportivo_Clube
  'Atlético-BA': ['#C8102E', '#111111'], // Vermelho e Preto (+ branco; escudo e uniforme) · fonte: https://pt.wikipedia.org/wiki/Alagoinhas_Atlético_Clube
  'Bahia de Feira': ['#0033A0', '#C8102E'], // Azul e Vermelho (+ branco) · fonte: https://pt.wikipedia.org/wiki/Associação_Desportiva_Bahia_de_Feira
  'Barcelona de Ilhéus': ['#7A1F3D', '#FFFFFF'], // Grená e Branco (+ azul) · fonte: https://atarde.com.br/esportes/barcelona-de-ilheus-e-feira-fc-oficializam-parceria-para-2027-1409685
  'Galícia': ['#0033A0', '#FFFFFF'], // Azul e Branco (Azulino) · fonte: https://pt.wikipedia.org/wiki/Galícia_Esporte_Clube
  'Jacuipense': ['#7A1F3D', '#FFFFFF'], // Grená e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Jacuipense
  'Jequié': ['#0033A0', '#FFD100'], // Azul e Amarelo (+ branco) · fonte: https://pt.wikipedia.org/wiki/Associação_Desportiva_Jequié
  'Juazeirense': ['#C8102E', '#FFD100'], // Vermelho e Amarelo (+ verde) · fonte: https://pt.wikipedia.org/wiki/Sociedade_Desportiva_Juazeirense
  'Atlético-CE': ['#C8102E', '#111111'], // Vermelho e Preto (+ branco) · fonte: https://pt.wikipedia.org/wiki/Futebol_Clube_Atlético_Cearense
  'Ferroviário-CE': ['#FFFFFF', '#C8102E'], // Branco e Vermelho (+ preto; Tricolor da Estrada de Ferro) · fonte: https://pt.wikipedia.org/wiki/Ferroviário_Atlético_Clube_(Ceará)
  'Floresta': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Floresta_Esporte_Clube
  'Horizonte': ['#0033A0', '#FFD100'], // Azul e Amarelo · fonte: https://pt.wikipedia.org/wiki/Horizonte_Futebol_Clube
  'Iguatu': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Associação_Desportiva_Iguatu
  'Maracanã-CE': ['#6CACE4', '#1D2D5C'], // Azul-celeste e Azul escuro (+ branco) · fonte: https://pt.wikipedia.org/wiki/Maracanã_Esporte_Clube
  'Maranguape': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Maranguape_Futebol_Clube
  'Quixadá': ['#0033A0', '#00843D'], // Azul e Verde (+ amarelo) · fonte: https://pt.wikipedia.org/wiki/Quixadá_Futebol_Clube
  'Brasiliense': ['#FFD100', '#00843D'], // Verde e Amarelo (uniforme 1 amarelo; + branco) · fonte: https://pt.wikipedia.org/wiki/Brasiliense_Futebol_Clube
  'Capital': ['#0033A0', '#FFFFFF'], // Azul e Branco (+ preto) · fonte: https://pt.wikipedia.org/wiki/Capital_Clube_de_Futebol
  'Ceilândia': ['#FFFFFF', '#111111'], // Branco e Preto (alvinegro) · fonte: https://pt.wikipedia.org/wiki/Ceilândia_Esporte_Clube
  'Gama': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Sociedade_Esportiva_do_Gama
  'Desportiva Ferroviária': ['#7A1F3D', '#FFFFFF'], // Grená e Branco · fonte: https://www.agazeta.com.br/futebol-capixaba/desportiva-apresenta-uniformes-1-e-2-para-a-temporada-2025-0125
  'Porto Vitória': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Porto_Vitória_Futebol_Clube
  'Rio Branco-ES': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://www.agazeta.com.br/futebol-capixaba/conheca-a-historia-e-evolucao-do-escudo-do-rio-branco-ac-1224
  'Vitória-ES': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Vitória_Futebol_Clube_(Brasil)
  'ABECAT': ['#00843D', '#C9A227'], // Verde e Dourado (hoje Agro Esporte Clube) · fonte: https://pt.wikipedia.org/wiki/Agro_Esporte_Clube
  'Anapolina': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Associação_Atlética_Anapolina
  'Anápolis': ['#C8102E', '#111111'], // Vermelho e Preto (+ branco) · fonte: https://www.vavel.com/en/data/anapolis/bio/
  'Aparecidense': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Associação_Atlética_Aparecidense
  'Atlético-GO': ['#C8102E', '#111111'], // Vermelho e Preto · fonte: https://pt.wikipedia.org/wiki/Atlético_Clube_Goianiense
  'Centro Oeste': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Centro_Oeste_Futebol_Clube
  'CRAC': ['#6CACE4', '#FFFFFF'], // Azul-claro e Branco · fonte: https://pt.wikipedia.org/wiki/Clube_Recreativo_e_Atlético_Catalano
  'Goiatuba': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Goiatuba_Esporte_Clube
  'Inhumas': ['#FFFFFF', '#7A1F3D'], // Branco e Grená · fonte: https://pt.wikipedia.org/wiki/Inhumas_Esporte_Clube
  'Jataiense': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Associação_Esportiva_Jataiense
  'Vila Nova': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Vila_Nova_Futebol_Clube
  'IAPE': ['#FFD100', '#0033A0'], // Amarelo e Azul (+ branco) · fonte: https://diariodopara.com.br/bola/clube-novato-desbanca-grandes-e-e-campeao-estadual/
  'Imperatriz': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (alvirrubro) · fonte: https://pt.wikipedia.org/wiki/Sociedade_Imperatriz_de_Desportos
  // INCERTO (nenhuma fonte diz as cores): Humaitá, Independente-AP, Porto-BA, Tirol, Real Noroeste
  'ITZ': ['#00843D', '#111111'], // Verde e Preto · fonte: https://pt.wikipedia.org/wiki/ITZ_Sport
  'Luminense': ['#00843D', '#FFD100'], // Verde e Amarelo (+ branco) · fonte: https://pt.wikipedia.org/wiki/Luminense_Atlético_Clube
  'Maranhão': ['#0033A0', '#C8102E'], // Azul e Vermelho (quadricolor: + preto e branco) · fonte: https://oimparcial.com.br/esportes/2016/09/maranhao-atletico-clube-completa-84-anos/
  'Athletic': ['#111111', '#FFFFFF'], // Preto e Branco (Alvinegro Gigante) · fonte: https://pt.wikipedia.org/wiki/Athletic_Club_(Minas_Gerais)
  'Democrata-GV': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Democrata
  'North': ['#0033A0', '#111111'], // Azul e Preto (+ branco e dourado) · fonte: https://pt.wikipedia.org/wiki/North_Esporte_Clube
  'Tombense': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Tombense_Futebol_Clube
  'Uberlândia': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Uberlândia_Esporte_Clube
  'FC Pantanal': ['#111111', '#00843D'], // Preto e Verde (+ branco) · fonte: https://www.campograndenews.com.br/esportes/antiga-portuguesa-pantanal-lanca-novo-escudo-com-desenho-minimalista
  'Operário-MS': ['#111111', '#FFFFFF'], // Preto e Branco (Galo alvinegro) · fonte: https://www.campograndenews.com.br/esportes/em-homenagem-a-primeira-conquista-operario-lanca-nova-camisa-para-2024
  'Cuiabá': ['#FFD100', '#00843D'], // Amarelo e Verde · fonte: https://pt.wikipedia.org/wiki/Cuiabá_Esporte_Clube
  'Luverdense': ['#00843D', '#FFFFFF'], // Verde e Branco (alviverde) · fonte: https://pt.wikipedia.org/wiki/Luverdense_Esporte_Clube
  'Mixto': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://pt.wikipedia.org/wiki/Mixto_Esporte_Clube
  'Operário VG': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (+ verde) · fonte: https://pt.wikipedia.org/wiki/Clube_Esportivo_Operário_Várzea-Grandense
  'Primavera-MT': ['#5B2C83', '#FFFFFF'], // Roxo e Branco · fonte: https://pt.wikipedia.org/wiki/Primavera_Atlético_Clube
  'União Rondonópolis': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (Colorado) · fonte: https://pt.wikipedia.org/wiki/União_Esporte_Clube
  'Várzea Grande': ['#C8102E', '#111111'], // Vermelho e Preto (+ branco) · fonte: https://pt.wikipedia.org/wiki/Várzea_Grande_Esporte_Clube
  'Amazônia': ['#111111', '#00843D'], // Preto e Verde (+ branco) · fonte: https://pt.wikipedia.org/wiki/Amazônia_Independente_Futebol_Clube
  'Bragantino-PA': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (+ azul) · fonte: https://pt.wikipedia.org/wiki/Bragantino_Clube_do_Pará
  'Castanhal': ['#FFD100', '#111111'], // Amarelo e Preto · fonte: https://pt.wikipedia.org/wiki/Castanhal_Esporte_Clube
  'Paysandu': ['#6CACE4', '#FFFFFF'], // Azul-celeste e Branco · fonte: https://pt.wikipedia.org/wiki/Paysandu_Sport_Club
  'Remo': ['#1D2D5C', '#FFFFFF'], // Azul-marinho e Branco · fonte: https://pt.wikipedia.org/wiki/Clube_do_Remo
  'São Francisco-PA': ['#0033A0', '#FFFFFF'], // Azul e Branco (São Francisco FC, Santarém) · fonte: https://pt.wikipedia.org/wiki/São_Francisco_Futebol_Clube_(Santarém)
  'São Raimundo-PA': ['#111111', '#FFFFFF'], // Preto e Branco (alvinegro) · fonte: https://pt.wikipedia.org/wiki/São_Raimundo_Esporte_Clube_(Pará)
  'Águia de Marabá': ['#C8102E', '#0033A0'], // Vermelho e Azul (+ branco) · fonte: https://pt.wikipedia.org/wiki/Águia_de_Marabá_Futebol_Clube
  'Atlético de Cajazeiras': ['#6CACE4', '#FFFFFF'], // Celeste e Branco (alviceleste) · fonte: https://pt.wikipedia.org/wiki/Atlético_Cajazeirense_de_Desportos
  'Campinense': ['#C8102E', '#111111'], // Vermelho e Preto (rubro-negro) · fonte: https://pt.wikipedia.org/wiki/Campinense_Clube
  'Confiança-PB': ['#C8102E', '#111111'], // Vermelho e Preto (rubro-negro) · fonte: https://pt.wikipedia.org/wiki/Confiança_Esporte_Clube
  'Esporte de Patos': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_de_Patos
  'Nacional de Patos': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Nacional_Atlético_Clube_(Patos)
  'Pombal': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Pombal_Esporte_Clube
  'Sousa': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://jornaldaparaiba.com.br/esportes/sousa-anuncia-uniformes-para-a-temporada-2023-confira
  'Treze': ['#111111', '#FFFFFF'], // Preto e Branco (alvinegro) · fonte: https://jornaldaparaiba.com.br/esportes/treze/historia-do-treze-futebol-clube/
  'Central': ['#111111', '#FFFFFF'], // Preto e Branco (Alvinegro do Agreste) · fonte: https://pt.wikipedia.org/wiki/Central_Sport_Club
  'Retrô': ['#FFD100', '#0033A0'], // Amarelo e Azul (auriazulino) · fonte: https://pt.wikipedia.org/wiki/Retrô_Futebol_Clube_Brasil
  'Vitória das Tabocas': ['#C8102E', '#0033A0'], // Vermelho e Azul (+ branco) · fonte: https://pt.wikipedia.org/wiki/Associação_Acadêmica_e_Desportiva_Vitória_das_Tabocas
  'Fluminense-PI': ['#C8102E', '#00843D'], // Vermelho e Verde (+ branco; Tricolor do Piauí) · fonte: https://www.the-sports.org/football-soccer-fluminense-pi-results-identity-equ86569.html
  'Parnahyba': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Parnahyba_Sport_Club
  'Piauí': ['#C8102E', '#0033A0'], // Vermelho e Azul (Rubro-Anil Piauiense) · fonte: https://pt.wikipedia.org/wiki/Piauí_Esporte_Clube
  'Cascavel': ['#FFD100', '#111111'], // Amarelo e Preto (FC Cascavel) · fonte: https://pt.wikipedia.org/wiki/Futebol_Clube_Cascavel
  // INCERTO: Tuntum, Betim, Itabirito (virou Minas do Sul), Pouso Alegre, URT, Ivinhema, Chapada, Nova Mutum, Sinop, Cametá, Capitão Poço, Santa Rosa, Tuna Luso, Serra Branca, Decisão, Jaguar, Maguary, Altos, Andraus, Azuriz
  'Cianorte': ['#0033A0', '#C8102E'], // Azul e Vermelho (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Cianorte_Futebol_Clube
  'Foz do Iguaçu': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Foz_do_Iguaçu_Futebol_Clube
  'Galo Maringá': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://pt.wikipedia.org/wiki/Galo_Maringá
  'Maringá': ['#111111', '#FFFFFF'], // Preto e Branco (3ª verde) · fonte: https://pt.wikipedia.org/wiki/Maringá_Futebol_Clube_(2010)
  'Operário-PR': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://pt.wikipedia.org/wiki/Operário_Ferroviário_Esporte_Clube
  'Boavista-RJ': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Boavista_Sport_Club
  'Nova Iguaçu': ['#F26522', '#FFFFFF'], // Laranja (texto) e Branco (uniforme 2) · fonte: https://pt.wikipedia.org/wiki/Nova_Iguaçu_Futebol_Clube
  'Portuguesa-RJ': ['#C8102E', '#00843D'], // Vermelho e Verde · fonte: https://pt.wikipedia.org/wiki/Associação_Atlética_Portuguesa_(Rio_de_Janeiro)
  'Sampaio Corrêa-RJ': ['#0033A0', '#FFD100'], // Azul e Amarelo · fonte: https://pt.wikipedia.org/wiki/Sampaio_Corrêa_Futebol_e_Esporte
  'Laguna': ['#E4007C', '#1D2D5C'], // Rosa e Azul-marinho (3ª verde) · fonte: https://pt.wikipedia.org/wiki/Clube_Laguna_SAF
  'Ji-Paraná': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Ji-Paraná_Futebol_Clube
  'Baré': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Baré_Esporte_Clube
  'GAS': ['#FFD100', '#0033A0'], // Amarelo e Azul (3ª vermelho) · fonte: https://pt.wikipedia.org/wiki/Grêmio_Atlético_Sampaio
  'Monte Roraima': ['#00843D', '#FFD100'], // Verde e Amarelo (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Monte_Roraima_Futebol_Clube
  'São Raimundo-RR': ['#1D2D5C', '#FFFFFF'], // Azul-marinho e Branco · fonte: https://pt.wikipedia.org/wiki/São_Raimundo_Esporte_Clube_(Roraima)
  'Avenida': ['#00843D', '#FFFFFF'], // Branco e Verde (uniforme principal verde) · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Avenida
  'Brasil de Pelotas': ['#C8102E', '#111111'], // Vermelho e Preto · fonte: https://pt.wikipedia.org/wiki/Grêmio_Esportivo_Brasil
  'Guarany de Bagé': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Guarany_Futebol_Clube
  'Inter-SM': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Inter_de_Santa_Maria
  'Monsoon': ['#111111', '#FFFFFF'], // Preto e Branco (3ª dourado) · fonte: https://pt.wikipedia.org/wiki/Monsoon_Futebol_Clube
  'Novo Hamburgo': ['#FFFFFF', '#0033A0'], // Branco e Azul-anil · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Novo_Hamburgo
  'São Luiz-RS': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_São_Luiz
  'Ypiranga': ['#FFD100', '#00843D'], // Verde e Amarelo (uniforme principal amarelo, "Canarinho") · fonte: https://pt.wikipedia.org/wiki/Ypiranga_Futebol_Clube_(Erechim)
  'Barra': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Barra_Futebol_Clube_(Santa_Catarina)
  'Blumenau': ['#00843D', '#7A1F3D'], // Verde e Grená (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Blumenau_Esporte_Clube
  'Brusque': ['#FFD100', '#C8102E'], // Amarelo e Vermelho (+ verde e branco) · fonte: https://pt.wikipedia.org/wiki/Brusque_Futebol_Clube
  'Carlos Renaux': ['#0033A0', '#C8102E'], // Azul e Vermelho (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Clube_Atlético_Carlos_Renaux
  'Concórdia': ['#00843D', '#C8102E'], // Verde e Vermelho (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Concórdia_Atlético_Clube
  'Joinville': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (3ª preto) · fonte: https://pt.wikipedia.org/wiki/Joinville_Esporte_Clube
  'Marcílio Dias': ['#C8102E', '#0033A0'], // Vermelho e Azul · fonte: https://pt.wikipedia.org/wiki/Clube_Náutico_Marcílio_Dias
  'América-SE': ['#00843D', '#C8102E'], // Verde e Vermelho (3ª branco) · fonte: https://pt.wikipedia.org/wiki/América_Futebol_Clube_(Sergipe)
  'Atlético Gloriense': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Associação_Desportiva_Atlético_Gloriense
  'Desportiva Aracaju': ['#FFD100', '#0033A0'], // Amarelo e Azul (3ª verde) · fonte: https://pt.wikipedia.org/wiki/Associação_Desportiva_Aracaju
  'Dorense': ['#FFFFFF', '#C8102E'], // Branco e Vermelho · fonte: https://pt.wikipedia.org/wiki/Dorense_Futebol_Clube
  'Itabaiana': ['#0033A0', '#C8102E'], // Azul e Vermelho (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Associação_Olímpica_de_Itabaiana
  'Lagarto': ['#00843D', '#FFFFFF'], // Verde e Branco · fonte: https://pt.wikipedia.org/wiki/Lagarto_Futebol_Clube
  'Sergipe': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (alvirrubro) · fonte: https://pt.wikipedia.org/wiki/Club_Sportivo_Sergipe
  'Botafogo-SP': ['#C8102E', '#FFFFFF'], // Vermelho e Branco (3ª preto) · fonte: https://pt.wikipedia.org/wiki/Botafogo_Futebol_Clube_(Ribeirão_Preto)
  'Mirassol': ['#FFD100', '#00843D'], // Amarelo e Verde · fonte: https://pt.wikipedia.org/wiki/Mirassol_Futebol_Clube
  'Noroeste': ['#C8102E', '#FFFFFF'], // Vermelho e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Noroeste
  'Novorizontino': ['#FFD100', '#111111'], // Amarelo e Preto · fonte: https://pt.wikipedia.org/wiki/Grêmio_Novorizontino
  'Primavera-SP': ['#C8102E', '#111111'], // Vermelho e Preto (3ª branco) · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Primavera
  'São Bernardo': ['#FFD100', '#111111'], // Amarelo e Preto · fonte: https://pt.wikipedia.org/wiki/São_Bernardo_Futebol_Clube
  'Velo Clube': ['#00843D', '#FFFFFF'], // Verde e Branco (3ª vermelho) · fonte: https://pt.wikipedia.org/wiki/Associação_Esportiva_Velo_Clube_Rioclarense
  'XV de Piracicaba': ['#111111', '#FFFFFF'], // Preto e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_XV_de_Novembro_(Piracicaba)
  'Água Santa': ['#0033A0', '#FFFFFF'], // Azul e Branco · fonte: https://pt.wikipedia.org/wiki/Esporte_Clube_Água_Santa
  'Capital-TO': ['#C8102E', '#111111'], // Vermelho e Preto · fonte: https://pt.wikipedia.org/wiki/Capital_Futebol_Clube
  'Tocantinópolis': ['#00843D', '#FFFFFF'], // Verde (texto) e Branco (uniforme 2) · fonte: https://pt.wikipedia.org/wiki/Tocantinópolis_Esporte_Clube
  // INCERTO (sem cor no artigo da Wikipédia): São Joseense, Maricá, Guaporé, Porto Velho, São José-RS, Camboriú, Santa Catarina, Falcon, Guarany-SE, Capivariano, Araguaína
}

/** a cor da camisa titular de um clube de verdade (a chave é o nome do clube nas cartas) */
const chaveCorReal=(n:string)=>n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim()
const PALETAS_REAIS=new Map<string,[string,string]>()
for(const [n,c]of Object.entries(CORES_CLUBES_REAIS))PALETAS_REAIS.set(chaveCorReal(n),c)
for(const [n,s]of Object.entries(SELOS))for(const nome of [n,s.nome])PALETAS_REAIS.set(chaveCorReal(nome),[s.c1,s.c2])
for(const n of ['Inter de Milão','Inter Milan','Internazionale','Internazionale Milano'])PALETAS_REAIS.set(chaveCorReal(n),[SELOS.Inter.c1,SELOS.Inter.c2])
/** Só nomes exatos conhecidos: paródias e batismos não herdam identidade de outro clube. */
export function coresReaisConhecidas(nome:string):[string,string]|null{
 const c=PALETAS_REAIS.get(chaveCorReal(nome))??PALETAS_REAIS.get(chaveCorReal(clubCanon(nome)))
 return c?[...c]:null
}
export function corDoClubeReal(clube: string): string {
  const s = SELOS[clubCanon(clube)] ?? SELOS[clube]
  if (s) return s.c1
  const t = CORES_CLUBES_REAIS[clube] ?? CORES_CLUBES_REAIS[clubCanon(clube)]
  return t ? t[0] : escudoDe(clube).c1
}
