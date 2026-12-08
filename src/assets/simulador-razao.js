// Simulador de razão: fichas azuis e amarelas, razão original e simplificada.
(function () {
  const sa = document.getElementById("raz-a"), sb = document.getElementById("raz-b");
  const svg = document.getElementById("raz-svg"), out = document.getElementById("raz-out");
  if (!sa || !sb || !svg) return;
  const oa = document.getElementById("raz-oa"), ob = document.getElementById("raz-ob");
  const mdc = (x, y) => (y ? mdc(y, x % y) : x);
  const frac = (p, q) => {
    const g = mdc(p, q);
    return `\\frac{${p}}{${q}}` + (g > 1 ? ` = \\frac{${p / g}}{${q / g}}` : "");
  };
  function desenha() {
    const a = +sa.value, b = +sb.value, n = a + b, w = 312 / n;
    oa.textContent = a; ob.textContent = b;
    let h = "";
    for (let i = 0; i < n; i++) h += `<rect x="${4 + i * w}" y="8" width="${w}" height="44" fill="${i < a ? "#9CC3EE" : "#FFE08A"}"/>`;
    svg.innerHTML = h;
    const t = `\\begin{aligned} \\frac{\\text{azuis}}{\\text{amarelas}} &= ${frac(a, b)} \\\\[6pt] \\frac{\\text{azuis}}{\\text{total}} &= ${frac(a, n)} \\end{aligned}`;
    if (window.katex) window.katex.render(t, out, { displayMode: true, throwOnError: false });
  }
  sa.addEventListener("input", desenha);
  sb.addEventListener("input", desenha);
  window.addEventListener("load", desenha);
})();
