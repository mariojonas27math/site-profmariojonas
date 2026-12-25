const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
const sub = (t) => `<p><b>${t}</b></p>`;
const testa = (b, c, a) => al([[`${b}^{2}+${c}^{2}`, `${b*b}+${c*c}`], ["", `${b*b+c*c}`], [`${a}^{2}`, `${a*a}`]]);
const euc = (x, y) => al([["b", "m^{2}-n^{2}"], ["", `${x}^{2}-${y}^{2}`], ["", `${x*x-y*y}`]]) + al([["c", "2mn"], ["", r`2 \cdot ${x} \cdot ${y}`], ["", `${2*x*y}`]]) + al([["a", "m^{2}+n^{2}"], ["", `${x}^{2}+${y}^{2}`], ["", `${x*x+y*y}`]]);
const post = {
  slug: "ternas-pitagoricas", titulo: "Ternas pitagóricas",
  chamada: "Triângulos retângulos com lados de medidas inteiras.",
  abertura: "Os números 3, 4 e 5 são inteiros e medem os lados de um triângulo retângulo. Veremos como reconhecer e como construir outros grupos de números com essa propriedade.",
  definicao: p(`Uma <b>terna pitagórica</b> é formada por três números inteiros positivos ${m("(b, c, a)")} tais que:`)
    + `<div class="formula">${bloco("a^{2} = b^{2} + c^{2}")}</div>` + p("Escrevemos primeiro as medidas dos catetos e, por último, a da hipotenusa. A terna é <b>primitiva</b> quando o máximo divisor comum dos três números é 1."),
  antes: { enun: `Compare ${m("3^{2}+4^{2}")} com ${m("5^{2}")}.`, conta: testa(3, 4, 5), fim: "Os dois resultados são iguais a 25, portanto (3, 4, 5) é uma terna pitagórica." },
  rotuloDemo: "Demonstrações",
  demonstracao: sub("Os três números formam mesmo um triângulo retângulo")
    + p(`Seja um triângulo de lados ${m("a")}, ${m("b")} e ${m("c")}, com ${m("a^{2}=b^{2}+c^{2}")}. Construímos um triângulo retângulo de catetos ${m("b")} e ${m("c")} e chamamos de ${m("h")} a hipotenusa. Pelo Teorema de Pitágoras e pela hipótese:`)
    + al([["h^{2}", "b^{2}+c^{2}"], ["h^{2}", "a^{2}"], [r`\sqrt{h^{2}}`, r`\sqrt{a^{2}}`], ["|h|", "|a|"], ["h", "a"]])
    + p("A última igualdade vale porque as medidas são positivas. Os dois triângulos têm os três lados respectivamente iguais e, por isso, são congruentes. Logo, o primeiro também é retângulo.")
    + sub("Os múltiplos de uma terna também são ternas")
    + p(`Sejam ${m("(b, c, a)")} uma terna e ${m("k")} um inteiro positivo. Partimos da relação da terna e multiplicamos os dois membros por ${m("k^{2}")}:`)
    + al([["b^{2}+c^{2}", "a^{2}"], ["k^{2}(b^{2}+c^{2})", "k^{2}a^{2}"], ["k^{2}b^{2}+k^{2}c^{2}", "k^{2}a^{2}"], ["(kb)^{2}+(kc)^{2}", "(ka)^{2}"]])
    + p(`Portanto, ${m("(kb, kc, ka)")} também é uma terna pitagórica.`)
    + sub("Fórmula de Euclides")
    + p(`Sejam ${m("m")} e ${m("n")} inteiros positivos, com ${m("m>n")}. Então os números abaixo formam uma terna:`)
    + `<div class="formula">${bloco(r`b = m^{2}-n^{2}, \quad c = 2mn, \quad a = m^{2}+n^{2}`)}</div>`
    + p("Para demonstrar, calculamos a soma dos quadrados dos catetos:")
    + al([["b^{2}+c^{2}", "(m^{2}-n^{2})^{2}+(2mn)^{2}"], ["", "m^{4}-2m^{2}n^{2}+n^{4}+4m^{2}n^{2}"], ["", "m^{4}+2m^{2}n^{2}+n^{4}"], ["", "(m^{2}+n^{2})^{2}"], ["", "a^{2}"]])
    + p(`A terna obtida é primitiva quando ${m("m")} e ${m("n")} não têm divisor comum maior que 1 e um deles é par e o outro é ímpar. Essa última afirmação é usada aqui sem demonstração.`),
  geometria: p("Multiplicar uma terna por 2 dobra os três lados do triângulo. Os ângulos não mudam, ou seja, os triângulos são semelhantes.")
    + fig("ternas-semelhantes", 290, "Triângulo retângulo de lados 3, 4 e 5 ao lado de outro, semelhante, de lados 6, 8 e 10"),
  atencao: "Três números inteiros nem sempre formam uma terna: é preciso testar a relação. Para obter um múltiplo, multiplicamos os três números pelo mesmo fator. Somar o mesmo número aos três não conserva a terna.",
  exemplos: [
    { enun: "Verifique se 8, 15 e 17 formam uma terna pitagórica.", intro: "O maior número é o único que pode ser a hipotenusa.",
      passos: [["Calcular os quadrados", testa(8, 15, 17)], ["Comparar", p("A soma dos quadrados dos dois menores é igual ao quadrado do maior.")]], fim: "(8, 15, 17) é uma terna pitagórica.",
      agora: { enun: "Verifique se 6, 8 e 11 formam uma terna pitagórica.", intro: "Testamos a relação com 11 como maior número:", conta: testa(6, 8, 11) + p("Os resultados 100 e 121 são diferentes."), fim: "(6, 8, 11) não é uma terna pitagórica." } },
    { enun: `Obtenha a terna da fórmula de Euclides para ${m("m=3")} e ${m("n=2")}.`, intro: "Substituímos os dois valores nas três expressões.",
      passos: [["Calcular os três números", euc(3, 2)]], fim: "a terna é (5, 12, 13).",
      agora: { enun: `Obtenha a terna da fórmula de Euclides para ${m("m=4")} e ${m("n=1")}.`, intro: "Substituímos os valores:", conta: euc(4, 1), fim: "a terna é (15, 8, 17)." } },
    { enun: "Um triângulo retângulo tem hipotenusa de 39 cm e um cateto de 15 cm. Determine a medida do outro cateto.", intro: "Os números conhecidos são múltiplos de uma terna, o que evita calcular quadrados grandes.",
      passos: [["Encontrar a terna de origem", al([["15", r`3 \cdot 5`], ["39", r`3 \cdot 13`]]) + p("Reconhecemos a terna (5, 12, 13), multiplicada por 3.")], ["Calcular o cateto", al([[r`3 \cdot 12`, "36"]])]], fim: "o outro cateto mede 36 cm.",
      agora: { enun: "Os catetos de um triângulo retângulo medem 18 cm e 24 cm. Determine a medida da hipotenusa usando uma terna.", intro: "Os catetos são 6 vezes os números 3 e 4:", conta: al([["18", r`6 \cdot 3`], ["24", r`6 \cdot 4`], [r`6 \cdot 5`, "30"]]), fim: "a hipotenusa mede 30 cm." } },
  ],
  exercicios: [
    { enun: "A única terna pitagórica entre as opções é", alts: ["(8, 12, 15)", "(9, 12, 16)", "(12, 35, 37)", "(10, 24, 27)", "(6, 7, 8)"], certa: "C",
      retorno: ["Some os quadrados de 8 e 12 e compare com o quadrado de 15.", "Some os quadrados de 9 e 12 e compare com o quadrado de 16.", null, "Some os quadrados de 10 e 24 e compare com o quadrado de 27.", "Some os quadrados de 6 e 7 e compare com o quadrado de 8."],
      dicas: ["O maior número deve ser a hipotenusa.", "Compare a soma dos dois quadrados menores com o maior quadrado.", "O quadrado de 37 é 1 369."],
      intro: "Testamos a relação pitagórica.", passos: [["Testar a terna (12, 35, 37)", testa(12, 35, 37)], ["Comparar", p("Os resultados são iguais. Nas demais opções, são diferentes.")]], fim: "(12, 35, 37) é uma terna pitagórica." },
    { enun: "Entre as ternas abaixo, a primitiva é", alts: ["(20, 21, 29)", "(9, 12, 15)", "(21, 28, 35)", "(16, 30, 34)", "(10, 24, 26)"], certa: "A",
      retorno: [null, "Os três números são divisíveis por um mesmo número maior que 1.", "Observe a tabuada do 7.", "Os três números são pares.", "Os três números são pares."],
      dicas: ["Uma terna primitiva tem máximo divisor comum igual a 1.", "Procure um divisor comum em cada opção.", "Se os três números são pares, a terna não é primitiva."],
      intro: "Procuramos a terna cujos números não têm divisor comum maior que 1.", passos: [["Calcular os divisores comuns", al([[r`\text{MDC}(9,12,15)`, "3"], [r`\text{MDC}(21,28,35)`, "7"], [r`\text{MDC}(16,30,34)`, "2"], [r`\text{MDC}(10,24,26)`, "2"], [r`\text{MDC}(20,21,29)`, "1"]])]], fim: "a terna primitiva é (20, 21, 29)." },
    { enun: "A terna primitiva que dá origem a (45, 60, 75) é", alts: ["(5, 12, 13)", "(9, 12, 15)", "(15, 20, 25)", "(3, 4, 5)", "(8, 15, 17)"], certa: "D",
      retorno: ["Divida os três números de (45, 60, 75) pelo maior divisor comum.", "Essa terna ainda tem um divisor comum maior que 1.", "Essa terna ainda tem um divisor comum maior que 1.", null, "Divida os três números de (45, 60, 75) pelo maior divisor comum."],
      dicas: ["Calcule o máximo divisor comum dos três números.", "O máximo divisor comum é 15.", "Divida cada número por 15."],
      intro: "Dividimos os três números pelo máximo divisor comum.", passos: [["Dividir por 15", al([[r`45 \div 15`, "3"], [r`60 \div 15`, "4"], [r`75 \div 15`, "5"]])]], fim: "a terna primitiva é (3, 4, 5)." },
    { enun: `Pela fórmula de Euclides, com ${m("m=6")} e ${m("n=5")}, obtemos`, alts: ["(1, 60, 61)", "(11, 60, 61)", "(11, 30, 61)", "(25, 60, 36)", "(36, 25, 61)"], certa: "B",
      retorno: [`O primeiro número é a diferença dos quadrados, e não o quadrado da diferença.`, null, `No segundo número há o fator 2.`, `Confira a ordem das três expressões.`, `Os dois primeiros números são ${m("m^{2}-n^{2}")} e ${m("2mn")}.`],
      dicas: ["Calcule os quadrados de 6 e de 5.", "Os catetos são a diferença dos quadrados e o dobro do produto.", "A hipotenusa é a soma dos quadrados."],
      intro: "Substituímos os valores nas três expressões.", passos: [["Calcular os três números", euc(6, 5)]], fim: "a terna é (11, 60, 61)." },
    { enun: "Uma escada de 26 m está apoiada numa parede vertical, com a base a 10 m da parede, sobre um chão horizontal. A altura atingida pela escada na parede é", alts: ["12 m", "16 m", "18 m", "22 m", "24 m"], certa: "E",
      retorno: ["Procure a terna da qual 10 e 26 são múltiplos.", "A relação é entre os quadrados dos lados, e não entre os lados.", "Procure a terna da qual 10 e 26 são múltiplos.", "Procure a terna da qual 10 e 26 são múltiplos.", null],
      dicas: ["A escada é a hipotenusa.", "Divida 10 e 26 por 2.", "Use a terna (5, 12, 13)."],
      intro: "A parede, o chão e a escada formam um triângulo retângulo.", passos: [["Reconhecer a terna", al([["10", r`2 \cdot 5`], ["26", r`2 \cdot 13`]])], ["Calcular a altura", p("Os lados 10 m e 26 m são o dobro de 5 e de 13. Pela terna (5, 12, 13), a altura é o dobro de 12:") + al([["h", r`2 \cdot 12`], ["", "24"]])]], fim: "a escada atinge 24 m de altura." },
    { enun: '<b class="lab">Desafio.</b> Os lados de um triângulo retângulo são proporcionais a 3, 4 e 5, e o seu perímetro é 60 cm. A área desse triângulo, em centímetros quadrados, é', alts: ["150", "187,5", "250", "300", "375"], certa: "A",
      retorno: [null, "A área usa os dois catetos, que formam o ângulo reto.", "A área usa os dois catetos, que formam o ângulo reto.", "A área do triângulo é a metade do produto dos catetos.", "A área usa os dois catetos, e é a metade do produto deles."],
      dicas: [`Escreva os lados como ${m("3k")}, ${m("4k")} e ${m("5k")}.`, `A soma dos três lados é 60.`, "Os catetos são os dois menores lados."],
      intro: "Usamos um múltiplo da terna (3, 4, 5).", passos: [["Encontrar o fator", al([["3k+4k+5k", "60"], ["12k", "60"], ["k", "5"]])], ["Calcular os lados", p("Os lados medem 15 cm, 20 cm e 25 cm. Os catetos são os dois menores.")], ["Calcular a área", al([["A", r`\dfrac{15 \cdot 20}{2}`], ["", "150"]])]], fim: "a área é de 150 cm²." },
  ],
};

// figuras nas resoluções: logo depois da frase que apresenta o triângulo, antes das contas
const comFig = (html, f) => { if (!f) return html; const img = fig(...f); const i = html.indexOf("</p>"); return html.startsWith("<p>") ? html.slice(0, i + 4) + img + html.slice(i + 4) : img + html; };
[null, null, ["ter-ex3", 238, "Triângulo retângulo com catetos x e 15 cm e hipotenusa 39 cm"]].forEach((f, i) => { const x = post.exemplos[i].passos[0]; x[1] = comFig(x[1], f); });
[null, null, ["ter-ex3a", 238, "Triângulo retângulo com catetos 24 cm e 18 cm e hipotenusa x"]].forEach((f, i) => { const x = post.exemplos[i].agora; x.conta = comFig(x.conta, f); });
[null, null, null, null, ["ter-q5", 140, "Escada de 26 m apoiada na parede, com a base a 10 m dela e o topo à altura h"], ["ter-q6", 214, "Triângulo retângulo com catetos 4k e 3k e hipotenusa 5k"]].forEach((f, i) => { const x = post.exercicios[i].passos[0]; x[1] = comFig(x[1], f); });
module.exports = post;
