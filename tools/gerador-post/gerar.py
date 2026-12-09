#!/usr/bin/env python3
"""Gerador genérico de posts: Markdown -> src/posts/<slug>/index.html (+ cartão na home).

Uso (da raiz do repositório):
    python3 tools/gerador-post/gerar.py caminho/do/post.md

Formato do .md: veja docs/FORMATO-POST-MD.md e tools/gerador-post/exemplos/exemplo.md.
Depois rode tools/gerador-post/construir.sh <slug> (build, PDF e verificações).
"""
import sys, os, re, shlex, html as _html
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import lib
from lib import card, passo, conta, fig_tri, cena, svg
import figuras

AVISOS = []
PENDENTES = []
PROIBIDO = re.compile(r"gr[aá]tis|gratuit|doa[cç][aã]o|\b\d+\s?º\s?ano|\b\d+\s?ª\s?s[eé]rie|ensino m[eé]dio|ensino fundamental|\bpais\b", re.I)

# ---------------------------------------------------------------- texto
def inline(s):
    eqs = []
    def guarda(m):
        p = m.group(0)
        eqs.append("\\[ " + p[2:-2].strip() + " \\]" if p.startswith("$$") else "\\(" + p[1:-1].strip() + "\\)")
        return "\x00%d\x00" % (len(eqs) - 1)
    # equações saem do texto antes da formatação (negrito pode conter equação)
    p = re.sub(r"\$\$.+?\$\$|\$(?:\\.|[^$\\])+?\$", guarda, s)
    p = p.replace("&", "&amp;").replace("&amp;nbsp;", "&nbsp;").replace("<", "&lt;").replace(">", "&gt;")
    p = re.sub(r"\[([^\]]+)\]\((/[^)\s]*)\)", r'<a href="\2">\1</a>', p)
    p = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", p)
    p = re.sub(r"(?<!\*)\*(?!\*)(.+?)(?<!\*)\*(?!\*)", r"<em>\1</em>", p)
    p = re.sub(r"(\d) (cm²|cm³|cm|km/h|km|kg|mm|m²|m³|m|g|s|L|ml)\b(?![\w])", "\\1&nbsp;\\2", p)
    # pontuação não se separa da equação no texto
    def volta(m):
        eq, pont = eqs[int(m.group(1))], m.group(2)
        if pont and eq.startswith("\\("):
            return '<span style="white-space:nowrap">%s%s</span>' % (eq, pont)
        return eq + pont
    return re.sub("\x00(\\d+)\x00([,.;:?!]?)", volta, p)

def slug_id(t):
    t = re.sub(r"^\d+\.\s*", "", t).lower()
    for a, b in zip("áàâãéêíóôõúç", "aaaaeeiooouc"):
        t = t.replace(a, b)
    return re.sub(r"[^a-z0-9]+", "-", t).strip("-")[:40]

# ---------------------------------------------------------------- figuras
def num(v):
    try:
        return float(v) if "." in v else int(v)
    except ValueError:
        return v

def figura(spec, ctx=""):
    try:
        toks = shlex.split(spec)
    except ValueError as e:
        AVISOS.append("figura com aspas erradas: %s" % spec); toks = spec.split()
    nome, kv = toks[0], {}
    for t in toks[1:]:
        if "=" in t:
            k, v = t.split("=", 1); kv[k] = v
    g = lambda k, d=None: kv.get(k, d)
    alt = g("alt", "Figura")
    try:
        if nome == "tri":
            return fig_tri(num(g("v")), num(g("h")), g("lv", ""), g("lh", ""), g("lhyp", ""), 0, alt)
        if nome == "cena":
            return {"escada": lib.svg, "poste": lib.svg}[g("tipo", "escada")]("0 0 360 340", cena(num(g("h")), num(g("f")), num(g("k", 40)), g("lh", "h"), g("lf", ""), g("lhip", ""), g("tipo", "escada")), alt)
        if nome == "quad-soma":
            return figuras.fig_quad_soma(g("la", "a"), g("lb", "b"), num(g("A", 130)), num(g("B", 70)), g("ra"), g("rb"), g("rab"), 26, alt if g("alt") else None)
        if nome == "quad-dif":
            return figuras.fig_quad_dif()
        if nome == "fitas":
            return figuras.fig_fitas(g("l1", "75 cm"), g("l2", "1,5 m = 150 cm"), alt)
        if nome == "ret-faixa":
            return figuras.fig_ret_faixa(alt)
        if nome == "quad-area":
            return figuras.fig_quad_area(g("area", "49 m²"), g("lado", "x m"), alt)
        if nome == "mapa-caminhos":
            return figuras.fig_mapa(alt)
        if nome == "grade":
            return figuras.fig_grade(alt)
        if nome == "quad-reorg":
            return figuras.fig_sd()
    except Exception as e:  # parâmetro faltando etc.
        AVISOS.append("figura '%s' falhou (%s)" % (spec, e))
    PENDENTES.append(spec)
    return '<p class="pendente"><strong>[FIGURA PENDENTE]</strong> %s</p>' % _html.escape(spec)

