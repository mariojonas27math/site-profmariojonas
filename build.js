// Monta o site: copia src/ para dist/, aplica cabeçalho e rodapé, renderiza a matemática
// com KaTeX e gera as páginas de notícias e de provas resolvidas a partir de src/dados/.
// Uso: node build.js
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const katex = require("katex");
const { artigo, indiceDaSerie, limpo } = require("./lib/artigo");
const { noticia } = require("./lib/noticia");
const SERIES = [require("./src/dados/artigos/serie-produtos-notaveis"), require("./src/dados/artigos/serie-fatoracao"), require("./src/dados/artigos/serie-equacao"), require("./src/dados/artigos/serie-pitagoras"), require("./src/dados/artigos/serie-razao"), require("./src/dados/artigos/serie-contagem"), require("./src/dados/artigos/serie-contagem-desafios")];

const SRC = path.join(__dirname, "src");
const DIST = path.join(__dirname, "dist");
const ESTUDA = "https://estuda.profmariojonas.com.br";
const SITE = "https://profmariojonas.com.br";
const ler = (a) => JSON.parse(fs.readFileSync(path.join(SRC, "dados", a), "utf8"));
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

function topo(atual) {
  const item = (href, nome) => `<a href="${href}"${atual === nome ? ' aria-current="page"' : ""}>${nome}</a>`;
  return `<a class="skip" href="#conteudo">Pular para o conteúdo</a>
<header class="topo"><div class="cont">
  <a class="logo" href="/" aria-label="Página inicial"><img src="/assets/marca/logo_cor.svg" alt="Prof. Mário Jonas" width="103" height="44"></a>
  <nav class="menu" aria-label="Principal">
    ${item("/blog/", "Blog")}
    ${item("/provas/", "Provas resolvidas")}
    <a href="${ESTUDA}">Estuda</a>
    <a class="bt" href="${ESTUDA}/entrar">Entrar</a>
  </nav>
</div></header>`;
}
const RODAPE = `<footer class="rodape"><div class="cont">
  <img src="/assets/marca/logo_neg.svg" alt="Prof. Mário Jonas" width="132" height="56">
  <nav aria-label="Rodapé"><a href="/">Notícias</a><a href="/blog/">Blog</a><a href="/provas/">Provas resolvidas</a><a href="${ESTUDA}">Estuda</a></nav>
</div></footer>`;

function matematica(html, arquivo) {
  const render = (tex, display) => {
    try {
      return katex.renderToString(tex, { displayMode: display, throwOnError: true, strict: "ignore", output: "htmlAndMathml" });
    } catch (e) {
      throw new Error(`${arquivo}: erro no LaTeX "${tex}": ${e.message}`);
    }
  };
  // contas em sequência, sem texto no meio, viram um bloco só, para os sinais de igual ficarem alinhados
  const EMENDA = /\\end\{aligned\}\\\]<\/div>\s*<div class="conta">\\\[\\begin\{aligned\}/g;
  return html
    .replace(EMENDA, () => "\\\\[11pt]")
    .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => render(t.trim(), true))
    // pontuação colada na fórmula não pode cair sozinha na linha de baixo
    .replace(/\\\(([\s\S]+?)\\\)([.,;:?!)]*)/g, (_, t, p) => p ? `<span style="white-space:nowrap">${render(t.trim(), false)}${p}</span>` : render(t.trim(), false));
}

// figuras matemáticas em preto e branco (manual da marca)
const CINZAS = { "#1F2A44": "#000000", "#2B59C3": "#000000", "#4A5470": "#333333", "#DCEBFA": "#E6E6E6", "#FCE3D3": "#D4D4D4",
  "#FFF1C9": "#F2F2F2", "#DDF1E6": "#DEDEDE", "#F6C3A0": "#BDBDBD", "#FFF8E7": "#F7F7F7", "#FFE08A": "#CCCCCC", "#9CC3EE": "#B0B0B0",
  "#FFC94D": "#999999", "#A3401C": "#000000", "#2F7D52": "#000000" };
