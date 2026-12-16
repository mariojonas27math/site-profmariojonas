// Monta a página de uma notícia a partir de src/dados/noticias/<id>.json.
// A notícia é escrita com palavras do site; a fonte oficial entra como referência no fim.
const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const esc = (t) => String(t).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const rico = (t) => esc(t).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
const completa = (d) => { const [a, m, dia] = d.split("-").map(Number); return `${dia} de ${MESES[m - 1]} de ${a}`; };

function tabela(t) {
  const cab = t.cab.map((c, i) => `<th scope="col"${i === t.destaque ? ' class="dest"' : ""}>${esc(c)}</th>`).join("");
  const linhas = t.linhas.map((l) => `<tr>${l.map((c, i) => {
    const cls = i === t.destaque ? ' class="dest"' : "";
    return i === 0 ? `<th scope="row">${rico(c)}</th>` : `<td${cls}>${rico(c)}</td>`;
  }).join("")}</tr>`).join("");
  return `<div class="tab-rolagem"><table class="tab-noticia${t.destaque ? " pesos" : ""}"><thead><tr>${cab}</tr></thead><tbody>${linhas}</tbody></table></div>`;
}

function secao(s) {
  return `<section class="secao" id="${s.id}"><h2>${esc(s.titulo)}</h2>
${(s.paragrafos || []).map((p) => `<p>${rico(p)}</p>`).join("\n")}
${s.lista ? `<ul class="passos">${s.lista.map((i) => `<li>${rico(i)}</li>`).join("")}</ul>` : ""}
${s.tabela ? tabela(s.tabela) : ""}
${(s.depois || []).map((p) => `<p>${rico(p)}</p>`).join("\n")}
</section>`;
}

function noticia(n) {
  const indice = n.secoes.map((s) => `<a href="#${s.id}">${esc(s.titulo)}</a>`).join("") + `<a href="#documentos">Edital e documentos</a>`;
  return `<article class="materia">
<div class="cont-materia">
<p class="trilha"><a href="/">Notícias</a> › ${esc(n.orgao)}</p>
<p class="meta"><span class="orgao">${esc(n.orgao)}</span><span>${completa(n.data)}</span></p>
<h1>${esc(n.titulo)}</h1>
${n.atualizado ? `<p class="atualizado"><b>Atualizado em ${completa(n.atualizado.data)}.</b> ${rico(n.atualizado.texto)}</p>` : ""}
<p class="lide">${rico(n.lide)}</p>
${n.acessos ? `<div class="acessos"><p class="acessos-t">Direto no site oficial</p>${n.acessos.map((a) => `<a class="acesso" href="${esc(a.url)}" rel="noopener"><strong>${esc(a.texto)}</strong><span>${esc(a.desc)}</span></a>`).join("")}</div>` : ""}
<section class="resumo" aria-labelledby="em-resumo"><h2 id="em-resumo">O que você precisa saber</h2><ul>${n.resumo.map((r) => `<li>${rico(r)}</li>`).join("")}</ul></section>
<nav class="nesta" aria-label="Nesta notícia"><b>Nesta notícia</b>${indice}</nav>
${n.secoes.map(secao).join("\n")}
<section class="secao" id="documentos"><h2>Edital e documentos oficiais</h2>
<p>Os documentos ficam no site oficial, onde o edital e os avisos são atualizados. Baixe sempre por lá, para ter a versão mais recente.</p>
<ul class="docs">${n.documentos.map((d) => `<li><a href="${esc(d.url)}" rel="noopener"><strong>${esc(d.nome)}</strong><span>${esc(d.desc)}</span></a></li>`).join("")}</ul></section>
<aside class="referencia"><b>Fonte e referência</b>
<p>Texto escrito pelo Prof. Mário Jonas com base em <a href="${esc(n.fonte.url)}" rel="noopener">${esc(n.fonte.nome)}</a>, conferido em ${completa(n.conferido)}. Datas e regras podem ser alteradas por avisos da organizadora: confirme sempre no site oficial.</p></aside>
<p class="voltar"><a class="bt" href="/">Todas as notícias</a></p>
</div></article>`;
}
module.exports = { noticia };
