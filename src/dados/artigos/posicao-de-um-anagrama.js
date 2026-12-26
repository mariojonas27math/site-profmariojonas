const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const conta = (e, d) => al([[e, d]]);
// vagas desenhadas, com a quantidade de opções em cada uma e o que ela representa embaixo
const vagas = (lista) => `<div class="vagas${lista.length > 3 ? " muitas" : ""}">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
// fila: texto é um objeto; lista é um bloco de objetos que ficam juntos
const fila = (itens) => `<div class="fila">${itens.map((x) => Array.isArray(x) ? `<i class="bloco">${x.join(" ")}</i>` : `<i>${x}</i>`).join("")}</div>`;
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const posicoes = (ns) => vagas(ns.map((n, i) => [n, `${i + 1}ª`]));
const lugares = (ns, rot) => vagas(ns.map((n, i) => [n, rot[i]]));

const lista = (grupos) => `<div class="lista-perm">${grupos.map((t) => fila(t.split(""))).join("")}</div>`;
const F = (k) => Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a * b, 1);
const ord = ["1ª", "2ª", "3ª", "4ª", "5ª", "6ª"];
const num = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
// quadro: letras já fixadas e, nas posições livres, quantas opções restam
const quadro = (fixas, n) => vagas(ord.slice(0, n).map((rot, i) => [i < fixas.length ? fixas[i] : n - i, rot]));
const soma = (v) => al(v.length > 1 ? [["S", v.join(" + ")], ["", num(v.reduce((a, b) => a + b, 0))]] : [["S", num(v[0])]]);

// contagem posição a posição, para letras distintas
function etapas(palavra) {
  const letras = palavra.split(""), n = letras.length;
  let livres = [...letras].sort();
  const q = [], parciais = [];
  const passos = [];
  letras.forEach((l, i) => {
    const antes = livres.filter((x) => x < l);
    if (i < n - 1) q.push(antes.length);
    if (antes.length) {
      const k = n - i - 1, v = antes.length * F(k);
      parciais.push(v);
      const prefixos = antes.map((x) => palavra.slice(0, i) + x);
      passos.push([`Contar as que começam por ${prefixos.length > 1 ? prefixos.slice(0, -1).join(", ") + " ou " + prefixos.at(-1) : prefixos[0]}`,
        p(antes.length > 1 ? "Cada um desses começos permite a mesma quantidade de palavras. Para o primeiro deles:" : "Fixamos esse começo e preenchemos as posições livres:")
        + quadro((palavra.slice(0, i) + antes[0]).split(""), n)
        + al([[`${antes.length} \\cdot ${k}!`, `${antes.length} \\cdot ${F(k)}`], ["", num(v)]])]);
    }
    livres = livres.filter((x) => x !== l);
  });
  const total = parciais.reduce((a, b) => a + b, 0);
  passos.push(["Somar e localizar", al([["S", parciais.join(" + ") || "0"], ["", num(total)]]) + al([["P", `${num(total)} + 1`], ["", num(total + 1)]])]);
  return { passos, q, pos: total + 1 };
}
// a mesma contagem escrita como regra, com todo o desenvolvimento
function regra(palavra) {
  const { q, pos } = etapas(palavra), n = palavra.length;
  const linhas = [q.map((x, i) => `${x} \\cdot ${n - 1 - i}!`), q.map((x, i) => `${x} \\cdot ${F(n - 1 - i)}`), q.map((x, i) => `${x * F(n - 1 - i)}`)]
    .map((t, k) => {
      const v = [...t, "1"], inicio = k ? "&= " : "P &= ";
      return inicio + v.join(" + ");
    });
  return bloco(`\\begin{aligned}${[...linhas, `&= ${num(pos)}`].join("\\\\[8pt]")}\\end{aligned}`);
}
// caminho inverso: da posição para a palavra
function inverso(conjunto, posicao) {
  let livres = conjunto.split("").sort(), resto = posicao - 1, palavra = "";
  const n = livres.length;
  const passos = [["Contar quantas palavras vêm antes", al([["S", `${posicao} - 1`], ["", `${resto}`]])]];
  for (let k = n - 1; k >= 1; k--) {
    const q = Math.floor(resto / F(k)), r2 = resto - q * F(k), l = livres[q];
    passos.push([`Descobrir a ${ord[n - 1 - k]} letra`,
      p(`Há ${m(`${k}! = ${F(k)}`)} ${F(k) > 1 ? "palavras" : "palavra"} para cada letra. As letras livres, em ordem, são ${livres.join(", ")}.`)
      + al([[`${resto}`, `${q} \\cdot ${F(k)} + ${r2}`]])
      + p(q === 0 ? `Nenhum bloco é ultrapassado: a letra é a primeira da lista, ${l}.` : `Ultrapassamos ${q} ${q > 1 ? "blocos" : "bloco"}: a letra é a seguinte na lista, ${l}.`)]);
    palavra += l; resto = r2; livres = livres.filter((x) => x !== l);
  }
  palavra += livres[0];
  passos[passos.length - 1][1] += p(`A letra que sobra, ${livres[0]}, completa a palavra.`);
  return { passos, palavra };
}

const junta = (l) => l.length > 1 ? l.slice(0, -1).join(", ") + " e " + l.at(-1) : l[0];
const vezes = (letras) => [...new Set(letras)].map((x) => [x, letras.filter((y) => y === x).length]).filter(([, k]) => k > 1);
// quantas palavras se formam com as letras que sobram (permutação com repetição)
function bloco_(sobram) {
  const k = sobram.length, rep = vezes(sobram), den = rep.reduce((a, [, r]) => a * F(r), 1), v = F(k) / den;
  const texto = (k > 1 ? `Sobram as letras ${junta(sobram)}. ` : `Sobra a letra ${sobram[0]}. `)
    + (rep.length ? `Como ${junta(rep.map(([x, r]) => `a letra ${x} aparece ${r} vezes`))}, dividimos por ${rep.map(([, r]) => m(`${r}!`)).join(" e por ")}:` : k > 1 ? "Elas são diferentes, então permutamos:" : "Há uma única maneira de completar:");
  const linhas = rep.length
    ? [["N", frac(`${k}!`, rep.map(([, r]) => `${r}!`).join(r` \cdot `))], ["", frac(`${F(k)}`, `${den}`)], ["", `${v}`]]
    : k > 1 ? [["N", `${k}!`], ["", `${v}`]] : [["N", "1!"], ["", "1"]];
  return { v, html: p(texto) + al(linhas) };
}
function etapasRep(palavra) {
  const n = palavra.length, passos = [], parciais = [];
  let livres = palavra.split("").sort();
  // um passo para cada posição; a última já fica determinada
  palavra.slice(0, -1).split("").forEach((l, i) => {
    const fixo = palavra.slice(0, i);
    const antes = [...new Set(livres.filter((x) => x < l))];
    let html = p((fixo ? `Já fixamos ${fixo}. ` : "") + `As letras livres são ${junta(livres)}. Na ${ord[i]} posição de ${palavra} está ${l}.`
      + (antes.length ? ` Antes de ${l} ${antes.length > 1 ? "vêm" : "vem"} ${junta(antes)}.` : ` Nenhuma letra livre vem antes de ${l}. Então não há palavras para contar nesta posição, e fixamos ${l}.`));
    const valores = [];
    antes.forEach((x) => {
      const sobram = [...livres]; sobram.splice(sobram.indexOf(x), 1);
      const b = bloco_(sobram);
      html += p(`<b>Palavras começadas por ${fixo + x}.</b>`) + b.html;
      valores.push(b.v); parciais.push(b.v);
    });
    if (antes.length > 1) html += p("Juntamos os blocos desta posição:") + al([["T", valores.join(" + ")], ["", `${valores.reduce((a, b) => a + b, 0)}`]]);
    passos.push([`Analisar a ${ord[i]} letra`, html]);
    livres.splice(livres.indexOf(l), 1);
  });
  const total = parciais.reduce((a, b) => a + b, 0);
  passos.push(["Somar e localizar", p(`Somamos todas as palavras que vêm antes de ${palavra}:`) + al([["S", parciais.join(" + ")], ["", `${total}`]]) + p("A própria palavra ocupa o lugar seguinte:") + al([["P", `${total} + 1`], ["", `${total + 1}`]])]);
  return { passos, pos: total + 1 };
}
const carro = etapasRep("CARRO"), papai = etapasRep("PAPAI"), casa = etapasRep("CASA"), banana = etapasRep("BANANA");

const fuv = etapas("FUVEST"), enem = etapas("75913"), inv = inverso("FUVEST", 500);
const curto = (palavra) => etapas(palavra).passos;

module.exports = {
  slug: "posicao-de-um-anagrama", titulo: "Posição de um anagrama",
  chamada: "Como descobrir o lugar de uma palavra em ordem alfabética sem escrever a lista.",
  abertura: "<b>Desafio:</b> escrevemos todos os anagramas da palavra FUVEST em ordem alfabética. Em que posição aparece a própria palavra FUVEST?",
  definicao: p("Um <b>anagrama</b> é uma reorganização das letras de uma palavra, com ou sem significado.")
    + p("Em <b>ordem alfabética</b>, comparamos a 1ª letra de duas palavras. Se ela for a mesma, comparamos a 2ª, e assim por diante. A <b>posição</b> de uma palavra é o seu número de ordem na lista.")
    + p("Com algarismos distintos, a ordem crescente dos números funciona do mesmo modo."),
  antes: { enun: "Quantos anagramas de FUVEST começam pela letra E?", conta: quadro(["E"], 6) + al([["5!", r`5 \cdot 4 \cdot 3 \cdot 2 \cdot 1`], ["", "120"]]), fim: "Portanto, há 120 anagramas começados por E." },
  rotulo: "Definição", rotuloDemo: "Construção",
  demonstracao: p("Começamos com uma palavra pequena: MAT, a abreviação de Matemática. As suas letras, em ordem alfabética, são A, M e T. A lista dos 6 anagramas é:")
    + `<div class="lista-perm uma">${["AMT", "ATM", "MAT", "MTA", "TAM", "TMA"].map((t) => fila(t.split(""))).join("")}</div>`
    + p("A palavra MAT é a 3ª da lista. Podemos chegar a esse número sem escrever a lista, contando apenas as palavras que vêm <b>antes</b> dela.")
    + p("Primeiro, vêm as começadas por A, pois A é a única letra que vem antes de M:") + quadro(["A"], 3) + al([["2!", "2"]])
    + p("Depois, fixamos M e analisamos a 2ª letra. Em MAT, ela é A, e nenhuma letra livre vem antes de A. Então não há palavras para contar nesta posição, nem na última, que já fica determinada.")
    + p("São 2 palavras antes de MAT. Portanto, a sua posição é:") + al([["P", "2 + 1"], ["", "3"]])
    + p("Agora, com 4 letras, em que posição está MORA? As letras em ordem são A, M, O e R.")
    + p(`<b>1ª letra.</b> Antes de M vem A. Fixamos A e permutamos as outras 3 letras:`) + quadro(["A"], 4) + al([["3!", "6"]])
    + p(`<b>2ª letra.</b> Já temos M. Antes de O, a letra livre é A:`) + quadro(["M", "A"], 4) + al([["2!", "2"]])
    + p(`<b>3ª letra.</b> Já temos MO. Antes de R, a letra livre é A:`) + quadro(["M", "O", "A"], 4) + al([["1!", "1"]])
    + p("Somamos as palavras que vêm antes e contamos a própria MORA:") + al([["P", "3! + 2! + 1! + 1"], ["", "6 + 2 + 1 + 1"], ["", "10"]])
    + p(`Observe o padrão. Em uma palavra com ${m("n")} letras distintas, seja ${m("q_1")} a quantidade de letras livres que vêm antes da 1ª letra, ${m("q_2")} a quantidade que vem antes da 2ª letra, e assim por diante. Então a posição ${m("P")} é dada por:`)
    + caixa(r`\begin{aligned}P = {} & q_1 \cdot (n-1)! + q_2 \cdot (n-2)! + \cdots \\ & + q_{n-1} \cdot 1! + 1\end{aligned}`),
  atencao: "A soma conta as palavras que vêm <b>antes</b>. Para obter a posição, falta somar 1, que é a própria palavra. Em cada etapa, conte somente as letras que ainda não foram usadas.",
  exemplos: [
    { enun: "Escrevendo os anagramas de FUVEST em ordem alfabética, em que posição aparece a palavra FUVEST?",
      intro: "As letras em ordem são E, F, S, T, U e V. Contamos, posição por posição, as palavras que vêm antes.",
      passos: [...fuv.passos, ["Conferir pela regra", p("As quantidades de letras livres que vêm antes são 1, 3, 3, 0 e 0.") + regra("FUVEST")]],
      fim: `FUVEST ocupa a ${fuv.pos}ª posição.`,
      agora: { enun: "Na mesma lista, em que posição aparece TESVUF?", intro: "As quantidades de letras livres que vêm antes são 3, 0, 1, 2 e 1.", conta: regra("TESVUF"), fim: "TESVUF ocupa a 372ª posição." } },
    { enun: "Na mesma lista, qual é a palavra que ocupa a 500ª posição?",
      intro: "Fazemos o caminho inverso: descobrimos quantos blocos inteiros são ultrapassados em cada posição.",
      passos: inv.passos, fim: `a palavra é ${inv.palavra}.`,
      agora: { enun: "Qual palavra ocupa a 300ª posição?", intro: "Há 299 palavras antes dela. Dividimos pelos fatoriais, um de cada vez:", conta: al([["299", r`2 \cdot 120 + 59`], ["59", r`2 \cdot 24 + 11`], ["11", r`1 \cdot 6 + 5`], ["5", r`2 \cdot 2 + 1`], ["1", r`1 \cdot 1 + 0`]]) + p("Os quocientes 2, 2, 1, 2 e 1 indicam quantas letras livres saltamos: S, T, F, V e U. Sobra E."), fim: "a palavra é STFVUE." } },
    { enun: "(ENEM 2011, adaptado) Candidatos receberam números de 5 algarismos distintos, todos ímpares, e serão chamados em ordem crescente. Em que posição será chamado quem recebeu o número 75 913?",
      intro: "Os algarismos disponíveis, em ordem, são 1, 3, 5, 7 e 9.",
      passos: [...enem.passos, ["Conferir pela regra", p("As quantidades de algarismos livres que vêm antes são 3, 2, 2 e 0.") + regra("75913")]],
      fim: `será o ${enem.pos}º a ser chamado.`,
      agora: { enun: "Nas mesmas condições, em que posição será chamado quem recebeu o número 53 179?", intro: "As quantidades de algarismos livres que vêm antes são 2, 1, 0 e 0.", conta: regra("53179"), fim: "será o 55º a ser chamado." } },
    { enun: "Em que posição aparece CARRO entre os anagramas dessa palavra, em ordem alfabética?",
      intro: "A palavra tem duas letras R, e isso pede dois cuidados. Primeiro: em cada posição, contamos cada letra diferente <b>uma única vez</b>, pois trocar um R pelo outro não cria palavra nova. Segundo: quando sobram letras repetidas, o bloco é contado por permutação com repetição. Vamos analisar CARRO letra por letra, da esquerda para a direita.",
      passos: carro.passos, fim: `CARRO ocupa a ${carro.pos}ª posição.`,
      agora: { enun: "Em que posição aparece PAPAI entre os seus anagramas?", intro: "Analisamos letra por letra. Há duas letras A e duas letras P.", conta: papai.passos.map(([t, h]) => p(`<b>${t}.</b>`) + h).join(""), fim: `PAPAI ocupa a ${papai.pos}ª posição.` } },
  ],
  exercicios: [
    { enun: "Em ordem alfabética, a posição de PATO entre os seus anagramas é", alts: ["12", "13", "14", "15", "19"], certa: "C",
      retorno: ["Depois do primeiro bloco, continue contando nas outras letras.", "Falta contar a própria palavra.", null, "Confira quantas letras livres vêm antes em cada posição.", "Antes de P há apenas duas letras."],
      dicas: ["Coloque as letras em ordem.", "Conte as palavras começadas por A e por O.", `Depois de P e A, veja o que vem antes de T.`], intro: "As letras em ordem são A, O, P e T.", passos: curto("PATO"), fim: "PATO ocupa a 14ª posição." },
    { enun: "Os números de 4 algarismos distintos formados com 1, 2, 3 e 4 são escritos em ordem crescente. A posição de 4 231 é", alts: ["21", "22", "23", "24", "28"], certa: "B",
      retorno: ["Falta contar o próprio número.", null, "Confira o último bloco.", "Esse é o total de números, e 4 231 não é o maior.", "A posição não pode passar do total de números."],
      dicas: ["Conte primeiro os começados por 1, 2 e 3.", "Depois de 4, veja os que têm 1 na segunda posição.", `Some ${m("3 \\cdot 3!")} aos demais blocos.`], intro: "Contamos os números menores.", passos: curto("4231"), fim: "4 231 ocupa a 22ª posição." },
    { enun: "Entre os anagramas de LIVRO em ordem alfabética, o que ocupa a 50ª posição é", alts: ["LVROI", "OILRV", "OIRLV", "OILVR", "RILOV"], certa: "D",
      retorno: ["Comece descobrindo quantos blocos de 24 são ultrapassados.", "Essa é a palavra anterior.", "Confira o bloco da 3ª letra.", null, "Dois blocos ultrapassados levam à terceira letra da lista."],
      dicas: ["As letras em ordem são I, L, O, R e V.", "Há 49 palavras antes.", `Comece por ${m("49 = 2 \\cdot 24 + 1")}.`], intro: "Fazemos o caminho inverso.", passos: inverso("LIVRO", 50).passos, fim: "a palavra é OILVR." },
    { enun: "Os números de 5 algarismos distintos formados com 2, 3, 4, 6 e 8 são escritos em ordem crescente. A posição de 64 283 é", alts: ["86", "87", "88", "96", "97"], certa: "A",
      retorno: [null, "Some 1 uma única vez.", "Conte somente os algarismos ainda não usados.", "Confira quantos algarismos vêm antes de 6.", "Antes de 6 há três algarismos disponíveis."],
      dicas: ["Comece pelos números iniciados por 2, 3 e 4.", "Depois de 6, veja o que vem antes de 4.", `Comece com ${m("3 \\cdot 4!")}.`], intro: "Contamos os números menores.", passos: curto("64283"), fim: "64 283 ocupa a 86ª posição." },
    { enun: "Em ordem alfabética, a posição de CASA entre os seus anagramas é", alts: ["4", "5", "6", "7", "8"], certa: "E",
      retorno: ["Comece pelas palavras iniciadas por A.", "Com uma letra A fixada, restam três letras diferentes.", "Há palavras começadas por C antes de CASA.", "Falta contar a própria palavra.", null],
      dicas: ["As letras em ordem são A, A, C e S.", "Conte as palavras começadas por A.", "Depois, procure a palavra começada por CAA."], intro: "Há duas letras A, que contamos uma única vez em cada posição. Analisamos CASA letra por letra.", passos: casa.passos, fim: "CASA ocupa a 8ª posição." },
    { enun: "<b>Desafio.</b> Em ordem alfabética, a posição de BANANA entre os seus anagramas é", alts: ["31", "34", "35", "36", "60"], certa: "C",
      retorno: ["Depois das começadas por A, ainda há palavras começadas por B antes de BANANA.", "Falta contar a própria palavra.", null, "Confira os blocos começados por BA.", "Esse é o total de anagramas."],
      dicas: ["As letras em ordem são A, A, A, B, N e N.", `Começando por A, sobram A, A, B, N e N.`, "Depois, procure as começadas por BAAA e por BANAA."], intro: "Há três letras A e duas letras N. Em cada posição, contamos cada letra diferente uma única vez. Analisamos BANANA letra por letra.", passos: banana.passos, fim: "BANANA ocupa a 35ª posição." },
  ],
};
