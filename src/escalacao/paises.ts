// ─── 🌍 PAÍS de cada carta (Copa do Mundo Legends — passo 1) ─────────────────
// Regra do Diego: país = a SELEÇÃO que o jogador defendeu (ou defenderia).
// Naturalizado conta pra onde JOGOU: Deco/Liedson → Portugal · Diego Costa e
// Laporte → Espanha · Amauri → Itália · Zague → México · Camoranesi seria Itália.
// Carta do baralho BR SEM etiqueta aqui = brasileiro (o padrão do baralho BR).
// Cartas dos baralhos EU e MUNDO precisam TODAS de etiqueta (verificado por
// scripts/checa-paises antes de commitar carta nova).
// ⚠️ Este arquivo NÃO é importado pelo jogo ainda — zero risco pro que está no ar.

import { CATALOG, CATALOG_EU, CATALOG_WORLD, BIOS } from './data'

export const PAIS: Record<string, string> = {
  // 📅 Lote 49 (10/11): famosos da Premier no auge
  "Marcelo Barovero": "Argentina", "Hugo Ibarra": "Argentina", "Pity Martínez": "Argentina", "Juan Fernando Quintero": "Colômbia", "Leonardo Ponzio": "Argentina", "Leonardo Astrada": "Argentina", "Antonio Rattín": "Argentina", "Rodrigo Mora": "Uruguai", "Teófilo Gutiérrez": "Colômbia", "Fernando Cavenaghi": "Argentina", "Ramón Díaz": "Argentina", "Javier Saviola": "Argentina", "Darío Benedetto": "Argentina", "Cristian Pavón": "Argentina", "Marcelo Delgado": "Argentina", "Rodrigo Palacio": "Argentina", "Mauro Boselli": "Argentina", "Juan Carlos Cárdenas": "Argentina", "André-Pierre Gignac": "França", "Antonio Valencia": "Equador", "Matías Almeyda": "Argentina", "Javier Pastore": "Argentina", "Freddy Guarín": "Colômbia", "Stefan Effenberg": "Alemanha", "Andreas Möller": "Alemanha", "Mehmet Scholl": "Alemanha", "Bernd Schuster": "Alemanha", "Juan Carlos Valerón": "Espanha", "Joaquín": "Espanha", "Fernando Chalana": "Portugal", "Marcelinho Paraíba": "Brasil", "Lisandro López": "Argentina", "Jackson Martínez": "Colômbia", "Duván Zapata": "Colômbia", "Muriel": "Colômbia", "Karl-Heinz Riedle": "Alemanha", "Kevin Kurányi": "Alemanha", "Roy Makaay": "Holanda", "Diego Tristán": "Espanha", "Aritz Aduriz": "Espanha", "Pauleta": "Portugal", "Nuno Gomes": "Portugal", "Jonas": "Brasil", "Antonio Di Natale": "Itália", "Willy Caballero": "Argentina", "Bart Verbruggen": "Holanda", "Amadou Onana": "Bélgica", "Evanilson": "Brasil", "Neville Southall": "País de Gales", "Aaron Ramsdale": "Inglaterra", "Luke Shaw": "Inglaterra", "Ryan Bertrand": "Inglaterra", "Nathan Aké": "Holanda", "Marc Guéhi": "Inglaterra", "Jonathan Woodgate": "Inglaterra", "James Milner": "Inglaterra", "Mikel Arteta": "Espanha", "Harry Kewell": "Austrália", "Kalvin Phillips": "Inglaterra", "Douglas Luiz": "Brasil", "James Maddison": "Inglaterra", "Eberechi Eze": "Inglaterra", "Weston McKennie": "Estados Unidos", "Trevor Francis": "Inglaterra", "Raúl Jiménez": "México", "Adama Traoré": "Espanha", "Bryan Mbeumo": "Camarões", "Igor Thiago": "Brasil", "Richarlison": "Brasil", "João Pedro": "Brasil", "Pedro Neto": "Portugal", "Wilfried Zaha": "Costa do Marfim", "Jarrod Bowen": "Inglaterra", "Alexander Sørloth": "Noruega", "Simone Zaza": "Itália",
  // 📅 Lote 48 (02/11): cartas pra fechar pacotes por década
  "David de Gea": "Espanha", "Samir Handanović": "Eslovênia", "Christian Abbiati": "Itália", "Hans-Jörg Butt": "Alemanha", "Andriy Lunin": "Ucrânia", "Manuel Almunia": "Espanha", "Yann Sommer": "Suíça", "Carlos Roa": "Argentina", "Kakha Kaladze": "Geórgia", "Massimo Oddo": "Itália", "Juan Bernat": "Espanha", "Ferland Mendy": "França", "Lucas Vázquez": "Espanha", "Gaël Clichy": "França", "Glen Johnson": "Inglaterra", "Alberto Moreno": "Espanha", "Steve Finnan": "Irlanda", "Phil Neville": "Inglaterra", "Paul Parker": "Inglaterra", "Thilo Kehrer": "Alemanha", "Marcos Alonso": "Espanha", "Gregory van der Wiel": "Holanda", "Samuel Umtiti": "França", "Holger Badstuber": "Alemanha", "Martin Keown": "Inglaterra", "Joleon Lescott": "Inglaterra", "Sami Hyypiä": "Finlândia", "Martin Škrtel": "Eslováquia", "Gary Cahill": "Inglaterra", "Laurent Koscielny": "França", "Stefan de Vrij": "Holanda", "Saúl Ñíguez": "Espanha", "Samir Nasri": "França", "Leon Goretzka": "Alemanha", "Mario Gómez": "Alemanha", "Daniel Sturridge": "Inglaterra", "Justo Villar": "Paraguai", "Mateo Ponte": "Uruguai", "Rivarola": "Paraguai",
  // 🇪🇺 Lote 46 (31/10): fechar as seleções da Eurocopa
  "Erik Thorstvedt": 'Noruega', "Stig Inge Bjørnebye": 'Noruega', "Ronny Johnsen": 'Noruega', "Henning Berg": 'Noruega', "Morten Gamst Pedersen": 'Noruega', "Jakub Kiwior": 'Polônia', "Jakub Błaszczykowski": 'Polônia', "Piotr Zieliński": 'Polônia', "Marek Jankulovski": 'Rep. Tcheca', "Vladimír Coufal": 'Rep. Tcheca', "Tomáš Ujfaluši": 'Rep. Tcheca', "Miroslav Kadlec": 'Rep. Tcheca', "Tomáš Souček": 'Rep. Tcheca', "Milan Baroš": 'Rep. Tcheca', "Helmuth Duckadam": 'Romênia', "Cristian Chivu": 'Romênia', "Radu Drăgușin": 'Romênia', "Nicolae Stanciu": 'Romênia', "Stephan Lichtsteiner": 'Suíça', "Ricardo Rodríguez": 'Suíça', "Manuel Akanji": 'Suíça', "Fabian Schär": 'Suíça', "Xherdan Shaqiri": 'Suíça', "Stéphane Chapuisat": 'Suíça', "Alexander Frei": 'Suíça', "Breel Embolo": 'Suíça', "Oleksandr Zinchenko": 'Ucrânia', "Vitaliy Mykolenko": 'Ucrânia', "Anatoliy Tymoshchuk": 'Ucrânia', "Andriy Yarmolenko": 'Ucrânia', "Ruslan Malinovskyi": 'Ucrânia', "Oleg Blokhin": 'Ucrânia', "Yuri Zhirkov": 'Rússia', "Mário Fernandes": 'Rússia', "Sergei Ignashevich": 'Rússia', "Vasili Berezutski": 'Rússia', "Aleksandr Mostovoi": 'Rússia', "Denis Cheryshev": 'Rússia', "Aleksandr Golovin": 'Rússia', "Artem Dzyuba": 'Rússia', "Alexander Manninger": 'Áustria', "Emanuel Pogatetz": 'Áustria', "Martin Hinteregger": 'Áustria', "Andreas Herzog": 'Áustria', "Marcel Sabitzer": 'Áustria', "Konrad Laimer": 'Áustria', "Hans Krankl": 'Áustria', "Toni Polster": 'Áustria', "Marko Arnautović": 'Áustria', "Antonios Nikopolidis": 'Grécia', "Giourkas Seitaridis": 'Grécia', "Takis Fyssas": 'Grécia', "Traianos Dellas": 'Grécia', "Theodoros Zagorakis": 'Grécia', "Giorgos Karagounis": 'Grécia', "Kostas Katsouranis": 'Grécia', "Angelos Charisteas": 'Grécia', "Zisis Vryzas": 'Grécia', "Giorgos Samaras": 'Grécia', "Karel Poborský": 'Rep. Tcheca', "Grzegorz Krychowiak": 'Polônia', "Gökhan Inler": 'Suíça', "Valeri Karpin": 'Rússia', "Jordan Henderson": 'Inglaterra', "İlkay Gündoğan": 'Alemanha', "Thiago Motta": 'Itália', "Sandro Tonali": 'Itália', "Henrikh Mkhitaryan": 'Armênia', 
  // 📚 Lote 45 (30/10): décadas, Copas lendárias, países campeões, convocação 2026 e a lista do Diego
  "Lucas Perri": 'Brasil', "Carlos Augusto": 'Brasil', "Douglas Santos": 'Brasil', "Jair Cunha": 'Brasil', "Vitor Reis": 'Brasil', "Juan": 'Brasil', "Alemão": 'Brasil', "Andrey Santos": 'Brasil', "João Gomes": 'Brasil', "Marlon Gomes": 'Brasil', "Jair da Costa": 'Brasil', "Alisson Santana": 'Brasil', "Allan": 'Brasil', "Rayan": 'Brasil', "Bento": 'Brasil', "Renan Lodi": 'Brasil', "Dunga": 'Brasil', "Francisco Gento": "Espanha", "José Santamaría": "Uruguai", "Mário Coluna": "Portugal", "José Torres": "Portugal", "Giacinto Facchetti": "Itália", "Tarcisio Burgnich": "Itália", "Sandro Mazzola": "Itália", "Cesare Maldini": "Itália", "Giovanni Trapattoni": "Itália", "Nobby Stiles": "Inglaterra", "Arie Haan": "Holanda", "Johnny Rep": "Holanda", "Sepp Maier": "Alemanha", "Paul Breitner": "Alemanha", "Uli Hoeneß": "Alemanha", "Doval": "Argentina", "Ray Clemence": "Inglaterra", "Emlyn Hughes": "Inglaterra", "Kevin Keegan": "Inglaterra", "Darío Pereyra": "Uruguai", "Hugo De León": "Uruguai", "Gaetano Scirea": "Itália", "Claudio Gentile": "Itália", "Marco Tardelli": "Itália", "Zbigniew Boniek": "Polônia", "Mauro Tassotti": "Itália", "Carlo Ancelotti": "Itália", "Roberto Donadoni": "Itália", "Bruce Grobbelaar": "Zimbábue", "Phil Neal": "Inglaterra", "John Barnes": "Inglaterra", "Peter Beardsley": "Inglaterra", "Christian Panucci": "Itália", "Demetrio Albertini": "Itália", "Daniele Massaro": "Itália", "Ciro Ferrara": "Itália", "Antonio Conte": "Itália", "Andoni Zubizarreta": "Espanha", "Steve Bruce": "Inglaterra", "Gary Pallister": "Inglaterra", "Paul Ince": "Inglaterra", "Ole Gunnar Solskjær": "Noruega", "Finidi George": "Nigéria", "Germán Burgos": "Argentina", "Roberto Abbondanzieri": "Argentina", "Franco Armani": "Argentina", "Sergio Romero": "Argentina", "Esteban Andrada": "Argentina", "Mauricio Isla": "Chile", "Roberto Ayala": "Argentina", "Gabriel Heinze": "Argentina", "Diego Lugano": "Uruguai", "Rafael Márquez": "México", "Laurent Blanc": "França", "Javier Mascherano": "Argentina", "Tony Adams": "Inglaterra", "Rúben Neves": "Portugal", "Oleg Salenko": "Rússia", "Yordan Letchkov": "Bulgária", "Florin Răducioiu": "Romênia", "İlhan Mansız": "Turquia", "Joel Campbell": "Costa Rica", "Bryan Ruiz": "Costa Rica", "Sofyan Amrabat": "Marrocos", "Youssef En-Nesyri": "Marrocos", "Wout Weghorst": "Holanda", "Ritsu Doan": "Japão", "Mateja Kežman": "Sérvia", "Fabián Ruiz": "Espanha", "Marco Verratti": "Itália", "Dominik Szoboszlai": "Hungria", "Nicolas Jackson": "Senegal", "Timo Werner": "Alemanha", "Morgan Rogers": "Inglaterra", "Reece James": "Inglaterra", "Liam Delap": "Inglaterra", "Peter Lorimer": "Escócia", "Anthony Gordon": "Inglaterra", "Yoane Wissa": "RD Congo", "Dixie Dean": "Inglaterra", "Graeme Sharp": "Escócia", "Oumar Niasse": "Senegal", "Obdulio Varela": "Uruguai", "Alcides Ghiggia": "Uruguai", "Juan Alberto Schiaffino": "Uruguai", "Roque Máspoli": "Uruguai", "José Nasazzi": "Uruguai", "Héctor Scarone": "Uruguai", "Ronald Araújo": "Uruguai", "Lucas Torreira": "Uruguai", "Jack Charlton": "Inglaterra", "Alan Ball": "Inglaterra", "Martin Peters": "Inglaterra", "Geoff Hurst": "Inglaterra", "Roger Hunt": "Inglaterra", "Jimmy Greaves": "Inglaterra", "David Platt": "Inglaterra", "Stuart Pearce": "Inglaterra", "Bryan Robson": "Inglaterra", "Bukayo Saka": "Inglaterra", "John Stones": "Inglaterra", "Matt Le Tissier": "Inglaterra", "Ian Wright": "Inglaterra", "Juan Mata": "Espanha", "Fernando Llorente": "Espanha", "Luis Enrique": "Espanha", "Dani Olmo": "Espanha", "Unai Simón": "Espanha", "Álvaro Morata": "Espanha", "Christian Karembeu": "França", "Just Fontaine": "França", "Raymond Kopa": "França", "Aurélien Tchouaméni": "França", "Fritz Walter": "Alemanha", "Helmut Rahn": "Alemanha", "Uwe Seeler": "Alemanha", "Günter Netzer": "Alemanha", "Pierre Littbarski": "Alemanha", "Matthias Sammer": "Alemanha", "Thomas Häßler": "Alemanha", "Leroy Sané": "Alemanha", "Mauro Camoranesi": "Itália", "Alberto Gilardino": "Itália", "Gigi Riva": "Itália", "Giuseppe Meazza": "Itália", "Silvio Piola": "Itália", "Roberto Mancini": "Itália", "Nicolò Barella": "Itália", "Ubaldo Fillol": "Argentina", "Sergio Goycochea": "Argentina", "Nahuel Molina": "Argentina", "Rob Rensenbrink": "Holanda", "Jan Jongbloed": "Holanda", "Sándor Kocsis": "Hungria", "Nándor Hidegkuti": "Hungria", "Zoltán Czibor": "Hungria", "József Bozsik": "Hungria", "François Omam-Biyik": "Camarões", "Emil Kostadinov": "Bulgária", "Krasimir Balakov": "Bulgária", "Ilie Dumitrescu": "Romênia", "Dan Petrescu": "Romênia", "Slaven Bilić": "Croácia", "Hasan Şaş": "Turquia", "Grzegorz Lato": "Polônia", "Kazimierz Deyna": "Polônia", "Benedikt Höwedes": "Alemanha", "André Schürrle": "Alemanha", "Sofiane Boufal": "Marrocos", "Azzedine Ounahi": "Marrocos", "Noussair Mazraoui": "Marrocos", "Jordi Cruyff": "Holanda", "Enzo Zidane": "França", "Daniel Maldini": "Itália", "Justin Kluivert": "Holanda", "Giovanni Simeone": "Argentina", "Marcus Thuram": "França", "Khéphren Thuram": "França", "Timothy Weah": "EUA", "Ianis Hagi": "Romênia",

  // ── Baralho BR: SÓ os estrangeiros (o resto é Brasil por padrão) ──
  'Gatito Fernández': 'Paraguai', 'Arce': 'Paraguai', 'Junior Alonso': 'Paraguai',
  'Gustavo Gómez': 'Paraguai', 'Gamarra': 'Paraguai',
  'Sérgio Rochet': 'Uruguai', 'Piquerez': 'Uruguai', 'Arrascaeta': 'Uruguai',
  'Lugano': 'Uruguai', 'Loco Abreu': 'Uruguai', 'Suárez': 'Uruguai',
  'Sorín': 'Argentina', 'Bernabei': 'Argentina', 'Kannemann': 'Argentina',
  'Mascherano': 'Argentina', 'Montillo': 'Argentina', "D'Alessandro": 'Argentina',
  'Guiñazú': 'Argentina', 'Dario Conca': 'Argentina', 'Tevez': 'Argentina',
  'Thiago Almada': 'Argentina', 'Germán Cano': 'Argentina', 'Barcos': 'Argentina',
  'Calleri': 'Argentina', 'Flaco López': 'Argentina', 'Vegetti': 'Argentina',
  'M. Biancucchi (primo do Messi)': 'Argentina',
  'Isla': 'Chile', 'Eugenio Mena': 'Chile', 'Figueroa': 'Chile',
  'Aránguiz': 'Chile', 'Valdivia': 'Chile', 'Marcos González': 'Chile',
  'Rincón': 'Colômbia', 'James Rodríguez': 'Colômbia', 'Yerry Mina': 'Colômbia',
  'Jhon Arias': 'Colômbia', 'Richard Ríos': 'Colômbia', 'Asprilla': 'Colômbia',
  'Miguel Borja': 'Colômbia', 'Víctor Aristizábal': 'Colômbia', 'Muñoz': 'Colômbia',
  'Arboleda': 'Equador', 'Enner Valencia': 'Equador',
  'Guerrero': 'Peru', 'Soteldo': 'Venezuela', 'Marcelo Moreno': 'Bolívia',
  'Miguelito': 'Bolívia', 'Petkovic': 'Sérvia', 'Seedorf': 'Holanda',
  'Depay': 'Holanda', 'Anelka': 'França', 'Pablo Marí': 'Espanha',
  'GarrinSha': 'Haiti',
  // ── adicionados 14/08 (Diego: vários estrangeiros do baralho BR caindo em
  // "Brasil" por engano — tinham bio de nacionalidade mas faltava aqui) ──
  'Brítez': 'Argentina', 'Pochettino': 'Argentina', 'Matías Defederico': 'Argentina',
  'Lucas Pratto': 'Argentina', 'Scocco': 'Argentina', 'Machuca': 'Argentina',
  'Gabriel Mercado': 'Argentina', 'Rodrigo Garro': 'Argentina', 'Lucho González': 'Argentina',
  'Alexander Barboza': 'Argentina', 'Marcelino Moreno': 'Argentina',
  'Martín Silva': 'Uruguai', 'Nicolás Lodeiro': 'Uruguai', 'Beto Acosta': 'Uruguai',
  'Yoshimar Yotún': 'Peru',
  'Ángel Romero': 'Paraguai',
  'Félix Torres': 'Equador', 'Juan Cazares': 'Equador',
  'Kevin Viveros': 'Colômbia', 'Rafael Borré': 'Colômbia',

  // ── Baralho EU: goleiros ──
  'Ter Stegen': 'Alemanha', 'Massimo Taibi (o frango do United)': 'Itália',
  'Lev Yashin': 'Rússia', 'Gianluigi Buffon': 'Itália', 'Iker Casillas': 'Espanha',
  'Oliver Kahn': 'Alemanha', 'Manuel Neuer': 'Alemanha', 'Dino Zoff': 'Itália',
  'Peter Schmeichel': 'Dinamarca', 'Petr Čech': 'Rep. Tcheca',
  'Thibaut Courtois': 'Bélgica', 'Jan Oblak': 'Eslovênia',
  'Gianluigi Donnarumma': 'Itália', 'Dida': 'Brasil', 'Fabien Barthez': 'França',
  'Víctor Valdés': 'Espanha', 'Pepe Reina': 'Espanha', 'Júlio César': 'Brasil',
  'Alisson': 'Brasil', 'Ederson': 'Brasil', 'David Seaman': 'Inglaterra',
  'Jens Lehmann': 'Alemanha', 'Gordon Banks': 'Inglaterra', 'André Onana': 'Camarões',
  'Jerzy Dudek': 'Polônia', 'Heurelho Gomes': 'Brasil', 'Loris Karius': 'Alemanha',
  'Keylor Navas': 'Costa Rica', 'Kepa': 'Espanha', 'Edwin van der Sar': 'Holanda',
  'Jordan Pickford': 'Inglaterra', 'Doni': 'Brasil',
  'Emiliano “Dibu” Martínez': 'Argentina', 'Mike Maignan': 'França',
  'Hugo Lloris': 'França', 'Wojciech Szczęsny': 'Polônia', 'Joe Hart': 'Inglaterra',
  // 🇵🇱 naturalizado: fez a carreira na Polônia e JOGOU pela seleção polonesa
  // (Euro 2008) — a regra do arquivo é seguir por onde o cara jogou.
  'Roger Guerreiro': 'Polônia',
  'Villasanti': 'Paraguai',
  // brasileiros do lote 27/08 que nasceram no baralho EUROPEU (é lá que jogaram):
  // sem etiqueta, o baralho EU cai em '??' e eles ficariam de fora de toda Copa.
  'Yan Couto': 'Brasil', 'Cris': 'Brasil', 'Felipe Anderson': 'Brasil',
  'Anderson Talisca': 'Brasil',
  'Donyell Malen': 'Holanda',
  'William': 'Brasil', // lateral do Cruzeiro (não confundir com o William Saliba, francês)
  'Vítor Baía': 'Portugal', 'Tim Howard': 'EUA', 'Rui Patrício': 'Portugal',
  'Hans van Breukelen': 'Holanda', 'David Ospina': 'Colômbia',
  'Fernando Muslera': 'Uruguai', 'Claudio Bravo': 'Chile',
  'Jean-Marie Pfaff': 'Bélgica',

  // ── Baralho EU: laterais ──
  'Michel Bastos': 'Brasil', 'Rafael (irmão do Fábio)': 'Brasil',
  'Fábio (irmão do Rafael)': 'Brasil', 'Júnior': 'Brasil', 'Carvajal': 'Espanha',
  'Cucurella': 'Espanha', 'Míchel Salgado': 'Espanha', 'Ivanović': 'Sérvia',
  'Danilo': 'Brasil', 'Abel Ferreira': 'Portugal', 'Paolo Maldini': 'Itália',
  'Roberto Carlos': 'Brasil', 'Cafu': 'Brasil', 'Philipp Lahm': 'Alemanha',
  'Dani Alves': 'Brasil', 'Javier Zanetti': 'Argentina', 'Maicon': 'Brasil',
  'Marcelo Vieira': 'Brasil', 'Marcelo': 'Brasil', 'Ashley Cole': 'Inglaterra', 'Jordi Alba': 'Espanha',
  'Bixente Lizarazu': 'França', 'Patrice Evra': 'França', 'Gary Neville': 'Inglaterra',
  'João Cancelo': 'Portugal', 'Trent Alexander-Arnold': 'Inglaterra',
  'Maxwell': 'Brasil', 'Sylvinho': 'Brasil', 'Alphonso Davies': 'Canadá',
  'Juliano Belletti': 'Brasil', 'Fábio Grosso': 'Itália', 'Éric Abidal': 'França',
  'Gianluca Zambrotta': 'Itália', 'Theo Hernández': 'França',
  'Achraf Hakimi': 'Marrocos', 'Andrew Robertson': 'Escócia',
  'César Azpilicueta': 'Espanha', 'Royston Drenthe': 'Holanda',
  'Pablo Armero': 'Colômbia', 'Benjamin Pavard': 'França',
  'Giovanni van Bronckhorst': 'Holanda', 'Gonzalo Montiel': 'Argentina',
  'Nicolás Tagliafico': 'Argentina', 'Marcos Acuña': 'Argentina',
  'Lionel Scaloni': 'Argentina', 'Joshua Kimmich': 'Alemanha', 'Douglas': 'Brasil',
  'Fábio Coentrão': 'Portugal', 'Arbeloa': 'Espanha', 'Capdevila': 'Espanha',
  'Cuadrado': 'Colômbia', 'Emerson Royal': 'Brasil', 'Kyle Walker': 'Inglaterra',
  'Antonio Cabrini': 'Itália', 'Andreas Brehme': 'Alemanha',
  'Christian Ziege': 'Alemanha', 'Paulo Ferreira': 'Portugal',
  'Raphaël Guerreiro': 'Portugal', 'Ruud Krol': 'Holanda', 'Daley Blind': 'Holanda',
  'Santiago Arias': 'Colômbia', 'Martín Cáceres': 'Uruguai',
  'Maxi Pereira': 'Uruguai', 'Thomas Meunier': 'Bélgica',
  'Timothy Castagne': 'Bélgica', 'DaMarcus Beasley': 'EUA',
  'Lee Young-pyo': 'Coreia do Sul',

  // ── Baralho EU: zagueiros ──
  'Maguire': 'Inglaterra', 'Matip': 'Camarões', 'Gabriel Magalhães': 'Brasil',
  'Bremer': 'Brasil', 'Dante (o do 7 a 1)': 'Brasil',
  'Winston Bogarde (a lenda do banco)': 'Holanda', 'Franz Beckenbauer': 'Alemanha',
  'Franco Baresi': 'Itália', 'Fabio Cannavaro': 'Itália', 'Sergio Ramos': 'Espanha',
  'Alessandro Nesta': 'Itália', 'Thiago Silva': 'Brasil', 'Carles Puyol': 'Espanha',
  'Virgil van Dijk': 'Holanda', 'Nemanja Vidić': 'Sérvia',
  'Rio Ferdinand': 'Inglaterra', 'John Terry': 'Inglaterra',
  'Gerard Piqué': 'Espanha', 'Lúcio': 'Brasil', 'Lilian Thuram': 'França',
  'Jaap Stam': 'Holanda', 'Marcel Desailly': 'França', 'Walter Samuel': 'Argentina',
  'Jamie Carragher': 'Inglaterra', 'Aldair': 'Brasil', 'Giorgio Chiellini': 'Itália',
  'Leonardo Bonucci': 'Itália', 'Vincent Kompany': 'Bélgica',
  'Diego Godín': 'Uruguai', 'Mats Hummels': 'Alemanha', 'David Luiz': 'Brasil',
  'Alessandro Costacurta': 'Itália', 'Sol Campbell': 'Inglaterra',
  'Bobby Moore': 'Inglaterra', 'Daniel Passarella': 'Argentina',
  'Matthijs de Ligt': 'Holanda', 'Marco Materazzi': 'Itália',
  'Fernando Hierro': 'Espanha', 'Phil Jones': 'Inglaterra',
  'Titus Bramble': 'Inglaterra', 'Ricardo Carvalho': 'Portugal',
  'Kalidou Koulibaly': 'Senegal', 'Rúben Dias': 'Portugal',
  'Raphaël Varane': 'França', 'Sébastien Squillaci': 'França',
  'Jan Vertonghen': 'Bélgica', 'Antonio Rüdiger': 'Alemanha',
  'Aymeric Laporte': 'Espanha', 'José María Giménez': 'Uruguai',
  'Lisandro Martínez': 'Argentina', 'Nicolás Otamendi': 'Argentina',
  'Ronald Koeman': 'Holanda', 'David Alaba': 'Áustria', 'William Saliba': 'França',
  'Jérôme Boateng': 'Alemanha', 'Upamecano': 'França', 'Barzagli': 'Itália',
  'Albiol': 'Espanha', 'Rafa Márquez': 'México', 'Fernando Couto': 'Portugal',
  'Mario Yepes': 'Colômbia', 'Cristián Zapata': 'Colômbia',
  'Paolo Montero': 'Uruguai', 'Sebastián Coates': 'Uruguai', 'Gary Medel': 'Chile',
  'Toby Alderweireld': 'Bélgica', 'Kim Min-jae': 'Coreia do Sul',
  'Joseph Minala (Benjamin Button)': 'Camarões',

  // ── Baralho EU: meias ──
  'Payet': 'França', 'Petit': 'França', 'Deschamps': 'França',
  'Xavi Simons': 'Holanda', 'Warren Zaïre-Emery': 'França',
  'Alexis Mac Allister': 'Argentina', 'Arturo Vidal': 'Chile',
  'Bruno Fernandes': 'Portugal', 'Ilkay Gündogan': 'Alemanha',
  'Djemba-Djemba (nome em dobro)': 'Camarões', 'Zinedine Zidane': 'França',
  'Ronaldinho Gaúcho': 'Brasil', 'Michel Platini': 'França', 'Kaká': 'Brasil',
  'Xavi': 'Espanha', 'Andrés Iniesta': 'Espanha', 'Andrea Pirlo': 'Itália',
  'Luka Modrić': 'Croácia', 'Kevin De Bruyne': 'Bélgica', 'Luís Figo': 'Portugal',
  'Rivaldo': 'Brasil', 'Lothar Matthäus': 'Alemanha', 'Steven Gerrard': 'Inglaterra',
  'Frank Lampard': 'Inglaterra', 'Paul Scholes': 'Inglaterra', 'Toni Kroos': 'Alemanha',
  'Francesco Totti': 'Itália', 'Patrick Vieira': 'França', 'Xabi Alonso': 'Espanha',
  "N'Golo Kanté": 'França', 'Juninho Pernambucano': 'Brasil', 'Deco': 'Portugal',
  'Clarence Seedorf': 'Holanda', 'Michael Ballack': 'Alemanha',
  'Wesley Sneijder': 'Holanda', 'Roy Keane': 'Irlanda', 'Ryan Giggs': 'País de Gales',
  'Mesut Özil': 'Alemanha', 'Edgar Davids': 'Holanda', 'Zé Roberto': 'Brasil',
  'Gennaro Gattuso': 'Itália', 'Claude Makélélé': 'França',
  'Park Ji-sung': 'Coreia do Sul', 'Dietmar Hamann': 'Alemanha',
  'Jude Bellingham': 'Inglaterra', 'Pedri': 'Espanha', 'Gavi': 'Espanha',
  'Martin Ødegaard': 'Noruega', 'Renato Sanches': 'Portugal', 'Casemiro': 'Brasil',
  'David Silva': 'Espanha', 'Bernardo Silva': 'Portugal', 'Pavel Nedvěd': 'Rep. Tcheca',
  'Juan Román Riquelme': 'Argentina', 'Cesc Fàbregas': 'Espanha',
  'Thiago Alcântara': 'Espanha', 'Philippe Coutinho': 'Brasil',
  'Esteban Cambiasso': 'Argentina', 'Willian': 'Brasil', 'Oscar': 'Brasil',
  'Ramires': 'Brasil', 'Fernandinho': 'Brasil', 'Fabinho': 'Brasil',
  'Gilberto Silva': 'Brasil', 'Juninho Paulista': 'Brasil', 'Bernard': 'Brasil',
  'Kelvin Oliveira (K9)': 'Brasil', // 👑 K9, G3X (08/10)
  'Anderson': 'Brasil', "John O'Shea": 'Irlanda', 'Momo Sissoko': 'Mali',
  'Diego Maradona': 'Argentina', 'Bobby Charlton': 'Inglaterra',
  'Frank Rijkaard': 'Holanda', 'Gheorghe Hagi': 'Romênia', 'Rui Costa': 'Portugal',
  'Yaya Touré': 'Costa do Marfim', 'Sergio Busquets': 'Espanha',
  'Ángel Di María': 'Argentina', 'Juan Sebastián Verón': 'Argentina',
  'Paul Pogba': 'França', 'Abedi Pelé': 'Gana', 'Rodri': 'Espanha',
  'Emerson Ferreira': 'Brasil', 'Diego Simeone': 'Argentina',
  'Rafinha Alcântara': 'Brasil', 'Mario Götze': 'Alemanha',
  'Paul Gascoigne': 'Inglaterra', 'Jay-Jay Okocha': 'Nigéria',
  'Gianni Rivera': 'Itália', 'Kenny Dalglish': 'Escócia', 'Éric Cantona': 'França',
  'Gianfranco Zola': 'Itália', 'Robert Pires': 'França',
  'Michael Laudrup': 'Dinamarca', 'Fernando Redondo': 'Argentina',
  'Youri Djorkaeff': 'França', 'Enzo Francescoli': 'Uruguai',
  'Pep Guardiola': 'Espanha', 'Jamal Musiala': 'Alemanha',
  'Florian Wirtz': 'Alemanha', 'Cole Palmer': 'Inglaterra', 'João Félix': 'Portugal',
  'Eduardo Camavinga': 'França', 'Gaizka Mendieta': 'Espanha',
  'David Ginola': 'França', 'Kléberson': 'Brasil', 'Fred (volante)': 'Brasil',
  'Marouane Fellaini': 'Bélgica', 'Vampeta': 'Brasil', 'Ganso': 'Brasil',
  'Lucas Paquetá': 'Brasil', 'Gerson': 'Brasil', 'Lucas Silva': 'Brasil',
  'Mauro Silva': 'Brasil', 'Ljungberg': 'Suécia',
  'Alfie Haaland (pai do Erling)': 'Noruega', 'David Beckham': 'Inglaterra',
  'Declan Rice': 'Inglaterra', 'Youri Tielemans': 'Bélgica',
  'Phil Foden': 'Inglaterra', 'Bastian Schweinsteiger': 'Alemanha',
  'Hidetoshi Nakata': 'Japão', 'Keisuke Honda': 'Japão',
  'Lee Kang-in': 'Coreia do Sul', 'Christian Eriksen': 'Dinamarca',
  'Leandro Paredes': 'Argentina', 'Giovani Lo Celso': 'Argentina',
  'Pablo Aimar': 'Argentina', 'Lucas Leiva': 'Brasil', 'Ever Banega': 'Argentina',
  'De Rossi': 'Itália', 'Andrés Guardado': 'México', 'Frenkie de Jong': 'Holanda',
  'Álvaro Recoba': 'Uruguai', 'Walter Gargano': 'Uruguai',
  'Matías Fernández': 'Chile', 'Jan Ceulemans': 'Bélgica', 'Enzo Scifo': 'Bélgica',
  'Axel Witsel': 'Bélgica', 'Claudio Reyna': 'EUA', 'Ki Sung-yueng': 'Coreia do Sul',

  // ── Baralho EU: atacantes ──
  'Berbatov': 'Bulgária', 'Rafael Leão': 'Portugal', 'Ricardo Quaresma': 'Portugal',
  'Nani': 'Portugal', 'Thomas Müller': 'Alemanha', 'Reus': 'Alemanha',
  'Matheus Cunha': 'Brasil', 'Salomon Kalou': 'Costa do Marfim',
  'Yan Diomandé': 'Costa do Marfim', // ⚡ lote 30 (12/09) — marfinense de Abidjan, ponta do RB Leipzig
  'Raphinha': 'Brasil', 'Martinelli': 'Brasil', 'Viktor Gyökeres': 'Suécia',
  'Nico Williams': 'Espanha', 'Gareth Bale': 'País de Gales',
  'Eden Hazard': 'Bélgica', 'Son Heung-min': 'Coreia do Sul',
  'Ali Dia (o falso primo do Weah)': 'Senegal', 'Bebê (comprado às cegas)': 'Brasil',
  'Lionel Messi': 'Argentina', 'Cristiano Ronaldo': 'Portugal',
  'Ronaldo Fenômeno': 'Brasil', 'Johan Cruyff': 'Holanda',
  'Alfredo Di Stéfano': 'Argentina', 'Marco van Basten': 'Holanda',
  'Romário': 'Brasil', 'Neymar': 'Brasil', 'Ferenc Puskás': 'Hungria',
  'Eusébio': 'Portugal', 'Gerd Müller': 'Alemanha', 'Thierry Henry': 'França',
  'Roberto Baggio': 'Itália', 'Ruud Gullit': 'Holanda',
  'Andriy Shevchenko': 'Ucrânia', 'George Weah': 'Libéria',
  'Zlatan Ibrahimović': 'Suécia', 'Robert Lewandowski': 'Polônia',
  'Kylian Mbappé': 'França', 'Erling Haaland': 'Noruega',
  'Gabriel Batistuta': 'Argentina', 'Adriano Imperador': 'Brasil',
  'Dennis Bergkamp': 'Holanda', 'Raúl': 'Espanha',
  'Ruud van Nistelrooy': 'Holanda', 'Didier Drogba': 'Costa do Marfim',
  'Wayne Rooney': 'Inglaterra', 'Alessandro Del Piero': 'Itália',
  "Samuel Eto'o": 'Camarões', 'Karim Benzema': 'França', 'Mohamed Salah': 'Egito',
  'Sergio Agüero': 'Argentina', 'Harry Kane': 'Inglaterra', 'Luis Suárez': 'Uruguai',
  'Alan Shearer': 'Inglaterra', 'Arjen Robben': 'Holanda',
  'Franck Ribéry': 'França', 'Fernando Torres': 'Espanha', 'David Villa': 'Espanha',
  'Robinho': 'Brasil', 'Hulk': 'Brasil', 'Filippo Inzaghi': 'Itália',
  'David Trezeguet': 'França', 'Michael Owen': 'Inglaterra',
  'Hernán Crespo': 'Argentina', 'Julio Baptista': 'Brasil',
  'Fernando Morientes': 'Espanha', 'Robbie Fowler': 'Inglaterra',
  'Dwight Yorke': 'Trinidad e Tobago', 'Andy Cole': 'Inglaterra',
  'Hakan Şükür': 'Turquia', 'Dirk Kuyt': 'Holanda', 'Amauri': 'Itália',
  'Peter Crouch': 'Inglaterra', 'Emile Heskey': 'Inglaterra',
  'Alexandre Pato': 'Brasil', 'Lamine Yamal': 'Espanha', 'Endrick': 'Brasil',
  'Marcus Rashford': 'Inglaterra', 'Denílson Show': 'Brasil',
  'Bojan Krkić': 'Espanha', 'Freddy Adu': 'EUA', 'Robin van Persie': 'Holanda',
  'Edinson Cavani': 'Uruguai', 'Gonzalo Higuaín': 'Argentina',
  'Radamel Falcao': 'Colômbia', 'Sadio Mané': 'Senegal',
  'Roberto Firmino': 'Brasil', 'Christian Vieri': 'Itália',
  // L29 (12/09): a leva que o Diego escolheu. Os 7 primeiros são brasileiros;
  // o resto é estrangeiro com auge fora — nacionalidade é coisa SEPARADA do
  // baralho (regra do Lingard, 28/08).
  'Mazaropi': 'Brasil', 'Acácio': 'Brasil', 'Wladimir': 'Brasil', 'Paulo Isidoro': 'Brasil',
  'Válber': 'Brasil', 'Iarley': 'Brasil', 'Baltazar': 'Brasil',
  'Siniša Mihajlović': 'Sérvia', 'Rafael van der Vaart': 'Holanda', 'Tim Cahill': 'Austrália',
  'Chicharito': 'México', 'Victor Osimhen': 'Nigéria', 'Riyad Mahrez': 'Argélia',
  'Luca Toni': 'Itália', 'Teddy Sheringham': 'Inglaterra', 'Ian Rush': 'País de Gales',
  'Rabah Madjer': 'Argélia', 'Rashidi Yekini': 'Nigéria', 'Mark Viduka': 'Austrália',
  'Paulo Wanchope': 'Costa Rica', 'Ali Daei': 'Irã', 'Jared Borgetti': 'México',
  'Wu Lei': 'China',
  // L28 (12/09): Formiga é brasileira; Bolt é jamaicano (carta do Resto do Mundo).
  'Formiga': 'Brasil', 'Usain Bolt': 'Jamaica', 'Wes Morgan': 'Jamaica',
  'Mário Jardel': 'Brasil', 'Miroslav Klose': 'Alemanha',
  'Giovane Élber': 'Brasil', 'Márcio Amoroso': 'Brasil', 'Sonny Anderson': 'Brasil',
  'Grafite': 'Brasil', 'Vágner Love': 'Brasil', 'Aílton': 'Brasil',
  'Mario Balotelli': 'Itália', 'Nicklas Bendtner': 'Dinamarca',
  'Djibril Cissé': 'França', 'Paolo Rossi': 'Itália', 'Mario Kempes': 'Argentina',
  'Hristo Stoichkov': 'Bulgária', 'Vinícius Júnior': 'Brasil',
  'Ousmane Dembélé': 'França', 'Paulo Dybala': 'Argentina',
  'Mauro Icardi': 'Argentina', 'Antoine Griezmann': 'França',
  'Patrick Kluivert': 'Holanda', 'Jürgen Klinsmann': 'Alemanha',
  'Diego Forlán': 'Uruguai', 'Rudi Völler': 'Alemanha', 'Gary Lineker': 'Inglaterra',
  'Emilio Butragueño': 'Espanha', 'Davor Šuker': 'Croácia',
  'Nwankwo Kanu': 'Nigéria', 'Totò Schillaci': 'Itália', 'George Best': 'Irlanda do Norte',
  'Hugo Sánchez': 'México', 'Denis Law': 'Escócia', 'Jean-Pierre Papin': 'França',
  'Careca': 'Brasil', 'Iván Zamorano': 'Chile', 'Gianluca Vialli': 'Itália',
  'Rodrygo': 'Brasil', 'Ansu Fati': 'Espanha', 'Casagrande': 'Brasil',
  'Sávio': 'Brasil', 'Gabigol': 'Brasil', 'Keirrison': 'Brasil',
  'Afonso Alves': 'Brasil', 'El Hadji Diouf': 'Senegal', 'Kerlon': 'Brasil',
  'Michael Olise': 'França', 'Samuel Lino': 'Brasil', 'Antony': 'Brasil',
  'Jô': 'Brasil', 'Malcom': 'Brasil', 'Alexis Sánchez': 'Chile',
  'Andy Carroll': 'Inglaterra', 'Bebeto': 'Brasil', 'Luís Boa Morte': 'Portugal',
  'Andrey Arshavin': 'Rússia', 'Svetoslav Todorov': 'Bulgária',
  'Oliver Bierhoff': 'Alemanha', 'Giovani dos Santos': 'México',
  'Evandro Roncatto': 'Brasil', 'Khvicha Kvaratskhelia': 'Geórgia',
  // 🧱 Lote 36 (28/09)
  'Vincent Candela': 'França', 'Robin Gosens': 'Alemanha', 'Amedeo Carboni': 'Itália',
  'Djibril Sidibé': 'França', 'Christian Fuchs': 'Áustria', 'Alex Sandro': 'Brasil',
  'Jürgen Kohler': 'Alemanha', 'Kostas Manolas': 'Grécia', 'Marek Hamšík': 'Eslováquia',
  'Santi Cazorla': 'Espanha', 'Mahamadou Diarra': 'Mali', 'Ciro Immobile': 'Itália',
  'Klaas-Jan Huntelaar': 'Holanda', 'Alexander Isak': 'Suécia', 'Robbie Keane': 'Irlanda',
  'Aleksandar Mitrović': 'Sérvia', 'Victor Boniface': 'Nigéria', 'Jamie Vardy': 'Inglaterra',
  'Lorenzo Insigne': 'Itália', 'Dries Mertens': 'Bélgica', 'Jadon Sancho': 'Inglaterra',
  'Douglas Costa': 'Brasil', 'Giuseppe Signori': 'Itália',
  // 🧱 Lote 37 (29/09) — fecham setor no Leilão de Clubes
  'Angelo Peruzzi': 'Itália', 'Roman Weidenfeller': 'Alemanha', 'Leonardo Spinazzola': 'Itália',
  'José Gayà': 'Espanha', 'Lee Dixon': 'Inglaterra', 'Seamus Coleman': 'Irlanda',
  'Antonio Benarrivo': 'Itália', 'Layvin Kurzawa': 'França', 'Ben Chilwell': 'Inglaterra',
  'Chris Smalling': 'Inglaterra', 'Neven Subotić': 'Sérvia', 'Ezequiel Garay': 'Argentina',
  'Javi Navarro': 'Espanha', 'Florent Malouda': 'França', 'Granit Xhaka': 'Suíça',
  'Dani Parejo': 'Espanha', 'Nicolás Gaitán': 'Argentina', 'Jermain Defoe': 'Inglaterra',
  'Dušan Tadić': 'Sérvia', 'Paco Alcácer': 'Espanha', 'Chris Waddle': 'Inglaterra',
  'Ulf Kirsten': 'Alemanha', 'Tomas Brolin': 'Suécia', 'Louis Saha': 'França',
  'Oribe Peralta': 'México',
  // 🌍 Lote 38 (29/09) — clubes do Mundo
  'Yassine Bounou': 'Marrocos', 'Jonathan dos Santos': 'México', 'Mitsuo Ogasawara': 'Japão',
  'Moussa Diaby': 'França', 'Steven Bergwijn': 'Holanda', 'Romarinho': 'Brasil',
  'Ivan Toney': 'Inglaterra', 'Allan Saint-Maximin': 'França', 'Josef Martínez': 'Venezuela',
  'Sebastian Giovinco': 'Itália', 'Jozy Altidore': 'Estados Unidos', 'Yoshinori Muto': 'Japão',
  'Ricardo Goulart': 'Brasil', 'Zico': 'Brasil', 'Leonardo': 'Brasil', 'Bismarck': 'Brasil',
  // 🗽 Lote 39 (29/09) — ataque do Cosmos
  'Pelé': 'Brasil', 'Giorgio Chinaglia': 'Itália', 'Dennis Tueart': 'Inglaterra',
  'Michael': 'Brasil', // 🔁 saiu do Flamengo e foi pro Al-Hilal (baralho Mundo)
  'Henrik Larsson': 'Suécia', 'Edin Džeko': 'Bósnia', 'Marc Overmars': 'Holanda',
  'Kingsley Coman': 'França', 'Olivier Giroud': 'França',
  'Bradley Barcola': 'França', 'Nacho Prestianni': 'Argentina',
  'Santiago Solari': 'Argentina', 'Giuliano Simeone': 'Argentina',
  'Diego Costa': 'Espanha', 'Julián Álvarez': 'Argentina',
  'Lautaro Martínez': 'Argentina', 'Hakim Ziyech': 'Marrocos',
  'Benni McCarthy': 'África do Sul', 'Liedson': 'Portugal', 'Diogo Jota': 'Portugal',
  'Marcelo Salas': 'Chile', 'Romelu Lukaku': 'Bélgica',
  'Christian Pulisic': 'EUA', 'Clint Dempsey': 'EUA', 'Cha Bum-kun': 'Coreia do Sul',
  'Ahn Jung-hwan': 'Coreia do Sul', 'Hwang Hee-chan': 'Coreia do Sul',

  // ── Lote "22 no mínimo" (27/07, aprovado pelo Diego) — parte EU ──
  'Brad Friedel': 'EUA', 'Steve Cherundolo': 'EUA', 'Alexi Lalas': 'EUA',
  'Oguchi Onyewu': 'EUA', 'Michael Bradley': 'EUA', 'Jermaine Jones': 'EUA',
  'Eric Gerets': 'Bélgica', 'Jordan Lukaku': 'Bélgica',
  'Daniel Van Buyten': 'Bélgica', 'Radja Nainggolan': 'Bélgica',
  'Marc Wilmots': 'Bélgica', 'Michy Batshuayi': 'Bélgica',
  'Christian Benteke': 'Bélgica', 'Jean Beausejour': 'Chile',
  'David Pizarro': 'Chile', 'Marcelo Díaz': 'Chile',
  'Cha Du-ri': 'Coreia do Sul', 'Park Joo-ho': 'Coreia do Sul',
  'Lee Chung-yong': 'Coreia do Sul', 'Koo Ja-cheol': 'Coreia do Sul',
  'Seol Ki-hyeon': 'Coreia do Sul', 'Camilo Zúñiga': 'Colômbia',
  'Álvaro Pereira': 'Uruguai', 'Héctor Moreno': 'México',

  // ── Lote "22 no mínimo" — parte MUNDO ──
  'Lee Woon-jae': 'Coreia do Sul', 'Kim Byung-ji': 'Coreia do Sul',
  'Kim Young-gwon': 'Coreia do Sul', 'Kim Nam-il': 'Coreia do Sul',
  'Hwang Sun-hong': 'Coreia do Sul', 'Kyle Beckerman': 'EUA',
  'Tab Ramos': 'EUA', 'Cobi Jones': 'EUA', 'Gabriel Mendoza': 'Chile',
  'Eduardo Vargas': 'Chile', 'Humberto Suazo': 'Chile',
  'Cebolla Rodríguez': 'Uruguai',

  // ── Baralho MUNDO ──
  'Jorge Campos': 'México', 'René Higuita': 'Colômbia',
  'José Luis Chilavert': 'Paraguai', 'Amadeo Carrizo': 'Argentina',
  'Hugo Gatti': 'Argentina', 'Óscar Pérez': 'México',
  'Mohammed Al-Deayea': 'Arábia Saudita', 'Óscar Córdoba': 'Colômbia',
  // 📚 Lote 42 (04/10): Fiorentina, Cosmos, Inter Miami, Kashima e Al-Nassr viram coleção
  'Francesco Toldo': 'Itália', 'Giancarlo Antognoni': 'Itália', 'Federico Chiesa': 'Itália', 'Kurt Hamrin': 'Suécia', 'Adrian Mutu': 'Romênia',
  'Shep Messing': 'EUA', 'Drake Callender': 'EUA', 'Vladislav Bogićević': 'Sérvia', 'Edmundo': 'Brasil', 'Carlos Alberto Torres': 'Brasil',
  'Rodrigo De Paul': 'Argentina', 'Tadeo Allende': 'Argentina', 'Diego Gómez': 'Paraguai', 'Alcindo': 'Brasil',
  'Hitoshi Sogahata': 'Japão', 'Gen Shoji': 'Japão', 'Masashi Motoyama': 'Japão', 'Koji Nakata': 'Japão', 'Atsushi Yanagisawa': 'Japão',
  'Otávio': 'Portugal', 'Seko Fofana': 'Costa do Marfim', 'Jhon Durán': 'Colômbia',
  'Vozinha': 'Cabo Verde', 'Essam El-Hadary': 'Egito', 'Nery Pumpido': 'Argentina',
  'Tony Meola': 'EUA', 'Memo Ochoa': 'México', 'Johnny Herrera': 'Chile',
  'Silvio Marzolini': 'Argentina', 'Ramón Ramírez': 'México',
  'Salvador Carmona': 'México', 'Frankie Hejduk': 'EUA', 'Jeff Agoos': 'EUA',
  'Mario Méndez': 'México', 'Joel Sánchez': 'México',
  'Song Chong-gug': 'Coreia do Sul', 'Andrés Escobar': 'Colômbia',
  'Hong Myung-bo': 'Coreia do Sul', 'Héctor Chumpitaz': 'Peru',
  'Claudio Suárez': 'México', 'Alberto Quintano': 'Chile',
  'Marcelo Balboa': 'EUA', 'Yuji Nakazawa': 'Japão', 'Eddie Pope': 'EUA',
  'Iván Hurtado': 'Equador', 'Fernando Quirarte': 'México',
  'Rafael Albrecht': 'Argentina', 'Choi Jin-cheul': 'Coreia do Sul',
  'Carlos Valderrama': 'Colômbia', 'Ricardo Bochini': 'Argentina',
  'Teófilo Cubillas': 'Peru', 'Cuauhtémoc Blanco': 'México',
  'Norberto Alonso': 'Argentina', 'Álex Aguinaga': 'Equador',
  'Tomás Boy': 'México', 'Alberto García Aspe': 'México',
  'Leonel Álvarez': 'Colômbia', 'Marco Etcheverry': 'Bolívia',
  'Amado Guevara': 'Honduras', 'Julio César Baldivieso': 'Bolívia',
  'Benjamín Galindo': 'México', 'Luis Flores': 'México', 'Diego Cagna': 'Argentina',
  'Egidio Arévalo Ríos': 'Uruguai', 'Gerardo Torrado': 'México',
  'Majed Abdullah': 'Arábia Saudita', 'Ángel Labruna': 'Argentina',
  'Carlos Hermosillo': 'México', 'Salvador Cabañas': 'Paraguai',
  'Luis Hernández': 'México', 'Saeed Al-Owairan': 'Arábia Saudita',
  'Antony de Ávila': 'Colômbia', 'Carlos Caszely': 'Chile',
  'Enrique Borja': 'México', 'José Sanfilippo': 'Argentina',
  'Sami Al-Jaber': 'Arábia Saudita', 'Mahmoud El-Khatib': 'Egito',
  'Hossam Hassan': 'Egito', 'Landon Donovan': 'EUA',
  'Masashi Nakayama': 'Japão', 'Zague': 'México', 'Bernabé Ferreyra': 'Argentina',
  'Clint Mathis': 'EUA',
  // ── 🌍 Etiquetas que faltavam (cartas EU/MUNDO novas que caíam em '??' e
  // bagunçavam a Copa do Mundo — 02/08). País = a seleção que defendeu/defenderia.
  'Javi Varas': 'Espanha', 'Pau Torres': 'Espanha', 'Koke': 'Espanha',
  'Marcos Senna': 'Espanha', // naturalizado — campeão da Euro 2008 pela Espanha
  'Brahim Díaz': 'Marrocos', // defendeu a Espanha de base, mas se comprometeu com Marrocos (2023)
  'Luca Zidane': 'Argélia', // filho do Zidane, mas estreou pela Argélia em 2024
  'Benjamin Mendy': 'França', 'Hatem Ben Arfa': 'França',
  'Frank de Boer': 'Holanda', 'Armando Obispo': 'Holanda', 'Quincy Promes': 'Holanda',
  'Luisão': 'Brasil',
  'Federico Valverde': 'Uruguai',
  'Hakan Çalhanoğlu': 'Turquia', 'Arda Güler': 'Turquia',
  'Danny Drinkwater': 'Inglaterra',
  'Jérémy Doku': 'Bélgica', 'Ali Maamar': 'Bélgica', // belga de origem argelina (base da Bélgica)
  'Roque Santa Cruz': 'Paraguai',
  'Cacau': 'Alemanha', // naturalizado — jogou pela Alemanha (Copa 2010)
  'Rummenigge': 'Alemanha',
  'Robert Kidiaba': 'Congo', // RD Congo (TP Mazembe)
  'Yukinari Sugawara': 'Japão', 'Shinji Kagawa': 'Japão', 'Takefusa Kubo': 'Japão',
  'Khuliso Mudau': 'África do Sul',
  'Moisés Caicedo': 'Equador',
  'Papa Bouba Diop': 'Senegal',
  'Gilberto Mora': 'México', 'Carlos Vela': 'México', 'Hirving Lozano': 'México',
  'Milton Caraglio': 'Argentina',
  // ── 🌍 LOTE COPA (02/08): 4 seleções novas a 22 cada (baralho WORLD) ──
  // Paraguai
  'Paulo da Silva': 'Paraguai', 'Claudio Morel Rodríguez': 'Paraguai', 'Denis Caniza': 'Paraguai',
  'Iván Piris': 'Paraguai', 'Cristian Riveros': 'Paraguai', 'Miguel Almirón': 'Paraguai',
  'Julio César Romero': 'Paraguai', 'Carlos Paredes': 'Paraguai', 'Nelson Cuevas': 'Paraguai',
  'Derlis González': 'Paraguai', 'Óscar Cardozo': 'Paraguai', 'José Saturnino Cardozo': 'Paraguai',
  'Roberto Cabañas': 'Paraguai',
  // Japão
  'Yoshikatsu Kawaguchi': 'Japão', 'Eiji Kawashima': 'Japão', 'Yuto Nagatomo': 'Japão',
  'Atsuto Uchida': 'Japão', 'Hiroki Sakai': 'Japão', 'Maya Yoshida': 'Japão',
  'Takehiro Tomiyasu': 'Japão', 'Tsuneyasu Miyamoto': 'Japão', 'Shunsuke Nakamura': 'Japão',
  'Yasuhito Endo': 'Japão', 'Shinji Ono': 'Japão', 'Shinji Okazaki': 'Japão',
  'Kazuyoshi Miura': 'Japão', 'Kaoru Mitoma': 'Japão', 'Yuya Osako': 'Japão',
  // Camarões
  'Thomas N’Kono': 'Camarões', 'Rigobert Song': 'Camarões', 'Nicolas N’Koulou': 'Camarões',
  'Sébastien Bassong': 'Camarões', 'Lauren': 'Camarões', 'Benoît Assou-Ekotto': 'Camarões',
  'Pierre Womé': 'Camarões', 'Timothée Atouba': 'Camarões', 'Geremi': 'Camarões',
  'Alex Song': 'Camarões', 'Modeste M’bami': 'Camarões', 'André-Frank Zambo Anguissa': 'Camarões',
  'Roger Milla': 'Camarões', 'Patrick Mboma': 'Camarões', 'Vincent Aboubakar': 'Camarões',
  'Eric Maxim Choupo-Moting': 'Camarões', 'Karl Toko Ekambi': 'Camarões',
  // Senegal
  'Édouard Mendy': 'Senegal', 'Tony Sylva': 'Senegal', 'Lamine Diatta': 'Senegal',
  'Abdou Diallo': 'Senegal', 'Pape Abou Cissé': 'Senegal', 'Ferdinand Coly': 'Senegal',
  'Habib Beye': 'Senegal', 'Youssouf Sabaly': 'Senegal', 'Pape Souaré': 'Senegal',
  'Idrissa Gana Gueye': 'Senegal', 'Khalilou Fadiga': 'Senegal', 'Aliou Cissé': 'Senegal',
  'Salif Diao': 'Senegal', 'Cheikhou Kouyaté': 'Senegal', 'Demba Ba': 'Senegal',
  'Papiss Cissé': 'Senegal', 'Ismaïla Sarr': 'Senegal',

  // ── 🌍 Etiquetas que faltavam (auditoria 17/08, pedido do Diego: 29 cartas
  // do EU/MUNDO caindo em '??' e sumindo da contagem de seleção) ──
  'Danijel Subašić': 'Croácia', 'Kiko Casilla': 'Espanha',
  'Leighton Baines': 'Inglaterra', 'Lucas Digne': 'França',
  'Marcel Schmelzer': 'Alemanha', 'Łukasz Piszczek': 'Polônia',
  'Matthias Ginter': 'Alemanha', 'Presnel Kimpembe': 'França',
  'Taribo West': 'Nigéria', 'Ivan Rakitić': 'Croácia',
  'Aaron Ramsey': 'País de Gales', 'Marcelo Brozović': 'Croácia',
  'Mateo Kovačić': 'Croácia', 'Joe Cole': 'Inglaterra', 'Dele Alli': 'Inglaterra',
  'Kevin-Prince Boateng': 'Gana', // naturalizado — escolheu jogar por Gana (nasceu na Alemanha)
  'Lucas Piazón': 'Brasil', 'Jobe Bellingham': 'Inglaterra', // irmão do Jude, base da Inglaterra
  'Gianluca Prestianni': 'Argentina', 'Theo Walcott': 'Inglaterra',
  'Ivan Perišić': 'Croácia', 'Raheem Sterling': 'Inglaterra',
  'Pierre-Emerick Aubameyang': 'Gabão', 'Mario Mandžukić': 'Croácia',
  'Gervinho': 'Costa do Marfim', 'Thorgan Hazard': 'Bélgica',
  'Willian José': 'Brasil', 'Mancini': 'Brasil', 'Papa Waigo': 'Senegal',

  // ── 🌍 LOTE COPA 24 (17/08): 4 seleções novas a 22 cada, pra Copa do Mundo
  // virar 24 (4 grupos de 6). As cartas estão espalhadas nos TRÊS baralhos
  // (regra do Diego: a carta nasce no baralho de onde o cara jogou), então é
  // esta etiqueta que junta cada uma na seleção certa. Ex.: Trauco é carta do
  // baralho BR (Flamengo) mas joga pelo PERU.
  // Croácia (14 novos — tinha 8: Modrić, Rakitić, Brozović, Kovačić, Perišić,
  // Mandžukić, Šuker, Subašić)
  'Dominik Livaković': 'Croácia', 'Robert Jarni': 'Croácia', 'Vedran Ćorluka': 'Croácia',
  'Šime Vrsaljko': 'Croácia', 'Ivan Strinić': 'Croácia', 'Joško Gvardiol': 'Croácia',
  'Dejan Lovren': 'Croácia', 'Domagoj Vida': 'Croácia', 'Igor Štimac': 'Croácia',
  'Zvonimir Boban': 'Croácia', 'Robert Prosinečki': 'Croácia', 'Alen Bokšić': 'Croácia',
  'Ivica Olić': 'Croácia',
  'Eduardo da Silva': 'Croácia', // nasceu no Brasil, naturalizado — jogou Copa e Euro pela Croácia
  // Dinamarca (18 novos — tinha 4: Peter Schmeichel, Michael Laudrup, Eriksen, Bendtner)
  'Kasper Schmeichel': 'Dinamarca', 'Thomas Helveg': 'Dinamarca', 'Joakim Mæhle': 'Dinamarca',
  'Jan Heintze': 'Dinamarca', 'Daniel Wass': 'Dinamarca', 'Simon Kjær': 'Dinamarca',
  'Daniel Agger': 'Dinamarca', 'Andreas Christensen': 'Dinamarca', 'Morten Olsen': 'Dinamarca',
  'Brian Laudrup': 'Dinamarca', 'Pierre-Emile Højbjerg': 'Dinamarca', 'Thomas Delaney': 'Dinamarca',
  'Christian Poulsen': 'Dinamarca', 'Allan Simonsen': 'Dinamarca', 'Preben Elkjær': 'Dinamarca',
  'Jon Dahl Tomasson': 'Dinamarca', 'Rasmus Højlund': 'Dinamarca', 'Ebbe Sand': 'Dinamarca',
  // Peru (18 novos — tinha 4: Guerrero, Chumpitaz, Cubillas, Yotún)
  'Pedro Gallese': 'Peru',
  'Ramón Quiroga': 'Peru', // argentino naturalizado — defendeu o Peru na Copa de 78
  'Luis Advíncula': 'Peru', 'Miguel Trauco': 'Peru', 'Aldo Corzo': 'Peru',
  'Carlos Zambrano': 'Peru', 'Alberto Rodríguez': 'Peru', 'Luis Abram': 'Peru',
  'Nolberto Solano': 'Peru', 'César Cueto': 'Peru', 'Christian Cueva': 'Peru',
  'Renato Tapia': 'Peru', 'Pedro Aquino': 'Peru', 'Claudio Pizarro': 'Peru',
  'Jefferson Farfán': 'Peru', 'Hugo Sotil': 'Peru', 'André Carrillo': 'Peru',
  'Gianluca Lapadula': 'Peru', // ítalo-peruano — escolheu jogar pelo Peru
  // Equador (15 novos — tinha 7: Arboleda, Félix Torres, Iván Hurtado, Enner
  // Valencia, Moisés Caicedo, Álex Aguinaga, Juan Cazares)
  'Alexander Domínguez': 'Equador', 'Máximo Banguera': 'Equador', 'Ulises de la Cruz': 'Equador',
  'Pervis Estupiñán': 'Equador', 'Neicer Reasco': 'Equador', 'Mario Pineida': 'Equador',
  'Frickson Erazo': 'Equador', 'Edison Méndez': 'Equador', 'Christian Noboa': 'Equador',
  'Renato Ibarra': 'Equador', 'Agustín Delgado': 'Equador', 'Felipe Caicedo': 'Equador',
  'Jefferson Montero': 'Equador', 'Ángel Mena': 'Equador', 'Michael Estrada': 'Equador',

  // ─── 🛡️ LEVA 31 (20/09/2026): a defesa do futebol de agora ────────────────
  // Goleiros
  'David Raya': 'Espanha', 'Diogo Costa': 'Portugal', 'Gregor Kobel': 'Suíça',
  'Lucas Chevalier': 'França', 'Mamardashvili': 'Geórgia', 'Matz Sels': 'Bélgica',
  'Vicario': 'Itália',
  // Zagueiros
  'Bastoni': 'Itália', 'Cristian Romero': 'Argentina', 'Jules Koundé': 'França',
  'Willian Pacho': 'Equador', 'Ilya Zabarnyi': 'Ucrânia', 'Calafiori': 'Itália',
  'Leny Yoro': 'França', 'Lucas Beraldo': 'Brasil', 'Niklas Süle': 'Alemanha',
  'Konaté': 'França', 'Schlotterbeck': 'Alemanha', 'Van de Ven': 'Holanda',
  'Sven Botman': 'Holanda', 'Murillo': 'Brasil',
  // 🇳🇱→🇪🇸 Dean Huijsen nasceu na Holanda e cresceu na Espanha: optou pela
  //        SELEÇÃO ESPANHOLA, e aqui vale onde ele joga (regra do Diego).
  'Dean Huijsen': 'Espanha',
  // Laterais
  'Pau Cubarsí': 'Espanha', 'Jérémy Jacquet': 'França', 'Franco Mastantuono': 'Argentina', 'Max Dowman': 'Inglaterra',
  'Lennart Karl': 'Alemanha', 'Nico Paz': 'Argentina', 'Rayan Cherki': 'França', 'Johan Manzambi': 'Suíça', 'Ayyoub Bouaddi': 'Marrocos',
  'Kobbie Mainoo': 'Inglaterra', 'Désiré Doué': 'França', 'Estêvão': 'Brasil', 'Andreas Schjelderup': 'Noruega', 'Julio Enciso': 'Paraguai',
  // 🌟 21/10: geração 2026 (Arda Güler e Gilberto Mora já estavam etiquetados mais acima)
  'Joelinton': 'Brasil', 'Bruno Guimarães': 'Brasil', 'Fernando Peyroteo': 'Portugal', 'Bobby Tambling': 'Inglaterra', // 📚 Lote 44 (21/10)
  'Nuno Mendes': 'Portugal', 'Vitinha': 'Portugal', 'João Neves': 'Portugal', 'Grimaldo': 'Espanha', 'Dimarco': 'Itália',
  'Dumfries': 'Holanda', 'Frimpong': 'Holanda', 'Pedro Porro': 'Espanha',
  'Aït-Nouri': 'Argélia', 'Vanderson': 'Brasil', 'Álvaro Carreras': 'Espanha',
  'Milos Kerkez': 'Hungria', // (Yan Couto já estava etiquetado mais acima)
  // ─── L32 · os 14 famosos que faltavam no baralho MUNDO (escolha do Diego, 21/09) ──
  // ⚠️ Carta do MUNDO sem etiqueta aqui fica FORA de toda Copa (o `paisDe` devolve
  // '??' e o '??' nunca vira seleção). Então nacionalidade é passo obrigatório de
  // carta nova — é o que o `npm run paises` cobra.
  'Bono': 'Marrocos', 'Serge Aurier': 'Costa do Marfim',
  'Iván Córdoba': 'Colômbia',
  'Ariel Ortega': 'Argentina', 'Gallardo': 'Argentina',
  'Martín Palermo': 'Argentina', 'Claudio Caniggia': 'Argentina',
  // (o 'Carlos Bianchi' esteve aqui em 22/09 e saiu junto com a carta dele —
  //  o Diego mandou tirar: *"Carlos Bianchi também, não quero mais eles não"*.)
  'Michael Essien': 'Gana', 'Thomas Partey': 'Gana', 'Asamoah Gyan': 'Gana',
  'Lakhdar Belloumi': 'Argélia', 'Frédéric Kanouté': 'Mali',
  'Emmanuel Adebayor': 'Togo',
  // ─── L33 · lote de 22/09 ─────────────────────────────────────────────────────
  'Ronald Koeman Jr': 'Holanda', // 🇳🇱 igual ao pai (que já estava etiquetado)
  'João Pica': 'Portugal', 'Yaya Banana': 'Camarões',
  // ─── L34 · campeões do mundo escolhidos pelo Diego (22/09) ───────────────────
  'Sami Khedira': 'Alemanha', 'Per Mertesacker': 'Alemanha', 'Lukas Podolski': 'Alemanha',
  'Blaise Matuidi': 'França', 'Corentin Tolisso': 'França', 'Nabil Fekir': 'França',
  'Exequiel Palacios': 'Argentina',
  // 🧱 LOTE 35 (26/09): o mesmo jogador agora tem carta fora do baralho BR
  'Miranda': 'Brasil', 'Ricardo Gomes': 'Brasil', 'Mozer': 'Brasil', 'Jorginho': 'Brasil', 'Filipe Luís': 'Brasil', 'Luís Fabiano': 'Brasil',
}

