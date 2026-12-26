const { m, p, fig, bloco } = require("./_util");
const r = String.raw;
// contas alinhadas, com mais espaço entre as linhas que têm fração
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const conta = (linhas) => al(linhas);
const div = (a, b) => r`\dfrac{${a}}{${b}}`;
// equação do 2º grau x² + bx + c = 0, com discriminante e Bháskara
const bhaskara = (b, c, d, raiz, x1, x2) => al([[r`\Delta`, "b^{2}-4ac"], ["", `${b}^{2}-4\\cdot 1\\cdot (${c})`], ["", `${d}`]])
  + al([["n", div(r`-b \pm \sqrt{\Delta}`, "2a")], ["", div(`-${b} \\pm \\sqrt{${d}}`, r`2 \cdot 1`)], ["", div(`-${b} \\pm ${raiz}`, "2")]])
  + al([["n_{1}", `${x1}`]]) + al([["n_{2}", `${x2}`]]);

module.exports = {
  slug: "fatorial", titulo: "Fatorial",
  chamada: "Uma forma curta de escrever o produto de naturais consecutivos.",
  abertura: "Para formar uma fila com 5 pessoas, há 5 opções para o primeiro lugar, 4 para o segundo, e assim por diante. O fatorial abrevia esse tipo de produto.",
  definicao: p(`Seja ${m("n")} um número natural, com ${m(r`n \geq 2`)}. O <b>fatorial</b> de ${m("n")}, indicado por ${m("n!")}, é o produto dos naturais de ${m("n")} até 1:`)
    + caixa(r`n! = n \cdot (n-1) \cdot (n-2) \cdot \ldots \cdot 2 \cdot 1`)
    + p("Definimos também:") + caixa(r`1! = 1 \quad \text{e} \quad 0! = 1`),
  antes: { enun: `Calcule ${m(r`4 \cdot 3 \cdot 2 \cdot 1`)}.`, conta: conta([[r`4 \cdot 3 \cdot 2 \cdot 1`, r`12 \cdot 2 \cdot 1`], ["", r`24 \cdot 1`], ["", "24"]]), fim: "Esse produto é o fatorial de 4." },
  rotulo: "Definição", rotuloDemo: "Propriedade",
  demonstracao: p(`Para ${m(r`n \geq 3`)}, separamos o primeiro fator do produto:`)
    + al([["n!", r`n \cdot \left[(n-1) \cdot (n-2) \cdot \ldots \cdot 1\right]`]])
    + p(`A expressão entre colchetes é o fatorial de ${m("n-1")}. Portanto:`)
    + caixa(r`n! = n \cdot (n-1)!`)
    + p(`Por essa propriedade, um fatorial é obtido a partir do anterior. Por exemplo:`)
    + al([[r`5!`, r`5 \cdot 4!`], ["", r`5 \cdot 24`], ["", "120"]])
    + p(`Para a propriedade valer também quando ${m("n = 1")}, precisamos de ${m(r`1! = 1 \cdot 0!`)}, ou seja, ${m("0! = 1")}. Essa é a razão da definição.`),
  atencao: `O fatorial não se distribui em somas, produtos ou quocientes. Em geral, ${m(r`(a+b)! \neq a! + b!`)}. Também ${m(r`\dfrac{8!}{4!}`)} não é igual a ${m("2!")}.`,
  curiosidade: p(`Existe uma notação parecida com o fatorial, em que somamos em vez de multiplicar. É o <b>termial</b>, indicado por ${m("n?")} e apresentado por Donald Knuth no livro <i>The Art of Computer Programming</i>. Para ${m("n")} natural, com ${m(r`n \geq 1`)}:`)
    + caixa(r`n? = 1 + 2 + 3 + \ldots + n`)
    + p("Por exemplo, compare o termial e o fatorial de 5:")
    + al([["5?", "1+2+3+4+5"], ["", "15"]]) + al([["5!", r`5 \cdot 4 \cdot 3 \cdot 2 \cdot 1`], ["", "120"]])
    + p(`Para obter uma fórmula, chamamos a soma de ${m("S")} e a escrevemos duas vezes, a segunda em ordem contrária:`)
    + al([["S", r`1 + 2 + \ldots + (n-1) + n`], ["S", r`n + (n-1) + \ldots + 2 + 1`]])
    + p(`Somando termo a termo, cada uma das ${m("n")} parcelas vale ${m("n+1")}:`)
    + al([["2S", r`(n+1) + (n+1) + \ldots + (n+1)`], ["2S", r`n \cdot (n+1)`], ["S", r`\dfrac{n(n+1)}{2}`]])
    + p("Portanto:") + caixa(r`n? = \dfrac{n(n+1)}{2}`)
    + p("Os termiais 1, 3, 6, 10 são chamados <b>números triangulares</b>, pois essas quantidades de pontos formam triângulos:")
    + fig("fat-triangulares", 210, "Quatro triângulos de pontos, com 1, 3, 6 e 10 pontos."),
  exemplos: [
    { enun: `Calcule ${m("6!")}.`, intro: "Multiplicamos os naturais de 6 até 1.",
      passos: [["Desenvolver o fatorial", conta([["6!", r`6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1`], ["", r`30 \cdot 4 \cdot 3 \cdot 2`], ["", r`120 \cdot 6`], ["", "720"]])]],
      fim: `${m("6! = 720")}.`,
      agora: { enun: `Calcule ${m("7!")}.`, intro: "Usamos o fatorial de 6:", conta: conta([["7!", r`7 \cdot 6!`], ["", r`7 \cdot 720`], ["", r`5\,040`]]), fim: `${m("7! = 5\\,040")}.` } },
    { enun: `Simplifique ${m(div("9!", "7!"))}.`, intro: "Desenvolvemos o fatorial maior até aparecer o menor.",
      passos: [["Desenvolver e simplificar", conta([[div("9!", "7!"), div(r`9 \cdot 8 \cdot 7!`, "7!")], ["", r`9 \cdot 8`], ["", "72"]])]], fim: "o quociente vale 72.",
      agora: { enun: `Simplifique ${m(div("12!", "10!"))}.`, intro: "Desenvolvemos até o fatorial de 10:", conta: conta([[div("12!", "10!"), div(r`12 \cdot 11 \cdot 10!`, "10!")], ["", r`12 \cdot 11`], ["", "132"]]), fim: "o quociente vale 132." } },
    { enun: `Simplifique ${m(div("(n+1)!", "(n-1)!"))}, com ${m(r`n \geq 1`)}.`, intro: "O fatorial maior é o do numerador.",
      passos: [["Desenvolver e simplificar", conta([[div("(n+1)!", "(n-1)!"), div(r`(n+1) \cdot n \cdot (n-1)!`, "(n-1)!")], ["", r`(n+1) \cdot n`], ["", "n^{2}+n"]])]], fim: `a expressão é igual a ${m("n^{2}+n")}.`,
      agora: { enun: `Simplifique ${m(div("n!", "(n-1)!"))}, com ${m(r`n \geq 1`)}.`, intro: "Desenvolvemos o numerador:", conta: conta([[div("n!", "(n-1)!"), div(r`n \cdot (n-1)!`, "(n-1)!")], ["", "n"]]), fim: `a expressão é igual a ${m("n")}.` } },
    { enun: `Resolva a equação ${m(div("(n+2)!", "n!") + " = 56")}, com ${m("n")} natural.`, intro: "Primeiro simplificamos o quociente.",
      passos: [["Simplificar o quociente", conta([[div(r`(n+2) \cdot (n+1) \cdot n!`, "n!"), "56"], [r`(n+2) \cdot (n+1)`, "56"], ["n^{2}+3n+2", "56"], ["n^{2}+3n-54", "0"]])],
        ["Resolver a equação", bhaskara(3, -54, 225, 15, 6, -9)], ["Analisar o resultado", p(`Como ${m("n")} é um número natural, a raiz ${m("-9")} não convém.`)]],
      fim: `${m("n = 6")}.`,
      agora: { enun: `Resolva a equação ${m(div("(n+1)!", "(n-1)!") + " = 30")}, com ${m("n")} natural e ${m(r`n \geq 1`)}.`, intro: "Simplificamos o quociente e resolvemos a equação:",
        conta: conta([[r`(n+1) \cdot n`, "30"], ["n^{2}+n-30", "0"]]) + bhaskara(1, -30, 121, 11, 5, -6) + p(`A raiz ${m("-6")} não convém, pois ${m("n")} é natural.`), fim: `${m("n = 5")}.` } },
  ],
  exercicios: [
    { enun: `O valor de ${m("5!")} é`, alts: ["15", "25", "60", "120", "720"], certa: "D",
      retorno: ["Os fatores são multiplicados, e não somados.", "O fatorial não é o quadrado do número.", "Confira se todos os fatores foram usados.", null, "Esse é o fatorial de outro número."],
      dicas: ["Lembre a definição.", "Multiplique os naturais de 5 até 1.", `Calcule ${m(r`5 \cdot 4 \cdot 3 \cdot 2 \cdot 1`)}.`],
      intro: "Usamos a definição.", passos: [["Desenvolver o fatorial", conta([["5!", r`5 \cdot 4 \cdot 3 \cdot 2 \cdot 1`], ["", "120"]])]], fim: `${m("5! = 120")}.` },
    { enun: `O valor de ${m(div("10!", "8!"))} é`, alts: [m(r`\dfrac{5}{4}`), "2", "90", "720", "5 040"], certa: "C",
      retorno: ["O sinal de fatorial não pode ser simplificado.", "Não subtraia os números antes de desenvolver.", null, "Confira quantos fatores restam após a simplificação.", "Confira quais fatores são cancelados."],
      dicas: ["Não é preciso calcular os dois fatoriais.", `Escreva ${m("10!")} até aparecer ${m("8!")}.`, `Simplifique ${m("8!")}.`],
      intro: "Desenvolvemos o numerador até aparecer o denominador.", passos: [["Desenvolver e simplificar", conta([[div("10!", "8!"), div(r`10 \cdot 9 \cdot 8!`, "8!")], ["", r`10 \cdot 9`], ["", "90"]])]], fim: "o quociente vale 90." },
    { enun: `O valor de ${m("5! - 3!")} é`, alts: ["2", "114", "120", "126", "720"], certa: "B",
      retorno: ["O fatorial não se distribui na subtração.", null, "Falta subtrair o segundo fatorial.", "Confira o sinal da operação.", "Confira a operação entre os dois fatoriais."],
      dicas: ["Calcule cada fatorial separadamente.", `O valor de ${m("3!")} é 6.`, "Subtraia 6 de 120."],
      intro: "Calculamos cada fatorial e depois subtraímos.", passos: [["Calcular os fatoriais", conta([["5!", "120"], ["3!", "6"]])], ["Subtrair", conta([["5! - 3!", "120 - 6"], ["", "114"]])]], fim: "a diferença é 114." },
    { enun: `O valor de ${m(div("7! + 6!", "6!"))} é`, alts: ["8", "13", "42", "5 040", "5 041"], certa: "A",
      retorno: [null, "Confira o que sobra depois de colocar o fator comum.", "Confira a operação entre os dois termos.", "A parcela do numerador não pode ser cancelada sozinha.", "A simplificação vale para fatores, e não para parcelas."],
      dicas: [`Escreva ${m("7!")} usando ${m("6!")}.`, `Coloque ${m("6!")} em evidência.`, `O numerador é ${m(r`6! \cdot (7+1)`)}.`],
      intro: "Colocamos em evidência o menor fatorial.", passos: [["Fatorar o numerador", conta([["7! + 6!", r`7 \cdot 6! + 6!`], ["", r`6! \cdot (7+1)`], ["", r`6! \cdot 8`]])], ["Simplificar", conta([[div(r`6! \cdot 8`, "6!"), "8"]])]], fim: "a expressão vale 8." },
    { enun: `Para ${m("n")} natural, com ${m(r`n \geq 2`)}, a expressão ${m(div("n!", "(n-2)!"))} é igual a`, alts: ["2", m("n"), m("n(n-2)"), m("(n-1)(n-2)"), m("n(n-1)")], certa: "E",
      retorno: ["O sinal de fatorial não pode ser simplificado.", "Falta um fator no desenvolvimento.", `Confira o fator que vem depois de ${m("n")}.`, `O produto começa em ${m("n")}.`, null],
      dicas: ["O fatorial maior é o do numerador.", `Desenvolva ${m("n!")} até aparecer ${m("(n-2)!")}.`, "Cada fator é uma unidade menor que o anterior."],
      intro: "Desenvolvemos o numerador.", passos: [["Desenvolver e simplificar", conta([[div("n!", "(n-2)!"), div(r`n \cdot (n-1) \cdot (n-2)!`, "(n-2)!")], ["", "n(n-1)"]])]], fim: `a expressão é igual a ${m("n(n-1)")}.` },
    { enun: `<b>Desafio.</b> O número natural ${m("n")}, com ${m(r`n \geq 1`)}, tal que ${m(div("(n+1)!", "(n-1)!") + " = 72")} é`, alts: ["7", "8", "9", "36", "72"], certa: "B",
      retorno: [`Substitua o valor em ${m("(n+1) \\cdot n")} e compare com 72.`, null, "Esse é o maior dos dois fatores do produto.", "Os fatoriais não podem ser simplificados como números.", "Esse é o valor do quociente, e não de n."],
      dicas: ["Simplifique o quociente.", `Obtemos ${m("(n+1) \\cdot n = 72")}.`, "Resolva a equação do 2º grau."],
      intro: "Simplificamos o quociente e resolvemos a equação.", passos: [["Simplificar o quociente", conta([[r`(n+1) \cdot n`, "72"], ["n^{2}+n-72", "0"]])], ["Resolver a equação", bhaskara(1, -72, 289, 17, 8, -9)], ["Analisar o resultado", p(`Como ${m("n")} é um número natural, a raiz ${m("-9")} não convém.`)]], fim: `${m("n = 8")}.` },
  ],
};
