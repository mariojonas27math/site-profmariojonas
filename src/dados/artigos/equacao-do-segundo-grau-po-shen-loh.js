const { m, al, p, bloco, fig } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const S = (t) => m(`S = \\{${t}\\}`);
const q = (k) => `\\sqrt{${k}}`;

module.exports = {
  slug: "equacao-do-segundo-grau-po-shen-loh", titulo: "O método de Po-Shen Loh",
  chamada: "Como encontrar as raízes a partir da média delas.",
  abertura: "O matemático Po-Shen Loh divulgou uma maneira de resolver a equação do 2º grau que parte da média das raízes.",
  rotulo: "Método",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. Considere a equação ${m("ax^{2}+bx+c = 0")}. Se ela tem raízes reais, então podemos escrevê-las assim:`)
    + `<div class="formula">${bloco(r`x_{1} = -\dfrac{b}{2a}+d \quad \text{e} \quad x_{2} = -\dfrac{b}{2a}-d.`)}</div>`
    + p(`O número ${m("d")} é a distância de cada raiz até a média, e satisfaz`)
    + `<div class="formula">${bloco(r`d^{2} = \left(-\dfrac{b}{2a}\right)^{2}-\dfrac{c}{a}.`)}</div>`
    + p(`Se ${m(r`\left(-\dfrac{b}{2a}\right)^{2}-\dfrac{c}{a} < 0`)}, então a equação não tem raízes reais.`),
  antes: { enun: `Desenvolva o produto ${m("(5+d)(5-d)")}.`,
    conta: al([["(5+d)(5-d)", "5^{2}-d^{2}"], ["", "25-d^{2}"]]),
    fim: "O produto da soma pela diferença é a diferença dos quadrados." },
  demonstracao: p(`Sejam ${m("x_{1}")} e ${m("x_{2}")} as raízes reais de ${m("ax^{2}+bx+c = 0")}, com ${m(r`a \neq 0`)}.`)
    + etapa("I", "Calcular a média das raízes")
    + p(`A soma das raízes é ${m(r`-\dfrac{b}{a}`)}. Dividimos a soma por 2.`)
    + al([[r`\dfrac{x_{1}+x_{2}}{2}`, r`\left(-\dfrac{b}{a}\right) \cdot \dfrac{1}{2}`], ["", r`-\dfrac{b}{2a}`]])
    + etapa("II", "Escrever as raízes a partir da média")
    + p(`A média fica no meio das duas raízes. Chamamos de ${m("d")} a distância de cada raiz até a média.`)
    + fig("media-distancia", 300, "Reta numérica com as raízes x1 e x2 à mesma distância d da média")
    + al([["x_{1}", r`-\dfrac{b}{2a}+d`], ["x_{2}", r`-\dfrac{b}{2a}-d`]])
    + etapa("III", "Usar o produto das raízes")
    + p(`O produto das raízes é ${m(r`\dfrac{c}{a}`)}.`)
    + al([[r`\left(-\dfrac{b}{2a}+d\right)\left(-\dfrac{b}{2a}-d\right)`, r`\dfrac{c}{a}`]])
    + etapa("IV", "Desenvolver o produto")
    + p("Temos um produto da soma pela diferença.")
    + al([[r`\left(-\dfrac{b}{2a}\right)^{2}-d^{2}`, r`\dfrac{c}{a}`], [r`\dfrac{b^{2}}{4a^{2}}-d^{2}`, r`\dfrac{c}{a}`]])
    + etapa("V", "Isolar o quadrado da distância")
    + p(`Somamos ${m("d^{2}")} aos dois membros e depois subtraímos ${m(r`\dfrac{c}{a}`)} dos dois membros.`)
    + al([[r`\dfrac{b^{2}}{4a^{2}}`, r`\dfrac{c}{a}+d^{2}`], [r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c}{a}`, "d^{2}"]])
    + etapa("VI", "Comparar com a fórmula de Bháskara")
    + p(`Escrevemos as duas frações com o denominador ${m("4a^{2}")}.`)
    + al([["d^{2}", r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c}{a}`], ["", r`\dfrac{b^{2}}{4a^{2}}-\dfrac{4ac}{4a^{2}}`], ["", r`\dfrac{b^{2}-4ac}{4a^{2}}`], ["", r`\dfrac{\Delta}{4a^{2}}`]])
    + p(`Trocar o sinal de ${m("d")} apenas troca as raízes de posição. Por isso, se ${m(r`\Delta \geq 0`)}, podemos tomar ${m(r`d = \dfrac{\sqrt{\Delta}}{2a}`)}. Assim, obtemos a fórmula de Bháskara.`)
    + al([["x", r`-\dfrac{b}{2a} \pm \dfrac{\sqrt{\Delta}}{2a}`], ["", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`]]),
  atencao: `A média é ${m(r`-\dfrac{b}{2a}`)} e o produto é ${m(r`\dfrac{c}{a}`)}. Se ${m(r`a \neq 1`)}, então não use ${m(r`-\dfrac{b}{2}`)} nem ${m("c")} no lugar deles.`,
  exemplos: [
    { enun: `Resolva a equação ${m("x^{2}-12x+32 = 0")}.`, intro: `Como ${m("a = 1")}, a média é ${m(r`-\dfrac{b}{2}`)} e o produto é ${m("c")}.`,
      passos: [["Calcular a média", al([[r`-\dfrac{b}{2}`, r`-\dfrac{(-12)}{2} = 6`]])],
        ["Calcular a distância", al([["(6+d)(6-d)", "32"], ["36-d^{2}", "32"], ["d^{2}", "4"], ["d", "2"]])],
        ["Obter as raízes", al([["x_{1}", "6+2 = 8"], ["x_{2}", "6-2 = 4"]])]],
      fim: `${S("4,\\ 8")}.`,
      agora: { enun: `Resolva a equação ${m("x^{2}-10x+21 = 0")}.`, intro: "A média das raízes é 5.",
        conta: al([["25-d^{2}", "21"], ["d^{2}", "4"], ["d", "2"], ["x_{1}", "5+2 = 7"], ["x_{2}", "5-2 = 3"]]), fim: `${S("3,\\ 7")}.` } },
    { enun: `Resolva a equação ${m("x^{2}-8x+11 = 0")}.`, intro: "As raízes não são inteiras, e o método continua válido.",
      passos: [["Calcular a média", al([[r`-\dfrac{b}{2}`, "4"]])],
        ["Calcular a distância", al([["(4+d)(4-d)", "11"], ["16-d^{2}", "11"], ["d^{2}", "5"], ["d", q(5)]])],
        ["Obter as raízes", al([["x_{1}", `4+${q(5)}`], ["x_{2}", `4-${q(5)}`]])]],
      fim: `${S(`4-${q(5)},\\ 4+${q(5)}`)}.`,
      agora: { enun: `Resolva a equação ${m("x^{2}-6x+7 = 0")}.`, intro: "A média das raízes é 3.",
        conta: al([["9-d^{2}", "7"], ["d^{2}", "2"], ["d", q(2)]]), fim: `${S(`3-${q(2)},\\ 3+${q(2)}`)}.` } },
    { enun: `Resolva a equação ${m("3x^{2}-10x+3 = 0")}.`, intro: `Temos ${m("a = 3")}, ${m("b = -10")} e ${m("c = 3")}.`,
      passos: [["Calcular a média", al([[r`-\dfrac{b}{2a}`, r`-\dfrac{(-10)}{2 \cdot 3}`], ["", r`\dfrac{5}{3}`]])],
        ["Calcular o produto", al([[r`\dfrac{c}{a}`, r`\dfrac{3}{3} = 1`]])],
        ["Calcular a distância", al([[r`\left(\dfrac{5}{3}+d\right)\left(\dfrac{5}{3}-d\right)`, "1"], [r`\dfrac{25}{9}-d^{2}`, "1"], ["d^{2}", r`\dfrac{25}{9}-1`], ["d^{2}", r`\dfrac{16}{9}`], ["d", r`\dfrac{4}{3}`]])],
        ["Obter as raízes", al([["x_{1}", r`\dfrac{5}{3}+\dfrac{4}{3} = 3`], ["x_{2}", r`\dfrac{5}{3}-\dfrac{4}{3} = \dfrac{1}{3}`]])]],
      fim: `${S(r`\dfrac{1}{3},\ 3`)}.`,
      agora: { enun: `Resolva a equação ${m("2x^{2}-7x+3 = 0")}.`, intro: "Calculamos a média e o produto das raízes.",
        conta: al([[r`-\dfrac{b}{2a}`, r`\dfrac{7}{4}`], [r`\dfrac{c}{a}`, r`\dfrac{3}{2}`], [r`\dfrac{49}{16}-d^{2}`, r`\dfrac{3}{2}`], ["d^{2}", r`\dfrac{25}{16}`], ["d", r`\dfrac{5}{4}`], ["x_{1}", r`\dfrac{7}{4}+\dfrac{5}{4} = 3`], ["x_{2}", r`\dfrac{7}{4}-\dfrac{5}{4} = \dfrac{1}{2}`]]), fim: `${S(r`\dfrac{1}{2},\ 3`)}.` } },
  ],
  exercicios: [
    { enun: `A média das raízes de ${m("x^{2}-14x+40 = 0")} é`,
      alts: [m("-14"), m("-7"), m("7"), m("14"), m("40")], certa: "C",
      retorno: ["Esse é o coeficiente b. A média usa a soma dividida por 2.", "Confira o sinal da soma das raízes.", null, "Essa é a soma das raízes.", "Esse é o produto das raízes."],
      dicas: ["A soma das raízes é −b.", "A média é a soma dividida por 2.", "Aqui b é −14."],
      intro: "Usamos a soma das raízes.",
      passos: [["Calcular a média", al([[r`-\dfrac{b}{2}`, r`-\dfrac{(-14)}{2} = 7`]])]], fim: "a média é 7." },
    { enun: `Na equação ${m("x^{2}-10x+21 = 0")}, as raízes são ${m("5+d")} e ${m("5-d")}. O valor de ${m("d^{2}")} é`,
      alts: [m("2"), m("4"), m("21"), m("25"), m("46")], certa: "B",
      retorno: ["Esse é o valor de d, e não o do quadrado.", null, "Esse é o produto das raízes.", "Esse é o quadrado da média. Falta usar o produto.", "Confira se é uma soma ou uma subtração."],
      dicas: ["Use o produto das raízes.", "O produto é 21.", "Desenvolva o produto da soma pela diferença."],
      intro: "Usamos o produto.",
      passos: [["Calcular", al([["(5+d)(5-d)", "21"], ["25-d^{2}", "21"], ["d^{2}", "4"]])]], fim: `${m("d^{2} = 4")}.` },
    { enun: `As raízes de ${m("x^{2}-8x+7 = 0")} são`,
      alts: [m("-7 \\text{ e } -1"), m("-1 \\text{ e } 7"), m("-1 \\text{ e } 9"), m("1 \\text{ e } 7"), m("2 \\text{ e } 6")], certa: "D",
      retorno: ["Confira o sinal da média.", "Confira o sinal do produto.", "A soma está certa. Confira o produto.", null, "A soma está certa. Confira o produto."],
      dicas: ["Calcule a média.", "Escreva as raízes como 4 + d e 4 − d.", "O produto é 7."],
      intro: "Começamos pela média.",
      passos: [["Calcular a distância", al([["16-d^{2}", "7"], ["d^{2}", "9"], ["d", "3"]])], ["Obter as raízes", al([["x_{1}", "4+3 = 7"], ["x_{2}", "4-3 = 1"]])]], fim: `as raízes são 1 e 7.` },
    { enun: `As raízes de ${m("x^{2}+4x-1 = 0")} são`,
      alts: [m(`-4 \\pm ${q(5)}`), m(`-2 \\pm ${q(3)}`), m(`-2 \\pm ${q(5)}`), m(`2 \\pm ${q(3)}`), m(`2 \\pm ${q(5)}`)], certa: "C",
      retorno: ["A média é a metade da soma.", "Observe o sinal de c ao calcular a distância.", null, "Confira os sinais da média e de c.", "Confira o sinal da média."],
      dicas: ["A média é −2.", "O produto das raízes é −1.", "Calcule d² a partir de 4 − d²."],
      intro: "A média das raízes é −2.",
      passos: [["Calcular a distância", al([["(-2+d)(-2-d)", "-1"], ["4-d^{2}", "-1"], ["d^{2}", "5"], ["d", q(5)]])]], fim: `as raízes são ${m(`-2 \\pm ${q(5)}`)}.` },
    { enun: `Sobre a equação ${m("x^{2}-6x+12 = 0")}, é correto afirmar que`,
      alts: ["não tem raízes reais", "as duas raízes são iguais a 3", `as raízes são ${m(`3 \\pm ${q(3)}`)}`, `as raízes são ${m(`3 \\pm ${q(21)}`)}`, "as raízes são 2 e 6"], certa: "A",
      retorno: [null, "Para as raízes serem iguais, a distância deve ser zero.", "Observe o sinal de d².", "Confira se é uma soma ou uma subtração.", "Calcule a soma e o produto desses números."],
      dicas: ["Calcule a média.", "Calcule d² usando o produto.", "Um número real ao quadrado não é negativo."],
      intro: "Calculamos o quadrado da distância.",
      passos: [["Calcular", al([["9-d^{2}", "12"], ["d^{2}", "-3"]])], ["Concluir", p("Nenhum número real tem quadrado negativo.")]], fim: "a equação não tem raízes reais." },
    { enun: `<b class="lab">Desafio.</b> As raízes de ${m("4x^{2}-12x+7 = 0")} são`,
      alts: [m(`\\dfrac{-3 \\pm ${q(2)}}{2}`), m(`\\dfrac{3 \\pm ${q(2)}}{4}`), m(`\\dfrac{3 \\pm 2${q(2)}}{2}`), m(`3 \\pm ${q(2)}`), m(`\\dfrac{3 \\pm ${q(2)}}{2}`)], certa: "E",
      retorno: ["Confira o sinal da média.", "Confira o denominador da média.", "Observe a raiz quadrada do denominador de d².", "Nesta equação, a não é 1. Confira a média e o produto.", null],
      dicas: ["A média é −b sobre 2a, e o produto é c sobre a.", "A média é 3 sobre 2.", "Calcule d² com o produto, que é 7 sobre 4."],
      intro: `Temos ${m("a = 4")}, ${m("b = -12")} e ${m("c = 7")}.`,
      passos: [["Calcular a média e o produto", al([[r`-\dfrac{b}{2a}`, r`\dfrac{12}{8} = \dfrac{3}{2}`], [r`\dfrac{c}{a}`, r`\dfrac{7}{4}`]])],
        ["Calcular a distância", al([[r`\dfrac{9}{4}-d^{2}`, r`\dfrac{7}{4}`], ["d^{2}", r`\dfrac{2}{4}`], ["d", `\\dfrac{${q(2)}}{2}`]])],
        ["Obter as raízes", al([["x", `\\dfrac{3}{2} \\pm \\dfrac{${q(2)}}{2}`], ["", `\\dfrac{3 \\pm ${q(2)}}{2}`]])]], fim: `as raízes são ${m(`\\dfrac{3 \\pm ${q(2)}}{2}`)}.` },
  ],
};
