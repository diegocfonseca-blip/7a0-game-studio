#!/bin/bash
# Monta o pacote de referências pro Diego pedir ao ChatGPT as fotos de braços abertos (pose A),
# que depois viram 3D no Tripo. Rodar da raiz do repo: bash scripts/mockups/presidente-3d/monta-pacote-chatgpt.sh
set -e
P=scripts/mockups/presidente-3d/pacote-chatgpt
mkdir -p "$P/roupas" "$P/cabelos" "$P/barbas"
cp scripts/mockups/presidente-3d/ref-camiseta-branca-pose-a.png "$P/00-BASE-bracos-abertos.png"
i=1
while read -r id src; do
  n=$(printf "%02d" "$i")
  convert "public/$src" -background white -alpha remove "$P/roupas/$n-$id.png"
  i=$((i+1))
done <<'EOF'
polo-azul presidente-v17/base-neutra-polo.webp
polo-verde presidente-v92/base-neutra-polo-verde.webp
camiseta-preta presidente-v83/base-neutra-casual.webp
social-branca presidente-v82/base-neutra-social.webp
social-azul presidente-v92/base-neutra-social-azul.webp
blazer-classico presidente-v160/blazer-classico-em-pe.webp
jaqueta-esportiva presidente-v92/base-neutra-agasalho.webp
terno-verde presidente-v17/base-neutra-terno.webp
professor-varzea presidente-v163/professor-varzea-em-pe.webp
resenha-domingo presidente-v163/resenha-domingo-em-pe.webp
presidente-raiz presidente-v163/presidente-raiz-em-pe.webp
dia-jogo presidente-v163/dia-jogo-em-pe.webp
inverno-estadio presidente-v163/inverno-estadio-em-pe.webp
blazer-vinho presidente-v149/blazer-vinho-em-pe.webp
jaqueta-metalica presidente-v180/jaqueta-metalica-em-pe.webp
jaqueta-couro presidente-v175/jaqueta-couro-em-pe.webp
smoking-branco presidente-v178/smoking-branco-em-pe.webp
presidente-motoqueiro presidente-v186/presidente-motoqueiro-em-pe.webp
magnata-retro presidente-v189/magnata-retro-em-pe.webp
streetwear presidente-v184/streetwear-em-pe.webp
astro-rock presidente-v192/astro-rock-em-pe.webp
executivo-futurista presidente-v195/executivo-futurista-em-pe.webp
gala-dourada presidente-v157/gala-dourada-em-pe.webp
astronauta presidente-v199/astronauta-em-pe.webp
traje-real presidente-v201/traje-real-em-pe.webp
magico presidente-v206/magico-em-pe.webp
rei-pregao presidente-v213/rei-pregao-em-pe.webp
cavaleiro-clube presidente-v214/cavaleiro-clube-em-pe.webp
presidente-cibernetico presidente-v215/presidente-cibernetico-em-pe.webp
lenda-varzea presidente-v216/lenda-varzea-em-pe.webp
dono-lua presidente-v217/dono-lua-em-pe.webp
mestre-envelopes presidente-v218/mestre-envelopes-em-pe.webp
EOF
peca() { convert "public/$1" -background white -alpha remove -filter Lanczos -resize 400% -bordercolor white -border 40 "$2"; }
i=1
while read -r nome src; do
  n=$(printf "%02d" "$i"); peca "$src" "$P/cabelos/$n-$nome.png"; i=$((i+1))
done <<'EOF'
marcelo presidente-v220/marcelo-hair.webp
puyol presidente-v145/puyol-hair.webp
pirlo presidente-v135/pirlo-hair.webp
ronaldinho presidente-v129/ronaldinho-hair.webp
classico presidente-v17/cabelo-classico.webp
neymar presidente-v23/neymar-hair.webp
messi presidente-v23/messi-hair.webp
cristiano presidente-v23/cristiano-hair.webp
dani-alves presidente-v23/dani-hair.webp
ronaldo presidente-v26/ronaldo-hair.webp
beckham presidente-v26/beckham-hair.webp
maldini presidente-v28/maldini-hair.webp
kaka presidente-v28/kaka-hair.webp
maradona presidente-v29/maradona-hair.webp
batistuta presidente-v29/batistuta-hair.webp
didi presidente-v31/didi-hair.webp
vini presidente-v31/vini-hair.webp
valderrama presidente-v33/valderrama-hair.webp
gullit presidente-v34/gullit-hair.webp
vozinha presidente-v33/vozinha-hair.webp
EOF
i=1
while read -r nome src; do
  n=$(printf "%02d" "$i"); peca "$src" "$P/barbas/$n-$nome.png"; i=$((i+1))
done <<'EOF'
marcelo presidente-v220/marcelo-beard.webp
classica presidente-v17/barba-classico.webp
messi presidente-v24/messi-beard.webp
dani-bigode-cavanhaque presidente-v25/dani-beard.webp
valderrama-bigode presidente-v32/valderrama-moustache.webp
gullit-bigode presidente-v34/gullit-moustache.webp
vozinha presidente-v33/vozinha-beard.webp
EOF
ls "$P/roupas" | wc -l; ls "$P/cabelos" | wc -l; ls "$P/barbas" | wc -l
