// Simulador da fórmula de Euclides: escolha m e n e veja a terna (b, c, a), a conferência e se é primitiva.
(function () {
  const sm = document.getElementById("sm"), sn = document.getElementById("sn");
  const svg = document.getElementById("ter-svg"), out = document.getElementById("ter-out");
  if (!sm || !sn || !svg) return;
  const om = document.getElementById("om"), on = document.getElementById("on");
  const INK = "#1F2A44";
  const mdc = (x, y) => (y ? mdc(y, x % y) : x);
  const txt = (x, y, s, fs, anchor) => `<text x="${x}" y="${y}" font-family="Caveat,cursive" font-weight="600" font-size="${fs}" fill="#2B59C3" text-anchor="${anchor || "middle"}">${s}</text>`;
  function tex(t) {
    if (window.katex) window.katex.render(t, out, { displayMode: true, throwOnError: false });
    else out.textContent = t;
  }
  function desenha() {
    const m = +sm.value;
    sn.max = m - 1;
    if (+sn.value > m - 1) sn.value = m - 1;
    const n = +sn.value;
    om.textContent = m; on.textContent = n;
    const b = m * m - n * n, c = 2 * m * n, a = m * m + n * n;
    // triângulo: A (ângulo reto) em baixo à esquerda, cateto b vertical, cateto c horizontal
    const W = 320, H = 210, sc = Math.min(210 / c, 140 / b), ox = 70, base = 175;
    const vb = b * sc, hc = c * sc, mk = Math.min(14, vb * 0.4, hc * 0.4);
    const L = Math.hypot(vb, hc), nx = vb / L, ny = -hc / L;
    let h = `<path d="M${ox} ${base} L${ox} ${base - vb} L${ox + hc} ${base} Z" fill="#DCEBFA" stroke="${INK}" stroke-width="2.5" stroke-linejoin="round"/>`;
    h += `<path d="M${ox} ${base - mk} H${ox + mk} V${base}" fill="none" stroke="${INK}" stroke-width="2"/>`;
    h += txt(ox - 10, base - vb / 2 + 8, `b = ${b}`, 24, "end");
    h += txt(ox + hc / 2, base + 30, `c = ${c}`, 24);
    h += txt(ox + hc / 2 + nx * 26, base - vb / 2 + ny * 26 + 6, `a = ${a}`, 24);
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    svg.innerHTML = h;
    const g = mdc(mdc(b, c), a);
    let t = `\\begin{aligned} b &= m^2 - n^2 = ${m}^2 - ${n}^2 = ${b} \\\\ c &= 2mn = 2 \\cdot ${m} \\cdot ${n} = ${c} \\\\ a &= m^2 + n^2 = ${m}^2 + ${n}^2 = ${a} \\end{aligned}`;
    t += `\\\\[8pt] \\begin{aligned} b^2 + c^2 &= ${b}^2 + ${c}^2 = ${b * b} + ${c * c} = ${b * b + c * c} \\\\ a^2 &= ${a}^2 = ${a * a} \\end{aligned}`;
    t += `\\\\[8pt] \\mathrm{MDC}(${b},\\ ${c},\\ ${a}) = ${g}` + (g === 1 ? `\\quad \\text{terna primitiva}` : `\\quad \\text{terna não primitiva}`);
    if (g > 1) t += `\\\\[2pt] (${b},\\ ${c},\\ ${a}) = ${g} \\cdot (${b / g},\\ ${c / g},\\ ${a / g})`;
    tex(t);
  }
  sm.addEventListener("input", desenha);
  sn.addEventListener("input", desenha);
  window.addEventListener("load", desenha);
  desenha();
})();
