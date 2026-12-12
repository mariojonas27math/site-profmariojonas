"""Gera o PDF de cada questão resolvida e salva em src/provas/enem/<ano>/pdf/.
Uso: node build.js && python3 tools/gerar_pdf_provas.py   e depois node build.js de novo."""
import threading, http.server, functools, pathlib, json
from playwright.sync_api import sync_playwright
raiz = pathlib.Path(__file__).resolve().parent.parent
dados = json.loads((raiz / "src/dados/enem-2026.json").read_text())
ano = dados["ano"]
saida = raiz / "src/provas/enem" / str(ano) / "pdf"; saida.mkdir(parents=True, exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 8799), functools.partial(H, directory=str(raiz / "dist")))
threading.Thread(target=srv.serve_forever, daemon=True).start()
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page()
    for q in dados["questoes"]:
        pg.goto(f"http://127.0.0.1:8799/provas/enem/{ano}/questao-{q['n']}/"); pg.wait_for_load_state("networkidle")
        pg.emulate_media(media="print"); pg.evaluate("document.fonts.ready")
        pg.pdf(path=str(saida / f"enem-{ano}-questao-{q['n']}.pdf"), format="A4", print_background=True, prefer_css_page_size=True)
    b.close()
srv.shutdown()
print(len(dados["questoes"]), "PDFs em", saida)
