const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => e === null ? `&\\phantom{=} ${d}` : `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const vagas = (lista) => `<div class="vagas${lista.length > 3 ? " muitas" : ""}">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
const num = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
const txt = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const F = (k) => Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a * b, 1);
const soma = (a) => a.reduce((x, y) => x + y, 0);
const uns = (n) => +"1".repeat(n);
const ORDENS = ["DM", "UM", "C", "D", "U"];
const rotulos = (n) => (n <= 5 ? ORDENS.slice(5 - n) : ["CM", ...ORDENS]);

// números escritos em colunas, como na conta armada
const colunas = (numeros) => {
  const n = numeros[0].length;
  return bloco(`\\begin{array}{${"c".repeat(n)}}${rotulos(n).map((x) => `\\text{${x}}`).join(" & ")} \\\\ \\hline ${numeros.map((x) => x.split("").join(" & ")).join(" \\\\ ")}\\end{array}`);
};
const fila = (itens) => `<div class="fila">${itens.map((x) => `<i>${x}</i>`).join("")}</div>`;
// algarismo fixado em uma ordem e a quantidade de opções nas demais
const fixar = (n, pos, alg) => {
  let livres = n - 1;
  return vagas(rotulos(n).map((rot, i) => (i === pos ? [alg, `${rot}<br>fixo`] : [livres--, rot])));
};
// valor de todas as colunas juntas
const posicional = (c, n) => {
  const pot = Array.from({ length: n }, (_, i) => num(10 ** (n - 1 - i)));
  return al([
    ["S", pot.map((v) => `${num(c)} \\cdot ${v}`).join(" + ")],
    ["", `${num(c)} \\cdot (${pot.join(" + ")})`],
    ["", `${num(c)} \\cdot ${num(uns(n))}`],
    ["", num(c * uns(n))],
  ]);
};
// pela fórmula, com o desenvolvimento completo
const formula = (algs) => {
  const n = algs.length, k = F(n - 1), s = soma(algs);
  return al([
    ["S", `(${n}-1)! \\cdot (${algs.join(" + ")}) \\cdot ${num(uns(n))}`],
    ["", `${n - 1}! \\cdot ${s} \\cdot ${num(uns(n))}`],
    ["", `${k} \\cdot ${s} \\cdot ${num(uns(n))}`],
    ["", `${num(k * s)} \\cdot ${num(uns(n))}`],
    ["", num(k * s * uns(n))],
  ]).replace('class="conta"', 'class="conta linha"');
};
// passos para algarismos distintos, sem zero, todos usados
const passosDistintos = (algs) => {
  const n = algs.length, k = F(n - 1), c = k * soma(algs);
  return [
    ["Contar quantas vezes cada algarismo aparece", p(`Fixamos o algarismo ${algs[0]} nas unidades e preenchemos as outras ${n - 1} ordens:`) + fixar(n, n - 1, algs[0])
      + al([[`${n - 1}!`, `${F(n - 1)}`]]) + p(`O mesmo acontece com todos os algarismos, em todas as ordens. Cada um aparece ${k} vezes em cada coluna.`)],
    ["Somar uma coluna", al([["C", `${k} \\cdot (${algs.join(" + ")})`], ["", `${k} \\cdot ${soma(algs)}`], ["", num(c)]])],
    ["Considerar o valor de cada ordem", posicional(c, n)],
  ];
};