# ---------------------------------------------------------------- blocos
ROMANO = re.compile(r"^(I{1,3}|IV|V)\)\s+(.*)")

def tabela(linhas):
    rows = [[c.strip() for c in l.strip().strip("|").split("|")] for l in linhas if not re.match(r"^\s*\|?\s*:?-+", l)]
    larga = any(len(f) > 25 for r in rows for c in r for f in re.findall(r"\$[^$]+\$", c))
    h = '<div class="tabela%s"><table>\n<tr>' % (" larga" if larga else "") + "".join("<th>%s</th>" % inline(c) for c in rows[0]) + "</tr>\n"
    for r in rows[1:]:
        h += "<tr>"
        for k, c in enumerate(r):
            cls = ""
            m = re.search(r"\{(ok|nao)\}\s*$", c)
            if m:
                cls = ' class="%s"' % m.group(1); c = c[:m.start()].strip()
            rot = ' data-th="%s"' % _html.escape(rows[0][k].strip("*")) if larga and k and k < len(rows[0]) else ""
            h += "<td%s%s>%s</td>" % (cls, rot, inline(c))
        h += "</tr>\n"
    return h + "</table></div>"

def blocos(linhas, modo="texto"):
    """Converte linhas de Markdown em HTML. modo: texto | exemplo | resolucao"""
    out, par, i = [], [], 0
    def fecha():
        if par:
            t = " ".join(par).strip(); par.clear()
            if not t: return
            if modo == "resolucao":
                m = ROMANO.match(t)
                if m: out.append(passo(m.group(1), inline(m.group(2)))); return
            if modo == "exemplo" and re.match(r"^\*{0,2}Resposta:?\*{0,2}", t):
                t = re.sub(r"^\*{0,2}Resposta:?\*{0,2}:?\s*", "", t)
                out.append('<p class="resposta"><strong>Resposta:</strong> %s</p>' % inline(t)); return
            out.append("<p>%s</p>" % inline(t))
    while i < len(linhas):
        l = linhas[i]
        if not l.strip():
            fecha(); i += 1; continue
        if l.strip().startswith("$$"):
            fecha(); buf = [l.strip()[2:]]
            if buf[0].rstrip().endswith("$$"):
                buf = [buf[0].rstrip()[:-2]]
            else:
                i += 1
                while i < len(linhas) and "$$" not in linhas[i]:
                    buf.append(linhas[i]); i += 1
                buf.append(linhas[i].split("$$")[0])
            eq = " ".join(x.strip() for x in buf).strip()
            if "aligned" in eq and "\\frac" in eq:  # respiro entre linhas com fração
                eq = re.sub(r"\\\\(?!\[)", lambda m: "\\\\[6pt]", eq)
            out.append(conta(eq)); i += 1; continue
        if l.startswith("@figura"):
            fecha(); out.append('<div class="figura">%s</div>' % figura(l[7:].strip())); i += 1; continue
        if l.lstrip().startswith("|"):
            fecha(); buf = []
            while i < len(linhas) and linhas[i].lstrip().startswith("|"):
                buf.append(linhas[i]); i += 1
            out.append(tabela(buf)); continue
        if l.startswith("### "):
            fecha(); out.append("<h3>%s</h3>" % inline(l[4:].strip())); i += 1; continue
        if re.match(r"^\s*[-*] ", l) and not par:
            fecha(); items = []
            while i < len(linhas) and re.match(r"^\s*[-*] ", linhas[i]):
                items.append(re.sub(r"^\s*[-*] ", "", linhas[i])); i += 1
            out.append("<ul>" + "".join("<li>%s</li>" % inline(x) for x in items) + "</ul>"); continue
        par.append(l.strip()); i += 1
    fecha()
    return "\n    ".join(out)