const pb = (t) => t.replace(/#[0-9A-Fa-f]{6}/g, (c) => CINZAS[c.toUpperCase()] || c);
const figurasPB = (html) => html.replace(/<svg[\s\S]*?<\/svg>/g, (s) =>
  pb(s).replace(/font-family="(Caveat|Lexend)"/g, 'font-family="Caladea, Cambria, serif"'));

const ver = (arq) => crypto.createHash("md5").update(fs.readFileSync(path.join(SRC, "assets", arq))).digest("hex").slice(0, 8);
const marcaDe = (f) => `/${f}?v=${crypto.createHash("md5").update(fs.readFileSync(path.join(SRC, f))).digest("hex").slice(0, 8)}`;
// .ico e .png para quem não usa ícone em SVG (Safari); o SVG fica por último para os demais
const icone = () => `<link rel="icon" href="${marcaDe("favicon.ico")}" sizes="48x48">\n<link rel="icon" href="${marcaDe("icone-32.png")}" type="image/png" sizes="32x32">\n<link rel="icon" href="${marcaDe("favicon.svg")}" type="image/svg+xml">\n<link rel="apple-touch-icon" href="${marcaDe("apple-touch-icon.png")}">`;
const versionar = (html) => html.replace(/<link rel="icon" href="\/favicon\.svg" type="image\/svg\+xml">/g, icone()).replace(/\/assets\/([\w-]+\.(?:css|js))"/g, (_, f) => `/assets/${f}?v=${ver(f)}"`);

function indice(html) {
  if (!/<main[^>]*class="post"/.test(html)) return html;
  const itens = [...html.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)]
    .map((m) => `<a href="#${m[1]}">${m[2].replace(/^\s*\d+\.\s*/, "")}</a>`).join("");
  const fimTopo = html.indexOf("</section>", html.indexOf('class="faixa"')) + "</section>".length;
  const fim = html.indexOf("</main>");
  return html.slice(0, fimTopo) + `\n<div class="post-grade"><nav class="indice" aria-label="Neste post">${itens}</nav><div>` +
    html.slice(fimTopo, fim) + "</div></div>\n" + html.slice(fim);
}

function escrever(rel, html) {
  const atual = (html.match(/<!--topo:([\w ]*)-->/) || [])[1];
  html = indice(html);
  html = html.replace(/<!--topo(:[\w ]*)?-->/, topo(atual)).replace("<!--rodape-->", RODAPE);
  const b = path.join(DIST, rel);
  fs.mkdirSync(path.dirname(b), { recursive: true });
  fs.writeFileSync(b, versionar(figurasPB(matematica(html, rel))));
}

const pagina = ({ titulo, descricao, atual, corpo, css = [], js = [], math = false }) => `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${titulo}</title>
<meta name="description" content="${esc(descricao)}">
<meta name="theme-color" content="#1F2A44">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${math ? '<link rel="stylesheet" href="/assets/katex/katex.min.css">\n' : ""}<link rel="stylesheet" href="/assets/site.css">
${css.map((c) => `<link rel="stylesheet" href="/assets/${c}">`).join("\n")}
</head>
<body>
<!--topo:${atual}-->
<main id="conteudo">
${corpo}
</main>
<!--rodape-->
${js.map((j) => `<script src="/assets/${j}"></script>`).join("\n")}
</body>
</html>`;

// ---------- início: notícias ----------
const REGIOES = {
  "Norte": { AC: "Acre", AP: "Amapá", AM: "Amazonas", PA: "Pará", RO: "Rondônia", RR: "Roraima", TO: "Tocantins" },
  "Nordeste": { AL: "Alagoas", BA: "Bahia", CE: "Ceará", MA: "Maranhão", PB: "Paraíba", PE: "Pernambuco", PI: "Piauí", RN: "Rio Grande do Norte", SE: "Sergipe" },
  "Centro-Oeste": { DF: "Distrito Federal", GO: "Goiás", MT: "Mato Grosso", MS: "Mato Grosso do Sul" },
  "Sudeste": { ES: "Espírito Santo", MG: "Minas Gerais", RJ: "Rio de Janeiro", SP: "São Paulo" },
  "Sul": { PR: "Paraná", RS: "Rio Grande do Sul", SC: "Santa Catarina" },
};
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const porExtenso = (d) => { const [, m, dia] = d.split("-").map(Number); return `${dia} de ${MESES[m - 1]}`; };
function inicio() {
  const { noticias, datas } = ler("noticias.json");
  noticias.sort((a, b) => (b.destaque ? 1 : 0) - (a.destaque ? 1 : 0) || b.data.localeCompare(a.data));
  const itens = noticias.map((n, i) => {
    const [regiao, estados] = Object.entries(REGIOES).find(([, e]) => e[n.uf]) || ["", {}];
    return `<article class="noticia${i ? "" : " manchete"}" data-uf="${n.uf}" data-regiao="${regiao}" data-estado="${estados[n.uf] || ""}" data-temas="${n.temas.join(" ")}">
<div class="marca"><span class="orgao">${esc(n.orgao)}</span><span class="quando">${porExtenso(n.data)}</span></div>
<div class="texto"><h2>${n.pagina ? `<a class="titulo-link" href="/noticias/${n.id}/">${esc(n.titulo)}</a>` : esc(n.titulo)}</h2><p>${esc(n.resumo)}</p>${n.agora ? `<p class="agora"><b>O que fazer agora</b>${esc(n.agora)}</p>` : ""}${n.pagina ? `<a class="le-mais" href="/noticias/${n.id}/">Ler a notícia completa</a>` : `<a class="fonte" href="${esc(n.url)}" rel="noopener">Fonte: ${esc(n.fonte)}</a>`}</div></article>`;
  }).join("\n");
  const painel = `<div class="painel" role="group" aria-label="Escolher região e estado" hidden><div>${Object.keys(REGIOES).map((r) => `<button type="button" data-regiao-nome="${r}">${r}</button>`).join("")}</div>${Object.entries(REGIOES).map(([r, e]) => `<div data-estados="${r}" hidden><button type="button" class="toda">Toda a região ${r}</button>${Object.entries(e).map(([uf, nome]) => `<button type="button" data-uf="${uf}">${nome}</button>`).join("")}</div>`).join("")}</div>`;
  const chip = (t, nome) => `<button type="button" class="chip" data-tema="${t}" aria-pressed="${t === ""}">${nome}</button>`;
  const corpo = `<div class="cont">
<div class="titulo-pagina"><h1>Notícias de vestibulares</h1></div>
<div class="filtros"><div class="chips">${chip("", "Todas")}${chip("enem", "ENEM")}<button type="button" class="chip" id="por-regiao" aria-expanded="false" aria-pressed="false">Por região ▾</button>${chip("medicina", "Medicina")}${chip("militares", "Militares")}${painel}</div>
<div class="busca"><svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="#1F2A44" stroke-width="2"><circle cx="8.5" cy="8.5" r="6"/><path d="M13 13l5 5"/></svg><input id="busca" type="search" aria-label="Buscar nas notícias" placeholder="Buscar nas notícias"></div></div>
<div class="colunas"><div class="principal" aria-live="polite">${itens}<p class="vazio" hidden></p></div>
<aside class="lado"><section><h2>Próximas datas</h2><ul class="datas">${datas.map((d) => `<li data-data="${d.data}"><b>${d.data.slice(8)}/${d.data.slice(5, 7)}</b><span>${esc(d.texto)}</span></li>`).join("")}</ul></section>
<section><h2>Para estudar</h2><a class="lista" href="/provas/enem/2026/"><strong>Provas resolvidas</strong><span>ENEM 2026, questão por questão.</span></a><a class="lista" href="/blog/"><strong>Blog</strong><span>Um assunto de cada vez.</span></a></section></aside></div></div>`;
  escrever("index.html", pagina({ titulo: "Notícias de vestibulares · Prof. Mário Jonas", descricao: "Notícias de vestibulares de todo o país, provas resolvidas e blog de Matemática do Prof. Mário Jonas.", atual: "", corpo, js: ["noticias.js"] }));
}

// ---------- páginas de notícias ----------
function noticias() {
  const dir = path.join(SRC, "dados", "noticias");
  if (!fs.existsSync(dir)) return;
  for (const f of fs.readdirSync(dir).filter((x) => x.endsWith(".json"))) {
    const n = JSON.parse(fs.readFileSync(path.join(dir, f), "utf8"));
    escrever(`noticias/${n.id}/index.html`, pagina({ titulo: `${n.titulo} · Prof. Mário Jonas`, descricao: n.lide.replace(/\*\*/g, ""), atual: "", corpo: noticia(n), css: ["noticia.css"] }));
  }
}

// ---------- blog por assunto ----------
function blog() {
  // cada assunto abre ao toque; só um fica aberto por vez
  const assunto = (nome, unidade, itens) => `<details class="assunto" name="assunto"><summary><h3>${nome}</h3><small>${itens.length} ${unidade}</small></summary><ol>${itens.map(([url, t]) => `<li><a href="${url}">${t}</a></li>`).join("")}</ol></details>`;
  const areas = ler("blog.json");
  const corpo = `<div class="cont"><div class="titulo-pagina"><h1>Blog</h1><p>Escolha um assunto.</p></div>
${areas.map((a) => `<section class="area"><h2>${a.area}</h2><div class="grupos">${a.posts.map((p) => {
    const serie = SERIES.find((s) => s.slug === p.slug);
    if (serie && !serie.parcial) return assunto(serie.nome, serie.posts.length > 1 ? "posts" : "post", serie.posts.map((x) => [`/posts/${x.slug}/`, x.titulo]));
    const html = fs.readFileSync(path.join(SRC, "posts", p.slug, "index.html"), "utf8");
    const titulos = Object.fromEntries([...html.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => [m[1], m[2]]));
    for (const [id] of p.partes) if (!titulos[id] && !html.includes(`id="${id}"`)) throw new Error(`blog.json: ${p.slug} não tem #${id}`);
    const novos = serie ? serie.posts.map((x) => [`/posts/${x.slug}/`, x.titulo]) : [];
    return assunto(p.titulo, serie ? "itens" : "partes", [...novos, ...p.partes.map(([id, nome]) => [`/posts/${p.slug}/#${id}`, nome])]);
  }).join("")}</div></section>`).join("")}</div>`;
  escrever("blog/index.html", pagina({ titulo: "Blog · Prof. Mário Jonas", descricao: "Posts de Matemática por assunto, com exemplos resolvidos e exercícios com dicas.", atual: "Blog", corpo }));
}