module.exports = {
  slug: "soma-dos-numeros-formados", titulo: "Soma dos números formados",
  chamada: "Como somar todos os números formados com alguns algarismos sem escrever a lista.",
  abertura: "<b>Desafio:</b> formamos todos os números de 5 algarismos distintos com 1, 3, 5, 7 e 9. A soma de todos eles é 6 666 600. Como chegar a esse resultado sem escrever os 120 números?",
  definicao: p("No sistema decimal, o valor de um algarismo depende da <b>ordem</b> que ele ocupa: unidades, dezenas, centenas e assim por diante.")
    + al([["235", r`2 \cdot 100 + 3 \cdot 10 + 5 \cdot 1`]])
    + p("Essa é a ideia que permite somar muitos números de uma vez: somamos <b>coluna por coluna</b> e, depois, consideramos o valor de cada ordem. Nas figuras, U indica as unidades, D as dezenas, C as centenas, UM as unidades de milhar e DM as dezenas de milhar."),
  antes: { enun: "Quantos números de 3 algarismos distintos podemos formar com 2, 3 e 5?", conta: vagas([[3, "C"], [2, "D"], [1, "U"]]) + al([["3!", r`3 \cdot 2 \cdot 1`], ["", "6"]]), fim: "Portanto, podemos formar 6 números." },
  rotulo: "Ideia central", rotuloDemo: "Construção",
  demonstracao: p("<b>Três algarismos.</b> Com 2, 3 e 5, os seis números são poucos. Vamos escrevê-los um embaixo do outro:")
    + colunas(["235", "253", "325", "352", "523", "532"])
    + p("Olhe a coluna das unidades. O 2 aparece 2 vezes, o 3 aparece 2 vezes e o 5 aparece 2 vezes. O mesmo ocorre nas dezenas e nas centenas.")
    + p("Isso não é coincidência. Se fixarmos o 2 nas unidades, sobram o 3 e o 5 para as outras duas ordens:") + fixar(3, 2, 2)
    + al([["2!", r`2 \cdot 1`], ["", "2"]])
    + p("Há, portanto, exatamente 2 números terminados em 2. Vale o mesmo para os terminados em 3 e em 5.")
    + p("<b>Soma de uma coluna.</b> Cada algarismo entra 2 vezes:")
    + al([["C", "2 + 2 + 3 + 3 + 5 + 5"], ["", r`2 \cdot (2 + 3 + 5)`], ["", r`2 \cdot 10`], ["", "20"]])
    + p("<b>Valor de cada ordem.</b> As três colunas têm soma 20. Na coluna das centenas, são 20 centenas; na das dezenas, 20 dezenas; na das unidades, 20 unidades:")
    + posicional(20, 3)
    + p("O número 111 aparece porque as três colunas têm a mesma soma.")
    + p("<b>Quatro algarismos.</b> Com 1, 4, 6 e 7, há 24 números. Não precisamos escrevê-los. Fixamos o 1 nas unidades:")
    + fixar(4, 3, 1) + al([["3!", r`3 \cdot 2 \cdot 1`], ["", "6"]])
    + p("Cada algarismo aparece 6 vezes em cada coluna. A soma de uma coluna é:")
    + al([["C", r`6 \cdot (1 + 4 + 6 + 7)`], ["", r`6 \cdot 18`], ["", "108"]])
    + p("Agora são quatro colunas:") + posicional(108, 4)
    + p("<b>O padrão.</b> Compare os dois casos:")
    + bloco(r`\begin{array}{c|c|c} & \text{3 algarismos} & \text{4 algarismos} \\ \hline \text{repetições} & 2! = 2 & 3! = 6 \\ \text{soma} & 10 & 18 \\ \text{uns} & 111 & 1\,111 \end{array}`)
    + p("A <b>soma dos algarismos</b> depende dos algarismos escolhidos: no primeiro caso ela é 10 e, no segundo, é 18. O que se repete nos dois casos é o processo: contar as repetições, somar uma coluna e considerar o valor de cada ordem.")
    + p(`Com ${m("n")} algarismos, fixado um deles em uma ordem, restam ${m("n - 1")} algarismos para ${m("n - 1")} ordens. Logo, cada algarismo aparece ${m("(n-1)!")} vezes em cada coluna.`)
    + p(`Sejam ${m("a_1, a_2, \\ldots, a_n")} algarismos distintos e diferentes de zero. A soma ${m("S")} de todos os números de ${m("n")} algarismos distintos formados com eles é:`)
    + caixa(r`S = (n-1)! \cdot (a_1 + a_2 + \cdots + a_n) \cdot \underbrace{11\ldots1}_{n \text{ uns}}`),
  atencao: "A fórmula vale quando os algarismos são <b>distintos</b>, <b>diferentes de zero</b> e <b>todos usados</b> em cada número. Com zero, com repetição ou usando apenas alguns algarismos, voltamos à construção das colunas.",
  exemplos: [
    { enun: "(O desafio) Qual é a soma de todos os números de 5 algarismos distintos formados com 1, 3, 5, 7 e 9?",
      intro: "Os cinco algarismos são distintos, nenhum é zero e todos são usados. Construímos a soma pelas colunas.",
      passos: [...passosDistintos([1, 3, 5, 7, 9]), ["Conferir pela fórmula", formula([1, 3, 5, 7, 9])]],
      fim: "a soma é 6 666 600.",
      agora: { enun: "Qual é a soma de todos os números de 6 algarismos distintos formados com 1, 3, 5, 7, 8 e 9?", intro: "Agora há 6 algarismos, e cada um aparece 5! vezes em cada coluna.", conta: formula([1, 3, 5, 7, 8, 9]), fim: "a soma é 439 999 560." } },
    { enun: "Qual é a soma de todos os números de 4 algarismos distintos formados com 0, 1, 2 e 3?",
      intro: "Um número de 4 algarismos não começa por 0. Primeiro somamos todas as sequências, inclusive as começadas por 0, e depois retiramos as que não servem.",
      passos: [
        ["Somar todas as sequências", p("Cada algarismo aparece 3! vezes em cada coluna. O zero não altera a soma:") + al([["T", r`3! \cdot (0 + 1 + 2 + 3) \cdot 1\,111`], ["", r`6 \cdot 6 \cdot 1\,111`], ["", r`39\,996`]])],
        ["Somar as que começam por 0", p("Fixado o 0 na primeira ordem, sobra um número de 3 algarismos formado com 1, 2 e 3:") + vagas([[0, "UM<br>fixo"], [3, "C"], [2, "D"], [1, "U"]]) + al([["Z", r`2! \cdot (1 + 2 + 3) \cdot 111`], ["", r`2 \cdot 6 \cdot 111`], ["", r`1\,332`]])],
        ["Retirar o que não serve", al([["S", "T - Z"], ["", r`39\,996 - 1\,332`], ["", r`38\,664`]])],
      ],
      fim: "a soma é 38 664.",
      agora: { enun: "Qual é a soma de todos os números de 3 algarismos distintos formados com 0, 2 e 4?", intro: "Somamos todas as sequências e retiramos as começadas por 0.", conta: al([["T", r`2! \cdot (0 + 2 + 4) \cdot 111`], ["", r`2 \cdot 6 \cdot 111`], ["", r`1\,332`]]) + al([["Z", r`1! \cdot (2 + 4) \cdot 11`], ["", r`1 \cdot 6 \cdot 11`], ["", "66"]]) + al([["S", r`1\,332 - 66`], ["", r`1\,266`]]), fim: "a soma é 1 266." } },
    { enun: "Qual é a soma de todos os números que se formam reordenando os algarismos 1, 2, 2 e 3?",
      intro: "Agora o algarismo 2 aparece duas vezes. A ideia continua a mesma: descobrir o que há em cada coluna. O que muda é a contagem, porque trocar um 2 pelo outro não cria um número novo. Por isso, os algarismos não aparecem a mesma quantidade de vezes.",
      passos: [
        ["Descobrir quantos números existem", p("São 4 algarismos. Se os quatro fossem diferentes, teríamos 4! = 24 números. Porém, há dois algarismos 2. Quando trocamos um pelo outro, o número continua o mesmo, e cada número foi contado 2! vezes. Então dividimos por 2!:")
          + al([["N", r`\dfrac{4!}{2!}`], ["", r`\dfrac{24}{2}`], ["", "12"]])],
        ["Contar os que terminam em 1", p("Colocamos o 1 nas unidades. Sobram os algarismos 2, 2 e 3 para as outras três ordens. Com eles, formamos apenas estes começos:")
          + fila(["223", "232", "322"]) + p("São 3 números terminados em 1. Pela conta, dividimos por 2! por causa dos dois algarismos 2:") + al([[r`\dfrac{3!}{2!}`, "3"]])],
        ["Contar os que terminam em 2", p("Colocamos <b>um</b> dos algarismos 2 nas unidades. Sobram 1, 2 e 3, que são todos diferentes:")
          + fila(["123", "132", "213", "231", "312", "321"]) + p("São 6 números terminados em 2:") + al([["3!", "6"]])],
        ["Contar os que terminam em 3", p("Colocamos o 3 nas unidades. Sobram 1, 2 e 2:") + fila(["122", "212", "221"])
          + p("São 3 números terminados em 3. Para conferir, somamos as três contagens e obtemos os 12 números:") + al([["N", "3 + 6 + 3"], ["", "12"]])],
        ["Somar uma coluna", p("Na coluna das unidades, há três vezes o 1, seis vezes o 2 e três vezes o 3:")
          + al([["C", r`3 \cdot 1 + 6 \cdot 2 + 3 \cdot 3`], ["", "3 + 12 + 9"], ["", "24"]])
          + p("Podemos fazer as mesmas três contagens fixando o algarismo nas dezenas, nas centenas ou nas unidades de milhar. Então as quatro colunas têm soma 24.")],
        ["Considerar o valor de cada ordem", posicional(24, 4)],
      ],
      fim: "a soma é 26 664.",
      agora: { enun: "Qual é a soma de todos os números que se formam reordenando os algarismos 2, 2 e 5?", intro: "Há dois algarismos 2. Primeiro contamos os números:",
        conta: al([["N", r`\dfrac{3!}{2!}`], ["", r`\dfrac{6}{2}`], ["", "3"]])
          + p("<b>Terminados em 2.</b> Colocamos um 2 nas unidades. Sobram 2 e 5, que formam dois começos:") + fila(["25", "52"])
          + p("<b>Terminados em 5.</b> Colocamos o 5 nas unidades. Sobram 2 e 2, que formam um só começo:") + fila(["22"])
          + p("<b>Soma de uma coluna.</b> Há duas vezes o 2 e uma vez o 5. O mesmo ocorre nas outras ordens:") + al([["C", r`2 \cdot 2 + 1 \cdot 5`], ["", "4 + 5"], ["", "9"]])
          + p("<b>Valor de cada ordem.</b>") + posicional(9, 3),
        fim: "a soma é 999." } },
    { enun: "Qual é a soma de todos os números de 4 algarismos distintos formados com 1, 2, 3, 4 e 5?",
      intro: "Temos 5 algarismos, mas cada número usa apenas 4 deles. A fórmula não se aplica, mas a construção das colunas continua valendo.",
      passos: [
        ["Descobrir quantos números existem", p("Preenchemos as quatro ordens, sem repetir algarismo:") + vagas([[5, "UM"], [4, "C"], [3, "D"], [2, "U"]]) + al([["N", r`5 \cdot 4 \cdot 3 \cdot 2`], ["", "120"]])],
        ["Contar quantas vezes cada algarismo aparece", p("Fixamos o 1 nas unidades. Restam 4 algarismos para as unidades de milhar, 3 para as centenas e 2 para as dezenas:") + vagas([[4, "UM"], [3, "C"], [2, "D"], [1, "U<br>fixo"]])
          + al([[r`4 \cdot 3 \cdot 2`, "24"]]) + p("O mesmo vale para os outros algarismos. Para conferir, os 120 números se dividem igualmente entre os 5 algarismos:") + al([[r`5 \cdot 24`, "120"]])],
        ["Somar uma coluna", al([["C", r`24 \cdot (1 + 2 + 3 + 4 + 5)`], ["", r`24 \cdot 15`], ["", "360"]])],
        ["Considerar o valor de cada ordem", p("As quatro colunas têm a mesma soma:") + posicional(360, 4)],
      ],
      fim: "a soma é 399 960.",
      agora: { enun: "Com os mesmos algarismos, 1, 2, 3, 4 e 5, qual é a soma de todos os números de 3 algarismos distintos?", intro: "Com um algarismo fixado, restam 4 opções para uma ordem e 3 para a outra, ou seja, 12 números.", conta: al([["C", r`12 \cdot (1 + 2 + 3 + 4 + 5)`], ["", r`12 \cdot 15`], ["", "180"]]) + posicional(180, 3), fim: "a soma é 19 980." } },
  ],
  curiosidade: p("Há outra maneira de enxergar o desafio. A média dos algarismos 1, 3, 5, 7 e 9 é 5, e, como cada um deles aparece o mesmo número de vezes em cada coluna, a média dos 120 números formados é 55 555. Assim, a soma é a quantidade de números multiplicada pela média:")
    + al([["S", r`120 \cdot 55\,555`], ["", r`6\,666\,600`]]),
  exercicios: [
    { enun: "A soma de todos os números de 3 algarismos distintos formados com 1, 2 e 3 é", alts: ["666", "1 332", "1 998", "2 664", "3 996"], certa: "B",
      retorno: ["Confira quantas vezes cada algarismo aparece em cada coluna.", null, "Confira a soma dos algarismos.", "Com um algarismo fixado, restam apenas dois para permutar.", "Confira o fator que indica as repetições."],
      dicas: ["Quantos números terminam em 1?", "Some uma coluna.", "As três colunas têm a mesma soma."], intro: "Construímos a soma pelas colunas.", passos: passosDistintos([1, 2, 3]), fim: "a soma é 1 332." },
    { enun: "A soma de todos os números de 4 algarismos distintos formados com 2, 4, 6 e 8 é", alts: ["22 220", "66 660", "99 990", "133 320", "533 280"], certa: "D",
      retorno: ["Cada algarismo aparece mais de uma vez em cada coluna.", "Confira a soma dos algarismos.", "Confira quantas vezes cada algarismo aparece.", null, "Fixado um algarismo, restam três para permutar, e não quatro."],
      dicas: ["Fixe o 2 nas unidades.", "Cada algarismo aparece 3! vezes em cada coluna.", "Multiplique a soma de uma coluna por 1 111."], intro: "Construímos a soma pelas colunas.", passos: passosDistintos([2, 4, 6, 8]), fim: "a soma é 133 320." },
    { enun: "A soma de todos os números de 3 algarismos distintos formados com 0, 1 e 2 é", alts: ["633", "666", "699", "999", "1 332"], certa: "A",
      retorno: [null, "Os números não podem começar por zero.", "O que começa por zero deve ser retirado, e não acrescentado.", "Confira quantos números podem ser formados.", "Confira quantas vezes cada algarismo aparece."],
      dicas: ["Some primeiro todas as sequências.", "Depois, separe as que começam por 0.", "As que começam por 0 são 012 e 021."], intro: "Somamos todas as sequências e retiramos as começadas por 0.",
      passos: [["Somar todas as sequências", al([["T", r`2! \cdot (0 + 1 + 2) \cdot 111`], ["", r`2 \cdot 3 \cdot 111`], ["", "666"]])], ["Somar as que começam por 0", al([["Z", "12 + 21"], ["", "33"]])], ["Retirar o que não serve", al([["S", "666 - 33"], ["", "633"]])]], fim: "a soma é 633." },
    { enun: "A soma de todos os números que se formam reordenando os algarismos de 1 112 é", alts: ["3 333", "4 444", "5 555", "6 666", "33 330"], certa: "C",
      retorno: ["Há quatro números diferentes. Confira a coluna das unidades.", "O 2 também entra na soma de cada coluna.", null, "Confira quantos números têm o 2 nas unidades.", "Os três algarismos 1 são iguais. A fórmula para algarismos distintos não se aplica."],
      dicas: ["Quantos números diferentes existem?", "O 2 pode ocupar quatro ordens.", "Em cada coluna, há três vezes o 1 e uma vez o 2."], intro: "Há quatro números: 1 112, 1 121, 1 211 e 2 111.",
      passos: [["Somar uma coluna", al([["C", r`3 \cdot 1 + 1 \cdot 2`], ["", "5"]])], ["Considerar o valor de cada ordem", posicional(5, 4)]], fim: "a soma é 5 555." },
    { enun: "A <b>média</b> de todos os números de 5 algarismos distintos formados com 1, 3, 5, 7 e 9 é", alts: ["11 111", "33 333", "50 000", "54 321", "55 555"], certa: "E",
      retorno: ["Considere a média dos algarismos.", "Confira a média dos algarismos.", "Os números são formados apenas por algarismos ímpares. Calcule pela soma.", "Divida a soma pela quantidade de números.", null],
      dicas: ["A média é a soma dividida pela quantidade.", "São 120 números.", "A soma foi calculada no desafio."], intro: "Dividimos a soma pela quantidade de números.",
      passos: [["Calcular a soma", formula([1, 3, 5, 7, 9])], ["Dividir pela quantidade", al([["M", r`\dfrac{6\,666\,600}{120}`], ["", r`55\,555`]])]], fim: "a média é 55 555." },
    { enun: "<b>Desafio.</b> A soma de todos os números <b>pares</b> de 4 algarismos distintos formados com 1, 2, 3 e 4 é", alts: ["28 116", "30 000", "31 080", "31 116", "66 660"], certa: "D",
      retorno: ["Confira a soma das colunas das dezenas, centenas e milhares.", "Calcule a soma de cada coluna separadamente.", "Falta somar a coluna das unidades.", null, "Essa é a soma de todos os números, inclusive os ímpares."],
      dicas: ["Nas unidades, só podem aparecer 2 e 4.", "Quantos números pares terminam em 2?", "Nas outras colunas, a soma é diferente da coluna das unidades."], intro: "A coluna das unidades é diferente das demais. Há 6 números terminados em 2 e 6 terminados em 4.",
      passos: [
        ["Somar a coluna das unidades", vagas([[3, "UM"], [2, "C"], [1, "D"], [2, "U<br>2 ou 4"]]) + al([["U", r`6 \cdot 2 + 6 \cdot 4`], ["", "36"]])],
        ["Somar cada uma das outras colunas", p("Nos 6 números terminados em 2, os algarismos 1, 3 e 4 aparecem 2 vezes em cada uma das outras colunas. Nos 6 terminados em 4, o mesmo ocorre com 1, 2 e 3:") + al([["C", r`2 \cdot (1 + 3 + 4) + 2 \cdot (1 + 2 + 3)`], ["", "16 + 12"], ["", "28"]])],
        ["Considerar o valor de cada ordem", al([["S", r`28 \cdot 1\,110 + 36`], ["", r`31\,080 + 36`], ["", r`31\,116`]])],
      ], fim: "a soma é 31 116." },
  ],
};
