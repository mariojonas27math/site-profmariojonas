// Conta larga demais para a tela: diminui a letra (até 68%); só depois disso rola de lado.
function ajustar() {
  document.querySelectorAll(".artigo .conta, .caixa .conta").forEach((c) => {
    const k = c.querySelector(".katex");
    if (!k || !c.offsetWidth) return;
    k.style.fontSize = "";
    if (c.scrollWidth > c.clientWidth + 1) {
      const base = parseFloat(getComputedStyle(k).fontSize);
      k.style.fontSize = base * Math.max(0.68, (c.clientWidth - 4) / c.scrollWidth) + "px";
    }
  });
}
window.addEventListener("load", ajustar);
window.addEventListener("resize", ajustar);
if (document.fonts) document.fonts.ready.then(ajustar);

// Exercícios do artigo: alternativa certa abre a resolução; errada pede o raciocínio; até 3 dicas.
document.querySelectorAll(".q").forEach((q) => {
  const certa = q.dataset.certa;
  const ops = q.querySelectorAll(".op");
  const dicas = q.querySelectorAll(".dica");
  const pedir = q.querySelector(".pedir");
  const ver = q.querySelector(".ver");
  const resol = q.querySelector(".resol");
  const erro = q.querySelector(".msg.erro");
  const certo = q.querySelector(".msg.certo");
  let n = 0;
  const abrir = () => { resol.hidden = false; ver.hidden = true; ajustar(); };
  ops.forEach((b) => b.addEventListener("click", () => {
    const ok = b.dataset.l === certa;
    ops.forEach((x) => x.classList.remove("errada"));
    b.classList.add(ok ? "certa" : "errada");
    const t = q.querySelector(`template[data-k="${b.dataset.r}"]`);
    if (!ok && t) erro.innerHTML = "Ainda não. " + t.innerHTML;
    erro.hidden = ok; certo.hidden = !ok;
    if (ok) { ops.forEach((x) => (x.disabled = true)); pedir.hidden = true; abrir(); }
  }));
  pedir.addEventListener("click", () => {
    if (n < dicas.length) dicas[n++].hidden = false;
    if (n === dicas.length) pedir.hidden = true;
  });
  ver.addEventListener("click", abrir);
});

// texto justificado: fórmula longa no meio da frase vai para uma linha própria, centralizada
(function () {
  function soltar() {
    document.querySelectorAll(".artigo p .katex, .artigo .enun .katex").forEach(function (k) {
      if (k.closest(".conta, .formula, .solta, .op")) return;
      var caixa = k.closest("p, .enun");
      if (!caixa.clientWidth) return;
      var alvo = k;
      // o molde embrulha a fórmula e a pontuação num span sem quebra
      while (alvo.parentNode !== caixa && (alvo.parentNode.childNodes.length === 1 || alvo.parentNode.style.whiteSpace === "nowrap")) alvo = alvo.parentNode;
      // vai para a linha própria se for larga, ou se for média e tiver quebrado a linha (deixaria buracos)
      var caixaK = k.getBoundingClientRect(), parte = caixaK.width / caixa.clientWidth, quebrou = false, antes = alvo.previousSibling;
      if (antes && antes.nodeType === 3 && antes.textContent.trim()) {
        var r = document.createRange(), fim = antes.textContent.replace(/\s+$/, "").length;
        r.setStart(antes, fim - 1); r.setEnd(antes, fim);
        quebrou = r.getBoundingClientRect().bottom <= caixaK.top + 4;
      }
      if (parte < 0.42 && !(quebrou && parte > 0.28)) return;
      var fim = alvo !== k && alvo.lastChild;
      if (fim && fim.nodeType === 3) fim.textContent = fim.textContent.replace(/^\s*[.,;:]\s*/, "");
      var depois = alvo.nextSibling;
      // fórmula em destaque não leva ponto
      if (depois && depois.nodeType === 3) depois.textContent = depois.textContent.replace(/^\s*[.,;:]\s*/, "");
      var s = document.createElement("span");
      s.className = "solta";
      alvo.parentNode.insertBefore(s, alvo);
      s.appendChild(alvo);
    });
  }
  function agendar() { setTimeout(soltar, 0); }
  if (document.fonts) document.fonts.ready.then(soltar); else agendar();
  window.addEventListener("load", agendar);
  document.addEventListener("click", agendar);
  document.addEventListener("toggle", agendar, true);
})();
