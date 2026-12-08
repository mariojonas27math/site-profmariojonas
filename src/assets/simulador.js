// Simulador do Teorema de Pitágoras: um quadrado sobre cada lado do triângulo retângulo.
(function () {
  const svg = document.getElementById("sim-svg");
  if (!svg) return;
  const sb = document.getElementById("sb"), sc = document.getElementById("sc");
  const ob = document.getElementById("ob"), oc = document.getElementById("oc");
  const out = document.getElementById("sim-out");
  const INK = "#1F2A44";
  const poly = (pts, fill) => `<polygon points="${pts.map((p) => p.join(",")).join(" ")}" fill="${fill}" stroke="${INK}" stroke-width="${sw}" stroke-linejoin="round"/>`;
  let sw = 1;
  const label = (x, y, s, fs, fill) => `<text x="${x}" y="${y}" font-family="Caveat,cursive" font-weight="600" font-size="${fs}" fill="${fill || "#2B59C3"}" text-anchor="middle">${s}</text>`;

  function simplifica(n) {
    let k = 1, r = n;
    for (let d = 2; d * d <= r; d++) while (r % (d * d) === 0) { r /= d * d; k *= d; }
    return [k, r];
  }
  function tex(t) {
    if (window.katex) window.katex.render(t, out, { displayMode: true, throwOnError: false });
    else out.textContent = t;
  }

  function desenha() {
    const b = +sb.value, c = +sc.value;
    ob.textContent = b; oc.textContent = c;
    // A (ângulo reto) = (0,0); B = (c,0); C = (0,-b). Quadrados para fora do triângulo.
    const A = [0, 0], B = [c, 0], C = [0, -b];
    const sqB = [A, C, [-b, -b], [-b, 0]];            // sobre o cateto b (AC)
    const sqC = [A, B, [c, c], [0, c]];               // sobre o cateto c (AB)
    const sqA = [B, C, [b, -b - c], [b + c, -c]];     // sobre a hipotenusa a (BC)
    const xs = [...sqB, ...sqC, ...sqA].map((p) => p[0]), ys = [...sqB, ...sqC, ...sqA].map((p) => p[1]);
    const minx = Math.min(...xs), maxx = Math.max(...xs), miny = Math.min(...ys), maxy = Math.max(...ys);
    const lado = Math.max(maxx - minx, maxy - miny), pad = lado * 0.06;
    const cx = (minx + maxx) / 2, cy = (miny + maxy) / 2, S = lado + 2 * pad;
    svg.setAttribute("viewBox", `${cx - S / 2} ${cy - S / 2} ${S} ${S}`);
    sw = S / 150;
    const fs = S / 14;
    const centro = (q) => [(q[0][0] + q[2][0]) / 2, (q[0][1] + q[2][1]) / 2];
    const txtq = (q, s) => { const m = centro(q); return label(m[0], m[1] + fs * 0.3, s, fs); };
    let h = poly(sqB, "#FFF1C9") + poly(sqC, "#DDF1E6") + poly(sqA, "#FCE3D3");
    h += poly([A, B, C], "#DCEBFA");
    const m = Math.min(b, c) * 0.28;
    h += `<polyline points="0,${-m} ${m},${-m} ${m},0" fill="none" stroke="${INK}" stroke-width="${sw}"/>`;
    h += txtq(sqB, `b² = ${b * b}`) + txtq(sqC, `c² = ${c * c}`) + txtq(sqA, `a² = ${b * b + c * c}`);
    svg.innerHTML = h;

    const s = b * b + c * c, r = Math.round(Math.sqrt(s));
    let t = `\\begin{aligned} a^2 &= b^2 + c^2 \\\\ &= ${b}^2 + ${c}^2 \\\\ &= ${b * b} + ${c * c} \\\\ &= ${s} \\end{aligned}`;
    if (r * r === s) t += `\\\\[6pt] a = \\sqrt{${s}} = ${r} \\\\[4pt] \\text{terna pitagórica: } ${b},\\ ${c},\\ ${r}`;
    else {
      const [k, rad] = simplifica(s), aprox = Math.sqrt(s).toFixed(2).replace(".", "{,}");
      t += k > 1 ? `\\\\[6pt] a = \\sqrt{${s}} = ${k}\\sqrt{${rad}} \\approx ${aprox}` : `\\\\[6pt] a = \\sqrt{${s}} \\approx ${aprox}`;
    }
    tex(t);
  }
  sb.addEventListener("input", desenha);
  sc.addEventListener("input", desenha);
  window.addEventListener("load", desenha);
  desenha();
})();