export type Baralho = 'BR' | 'EU' | 'WORLD'

// ─── 🚩 NACIONALIDADE POR CARTA (regra do Diego, 21/08) ─────────────────────
// Palavras dele, depois de ver o **Pedro na seleção da ESPANHA**: *"cada carta
// tem que ter sua nacionalidade pra não ter erro depois na Copa"*.
//
// O QUE ESTAVA ERRADO. A nacionalidade era do NOME, com um remendo por baralho
// ("Pedro no baralho EU = Espanha"). Só que o Pedro que existe no baralho
// europeu **não é o espanhol** — é o **Pedro do Flamengo**, na passagem ruim
// pela Fiorentina em 2020 (carta folclórica). O espanhol nem está no jogo. Aí
// ele caía na convocação da Espanha.
//
// COMO É AGORA. Esta tabela manda em TUDO e é por CARTA (`nome|clube|ano`).
// Nome repetido no baralho só é seguro se cada carta estiver aqui.
// ⚠️ Ao adicionar uma carta com nome que JÁ EXISTE no jogo, ponha as duas aqui.
//    O `npm run paises` acusa quem ficar de fora.
export const PAIS_POR_CARTA: Record<string, string> = {
  'Palhinha|Cruzeiro|1976': 'Brasil', 'Martinelli|Arsenal|2023': 'Brasil', // 🆕 Lote 51: xarás (o Palhinha do Cruzeiro de 76 e o Gabriel Martinelli) ≠ Palhinha do Fulham e Martinelli do Fluminense
  // 🆕 Lote 51: a carta antiga da MESMA pessoa também por carta (senão o aviso de nome repetido acusa)
  'Alex Sandro|Juventus|2018': 'Brasil', 'James Rodríguez|São Paulo|2023': 'Colômbia', 'James Rodríguez|Real Madrid|2015': 'Colômbia', 'Thiago Almada|Botafogo|2024': 'Argentina', 'Payet|Marseille|2017': 'França', 'Saúl Ñíguez|Atlético de Madrid|2016': 'Espanha', 'Gabriel Jesus|Palmeiras|2016': 'Brasil', 'Samuel Lino|Atlético de Madrid|2024': 'Brasil', 'Diego Costa|Atlético de Madrid|2014': 'Espanha', 'Eduardo Vargas|U. de Chile|2011': 'Chile', 'Douglas Costa|Bayern|2016': 'Brasil', 'Jordan Henderson|Liverpool|2019': 'Inglaterra', 'Otávio|Al-Nassr|2024': 'Portugal', 'Thomas Müller|Bayern|2014': 'Alemanha', 'Reus|Dortmund|2013': 'Alemanha', 'Son Heung-min|Tottenham|2020': 'Coreia do Sul', 'Julián Álvarez|Atlético de Madrid|2025': 'Argentina',
  // 🆕 Lote 51 (11/12): país de cada carta nova (por carta, pra nenhum xará herdar o país errado)
  'Hugo Souza|Corinthians|2024': 'Brasil', 'Mayke|Palmeiras|2022': 'Brasil', 'Lucas Piton|Vasco|2024': 'Brasil', 'Alex Sandro|Flamengo|2025': 'Brasil', 'Khellven|Athletico-PR|2022': 'Brasil', 'Diogo Barbosa|Fluminense|2023': 'Brasil',
  'Marçal|Botafogo|2023': 'Brasil', 'Igor Vinícius|São Paulo|2021': 'Brasil', 'Nathan Silva|Atlético-MG|2021': 'Brasil', 'Robert Renan|Internacional|2023': 'Brasil', 'Ignácio|Fluminense|2025': 'Brasil', 'De la Cruz|Flamengo|2024': 'Uruguai',
  'Nacho Fernández|Atlético-MG|2021': 'Argentina', 'Zé Rafael|Palmeiras|2022': 'Brasil', 'Aníbal Moreno|Palmeiras|2024': 'Argentina', 'Erick Pulgar|Flamengo|2023': 'Chile', 'Gregore|Botafogo|2024': 'Brasil', 'Zaracho|Atlético-MG|2021': 'Argentina',
  'Payet|Vasco|2023': 'França', 'Martinelli|Fluminense|2023': 'Brasil', 'Saúl Ñíguez|Flamengo|2025': 'Espanha', 'Matheus Henrique|Cruzeiro|2024': 'Brasil', 'Caio Alexandre|Bahia|2024': 'Brasil', 'Terans|Athletico-PR|2022': 'Uruguai',
  'Erick|Athletico-PR|2022': 'Brasil', 'Lucas Evangelista|Red Bull Bragantino|2023': 'Brasil', 'Battaglia|Atlético-MG|2024': 'Argentina', 'Lucas Romero|Cruzeiro|2024': 'Argentina', 'Christian|Cruzeiro|2025': 'Brasil', 'Pablo Maia|São Paulo|2023': 'Brasil',
  'Rodrigo Nestor|São Paulo|2023': 'Brasil', 'Patrick de Paula|Palmeiras|2020': 'Brasil', 'Gabriel Menino|Palmeiras|2020': 'Brasil', 'Alexsander|Fluminense|2023': 'Brasil', 'Igor Gomes|São Paulo|2021': 'Brasil', 'Matías Rojas|Corinthians|2023': 'Paraguai',
  'Medel|Vasco|2023': 'Chile', 'Thaciano|Bahia|2023': 'Brasil', 'Alex Santana|Athletico-PR|2022': 'Brasil', 'Savarino|Botafogo|2024': 'Venezuela', 'Júnior Santos|Botafogo|2024': 'Brasil', 'Samuel Lino|Flamengo|2025': 'Brasil',
  'Canobbio|Athletico-PR|2023': 'Uruguai', 'Diego Costa|Atlético-MG|2021': 'Espanha', 'Lucero|Fortaleza|2024': 'Argentina', 'Moisés|Fortaleza|2023': 'Brasil', 'Mendoza|Ceará|2022': 'Colômbia', 'Serna|Fluminense|2025': 'Colômbia',
  'Rafael Navarro|Atlético-MG|2025': 'Brasil', 'Marcos Leonardo|Santos|2023': 'Brasil', 'Gabriel Veron|Palmeiras|2020': 'Brasil', 'Kauã Elias|Fluminense|2024': 'Brasil', 'Breno Lopes|Palmeiras|2020': 'Brasil', 'Eduardo Vargas|Atlético-MG|2021': 'Chile',
  'Pedro Raul|Goiás|2021': 'Brasil', 'Douglas Costa|Grêmio|2021': 'Brasil', 'Eduardo Sasha|Red Bull Bragantino|2023': 'Brasil', 'Thiago Borbas|Red Bull Bragantino|2024': 'Uruguai', 'Saulo Mineiro|Ceará|2023': 'Brasil', 'Luan Cândido|Red Bull Bragantino|2023': 'Brasil',
  'Tadeu|Goiás|2023': 'Brasil', 'Trubin|Benfica|2024': 'Ucrânia', 'Robert Sánchez|Chelsea|2024': 'Espanha', 'Ben White|Arsenal|2024': 'Inglaterra', 'Dalot|Man United|2023': 'Portugal', 'Di Lorenzo|Napoli|2023': 'Itália',
  'Udogie|Tottenham|2024': 'Itália', 'Balde|Barcelona|2023': 'Espanha', 'Rico Lewis|Man City|2023': 'Inglaterra', 'Miguel Gutiérrez|Girona|2024': 'Espanha', 'Wan-Bissaka|Man United|2020': 'Inglaterra', 'Tomori|Milan|2022': 'Inglaterra',
  'Rrahmani|Napoli|2023': 'Kosovo', 'Tah|Leverkusen|2024': 'Alemanha', 'Colwill|Chelsea|2025': 'Inglaterra', 'Gonçalo Inácio|Sporting|2024': 'Portugal', 'António Silva|Benfica|2023': 'Portugal', 'Wesley Fofana|Chelsea|2023': 'França',
  'Lobotka|Napoli|2023': 'Eslováquia', 'Koopmeiners|Atalanta|2024': 'Holanda', 'Mason Mount|Chelsea|2021': 'Inglaterra', 'Gravenberch|Liverpool|2025': 'Holanda', 'Palhinha|Fulham|2023': 'Portugal', 'Eze|Crystal Palace|2024': 'Inglaterra',
  'Zubimendi|Real Sociedad|2024': 'Espanha', 'Merino|Real Sociedad|2023': 'Espanha', 'Otávio|Porto|2022': 'Portugal', 'Locatelli|Juventus|2022': 'Itália', 'Rabiot|Juventus|2023': 'França', 'Luis Alberto|Lazio|2021': 'Espanha',
  'Fermín López|Barcelona|2024': 'Espanha', 'Nkunku|RB Leipzig|2022': 'França', 'Gabriel Jesus|Arsenal|2023': 'Brasil', 'Ferran Torres|Barcelona|2023': 'Espanha', 'Iñaki Williams|Athletic Bilbao|2021': 'Gana', 'Oyarzabal|Real Sociedad|2021': 'Espanha',
  'Gnabry|Bayern|2020': 'Alemanha', 'Guirassy|Stuttgart|2024': 'Guiné', 'Kolo Muani|Eintracht Frankfurt|2023': 'França', 'Retegui|Atalanta|2025': 'Itália', 'Jonathan David|Lille|2023': 'Canadá', 'Gonçalo Ramos|Benfica|2022': 'Portugal',
  'Santiago Giménez|Feyenoord|2024': 'México', 'Kyogo Furuhashi|Celtic|2023': 'Japão', 'Garnacho|Man United|2024': 'Argentina', 'Mudryk|Chelsea|2023': 'Ucrânia', 'Callum Wilson|Newcastle|2023': 'Inglaterra', 'Rochet|Nacional-URU|2023': 'Uruguai',
  'Al-Owais|Al-Hilal|2022': 'Arábia Saudita', 'Frank Fabra|Boca Juniors|2022': 'Colômbia', 'Casco|River Plate|2021': 'Argentina', 'Saud Abdulhamid|Al-Hilal|2022': 'Arábia Saudita', 'Al-Bulaihi|Al-Hilal|2022': 'Arábia Saudita', 'James Rodríguez|León|2025': 'Colômbia',
  'Al-Dawsari|Al-Hilal|2022': 'Arábia Saudita', 'Riqui Puig|LA Galaxy|2023': 'Espanha', 'Diego Valdés|América do México|2023': 'Chile', 'Luciano Acosta|FC Cincinnati|2023': 'Argentina', 'Igor Coronado|Al-Ittihad|2023': 'Brasil', 'Mastantuono|River Plate|2025': 'Argentina',
  'Echeverri|River Plate|2024': 'Argentina', 'Enzo Fernández|River Plate|2022': 'Argentina', 'Valentín Barco|Boca Juniors|2023': 'Argentina', 'Zenón|Boca Juniors|2024': 'Argentina', 'Cristian Medina|Boca Juniors|2023': 'Argentina', 'Thiago Almada|Atlanta United|2022': 'Argentina',
  'Reus|LA Galaxy|2025': 'Alemanha', 'Forsberg|New York Red Bulls|2024': 'Suécia', 'Jordan Henderson|Al-Ettifaq|2023': 'Inglaterra', 'Shaqiri|Chicago Fire|2022': 'Suíça', 'Guardado|León|2024': 'México', 'Edwin Cardona|Racing|2023': 'Colômbia',
  'Son Heung-min|LAFC|2025': 'Coreia do Sul', 'Julián Álvarez|River Plate|2022': 'Argentina', 'Thomas Müller|Vancouver Whitecaps|2025': 'Alemanha', 'Bouanga|LAFC|2023': 'Gabão', 'Merentiel|Boca Juniors|2024': 'Uruguai', 'Hamdallah|Al-Ittihad|2023': 'Marrocos',
  'Ighalo|Al-Hilal|2022': 'Nigéria', 'Berterame|Monterrey|2024': 'México', 'Driussi|Austin FC|2023': 'Argentina', 'Facundo Torres|Orlando City|2024': 'Uruguai', 'Marega|Al-Hilal|2022': 'Mali', 'Benteke|DC United|2024': 'Bélgica',
  'Bernardeschi|Toronto|2023': 'Itália', 'Carrasco|Al-Shabab|2024': 'Bélgica',
  'Neto|Corinthians|1990': 'Brasil', 'Neto|Valencia|2019': 'Brasil', // 📅 Lote 49: o goleiro Neto (outra pessoa que o Neto do Corinthians)
  // 🌐 Lote 50 (08/12): cartas que vieram das copas/carreira pro leilão online
  'Pedro Rocha|Remo|2025': 'Brasil', // xará do Pedro Rocha uruguaio do Peñarol
  'Andoni Goikoetxea|Athletic Bilbao|1984': 'Espanha', 'Papu Gómez|Atalanta|2020': 'Argentina', 'Josip Iličić|Atalanta|2020': 'Eslovênia', 'Naby Keïta|Salzburg|2016': 'Guiné', 'Juan Arango|Borussia Mönchengladbach|2012': 'Venezuela', 'Ademola Lookman|Atalanta|2024': 'Nigéria', 'Gerard Moreno|Villarreal|2021': 'Espanha', 'Giuseppe Rossi|Villarreal|2011': 'Itália', 'Luka Jović|Eintracht Frankfurt|2019': 'Sérvia',
  'Freddie Ljungberg|Seattle Sounders|2009': 'Suécia', 'Víctor Espárrago|Nacional-URU|1971': 'Uruguai', 'Luis Díaz|Junior Barranquilla|2018': 'Colômbia', 'Washington|Urawa Reds|2006': 'Brasil', 'Obafemi Martins|Seattle Sounders|2014': 'Nigéria', 'Waldemar Victorino|Nacional-URU|1980': 'Uruguai', 'Usuriaga|Atlético Nacional|1989': 'Colômbia',
  // 📅 Lote 48 (02/11)
  'Ricardo|Sporting|2004': 'Portugal', 'Benítez|Internacional|1979': 'Paraguai', 'Jesé Rodríguez|Real Madrid|2014': 'Espanha', 'Diego Milito|Inter|2010': 'Argentina', 'Pablo Zabaleta|Man City|2012': 'Argentina', 'Rafinha|Bayern|2014': 'Brasil', 'Rafinha|Flamengo|2019': 'Brasil',
  // 📚 Lote 45 (30/10): a outra carta destes já tem país por carta, então a nova também precisa
  'Darío Pereyra|São Paulo|1986': 'Uruguai', 'Anderson Polga|Grêmio|2002': 'Brasil', 'Diego Forlán|Internacional|2012': 'Uruguai', 'Roberto Ayala|River Plate|1995': 'Argentina', "Sergej Milinković-Savić|Al-Hilal|2024": "Sérvia", "Jorge Valdano|Real Madrid|1986": "Argentina",

  // 📚 Lote 44 (21/10): o Jorginho do Chelsea é o volante da seleção ITALIANA (outra pessoa, não o lateral do tetra)
  'Jorginho|Chelsea|2021': 'Itália',
  'Jorginho|Flamengo|1989': 'Brasil', 'Jorginho|Leverkusen|1990': 'Brasil', 'Jorginho|Kashima Antlers|1996': 'Brasil', // o lateral do tetra
  // 🌎 Lote 40 (01/10): as cartas ANTIGAS dos mesmos jogadores, carta a carta, pra ninguém herdar país pelo nome
  'Alex Teixeira|Vasco|2009': 'Brasil',
  'Alex Telles|Grêmio|2013': 'Brasil',
  'Alexis Mac Allister|Liverpool|2024': 'Argentina',
  'Alfredo Di Stéfano|Real Madrid|1957': 'Argentina',
  'Arturo Vidal|Juventus|2015': 'Chile',
  'Claudio Bravo|Barcelona|2015': 'Chile',
  'Diego Forlán|Atlético de Madrid|2010': 'Uruguai',
  'Diego Godín|Atlético de Madrid|2016': 'Uruguai',
  'Diego Simeone|Inter|1998': 'Argentina',
  'Esteban Cambiasso|Inter|2010': 'Argentina',
  'Eugenio Mena|Santos|2014': 'Chile',
  'Fernando Redondo|Real Madrid|1999': 'Argentina',
  'Gabriel Batistuta|Fiorentina|1998': 'Argentina',
  'Gabriel Mercado|Internacional|2021': 'Argentina',
  'Gonzalo Montiel|Sevilla|2023': 'Argentina',
  'Gustavo Gómez|Palmeiras|2021': 'Paraguai',
  'Iván Zamorano|Real Madrid|1995': 'Chile',
  'Juan Sebastián Verón|Lazio|2000': 'Argentina',
  'Lautaro Martínez|Inter|2024': 'Argentina',
  'Marcelo Díaz|Basel|2014': 'Chile',
  'Mario Kempes|Valencia|1978': 'Argentina',
  'Martín Silva|Vasco|2015': 'Uruguai',
  'Matías Fernández|Villarreal|2007': 'Chile',
  'Nicolás Lodeiro|Botafogo|2013': 'Uruguai',
  'Paolo Montero|Juventus|1998': 'Uruguai',
  'Radamel Falcao|Atlético de Madrid|2012': 'Colômbia',
  'Renato Augusto|Corinthians|2015': 'Brasil',
  'Roque Santa Cruz|Blackburn|2008': 'Paraguai',
  'Sergio Agüero|Man City|2015': 'Argentina',
  'Taison|Internacional|2009': 'Brasil',
  'Víctor Aristizábal|Santos|1999': 'Colômbia',
  'Álvaro Recoba|Inter|1999': 'Uruguai',
  'Ángel Di María|Real Madrid|2014': 'Argentina',
  // 🌍 Lote 41 (02/10): as 8 seleções novas da Copa de 32
  'Andy Goram|Rangers|1993': 'Escócia',
  'Vladimir Stojković|Partizan|2017': 'Sérvia',
  'Volkan Demirel|Fenerbahçe|2008': 'Turquia',
  'Thomas Ravelli|IFK Göteborg|1994': 'Suécia',
  'Richard Kingson|Wigan|2010': 'Gana',
  'Boubacar Barry|Lokeren|2015': 'Costa do Marfim',
  'Kieran Tierney|Celtic|2018': 'Escócia',
  'Aleksandar Kolarov|Roma|2018': 'Sérvia',
  'Denis Irwin|Man United|1999': 'Irlanda',
  'Roland Nilsson|Sheffield Wednesday|1991': 'Suécia',
  'Mikael Lustig|Celtic|2016': 'Suécia',
  'Faouzi Ghoulam|Napoli|2017': 'Argélia',
  'John Paintsil|Fulham|2010': 'Gana',
  'Hans Sarpei|Leverkusen|2010': 'Gana',
  'Emmanuel Eboué|Arsenal|2008': 'Costa do Marfim',
  'Alan Hansen|Liverpool|1984': 'Escócia',
  'Alpay Özalan|Aston Villa|2001': 'Turquia',
  'Merih Demiral|Juventus|2020': 'Turquia',
  'Richard Dunne|Man City|2008': 'Irlanda',
  'Victor Lindelöf|Man United|2019': 'Suécia',
  'Patrik Andersson|Bayern|2001': 'Suécia',
  'Madjid Bougherra|Rangers|2009': 'Argélia',
  'Aïssa Mandi|Real Betis|2019': 'Argélia',
  'John Mensah|Lyon|2008': 'Gana',
  'Kolo Touré|Arsenal|2004': 'Costa do Marfim',
  'Eric Bailly|Man United|2017': 'Costa do Marfim',
  'Graeme Souness|Liverpool|1984': 'Escócia',
  'Scott McTominay|Napoli|2025': 'Escócia',
  'Dragan Stojković|Estrela Vermelha|1990': 'Sérvia',
  'Liam Brady|Juventus|1981': 'Irlanda',
  'Damien Duff|Chelsea|2005': 'Irlanda',
  'Dejan Kulusevski|Tottenham|2023': 'Suécia',
  'Emil Forsberg|RB Leipzig|2017': 'Suécia',
  'Sofiane Feghouli|Valencia|2013': 'Argélia',
  'Ismaël Bennacer|Milan|2022': 'Argélia',
  'Yacine Brahimi|Porto|2015': 'Argélia',
  'Franck Kessié|Milan|2021': 'Costa do Marfim',
  'Didier Zokora|Tottenham|2008': 'Costa do Marfim',
  'Nihat Kahveci|Real Sociedad|2003': 'Turquia',
  'Kenan Yıldız|Juventus|2025': 'Turquia',
  'Niall Quinn|Sunderland|1999': 'Irlanda',
  'Tony Yeboah|Leeds|1995': 'Gana',
  'André Ayew|Marseille|2011': 'Gana',
  'Mohammed Kudus|West Ham|2024': 'Gana',
  // 🌎 Lote 40 (01/10): os clubes da carreira internacional — todas as cartas com país próprio
  'Hernán Díaz|River Plate|1996': 'Argentina',
  'Gonzalo Montiel|River Plate|2018': 'Argentina',
  'Oscar Ustari|Independiente|2005': 'Argentina',
  'Néstor Clausen|Independiente|1984': 'Argentina',
  'Carlos Enrique|Independiente|1984': 'Argentina',
  'Gabriel Milito|Independiente|2003': 'Argentina',
  'Hugo Villaverde|Independiente|1984': 'Argentina',
  'Esteban Cambiasso|Independiente|1998': 'Argentina',
  'Federico Insúa|Independiente|2003': 'Argentina',
  'Sergio Agüero|Independiente|2006': 'Argentina',
  'Jorge Burruchaga|Independiente|1984': 'Argentina',
  'Daniel Bertoni|Independiente|1973': 'Argentina',
  'Ladislao Mazurkiewicz|Peñarol|1966': 'Uruguai',
  'Darío Rodríguez|Peñarol|2005': 'Uruguai',
  'Gustavo Varela|Peñarol|2000': 'Uruguai',
  'Paolo Montero|Peñarol|2005': 'Uruguai',
  'Walter Olivera|Peñarol|1980': 'Uruguai',
  'Pedro Rocha|Peñarol|1965': 'Uruguai',
  'Pablo Bengoechea|Peñarol|1997': 'Uruguai',
  'Fernando Morena|Peñarol|1975': 'Uruguai',
  'Alberto Spencer|Peñarol|1961': 'Equador',
  'Diego Forlán|Peñarol|2015': 'Uruguai',
  'Jorge Seré|Nacional-URU|1988': 'Uruguai',
  'Darío Pereyra|Nacional-URU|1971': 'Uruguai',
  'Jorge Fucile|Nacional-URU|2007': 'Uruguai',
  'Hugo de León|Nacional-URU|1980': 'Uruguai',
  'Diego Godín|Nacional-URU|2006': 'Uruguai',
  'Álvaro Recoba|Nacional-URU|2010': 'Uruguai',
  'Nicolás Lodeiro|Nacional-URU|2009': 'Uruguai',
  'Luis Cubilla|Nacional-URU|1962': 'Uruguai',
  'Sebastián Abreu|Nacional-URU|2010': 'Uruguai',
  'Rubén Sosa|Nacional-URU|1999': 'Uruguai',
  'Luis Artime|Nacional-URU|1971': 'Argentina',
  'Mariano Andújar|Estudiantes|2009': 'Argentina',
  'Clemente Rodríguez|Estudiantes|2009': 'Argentina',
  'Marcos Angeleri|Estudiantes|2007': 'Argentina',
  'Leandro Desábato|Estudiantes|2009': 'Argentina',
  'Agustín Alayes|Estudiantes|2009': 'Argentina',
  'Juan Sebastián Verón|Estudiantes|2009': 'Argentina',
  'Carlos Bilardo|Estudiantes|1968': 'Argentina',
  'Enzo Pérez|Estudiantes|2009': 'Argentina',
  'Mariano Pavone|Estudiantes|2006': 'Argentina',
  'Gastón Fernández|Estudiantes|2009': 'Argentina',
  'Juan Ramón Verón|Estudiantes|1968': 'Argentina',
  'Agustín Cejas|Racing|1967': 'Argentina',
  'Iván Pillud|Racing|2015': 'Argentina',
  'Gabriel Mercado|Racing|2012': 'Argentina',
  'Roberto Perfumo|Racing|1967': 'Argentina',
  'Alfio Basile|Racing|1967': 'Argentina',
  'Rubén Paz|Racing|1988': 'Uruguai',
  'Diego Simeone|Racing|2005': 'Argentina',
  'Maxi Moralez|Racing|2008': 'Argentina',
  'Diego Milito|Racing|2008': 'Argentina',
  'Lautaro Martínez|Racing|2017': 'Argentina',
  'Claudio López|Racing|1994': 'Argentina',
  'Raúl Cardozo|Vélez Sarsfield|1994': 'Argentina',
  'Fabián Cubero|Vélez Sarsfield|2010': 'Argentina',
  'Mauricio Pellegrino|Vélez Sarsfield|1994': 'Argentina',
  'Christian Bassedas|Vélez Sarsfield|1994': 'Argentina',
  'Marcelo Gómez|Vélez Sarsfield|1994': 'Argentina',
  'Nicolás Domínguez|Vélez Sarsfield|2018': 'Argentina',
  'Carlos Bianchi|Vélez Sarsfield|1970': 'Argentina',
  'Omar Asad|Vélez Sarsfield|1994': 'Argentina',
  'Mauro Zárate|Vélez Sarsfield|2007': 'Argentina',
  'Ever Almeida|Olimpia|1979': 'Paraguai',
  'Francisco Arce|Olimpia|1992': 'Paraguai',
  'Ramón Hicks|Olimpia|1990': 'Paraguai',
  'Julio César Cáceres|Olimpia|2000': 'Paraguai',
  'Luis Monzón|Olimpia|1990': 'Paraguai',
  'Adriano Samaniego|Olimpia|1990': 'Paraguai',
  'Jorge Guasch|Olimpia|1990': 'Paraguai',
  'Richard Ortiz|Olimpia|2015': 'Paraguai',
  'Roque Santa Cruz|Olimpia|2016': 'Paraguai',
  'Raúl Vicente Amarilla|Olimpia|1990': 'Paraguai',
  'Gabriel González|Olimpia|1990': 'Paraguai',
  'Luis Fernando Herrera|Atlético Nacional|1989': 'Colômbia',
  'León Villa|Atlético Nacional|1989': 'Colômbia',
  'Luis Carlos Perea|Atlético Nacional|1989': 'Colômbia',
  'Alexis García|Atlético Nacional|1989': 'Colômbia',
  'Macnelly Torres|Atlético Nacional|2016': 'Colômbia',
  'Faustino Asprilla|Atlético Nacional|1991': 'Colômbia',
  'Víctor Aristizábal|Atlético Nacional|1993': 'Colômbia',
  'Juan Pablo Ángel|Atlético Nacional|1996': 'Colômbia',
  'Claudio Bravo|Colo-Colo|2005': 'Chile',
  'Lizardo Garrido|Colo-Colo|1991': 'Chile',
  'Javier Margas|Colo-Colo|1991': 'Chile',
  'Miguel Ramírez|Colo-Colo|1991': 'Chile',
  'Jaime Pizarro|Colo-Colo|1991': 'Chile',
  'Matías Fernández|Colo-Colo|2006': 'Chile',
  'Arturo Vidal|Colo-Colo|2006': 'Chile',
  'Iván Zamorano|Colo-Colo|2001': 'Chile',
  'Marcelo Barticciotto|Colo-Colo|1991': 'Chile',
  'Paúl Ambrosi|LDU Quito|2008': 'Equador',
  'Norberto Araujo|LDU Quito|2008': 'Equador',
  'Diego Calderón|LDU Quito|2008': 'Equador',
  'Patricio Urrutia|LDU Quito|2008': 'Equador',
  'Damián Manso|LDU Quito|2008': 'Argentina',
  'Claudio Bieler|LDU Quito|2008': 'Argentina',
  'Joffre Guerrón|LDU Quito|2008': 'Equador',
  'Hernán Barcos|LDU Quito|2011': 'Argentina',
  'Sebastián Torrico|San Lorenzo|2014': 'Argentina',
  'Pablo Zabaleta|San Lorenzo|2004': 'Argentina',
  'Julio Buffarini|San Lorenzo|2014': 'Argentina',
  'Santiago Gentiletti|San Lorenzo|2014': 'Argentina',
  'Leandro Romagnoli|San Lorenzo|2001': 'Argentina',
  'Néstor Ortigoza|San Lorenzo|2014': 'Paraguai',
  'Ignacio Piatti|San Lorenzo|2014': 'Argentina',
  'Ezequiel Lavezzi|San Lorenzo|2005': 'Argentina',
  'Bernardo Romeo|San Lorenzo|2001': 'Argentina',
  'Norberto Scoponi|Newell\'s Old Boys|1988': 'Argentina',
  'Juan Manuel Llop|Newell\'s Old Boys|1988': 'Argentina',
  'Cristian Ansaldi|Newell\'s Old Boys|2005': 'Argentina',
  'Roberto Sensini|Newell\'s Old Boys|1988': 'Argentina',
  'Mauricio Pochettino|Newell\'s Old Boys|1991': 'Argentina',
  'Gerardo Martino|Newell\'s Old Boys|1988': 'Argentina',
  'Maxi Rodríguez|Newell\'s Old Boys|2014': 'Argentina',
  'Éver Banega|Newell\'s Old Boys|2014': 'Argentina',
  'Gabriel Batistuta|Newell\'s Old Boys|1988': 'Argentina',
  'Abel Balbo|Newell\'s Old Boys|1988': 'Argentina',
  'Jorge Valdano|Newell\'s Old Boys|1973': 'Argentina',
  'Jorge Broun|Rosario Central|2023': 'Argentina',
  'Paulo Ferrari|Rosario Central|2000': 'Argentina',
  'Claudio Úbeda|Rosario Central|1998': 'Argentina',
  'Javier Pinola|Rosario Central|2017': 'Argentina',
  'Horacio Carbonari|Rosario Central|1993': 'Argentina',
  'Omar Palma|Rosario Central|1987': 'Argentina',
  'Kily González|Rosario Central|2010': 'Argentina',
  'Ángel Di María|Rosario Central|2005': 'Argentina',
  'Mario Kempes|Rosario Central|1973': 'Argentina',
  'Marco Ruben|Rosario Central|2016': 'Argentina',
  'Aldo Pedro Poy|Rosario Central|1971': 'Argentina',
  'Enrique Vidallé|Argentinos Juniors|1985': 'Argentina',
  'Juan Pablo Sorín|Argentinos Juniors|1994': 'Argentina',
  'Kevin Mac Allister|Argentinos Juniors|2019': 'Argentina',
  'Fernando Cáceres|Argentinos Juniors|1991': 'Argentina',
  'Juan José Serrizuela|Argentinos Juniors|1990': 'Argentina',
  'Fernando Redondo|Argentinos Juniors|1988': 'Argentina',
  'Claudio Borghi|Argentinos Juniors|1985': 'Argentina',
  'Sergio Batista|Argentinos Juniors|1985': 'Argentina',
  'Alexis Mac Allister|Argentinos Juniors|2018': 'Argentina',
  'Nicolás González|Argentinos Juniors|2017': 'Argentina',
  'Pedro Pasculli|Argentinos Juniors|1985': 'Argentina',
  'Carlos Ereros|Argentinos Juniors|1985': 'Argentina',
  'Diego Barreto|Cerro Porteño|2008': 'Paraguai',
  'Alan Benítez|Cerro Porteño|2017': 'Paraguai',
  'Juan Daniel Cáceres|Cerro Porteño|2001': 'Paraguai',
  'Carlos Gamarra|Cerro Porteño|1991': 'Paraguai',
  'Marcos Cáceres|Cerro Porteño|2015': 'Paraguai',
  'Saturnino Arrúa|Cerro Porteño|1970': 'Paraguai',
  'Juan Iturbe|Cerro Porteño|2017': 'Paraguai',
  'Virgilio Ferreira|Cerro Porteño|1996': 'Paraguai',
  'José Cardozo|Cerro Porteño|1993': 'Paraguai',
  'Jorge Achucarro|Cerro Porteño|2003': 'Paraguai',
  'Sergio Díaz|Cerro Porteño|2015': 'Paraguai',
  'Luis Capurro|Barcelona SC|1990': 'Equador',
  'Darío Aimar|Barcelona SC|2018': 'Equador',
  'Christian Cruz|Barcelona SC|2017': 'Equador',
  'Damián Díaz|Barcelona SC|2016': 'Equador',
  'Matías Oyola|Barcelona SC|2015': 'Argentina',
  'Michael Arroyo|Barcelona SC|2013': 'Equador',
  'Carlos Muñoz|Barcelona SC|1990': 'Equador',
  'Ariel Graziani|Barcelona SC|1998': 'Argentina',
  'Fidel Martínez|Barcelona SC|2019': 'Equador',
  'Julio César Falcioni|América de Cali|1986': 'Argentina',
  'Wilmer Cabrera|América de Cali|1990': 'Colômbia',
  'Jersson González|América de Cali|1997': 'Colômbia',
  'Pedro Sarmiento|América de Cali|1985': 'Colômbia',
  'Jorge Bermúdez|América de Cali|1993': 'Colômbia',
  'Juan Manuel Battaglia|América de Cali|1983': 'Paraguai',
  'Alex Escobar|América de Cali|1986': 'Colômbia',
  'Freddy Rincón|América de Cali|1992': 'Colômbia',
  'Ricardo Gareca|América de Cali|1985': 'Argentina',
  'Sergio Vargas|U. de Chile|1994': 'Chile',
  'Eugenio Mena|U. de Chile|2011': 'Chile',
  'Matías Rodríguez|U. de Chile|2012': 'Argentina',
  'José Rojas|U. de Chile|2011': 'Chile',
  'Igor Lichnovsky|U. de Chile|2011': 'Chile',
  'Charles Aránguiz|U. de Chile|2011': 'Chile',
  'Marcelo Díaz|U. de Chile|2011': 'Chile',
  'Leonardo Rodríguez|U. de Chile|1994': 'Argentina',
  'Diego Rivarola|U. de Chile|2004': 'Argentina',
  'Gustavo Canales|U. de Chile|2011': 'Chile',
  'Mauricio Pinilla|U. de Chile|2018': 'Chile',
  'Martín Silva|Libertad|2020': 'Uruguai',
  'Jorge Moreira|Libertad|2013': 'Paraguai',
  'Carlos Bonet|Libertad|2007': 'Paraguai',
  'Gustavo Gómez|Libertad|2012': 'Paraguai',
  'Juan Patiño|Libertad|2019': 'Paraguai',
  'Víctor Cáceres|Libertad|2008': 'Paraguai',
  'Sergio Aquino|Libertad|2010': 'Paraguai',
  'Pablo Guiñazú|Libertad|2015': 'Argentina',
  'Jorge Recalde|Libertad|2018': 'Paraguai',
  'Antonio Bareiro|Libertad|2019': 'Paraguai',
  'Adam Bareiro|Libertad|2018': 'Paraguai',
  'Esteban Dreer|Emelec|2014': 'Equador',
  'Óscar Bagüí|Emelec|2014': 'Equador',
  'John Narváez|Emelec|2017': 'Equador',
  'Gabriel Achilier|Emelec|2014': 'Equador',
  'Marlon Mejía|Emelec|2016': 'Equador',
  'Alfonso Obregón|Emelec|2002': 'Equador',
  'Fernando Gaibor|Emelec|2014': 'Equador',
  'Pedro Quiñónez|Emelec|2014': 'Equador',
  'Iván Kaviedes|Emelec|1998': 'Equador',
  'Carlos Tenorio|Emelec|2002': 'Equador',
  'Miller Bolaños|Emelec|2014': 'Equador',
  'Wuilker Faríñez|Millonarios|2018': 'Venezuela',
  'Felipe Banguero|Millonarios|2017': 'Colômbia',
  'Deiver Machado|Millonarios|2016': 'Colômbia',
  'Andrés Cadavid|Millonarios|2017': 'Colômbia',
  'Pedro Franco|Millonarios|2012': 'Colômbia',
  'Adolfo Pedernera|Millonarios|1949': 'Argentina',
  'Néstor Rossi|Millonarios|1949': 'Argentina',
  'Mario Vanemerak|Millonarios|1988': 'Argentina',
  'Willington Ortiz|Millonarios|1978': 'Colômbia',
  'Alfredo Di Stéfano|Millonarios|1949': 'Argentina',
  'Arnoldo Iguarán|Millonarios|1985': 'Colômbia',
  'Radamel Falcao|Millonarios|2024': 'Colômbia',
  'Óscar Ibáñez|Universitario|2000': 'Peru',
  'Juan Vargas|Universitario|2005': 'Peru',
  'Carlos Galván|Universitario|2000': 'Argentina',
  'José Luis Carranza|Universitario|1990': 'Peru',
  'Germán Leguía|Universitario|1980': 'Peru',
  'Edison Flores|Universitario|2015': 'Peru',
  'Lolo Fernández|Universitario|1939': 'Peru',
  'Raúl Ruidíaz|Universitario|2013': 'Peru',
  'Juan Carlos Oblitas|Universitario|1972': 'Peru',
  'Maarten Stekelenburg|Ajax|2010': 'Holanda',
  'Michel Preud\'homme|Benfica|1995': 'Bélgica',
  'José Bosingwa|Porto|2007': 'Portugal',
  'Alex Telles|Porto|2019': 'Brasil',
  'Alex Meret|Napoli|2023': 'Itália',
  'Stan Valckx|PSV|1988': 'Holanda',
  'Mark van Bommel|PSV|2000': 'Holanda',
  'Phillip Cocu|PSV|2005': 'Holanda',
  'Luc Nilis|PSV|1998': 'Bélgica',
  'Wim Kieft|PSV|1988': 'Holanda',
  'Cody Gakpo|PSV|2022': 'Holanda',
  'Ed de Goey|Feyenoord|1993': 'Holanda',
  'Ulrich van Gobbel|Feyenoord|1993': 'Holanda',
  'Bruno Martins Indi|Feyenoord|2012': 'Holanda',
  'John de Wolf|Feyenoord|1993': 'Holanda',
  'Ron Vlaar|Feyenoord|2008': 'Holanda',
  'Willem van Hanegem|Feyenoord|1970': 'Holanda',
  'Wim Jansen|Feyenoord|1970': 'Holanda',
  'Pierre van Hooijdonk|Feyenoord|1999': 'Holanda',
  'Ove Kindvall|Feyenoord|1970': 'Suécia',
  'Graziano Pellè|Feyenoord|2013': 'Itália',
  'Steve Mandanda|Marseille|2010': 'França',
  'Jocelyn Angloma|Marseille|1993': 'França',
  'René Adler|Leverkusen|2008': 'Alemanha',
  'Jens Nowotny|Leverkusen|2002': 'Alemanha',
  'Jonathan Tah|Leverkusen|2024': 'Alemanha',
  'Renato Augusto|Leverkusen|2010': 'Brasil',
  'Robson Ponte|Leverkusen|2004': 'Brasil',
  'Santiago Cañizares|Valencia|2002': 'Espanha',
  'Grégory Coupet|Lyon|2005': 'França',
  'Anthony Réveillère|Lyon|2008': 'França',
  'Kamil Glik|Monaco|2017': 'Polônia',
  'Franck Dumas|Monaco|1997': 'França',
  'Ludovic Giuly|Monaco|2003': 'França',
  'Jérôme Rothen|Monaco|2003': 'França',
  'Glenn Hoddle|Monaco|1988': 'Inglaterra',
  'Dado Pršo|Monaco|2004': 'Croácia',
  'Wissam Ben Yedder|Monaco|2020': 'França',
  'Delio Onnis|Monaco|1980': 'Argentina',
  'João Pereira|Sporting|2011': 'Portugal',
  'Anderson Polga|Sporting|2003': 'Brasil',
  'William Carvalho|Sporting|2015': 'Portugal',
  'Manuel Fernandes|Sporting|2005': 'Portugal',
  'Simão Sabrosa|Sporting|2004': 'Portugal',
  'Danny McGrain|Celtic|1975': 'Escócia',
  'Billy McNeill|Celtic|1967': 'Escócia',
  'Bobo Baldé|Celtic|2003': 'Guiné',
  'Paul Lambert|Celtic|1998': 'Escócia',
  'Stiliyan Petrov|Celtic|2003': 'Bulgária',
  'Jimmy Johnstone|Celtic|1967': 'Escócia',
  'Chris Sutton|Celtic|2001': 'Inglaterra',
  'Steve Staunton|Aston Villa|1995': 'Irlanda',
  'Paul McGrath|Aston Villa|1993': 'Irlanda',
  'Olof Mellberg|Aston Villa|2004': 'Suécia',
  'Gareth Barry|Aston Villa|2007': 'Inglaterra',
  'John McGinn|Aston Villa|2021': 'Escócia',
  'Jack Grealish|Aston Villa|2020': 'Inglaterra',
  'Ollie Watkins|Aston Villa|2024': 'Inglaterra',
  'Gabriel Agbonlahor|Aston Villa|2010': 'Inglaterra',
  'Nick Pope|Newcastle|2023': 'Inglaterra',
  'Kieran Trippier|Newcastle|2023': 'Inglaterra',
  'Cláudio Taffarel|Galatasaray|2000': 'Brasil',
  'Ergün Penbe|Galatasaray|2000': 'Turquia',
  'Ümit Davala|Galatasaray|2000': 'Turquia',
  'Bülent Korkmaz|Galatasaray|2000': 'Turquia',
  'Gheorghe Popescu|Galatasaray|2000': 'Romênia',
  'Okan Buruk|Galatasaray|2000': 'Turquia',
  'Emre Belözoğlu|Galatasaray|2000': 'Turquia',
  'Burak Yılmaz|Galatasaray|2013': 'Turquia',
  'Bafétimbi Gomis|Galatasaray|2018': 'França',
  'Arthur Numan|Rangers|1999': 'Holanda',
  'Fernando Ricksen|Rangers|2003': 'Holanda',
  'Richard Gough|Rangers|1992': 'Escócia',
  'Terry Butcher|Rangers|1988': 'Inglaterra',
  'Barry Ferguson|Rangers|2003': 'Escócia',
  'Ally McCoist|Rangers|1992': 'Escócia',
  'Mark Hateley|Rangers|1992': 'Inglaterra',
  'Alfredo Morelos|Rangers|2019': 'Colômbia',
  'Jacky Munaron|Anderlecht|1983': 'Bélgica',
  'Olivier Deschacht|Anderlecht|2010': 'Bélgica',
  'Georges Grün|Anderlecht|1988': 'Bélgica',
  'Hugo Broos|Anderlecht|1983': 'Bélgica',
  'Pär Zetterberg|Anderlecht|1998': 'Suécia',
  'Franky Vercauteren|Anderlecht|1983': 'Bélgica',
  'Aruna Dindane|Anderlecht|2004': 'Costa do Marfim',
  'Dieumerci Mbokani|Anderlecht|2012': 'Congo',
  'Andriy Pyatov|Shakhtar Donetsk|2011': 'Ucrânia',
  'Darijo Srna|Shakhtar Donetsk|2011': 'Croácia',
  'Răzvan Raț|Shakhtar Donetsk|2009': 'Romênia',
  'Dmytro Chygrynskiy|Shakhtar Donetsk|2009': 'Ucrânia',
  'Yaroslav Rakitskiy|Shakhtar Donetsk|2011': 'Ucrânia',
  'Jádson|Shakhtar Donetsk|2009': 'Brasil',
  'Taison|Shakhtar Donetsk|2016': 'Brasil',
  'Luiz Adriano|Shakhtar Donetsk|2011': 'Brasil',
  'Alex Teixeira|Shakhtar Donetsk|2015': 'Brasil',
  'Andriy Vorobey|Shakhtar Donetsk|2002': 'Ucrânia',
  // 🌍 Lote 38: Elkeson e Alan se naturalizaram e JOGARAM pela China (regra dos naturalizados,
  // 28/08: vale a seleção que DEFENDEU — a carta do Elkeson no Botafogo já era China)
  "Elkeson|Guangzhou|2014": "China",
  "Alan Carvalho|Guangzhou|2019": "China",
  // 🧱 Lote 37 (29/09): dois Lincoln DIFERENTES — o meia do Schalke (2006) e o atacante do Flamengo (2019)
  "Lincoln|Schalke|2006": "Brasil",
  "Lincoln|Flamengo|2019": "Brasil",
  // ─── 🧱 LOTE 35 (26/09, Leilão de Setores): país de cada carta nova, carta a carta
  "José Altafini|Milan|1963": "Brasil",
  "Luis Díaz|Liverpool|2023": "Colômbia",
  "Predrag Mijatović|Real Madrid|1998": "Montenegro",
  "Dejan Savićević|Milan|1994": "Montenegro",
  "Rinat Dasayev|Spartak Moscou|1988": "Rússia",
  "Rüştü Reçber|Fenerbahçe|2002": "Turquia",
  "Tomáš Rosický|Dortmund|2002": "Rep. Tcheca",
  "Jan Koller|Dortmund|2002": "Rep. Tcheca",
  "Darwin Núñez|Benfica|2022": "Uruguai",
  "Dušan Vlahović|Fiorentina|2021": "Sérvia",
  "Sergej Milinković-Savić|Lazio|2018": "Sérvia",
  "Miralem Pjanić|Juventus|2018": "Bósnia",
  "Rodrigo Bentancur|Juventus|2019": "Uruguai",
  "Mehdi Taremi|Porto|2022": "Irã",
  "Mohamed Aboutrika|Al Ahly|2006": "Egito",
  "Dejan Stanković|Inter|2010": "Sérvia",
  "Sulley Muntari|Inter|2010": "Gana",
  "Samuel Kuffour|Bayern|2001": "Gana",
  "Enrico Chiesa|Parma|1998": "Itália",
  "Edmilson|Lyon|2002": "Brasil",
  "Giuseppe Favalli|Lazio|2000": "Itália",
  "Fabricio Coloccini|Newcastle|2012": "Argentina",
  "Danny Blind|Ajax|1995": "Holanda",
  "Rolando Schiavi|Boca Juniors|2004": "Argentina",
  "Oscar Ruggeri|River Plate|1986": "Argentina",
  "Martín Demichelis|River Plate|2003": "Argentina",
  "Jorge Costa|Porto|2004": "Portugal",
  "Bruno Alves|Porto|2009": "Portugal",
  "Aloísio|Porto|1995": "Brasil",
  "Diego Carlos|Sevilla|2020": "Brasil",
  "Federico Fazio|Sevilla|2012": "Argentina",
  "Basile Boli|Marseille|1993": "França",
  "Roberto Ayala|Valencia|2002": "Argentina",
  "Carlos Marchena|Valencia|2004": "Espanha",
  "Adriano Correia|Sevilla|2008": "Brasil",
  "Ayrton Lucas|Spartak Moscou|2021": "Brasil", // 28/09
  "Nélson Semedo|Benfica|2017": "Portugal",
  "Bacary Sagna|Arsenal|2011": "França",
  "John Arne Riise|Liverpool|2005": "Noruega",
  "Juanfran|Atlético de Madrid|2014": "Espanha",
  "Gabi|Atlético de Madrid|2014": "Espanha",
  "Arda Turan|Atlético de Madrid|2014": "Turquia",
  "Rubén Baraja|Valencia|2004": "Espanha",
  "Fernando Gago|Boca Juniors|2006": "Argentina",
  "Sebastián Battaglia|Boca Juniors|2007": "Argentina",
  "Jesús Navas|Sevilla|2010": "Espanha",
  "Enzo Fernández|Benfica|2022": "Argentina",
  "Maniche|Porto|2004": "Portugal",
  "João Moutinho|Porto|2011": "Portugal",
  "Costinha|Porto|2004": "Portugal",
  "Jari Litmanen|Ajax|1995": "Finlândia",
  "Ronald de Boer|Ajax|1995": "Holanda",
  "Johan Neeskens|Ajax|1972": "Holanda",
  "Johan Neeskens|New York Cosmos|1979": "Holanda", // 📚 Lote 42
  "Donny van de Beek|Ajax|2019": "Holanda",
  "Yohan Cabaye|Newcastle|2012": "França",
  "Julian Draxler|Schalke|2013": "Alemanha",
  "Kai Havertz|Leverkusen|2020": "Alemanha",
  "Alexandre Lacazette|Lyon|2017": "França",
  "Memphis Depay|Lyon|2020": "Holanda",
  "Carlos Bacca|Sevilla|2015": "Colômbia",
  "Mamadou Niang|Marseille|2010": "Senegal",
  "Claudio López|Valencia|2000": "Argentina",
  "Roberto Soldado|Valencia|2012": "Espanha",
  "Guillermo Barros Schelotto|Boca Juniors|2000": "Argentina",
  "Patrik Schick|Leverkusen|2021": "Rep. Tcheca",
  "Shay Given|Aston Villa|2012": "Irlanda",
  "Peter Shilton|Nottingham Forest|1979": "Inglaterra",
  "Tim Flowers|Blackburn|1995": "Inglaterra",
  "Jesús Corona|Cruz Azul|2014": "México",
  "Fraser Forster|Celtic|2014": "Inglaterra",
  "Allan McGregor|Rangers|2010": "Escócia",
  // ─── 🚩 ESTRANGEIROS QUE JOGARAM NO BRASIL (28/08, Diego: "absurdo, Lingard
  // está no baralho brasileiro, porém ele NÃO é brasileiro, é inglês! Todo
  // jogador do baralho tem que ter sua nacionalidade — o baralho é uma coisa,
  // a nacionalidade é outra, não têm relação"). O buraco era o PADRÃO: carta do
  // baralho BR sem etiqueta virava 'Brasil' automaticamente, e o baralho BR diz
  // ONDE o cara jogou, não de onde ele é. Achados varrendo as bios do catálogo
  // atrás de gentílico + revisão nome a nome das 518 cartas sem etiqueta.
  'Lingard|Corinthians|2026': 'Inglaterra',        // ex-Manchester United
  'Cédric Soares|São Paulo|2025': 'Portugal',      // campeão da Euro 2016
  'Gonçalo Paciência|Sport|2025': 'Portugal',
  'Dátolo|Atlético-MG|2014': 'Argentina',
  'Maxi Lopez|Vasco|2017': 'Argentina',
  'Germán Herrera|Corinthians|2008': 'Argentina',  // o "Chaco"
  'Frickson Erazo|Grêmio|2016': 'Equador', // 🔁 29/09: carta foi do Flamengo 2014 pro Grêmio 2016
  // (havia um 2º 'Erazo' Flamengo 2014 aqui — era a MESMA pessoa, carta
  //  duplicada no baralho. O Diego mandou tirar do `data.ts` em 28/08.)
  'Gonzalo Plata|Flamengo|2024': 'Equador',
  'Kazu Miura|Santos|1986': 'Japão',               // o "Rei Kazu", lenda no Japão
  'Jesé Rodríguez|Coritiba|2023': 'Espanha',       // ex-Real Madrid e PSG
  'Loide Augusto|Vasco|2025': 'Angola',
  'Zizão|Corinthians|2013': 'China',                // Chen Zhizhao, o 1º asiático do Corinthians
  // 🛂 NATURALIZADOS — nasceram no Brasil mas VESTIRAM outra seleção de verdade.
  // Decisão do Diego (28/08): quem jogou pela seleção de fora, joga por ela aqui
  // também. A regra do jogo é a seleção que o cara DEFENDEU, não onde nasceu.
  'Rafael Tolói|São Paulo|2014': 'Itália',          // campeão da Euro 2020 pela Itália
  'Elkeson|Botafogo|2012': 'China',                 // 1º sem ascendência a jogar pela China
  // ⚠️ FALSOS POSITIVOS conferidos e mantidos como BRASIL (a bio cita um país,
  // mas o jogador é brasileiro) — escritos aqui pra ninguém "corrigir" errado:
  'Carlos Miguel|Corinthians|2024': 'Brasil',      // brasileiro que FOI pro futebol inglês
  'Cláudio Caçapa|Lyon|2004': 'Brasil',            // brasileiro ídolo do Lyon
  'Allan Delon|Vitória|2002': 'Brasil',            // o nome homenageia o ATOR francês
  'Kempes (Chape)|Chapecoense|2016': 'Brasil',     // apelido vindo do Matador argentino
  // ⚠️ 'Alex' são DUAS PESSOAS: o meia do Cruzeiro/Fenerbahçe e o zagueiro do
  // Chelsea (Alex Rodrigo Dias da Costa). Os dois são brasileiros, então o país
  // não muda — mas ficam escritos aqui pra ninguém "consertar" um pelo outro.
  'Alex|Cruzeiro|2003': 'Brasil',
  'Alex|Chelsea|2010': 'Brasil',
  // 🇧🇷 os dois Pedros do jogo são o MESMO cara: o 9 do Flamengo. A passagem
  //     pela Fiorentina foi dele — não confundir com o Pedro Rodríguez espanhol,
  //     que não está no baralho.
  'Pedro|Flamengo|2022': 'Brasil',
  'Pedro|Fiorentina|2020': 'Brasil',
  // 🇧🇷🇵🇹 Pepe: o do Santos é brasileiro; o do Real é o português.
  'Pepe|Santos|1962': 'Brasil',
  'Pepe|Real Madrid|2012': 'Portugal',
  // 🇧🇷🇬🇭 Achado pelo `npm run paises` no mesmo dia do Pedro: o "Abedi Pelé"
  //     do Vasco NÃO é o ganês do Marseille. É o **Abedi do Vasco** (Robson
  //     Vicente Gonçalves), meia CARIOCA, no clube entre 2005 e 2007. O ganês
  //     tinha se aposentado em 1998. Estava sendo convocado pela GANA.
  'Abedi Pelé|Marseille|1993': 'Gana',
  'Abedi Pelé|Vasco|2007': 'Brasil',

  // ─── 🃏 LEVA 31: o MESMO cara em dois baralhos (o jogo permite — um auge por
  //     baralho). Escrevo carta a carta pra ninguém herdar país errado depois.
  'Marquinhos|Corinthians|2012': 'Brasil',
  'Marquinhos|PSG|2023': 'Brasil',
  'Éder Militão|São Paulo|2018': 'Brasil',
  'Éder Militão|Real Madrid|2022': 'Brasil',
  'Wesley|Flamengo|2023': 'Brasil',
  'Wesley|Roma|2026': 'Brasil',
  'Fábio Rochemback|Internacional|2000': 'Brasil',
  'Fábio Rochemback|Sporting|2005': 'Brasil',
  // ─── 🇦🇷🇺🇾🇦🇴 estrangeiros da leva 31 que jogam no BRASIL (baralho BR não
  //     quer dizer nacionalidade — regra fechada com o Diego em 28/08)
  'Agustín Rossi|Flamengo|2025': 'Argentina',
  'Agustín Giay|Palmeiras|2025': 'Argentina',
  'Varela|Flamengo|2025': 'Uruguai',
  'Bastos|Botafogo|2024': 'Angola',
  // ─── 🇺🇾🇨🇴🇦🇷 estrangeiros da leva 33 (22/09) que jogam/jogaram no BRASIL.
  //     Sem esta etiqueta eles virariam BRASIL na Copa, porque o padrão do baralho
  //     BR é Brasil — e baralho não é nacionalidade (regra dele de 28/08).
  'Puma Rodríguez|Vasco|2024': 'Uruguai',
  'Carrascal|Flamengo|2025': 'Colômbia',
  'Lucho Acosta|Fluminense|2025': 'Argentina',
  'Álvaro Montoro|Botafogo|2025': 'Argentina',
  'Viáfara|Vitória|2010': 'Colômbia',
}

