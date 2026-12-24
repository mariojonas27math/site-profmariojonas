const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const S = (t) => m(`S = \\{${t}\\}`);
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
const delta = (a, b, c) => al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(c)}`], ["", `${b * b - 4 * a * c}`]]);
// soma e produto de uma equação com raízes reais
const relacoes = (abc, a, b, c, soma, prod) => [
  ["Identificar os coeficientes", p(`Temos ${m(abc)}.`)],
  ["Verificar se há raízes reais", delta(a, b, c) + p(`Temos ${m(r`\Delta \geq 0`)}, e por isso as raízes são reais.`)],
  ["Calcular a soma", al([["x_{1}+x_{2}", r`-\dfrac{b}{a}`], ["", soma]])],
  ["Calcular o produto", al([[r`x_{1} \cdot x_{2}`, r`\dfrac{c}{a}`], ["", prod]])],
];
const montar = (r1, r2, s, pr, eq) => [
  ["Somar as raízes", al([["S", `${r1}+${n(r2)}`], ["", `${s}`]])],
  ["Multiplicar as raízes", al([["P", `${r1} \\cdot ${n(r2)}`], ["", `${pr}`]])],
  ["Montar a equação", al([["x^{2}-Sx+P", "0"], [`x^{2}-${n(s)}x+${n(pr)}`, "0"], [eq, "0"]])],
];
const outra = (s, r1, r2) => [
  ["Usar a soma", p(`A soma das raízes é ${m(`-\\dfrac{b}{a} = ${s}`)}. Uma delas é ${m(`x_{1} = ${r1}`)}.`) + al([["x_{1}+x_{2}", `${s}`], [`${r1}+x_{2}`, `${s}`], ["x_{2}", `${s}-${r1}`], ["x_{2}", `${r2}`]])],
  ["Usar o produto", p(`O produto das raízes é ${m(r`\dfrac{c}{a} = k`)}.`) + al([["k", r`x_{1} \cdot x_{2}`], ["", `${r1} \\cdot ${r2}`], ["", `${r1 * r2}`]])],
];
module.exports = {
  slug: "equacao-do-segundo-grau-soma-e-produto", titulo: "Soma e produto das raízes",
  chamada: "O que os coeficientes dizem sobre as raízes.",
  abertura: "A soma e o produto das raízes podem ser obtidos diretamente dos coeficientes, sem resolver a equação.",
  rotulo: "Propriedade",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. Se a equação ${m("ax^{2}+bx+c = 0")} tem raízes reais ${m("x_{1}")} e ${m("x_{2}")}, então`)
    + `<div class="formula">${bloco(r`x_{1}+x_{2} = -\dfrac{b}{a} \qquad \text{e} \qquad x_{1} \cdot x_{2} = \dfrac{c}{a}.`)}</div>`
    + p(`Quando ${m(r`\Delta = 0`)}, as duas raízes são iguais, ou seja, ${m("x_{1} = x_{2}")}.`),
  antes: { enun: `Calcule o produto ${m(r`(3+\sqrt{2})(3-\sqrt{2})`)}.`,
    conta: al([[r`(3+\sqrt{2})(3-\sqrt{2})`, r`3^{2}-(\sqrt{2})^{2}`], ["", "9-2"], ["", "7"]]),
    fim: "O produto da soma pela diferença é a diferença dos quadrados." },
  demonstracao: p(`Sejam ${m("x_{1}")} e ${m("x_{2}")} as raízes reais da equação ${m("ax^{2}+bx+c = 0")}, com ${m(r`a \neq 0`)} e ${m(r`\Delta = b^{2}-4ac \geq 0`)}.`)
    + etapa("I", "Escrever as duas raízes")
    + p("Pela fórmula de Bháskara, temos:")
    + al([["x_{1}", r`\dfrac{-b+\sqrt{\Delta}}{2a}`], ["x_{2}", r`\dfrac{-b-\sqrt{\Delta}}{2a}`]])
    + etapa("II", "Somar as raízes")
    + p("As duas frações têm o mesmo denominador, e por isso somamos os numeradores.")
    + al([["x_{1}+x_{2}", r`\dfrac{-b+\sqrt{\Delta}}{2a}+\dfrac{-b-\sqrt{\Delta}}{2a}`], ["", r`\dfrac{-b+\sqrt{\Delta}-b-\sqrt{\Delta}}{2a}`]])
    + p(`As parcelas ${m(r`\sqrt{\Delta}`)} e ${m(r`-\sqrt{\Delta}`)} têm soma zero.`)
    + al([["x_{1}+x_{2}", r`\dfrac{-2b}{2a}`], ["", r`-\dfrac{b}{a}`]])
    + etapa("III", "Multiplicar as raízes")
    + p("Multiplicamos numerador por numerador e denominador por denominador.")
    + al([[r`x_{1} \cdot x_{2}`, r`\dfrac{-b+\sqrt{\Delta}}{2a} \cdot \dfrac{-b-\sqrt{\Delta}}{2a}`], ["", r`\dfrac{(-b+\sqrt{\Delta})(-b-\sqrt{\Delta})}{4a^{2}}`]])
    + p(`O numerador é o produto de uma soma por uma diferença: ${m("(p+q)(p-q) = p^{2}-q^{2}")}, com ${m("p = -b")} e ${m(r`q = \sqrt{\Delta}`)}.`)
    + al([[r`x_{1} \cdot x_{2}`, r`\dfrac{(-b)^{2}-(\sqrt{\Delta})^{2}}{4a^{2}}`], ["", r`\dfrac{b^{2}-\Delta}{4a^{2}}`]])
    + etapa("IV", "Substituir o discriminante")
    + p(`Como ${m(r`\Delta = b^{2}-4ac`)}, colocamos essa expressão entre parênteses, pois o sinal de menos vale para os dois termos.`)
    + al([[r`x_{1} \cdot x_{2}`, r`\dfrac{b^{2}-(b^{2}-4ac)}{4a^{2}}`], ["", r`\dfrac{b^{2}-b^{2}+4ac}{4a^{2}}`], ["", r`\dfrac{4ac}{4a^{2}}`]])
    + p(`Dividimos o numerador e o denominador por ${m("4a")}.`)
    + al([[r`x_{1} \cdot x_{2}`, r`\dfrac{c}{a}`]])
    + p("Portanto, demonstramos as duas relações.")
    + p(`<b class="lab">Consequência.</b> Chamemos a soma das raízes de ${m("S")} e o produto de ${m("P")}. Ao dividir a equação por ${m("a")}, obtemos:`)
    + al([[r`x^{2}+\dfrac{b}{a}x+\dfrac{c}{a}`, "0"]])
    + p(`Como ${m(r`\dfrac{b}{a} = -S`)} e ${m(r`\dfrac{c}{a} = P`)}, a equação pode ser escrita assim:`)
    + al([["x^{2}-Sx+P", "0"]]),
  atencao: `A soma das raízes é ${m(r`-\dfrac{b}{a}`)}, com o sinal de menos, e o produto é ${m(r`\dfrac{c}{a}`)}. Nas duas, o denominador é ${m("a")}.`,
  exemplos: [
    { enun: `Sem resolver a equação ${m("2x^{2}-7x+3 = 0")}, determine a soma e o produto das suas raízes.`,
      intro: "Os coeficientes fornecem as duas respostas.",
      agora: { enun: `Sem resolver a equação ${m("3x^{2}+5x-2 = 0")}, determine a soma e o produto das suas raízes.`, intro: "Verificamos o discriminante e usamos as relações.",
        conta: delta(3, 5, -2) + al([["x_{1}+x_{2}", r`-\dfrac{5}{3}`], [r`x_{1} \cdot x_{2}`, r`-\dfrac{2}{3}`]]), fim: `a soma é ${m(r`-\dfrac{5}{3}`)} e o produto é ${m(r`-\dfrac{2}{3}`)}.` },
      passos: relacoes("a = 2,\\ b = -7\\ \\text{e}\\ c = 3", 2, -7, 3, r`-\dfrac{(-7)}{2} = \dfrac{7}{2}`, r`\dfrac{3}{2}`),
      fim: `a soma é ${m(r`\dfrac{7}{2}`)} e o produto é ${m(r`\dfrac{3}{2}`)}.` },
    { enun: `Escreva uma equação do 2º grau cujas raízes são 2 e ${m("-5")}.`,
      intro: "Calculamos a soma e o produto das raízes e substituímos na forma da consequência.",
      agora: { enun: "Escreva uma equação do 2º grau cujas raízes são 4 e 7.", intro: "Calculamos a soma e o produto.",
        conta: al([["S", "4+7 = 11"], ["P", r`4 \cdot 7 = 28`], ["x^{2}-11x+28", "0"]]), fim: `uma equação é ${m("x^{2}-11x+28 = 0")}.` },
      passos: montar(2, -5, -3, -10, "x^{2}+3x-10"), fim: `uma equação é ${m("x^{2}+3x-10 = 0")}.` },
    { enun: `Uma das raízes da equação ${m("x^{2}-9x+k = 0")} é 2. Determine a outra raiz e o número ${m("k")}.`,
      intro: "Conhecida uma raiz, a soma fornece a outra.",
      agora: { enun: `Uma das raízes da equação ${m("x^{2}-8x+k = 0")} é 3. Determine a outra raiz e o número ${m("k")}.`, intro: "Usamos a soma e depois o produto.",
        conta: al([["3+x_{2}", "8"], ["x_{2}", "5"], ["k", r`3 \cdot 5 = 15`]]), fim: `a outra raiz é 5 e ${m("k = 15")}.` },
      passos: outra(9, 2, 7), fim: `a outra raiz é 7 e ${m("k = 14")}.` },
  ],
  exercicios: [
    { enun: `A soma das raízes da equação ${m("x^{2}-8x+5 = 0")} é`,
      alts: [m("-8"), m("-5"), "5", "8", "16"], certa: "D",
      retorno: ["Confira o sinal de −b.", "A soma não usa o coeficiente c.", "Esse é o produto. O que o enunciado pede?", null, "Confira o denominador, que é a."],
      dicas: ["Identifique a e b.", "Escreva a relação da soma.", "O coeficiente b é negativo."],
      intro: "Usamos a relação da soma.",
      passos: [["Calcular", al([["x_{1}+x_{2}", r`-\dfrac{(-8)}{1}`], ["", "8"]])]], fim: "a soma é 8." },
    { enun: `O produto das raízes da equação ${m("3x^{2}-4x-15 = 0")} é`,
      alts: [m("-15"), m("-5"), m(r`\dfrac{4}{3}`), "5", "15"], certa: "B",
      retorno: ["O produto também é dividido por a.", null, "Essa é a soma. O que o enunciado pede?", "Confira o sinal de c.", "Confira o sinal e o denominador."],
      dicas: ["Identifique a e c.", "Escreva a relação do produto.", "O coeficiente c é negativo."],
      intro: "Usamos a relação do produto.",
      passos: [["Calcular", al([[r`x_{1} \cdot x_{2}`, r`\dfrac{-15}{3}`], ["", "-5"]])]], fim: `o produto é ${m("-5")}.` },
    { enun: `Uma equação cujas raízes são ${m("-2")} e 6 é`,
      alts: [m("x^{2}+4x-12 = 0"), m("x^{2}-4x+12 = 0"), m("x^{2}+4x+12 = 0"), m("x^{2}-12x+4 = 0"), m("x^{2}-4x-12 = 0")], certa: "E",
      retorno: ["Na forma da equação, a soma aparece com o sinal trocado.", "Confira o sinal do produto.", "Confira os sinais da soma e do produto.", "Confira a posição da soma e do produto.", null],
      dicas: ["Calcule a soma das raízes.", "Calcule o produto das raízes.", "Substitua em x² − Sx + P = 0."],
      intro: "Calculamos a soma e o produto.",
      passos: montar(-2, 6, 4, -12, "x^{2}-4x-12").map(([t, c]) => [t, c]), fim: `uma equação é ${m("x^{2}-4x-12 = 0")}.` },
    { enun: `Uma das raízes da equação ${m("x^{2}-10x+k = 0")} é 3. O valor de ${m("k")} é`,
      alts: [m("-21"), "7", "21", "30", "39"], certa: "C",
      retorno: ["Confira o sinal da outra raiz.", "Esse número aparece na conta. O que o enunciado pede?", null, "Calcule primeiro a outra raiz.", "Substitua x por 3 e confira o sinal de cada parcela."],
      dicas: ["Qual é a soma das raízes?", "Use a soma para achar a outra raiz.", "O número k é o produto das raízes."],
      intro: "A soma fornece a outra raiz, e o produto fornece k.",
      passos: outra(10, 3, 7), fim: `${m("k = 21")}.` },
    { enun: `Sejam ${m("x_{1}")} e ${m("x_{2}")} as raízes da equação ${m("x^{2}-6x+4 = 0")}. O valor de ${m(r`\dfrac{1}{x_{1}}+\dfrac{1}{x_{2}}`)} é`,
      alts: [m(r`\dfrac{3}{2}`), "2", "4", "6", "10"], certa: "A",
      retorno: [null, "Confira qual número fica no numerador.", "Esse é o produto. O que o enunciado pede?", "Essa é a soma. O que o enunciado pede?", "Some as frações com um denominador comum."],
      dicas: ["Some as duas frações.", "O denominador comum é o produto das raízes.", "Substitua a soma e o produto."],
      intro: "Não é necessário calcular as raízes.",
      passos: [["Somar as frações", al([[r`\dfrac{1}{x_{1}}+\dfrac{1}{x_{2}}`, r`\dfrac{x_{2}}{x_{1} \cdot x_{2}}+\dfrac{x_{1}}{x_{1} \cdot x_{2}}`], ["", r`\dfrac{x_{1}+x_{2}}{x_{1} \cdot x_{2}}`]])],
        ["Substituir", p("Temos soma 6 e produto 4.") + al([[r`\dfrac{x_{1}+x_{2}}{x_{1} \cdot x_{2}}`, r`\dfrac{6}{4}`], ["", r`\dfrac{3}{2}`]])]], fim: `o valor é ${m(r`\dfrac{3}{2}`)}.` },
    { enun: `<b class="lab">Desafio.</b> Sejam ${m("x_{1}")} e ${m("x_{2}")} as raízes da equação ${m("x^{2}-5x+3 = 0")}. O valor de ${m("x_{1}^{2}+x_{2}^{2}")} é`,
      alts: ["6", "13", "16", "19", "25"], certa: "D",
      retorno: ["Esse número aparece na conta. O que o enunciado pede?", "Esse é o discriminante. O que o enunciado pede?", "Confira quantas vezes o produto é subtraído.", null, "O quadrado da soma tem também o dobro do produto."],
      dicas: ["Desenvolva o quadrado da soma das raízes.", "Isole a soma dos quadrados.", "Substitua a soma e o produto."],
      intro: "Partimos do quadrado da soma.",
      passos: [["Desenvolver o quadrado", al([["(x_{1}+x_{2})^{2}", r`x_{1}^{2}+2x_{1}x_{2}+x_{2}^{2}`]])],
        ["Isolar a soma dos quadrados", al([["x_{1}^{2}+x_{2}^{2}", r`(x_{1}+x_{2})^{2}-2x_{1}x_{2}`]])],
        ["Substituir", p("Temos soma 5 e produto 3.") + al([["x_{1}^{2}+x_{2}^{2}", r`5^{2}-2 \cdot 3`], ["", "19"]])]], fim: "o valor é 19." },
  ],
};