// ---------- artigos em folha única ----------
function artigos() {
  for (const serie of SERIES) {
    if (!serie.parcial) escrever(`posts/${serie.slug}/index.html`, pagina({ titulo: `${serie.nome} · Prof. Mário Jonas`, descricao: serie.abertura, atual: "Blog", corpo: indiceDaSerie(serie), css: ["artigo.css"] }));
    serie.posts.forEach((a, i) => escrever(`posts/${a.slug}/index.html`, pagina({ titulo: `${a.titulo} · Prof. Mário Jonas`, descricao: `${a.titulo}: definição, demonstração, exemplos resolvidos e exercícios com dicas.`, atual: "Blog", corpo: artigo(serie, i), css: ["artigo.css"], js: ["artigo.js"], math: true })));
  }
}

// MathML do banco → LaTeX da própria fórmula, para o KaTeX compor como no resto do site
// número e "R$" não se partem em duas linhas
const juntos = (t) => t.replace(/R\$ (?=\d)/g, "R$$\u00a0").replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0");
const doBanco = (html) => juntos(html).replace(/<math([^>]*)>[\s\S]*?<annotation encoding="application\/x-tex">([\s\S]*?)<\/annotation>[\s\S]*?<\/math>/g, (_, atr, t) => {
  const tex = t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#(\d+);/g, (_, n) => String.fromCharCode(n)).replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCharCode(parseInt(n, 16))).replace(/&amp;/g, "&")
    // o banco marca com caixa o termo que se cancela (o Word não aceita risco); no site, risco de mesmo tamanho
    .replace(/\\boxed\{([^{}]*)\}/g, (_, x) => `\\cancel{${x.startsWith("-") ? x : "\\phantom{-}" + x}}`);
  return /display="block"/.test(atr) ? `<div class="conta">\\[${tex}\\]</div>` : `\\(${tex}\\)`;
});

