#!/usr/bin/env python3
"""Baixa os GLBs do presidente 3D a partir de uma listagem do Tripo (tripo_list_model_assets salva em JSON).
Uso: python3 scripts/mockups/presidente-3d/baixa-glbs.py <listagem.json> [...]
Os nomes saem de TRIPO-TAREFAS.md (linhas "- tipo nome task_id"). Os GLBs ficam em glb-bruto/ (fora do git:
~1 MB cada; dá pra baixar de novo da conta do Tripo quando quiser)."""
import json, re, subprocess, sys, pathlib
aqui = pathlib.Path(__file__).parent
nomes = {}
for l in (aqui / 'TRIPO-TAREFAS.md').read_text().splitlines():
    m = re.match(r'- (roupa|cabelo|barba|brinco|cabeca) (\S+) ([0-9a-f-]{36})', l)
    if m: nomes[m.group(3)] = f'{m.group(1)}-{m.group(2)}'
dest = aqui / 'glb-bruto'; dest.mkdir(exist_ok=True)
ok = 0
for arq in sys.argv[1:]:
    for mod in json.load(open(arq))['models']:
        nome = nomes.get(mod.get('source_task_id'))
        if not nome or not mod.get('model_url'): continue
        saida = dest / f'{nome}.glb'
        if saida.exists() and saida.stat().st_size > 100000: ok += 1; continue
        r = subprocess.run(['curl', '-sS', '-m', '120', '-o', str(saida), '-w', '%{http_code}', mod['model_url']], capture_output=True, text=True)
        print(nome, r.stdout, saida.stat().st_size if saida.exists() else 0); ok += r.stdout == '200'
print('baixados/presentes:', ok, 'de', len(nomes))
print('faltam:', sorted(set(nomes.values()) - {p.stem for p in dest.glob('*.glb')}))
