const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
const delta = (a, b, c) => al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(c)}`], ["", `${b * b - 4 * a * c}`]]);
// raízes por discriminante e Bháskara, x1 e x2 separados
const raizes = (a, b, c, r1, r2) => {
  const d = b * b - 4 * a * c, q = Math.sqrt(d);
  return delta(a, b, c) + al([["x", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`], ["", `\\dfrac{-${n(b)} \\pm \\sqrt{${d}}}{2 \\cdot ${n(a)}}`], ["", `\\dfrac{${-b} \\pm ${q}}{${2 * a}}`]])
    + al([["x_{1}", `\\dfrac{${-b}+${q}}{${2 * a}} = ${r1}`], ["x_{2}", `\\dfrac{${-b}-${q}}{${2 * a}} = ${r2}`]]);
};
module.exports = {
  slug: "equacao-do-segundo-grau-forma-fatorada", titulo: "A forma fatorada",
  chamada: "Como escrever o trinômio como um produto, a partir das raízes.",
  abertura: "Conhecidas as raízes de uma equação do 2º grau, podemos escrever o trinômio como um produto.",
  rotulo: "Propriedade",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. Se ${m("x_{1}")} e ${m("x_{2}")} são as raízes reais da equação ${m("ax^{2}+bx+c = 0")}, então, para todo número real ${m("x")},`)
    + `<div class="formula">${bloco(r`ax^{2}+bx+c = a(x-x_{1})(x-x_{2}).`)}</div>`
    + p(`Quando ${m(r`\Delta = 0`)}, temos ${m("x_{1} = x_{2}")}, e a forma fatorada é ${m("a(x-x_{1})^{2}")}. Quando ${m(r`\Delta < 0`)}, o trinômio não pode ser fatorado desse modo com números reais.`),
  antes: { enun: `Desenvolva o produto ${m("(x-2)(x-5)")}.`,
    conta: al([["(x-2)(x-5)", "x^{2}-5x-2x+10"], ["", "x^{2}-7x+10"]]),
    fim: "Cada termo do primeiro fator multiplica cada termo do segundo." },
  demonstracao: p(`Sejam ${m("x_{1}")} e ${m("x_{2}")} as raízes reais da equação ${m("ax^{2}+bx+c = 0")}, com ${m(r`a \neq 0`)}. Partimos do trinômio.`)
    + etapa("I", "Colocar a em evidência")
    + p(`Como ${m(r`a \neq 0`)}, podemos escrever cada termo como um produto de ${m("a")} por outro número.`)
    + al([["ax^{2}+bx+c", r`a\left(x^{2}+\dfrac{b}{a}x+\dfrac{c}{a}\right)`]])
    + etapa("II", "Usar a soma e o produto")
    + p("No post anterior, demonstramos as duas relações:")
    + al([["x_{1}+x_{2}", r`-\dfrac{b}{a}`], [r`x_{1} \cdot x_{2}`, r`\dfrac{c}{a}`]])
    + p(`Da primeira, temos ${m(r`\dfrac{b}{a} = -(x_{1}+x_{2})`)}. Substituímos.`)
    + al([["ax^{2}+bx+c", r`a\left[x^{2}-(x_{1}+x_{2})x+x_{1} \cdot x_{2}\right]`]])
    + etapa("III", "Aplicar a distributiva")
    + p(`Multiplicamos ${m("x")} por cada parcela da soma. O sinal de menos vale para as duas.`)
    + al([["ax^{2}+bx+c", r`a\left[x^{2}-x_{1}x-x_{2}x+x_{1}x_{2}\right]`]])
    + etapa("IV", "Agrupar os termos")
    + p(`Nos dois primeiros termos, o fator comum é ${m("x")}. Nos dois últimos, é ${m("-x_{2}")}.`)
    + al([["ax^{2}+bx+c", r`a\left[x(x-x_{1})-x_{2}(x-x_{1})\right]`]])
    + etapa("V", "Colocar o fator comum em evidência")
    + p(`As duas parcelas têm o fator ${m("(x-x_{1})")}.`)
    + al([["ax^{2}+bx+c", "a(x-x_{1})(x-x_{2})"]])
    + p("Portanto, demonstramos a forma fatorada."),
  atencao: `Não esqueça o coeficiente ${m("a")}. Observe também o sinal: se uma raiz é ${m("-3")}, então o fator é ${m("x-(-3) = x+3")}.`,
  exemplos: [
    { enun: `Fatore o trinômio ${m("x^{2}-5x+6")}.`,
      intro: "Calculamos as raízes da equação correspondente e usamos a forma fatorada.",
      agora: { enun: `Fatore o trinômio ${m("x^{2}-7x+10")}.`, intro: "Calculamos as raízes.",
        conta: raizes(1, -7, 10, "5", "2") + al([["x^{2}-7x+10", "(x-5)(x-2)"]]), fim: `${m("x^{2}-7x+10 = (x-2)(x-5)")}.` },
      passos: [["Calcular as raízes", raizes(1, -5, 6, "3", "2")],
        ["Escrever a forma fatorada", p("Temos a = 1.") + al([["x^{2}-5x+6", "1 \\cdot (x-3)(x-2)"], ["", "(x-3)(x-2)"]])]],
      fim: `${m("x^{2}-5x+6 = (x-2)(x-3)")}.` },
    { enun: `Fatore o trinômio ${m("2x^{2}-x-3")}.`,
      intro: "O coeficiente a é diferente de 1 e precisa aparecer na forma fatorada.",
      agora: { enun: `Fatore o trinômio ${m("3x^{2}-5x-2")}.`, intro: "Calculamos as raízes.",
        conta: raizes(3, -5, -2, "2", r`-\dfrac{1}{3}`) + al([["3x^{2}-5x-2", r`3(x-2)\left(x+\dfrac{1}{3}\right)`], ["", "(x-2)(3x+1)"]]), fim: `${m("3x^{2}-5x-2 = (x-2)(3x+1)")}.` },
      passos: [["Calcular as raízes", raizes(2, -1, -3, r`\dfrac{3}{2}`, "-1")],
        ["Escrever a forma fatorada", al([["2x^{2}-x-3", r`2\left(x-\dfrac{3}{2}\right)(x-(-1))`], ["", r`2\left(x-\dfrac{3}{2}\right)(x+1)`]])],
        ["Eliminar a fração", p("Multiplicamos o primeiro fator pelo número 2.") + al([[r`2\left(x-\dfrac{3}{2}\right)`, "2x-3"], ["2x^{2}-x-3", "(2x-3)(x+1)"]])]],
      fim: `${m("2x^{2}-x-3 = (2x-3)(x+1)")}.` },
    { enun: `Simplifique a fração ${m(r`\dfrac{x^{2}-5x+6}{x^{2}-4}`)}, com ${m(r`x \neq 2`)} e ${m(r`x \neq -2`)}.`,
      intro: "Fatoramos o numerador e o denominador antes de simplificar.",
      agora: { enun: `Simplifique a fração ${m(r`\dfrac{x^{2}-x-2}{x^{2}-1}`)}, com ${m(r`x \neq 1`)} e ${m(r`x \neq -1`)}.`, intro: "Fatoramos o numerador e o denominador.",
        conta: raizes(1, -1, -2, "2", "-1") + al([[r`\dfrac{x^{2}-x-2}{x^{2}-1}`, r`\dfrac{(x-2)(x+1)}{(x-1)(x+1)}`], ["", r`\dfrac{x-2}{x-1}`]]), fim: `a fração é igual a ${m(r`\dfrac{x-2}{x-1}`)}.` },
      passos: [["Fatorar o numerador", p("Pelo Exemplo 1, temos:") + al([["x^{2}-5x+6", "(x-2)(x-3)"]])],
        ["Fatorar o denominador", p("O denominador é uma diferença de quadrados.") + al([["x^{2}-4", "(x-2)(x+2)"]])],
        ["Simplificar", p(`Como ${m(r`x \neq 2`)}, podemos dividir o numerador e o denominador por ${m("x-2")}.`) + al([[r`\dfrac{(x-2)(x-3)}{(x-2)(x+2)}`, r`\dfrac{x-3}{x+2}`]])]],
      fim: `a fração é igual a ${m(r`\dfrac{x-3}{x+2}`)}.` },
  ],
  exercicios: [
    { enun: `A forma fatorada de ${m("x^{2}-2x-15")} é`,
      alts: [m("(x-3)(x+5)"), m("(x-5)(x+3)"), m("(x-5)(x-3)"), m("(x+5)(x+3)"), m("(x-15)(x+1)")], certa: "B",
      retorno: ["Calcule as raízes e observe os sinais dos fatores.", null, "Desenvolva o produto e compare o último termo.", "Desenvolva o produto e compare o termo em x.", "Desenvolva o produto e compare o termo em x."],
      dicas: ["Calcule as raízes da equação.", "Cada raiz r dá um fator x − r.", "Uma das raízes é negativa."],
      intro: "Calculamos as raízes.",
      passos: [["Calcular as raízes", raizes(1, -2, -15, "5", "-3")], ["Fatorar", al([["x^{2}-2x-15", "(x-5)(x+3)"]])]], fim: `a forma fatorada é ${m("(x-5)(x+3)")}.` },
    { enun: `A forma fatorada de ${m("3x^{2}-12x+9")} é`,
      alts: [m("(x-1)(x-3)"), m("3(x+1)(x+3)"), m("3(x-1)(x+3)"), m("3(x-1)(x-3)"), m("9(x-1)(x-3)")], certa: "D",
      retorno: ["Desenvolva o produto e compare o coeficiente de x².", "Confira o sinal das raízes.", "Desenvolva o produto e compare o último termo.", null, "O número que multiplica os fatores é o coeficiente a."],
      dicas: ["Identifique o coeficiente a.", "Calcule as raízes.", "O coeficiente a multiplica os dois fatores."],
      intro: "Calculamos as raízes e mantemos o coeficiente a.",
      passos: [["Calcular as raízes", raizes(3, -12, 9, "3", "1")], ["Fatorar", al([["3x^{2}-12x+9", "3(x-1)(x-3)"]])]], fim: `a forma fatorada é ${m("3(x-1)(x-3)")}.` },
    { enun: `A forma fatorada de ${m("x^{2}-10x+25")} é`,
      alts: [m("(x-5)^{2}"), m("(x+5)^{2}"), m("(x-5)(x+5)"), m("(x-25)(x-1)"), m("(x-10)^{2}")], certa: "A",
      retorno: [null, "Confira o sinal da raiz.", "Desenvolva o produto e veja se aparece o termo em x.", "Desenvolva o produto e compare o termo em x.", "Desenvolva o quadrado e compare o último termo."],
      dicas: ["Calcule o discriminante.", "As duas raízes são iguais.", "A forma fatorada é um quadrado."],
      intro: "O discriminante é zero, e por isso as raízes são iguais.",
      passos: [["Calcular o discriminante", delta(1, -10, 25)], ["Calcular a raiz", al([["x_{1} = x_{2}", r`\dfrac{10}{2} = 5`]])], ["Fatorar", al([["x^{2}-10x+25", "(x-5)^{2}"]])]], fim: `a forma fatorada é ${m("(x-5)^{2}")}.` },
    { enun: `A forma fatorada de ${m("2x^{2}+5x-3")} é`,
      alts: [m("(x-3)(2x+1)"), m("(x+3)(2x+1)"), m(r`(x+3)\left(x-\dfrac{1}{2}\right)`), m("(x-3)(2x-1)"), m("(x+3)(2x-1)")], certa: "E",
      retorno: ["Confira os sinais das raízes.", "Desenvolva o produto e compare o último termo.", "Falta o coeficiente a.", "Desenvolva o produto e compare o termo em x.", null],
      dicas: ["Calcule as raízes.", "Não esqueça o coeficiente 2.", "Use o 2 para eliminar a fração."],
      intro: "Calculamos as raízes.",
      passos: [["Calcular as raízes", raizes(2, 5, -3, r`\dfrac{1}{2}`, "-3")], ["Fatorar", al([["2x^{2}+5x-3", r`2\left(x-\dfrac{1}{2}\right)(x+3)`], ["", "(2x-1)(x+3)"]])]], fim: `a forma fatorada é ${m("(x+3)(2x-1)")}.` },
    { enun: `Para ${m(r`x \neq 3`)}, a fração ${m(r`\dfrac{x^{2}-7x+12}{x-3}`)} é igual a`,
      alts: [m("x-3"), m("x+4"), m("x-4"), m("x-7"), m("x-12")], certa: "C",
      retorno: ["Esse é o fator que se simplifica.", "Confira o sinal da outra raiz.", null, "Fatore o numerador antes de simplificar.", "Não se pode cancelar parcelas de uma soma."],
      dicas: ["Fatore o numerador.", "Uma das raízes é 3.", "Divida pelo fator comum."],
      intro: "Fatoramos o numerador.",
      passos: [["Calcular as raízes", raizes(1, -7, 12, "4", "3")], ["Simplificar", al([[r`\dfrac{(x-4)(x-3)}{x-3}`, "x-4"]])]], fim: `a fração é igual a ${m("x-4")}.` },
    { enun: `<b class="lab">Desafio.</b> Para ${m(r`x \neq 2`)} e ${m(r`x \neq -3`)}, a fração ${m(r`\dfrac{2x^{2}-8}{x^{2}+x-6}`)} é igual a`,
      alts: [m(r`\dfrac{x+2}{x+3}`), m(r`\dfrac{2x-4}{x+3}`), m(r`\dfrac{2x+4}{x-3}`), m(r`\dfrac{2x+4}{x+3}`), m(r`\dfrac{8}{6-x}`)], certa: "D",
      retorno: ["Falta o número que foi colocado em evidência.", "Confira qual fator se simplifica.", "Confira o sinal das raízes do denominador.", null, "Não se pode cancelar parcelas de uma soma."],
      dicas: ["No numerador, coloque 2 em evidência.", "Fatore o denominador pelas raízes.", "Procure o fator comum."],
      intro: "Fatoramos o numerador e o denominador.",
      passos: [["Fatorar o numerador", al([["2x^{2}-8", "2(x^{2}-4)"], ["", "2(x-2)(x+2)"]])],
        ["Fatorar o denominador", raizes(1, 1, -6, "2", "-3") + al([["x^{2}+x-6", "(x-2)(x+3)"]])],
        ["Simplificar", al([[r`\dfrac{2(x-2)(x+2)}{(x-2)(x+3)}`, r`\dfrac{2(x+2)}{x+3}`], ["", r`\dfrac{2x+4}{x+3}`]])]], fim: `a fração é igual a ${m(r`\dfrac{2x+4}{x+3}`)}.` },
  ],
};
