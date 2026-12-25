const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
const f = (a, b) => r`\dfrac{${a}}{${b}}`;
const simp = (a, b, d) => al([[f(a, b), f(r`${a} \div ${d}`, r`${b} \div ${d}`)], ["", f(a / d, b / d)]]);
module.exports = {
  slug: "razao", titulo: "Razão",
  chamada: "A comparação de duas grandezas por meio de um quociente.",
  abertura: "Numa caixa há 6 lápis verdes e 3 azuis. Dizer que há 2 verdes para cada azul é comparar as duas quantidades por uma divisão.",
  definicao: p(`Sejam ${m("a")} e ${m("b")} números reais, com ${m(r`b \neq 0`)}. A <b>razão</b> de ${m("a")} para ${m("b")} é o quociente:`)
    + `<div class="formula">${bloco(f("a", "b"))}</div>` + p(`Também se escreve ${m("a:b")}. O número ${m("a")} é o <b>antecedente</b> e ${m("b")} é o <b>consequente</b>, a referência da comparação.`),
  antes: { enun: `Simplifique a fração ${m(f(12, 18))}.`, conta: simp(12, 18, 6), fim: "Dividimos o numerador e o denominador pelo mesmo número não nulo." },
  rotulo: "Definição", rotuloDemo: "Razões equivalentes",
  demonstracao: p(`Multiplicar os dois termos de uma razão por um mesmo número ${m("k")}, com ${m(r`k \neq 0`)}, não altera o seu valor:`)
    + al([[f(r`k \cdot a`, r`k \cdot b`), f("k", "k") + r` \cdot ` + f("a", "b")], ["", r`1 \cdot ` + f("a", "b")], ["", f("a", "b")]])
    + p(`Dividir os dois termos por ${m("k")} é o mesmo que multiplicá-los por ${m(f(1, "k"))}. Logo, a propriedade vale também para a divisão. As razões que têm o mesmo valor são chamadas <b>equivalentes</b>.`),
  geometria: p("As duas barras têm o mesmo comprimento. A parte pintada é igual nas duas, embora a segunda tenha o dobro de divisões.")
    + fig("razao-barras", 320, "Duas barras iguais, uma com 2 de 5 partes pintadas e outra com 4 de 10")
    + al([[f(2, 5), f(4, 10)]]),
  atencao: "A ordem importa: a razão de meninos para meninas não é a razão de meninas para meninos. Ao comparar uma parte com o total, some todas as partes. Medidas da mesma grandeza devem estar na mesma unidade.",
  exemplos: [
    { enun: "Um estojo tem 8 canetas pretas e 12 azuis. Determine a razão das azuis para as pretas e a razão das azuis para o total.", intro: "Em cada razão, a primeira quantidade citada fica no numerador.",
      passos: [["Comparar azuis com pretas", simp(12, 8, 4)], ["Calcular o total", al([["8+12", "20"]])], ["Comparar azuis com o total", simp(12, 20, 4)]],
      fim: `as razões são ${m(f(3, 2))} e ${m(f(3, 5))}.`,
      agora: { enun: "Uma turma tem 10 meninas e 15 meninos. Determine a razão de meninas para meninos e a razão de meninas para o total.", intro: "Calculamos o total e montamos as duas razões:", conta: simp(10, 15, 5) + al([["10+15", "25"]]) + simp(10, 25, 5), fim: `as razões são ${m(f(2, 3))} e ${m(f(2, 5))}.` } },
    { enun: "Duas fitas medem 75 cm e 1,5 m. Determine a razão do comprimento da primeira para o da segunda.", intro: "As medidas são da mesma grandeza, por isso usamos a mesma unidade.",
      passos: [["Converter a unidade", al([[r`1{,}5 \text{ m}`, r`150 \text{ cm}`]])], ["Montar e simplificar a razão", simp(75, 150, 75)]],
      fim: `a razão é ${m(f(1, 2))}, isto é, a primeira fita tem metade do comprimento da segunda.`,
      agora: { enun: "Determine a razão de 40 cm para 2 m.", intro: "Escrevemos as duas medidas em centímetros:", conta: al([[r`2 \text{ m}`, r`200 \text{ cm}`]]) + simp(40, 200, 40), fim: `a razão é ${m(f(1, 5))}.` } },
    { enun: "Um ciclista percorre 36 km em 2 h. Determine a sua velocidade média.", intro: "Quando as grandezas são diferentes, a razão mantém as unidades e recebe o nome de taxa.",
      passos: [["Dividir a distância pelo tempo", al([["v", f(r`36 \text{ km}`, r`2 \text{ h}`)], ["", r`18 \text{ km/h}`]])]], fim: "a velocidade média é de 18 km/h.",
      agora: { enun: "Um carro percorre 150 km em 2 h. Determine a sua velocidade média.", intro: "Dividimos a distância pelo tempo:", conta: al([["v", f(r`150 \text{ km}`, r`2 \text{ h}`)], ["", r`75 \text{ km/h}`]]), fim: "a velocidade média é de 75 km/h." } },
  ],
  exercicios: [
    { enun: "Uma caixa tem 15 fichas verdes e 10 amarelas. A razão do número de verdes para o de amarelas é", alts: [m(f(2, 3)), m(f(3, 2)), m(f(5, 3)), m(f(5, 2)), "5"], certa: "B",
      retorno: ["A ordem foi invertida.", null, "O total não é o consequente dessa razão.", "O total não é o antecedente dessa razão.", "A razão é um quociente, e não uma diferença."],
      dicas: ["A quantidade citada primeiro fica no numerador.", "Escreva 15 sobre 10.", "Divida os dois termos por 5."],
      intro: "Montamos a razão na ordem pedida.", passos: [["Montar e simplificar", simp(15, 10, 5)]], fim: `a razão é ${m(f(3, 2))}.` },
    { enun: "Numa cesta há 9 maçãs e 6 peras. A razão do número de peras para o total de frutas é", alts: [m(f(2, 5)), m(f(3, 5)), m(f(2, 3)), m(f(3, 2)), m(f(5, 2))], certa: "A",
      retorno: [null, "Essa é a razão das maçãs para o total.", "O consequente pedido é o total de frutas.", "Essa razão compara maçãs com peras.", "A ordem foi invertida."],
      dicas: ["Calcule o total de frutas.", "O total é 15.", "Simplifique a razão de 6 para 15."],
      intro: "O consequente é o total de frutas.", passos: [["Calcular o total", al([["9+6", "15"]])], ["Montar e simplificar", simp(6, 15, 3)]], fim: `a razão é ${m(f(2, 5))}.` },
    { enun: "Um retângulo tem largura de 45 cm e comprimento de 1,2 m. A razão da largura para o comprimento é", alts: [m(f(3, 80)), m(f(3, 11)), m(f(3, 8)), m(f(8, 3)), m(f(75, 2))], certa: "C",
      retorno: ["Confira a conversão: 1 m tem 100 cm.", "O comprimento é o consequente, sem somar a largura.", null, "A ordem foi invertida.", "As duas medidas precisam estar na mesma unidade."],
      dicas: ["Use a mesma unidade nas duas medidas.", "O comprimento mede 120 cm.", "Divida os dois termos por 15."],
      intro: "Convertemos o comprimento para centímetros.", passos: [["Converter a unidade", al([[r`1{,}2 \text{ m}`, r`120 \text{ cm}`]])], ["Montar e simplificar", simp(45, 120, 15)]], fim: `a razão é ${m(f(3, 8))}.` },
    { enun: "Um carro percorreu 420 km com 35 L de combustível. O seu consumo médio foi de", alts: ["8 km/L", "9 km/L", "10 km/L", "12 km/L", "455 km/L"], certa: "D",
      retorno: ["Multiplique o consumo por 35 e compare com 420.", "Multiplique o consumo por 35 e compare com 420.", "Multiplique o consumo por 35 e compare com 420.", null, "O consumo médio é um quociente, e não uma soma."],
      dicas: ["O consumo compara a distância com o volume.", "Divida os quilômetros pelos litros.", "Calcule 420 dividido por 35."],
      intro: "Calculamos a taxa de quilômetros por litro.", passos: [["Dividir a distância pelo volume", al([[f(r`420 \text{ km}`, r`35 \text{ L}`), r`12 \text{ km/L}`]])]], fim: "o consumo médio foi de 12 km/L." },
    { enun: "Numa turma de 40 estudantes, a razão do número de meninas para o de meninos é " + m(f(3, 5)) + ". O número de meninas é", alts: ["5", "15", "24", "25", "37"], certa: "B",
      retorno: ["Esse é o valor de cada parte. Quantas partes correspondem às meninas?", null, "O total tem 8 partes, e não 5.", "Esse é o número de meninos.", "A razão não indica uma diferença de 3 estudantes."],
      dicas: ["Para cada 3 meninas há 5 meninos.", "Ao todo são 8 partes iguais.", "Cada parte tem 5 estudantes."],
      intro: "Dividimos o total em partes iguais, 3 de meninas e 5 de meninos.", passos: [["Calcular o valor de cada parte", al([["3+5", "8"], [r`40 \div 8`, "5"]])], ["Calcular o número de meninas", al([[r`3 \cdot 5`, "15"]])]], fim: "há 15 meninas na turma." },
    { enun: '<b class="lab">Desafio.</b> Numa caixa com 20 fichas, a razão do número de azuis para o de amarelas é ' + m(f(2, 3)) + ". Depois de acrescentar 5 fichas azuis, essa razão passa a ser", alts: [m(f(13, 25)), m(f(2, 3)), m(f(7, 8)), m(f(12, 13)), m(f(13, 12))], certa: "E",
      retorno: ["Essa razão compara as azuis com o total. O pedido é azuis para amarelas.", "As fichas acrescentadas mudam a razão.", "Primeiro descubra quantas fichas há de cada cor.", "A ordem foi invertida.", null],
      dicas: ["Divida as 20 fichas em 5 partes iguais.", "Havia 8 azuis e 12 amarelas.", "Some 5 apenas às azuis."],
      intro: "Primeiro descobrimos quantas fichas há de cada cor.", passos: [["Calcular as quantidades iniciais", al([[r`20 \div (2+3)`, "4"], [r`2 \cdot 4`, "8"], [r`3 \cdot 4`, "12"]])], ["Acrescentar as fichas azuis", al([["8+5", "13"]])], ["Montar a nova razão", p("Ficam 13 azuis e 12 amarelas.") + bloco(f(13, 12))]], fim: `a razão passa a ser ${m(f(13, 12))}.` },
  ],
};
