const { m, al, p, bloco, fig } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const S = (t) => m(`S = \\{${t}\\}`);
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));
const fr = (num, den) => { const g = mdc(num, den) * Math.sign(den); const a = num / g, b = den / g; return b === 1 ? `${a}` : `${a < 0 ? "-" : ""}\\dfrac{${Math.abs(a)}}{${b}}`; };
// discriminante e Bháskara: fórmula e, embaixo, a substituição
function bhaskara(a, b, c) {
  const D = b * b - 4 * a * c, s = Math.sqrt(D);
  return [
    ["Calcular o discriminante", al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(c)}`], ["", `${D}`]])],
    ["Aplicar a fórmula de Bháskara", al([["x", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`], ["", `\\dfrac{-${n(b)} \\pm \\sqrt{${D}}}{2 \\cdot ${n(a)}}`], ["", `\\dfrac{${-b} \\pm ${s}}{${2 * a}}`]])
      + al([["x_{1}", `\\dfrac{${-b}+${s}}{${2 * a}} = ${fr(-b + s, 2 * a)}`], ["x_{2}", `\\dfrac{${-b}-${s}}{${2 * a}} = ${fr(-b - s, 2 * a)}`]])],
  ];
}

const escolher = (t) => ["Escolher a incógnita", p(t)];
const montar = (t) => ["Montar a equação", t];

