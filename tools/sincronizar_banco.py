#!/usr/bin/env python3
"""Traz do banco de questões para o site o enunciado, as alternativas, o gabarito, a resolução e as figuras
das provas resolvidas. Rodar sempre que o banco mudar:  python3 tools/sincronizar_banco.py [pasta-do-banco]
Depois: node build.js, conferir, commit e push."""
import base64, json, pathlib, re, sys

site = pathlib.Path(__file__).resolve().parent.parent
banco = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else site.parent / "banco-de-questoes")
PROVAS = {"src/dados/enem-2026.json": ("ENEM-2026-D2", "2026")}

for arquivo, (lote, ano) in PROVAS.items():
    b = json.loads((banco / f"data/lotes/{lote}.json").read_text())
    s = json.loads((site / arquivo).read_text())
    no_banco = {q["fonte"]["numero"]: q for q in b["questoes"]}
    pasta = site / f"src/provas/enem/{ano}/fig"
    mudou, figuras, problemas = [], set(), []

    def ajustar(html):
        def trocar(m):
            nome = m.group(1)
            figuras.add(nome)
            return f'src="/provas/enem/{ano}/fig/{nome}"'
        return re.sub(r'src="figuras/([^"]+)"', trocar, html)

    for q in s["questoes"]:
        x = no_banco.get(q["n"])
        if not x:
            problemas.append(f'Q{q["n"]}: não está no banco')
            continue
        novo = {"gabarito": x["gabarito"], "enunciado": ajustar(x["html"]),
                "alternativas": [ajustar(a) for a in x["html_alts"]]}
        res = ajustar(x.get("resolucao_html") or "")
        if res:
            novo["resolucao"] = res
            fim = re.findall(r"Alternativa ([A-E])", res)
            if x["gabarito"] in "ABCDE":
                if fim and fim[-1] == x["gabarito"]:
                    novo["revisao"] = False
                else:
                    problemas.append(f'Q{q["n"]}: resolução não termina em "Alternativa {x["gabarito"]}"')
        if any(q.get(k) != v for k, v in novo.items()):
            q.update(novo)
            mudou.append(q["n"])

    for nome in sorted(figuras):
        dado = b["figuras"].get(nome)
        if dado:
            (pasta / nome).write_bytes(base64.b64decode(dado.split(",")[-1]))
        elif not (pasta / nome).exists():
            problemas.append(f"figura sem arquivo: {nome}")

    (site / arquivo).write_text(json.dumps(s, ensure_ascii=False, indent=1) + "\n")
    print(f"{lote}: {len(mudou)} questões atualizadas, {len(figuras)} figuras")
    for p in problemas:
        print("  CONFERIR", p)
