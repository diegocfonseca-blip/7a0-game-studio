# Ônibus da final — prévia privada, 02/12/2026

Diego pediu a mesma paleta do escudo, poucas pinturas simples e escudo obrigatório nas duas laterais, traseira e teto. Não redesenhar o escudo, não espelhar e não substituir os clubes existentes. A última decisão sobre mantos foi segundo manto avulso para todos, sem distribuição automática a Batismo/Fundador; nenhuma regra de compra foi alterada neste trabalho.

Implementação local: aba Ônibus dentro do editor de identidade existente, já limitado à conta principal verificada. Mesma paleta de 18 cores, seletor livre, até 3 cores; liso/faixa/linhas. Vistas lateral/traseira/teto do ônibus real `criarOnibusEquipe`. Escudo renderizado por `Escudo`, inclusive arte comprada, por cima da pintura em base neutra. Sem opção de esconder o escudo. Em navegador sem WebGL, desenho plano identificado como prévia 2D, com o mesmo escudo e cores.

Preferência opcional `onibus` no armazenamento privado existente; só escreve após Aplicar e exige plano na interface. A final consulta apenas `identidadeDoMeuClube`, que exige conta principal e clube próprio. Demais clubes/contas e ausência de preferência mantêm o caminho anterior byte a byte. Preferência local: outros participantes não recebem a pintura. Nenhum banco, broadcast, plano, entrega, preço ou estado de partida é alterado. Duração de 8 s e Pular do host preservados.

Provador e chegada usam `pintarOnibusClube` no mesmo rig 3D. Quatro placas, sem escala negativa. Três texturas (laterais compartilham uma) e marca neutra sob o escudo para cores claras/iguais. Ao restaurar o ônibus, escudo e manto salvos permanecem intactos.

Verificação: testes de normalização e conta/clube privados; teste do modelo Three sem GPU confirma 4 faces/3 texturas e orientação sem espelhamento, inclusive com cores iguais; TypeScript/build. Navegador de QA com WebGL indisponível: validada a alternativa 2D, troca de cores/linhas e três vistas com arte real. Não afirmar inspeção visual 3D nesta máquina.

Publicação privada aprovada por Diego: “Sim pode”, após a revisão. A liberação de cores oficiais, bandeirões e editor continua limitada à conta principal validada, sem herdar acesso do Futpoint/segunda conta. Bancada temporária `qa-onibus-identidade.html`/`src/qa-onibus-identidade.tsx` não deve entrar na publicação. Reversão futura: retirar os arquivos da feature e o ramo opcional de `caracteriza`; preferência local fica inerte.

## Complemento — bandeirão e identidade real
Diego acrescentou cores oficiais predominantes (Inter de Milão azul, Palmeiras verde, Flamengo vermelho) e bandeirão personalizável. `coresReaisConhecidas` reutiliza os cadastros aprovados, normaliza caixa/acento e aceita nomes exatos/aliases conhecidos; paródias nunca herdam cores por conter uma palavra. `coresDoClube` passa a consultar a paleta oficial antes do gerador, preservando o manto de batismo. Bandeirões 2D consultam identidade oficial antes de um kit alternativo. Nenhum escudo real é redesenhado.

Aba Bandeirão no mesmo gate privado, paleta e três desenhos; preferência separada de ônibus/manto. Campo 2D usa o desenho salvo só no clube próprio; a final utiliza as cores da bandeira separadas das cores do ônibus, com o escudo real fornecido à cena. Desenho automático da final usa a cor principal predominante e escudo no centro. Essa correção de identidade oficial também usa `ownerPresentationEnabled`: os demais usuários conservam o caminho anterior; não há publicação geral autorizada.

Verificação adicional: todos os selos mantêm sua cor primária, aliases da Inter reconhecidos, casos de Flamengo/Palmeiras e nomes de paródia; bandeirão inválido é rejeitado e restaurar ônibus preserva bandeirão. Inspeção no navegador confirmou alteração de cores/linhas no bandeirão e exemplos oficiais azul/verde/vermelho.