// ---------- provas resolvidas ----------
// cadernos do 2º dia: nome, número do caderno no Inep
const CORES = [["azul", "Azul", 7], ["amarelo", "Amarelo", 5], ["cinza", "Cinza", 6], ["verde", "Verde", 8]];
const inep = (tipo, cd) => `https://download.inep.gov.br/enem/provas_e_gabaritos/2026_${tipo}_impresso_D2_CD${cd}.pdf`;

function gradeDaProva(p, base) {
  const cad = ler("enem-2026-cadernos.json");
  const abas = CORES.map(([id, nome], i) => `<button type="button" data-cor="${id}" aria-pressed="${i === 0}">${nome}</button>`).join("");
  const itens = p.questoes.map((q) => {
    const nums = [q.n, ...cad[q.n]];
    const anulada = q.gabarito === "anulada";
    return `<li ${CORES.map(([id], i) => `data-${id}="${nums[i]}"`).join(" ")}><a href="${base}questao-${q.n}/"><span class="linha"><b>${q.n}</b>${anulada ? "" : `<em hidden>${q.gabarito}</em>`}</span><span>${esc(anulada ? "Anulada pelo Inep" : q.tema)}</span></a></li>`;
  }).join("");
  const docs = [["PV", "Provas", "Prova"], ["GB", "Gabaritos", "Gabarito"]].map(([tipo, titulo, um]) => `<div class="docs"><h2>${titulo}</h2>${CORES.map(([id, nome, cd]) => `<a class="doc ${id}" href="${inep(tipo, cd)}" target="_blank" rel="noopener">${um} ${nome.toLowerCase()}</a>`).join("")}</div>`).join("");
  return `<div class="prova-indice">
<p class="rotulo">Qual é a cor do seu caderno?</p>
<div class="abas" role="group" aria-label="Cor do caderno">${abas}</div>
<div class="quadro" data-cor="azul">
<div class="controle"><label><input type="checkbox" id="ver-gabarito"> Mostrar gabarito</label></div>
<ul class="grade-q">${itens}</ul>
</div>
<section class="documentos" aria-label="Documentos oficiais do Inep"><div class="colunas">${docs}</div><p>Arquivos oficiais do Inep.</p></section>
</div>`;
}

