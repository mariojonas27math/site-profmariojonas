// Exercício com tutor: errou → pergunta como pensou; "Travei" → uma dica por vez (até 3);
// acertou → mostra a resolução ao lado. Depois da 3ª dica aparece "Prefiro ver a resolução".
document.querySelectorAll(".exercicio").forEach((ex) => {
  const certa = ex.dataset.certa;
  const retorno = ex.querySelector(".retorno");
  const alts = ex.querySelectorAll(".alt");
  const fechada = ex.querySelector(".fechada");
  const aberta = ex.querySelector("[data-aberta]");
  const ver = ex.querySelector('[data-acao="ver"]');
  const totalDicas = ex.querySelectorAll("template[data-dica]").length;
  let dica = 0;

  const falar = (sel, quem) => {
    const t = ex.querySelector(`template[${sel}]`);
    retorno.innerHTML = `<span class="quem">${quem}</span>`;
    retorno.append(t.content.cloneNode(true));
  };
  const abrir = () => { fechada.hidden = true; aberta.hidden = false; };

  alts.forEach((b) => b.addEventListener("click", () => {
    const letra = b.dataset.alt;
    if (letra === certa) {
      alts.forEach((x) => (x.disabled = true));
      b.classList.add("certa");
      falar(`data-tutor="${letra}"`, "Acertou");
      abrir();
    } else {
      b.classList.add("errada");
      falar(`data-tutor="${letra}"`, "Pergunta do professor");
    }
  }));

  ex.querySelector('[data-acao="dica"]').addEventListener("click", () => {
    if (dica < totalDicas) dica++;
    falar(`data-dica="${dica}"`, `Dica ${dica} de ${totalDicas}`);
    if (dica === totalDicas) ver.hidden = false;
  });
  ver.addEventListener("click", abrir);

  ex.querySelector('[data-acao="recomecar"]').addEventListener("click", () => {
    dica = 0;
    retorno.innerHTML = "";
    alts.forEach((x) => { x.disabled = false; x.classList.remove("certa", "errada"); });
    fechada.hidden = false; aberta.hidden = true; ver.hidden = true;
  });
});
