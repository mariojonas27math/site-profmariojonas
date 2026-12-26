// Monta os artigos do blog no layout de folha única (um assunto por página).
// O conteúdo de cada post fica em src/dados/artigos/; a série define a ordem.
const ESTUDA = "https://estuda.profmariojonas.com.br";
const ROMANOS = ["I", "II", "III", "IV", "V", "VI"];
const LETRAS = "ABCDE";
const limpo = (t) => t.replace(/\\\(|\\\)/g, "").replace(/<[^>]+>/g, "");

const passos = (lista) => lista.map(([titulo, corpo], i) =>
  `<p class="passo"><span class="rom">${ROMANOS[i]}</span><b>${titulo}</b></p>${corpo}`).join("");

const exemplo = (e, i) => `<section class="exemplo-a"><div class="enun"><b class="lab">Exemplo ${i + 1}.</b> ${e.enun}</div>${e.intro ? `<p><b class="lab">Resolução.</b> ${e.intro}</p>` : ""}${passos(e.passos)}<p>Portanto, ${e.fim}</p>${e.agora ? `<div class="agora"><p><b class="lab">Agora você.</b> ${e.agora.enun}</p><p class="nota">Resolva no caderno antes de conferir.</p><details><summary>Conferir a resolução</summary><p><b class="lab">Resolução.</b> ${e.agora.intro}</p>${e.agora.conta}<p>Portanto, ${e.agora.fim}</p></details></div>` : ""}</section>`;

const exercicio = (q, i) => {
  if (q.alts.length !== 5 || !LETRAS.includes(q.certa) || q.dicas.length !== 3) throw new Error(`exercício ${i + 1} incompleto`);
  return `<section class="q" data-certa="${q.certa}" id="exercicio-${i + 1}"><span class="num">${i + 1}</span><div class="q-corpo">
<div class="enun">${q.enun}</div>
<div class="ops" role="group" aria-label="Alternativas">${q.alts.map((a, k) => `<button type="button" class="op" data-l="${LETRAS[k]}"${q.retorno ? ` data-r="${k}"` : ""}>(${LETRAS[k]}) ${a}</button>`).join("")}</div>
${q.retorno ? q.retorno.map((t, k) => t ? `<template data-k="${k}">${t}</template>` : "").join("") : ""}
${q.dicas.map((d) => `<p class="dica" hidden>${d}</p>`).join("")}
<p class="msg erro" role="status" hidden>Ainda não. Como você chegou nesse resultado?</p><p class="msg certo" role="status" hidden>Isso!</p>
<div class="botoes"><button type="button" class="pedir">Quero uma dica</button><button type="button" class="ver">Ver resolução</button></div>
<div class="resol" hidden>${q.intro ? `<p><b class="lab">Resolução.</b> ${q.intro}</p>` : ""}${passos(q.passos)}<p>Portanto, ${q.fim}</p><p class="alt-final"><b>Alternativa ${q.certa}</b></p></div>
</div></section>`;
};

function artigo(serie, i) {
  const a = serie.posts[i];
  const secoes = [["definicao", a.rotulo || "Definição"], ["demonstracao", a.rotuloDemo || "Demonstração"], a.geometria && ["geometria", "Interpretação geométrica"],
    ["exemplos", "Exemplos"], ["atencao", "Atenção"], a.curiosidade && ["curiosidade", "Curiosidade"], ["exercicios", "Exercícios"]].filter(Boolean);
  // no fim do post: um caminho só, anterior e próximo da série (sem dar a volta)
  const vizinho = (p, classe, rotulo) => p ? `<a class="${classe}" href="/posts/${p.slug}/"><span>${rotulo}</span><b>${p.titulo}</b></a>` : "";
  return `<div class="cont artigo-grade">
<aside class="artigo-lado">
<nav aria-label="Neste post"><b>Neste post</b>${secoes.map(([id, n]) => `<a href="#${id}">${n}</a>`).join("")}</nav>
<nav class="serie" aria-label="Série"><b>Série: ${serie.nome.toLowerCase()}</b><ol>${serie.posts.map((p, k) => `<li><a href="/posts/${p.slug}/"${k === i ? ' aria-current="page"' : ""}>${p.titulo}</a></li>`).join("")}</ol></nav>
</aside>
<article class="artigo">
<details class="onde"><summary><b>${serie.nome}</b><small>${serie.parcial ? `parte ${i + 1}` : `${i + 1} de ${serie.posts.length}`}</small></summary><nav aria-label="Posts da série"><ol>${serie.posts.map((p, k) => `<li><a href="/posts/${p.slug}/"${k === i ? ' aria-current="page"' : ""}>${p.titulo}</a></li>`).join("")}</ol><a class="todos" href="/blog/">Todos os assuntos</a></nav></details>
<nav class="caminho" aria-label="Caminho"><a href="/blog/">Blog</a> &gt; ${serie.area} &gt; <a href="/posts/${serie.slug}/">${serie.nome}</a></nav>
<h1>${a.titulo}</h1>
<p>${a.abertura}</p>
<section class="molde" id="definicao"><span class="selo"><svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true"><circle cx="9" cy="9" r="9" fill="#F08C3A"/><path d="M7 5l6 4-6 4z" fill="#fff"/></svg>${a.rotulo || "Definição"}</span>${a.definicao}</section>
${a.antes ? `<section class="antes"><p><b class="lab">Antes de começar.</b> ${a.antes.enun}</p><details><summary>Conferir</summary>${a.antes.conta}<p>${a.antes.fim}</p></details></section>` : ""}
<section id="demonstracao"><h2 class="lab">${a.rotuloDemo || "Demonstração"}.</h2>${a.demonstracao}</section>
${a.geometria ? `<section id="geometria"><h2 class="lab">Interpretação geométrica.</h2>${a.geometria}</section>` : ""}
<div id="exemplos">${exemplo(a.exemplos[0], 0)}</div>
<p class="aten" id="atencao"><b>Atenção:</b> ${a.atencao}</p>
${a.exemplos.slice(1).map((e, k) => exemplo(e, k + 1)).join("")}
${a.curiosidade ? `<section id="curiosidade"><h2 class="lab">Curiosidade.</h2>${a.curiosidade}</section>` : ""}
<h2 class="sec" id="exercicios">Exercícios</h2>
${a.exercicios.map(exercicio).join("")}
<p class="fecho-estuda">Para estudar com o tutor e o banco de questões, conheça o <a href="${ESTUDA}"><b>Estuda</b></a>.</p>
${serie.posts.length > 1 ? `<h2 class="sec continue">Continue a série</h2>
<nav class="vizinhos" aria-label="Continue a série">${vizinho(serie.posts[i + 1], "prox", "Próximo")}${vizinho(serie.posts[i - 1], "ant", "Anterior")}</nav>` : ""}
</article></div>`;
}

// página da série: mantém no ar o endereço do post antigo
function indiceDaSerie(serie) {
  return `<div class="cont artigo-grade so-folha"><article class="artigo">
<nav class="caminho" aria-label="Caminho"><a href="/blog/">Blog</a> &gt; ${serie.area}</nav>
<h1>${serie.nome}</h1>
<p>${serie.abertura}</p>
<div class="proximos">${serie.posts.map((p) => `<a href="/posts/${p.slug}/"><b>${p.titulo}</b><span>${p.chamada}</span></a>`).join("")}</div>
</article></div>`;
}

module.exports = { artigo, indiceDaSerie, limpo };
