const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
// discriminante: fórmula e, embaixo, a substituição
const delta = (a, b, c) => al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(c)}`], ["", `${b * b - 4 * a * c}`]]);
const contar = (abc, a, b, c, concl) => [
  ["Identificar os coeficientes", p(`Temos ${m(abc)}.`)],
  ["Calcular o discriminante", delta(a, b, c)],
  ["Analisar o sinal", p(concl)],
];
const paraK = (b) => [
  ["Identificar os coeficientes", p(`Temos ${m(`a = 1,\\ b = ${b}\\ \\text{e}\\ c = k`)}.`)],
  ["Escrever o discriminante", al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot 1 \\cdot k`], ["", `${b * b}-4k`]])],
  ["Igualar a zero", p("A equação tem uma única raiz real quando o discriminante é zero.") + al([[`${b * b}-4k`, "0"], ["4k", `${b * b}`], ["k", `${b * b / 4}`]])],
];
module.exports = {
  slug: "equacao-do-segundo-grau-discriminante", titulo: "O discriminante",
  chamada: "Quantas raízes reais a equação tem, sem resolvê-la.",
  abertura: "Antes de calcular as raízes, podemos descobrir quantas delas são reais. Para isso, basta o sinal de um número: o discriminante.",
  rotulo: "Propriedade",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}, e seja ${m(r`\Delta = b^{2}-4ac`)} o discriminante da equação ${m("ax^{2}+bx+c = 0")}. No conjunto dos números reais:`)
    + `<ul><li>se ${m(r`\Delta > 0`)}, então a equação tem duas raízes distintas;</li><li>se ${m(r`\Delta = 0`)}, então a equação tem uma única raiz, ${m(r`x = -\dfrac{b}{2a}`)};</li><li>se ${m(r`\Delta < 0`)}, então a equação não tem raiz.</li></ul>`,
  antes: { enun: `Calcule o discriminante da equação ${m("x^{2}-5x+4 = 0")}.`,
    conta: delta(1, -5, 4), fim: "O discriminante é 9." },
  demonstracao: p(`No post da fórmula de Bháskara, completamos o quadrado e chegamos à igualdade abaixo, equivalente a ${m("ax^{2}+bx+c = 0")}.`)
    + al([[r`\left(x+\dfrac{b}{2a}\right)^{2}`, r`\dfrac{\Delta}{4a^{2}}`]])
    + p(`O denominador ${m("4a^{2}")} é positivo, pois ${m(r`a \neq 0`)}. Portanto, o sinal do segundo membro é o sinal de ${m(r`\Delta`)}. Há três casos.`)
    + etapa("I", "Discriminante positivo")
    + p(`Se ${m(r`\Delta > 0`)}, então ${m(r`\sqrt{\Delta}`)} é um número real positivo. Dois números que têm o mesmo quadrado são iguais ou opostos. Portanto:`)
    + al([[r`x+\dfrac{b}{2a}`, r`\pm \dfrac{\sqrt{\Delta}}{2a}`]])
    + p("Escrevemos cada raiz separadamente.")
    + al([["x_{1}", r`\dfrac{-b+\sqrt{\Delta}}{2a}`], ["x_{2}", r`\dfrac{-b-\sqrt{\Delta}}{2a}`]])
    + p("Para verificar que as raízes são diferentes, subtraímos a segunda da primeira.")
    + al([["x_{1}-x_{2}", r`\dfrac{-b+\sqrt{\Delta}-(-b-\sqrt{\Delta})}{2a}`], ["", r`\dfrac{-b+\sqrt{\Delta}+b+\sqrt{\Delta}}{2a}`], ["", r`\dfrac{2\sqrt{\Delta}}{2a}`], ["", r`\dfrac{\sqrt{\Delta}}{a}`]])
    + p("Essa diferença não é zero. Logo, há duas raízes reais distintas.")
    + etapa("II", "Discriminante igual a zero")
    + p(`Se ${m(r`\Delta = 0`)}, então o segundo membro é zero.`)
    + al([[r`\left(x+\dfrac{b}{2a}\right)^{2}`, r`\dfrac{0}{4a^{2}}`], [r`\left(x+\dfrac{b}{2a}\right)^{2}`, "0"]])
    + p("O único número cujo quadrado é zero é o próprio zero. Portanto:")
    + al([[r`x+\dfrac{b}{2a}`, "0"], ["x", r`-\dfrac{b}{2a}`]])
    + p("Logo, há uma única raiz real.")
    + etapa("III", "Discriminante negativo")
    + p(`Se ${m(r`\Delta < 0`)}, então o segundo membro é negativo. O primeiro membro é o quadrado de um número real e, por isso, não pode ser negativo. Logo, nenhum número real satisfaz a equação.`)
    + p("Portanto, o sinal do discriminante determina o número de raízes reais."),
  atencao: `Discriminante zero não significa equação sem raiz. Se ${m(r`\Delta = 0`)}, então há uma raiz real. A equação não tem raiz real somente quando ${m(r`\Delta < 0`)}.`,
  exemplos: [
    { enun: `Quantas raízes reais tem a equação ${m("3x^{2}-5x+2 = 0")}?`,
      intro: "Não é necessário resolver a equação. Basta o sinal do discriminante.",
      agora: { enun: `Quantas raízes reais tem a equação ${m("4x^{2}-4x+1 = 0")}?`, intro: "Calculamos o discriminante.",
        conta: delta(4, -4, 1), fim: "como o discriminante é zero, a equação tem uma única raiz real." },
      passos: contar("a = 3,\\ b = -5\\ \\text{e}\\ c = 2", 3, -5, 2, `Temos ${m(r`\Delta > 0`)}.`),
      fim: "a equação tem duas raízes reais distintas." },
    { enun: `Resolva a equação ${m("x^{2}-4x+5 = 0")} no conjunto dos números reais.`,
      intro: "Começamos pelo discriminante.",
      agora: { enun: `Resolva a equação ${m("2x^{2}+3x+4 = 0")} no conjunto dos números reais.`, intro: "Calculamos o discriminante.",
        conta: delta(2, 3, 4), fim: `como o discriminante é negativo, ${m(r`S = \varnothing`)}.` },
      passos: contar("a = 1,\\ b = -4\\ \\text{e}\\ c = 5", 1, -4, 5, `Temos ${m(r`\Delta < 0`)}. Nenhum número real é a raiz quadrada de um número negativo.`),
      fim: `o conjunto solução é vazio: ${m(r`S = \varnothing`)}.` },
    { enun: `Determine o número real ${m("k")} para que a equação ${m("x^{2}-8x+k = 0")} tenha uma única raiz real.`,
      intro: "A condição é sobre o número de raízes, e por isso usamos o discriminante.",
      agora: { enun: `Determine o número real ${m("k")} para que a equação ${m("x^{2}+10x+k = 0")} tenha uma única raiz real.`, intro: "Igualamos o discriminante a zero.",
        conta: al([[r`10^{2}-4 \cdot 1 \cdot k`, "0"], ["100-4k", "0"], ["4k", "100"], ["k", "25"]]), fim: `${m("k = 25")}.` },
      passos: paraK(-8), fim: `${m("k = 16")}.` },
  ],
  exercicios: [
    { enun: `O número de raízes reais da equação ${m("x^{2}+4x+5 = 0")} é`,
      alts: ["0", "1", "2", "3", "4"], certa: "A",
      retorno: [null, "Calcule o discriminante e observe o sinal dele.", "Confira o sinal do discriminante.", "Uma equação do 2º grau pode ter quantas raízes, no máximo?", "O grau da equação limita o número de raízes."],
      dicas: ["Identifique a, b e c.", "Calcule o discriminante.", "Observe se o resultado é positivo, zero ou negativo."],
      intro: "Calculamos o discriminante.",
      passos: [["Calcular", delta(1, 4, 5)], ["Analisar o sinal", p("O discriminante é negativo.")]], fim: "a equação não tem raiz real." },
    { enun: "A equação que tem uma única raiz real é",
      alts: [m("x^{2}-9 = 0"), m("x^{2}+x+1 = 0"), m("x^{2}-10x+25 = 0"), m("x^{2}-5x = 0"), m("x^{2}+4 = 0")], certa: "C",
      retorno: ["Quantos números têm quadrado igual a 9?", "Observe o sinal do discriminante.", null, "Coloque x em evidência e conte as raízes.", "Existe número real com quadrado negativo?"],
      dicas: ["Uma única raiz real corresponde a um discriminante especial.", "O discriminante deve ser zero.", "Calcule o discriminante das equações com os três termos."],
      intro: "Procuramos a equação com discriminante zero.",
      passos: [["Calcular", delta(1, -10, 25)], ["Analisar o sinal", p("O discriminante é zero. Nas demais equações, ele é positivo ou negativo.")]], fim: `a equação é ${m("x^{2}-10x+25 = 0")}.` },
    { enun: `O discriminante da equação ${m("-2x^{2}+3x+5 = 0")} é`,
      alts: [m("-31"), "9", "29", "31", "49"], certa: "E",
      retorno: ["Confira o sinal do produto quando a é negativo.", "O discriminante tem mais uma parcela além do quadrado de b.", "Confira a multiplicação por 4.", "Confira os sinais das duas parcelas.", null],
      dicas: ["O coeficiente a é −2.", "Escreva a fórmula antes de substituir.", "O produto de dois números negativos é positivo."],
      intro: "Identificamos os coeficientes e substituímos.",
      passos: [["Calcular", delta(-2, 3, 5)]], fim: "o discriminante é 49." },
    { enun: `A equação ${m("x^{2}-4x+k = 0")} tem uma única raiz real quando ${m("k")} é igual a`,
      alts: [m("-4"), "4", "8", "12", "16"], certa: "B",
      retorno: ["Confira o sinal ao isolar k.", null, "Confira a divisão por 4.", "Escreva o discriminante e iguale a zero.", "Esse é o quadrado de b. Falta isolar k."],
      dicas: ["Qual deve ser o valor do discriminante?", "Escreva o discriminante com a letra k.", "Iguale a zero e isole k."],
      intro: "Igualamos o discriminante a zero.",
      passos: [["Montar a condição", al([[r`(-4)^{2}-4 \cdot 1 \cdot k`, "0"], ["16-4k", "0"], ["4k", "16"], ["k", "4"]])]], fim: `${m("k = 4")}.` },
    { enun: `A equação ${m("x^{2}-6x+k = 0")} tem duas raízes reais distintas se, e somente se,`,
      alts: [m("k > 9"), m(r`k \leq 9`), m(r`k \geq 9`), m("k < 9"), m("k < 36")], certa: "D",
      retorno: ["Teste um valor maior que 9 e calcule o discriminante.", "O valor 9 produz quantas raízes?", "Teste um valor maior que 9 e calcule o discriminante.", null, "Falta dividir por 4."],
      dicas: ["O discriminante deve ser positivo.", "Escreva o discriminante com a letra k.", "Resolva a desigualdade."],
      intro: "Duas raízes distintas exigem discriminante positivo.",
      passos: [["Escrever o discriminante", al([[r`\Delta`, r`(-6)^{2}-4 \cdot 1 \cdot k`], ["", "36-4k"]])],
        ["Resolver a condição", bloco(r`\begin{aligned}36-4k &> 0\\[4pt] 36 &> 4k\\[4pt] 9 &> k\end{aligned}`)]], fim: `${m("k < 9")}.` },
    { enun: `<b class="lab">Desafio.</b> O maior número inteiro ${m("k")} para o qual a equação ${m("2x^{2}-5x+k = 0")} tem raízes reais é`,
      alts: ["1", "2", "3", "4", "25"], certa: "C",
      retorno: ["Existe um inteiro maior que também serve.", "Existe um inteiro maior que também serve.", null, "Substitua k por 4 e calcule o discriminante.", "Esse número aparece na conta. O que o enunciado pede?"],
      dicas: ["Ter raízes reais permite uma ou duas raízes.", "O discriminante deve ser maior que zero ou igual a zero.", "Depois de resolver, escolha o maior inteiro que serve."],
      intro: "Raízes reais exigem discriminante positivo ou zero.",
      passos: [["Escrever o discriminante", al([[r`\Delta`, r`(-5)^{2}-4 \cdot 2 \cdot k`], ["", "25-8k"]])],
        ["Resolver a condição", bloco(r`\begin{aligned}25-8k &\geq 0\\[4pt] 25 &\geq 8k\\[4pt] \dfrac{25}{8} &\geq k\end{aligned}`)],
        ["Escolher o maior inteiro", p(`Como ${m(r`\dfrac{25}{8} = 3{,}125`)}, o maior inteiro que satisfaz a condição é 3.`)]], fim: `${m("k = 3")}.` },
  ],
};
