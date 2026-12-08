// Simulador: parábola y = (x - r)(x - s) e suas raízes.
(function () {
  const sr = document.getElementById("par-r"), ss = document.getElementById("par-s");
  const svg = document.getElementById("par-svg"), out = document.getElementById("par-out");
  if (!sr || !ss || !svg) return;
  const or = document.getElementById("par-or"), os = document.getElementById("par-os");
  const X = (x) => 160 + x * 20, Y = (y) => 130 - y * 3.5;
  const fator = (v) => (v === 0 ? "x" : v > 0 ? `(x-${v})` : `(x+${-v})`);
  const termo = (k, v) => {
    if (k === 0) return "";
    const n = Math.abs(k);
    return (k > 0 ? " + " : " - ") + (v && n === 1 ? "" : n) + v;
  };
  function desenha() {
    const r = +sr.value, s = +ss.value;
    or.textContent = r; os.textContent = s;
    let h = "";
    for (let i = -7; i <= 7; i++) h += `<path d="M${X(i)} 126v8"/>`;
    h += '<path d="M10 130H310 M160 8V252"/>';
    const pts = [];
    for (let i = -80; i <= 80; i++) {
      const x = i / 10, px = X(x), py = Y((x - r) * (x - s));
      if (px >= 10 && px <= 310 && py >= 8 && py <= 252) pts.push(`${px},${py.toFixed(1)}`);
    }
    h += `<polyline points="${pts.join(" ")}" stroke="#2B59C3" stroke-width="3"/>`;
    for (const v of new Set([r, s])) h += `<circle cx="${X(v)}" cy="130" r="5" fill="#F6C3A0"/><text x="${X(v)}" y="150" font-family="Caveat,cursive" font-weight="600" font-size="22" fill="#2B59C3" stroke="none" text-anchor="middle">${v}</text>`;
    svg.innerHTML = h;
    const prod = r === s ? (r === 0 ? "x^2" : `${fator(r)}^2`) : fator(r) + fator(s);
    const poli = "x^2" + termo(-(r + s), "x") + termo(r * s, "");
    const sol = r === s ? `\\{${r}\\}` : `\\{${Math.min(r, s)},\\ ${Math.max(r, s)}\\}`;
    const t = `\\begin{aligned} y &= ${prod} \\\\ &= ${poli} \\\\ S &= ${sol} \\end{aligned}`;
    if (window.katex) window.katex.render(t, out, { displayMode: true, throwOnError: false });
  }
  sr.addEventListener("input", desenha);
  ss.addEventListener("input", desenha);
  window.addEventListener("load", desenha);
})();
