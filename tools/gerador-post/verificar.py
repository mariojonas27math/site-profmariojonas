#!/usr/bin/env python3
"""Verificações visuais de um post já construído (dist/). Uso: verificar.py <slug>"""
import sys, os, subprocess, time, socket
from playwright.sync_api import sync_playwright
slug = sys.argv[1]; out = "/tmp/post-%s" % slug; os.makedirs(out, exist_ok=True)
port = 8812
srv = subprocess.Popen([sys.executable, "-m", "http.server", str(port)], cwd="dist", stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
time.sleep(1); prob = []
try:
    with sync_playwright() as p:
        b = p.chromium.launch()
        for nome, w in (("desktop", 1200), ("celular", 390)):
            pg = b.new_page(viewport={"width": w, "height": 900}); erros = []
            pg.on("console", lambda m: erros.append(m.text) if m.type == "error" else None)
            pg.goto("http://localhost:%d/posts/%s/" % (port, slug)); pg.wait_for_timeout(900)
            r = pg.evaluate("""()=>({
              katex:document.querySelectorAll('.katex-error').length,
              pend:document.querySelectorAll('.pendente').length,
              hs:document.documentElement.scrollWidth>innerWidth+1,
              svgs:[...document.querySelectorAll('svg[role=img]')].map(s=>{const v=s.viewBox.baseVal,b=s.getBBox();return [s.getAttribute('aria-label').slice(0,40),b.x<-1||b.y<-1||b.x+b.width>v.width+1||b.y+b.height>v.height+1]}),
              ex:document.querySelectorAll('.exercicio').length,
              semtutor:[...document.querySelectorAll('.exercicio')].filter(e=>e.querySelectorAll('template[data-tutor]').length<4).length})""")
            if r["katex"]: prob.append("%s: %d erro(s) de LaTeX" % (nome, r["katex"]))
            if r["pend"]: prob.append("%s: %d figura(s) pendente(s)" % (nome, r["pend"]))
            if r["hs"] and nome == "celular": prob.append("celular: rolagem horizontal (algo estoura a largura)")
            for lab, cort in r["svgs"]:
                if cort: prob.append("%s: figura cortada: %s" % (nome, lab))
            if r["semtutor"]: prob.append("%s: %d cartão(ões) sem 4 mensagens do tutor" % (nome, r["semtutor"]))
            for e in erros: prob.append("console: " + e[:100])
            pg.screenshot(path="%s/%s.png" % (out, nome), full_page=True)
            if nome == "desktop":
                for i, f in enumerate(pg.query_selector_all(".figura svg")):
                    f.screenshot(path="%s/figura-%02d.png" % (out, i + 1))
        b.close()
finally:
    srv.terminate()
pdf = "src/posts/%s/%s.pdf" % (slug, slug)
if os.path.exists(pdf):
    info = subprocess.run(["pdfinfo", pdf], capture_output=True, text=True).stdout
    pag = [l for l in info.splitlines() if l.startswith("Pages")][0]
    print("PDF:", pag.strip())
    subprocess.run(["pdftoppm", "-r", "55", "-png", pdf, out + "/pdf"])
else:
    prob.append("PDF não encontrado")
print("capturas em", out)
if prob:
    print("PROBLEMAS:"); [print(" -", x) for x in prob]; sys.exit(1)
print("verificações OK (LaTeX, figuras sem corte, sem rolagem horizontal no celular, tutor completo)")