def bloco_diretiva(tipo, arg, corpo):
    if tipo == "definicao":
        r = inline(arg) if arg else "Definição"
        return '<div class="definicao">\n      <span class="rotulo">%s</span>\n      %s\n    </div>' % (r, blocos(corpo).replace("<p>", '<p style="margin:0">', 1))
    if tipo == "exemplo":
        b = blocos(corpo, "exemplo")
        b = b.replace("<p>", '<p class="enun">', 1)
        return '<div class="exemplo">\n      <span class="rotulo">Exemplo %s</span>\n      %s\n    </div>' % (arg, b)
    if tipo == "dica":
        return '<div class="dica">\n      <h3>%s</h3>\n      %s\n    </div>' % (inline(arg or "Dica"), blocos(corpo))
    if tipo == "cuidado":
        return '<div class="cuidado">\n      <h3>%s</h3>\n      %s\n    </div>' % (inline(arg or "Fique atento!"), blocos(corpo))
    if tipo == "simulador":
        h = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "simuladores", arg + ".html"), encoding="utf-8").read()
        return blocos(corpo) + "\n    " + h.strip()
    AVISOS.append("bloco desconhecido: %s" % tipo)
    return blocos(corpo)

def parse_corpo(linhas):
    """Texto com blocos ::: tipo arg ... :::"""
    out, i, txt = [], 0, []
    def flush():
        if any(x.strip() for x in txt):
            out.append(blocos(txt))
        txt.clear()
    while i < len(linhas):
        l = linhas[i]
        m = re.match(r"^:::\s*(\w+)\s*(.*)$", l)
        if m and m.group(1) != "questao":
            flush(); corpo = []; i += 1
            while i < len(linhas) and linhas[i].strip() != ":::":
                corpo.append(linhas[i]); i += 1
            out.append(bloco_diretiva(m.group(1), m.group(2).strip().strip('"'), corpo)); i += 1; continue
        if l.startswith("## "):
            flush(); t = l[3:].strip()
            out.append('<h2 id="%s">%s</h2>' % (slug_id(t), inline(t))); i += 1; continue
        txt.append(l); i += 1
    flush()
    return "\n    ".join(out)

# ---------------------------------------------------------------- questões
def questao(arg, corpo, n_auto):
    m = re.match(r'(\w)\s+"?(.*?)"?$', arg)
    certa, tag = (m.group(1).upper(), m.group(2)) if m else ("?", "Questão %d" % n_auto)
    secs = {"enun": [], "dicas": [], "tutor": [], "resolucao": [], "resposta": []}
    atual = "enun"; alts = []
    for l in corpo:
        mm = re.match(r"^@(dicas|tutor|resolucao|resposta)\s*$", l.strip())
        if mm: atual = mm.group(1); continue
        ma = re.match(r"^([A-E])\)\s+(.*)$", l)
        if atual == "enun" and ma: alts.append((ma.group(1), inline(ma.group(2)))); continue
        secs[atual].append(l)
    # enunciado (com figura opcional)
    fig = None; enun_l = []
    for l in secs["enun"]:
        if l.startswith("@figura"): fig = figura(l[7:].strip())
        else: enun_l.append(l)
    enun = " ".join(x.strip() for x in enun_l if x.strip())
    enun = inline(enun)
    dicas = [inline(re.sub(r"^\s*(?:[-*]|\d+[.)])\s*", "", l)) for l in secs["dicas"] if l.strip()]
    tutor = {}
    for l in secs["tutor"]:
        mt = re.match(r"^\s*([A-E])\s*:\s*(.*)$", l)
        if mt: tutor[mt.group(1)] = inline(mt.group(2))
    res = blocos(secs["resolucao"], "resolucao")
    resp = inline(" ".join(x.strip() for x in secs["resposta"] if x.strip()))
    qid = "q%d" % n_auto
    # verificações
    ids = [a for a, _ in alts]
    if ids != list("ABCD")[:len(ids)] or len(ids) != 4: AVISOS.append("%s: precisa de 4 alternativas A-D (achei %s)" % (tag, ids))
    if certa not in ids: AVISOS.append("%s: alternativa certa '%s' não existe" % (tag, certa))
    if len(dicas) != 3: AVISOS.append("%s: precisa de exatamente 3 dicas (achei %d)" % (tag, len(dicas)))
    faltam = [a for a in ids if a not in tutor]
    if faltam: AVISOS.append("%s: falta mensagem do tutor para %s" % (tag, faltam))
    for a in ids:
        if a != certa and a in tutor and not tutor[a].startswith("Como você"): AVISOS.append("%s: tutor %s deve começar com 'Como você...'" % (tag, a))
    if "I)" not in corpo_txt(secs["resolucao"]): AVISOS.append("%s: resolução sem passo I)" % tag)
    if not re.search(r"\(alternativa %s\)" % certa, resp): AVISOS.append("%s: a resposta deve terminar com '(alternativa %s)'" % (tag, certa))
    if any(len(re.sub(r"<[^>]+>|\\\(|\\\)", "", t)) > 38 for _, t in alts): lib.ALTS1.add(qid)
    return card(qid, certa, tag, enun, fig, alts, tutor, dicas, res, resp), certa