function provas() {
  const p = ler("enem-2026.json");
  const base = "/provas/enem/2026/";
  const desc = "Questões de Matemática de provas de vestibular resolvidas passo a passo pelo Prof. Mário Jonas.";
  escrever("provas/index.html", pagina({ titulo: "Provas resolvidas · Prof. Mário Jonas", descricao: desc, atual: "Provas resolvidas",
    corpo: `<div class="cont"><div class="titulo-pagina"><h1>Provas resolvidas</h1><p>Escolha a prova e o ano. Depois, a questão.</p></div><h2>ENEM</h2><div class="opcoes"><a class="bt" href="${base}">2026</a></div></div>` }));
  escrever("provas/enem/index.html", pagina({ titulo: "ENEM resolvido · Prof. Mário Jonas", descricao: desc, atual: "Provas resolvidas",
    corpo: `<div class="cont"><div class="titulo-pagina"><h1>ENEM</h1><p>Escolha o ano.</p></div><div class="opcoes"><a class="bt" href="${base}">2026</a></div></div>` }));
  escrever("provas/enem/2026/index.html", pagina({ titulo: "ENEM 2026 resolvido: Matemática · Prof. Mário Jonas", descricao: desc, atual: "Provas resolvidas", css: ["prova.css"], js: ["prova.js"],
    corpo: `<div class="cont"><div class="titulo-pagina"><h1>ENEM 2026, Matemática</h1><p>2º dia. Escolha a cor do caderno e clique na questão para ver a resolução.</p></div>
${gradeDaProva(p, base)}</div>` }));
  const cad = ler("enem-2026-cadernos.json");
  p.questoes.forEach((q, i) => {
    const nums = [q.n, ...cad[q.n]];
    const anterior = p.questoes[i - 1], proxima = p.questoes[i + 1];
    const alts = q.alternativas.map((a, k) => `<li${"ABCDE"[k] === q.gabarito ? ' class="gab"' : ""}>${doBanco(a)}</li>`).join("");
    const resolucao = q.revisao
      ? `<p>Gabarito: <strong>${q.gabarito}</strong>. A explicação passo a passo desta questão está em revisão.</p>`
      : doBanco(q.resolucao).replace(/^(\s*<p>)\s*<strong>Resolução\.<\/strong>\s*/, "$1");  // o título da caixa já diz "Resolução"
    const corpo = `<article class="folha">
<div class="timbre"><img src="/assets/marca/logo_cor.svg" alt="Prof. Mário Jonas"><span>ENEM 2026, questão ${q.n}</span></div>
<div class="barra"><a class="bt" href="${base}">Todas as questões</a></div>
<h1>ENEM 2026, questão ${q.n}</h1>
<p class="nota">${esc(q.area)}: ${esc(q.tema.toLowerCase())}. Matemática.</p>
<p class="nas-cores" ${CORES.map(([id], k) => `data-${id}="${nums[k]}"`).join(" ")}>${CORES.map(([id, nome], k) => `<span data-c="${id}">${nome} ${nums[k]}</span>`).join("")}</p>
<section class="caixa"><h2>Enunciado</h2>${doBanco(q.enunciado)}<ul class="alternativas">${alts}</ul></section>
<section class="caixa"><h2>Resolução</h2>${resolucao}</section>
<p class="assina">Resolução: Prof. Mário Jonas, profmariojonas.com.br</p>
<div class="barra">${anterior ? `<a class="bt" href="${base}questao-${anterior.n}/">Questão ${anterior.n}</a>` : "<span></span>"}${proxima ? `<a class="bt" href="${base}questao-${proxima.n}/">Questão ${proxima.n}</a>` : ""}</div>
</article>`;
    escrever(`provas/enem/2026/questao-${q.n}/index.html`, pagina({ titulo: `ENEM 2026, questão ${q.n} resolvida · Prof. Mário Jonas`, descricao: `Questão ${q.n} de Matemática do ENEM 2026 resolvida passo a passo.`, atual: "Provas resolvidas", corpo, css: ["prova.css"], js: ["artigo.js", "prova.js"], math: true }));
  });
}

