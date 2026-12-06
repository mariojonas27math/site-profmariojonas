"""Gera o PDF de um post (A4, layout de print.css) e salva ao lado do post em src/.
Uso: node build.js && python3 tools/gerar_pdf.py <pasta-do-post>   (ex.: teorema-de-pitagoras)
Depois rode node build.js de novo para o PDF entrar em dist/."""
import sys, threading, http.server, functools, pathlib
from playwright.sync_api import sync_playwright
raiz = pathlib.Path(__file__).resolve().parent.parent
slug = sys.argv[1]
h = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(raiz / "dist"))
h.log_message = lambda *a, **k: None
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8799), h)
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    pg.goto(f"http://127.0.0.1:8799/posts/{slug}/"); pg.wait_for_load_state("networkidle")
    pg.evaluate("document.fonts.ready")
    pg.emulate_media(media="print")
    saida = raiz / "src" / "posts" / slug / f"{slug}.pdf"
    pg.pdf(path=str(saida), format="A4", print_background=True, prefer_css_page_size=True)
    b.close()
srv.shutdown()
print("PDF:", saida)