/**
 * Seleção de uma carta. Passe SEMPRE clube e ano quando tiver — é o que separa
 * dois jogadores de mesmo nome. Sem eles, cai no nome (compatível com o que já
 * existia, e correto pra 99% do baralho, onde o nome é único).
 */
export function paisDe(name: string, baralho: Baralho, club?: string, year?: number): string {
  if (club != null && year != null) {
    const daCarta = PAIS_POR_CARTA[`${name}|${club}|${year}`]
    if (daCarta) return daCarta
  }
  const p = PAIS[name]
  if (p) return p
  // baralho BR sem etiqueta = brasileiro (padrão); EU/MUNDO sem etiqueta = buraco a corrigir
  return baralho === 'BR' ? 'Brasil' : '??'
}


// ─── ✅ MESMO JOGADOR EM DUAS CARTAS (conferido um a um, 21/08) ─────────────
// O jogo tem MUITO nome repetido — e quase sempre é a MESMA pessoa em dois
// momentos: o brasileiro no baralho BR e depois no europeu (Cafu no São Paulo
// e no Milan), ou o mesmo craque em dois clubes (Messi no Barça e no Inter
// Miami). Nesses casos herdar o país pelo nome está CERTO.
//
// Esta lista existe só pra calar o `npm run paises` nesses casos, pra o aviso
// dele continuar valendo alguma coisa: nome repetido que NÃO está aqui é nome
// que ninguém conferiu ainda — pode ser outra pessoa, como foi o Pedro.
// ⚠️ Só entra aqui depois de OLHAR as duas cartas. Na dúvida, deixa de fora.
export const MESMO_JOGADOR = new Set<string>([
  // 🆕 Lote 51 (11/12): mesma pessoa em outro baralho (conferido um a um)
  'Alex Sandro', 'James Rodríguez', 'Thiago Almada', 'Payet', 'Saúl Ñíguez', 'Gabriel Jesus', 'Samuel Lino', 'Diego Costa', 'Eduardo Vargas', 'Douglas Costa', 'Jordan Henderson', 'Otávio', 'Thomas Müller', 'Reus', 'Son Heung-min', 'Julián Álvarez',
  // 🌐 Lote 50 (08/12): mesma pessoa em outro baralho (conferido um a um)
  'Figueroa', 'Yerry Mina', 'Arrascaeta', 'Guerrero', 'Germán Cano', 'Keirrison', 'Hugo Lloris', 'Antonio Valencia', 'Sergio Ramos', 'Giorgio Chiellini', 'Gary Medel', 'Keisuke Honda', 'Moisés Caicedo', 'Gareth Bale', 'Olivier Giroud', 'Claudio Pizarro', 'Hirving Lozano', 'Asamoah Gyan',
  // 📅 Lote 48 (02/11): mesma pessoa em outro baralho
  'Rafinha', 'Douglas Santos', 'Michael', 'Sergio Romero', 'Emmanuel Adebayor', 'Jesé Rodríguez', 'Pablo Zabaleta', 'Diego Milito', 'Tevez',
  // 📚 Lote 45 (30/10): a carta nova (clube do outro continente) é a MESMA pessoa da carta que já existia — conferido um a um
  'Thomas Partey', // 🏳️ Lote 47 (31/10): Partey do Arsenal (EU) é o mesmo do Atlético (Mundo)
  "Bento", "Lucas Perri", "Renan Lodi", "Juan", "Vitor Reis", "Darío Pereyra", "Anderson Polga", "Dunga", "João Gomes", "Hakim Ziyech", "Diego Forlán", "Keylor Navas", "Tim Howard", "Yassine Bounou", "Édouard Mendy", "Javier Zanetti", "João Cancelo", "Nicolás Tagliafico", "Marcos Acuña", "Maxi Pereira", "Kalidou Koulibaly", "Lisandro Martínez", "Nicolás Otamendi", "Mario Yepes", "Roberto Ayala", "Andrea Pirlo", "Frank Lampard", "N'Golo Kanté", "Fabinho", "Pablo Aimar", "Papa Bouba Diop", "Rodrigo De Paul", "Thierry Henry", "Didier Drogba", "Wayne Rooney", "Edinson Cavani", "Hristo Stoichkov", "Gary Lineker",

  // 📚 Lote 42 (04/10): a carta no Cosmos/Inter Miami/Al-Nassr/Fiorentina é a MESMA pessoa da carta de outro baralho
  'Carlos Alberto Torres', 'Edmundo', 'David Ospina', 'Jordi Alba', 'Franz Beckenbauer', 'Aymeric Laporte', 'Sergio Busquets', 'Marcelo Brozović', 'Marcos Senna', 'Blaise Matuidi', 'Kingsley Coman',
  // 🌎 Lote 40 (01/10): o craque no clube sul-americano/europeu de origem é a MESMA pessoa da carta europeia que já existia
  'Alex Teixeira', 'Alex Telles', 'Alexis Mac Allister', 'Alfredo Di Stéfano', 'Arturo Vidal', 'Claudio Bravo', 'Diego Forlán', 'Diego Godín', 'Diego Simeone', 'Esteban Cambiasso', 'Eugenio Mena', 'Fernando Redondo', 'Gabriel Batistuta', 'Gabriel Mercado', 'Gonzalo Montiel', 'Gustavo Gómez', 'Iván Zamorano', 'Juan Sebastián Verón', 'Lautaro Martínez', 'Marcelo Díaz', 'Mario Kempes', 'Martín Silva', 'Matías Fernández', 'Nicolás Lodeiro', 'Paolo Montero', 'Radamel Falcao', 'Renato Augusto', 'Roque Santa Cruz', 'Sergio Agüero', 'Taison', 'Víctor Aristizábal', 'Álvaro Recoba', 'Ángel Di María',
  'Julio César Romero', 'Pelé', 'Raúl', // 🗽 Lote 39: Romerito (Flu × Cosmos), Pelé (Santos × Cosmos), Raúl (Real × Cosmos)
  // 🌍 Lote 38 (29/09): a carta do clube do Mundo é a MESMA pessoa da carta de outro baralho
  'Leonardo', 'Zico', 'Bismarck', 'Elkeson', 'Andrés Iniesta', 'Steven Gerrard', 'David Beckham',
  'Anderson Talisca', 'Zlatan Ibrahimović', 'Karim Benzema', 'Luis Suárez', 'David Villa', 'Bojan Krkić',
  'Gonzalo Higuaín', 'Sadio Mané', 'Malcom', 'Chicharito', 'Riyad Mahrez', 'Lukas Podolski', 'Robbie Keane',
  'Aleksandar Mitrović', 'Lorenzo Insigne', 'Jermain Defoe',
  'Mancini', // 🧱 Lote 37: Atlético-MG 2002 e Roma 2006 — o mesmo lateral
  'Juan Román Riquelme', // 🧱 Lote 37: Villarreal 2006 e Boca Juniors 2007 — o mesmo camisa 10
  // Figueirense 2010 (promessa) e Liverpool 2019 — o mesmo cara em dois auges.
  'Roberto Firmino',
  'Andreas Pereira', // só Palmeiras 2026 desde 22/11 (a do Flamengo 2022 saiu: mesma pessoa no MESMO baralho)
  'Marcelo', // Fluminense 2006 (promessa) e Real Madrid 2017 — o mesmo lateral (a carta do Real era 'Marcelo Vieira' até 26/09)
  // (Em 22/09 o 'Pinga' esteve aqui por algumas horas, quando existiam três cartas
  //  com esse apelido. O Diego mandou deixar SÓ o zagueiro do Internacional de 1984,
  //  então sobrou uma carta só e a chave não é mais necessária.)
  // ⚠️ 'Alex' é a EXCEÇÃO desta lista: são duas PESSOAS diferentes (o meia do
  // Cruzeiro e o zagueiro do Chelsea). Está aqui só pra calar o aviso do
  // `npm run paises`, e os dois estão escritos carta a carta em PAIS_POR_CARTA.
  'Alex',
  'Dida',
  'Júlio César',
  'Alisson',
  'Heurelho Gomes',
  'Doni',
  'Cafu',
  'Roberto Carlos',
  'Maicon',
  'Dani Alves',
  'Aldair',
  'Lúcio',
  'Thiago Silva',
  'Oscar',
  'David Luiz',
  'Danilo',
  'Ronaldinho Gaúcho',
  'Rivaldo',
  'Kaká',
  'Juninho Pernambucano',
  'Ramires',
  'Juninho Paulista',
  'Zé Roberto',
  'Vampeta',
  'Gerson',
  'Fernandinho',
  'Willian',
  'Casemiro',
  'Lucas Paquetá',
  'Deco',
  'Philippe Coutinho',
  'Gilberto Silva',
  'Mauro Silva',
  'Alexandre Pato',
  'Romário',
  'Neymar',
  'Bebeto',
  'Careca',
  'Robinho',
  'Casagrande',
  'Hulk',
  'Grafite',
  'Gabigol',
  'Rodrygo',
  'Endrick',
  'Antony',
  'Jô',
  'Sávio',
  'Vágner Love',
  'Bernard',
  'Lionel Messi',
  'Cristiano Ronaldo',
  // 🧱 LOTE 35 (26/09): mesma pessoa, outro clube e outro baralho — conferidos um a um
  'Miranda',
  'Jorginho',
  'Estêvão', // 🌟 21/10: o do Chelsea é a MESMA pessoa do Palmeiras (baralho BR)
  'Bruno Guimarães', // 📚 Lote 44 (21/10): a do Newcastle é a MESMA pessoa da do Athletico-PR (baralho BR)
  'Filipe Luís',
  'Luís Fabiano',
  'Mozer',
  'Ricardo Gomes',
  'Asprilla',
  'Tevez',
  'Diego Maradona',
  'Hernán Crespo',
  'Marcelo Salas',
  'Walter Samuel',
  'Daniel Passarella',
  // 📅 Lote 49 (10/11): auge no baralho Europa + a carta que já tinham em outro baralho
  'James Rodríguez', 'Igor Thiago', 'Rúben Neves', 'Ivan Toney',
  'Lucas Pratto', 'Scocco', 'Muriel', 'Rafael Borré', 'Enner Valencia', 'Marcelinho Paraíba',
])

