// Monta o site: copia src/ para dist/, troca <!--topo--> e <!--rodape--> pelas partes comuns
// e renderiza a matemática com KaTeX na hora de publicar: \( ... \) no texto e \[ ... \] em destaque.
// Uso: node build.js
const fs = require("fs");
const path = require("path");
const katex = require("katex");

const SRC = path.join(__dirname, "src");
const DIST = path.join(__dirname, "dist");
const ESTUDA = "https://estuda.profmariojonas.com.br";

function topo(atual) {
  const item = (href, nome) =>
    `<a href="${href}"${atual === nome ? ' aria-current="page"' : ""}>${nome}</a>`;
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="cont">
  <a class="logo" href="/"><span class="selo" aria-hidden="true">mj</span>Prof. Mário Jonas</a>
  <nav class="menu" aria-label="Principal">
    ${item("/", "Blog")}
    <a href="${ESTUDA}">Estuda</a>
    <a class="bt" href="${ESTUDA}/entrar">Entrar</a>
    <a class="bt bt-azul" href="${ESTUDA}">Assinar o Estuda</a>
  </nav>
</div></header>`;
}
const RODAPE = `<footer class="rodape"><div class="cont">
  <span>© 2026 Prof. Mário Jonas · Matemática explicada passo a passo</span>
  <span><a href="/">Blog</a> · <a href="${ESTUDA}">Estuda</a></span>
</div></footer>`;

function matematica(html, arquivo) {
  const render = (tex, display) => {
    try {
      return katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: "error", output: "htmlAndMathml" });
    } catch (e) {
      throw new Error(`${arquivo}: erro no LaTeX "${tex}": ${e.message}`);
    }
  };
  return html
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => render(t.trim(), true))
    .replace(/\\\(([\s\S]+?)\\\)/g, (_, t) => render(t.trim(), false));
}

// versão (hash) dos CSS e JS do site na URL, para o navegador não usar uma cópia antiga
const crypto = require("crypto");
const ver = (arq) => crypto.createHash("md5").update(fs.readFileSync(path.join(SRC, "assets", arq))).digest("hex").slice(0, 8);
function versionar(html) {
  return html.replace(/\/assets\/((?:site|print)\.css|(?:exercicio|simulador|simulador-ternas)\.js)"/g, (_, f) => `/assets/${f}?v=${ver(f)}"`);
}

function copiar(de, para) {
  fs.mkdirSync(para, { recursive: true });
  for (const nome of fs.readdirSync(de)) {
    const a = path.join(de, nome), b = path.join(para, nome);
    if (fs.statSync(a).isDirectory()) { copiar(a, b); continue; }
    if (nome.endsWith(".html")) {
      let html = fs.readFileSync(a, "utf8");
      const atual = (html.match(/<!--topo:(\w+)-->/) || [])[1];
      html = html.replace(/<!--topo(:\w+)?-->/, topo(atual)).replace("<!--rodape-->", RODAPE);
      fs.writeFileSync(b, versionar(matematica(html, path.relative(SRC, a))));
    } else fs.copyFileSync(a, b);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
copiar(SRC, DIST);
// CSS e fontes do KaTeX servidos pelo próprio site
const K = path.join(__dirname, "node_modules/katex/dist");
fs.mkdirSync(path.join(DIST, "assets/katex/fonts"), { recursive: true });
fs.copyFileSync(path.join(K, "katex.min.css"), path.join(DIST, "assets/katex/katex.min.css"));
fs.copyFileSync(path.join(K, "katex.min.js"), path.join(DIST, "assets/katex/katex.min.js"));
for (const f of fs.readdirSync(path.join(K, "fonts")).filter((f) => f.endsWith(".woff2")))
  fs.copyFileSync(path.join(K, "fonts", f), path.join(DIST, "assets/katex/fonts", f));
console.log("Site montado em dist/");
