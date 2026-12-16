// Cor do caderno: renumera e reordena as questões, mantém a escolha nas páginas seguintes.
(() => {
  const CORES = ["azul", "amarelo", "cinza", "verde"];
  const pedida = new URLSearchParams(location.search).get("cor");
  const comCor = (href, cor) => href.split("?")[0] + (cor === "azul" ? "" : "?cor=" + cor);

  const indice = document.querySelector(".prova-indice");
  if (indice) {
    const lista = indice.querySelector(".grade-q");
    const itens = [...lista.children];
    const gab = indice.querySelector("#ver-gabarito");
    let cor = CORES.includes(pedida) ? pedida : "azul";
    const mostrar = () => {
      indice.querySelectorAll(".abas button").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cor === cor));
      indice.querySelector(".quadro").dataset.cor = cor;
      itens.sort((a, b) => a.dataset[cor] - b.dataset[cor]).forEach((li) => {
        const a = li.querySelector("a"), em = li.querySelector("em");
        li.querySelector("b").textContent = li.dataset[cor];
        a.setAttribute("href", comCor(a.getAttribute("href"), cor));
        if (em) em.hidden = !gab.checked;
        lista.appendChild(li);
      });
      history.replaceState(null, "", comCor(location.pathname, cor));
    };
    indice.querySelectorAll(".abas button").forEach((b) => b.addEventListener("click", () => { cor = b.dataset.cor; mostrar(); }));
    gab.addEventListener("change", mostrar);
    mostrar();
    return;
  }

  // página de uma questão aberta por outra cor
  const nas = document.querySelector(".nas-cores");
  if (!nas || pedida === "azul" || !CORES.includes(pedida)) return;
  const n = nas.dataset[pedida];
  nas.querySelector(`[data-c="${pedida}"]`).classList.add("sua");
  document.querySelectorAll(".folha h1, .timbre span").forEach((e) => { e.textContent = `ENEM 2026, questão ${n} (caderno ${pedida})`; });
  // anterior e próxima seguem a ordem do caderno escolhido
  fetch("../").then((r) => r.text()).then((html) => {
    const lis = [...new DOMParser().parseFromString(html, "text/html").querySelectorAll(".grade-q li")].sort((a, b) => a.dataset[pedida] - b.dataset[pedida]);
    const i = lis.findIndex((li) => li.dataset[pedida] === n);
    const barras = document.querySelectorAll(".folha .barra");
    barras[0].querySelector("a").href = "../?cor=" + pedida;
    const fim = barras[barras.length - 1];
    const bt = (li) => li ? `<a class="bt" href="${comCor(li.querySelector("a").getAttribute("href"), pedida)}">Questão ${li.dataset[pedida]}</a>` : "<span></span>";
    fim.innerHTML = bt(lis[i - 1]) + bt(lis[i + 1]);
  });
})();