/** Todo nome que aparece em mais de uma carta do jogo, com as cartas. */
export function nomesRepetidos(cats: [Record<string, { name: string; club: string; year: number }[]>, Baralho][]): Map<string, { name: string; club: string; year: number; baralho: Baralho }[]> {
  const porNome = new Map<string, { name: string; club: string; year: number; baralho: Baralho }[]>()
  for (const [cat, b] of cats) for (const sec of Object.keys(cat)) for (const c of cat[sec]) {
    const arr = porNome.get(c.name) ?? []
    arr.push({ name: c.name, club: c.club, year: c.year, baralho: b })
    porNome.set(c.name, arr)
  }
  for (const [n, arr] of porNome) if (arr.length < 2) porNome.delete(n)
  return porNome
}

// Ranking das seleções por número de cartas (a régua do Diego: quem tem mais
// cartas no baralho fica na frente — Brasil 1º disparado, e o ranking se
// atualiza sozinho a cada carta nova).
export function rankingSelecoes(): { pais: string; cartas: number }[] {
  const cnt: Record<string, number> = {}
  const walk = (cat: Record<string, { name: string; club: string; year: number }[]>, b: Baralho) => {
    for (const sec of Object.keys(cat)) for (const c of cat[sec]) {
      const p = paisDe(c.name, b, c.club, c.year)
      cnt[p] = (cnt[p] ?? 0) + 1
    }
  }
  walk(CATALOG as unknown as Record<string, { name: string; club: string; year: number }[]>, 'BR')
  walk(CATALOG_EU as unknown as Record<string, { name: string; club: string; year: number }[]>, 'EU')
  walk(CATALOG_WORLD as unknown as Record<string, { name: string; club: string; year: number }[]>, 'WORLD')
  // 🚫 '??' (carta EU/MUNDO sem etiqueta de país) NUNCA vira seleção — senão vira um
  // "time" de nacionalidades misturadas no top 16 e empurra as seleções reais pra baixo.
  return Object.entries(cnt).filter(([pais]) => pais !== '??').map(([pais, cartas]) => ({ pais, cartas })).sort((a, b) => b.cartas - a.cartas)
}

