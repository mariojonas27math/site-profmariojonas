// Simulador de fatoração por áreas: quadrado de lado x mais faixa de largura k.
(function () {
  const sx = document.getElementById("fat-x"), sk = document.getElementById("fat-k");
  const svg = document.getElementById("fat-svg"), out = document.getElementById("fat-out");
  if (!sx || !sk || !svg) return;
  const ox = document.getElementById("fat-ox"), ok = document.getElementById("fat-ok");
  const txt = (x, y, s) => `<text x="${x}" y="${y}" font-family="Caveat,cursive" font-weight="600" font-size="20" fill="#2B59C3" stroke="none" text-anchor="middle">${s}</text>`;
  function desenha() {
    const x = +sx.value, k = +sk.value;
    ox.textContent = x; ok.textContent = k;
    const u = Math.min(260 / (x + k), 130 / x), A = x * u, K = k * u, x0 = (320 - A - K) / 2, y0 = 30;
    let h = `<rect x="${x0}" y="${y0}" width="${A}" height="${A}" fill="#FFF1C9"/><rect x="${x0 + A}" y="${y0}" width="${K}" height="${A}" fill="#DCEBFA"/>`;
    h += txt(x0 + A / 2, y0 - 8, `x = ${x}`) + txt(x0 + A + K / 2, y0 - 8, `k = ${k}`);
    h += txt(x0 + (A + K) / 2, y0 + A + 24, `áreas: ${x * x} + ${k * x} = ${x * x + k * x}`);
    svg.innerHTML = h;
    const t = `\\begin{aligned} x^2 + kx &= ${x}^2 + ${k} \\cdot ${x} = ${x * x + k * x} \\\\ x(x+k) &= ${x} \\cdot (${x}+${k}) = ${x * (x + k)} \\end{aligned}`;
    if (window.katex) window.katex.render(t, out, { displayMode: true, throwOnError: false });
  }
  sx.addEventListener("input", desenha);
  sk.addEventListener("input", desenha);
  window.addEventListener("load", desenha);
  desenha();
})();
