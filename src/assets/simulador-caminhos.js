// Simulador de caminhos: cada quadradinho é um trajeto completo (um caminho de cada trecho).
(function () {
  const ids = ["a", "b", "c", "d"].map((k) => document.getElementById("cam-" + k));
  const svg = document.getElementById("cam-svg"), out = document.getElementById("cam-out");
  if (ids.some((x) => !x) || !svg) return;
  const os = ["a", "b", "c", "d"].map((k) => document.getElementById("cam-o" + k));
  function bloco(x0, y0, linhas, colunas, cor, rotulo) {
    const t = 14;
    let h = "";
    for (let i = 0; i < linhas; i++) for (let j = 0; j < colunas; j++)
      h += `<rect x="${x0 + j * (t + 3)}" y="${y0 + i * (t + 3)}" width="${t}" height="${t}" rx="3" fill="${cor}"/>`;
    h += `<text x="${x0}" y="${y0 - 6}" font-family="Lexend" font-size="11" fill="#1F2A44" stroke="none">${rotulo}</text>`;
    return h;
  }
  function desenha() {
    const [a, b, c, d] = ids.map((x) => +x.value);
    os.forEach((o, i) => (o.textContent = [a, b, c, d][i]));
    svg.innerHTML = bloco(8, 22, a, b, "#FFE08A", "pelo mercado") + bloco(176, 22, c, d, "#9CC3EE", "pela escola");
    const p = a * b, q = c * d;
    const t = `${a}\\cdot${b} + ${c}\\cdot${d} = ${p} + ${q} = ${p + q}`;
    if (window.katex) window.katex.render(t, out, { displayMode: true, throwOnError: false });
  }
  ids.forEach((x) => x.addEventListener("input", desenha));
  window.addEventListener("load", desenha);
})();