module.exports = {
  slug: "equacao-do-segundo-grau-problemas", titulo: "Problemas com equações do 2º grau",
  chamada: "Como montar a equação a partir do enunciado e interpretar as raízes.",
  abertura: "Em um problema, a equação não vem pronta. Primeiro a montamos a partir do enunciado e, depois de resolver, decidimos quais raízes respondem à pergunta.",
  rotulo: "Método",
  definicao: p("Para resolver um problema, seguimos quatro etapas:")
    + p("<b>I)</b> escolher a incógnita e dizer o que ela representa;")
    + p("<b>II)</b> escrever as outras quantidades em função dela e montar a equação;")
    + p("<b>III)</b> resolver a equação;")
    + p("<b>IV)</b> verificar quais raízes atendem ao enunciado e responder ao que foi perguntado."),
  antes: { enun: `Escreva em linguagem algébrica o produto de um número inteiro ${m("x")} pelo seu sucessor.`, conta: p(`O sucessor de ${m("x")} é ${m("x+1")}.`) + al([["x(x+1)", "x^{2}+x"]]), fim: `o produto é ${m("x(x+1)")}.` },
  rotuloDemo: "Como traduzir o enunciado",
  demonstracao: p(`Seja ${m("x")} um número. Algumas expressões aparecem com frequência.`)
    + p(`O dobro do número: ${m("2x")}.`)
    + p(`O quadrado do número: ${m("x^{2}")}.`)
    + p(`O número aumentado de 3: ${m("x+3")}.`)
    + p(`Se o número é inteiro, o seu sucessor é ${m("x+1")}.`)
    + p(`<b>Soma conhecida.</b> Se dois números têm soma 15 e um deles é ${m("x")}, então o outro, que chamamos de ${m("y")}, é obtido assim:`)
    + al([["x+y", "15"], ["y", "15-x"]])
    + p(`<b>Perímetro conhecido.</b> Se um retângulo tem perímetro 34 e um dos lados mede ${m("x")}, então o outro lado, de medida ${m("y")}, é obtido assim:`)
    + al([["2x+2y", "34"], ["x+y", "17"], ["y", "17-x"]]),
  atencao: "Nem toda raiz da equação é resposta do problema. Medidas e contagens, por exemplo, não podem ser negativas. Responda também exatamente ao que foi perguntado.",
  exemplos: [
    { enun: "O produto de dois números inteiros positivos e consecutivos é 132. Quais são esses números?", intro: "Os números consecutivos diferem de uma unidade.",
      passos: [escolher(`Seja ${m("x")} o menor número. Então, o outro é ${m("x+1")}.`),
        montar(al([["x(x+1)", "132"], ["x^{2}+x", "132"], ["x^{2}+x-132", "0"]])),
        ...bhaskara(1, 1, -132),
        ["Interpretar as raízes", p(`Os números são positivos. Por isso, a raiz ${m("-12")} não convém. Para ${m("x = 11")}, o outro número é 12.`) + al([[r`11 \cdot 12`, "132"]])]],
      fim: "os números são 11 e 12.",
      agora: { enun: "O produto de dois números inteiros positivos e consecutivos é 72. Quais são esses números?", intro: `Sejam ${m("x")} e ${m("x+1")} os números.`,
        conta: al([["x(x+1)", "72"], ["x^{2}+x-72", "0"], [r`\Delta`, "289"], ["x_{1}", "8"], ["x_{2}", "-9"]]) + p(`A raiz ${m("-9")} não convém.`), fim: "os números são 8 e 9." } },
    { enun: "Um terreno retangular tem área de 84 m². O comprimento tem 5 m a mais que a largura. Quais são as dimensões do terreno?", intro: "A área do retângulo é o produto da largura pelo comprimento.",
      passos: [escolher(`Seja ${m("x")} a largura, em metros. Então, o comprimento é ${m("x+5")}.`) ,
        montar(fig("problema-terreno", 240, "Retângulo de largura x, comprimento x mais 5 e área 84 metros quadrados") + al([["x(x+5)", "84"], ["x^{2}+5x", "84"], ["x^{2}+5x-84", "0"]])),
        ...bhaskara(1, 5, -84),
        ["Interpretar as raízes", p(`A largura é uma medida. Por isso, a raiz ${m("-12")} não convém. Para ${m("x = 7")}, o comprimento é:`) + al([["x+5", "7+5"], ["", "12"]])]],
      fim: "o terreno mede 7 m de largura e 12 m de comprimento.",
      agora: { enun: "Um retângulo tem área de 40 cm². O comprimento tem 3 cm a mais que a largura. Quais são as suas dimensões?", intro: `Sejam ${m("x")} a largura e ${m("x+3")} o comprimento.`,
        conta: al([["x(x+3)", "40"], ["x^{2}+3x-40", "0"], [r`\Delta`, "169"], ["x_{1}", "5"], ["x_{2}", "-8"]]) + p(`A raiz ${m("-8")} não convém.`), fim: "o retângulo mede 5 cm por 8 cm." } },
    { enun: "Um canteiro retangular tem perímetro de 34 m e área de 70 m². Quais são as medidas dos seus lados?", intro: "Usamos o perímetro para escrever um lado em função do outro.",
      passos: [["Escolher a incógnita", p(`Seja ${m("x")} um dos lados, em metros, e ${m("y")} o outro.`) + al([["2x+2y", "34"], ["x+y", "17"], ["y", "17-x"]])],
        montar(al([["x(17-x)", "70"], ["17x-x^{2}", "70"], ["-x^{2}+17x-70", "0"], ["x^{2}-17x+70", "0"]])),
        ...bhaskara(1, -17, 70),
        ["Interpretar as raízes", p("As duas raízes são positivas. Calculamos o outro lado em cada caso.") + al([["17-10", "7"], ["17-7", "10"]]) + p("Os dois casos descrevem o mesmo retângulo.")]],
      fim: "os lados medem 7 m e 10 m.",
      agora: { enun: "Um retângulo tem perímetro de 26 m e área de 40 m². Quais são as medidas dos seus lados?", intro: `Sejam ${m("x")} e ${m("13-x")} os lados.`,
        conta: al([["x(13-x)", "40"], ["x^{2}-13x+40", "0"], [r`\Delta`, "9"], ["x_{1}", "8"], ["x_{2}", "5"]]), fim: "os lados medem 5 m e 8 m." } },
  ],
  exercicios: [
    { enun: "A frase “o quadrado de um número, mais o dobro desse número, é igual a 35” corresponde à equação",
      alts: [m("x+2x = 35"), m("x^{2}+x^{2} = 35"), m("x^{2}+2 = 35"), m("x^{2}+2x = 35"), m("(x+2)^{2} = 35")], certa: "D",
      retorno: ["Releia: aparece o quadrado do número.", "Releia o que significa o dobro de um número.", "O dobro é do número, e não apenas 2.", null, "O quadrado é apenas do número."],
      dicas: ["Chame o número de x.", "O quadrado é x ao quadrado.", "O dobro é 2x. Some as duas expressões."],
      intro: "Traduzimos cada parte da frase.", passos: [["Traduzir", p(`O quadrado do número é ${m("x^{2}")} e o dobro é ${m("2x")}.`) + al([["x^{2}+2x", "35"]])]], fim: `a equação é ${m("x^{2}+2x = 35")}.` },
    { enun: "O quadrado de um número positivo, mais o dobro desse número, é igual a 35. Esse número é",
      alts: ["4", "5", "6", "7", "35"], certa: "B",
      retorno: ["Substitua esse valor no enunciado.", null, "Substitua esse valor no enunciado.", "Confira o sinal da raiz que você escolheu.", "Esse é o resultado da expressão, e não o número."],
      dicas: ["Monte a equação.", "A equação é x ao quadrado, mais 2x, menos 35, igual a zero.", "Calcule o discriminante e escolha a raiz positiva."],
      intro: "Montamos a equação.", passos: [montar(al([["x^{2}+2x-35", "0"]])), ...bhaskara(1, 2, -35), ["Interpretar", p(`O número é positivo. Por isso, a raiz ${m("-7")} não convém.`)]], fim: "o número é 5." },
    { enun: "A soma de dois números é 15 e o produto deles é 54. O maior desses números é",
      alts: ["6", "8", "9", "12", "15"], certa: "C",
      retorno: ["Esse é um dos números, mas a pergunta pede o maior.", "Calcule o produto com o outro número.", null, "Calcule o produto com o outro número.", "Esse é o valor da soma."],
      dicas: ["Chame um número de x.", "O outro é 15 menos x.", "Monte o produto, resolva e escolha o maior."],
      intro: `Sejam ${m("x")} e ${m("15-x")} os números.`, passos: [montar(al([["x(15-x)", "54"], ["x^{2}-15x+54", "0"]])), ...bhaskara(1, -15, 54), ["Responder", p("Os números são 9 e 6.")]], fim: "o maior número é 9." },
    { enun: "O número de diagonais de um polígono convexo de n lados é " + m(r`\dfrac{n(n-3)}{2}`) + ". O número de lados do polígono que tem 35 diagonais é",
      alts: ["7", "10", "14", "35", "70"], certa: "B",
      retorno: ["Confira o sinal da raiz que você escolheu.", null, "Substitua esse valor na expressão das diagonais.", "Esse é o número de diagonais.", "Esse é o dobro do número de diagonais."],
      dicas: ["Iguale a expressão a 35.", "Multiplique os dois membros por 2.", "Você obtém n ao quadrado, menos 3n, menos 70, igual a zero."],
      intro: "Igualamos a expressão a 35.", passos: [montar(al([[r`\dfrac{n(n-3)}{2}`, "35"], ["n(n-3)", "70"], ["n^{2}-3n-70", "0"]])), ...bhaskara(1, -3, -70).map(([t, c]) => [t, c.replace(/x_\{/g, "n_{").replace(/x &=/g, "n &=")]), ["Interpretar", p(`O número de lados é positivo. Por isso, a raiz ${m("-7")} não convém.`)]], fim: "o polígono tem 10 lados." },
    { enun: "O comprimento de um retângulo é o dobro da largura, e a área é 50 m². O perímetro desse retângulo é",
      alts: ["5 m", "10 m", "15 m", "25 m", "30 m"], certa: "E",
      retorno: ["Esse é o valor da largura.", "Esse é o valor do comprimento.", "Essa é a soma de apenas dois lados.", "Confira quantos lados entram no perímetro.", null],
      dicas: ["Chame a largura de x.", "O comprimento é 2x. Monte a área.", "Depois de achar x, some os quatro lados."],
      intro: `Sejam ${m("x")} a largura e ${m("2x")} o comprimento.`,
      passos: [montar(al([[r`x \cdot 2x`, "50"], ["x^{2}", "25"], ["|x|", "5"], ["x", r`\pm 5`]]) + p("A largura é positiva. Portanto, mede 5 m, e o comprimento mede 10 m.")), ["Calcular o perímetro", al([[r`2 \cdot 5+2 \cdot 10`, "30"]])]], fim: "o perímetro é 30 m." },
    { enun: `<b class="lab">Desafio.</b> Uma foto de 20 cm por 30 cm recebe uma moldura de largura constante. A área total, da foto com a moldura, é 1 200 cm². A largura da moldura é`,
      alts: ["2 cm", "5 cm", "10 cm", "15 cm", "30 cm"], certa: "B",
      retorno: ["Calcule a área total com essa largura.", null, "A moldura aparece dos dois lados da foto.", "Calcule a área total com essa largura.", "Essa medida vem da raiz negativa."],
      dicas: ["Faça um desenho e chame a largura da moldura de x.", "Cada dimensão total ganha x duas vezes.", "A equação é (20 + 2x)(30 + 2x) = 1 200."],
      intro: "A moldura aumenta cada dimensão dos dois lados.",
      passos: [escolher(`Seja ${m("x")} a largura da moldura, em centímetros.`),
        montar(fig("problema-moldura", 200, "Foto de 20 por 30 centímetros dentro de uma moldura de largura x nos quatro lados") + al([["(20+2x)(30+2x)", "1\\,200"], ["600+40x+60x+4x^{2}", "1\\,200"], ["4x^{2}+100x-600", "0"], ["x^{2}+25x-150", "0"]])),
        ...bhaskara(1, 25, -150),
        ["Interpretar as raízes", p(`A largura é uma medida. Por isso, a raiz ${m("-30")} não convém.`)]],
      fim: "a largura da moldura é 5 cm." },
  ],
};