def corpo_txt(ls): return "\n".join(ls)

def coleta_questoes(linhas, n0):
    """Devolve (html_texto_sem_questoes, [cards], letras)"""
    cards, letras, resto, i, n = [], [], [], 0, n0
    while i < len(linhas):
        m = re.match(r"^:::\s*questao\s*(.*)$", linhas[i])
        if m:
            corpo = []; i += 1
            while i < len(linhas) and linhas[i].strip() != ":::":
                corpo.append(linhas[i]); i += 1
            n += 1; c, certa = questao(m.group(1).strip(), corpo, n); cards.append(c); letras.append(certa); i += 1; continue
        resto.append(linhas[i]); i += 1
    return resto, cards, letras

# ---------------------------------------------------------------- front matter e montagem
def front(texto):
    m = re.match(r"^---\n(.*?)\n---\n(.*)$", texto, re.S)
    if not m: sys.exit("O arquivo precisa começar com um bloco --- (front matter).")
    fm = {}
    for l in m.group(1).splitlines():
        if ":" in l:
            k, v = l.split(":", 1); fm[k.strip()] = v.strip().strip('"')
    return fm, m.group(2)

def trecho(corpo, marca):
    """Separa o texto em segmentos pelas marcas @@tente, @@questoes, @@alem"""
    seg = {"main": []}; atual = "main"
    for l in corpo.splitlines():
        m = re.match(r"^@@(tente|questoes|alem)\s*(.*)$", l)
        if m:
            atual = m.group(1); seg[atual] = []; seg[atual + "_titulo"] = m.group(2).strip(); continue
        seg[atual].append(l)
    return seg

def main(caminho):
    texto = open(caminho, encoding="utf-8").read().replace("\r\n", "\n")
    fm, corpo = front(texto)
    for k in ("slug", "titulo", "apoio", "area", "resumo"):
        if not fm.get(k): AVISOS.append("front matter sem '%s'" % k)
    slug = fm.get("slug", "post-sem-slug")
    seg = trecho(corpo, None)
    if "tente" not in seg: AVISOS.append("faltou a marca @@tente")
    if "alem" not in seg: AVISOS.append("faltou a marca @@alem")
    main_html = parse_corpo(seg["main"])
    # exercícios
    n = 0
    t_resto, t_cards, t_letras = coleta_questoes(seg.get("tente", []), 0); n = len(t_cards)
    q_resto, q_cards, q_letras = coleta_questoes(seg.get("questoes", []), n)
    letras = t_letras + q_letras
    if letras and max(letras.count(x) for x in set(letras)) > max(3, len(letras) // 2 + 1): AVISOS.append("gabarito concentrado em uma letra: %s" % "".join(letras))
    nsec = len(re.findall(r"^## ", "\n".join(seg["main"]), re.M))
    tit_tente = seg.get("tente_titulo") or "%d. Tente resolver" % (nsec + 1)
    tit_q = seg.get("questoes_titulo") or "%d. Mais questões para praticar" % (nsec + 2)
    tit_alem = seg.get("alem_titulo") or "%d. Indo além" % (nsec + 3)
    # "Indo além"
    prox = fm.get("proximo", ""); prox_slug = fm.get("proximo_slug", "")
    prox_html = ('<p class="mao">próximo estudo: <a href="/posts/%s/">%s</a></p>' % (prox_slug, prox.lower() if prox else "") if prox_slug and os.path.isdir("src/posts/" + prox_slug)
                 else '<p class="mao">próximo estudo: %s, em breve</p>' % prox.lower()) if prox else ""
    alem = blocos(seg.get("alem", []))
    modelo = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "post-generico.tpl.html"), encoding="utf-8").read()
    etqs = [e.strip() for e in fm.get("etiquetas", "Teoria e exercícios").split("|") if e.strip()]
    etq_html = "".join('<span class="etq%s">%s</span>' % (" borda" if i == 0 else "", e) for i, e in enumerate(etqs))
    subs = {
        "@@TITULO@@": fm.get("titulo", ""), "@@SLUG@@": slug, "@@APOIO@@": fm.get("apoio", ""), "@@AREA@@": fm.get("area", ""),
        "@@DESCRICAO@@": fm.get("descricao", fm.get("resumo", "")), "@@MIN@@": fm.get("minutos", "15"), "@@ETIQUETAS@@": etq_html,
        "@@CORPO@@": main_html, "@@TENTE_TITULO@@": tit_tente.replace("&", "&amp;"), "@@TENTE_TEXTO@@": blocos(t_resto) or "<p>Escolha uma alternativa. Se errar, eu pergunto como você pensou. Se travar, peça uma dica.</p>",
        "@@TENTE@@": "\n".join(t_cards), "@@QUESTOES_TITULO@@": tit_q, "@@QUESTOES_TEXTO@@": blocos(q_resto) or "<p>Todas com tutor e dicas. Tente sem olhar a resolução.</p>",
        "@@QUESTOES@@": "\n".join(q_cards), "@@ALEM_TITULO@@": tit_alem, "@@ALEM@@": alem, "@@PROXIMO@@": prox_html,
        "@@SIM@@": ('<script src="/assets/%s" defer></script>' % fm["simulador"]) if fm.get("simulador") else "",
        "@@TREINAR@@": fm.get("treinar", "conteúdo de matemática"),
    }
    for k, v in subs.items():
        modelo = modelo.replace(k, v)
    pasta = os.path.join("src", "posts", slug); os.makedirs(pasta, exist_ok=True)
    open(os.path.join(pasta, "index.html"), "w", encoding="utf-8").write(modelo)
    # texto proibido / marcadores
    plano = re.sub(r"<[^>]+>", " ", main_html + alem + "".join(q_cards) + "".join(t_cards))
    for m in PROIBIDO.finditer(plano): AVISOS.append("palavra/expressão proibida: '%s'" % m.group(0))
    if re.search(r"\\\([^)]*\*[^)]*\\\)", modelo): AVISOS.append("há '*' dentro de equação (use \\cdot)")
    if re.search(r"(?<![\\a-z])cdot", texto): AVISOS.append("'cdot' sem barra invertida")
    cartao(fm, slug)
    print("OK: src/posts/%s/index.html | %d questões | gabarito %s" % (slug, len(letras), "".join(letras)))
    for a in AVISOS: print("AVISO:", a)
    for p in PENDENTES: print("FIGURA PENDENTE:", p)
    if AVISOS or PENDENTES: print("=> corrija/desenhe antes de publicar")

