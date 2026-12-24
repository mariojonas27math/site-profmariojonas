const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const S = (t) => m(`S = \\{${t}\\}`);
const c = (a, b) => S(`${a},\\ ${b}`);
const ou = (a, b) => p(`Temos ${m(a)} ou ${m(b)}.`);
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
// discriminante: fórmula e, embaixo, a substituição
const delta = (a, b, cc) => al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(cc)}`], ["", `${b * b - 4 * a * cc}`]]);
const form = (a, b, d) => al([["x", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`], ["", `\\dfrac{-${n(b)} \\pm \\sqrt{${d}}}{2 \\cdot ${n(a)}}`]]);
const passos = (abc, a, b, cc, fimx) => [
  ["Identificar os coeficientes", p(`Temos ${m(abc)}.`)],
  ["Calcular o discriminante", delta(a, b, cc)],
  ["Usar a fórmula", form(a, b, b * b - 4 * a * cc) + fimx],
];
module.exports = {
  slug: "equacao-do-segundo-grau-formula-de-bhaskara", titulo: "A fórmula de Bháskara",
  chamada: "A fórmula que resolve qualquer equação do 2º grau.",
  abertura: "Ao completar quadrados em uma equação com coeficientes quaisquer, obtemos uma fórmula que vale para todas as equações do 2º grau.",
  rotulo: "Fórmula",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. O número ${m(r`\Delta = b^{2}-4ac`)} é o discriminante da equação ${m("ax^{2}+bx+c = 0")}. Se ${m(r`\Delta \geq 0`)}, então as raízes reais são dadas por`)
    + `<div class="formula">${bloco(r`x = \dfrac{-b \pm \sqrt{\Delta}}{2a}.`)}</div>`
    + p(`Se ${m(r`\Delta < 0`)}, então a equação não tem raiz real.`),
  antes: { enun: `Na equação ${m("2x^{2}-7x+3 = 0")}, identifique ${m("a")}, ${m("b")} e ${m("c")}.`,
    conta: al([["a", "2"], ["b", "-7"], ["c", "3"]]),
    fim: "Cada coeficiente leva consigo o seu sinal." },
  demonstracao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. Partimos da equação geral e completamos o quadrado, um passo de cada vez.`)
    + al([["ax^{2}+bx+c", "0"]])
    + etapa("I", "Dividir por a")
    + p(`Como ${m(r`a \neq 0`)}, dividimos todos os termos por ${m("a")}. Assim, o coeficiente de ${m("x^{2}")} passa a ser 1.`)
    + al([[r`\dfrac{ax^{2}}{a}+\dfrac{bx}{a}+\dfrac{c}{a}`, r`\dfrac{0}{a}`], [r`x^{2}+\dfrac{b}{a}x+\dfrac{c}{a}`, "0"]])
    + etapa("II", "Isolar os termos com x")
    + p(`Subtraímos ${m(r`\dfrac{c}{a}`)} dos dois membros.`)
    + al([[r`x^{2}+\dfrac{b}{a}x`, r`-\dfrac{c}{a}`]])
    + etapa("III", "Encontrar o termo que completa o quadrado")
    + p(`Tomamos o coeficiente de ${m("x")}, que é ${m(r`\dfrac{b}{a}`)}, calculamos a sua metade e elevamos essa metade ao quadrado.`)
    + al([[r`\dfrac{1}{2} \cdot \dfrac{b}{a}`, r`\dfrac{b}{2a}`], [r`\left(\dfrac{b}{2a}\right)^{2}`, r`\dfrac{b^{2}}{4a^{2}}`]])
    + etapa("IV", "Somar esse termo aos dois membros")
    + al([[r`x^{2}+\dfrac{b}{a}x+\dfrac{b^{2}}{4a^{2}}`, r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c}{a}`]])
    + etapa("V", "Reconhecer o trinômio quadrado perfeito")
    + p(`O primeiro membro tem a forma ${m("p^{2}+2pq+q^{2}")}, com ${m("p = x")} e ${m(r`q = \dfrac{b}{2a}`)}. De fato, temos:`)
    + al([[r`x^{2}+2 \cdot x \cdot \dfrac{b}{2a}+\left(\dfrac{b}{2a}\right)^{2}`, r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c}{a}`]])
    + p(`Pelo quadrado da soma, ${m("p^{2}+2pq+q^{2} = (p+q)^{2}")}. Logo:`)
    + al([[r`\left(x+\dfrac{b}{2a}\right)^{2}`, r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c}{a}`]])
    + etapa("VI", "Somar as frações do segundo membro")
    + p(`O denominador comum é ${m("4a^{2}")}. Para isso, multiplicamos o numerador e o denominador da segunda fração por ${m("4a")}.`)
    + al([[r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c}{a}`, r`\dfrac{b^{2}}{4a^{2}}-\dfrac{c \cdot 4a}{a \cdot 4a}`], ["", r`\dfrac{b^{2}}{4a^{2}}-\dfrac{4ac}{4a^{2}}`], ["", r`\dfrac{b^{2}-4ac}{4a^{2}}`]])
    + p(`O numerador ${m("b^{2}-4ac")} é o discriminante, representado por ${m(r`\Delta`)}. Assim, a equação fica:`)
    + al([[r`\left(x+\dfrac{b}{2a}\right)^{2}`, r`\dfrac{\Delta}{4a^{2}}`]])
    + etapa("VII", "Escrever o segundo membro como um quadrado")
    + p(`O primeiro membro é um quadrado e não pode ser negativo. Como ${m("4a^{2}")} é positivo, a equação só tem raiz real se ${m(r`\Delta \geq 0`)}. Nesse caso, temos ${m(r`\Delta = (\sqrt{\Delta})^{2}`)} e ${m("4a^{2} = (2a)^{2}")}. Logo:`)
    + al([[r`\left(x+\dfrac{b}{2a}\right)^{2}`, r`\left(\dfrac{\sqrt{\Delta}}{2a}\right)^{2}`]])
    + p("Dois números que têm o mesmo quadrado são iguais ou opostos. Portanto:")
    + al([[r`x+\dfrac{b}{2a}`, r`\pm \dfrac{\sqrt{\Delta}}{2a}`]])
    + etapa("VIII", "Isolar x")
    + p(`Subtraímos ${m(r`\dfrac{b}{2a}`)} dos dois membros. As duas frações têm o mesmo denominador, e por isso somamos os numeradores.`)
    + al([["x", r`-\dfrac{b}{2a} \pm \dfrac{\sqrt{\Delta}}{2a}`], ["x", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`]])
    + p("Portanto, demonstramos a fórmula de Bháskara."),
  atencao: `Se ${m("b")} é negativo, então ${m("-b")} é positivo. Por exemplo, se ${m("b = -7")}, então ${m("-b = 7")} e ${m("b^{2} = (-7)^{2} = 49")}.`,
  exemplos: [
    { enun: `Resolva a equação ${m("x^{2}-5x+6 = 0")} no conjunto dos números reais.`,
      intro: "A equação tem os três termos, e por isso usamos a fórmula de Bháskara.",
      agora: { enun: `Resolva a equação ${m("x^{2}-7x+10 = 0")} no conjunto dos números reais.`, intro: "Calculamos o discriminante e usamos a fórmula.",
        conta: delta(1, -7, 10) + form(1, -7, 9) + ou("x = 5", "x = 2"), fim: `${c("2", "5")}.` },
      passos: passos("a = 1,\\ b = -5\\ \\text{e}\\ c = 6", 1, -5, 6, al([["x", r`\dfrac{5 \pm \sqrt{1}}{2}`], ["x", r`\dfrac{5 \pm 1}{2}`]]) + p("Calculamos cada raiz separadamente.") + al([["x_{1}", r`\dfrac{5+1}{2} = 3`], ["x_{2}", r`\dfrac{5-1}{2} = 2`]])),
      fim: `${c("2", "3")}.` },
    { enun: `Resolva a equação ${m("2x^{2}+3x-2 = 0")} no conjunto dos números reais.`,
      intro: "O coeficiente c é negativo, e por isso é preciso cuidar dos sinais.",
      agora: { enun: `Resolva a equação ${m("3x^{2}-5x-2 = 0")} no conjunto dos números reais.`, intro: "Calculamos o discriminante e usamos a fórmula.",
        conta: delta(3, -5, -2) + form(3, -5, 49) + ou("x = 2", r`x = -\dfrac{1}{3}`), fim: `${c(r`-\dfrac{1}{3}`, "2")}.` },
      passos: passos("a = 2,\\ b = 3\\ \\text{e}\\ c = -2", 2, 3, -2, al([["x", r`\dfrac{-3 \pm \sqrt{25}}{4}`], ["x", r`\dfrac{-3 \pm 5}{4}`]]) + p("Calculamos cada raiz separadamente.") + al([["x_{1}", r`\dfrac{-3+5}{4} = \dfrac{1}{2}`], ["x_{2}", r`\dfrac{-3-5}{4} = -2`]])),
      fim: `${c("-2", r`\dfrac{1}{2}`)}.` },
  ],
  exercicios: [
    { enun: `O discriminante da equação ${m("x^{2}-3x-4 = 0")} é`,
      alts: [m("-7"), "7", "9", "25", "41"], certa: "D",
      retorno: ["Confira o sinal do produto quando c é negativo.", "Confira o quadrado de b e o sinal do produto.", "O discriminante tem mais uma parcela além do quadrado de b.", null, "Confira os valores de a, b e c."],
      dicas: ["Identifique a, b e c.", "Escreva a fórmula do discriminante.", "O número c é negativo."],
      intro: "Identificamos os coeficientes e substituímos.",
      passos: [["Calcular", delta(1, -3, -4)]], fim: "o discriminante é 25." },
    { enun: `O conjunto solução da equação ${m("x^{2}-8x+15 = 0")}, nos números reais, é`,
      alts: [c("-5", "-3"), c("3", "5"), c("-3", "5"), c("6", "10"), c("-15", "-1")], certa: "B",
      retorno: ["Qual é o sinal de −b quando b é negativo?", null, "Substitua cada número na equação.", "Falta uma divisão no final da fórmula.", "Substitua cada número na equação."],
      dicas: ["Calcule o discriminante.", "Na fórmula, −b é igual a 8.", "Divida por 2a."],
      intro: "Usamos a fórmula de Bháskara.",
      passos: passos("a = 1,\\ b = -8\\ \\text{e}\\ c = 15", 1, -8, 15, al([["x", r`\dfrac{8 \pm 2}{2}`]]) + al([["x_{1}", r`\dfrac{8+2}{2} = 5`], ["x_{2}", r`\dfrac{8-2}{2} = 3`]])), fim: `${c("3", "5")}.` },
    { enun: `O conjunto solução da equação ${m("-x^{2}+2x+3 = 0")}, nos números reais, é`,
      alts: [c("-3", "1"), c("1", "3"), c("-3", "-1"), c("-6", "2"), c("-1", "3")], certa: "E",
      retorno: ["Qual é o sinal do denominador quando a é negativo?", "Substitua cada número na equação.", "Substitua cada número na equação.", "Confira o denominador da fórmula.", null],
      dicas: ["O coeficiente a é −1.", "O denominador 2a é negativo.", "Cuide do sinal de cada divisão."],
      intro: "O coeficiente a é negativo.",
      passos: passos("a = -1,\\ b = 2\\ \\text{e}\\ c = 3", -1, 2, 3, al([["x", r`\dfrac{-2 \pm 4}{-2}`]]) + al([["x_{1}", r`\dfrac{-2+4}{-2} = -1`], ["x_{2}", r`\dfrac{-2-4}{-2} = 3`]])), fim: `${c("-1", "3")}.` },
    { enun: `O conjunto solução da equação ${m("x^{2}-4x+1 = 0")}, nos números reais, é`,
      alts: [c(r`2-\sqrt{3}`, r`2+\sqrt{3}`), c(r`-2-\sqrt{3}`, r`-2+\sqrt{3}`), c(r`4-\sqrt{3}`, r`4+\sqrt{3}`), c(r`2-\sqrt{5}`, r`2+\sqrt{5}`), c(r`4-\sqrt{12}`, r`4+\sqrt{12}`)], certa: "A",
      retorno: [null, "Qual é o sinal de −b?", "O termo −b também é dividido pelo denominador.", "Confira o sinal dentro do discriminante.", "Falta dividir por 2a."],
      dicas: ["O discriminante não é um quadrado perfeito.", "Simplifique a raiz de 12.", "Divida os dois termos do numerador por 2."],
      intro: "A raiz do discriminante permanece indicada.",
      passos: passos("a = 1,\\ b = -4\\ \\text{e}\\ c = 1", 1, -4, 1, al([["x", r`\dfrac{4 \pm \sqrt{12}}{2}`], ["", r`\dfrac{4 \pm 2\sqrt{3}}{2}`], ["", r`2 \pm \sqrt{3}`]])), fim: `${c(r`2-\sqrt{3}`, r`2+\sqrt{3}`)}.` },
    { enun: `Um terreno retangular tem 40 m² de área, e o comprimento tem 3 m a mais que a largura. O perímetro do terreno é`,
      alts: ["13 m", "20 m", "26 m", "32 m", "40 m"], certa: "C",
      retorno: ["O perímetro soma quantos lados?", "Calcule as duas dimensões e confira o produto delas.", null, "Calcule as duas dimensões e confira o produto delas.", "Essa é a medida da área. O que o enunciado pede?"],
      dicas: ["Chame a largura de x.", "Escreva a área como um produto.", "A largura é uma medida, e por isso é positiva."],
      intro: `Seja ${m("x")} a largura, em metros. O comprimento é ${m("x+3")}.`,
      passos: [["Montar a equação", al([["x(x+3)", "40"], ["x^{2}+3x-40", "0"]])],
        ["Calcular o discriminante", delta(1, 3, -40)],
        ["Usar a fórmula", form(1, 3, 169) + al([["x_{1}", r`\dfrac{-3+13}{2} = 5`], ["x_{2}", r`\dfrac{-3-13}{2} = -8`]]) + p("Como x representa uma medida, a raiz negativa não convém. A largura é 5 m e o comprimento é 8 m.")],
        ["Calcular o perímetro", al([[r`2 \cdot 5+2 \cdot 8`, "26"]])]], fim: "o perímetro é 26 m." },
    { enun: `<b class="lab">Desafio.</b> A diferença entre a maior e a menor raiz da equação ${m("(2x-1)(x+3) = x^{2}+11")} é`,
      alts: [m("-5"), "5", "7", "9", "14"], certa: "D",
      retorno: ["Essa é a soma das raízes. O que o enunciado pede?", "Confira os sinais ao subtrair a menor raiz.", "Essa é uma das raízes, sem o sinal. O que o enunciado pede?", null, "Confira o denominador da fórmula."],
      dicas: ["Desenvolva o produto.", "Deixe zero no segundo membro.", "Subtrair um número negativo é somar o oposto."],
      intro: "Primeiro, escrevemos a equação na forma geral.",
      passos: [["Simplificar", al([["2x^{2}+5x-3", "x^{2}+11"], ["x^{2}+5x-14", "0"]])],
        ["Calcular o discriminante", delta(1, 5, -14)],
        ["Usar a fórmula", form(1, 5, 81) + al([["x_{1}", r`\dfrac{-5+9}{2} = 2`], ["x_{2}", r`\dfrac{-5-9}{2} = -7`]])],
        ["Calcular a diferença", al([["2-(-7)", "9"]])]], fim: "a diferença é 9." },
  ],
};
