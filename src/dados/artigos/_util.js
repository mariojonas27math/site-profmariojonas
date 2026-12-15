// Atalhos para escrever os artigos. Matemática em LaTeX: \( ... \) no texto, al([...]) nas contas alinhadas.
const m = (t) => `\\(${t}\\)`;
const bloco = (t) => `<div class="conta">\\[${t}\\]</div>`;
// linhas [esquerda, direita] alinhadas no "="; esquerda null = continuação da linha de cima
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => e === null ? `&\\phantom{=} ${d}` : `${e} &= ${d}`).join("\\\\[4pt]")}\\end{aligned}`);
const p = (t) => `<p>${t}</p>`;
const fig = (nome, largura, alt) => `<img class="fig" src="/assets/fig/${nome}.svg" style="width:${largura}px" alt="${alt}">`;
module.exports = { m, bloco, al, p, fig };