ICONES = {
 "triangulo": '<path d="M40 110 L40 20 L160 110 Z" fill="#DCEBFA"/><path d="M40 98 H52 V110"/>',
 "quadrados": '<rect x="60" y="14" width="64" height="38" fill="#FCE3D3"/><rect x="124" y="14" width="36" height="38" fill="#DDF1E6"/><rect x="60" y="52" width="64" height="64" fill="#FFF1C9"/><rect x="124" y="52" width="36" height="64" fill="#FCE3D3"/>',
 "grafico": '<path d="M30 20 V110 H190"/><path d="M40 100 Q90 20 140 60 T190 30" stroke="#2B59C3"/>',
 "razao": '<rect x="40" y="30" width="70" height="28" fill="#FCE3D3"/><rect x="40" y="74" width="140" height="28" fill="#DCEBFA"/><path d="M110 74 V102"/>',
 "mais": '<path d="M110 20 V110 M65 65 H155" stroke-width="6"/>',
}
def cartao(fm, slug):
    p = "src/index.html"; s = open(p, encoding="utf-8").read()
    if 'href="/posts/%s/"' % slug in s: return
    cor = fm.get("cor", "menta"); ic = ICONES.get(fm.get("icone", "triangulo"), ICONES["triangulo"])
    c = ('                <a class="cartao c-%s" href="/posts/%s/">\n          <div class="fig" aria-hidden="true">\n            <svg viewBox="0 0 220 130" width="220" height="130" fill="none" stroke="#1F2A44" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">%s</svg>\n          </div>\n'
         '          <span class="tipo">%s</span>\n          <h3>%s</h3>\n          <p>%s</p>\n          <span class="meta">%s</span>\n        </a>\n') % (cor, slug, ic, fm.get("area", ""), fm.get("titulo", ""), fm.get("resumo", ""), fm.get("meta", "Teoria · exercícios com dicas"))
    s = s.replace('<div class="grade-posts">\n', '<div class="grade-posts">\n' + c, 1)
    open(p, "w", encoding="utf-8").write(s)

if __name__ == "__main__":
    if len(sys.argv) < 2: sys.exit(__doc__)
    main(sys.argv[1])
