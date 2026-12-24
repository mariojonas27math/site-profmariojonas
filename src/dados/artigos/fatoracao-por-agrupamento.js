const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
module.exports = {
  slug: "fatoracao-por-agrupamento", titulo: "Agrupamento",
  chamada: "Fator comum duas vezes.",
  abertura: "Às vezes não existe um fator comum a todos os termos, mas existe um em cada grupo deles.",
  rotulo: "Método",
  definicao: p(`Sejam ${m("a")}, ${m("b")}, ${m("x")} e ${m("y")} números reais. Na <b>fatoração por agrupamento</b>, separamos os termos em grupos, colocamos o fator comum de cada grupo em evidência e, depois, o fator que se repete:`)
    + `<div class="formula">${bloco("ax+ay+bx+by = (a+b)(x+y).")}</div>`,
  antes: { enun: `Fatore ${m("x(a-3)+5(a-3)")} no caderno.`,
    conta: al([["x(a-3)+5(a-3)", "(a-3)(x+5)"]]),
    fim: `O fator comum é a expressão inteira ${m("(a-3)")}.` },
  demonstracao: p(`Chamamos de ${m("E")} a expressão ${m("ax+ay+bx+by")}.`)
    + p("Colocamos um fator em evidência em cada par de termos. Os dois grupos passam a ter o mesmo fator entre parênteses:")
    + al([["E", "ax+ay+bx+by"], ["", "a(x+y)+b(x+y)"], ["", "(a+b)(x+y)"]])
    + p(`<b>Outra forma de olhar.</b> Também podemos juntar os termos que têm ${m("x")} e os que têm ${m("y")}. O resultado é o mesmo:`)
    + al([["E", "(ax+bx)+(ay+by)"], ["", "x(a+b)+y(a+b)"], ["", "(a+b)(x+y)"]])
    + p(`Logo, ${m("ax+ay+bx+by = (a+b)(x+y)")} para quaisquer números reais ${m("a")}, ${m("b")}, ${m("x")} e ${m("y")}.`)
    + p("Quando falta um termo para formar os grupos, podemos adicionar o mesmo número a ambos os membros de uma igualdade. Por exemplo:")
    + al([["xy+2x+3y", "10"], ["xy+2x+3y+6", "16"], ["(x+3)(y+2)", "16"]]),
  geometria: p(`Para ${m("a")}, ${m("b")}, ${m("x")} e ${m("y")} positivos, o retângulo de lados ${m("a+b")} e ${m("x+y")} é formado por quatro retângulos.`)
    + fig("agrupamento", 230, "Retângulo de lados a mais b e x mais y dividido em quatro retângulos de áreas ax, bx, ay e by")
    + p("A soma das quatro áreas é igual à área do retângulo grande."),
  atencao: `Ao colocar um número negativo em evidência, os sinais dentro dos parênteses mudam: ${m("-bx+by = -b(x-y)")}.`,
  exemplos: [
    { enun: `Fatore ${m("xy+3x+2y+6")}.`,
      intro: "Não há fator comum aos quatro termos. Vamos agrupar dois a dois.",
      agora: { enun: `Fatore ${m("ab+4a+5b+20")} usando o mesmo procedimento.`, intro: `Chamando a expressão de ${m("E")}, agrupamos os termos com ${m("a")} e, depois, os outros dois:`,
        conta: al([["E", "a(b+4)+5(b+4)"], ["", "(a+5)(b+4)"]]), fim: `a forma fatorada é ${m("(a+5)(b+4)")}.` },
      passos: [["Colocar um fator em evidência em cada grupo", p(`Chamamos a expressão de ${m("E")}:`) + al([["E", "(xy+3x)+(2y+6)"], ["", "x(y+3)+2(y+3)"]])],
        ["Colocar o binômio em evidência", al([["E", "(x+2)(y+3)"]])]],
      fim: `a forma fatorada é ${m("(x+2)(y+3)")}.` },
    { enun: `Fatore ${m("ax-ay-2x+2y")}.`,
      intro: "No segundo grupo, colocamos um número negativo em evidência.",
      agora: { enun: `Fatore ${m("ab-3a-4b+12")} usando o mesmo procedimento.`, intro: `Chamando a expressão de ${m("E")}, colocamos ${m("-4")} em evidência no segundo grupo:`,
        conta: al([["E", "a(b-3)-4(b-3)"], ["", "(a-4)(b-3)"]]), fim: `a forma fatorada é ${m("(a-4)(b-3)")}.` },
      passos: [["Fatorar cada grupo", p(`Chamamos a expressão de ${m("E")}:`) + al([["E", "(ax-ay)+(-2x+2y)"], ["", "a(x-y)-2(x-y)"]])],
        ["Colocar o binômio em evidência", al([["E", "(a-2)(x-y)"]])]],
      fim: `a forma fatorada é ${m("(a-2)(x-y)")}.` },
  ],
  exercicios: [
    { enun: `A forma fatorada de ${m("ax+ay+3x+3y")} é`,
      alts: [m("3a(x+y)"), m("(a+3)(x+y)"), m("(a+x)(3+y)"), m("(a+3)xy"), m("(a-3)(x+y)")], certa: "B",
      retorno: ["Nem todos os termos têm o fator 3 ou o fator \\(a\\).", null, "Desenvolva o produto. Aparecem os quatro termos do enunciado?", "Os termos são somados dentro dos parênteses.", "Confira o sinal do segundo grupo."],
      dicas: ["Agrupe os dois primeiros e os dois últimos.", `No primeiro grupo, o fator comum é ${m("a")}.`, `O binômio ${m("x+y")} aparece nos dois grupos.`],
      intro: `Agrupamos os termos dois a dois. Chamamos a expressão de ${m("E")}.`,
      passos: [["Fatorar cada grupo e o binômio", al([["E", "a(x+y)+3(x+y)"], ["", "(a+3)(x+y)"]])]],
      fim: `a forma fatorada é ${m("(a+3)(x+y)")}.` },
    { enun: `A forma fatorada de ${m("ab-2a+5b-10")} é`,
      alts: [m("(a-5)(b-2)"), m("(a+5)(b+2)"), m("(a-2)(b+5)"), m("(a+5)(b-2)"), m("(a+2)(b-5)")], certa: "D",
      retorno: ["Confira o sinal do número que sai em evidência no segundo grupo.", "Confira o sinal dentro dos parênteses.", "Desenvolva o produto e compare os termos em \\(a\\) e em \\(b\\).", null, "Desenvolva o produto e compare os coeficientes de \\(a\\) e de \\(b\\)."],
      dicas: [`No primeiro grupo, coloque ${m("a")} em evidência.`, "No segundo, coloque 5 em evidência.", `O binômio comum é ${m("b-2")}.`],
      intro: `Colocamos ${m("a")} em evidência no primeiro grupo e 5 no segundo. Chamamos a expressão de ${m("E")}.`,
      passos: [["Fatorar cada grupo e o binômio", al([["E", "a(b-2)+5(b-2)"], ["", "(a+5)(b-2)"]])]],
      fim: `a forma fatorada é ${m("(a+5)(b-2)")}.` },
    { enun: `A forma fatorada de ${m("x^{3}+2x^{2}+3x+6")} é`,
      alts: [m("(x+2)(x^{2}+3)"), m("(x+3)(x^{2}+2)"), m("x^{2}(x+2)+3"), m("(x+2)(x+3)"), m("(x-2)(x^{2}-3)")], certa: "A",
      retorno: [null, "Desenvolva o produto e confira o termo com \\(x^{2}\\).", "Essa expressão ainda é uma soma. Fatore também o segundo grupo.", "Qual é o grau desse produto? Compare com o do enunciado.", "Todos os termos do enunciado são positivos."],
      dicas: ["O agrupamento também vale com potências.", `No primeiro grupo, coloque ${m("x^{2}")} em evidência.`, `O binômio comum é ${m("x+2")}.`],
      intro: `Agrupamos os dois primeiros e os dois últimos termos. Chamamos a expressão de ${m("E")}.`,
      passos: [["Fatorar cada grupo e o binômio", al([["E", "x^{2}(x+2)+3(x+2)"], ["", "(x+2)(x^{2}+3)"]])]],
      fim: `a forma fatorada é ${m("(x+2)(x^{2}+3)")}.` },
    { enun: `A forma fatorada de ${m("ax-bx-ay+by")} é`,
      alts: [m("(a+b)(x-y)"), m("(a-b)(x+y)"), m("(a+b)(x+y)"), m("(a-x)(b-y)"), m("(a-b)(x-y)")], certa: "E",
      retorno: ["Confira o sinal do termo com \\(b\\) e \\(x\\).", "Ao colocar o sinal negativo em evidência, os sinais dentro dos parênteses mudam.", "Há termos negativos no enunciado.", "Desenvolva o produto. Os quatro termos aparecem?", null],
      dicas: [`No primeiro grupo, coloque ${m("x")} em evidência.`, `No segundo, coloque ${m("-y")} em evidência.`, `O binômio comum é ${m("a-b")}.`],
      intro: `No segundo grupo, o fator em evidência é negativo. Chamamos a expressão de ${m("E")}.`,
      passos: [["Fatorar cada grupo e o binômio", al([["E", "x(a-b)-y(a-b)"], ["", "(a-b)(x-y)"]])]],
      fim: `a forma fatorada é ${m("(a-b)(x-y)")}.` },
    { enun: `Se ${m("a+b=8")} e ${m("x+y=5")}, o valor de ${m("ax+ay+bx+by")} é`,
      alts: ["3", "13", "40", "64", "80"], certa: "C",
      retorno: ["Confira a operação entre os dois fatores.", "Depois de fatorar, que operação liga os dois binômios?", null, "Os dois binômios têm valores diferentes.", "Cada parcela aparece uma vez só."],
      dicas: ["Não é preciso descobrir as quatro letras.", "Fatore por agrupamento.", `A expressão é ${m("(a+b)(x+y)")}.`],
      intro: `Fatoramos primeiro e substituímos depois. Chamamos a expressão de ${m("E")}.`,
      passos: [["Fatorar e substituir", al([["E", "(a+b)(x+y)"], ["", r`8 \cdot 5`], ["", "40"]])]],
      fim: `o valor da expressão é 40.` },
    { enun: `<b class="lab">Desafio.</b> O número de pares ${m("(x, y)")} de inteiros positivos tais que ${m("xy+2x+3y=29")} é`,
      alts: ["1", "2", "3", "4", "5"], certa: "B",
      retorno: ["Considere também a troca dos valores entre os dois fatores.", null, "Verifique se \\(x\\) e \\(y\\) são positivos em cada caso.", "Nem todo divisor fornece uma solução, pois \\(x\\) e \\(y\\) devem ser positivos.", "Confira, em cada caso, se \\(x\\) e \\(y\\) são inteiros positivos."],
      dicas: ["Adicione um número a ambos os membros para poder agrupar.", "Adicione 6 a ambos os membros.", `Somando 6 a ambos os membros, obtemos ${m("(x+3)(y+2)=35")}. Analise os divisores de 35 e verifique em quais casos ${m("x")} e ${m("y")} são positivos.`],
      intro: "Adicionando 6 a ambos os membros, obtemos um produto no primeiro membro.",
      passos: [["Fatorar", al([["xy+2x+3y+6", "35"], ["x(y+2)+3(y+2)", "35"], ["(x+3)(y+2)", "35"]])],
        ["Analisar os divisores de 35", p(`Os divisores positivos de 35 são 1, 5, 7 e 35. Como ${m("x+3")} é um deles, analisamos cada caso.`)
        + p(`Se ${m(r`x+3=1`)}, então ${m("x=-2")}. Como ${m("x")} é um inteiro positivo, esse caso não convém.`)
        + p(`Se ${m(r`x+3=5`)}, então ${m("y+2=7")}. Logo, ${m("x=2")} e ${m("y=5")}.`)
        + p(`Se ${m(r`x+3=7`)}, então ${m("y+2=5")}. Logo, ${m("x=4")} e ${m("y=3")}.`)
        + p(`Se ${m(r`x+3=35`)}, então ${m("y+2=1")}, logo ${m("y=-1")}. Como ${m("y")} é um inteiro positivo, esse caso não convém.`)]],
      fim: `existem exatamente dois pares: ${m("(2, 5)")} e ${m("(4, 3)")}.` },
  ],
};