function copiar(de, para) {
  fs.mkdirSync(para, { recursive: true });
  for (const nome of fs.readdirSync(de)) {
    const a = path.join(de, nome), b = path.join(para, nome);
    if (fs.statSync(a).isDirectory()) { if (a !== path.join(SRC, "dados")) copiar(a, b); continue; }
    if (nome.endsWith(".html")) escrever(path.relative(SRC, a), fs.readFileSync(a, "utf8"));
    else if (nome.startsWith("simulador") && nome.endsWith(".js")) fs.writeFileSync(b, pb(fs.readFileSync(a, "utf8")));
    else fs.copyFileSync(a, b);
  }
}

fs.rmSync(DIST, { recursive: true, force: true });
copiar(SRC, DIST);
// fontes da marca
const F = path.join(DIST, "assets/fontes");
for (const [fam, pesos] of [["archivo", ["500-normal", "700-normal", "800-normal"]], ["literata", ["400-normal", "400-italic", "700-normal"]], ["caladea", ["400-normal", "400-italic", "700-normal"]], ["carlito", ["400-normal", "700-normal"]]])
  for (const w of pesos) fs.copyFileSync(path.join(__dirname, "node_modules/@fontsource", fam, "files", `${fam}-latin-${w}.woff2`), path.join(F, `${fam}-latin-${w}.woff2`));
inicio();
noticias();
blog();
artigos();
provas();
// CSS e fontes do KaTeX servidos pelo próprio site
const K = path.join(__dirname, "node_modules/katex/dist");
fs.mkdirSync(path.join(DIST, "assets/katex/fonts"), { recursive: true });
fs.copyFileSync(path.join(K, "katex.min.css"), path.join(DIST, "assets/katex/katex.min.css"));
fs.copyFileSync(path.join(K, "katex.min.js"), path.join(DIST, "assets/katex/katex.min.js"));
for (const f of fs.readdirSync(path.join(K, "fonts")).filter((f) => f.endsWith(".woff2")))
  fs.copyFileSync(path.join(K, "fonts", f), path.join(DIST, "assets/katex/fonts", f));
// cabeçalhos de segurança (o Cloudflare Pages lê dist/_headers)
fs.writeFileSync(path.join(DIST, "_headers"), `/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self' data:; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
`);
console.log("Site montado em dist/");