// 📝 23/11 (Diego, print da carta do campeão: "Pepe Santos 1962" com o texto do Pepe do Real — *"é pessoa diferente"*): o texto da carta
// vem da CARTA (nome + clube + ano). O texto por NOME (`BIOS`) só serve quando aquele nome é UMA pessoa só no jogo: carta única ou
// a mesma pessoa conferida em `MESMO_JOGADOR`. Xará nunca herda o texto do outro — sem texto, a tela usa o genérico dela.
let BIO_POR_CARTA: Map<string, string | undefined> | null = null
let CARTAS_POR_NOME: Map<string, number> | null = null
export function bioDaCarta(name: string, club: string, year: number): string | undefined {
  if (!BIO_POR_CARTA || !CARTAS_POR_NOME) {
    BIO_POR_CARTA = new Map(); CARTAS_POR_NOME = new Map()
    for (const cat of [CATALOG, CATALOG_EU, CATALOG_WORLD]) for (const lista of Object.values(cat)) for (const c of lista) {
      const k = `${c.name}|${c.club}|${c.year}`
      if (BIO_POR_CARTA.has(k)) continue
      BIO_POR_CARTA.set(k, (c as { bio?: string }).bio)
      CARTAS_POR_NOME.set(c.name, (CARTAS_POR_NOME.get(c.name) ?? 0) + 1)
    }
  }
  const k = `${name}|${club}|${year}`
  const propria = BIO_POR_CARTA.get(k)
  if (propria) return propria
  // carta fora dos 3 baralhos (Oficial, regional) traz o texto dela; sem ele, nada de pegar o de um xará do baralho (Dida Coritiba ≠ Dida Milan)
  const umaPessoa = BIO_POR_CARTA.has(k) && (MESMO_JOGADOR.has(name) || (CARTAS_POR_NOME.get(name) ?? 0) <= 1)
  return umaPessoa ? BIOS[name] : undefined
}
