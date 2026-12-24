const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
const E = () => `Chamamos a expressão de ${m("E")}.`;
module.exports = {
  slug: "fatoracao-por-soma-e-diferenca-de-cubos", titulo: "Soma e diferença de cubos",
  chamada: "Dois cubos e um sinal entre eles.",
  abertura: `Quando uma expressão é a soma ou a diferença de dois cubos, podemos escrevê-la como um produto de dois fatores.`,
  rotulo: "Identidades",
  definicao: p(`Sejam ${m("a")} e ${m("b")} números reais. A soma e a diferença dos cubos de ${m("a")} e ${m("b")} são fatoradas assim:`)
    + `<div class="formula">${bloco("a^{3}+b^{3} = (a+b)(a^{2}-ab+b^{2}),")}${bloco("a^{3}-b^{3} = (a-b)(a^{2}+ab+b^{2}).")}</div>`
    + p("O primeiro fator tem o mesmo sinal da expressão. No segundo fator, o termo do meio tem o sinal contrário."),
  antes: { enun: `Desenvolva ${m("(x-1)(x^{2}+x+1)")} no caderno.`,
    conta: al([["(x-1)(x^{2}+x+1)", "x^{3}+x^{2}+x-x^{2}-x-1"], ["", "x^{3}-1"]]),
    fim: "Os termos do meio se anulam e restam dois cubos." },
  demonstracao: p(`Partimos de ${m("a^{3}-b^{3}")}. Adicionamos e subtraímos ${m("a^{2}b")} e ${m("ab^{2}")}, o que não altera o valor da expressão:`)
    + al([["a^{3}-b^{3}", "a^{3}-a^{2}b+a^{2}b-ab^{2}+ab^{2}-b^{3}"], ["", "a^{2}(a-b)+ab(a-b)+b^{2}(a-b)"], ["", "(a-b)(a^{2}+ab+b^{2})"]])
    + p(`Ao trocar ${m("b")} por ${m("-b")}, obtemos a primeira identidade:`)
    + al([["a^{3}+b^{3}", "a^{3}-(-b)^{3}"], ["", r`\big[a-(-b)\big]\big[a^{2}+a(-b)+(-b)^{2}\big]`], ["", "(a+b)(a^{2}-ab+b^{2})"]])
    + p("Logo, as duas identidades valem para quaisquer números reais."),
  geometria: p(`Considere ${m("a > b > 0")}. De um cubo de aresta ${m("a")}, retiramos um cubo de aresta ${m("b")}. O que resta se divide em três blocos.`)
    + fig("cubo-menos-cubo", 260, "Cubo de aresta a sem um cubo de aresta b em um dos cantos, dividido nos blocos um, dois e três")
    + p("Os volumes dos blocos são:")
    + al([[r`\text{I}`, "a^{2}(a-b)"], [r`\text{II}`, "ab(a-b)"], [r`\text{III}`, "b^{2}(a-b)"]])
    + p(`A soma dos três volumes é ${m("(a-b)(a^{2}+ab+b^{2})")}.`),
  atencao: `O fator ${m("a^{2}+ab+b^{2}")} não é o quadrado da soma, pois o termo do meio é ${m("ab")}, e não ${m("2ab")}. Além disso, em geral, ${m(r`a^{3}-b^{3} \neq (a-b)^{3}`)}.`,
  exemplos: [
    { enun: `Fatore ${m("x^{3}-8")}.`,
      intro: "Os dois termos são cubos, e há um sinal de menos entre eles.",
      agora: { enun: `Fatore ${m("x^{3}-27")} usando o mesmo procedimento.`, intro: `Temos ${m("27 = 3^{3}")}. ${E()}`,
        conta: al([["E", "(x-3)(x^{2}+3x+9)"]]), fim: `a forma fatorada é ${m("(x-3)(x^{2}+3x+9)")}.` },
      passos: [["Escrever cada termo como um cubo", p(`Temos ${m("8 = 2^{3}")}. Logo, ${m("a = x")} e ${m("b = 2")}.`)],
        ["Aplicar a identidade", al([["x^{3}-2^{3}", r`(x-2)(x^{2}+x \cdot 2+2^{2})`], ["", "(x-2)(x^{2}+2x+4)"]])]],
      fim: `a forma fatorada é ${m("(x-2)(x^{2}+2x+4)")}.` },
    { enun: `Fatore ${m("8x^{3}+27")}.`,
      intro: "Agora há um sinal de mais, e o primeiro termo tem coeficiente.",
      agora: { enun: `Fatore ${m("27x^{3}+1")} usando o mesmo procedimento.`, intro: `Temos ${m("27x^{3} = (3x)^{3}")} e ${m("1 = 1^{3}")}. ${E()}`,
        conta: al([["E", "(3x+1)(9x^{2}-3x+1)"]]), fim: `a forma fatorada é ${m("(3x+1)(9x^{2}-3x+1)")}.` },
      passos: [["Escrever cada termo como um cubo", p(`Temos ${m("8x^{3} = (2x)^{3}")} e ${m("27 = 3^{3}")}.`)],
        ["Aplicar a identidade", al([["(2x)^{3}+3^{3}", r`(2x+3)\big[(2x)^{2}-2x \cdot 3+3^{2}\big]`], ["", "(2x+3)(4x^{2}-6x+9)"]])]],
      fim: `a forma fatorada é ${m("(2x+3)(4x^{2}-6x+9)")}.` },
  ],
  exercicios: [
    { enun: `A forma fatorada de ${m("x^{3}-64")} é`,
      alts: [m("(x-4)(x^{2}-4x+16)"), m("(x-4)(x^{2}+4x+16)"), m("(x-4)(x^{2}+8x+16)"), m("(x+4)(x^{2}-4x+16)"), m("(x-4)^{3}")], certa: "B",
      retorno: ["Confira o sinal do termo do meio no segundo fator.", null, "O termo do meio do segundo fator é o produto dos dois termos. Ele é dobrado?", "Confira o sinal do primeiro fator.", "Desenvolva essa expressão. Restam apenas dois termos?"],
      dicas: ["Os dois termos são cubos.", "Qual número elevado ao cubo é igual a 64?", "Aplique a identidade da diferença de cubos."],
      intro: "Escrevemos 64 como um cubo.",
      passos: [["Aplicar a identidade", al([["x^{3}-4^{3}", "(x-4)(x^{2}+4x+16)"]])]],
      fim: `a forma fatorada é ${m("(x-4)(x^{2}+4x+16)")}.` },
    { enun: `A forma fatorada de ${m("x^{3}+125")} é`,
      alts: [m("(x+5)^{3}"), m("(x+5)(x^{2}+5x+25)"), m("(x+5)(x^{2}-10x+25)"), m("(x+5)(x^{2}-5x+25)"), m("(x-5)(x^{2}+5x+25)")], certa: "D",
      retorno: ["Desenvolva essa expressão. Restam apenas dois termos?", "Confira o sinal do termo do meio no segundo fator.", "O termo do meio do segundo fator é o produto dos dois termos. Ele é dobrado?", null, "Desenvolva essa expressão. Qual é o sinal do último termo?"],
      dicas: ["Os dois termos são cubos.", "Qual número elevado ao cubo é igual a 125?", "O primeiro fator tem o mesmo sinal da expressão."],
      intro: "Escrevemos 125 como um cubo.",
      passos: [["Aplicar a identidade", al([["x^{3}+5^{3}", "(x+5)(x^{2}-5x+25)"]])]],
      fim: `a forma fatorada é ${m("(x+5)(x^{2}-5x+25)")}.` },
    { enun: `A forma fatorada de ${m("2x^{3}-54")} é`,
      alts: [m("2(x-3)(x^{2}+3x+9)"), m("2(x-3)(x^{2}-3x+9)"), m("2(x-3)^{3}"), m("(x-3)(x^{2}+3x+9)"), m("2(x-27)(x^{2}+27x+729)")], certa: "A",
      retorno: [null, "Confira o sinal do termo do meio no segundo fator.", "Desenvolva o cubo dessa diferença. Restam apenas dois termos?", "O fator colocado em evidência continua na expressão.", "Na identidade, usamos os números que estão elevados ao cubo. Qual número elevado ao cubo é igual a 27?"],
      dicas: ["Os dois termos têm um fator comum.", "Coloque o 2 em evidência.", "O que ficou entre parênteses é uma diferença de cubos."],
      intro: "Colocamos o fator comum em evidência e, depois, aplicamos a identidade.",
      passos: [["Colocar o fator comum em evidência", al([["2x^{3}-54", "2(x^{3}-27)"]])], ["Aplicar a identidade", al([["2(x^{3}-3^{3})", "2(x-3)(x^{2}+3x+9)"]])]],
      fim: `a forma fatorada é ${m("2(x-3)(x^{2}+3x+9)")}.` },
    { enun: `Para ${m(r`x \neq 2`)}, a expressão ${m(r`\dfrac{x^{3}-8}{x-2}`)} é igual a`,
      alts: [m("x^{2}+4"), m("x^{2}-2x+4"), m("(x-2)^{2}"), m("x^{2}+4x+4"), m("x^{2}+2x+4")], certa: "E",
      retorno: ["Não simplifique termo a termo. Fatore primeiro o numerador.", "Confira o sinal do termo do meio.", "Não simplifique termo a termo. Fatore primeiro o numerador.", "O termo do meio é o produto dos dois termos. Ele é dobrado?", null],
      dicas: ["Fatore o numerador.", "O numerador é uma diferença de cubos.", `Divida o numerador e o denominador por ${m("x-2")}.`],
      intro: `Fatoramos o numerador. Como ${m(r`x \neq 2`)}, o fator ${m("x-2")} é diferente de zero.`,
      passos: [["Fatorar e simplificar", al([[r`\dfrac{x^{3}-8}{x-2}`, r`\dfrac{(x-2)(x^{2}+2x+4)}{x-2}`], ["", "x^{2}+2x+4"]])]],
      fim: `a expressão é igual a ${m("x^{2}+2x+4")}.` },
    { enun: `Os números reais ${m("x")} e ${m("y")} satisfazem ${m("x-y=4")} e ${m("x^{2}+xy+y^{2}=19")}. O valor de ${m("x^{3}-y^{3}")} é`,
      alts: ["15", "23", "64", "76", "361"], certa: "D",
      retorno: ["Na identidade, os dois fatores são multiplicados. Qual operação você fez?", "Na identidade, os dois fatores são multiplicados. Qual operação você fez?", "O cubo da diferença não é a diferença dos cubos.", null, "Confira qual número representa cada fator da identidade."],
      dicas: ["Não é preciso descobrir x e y.", "Escreva a diferença de cubos como um produto.", "Substitua cada fator pelo valor dado."],
      intro: "Os dois valores dados são os fatores da diferença de cubos.",
      passos: [["Escrever como produto e substituir", al([["x^{3}-y^{3}", "(x-y)(x^{2}+xy+y^{2})"], ["", r`4 \cdot 19`], ["", "76"]])]],
      fim: `o valor de ${m("x^{3}-y^{3}")} é 76.` },
    { enun: `<b class="lab">Desafio.</b> A forma fatorada de ${m("x^{6}-64")}, com coeficientes inteiros, é`,
      alts: [m("(x-2)^{6}"), m("(x^{3}-8)^{2}"), m("(x-2)(x+2)") + "<wbr>" + m("(x^{2}+2x+4)(x^{2}-2x+4)"), m("(x-2)(x+2)") + "<wbr>" + m("(x^{2}+4x+4)(x^{2}-4x+4)"), m("(x-2)(x+2)(x^{4}+16)")], certa: "C",
      retorno: ["Uma potência de uma diferença não é a diferença das potências.", "Desenvolva o quadrado. Aparece um termo com x elevado ao cubo?", null, "O termo do meio de cada fator é o produto dos dois termos. Ele é dobrado?", "Calcule o grau do produto e compare o valor das duas expressões para x = 1."],
      dicas: [`Escreva ${m("x^{6}")} como um quadrado.`, "Aplique primeiro a diferença de quadrados.", "Depois, fatore a soma e a diferença de cubos."],
      intro: "Aplicamos a diferença de quadrados e, depois, as duas identidades dos cubos.",
      passos: [["Fatorar como diferença de quadrados", al([["x^{6}-64", "(x^{3})^{2}-8^{2}"], ["", "(x^{3}-8)(x^{3}+8)"]])],
        ["Fatorar os dois cubos", al([["x^{3}-8", "(x-2)(x^{2}+2x+4)"], ["x^{3}+8", "(x+2)(x^{2}-2x+4)"]])]],
      fim: `a forma fatorada é ${m("(x-2)(x+2)") + "<wbr>" + m("(x^{2}+2x+4)(x^{2}-2x+4)")}.` },
  ],
};
