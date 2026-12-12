// filtros da página inicial: tema, região/estado e busca
(() => {
  const itens = [...document.querySelectorAll(".noticia")];
  const vazio = document.querySelector(".vazio");
  const painel = document.querySelector(".painel");
  const botaoRegiao = document.getElementById("por-regiao");
  const chips = [...document.querySelectorAll(".chip[data-tema]")];
  const busca = document.getElementById("busca");
  const sem = (t) => t.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  let f = { tipo: "todas", valor: "" };
  let regiao = "Sudeste";

  function aplicar() {
    const q = sem(busca.value.trim());
    const visiveis = itens.filter((n) => {
      let ok = true;
      if (f.tipo === "tema") ok = n.dataset.temas.split(" ").includes(f.valor);
      if (f.tipo === "uf") ok = n.dataset.uf === f.valor;
      if (f.tipo === "regiao") ok = n.dataset.regiao === f.valor;
      ok = ok && (!q || sem(n.textContent + " " + n.dataset.estado).includes(q));
      n.hidden = !ok;
      return ok;
    });
    itens.forEach((n) => n.classList.toggle("manchete", n === visiveis[0]));
    vazio.hidden = visiveis.length > 0;
    vazio.textContent = q ? "Nenhuma notícia encontrada para essa busca." : "Ainda não há notícias aqui.";
    chips.forEach((c) => c.setAttribute("aria-pressed", String(
      (f.tipo === "todas" && c.dataset.tema === "") || (f.tipo === "tema" && c.dataset.tema === f.valor))));
    const lugar = f.tipo === "uf" || f.tipo === "regiao";
    botaoRegiao.setAttribute("aria-pressed", String(lugar));
    botaoRegiao.textContent = (lugar ? f.rotulo : "Por região") + " ▾";
  }
  const fechar = () => { painel.hidden = true; botaoRegiao.setAttribute("aria-expanded", "false"); };
  function escolherRegiao(r) {
    regiao = r;
    painel.querySelectorAll("[data-regiao-nome]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.regiaoNome === r)));
    painel.querySelectorAll("[data-estados]").forEach((d) => (d.hidden = d.dataset.estados !== r));
  }
  chips.forEach((c) => c.addEventListener("click", () => {
    f = c.dataset.tema ? { tipo: "tema", valor: c.dataset.tema } : { tipo: "todas", valor: "" };
    fechar(); aplicar();
  }));
  botaoRegiao.addEventListener("click", () => {
    painel.hidden = !painel.hidden;
    botaoRegiao.setAttribute("aria-expanded", String(!painel.hidden));
  });
  painel.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.regiaoNome) return escolherRegiao(b.dataset.regiaoNome);
    f = b.dataset.uf ? { tipo: "uf", valor: b.dataset.uf, rotulo: b.textContent }
                     : { tipo: "regiao", valor: regiao, rotulo: regiao };
    fechar(); aplicar();
  });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") fechar(); });
  document.addEventListener("click", (e) => { if (!e.target.closest(".chips")) fechar(); });
  busca.addEventListener("input", aplicar);
  escolherRegiao(regiao);
  // datas que já passaram saem sozinhas
  const hoje = new Date().toLocaleDateString("sv-SE", { timeZone: "America/Sao_Paulo" });
  document.querySelectorAll(".datas li").forEach((li) => { if (li.dataset.data < hoje) li.hidden = true; });
  aplicar();
})();
