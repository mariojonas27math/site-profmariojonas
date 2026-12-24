const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const sub = (t) => `<p><b class="lab">${t}</b></p>`;
const S = (t) => m(`S = \\{${t}\\}`);
const fr = (a, b) => `\\dfrac{${a}}{${b}}`;

module.exports = {
  slug: "equacao-do-segundo-grau-atalhos", titulo: "Atalhos para resolver a equação",
  chamada: "Como obter as raízes mais depressa em alguns casos.",
  abertura: "Algumas equações do 2º grau podem ser resolvidas sem calcular o discriminante.",
  rotulo: "Propriedade",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. Considere a equação ${m("ax^{2}+bx+c = 0")}.`)
    + p(`Se ${m("a+b+c = 0")}, então as raízes são`)
    + `<div class="formula">${bloco(r`x_{1} = 1 \quad \text{e} \quad x_{2} = \dfrac{c}{a}.`)}</div>`
    + p(`Se ${m("a-b+c = 0")}, então as raízes são`)
    + `<div class="formula">${bloco(r`x_{1} = -1 \quad \text{e} \quad x_{2} = -\dfrac{c}{a}.`)}</div>`
    + p(`Se ${m("a = 1")}, também vale procurar dois números inteiros com soma ${m("-b")} e produto ${m("c")}. Eles são as raízes.`)
    + p("Quando nenhum atalho se aplica, usamos a fórmula de Bháskara, que resolve qualquer equação do 2º grau."),
  antes: { enun: `Na equação ${m("2x^{2}-7x+5 = 0")}, calcule ${m("a+b+c")}.`,
    conta: al([["a+b+c", "2+(-7)+5"], ["", "0"]]),
    fim: "Basta somar os três coeficientes, cada um com o seu sinal." },
  demonstracao:
    sub(`Primeiro atalho: ${m("a+b+c = 0")}.`)
    + etapa("I", "Substituir x por 1")
    + al([[r`a \cdot 1^{2}+b \cdot 1+c`, r`a \cdot 1+b+c`], ["", "a+b+c"], ["", "0"]])
    + p(`A igualdade é verdadeira. Portanto, ${m("x_{1} = 1")} é raiz.`)
    + etapa("II", "Usar o produto das raízes")
    + al([[r`x_{1} \cdot x_{2}`, r`\dfrac{c}{a}`], [r`1 \cdot x_{2}`, r`\dfrac{c}{a}`], ["x_{2}", r`\dfrac{c}{a}`]])
    + sub(`Segundo atalho: ${m("a-b+c = 0")}.`)
    + etapa("I", "Substituir x por −1")
    + al([[r`a \cdot (-1)^{2}+b \cdot (-1)+c`, r`a \cdot 1-b+c`], ["", "a-b+c"], ["", "0"]])
    + p(`A igualdade é verdadeira. Portanto, ${m("x_{1} = -1")} é raiz.`)
    + etapa("II", "Usar o produto das raízes")
    + al([[r`x_{1} \cdot x_{2}`, r`\dfrac{c}{a}`], [r`(-1) \cdot x_{2}`, r`\dfrac{c}{a}`], ["x_{2}", r`-\dfrac{c}{a}`]])
    + sub(`Terceiro atalho: soma e produto, com ${m("a = 1")}.`)
    + p(`Considere a equação ${m("x^{2}+bx+c = 0")}. Suponha que dois números, ${m("m")} e ${m("n")}, tenham soma ${m("-b")} e produto ${m("c")}.`)
    + etapa("I", "Substituir b e c")
    + p(`De ${m("m+n = -b")}, temos ${m("b = -(m+n)")}. Além disso, ${m(r`c = m \cdot n`)}.`)
    + al([["x^{2}+bx+c", r`x^{2}-(m+n)x+m \cdot n`]])
    + etapa("II", "Aplicar a distributiva")
    + al([["x^{2}+bx+c", r`x^{2}-mx-nx+mn`]])
    + etapa("III", "Agrupar e fatorar")
    + al([["x^{2}+bx+c", "x(x-m)-n(x-m)"], ["", "(x-m)(x-n)"]])
    + etapa("IV", "Usar o produto nulo")
    + p("O produto é zero quando um dos fatores é zero.")
    + al([["x_{1}", "m"], ["x_{2}", "n"]]),
  atencao: `No segundo atalho, o sinal de ${m("b")} é trocado na soma, e a segunda raiz é ${m(r`-\dfrac{c}{a}`)}. No terceiro, a soma dos dois números é ${m("-b")}, e não ${m("b")}.`,
  exemplos: [
    { enun: `Resolva a equação ${m("3x^{2}-7x+4 = 0")}.`,
      intro: "Antes de calcular o discriminante, somamos os coeficientes.",
      passos: [["Somar os coeficientes", al([["a+b+c", "3+(-7)+4"], ["", "0"]])],
        ["Escrever as raízes", al([["x_{1}", "1"], ["x_{2}", r`\dfrac{c}{a} = \dfrac{4}{3}`]])]],
      fim: `${S(r`1,\ \dfrac{4}{3}`)}.`,
      agora: { enun: `Resolva a equação ${m("5x^{2}+2x-7 = 0")}.`, intro: "Somamos os coeficientes.",
        conta: al([["a+b+c", "5+2+(-7) = 0"], ["x_{1}", "1"], ["x_{2}", r`-\dfrac{7}{5}`]]), fim: `${S(r`-\dfrac{7}{5},\ 1`)}.` } },
    { enun: `Resolva a equação ${m("2x^{2}+9x+7 = 0")}.`,
      intro: "A soma dos coeficientes não é zero. Testamos o segundo atalho.",
      passos: [["Calcular a − b + c", al([["a-b+c", "2-9+7"], ["", "0"]])],
        ["Escrever as raízes", al([["x_{1}", "-1"], ["x_{2}", r`-\dfrac{c}{a} = -\dfrac{7}{2}`]])]],
      fim: `${S(r`-\dfrac{7}{2},\ -1`)}.`,
      agora: { enun: `Resolva a equação ${m("4x^{2}-x-5 = 0")}.`, intro: "Testamos o segundo atalho.",
        conta: al([["a-b+c", "4-(-1)+(-5) = 0"], ["x_{1}", "-1"], ["x_{2}", r`-\dfrac{(-5)}{4} = \dfrac{5}{4}`]]), fim: `${S(r`-1,\ \dfrac{5}{4}`)}.` } },
    { enun: `Resolva a equação ${m("x^{2}-9x+20 = 0")} usando a soma e o produto.`,
      intro: "O coeficiente a é igual a 1. Procuramos dois números inteiros.",
      passos: [["Escrever a soma e o produto", al([["m+n", "-b = 9"], [r`m \cdot n`, "c = 20"]])],
        ["Encontrar os números", p("Os pares de inteiros positivos com produto 20 são 1 e 20, 2 e 10, 4 e 5. O par com soma 9 é 4 e 5.")]],
      fim: `${S("4,\\ 5")}.`,
      agora: { enun: `Resolva a equação ${m("x^{2}+2x-15 = 0")}.`, intro: "Procuramos dois números com soma −2 e produto −15.",
        conta: al([["-5+3", "-2"], [r`(-5) \cdot 3`, "-15"]]), fim: `${S("-5,\\ 3")}.` } },
  ],
  exercicios: [
    { enun: `Uma das raízes de ${m("2x^{2}-5x+3 = 0")} é 1. A outra raiz é`,
      alts: [m(r`-\dfrac{3}{2}`), m(r`-\dfrac{2}{3}`), m(r`\dfrac{2}{3}`), m(r`\dfrac{3}{2}`), m("3")], certa: "D",
      retorno: ["Observe o sinal do produto das raízes.", "Confira o sinal e a ordem da divisão.", "Confira qual coeficiente vai no numerador.", null, "O produto das raízes é uma divisão."],
      dicas: ["Some os coeficientes.", "Use o produto das raízes.", "O produto é c dividido por a."],
      intro: "Somamos os coeficientes.",
      passos: [["Verificar a soma", al([["a+b+c", "2-5+3 = 0"]])], ["Calcular a outra raiz", al([["x_{2}", r`\dfrac{c}{a} = \dfrac{3}{2}`]])]], fim: `a outra raiz é ${m(r`\dfrac{3}{2}`)}.` },
    { enun: `Uma das raízes de ${m("3x^{2}+5x+2 = 0")} é −1. A outra raiz é`,
      alts: [m(r`-\dfrac{3}{2}`), m(r`-\dfrac{2}{3}`), m(r`\dfrac{2}{3}`), m("1"), m(r`\dfrac{3}{2}`)], certa: "B",
      retorno: ["Confira a ordem da divisão.", null, "Observe o sinal da segunda raiz.", "Substitua esse valor na equação.", "Confira o sinal e a ordem da divisão."],
      dicas: ["Calcule a − b + c.", "Use o segundo atalho.", "A outra raiz é o oposto de c dividido por a."],
      intro: "Testamos o segundo atalho.",
      passos: [["Verificar a condição", al([["a-b+c", "3-5+2 = 0"]])], ["Calcular a outra raiz", al([["x_{2}", r`-\dfrac{c}{a} = -\dfrac{2}{3}`]])]], fim: `a outra raiz é ${m(r`-\dfrac{2}{3}`)}.` },
    { enun: `Em qual das equações o número 1 é raiz?`,
      alts: [m("2x^{2}+3x-5 = 0"), m("2x^{2}-3x-5 = 0"), m("3x^{2}+4x+1 = 0"), m("x^{2}-5x+5 = 0"), m("x^{2}+x+2 = 0")], certa: "A",
      retorno: [null, "Some os coeficientes com os sinais.", "Os três coeficientes são positivos. Veja o que acontece ao trocar x por 1.", "Faça a soma dos coeficientes.", "Substitua x por 1 e calcule."],
      dicas: ["Substituir x por 1 deixa apenas os coeficientes.", "Some a, b e c em cada equação.", "Procure a soma igual a zero."],
      intro: "O número 1 é raiz quando a soma dos coeficientes é zero.",
      passos: [["Somar os coeficientes", al([["2+3-5", "0"]])]], fim: `1 é raiz de ${m("2x^{2}+3x-5 = 0")}.` },
    { enun: `As raízes de ${m("x^{2}-9x+18 = 0")} são`,
      alts: [m("-6 \\text{ e } -3"), m("-3 \\text{ e } 6"), m("3 \\text{ e } 6"), m("6 \\text{ e } 12"), m("9 \\text{ e } 18")], certa: "C",
      retorno: ["Confira o sinal da soma.", "Confira o sinal do produto.", null, "Calcule o produto desses números.", "Esses são os coeficientes, e não as raízes."],
      dicas: ["Procure dois números pela soma e pelo produto.", "A soma é 9.", "O produto é 18."],
      intro: "Procuramos dois números com soma 9 e produto 18.",
      passos: [["Verificar os números", al([["3+6", "9"], [r`3 \cdot 6`, "18"]])]], fim: `as raízes são ${m("3")} e ${m("6")}.` },
    { enun: `O número 1 é raiz de ${m("4x^{2}+kx-9 = 0")}. Os valores de ${m("k")} e da outra raiz são`,
      alts: [m(r`k = -5 \text{ e } x = \dfrac{9}{4}`), m(r`k = 5 \text{ e } x = -\dfrac{9}{4}`), m(r`k = 5 \text{ e } x = \dfrac{9}{4}`), m(r`k = 13 \text{ e } x = -\dfrac{9}{4}`), m(r`k = 13 \text{ e } x = \dfrac{9}{4}`)], certa: "B",
      retorno: ["Substitua x por 1 e isole k com cuidado.", null, "Observe o sinal de c.", "Confira o sinal de c na soma.", "Confira o sinal de c na soma e no produto."],
      dicas: ["Se 1 é raiz, a soma dos coeficientes é zero.", "Calcule k.", "A outra raiz é c dividido por a."],
      intro: "A soma dos coeficientes é zero.",
      passos: [["Calcular k", al([["4+k-9", "0"], ["k", "5"]])], ["Calcular a outra raiz", al([["x_{2}", r`\dfrac{-9}{4} = -\dfrac{9}{4}`]])]], fim: `${m("k = 5")} e a outra raiz é ${m(r`-\dfrac{9}{4}`)}.` },
    { enun: `<b class="lab">Desafio.</b> Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq b`)}. Uma das raízes de ${m("(a-b)x^{2}+(b-c)x+(c-a) = 0")} é 1. A outra raiz é`,
      alts: [m(fr("a-b", "c-a")), m(fr("a-c", "a-b")), m(fr("b-c", "a-b")), m(fr("c-a", "a-b")), m(fr("c-b", "a-b"))], certa: "D",
      retorno: ["Confira qual coeficiente vai no numerador.", "Observe a ordem da subtração no último coeficiente.", "Para o produto das raízes, escolha o termo sem x.", null, "Confira quais são os três coeficientes."],
      dicas: ["Some os três coeficientes.", "Use o produto das raízes.", "Identifique o coeficiente de x² e o termo sem x."],
      intro: "Somamos os coeficientes.",
      passos: [["Verificar a soma", al([["(a-b)+(b-c)+(c-a)", "0"]])], ["Usar o produto", al([[r`1 \cdot x_{2}`, fr("c-a", "a-b")], ["x_{2}", fr("c-a", "a-b")]])]], fim: `a outra raiz é ${m(fr("c-a", "a-b"))}.` },
  ],
};
