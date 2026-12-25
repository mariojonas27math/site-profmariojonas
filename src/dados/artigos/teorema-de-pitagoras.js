const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
const raiz = (t) => m(r`\sqrt{${t}}`);
// hipotenusa ou cateto, com a raiz e o módulo
const hip = (x, b, c, a2, fim) => al([[`${x}^{2}`, `${b}^{2}+${c}^{2}`], ["", `${b*b}+${c*c}`], ["", `${a2}`], [r`\sqrt{${x}^{2}}`, r`\sqrt{${a2}}`], [`|${x}|`, fim]]);
const cat = (x, a, b) => al([[`${a}^{2}`, `${x}^{2}+${b}^{2}`], [`${a*a}`, `${x}^{2}+${b*b}`], [`${x}^{2}`, `${a*a}-${b*b}`], [`${x}^{2}`, `${a*a-b*b}`], [r`\sqrt{${x}^{2}}`, r`\sqrt{${a*a-b*b}}`], [`|${x}|`, `${Math.sqrt(a*a-b*b)}`]]);
const positivo = (x, v) => p(`Como ${m(x)} é uma medida, temos ${m(`${x}>0`)}. Logo, ${m(`${x} = ${v}`)}.`);
const post = {
  slug: "teorema-de-pitagoras", titulo: "Teorema de Pitágoras",
  chamada: "A relação entre as medidas dos lados de um triângulo retângulo.",
  abertura: "Todo triângulo retângulo tem um ângulo reto. As medidas dos seus três lados obedecem a uma relação que permite calcular uma delas quando conhecemos as outras duas.",
  rotulo: "Teorema",
  definicao: p(`Num triângulo retângulo, o lado oposto ao ângulo reto é a <b>hipotenusa</b>, e os lados que formam o ângulo reto são os <b>catetos</b>. Sejam ${m("a")} a medida da hipotenusa e ${m("b")} e ${m("c")} as medidas dos catetos.`)
    + fig("pit-triangulo", 220, "Triângulo retângulo com catetos b e c e hipotenusa a")
    + p("O quadrado da medida da hipotenusa é igual à soma dos quadrados das medidas dos catetos:")
    + `<div class="formula">${bloco("a^{2} = b^{2} + c^{2}")}</div>`,
  antes: { enun: `Calcule ${m("6^{2}+8^{2}")} e, depois, ${raiz("100")}.`,
    conta: al([["6^{2}+8^{2}", "36+64"], ["", "100"], [r`\sqrt{100}`, "10"]]),
    fim: "Lembre-se de que o quadrado de um número é o produto dele por ele mesmo." },
  demonstracao: p(`Tomamos quatro cópias do triângulo, de catetos ${m("b")} e ${m("c")} e hipotenusa ${m("a")}, e as colocamos nos cantos de um quadrado de lado ${m("b+c")}.`)
    + fig("pit-demonstracao", 250, "Quadrado de lado b mais c com quatro triângulos retângulos nos cantos e um quadrado de lado a no centro")
    + p(`A região central tem os quatro lados de medida ${m("a")}. Em cada ponto em que ela toca o quadrado maior, há um ângulo raso formado pelos dois ângulos agudos do triângulo e pelo ângulo da região central. Como os ângulos agudos somam 90°, o ângulo central mede 90°. Portanto, a região central é um quadrado de área ${m("a^{2}")}.`)
    + p("A área do quadrado maior pode ser calculada de duas maneiras. Pelo lado:") + al([["(b+c)^{2}", "b^{2}+2bc+c^{2}"]])
    + p("Pela soma das regiões, quatro triângulos e o quadrado central:") + al([[r`4 \cdot \dfrac{bc}{2} + a^{2}`, "2bc+a^{2}"]])
    + p("As duas expressões representam a mesma área. Igualamos e subtraímos " + m("2bc") + " dos dois membros:")
    + al([["b^{2}+2bc+c^{2}", "2bc+a^{2}"], ["b^{2}+2bc+c^{2}-2bc", "2bc+a^{2}-2bc"], ["b^{2}+c^{2}", "a^{2}"]])
    + p(`Logo, ${m("a^{2}=b^{2}+c^{2}")} em todo triângulo retângulo.`),
  geometria: p("Sobre cada lado do triângulo de lados 3, 4 e 5 construímos um quadrado. Os dois quadrados menores têm, juntos, a mesma quantidade de quadradinhos que o maior.")
    + fig("pit-quadrados", 270, "Quadrados de áreas 9, 16 e 25 construídos sobre os lados de um triângulo retângulo")
    + al([["9+16", "25"]]),
  atencao: `Em geral, ${m(r`\sqrt{b^{2}+c^{2}} \neq b+c`)}. Primeiro somamos os quadrados e só depois extraímos a raiz. O teorema vale apenas em triângulos retângulos.`,
  exemplos: [
    { enun: "Os catetos de um triângulo retângulo medem 6 cm e 8 cm. Determine a medida da hipotenusa.",
      intro: "Conhecemos os dois catetos, portanto a incógnita é a hipotenusa.",
      passos: [["Aplicar o teorema", p(`Seja ${m("x")} a medida da hipotenusa.`) + hip("x", 6, 8, 100, "10")], ["Analisar o resultado", positivo("x", 10)]],
      fim: "a hipotenusa mede 10 cm.",
      agora: { enun: "Os catetos de um triângulo retângulo medem 5 cm e 12 cm. Determine a medida da hipotenusa.", intro: "A incógnita é a hipotenusa. Aplicamos o teorema:", conta: hip("x", 5, 12, 169, "13") + positivo("x", 13), fim: "a hipotenusa mede 13 cm." } },
    { enun: "Um triângulo retângulo tem hipotenusa de 15 cm e um cateto de 9 cm. Determine a medida do outro cateto.",
      intro: "Agora a hipotenusa é conhecida e a incógnita é um cateto.",
      passos: [["Aplicar o teorema", p(`Seja ${m("x")} a medida do cateto desconhecido.`) + cat("x", 15, 9)], ["Analisar o resultado", positivo("x", 12)]],
      fim: "o outro cateto mede 12 cm.",
      agora: { enun: "Um triângulo retângulo tem hipotenusa de 17 cm e um cateto de 8 cm. Determine a medida do outro cateto.", intro: "A incógnita é um cateto. Aplicamos o teorema:", conta: cat("x", 17, 8) + positivo("x", 15), fim: "o outro cateto mede 15 cm." } },
    { enun: "Os catetos de um triângulo retângulo medem 4 cm e 6 cm. Determine a medida exata da hipotenusa.",
      intro: "Nem sempre a raiz é um número inteiro. Nesse caso, simplificamos o radical.",
      passos: [["Aplicar o teorema", p(`Seja ${m("x")} a medida da hipotenusa.`) + hip("x", 4, 6, 52, r`\sqrt{52}`)],
        ["Simplificar o radical", al([[r`\sqrt{52}`, r`\sqrt{4 \cdot 13}`], ["", r`\sqrt{4} \cdot \sqrt{13}`], ["", r`2\sqrt{13}`]]) + positivo("x", r`2\sqrt{13}`)]],
      fim: `a hipotenusa mede ${m(r`2\sqrt{13}`)} cm.`,
      agora: { enun: "Os catetos de um triângulo retângulo medem 3 cm e 6 cm. Determine a medida exata da hipotenusa.", intro: "Aplicamos o teorema e simplificamos o radical:",
        conta: hip("x", 3, 6, 45, r`\sqrt{45}`) + al([[r`\sqrt{45}`, r`\sqrt{9 \cdot 5}`], ["", r`3\sqrt{5}`]]) + positivo("x", r`3\sqrt{5}`), fim: `a hipotenusa mede ${m(r`3\sqrt{5}`)} cm.` } },
  ],
  exercicios: [
    { enun: "Os catetos de um triângulo retângulo medem 9 cm e 12 cm. A hipotenusa mede",
      alts: ["3 cm", "15 cm", "21 cm", "108 cm", "225 cm"], certa: "B",
      retorno: ["No teorema, os quadrados dos catetos são somados.", null, "Somamos os quadrados dos catetos, e não os próprios catetos.", "O quadrado de um número não é o dobro dele.", "Esse é o quadrado da hipotenusa. Ainda falta extrair a raiz."],
      dicas: ["A incógnita é a hipotenusa.", "Escreva o quadrado da incógnita como a soma dos quadrados dos catetos.", "A soma dos quadrados é 225."],
      intro: "Conhecemos os catetos e aplicamos o teorema.", passos: [["Aplicar o teorema", hip("x", 9, 12, 225, "15")], ["Analisar o resultado", positivo("x", 15)]], fim: "a hipotenusa mede 15 cm." },
    { enun: "A hipotenusa de um triângulo retângulo mede 25 m e um dos catetos mede 7 m. O outro cateto mede",
      alts: ["18 m", "20 m", "22 m", "24 m", "32 m"], certa: "D",
      retorno: ["O teorema relaciona os quadrados dos lados, e não os próprios lados.", "Calcule os quadrados de 25 e de 7 e isole o quadrado da incógnita.", "Calcule os quadrados de 25 e de 7 e isole o quadrado da incógnita.", null, "A hipotenusa é o maior lado. Um cateto não pode ser maior que ela."],
      dicas: ["Qual lado é a hipotenusa?", "O quadrado de 25 é a soma do quadrado de 7 com o quadrado da incógnita.", "Isole o quadrado da incógnita antes de extrair a raiz."],
      intro: "A hipotenusa é conhecida e a incógnita é um cateto.", passos: [["Aplicar o teorema", cat("x", 25, 7)], ["Analisar o resultado", positivo("x", 24)]], fim: "o outro cateto mede 24 m." },
    { enun: "Os catetos de um triângulo retângulo medem 2 cm e 4 cm. A medida exata da hipotenusa, em centímetros, é",
      alts: [m(r`2\sqrt{5}`), "6", "8", "12", "20"], certa: "A",
      retorno: [null, "Somamos os quadrados dos catetos antes de extrair a raiz.", "O quadrado de um número não é o dobro dele, e a soma dos catetos não é a hipotenusa.", "Calcule os quadrados dos catetos e não se esqueça da raiz.", "Esse é o quadrado da hipotenusa. Ainda falta extrair a raiz."],
      dicas: ["Some os quadrados de 2 e de 4.", "O resultado não é um quadrado perfeito.", "Escreva 20 como o produto de 4 por 5."],
      intro: "Aplicamos o teorema e simplificamos o radical.", passos: [["Aplicar o teorema", hip("x", 2, 4, 20, r`\sqrt{20}`)], ["Simplificar o radical", al([[r`\sqrt{20}`, r`\sqrt{4 \cdot 5}`], ["", r`2\sqrt{5}`]]) + positivo("x", r`2\sqrt{5}`)]], fim: `a hipotenusa mede ${m(r`2\sqrt{5}`)} cm.` },
    { enun: "A diagonal de uma tela retangular de 16 cm de largura por 12 cm de altura mede",
      alts: ["4 cm", m(r`\sqrt{28}`) + " cm", m(r`\sqrt{112}`) + " cm", "14 cm", "20 cm"], certa: "E",
      retorno: ["A diagonal é maior que cada um dos lados do retângulo.", "Os lados precisam ser elevados ao quadrado antes da soma.", "A diagonal é a hipotenusa, por isso os quadrados são somados.", "A diagonal não é a média das medidas dos lados.", null],
      dicas: ["A diagonal divide o retângulo em dois triângulos retângulos.", "Os lados do retângulo são os catetos.", "A soma dos quadrados de 16 e 12 é 400."],
      intro: "A diagonal é a hipotenusa de um triângulo cujos catetos são os lados do retângulo.", passos: [["Aplicar o teorema", hip("d", 16, 12, 400, "20")], ["Analisar o resultado", positivo("d", 20)]], fim: "a diagonal mede 20 cm." },
    { enun: "Um triângulo isósceles tem dois lados de 10 cm e base de 12 cm. A altura relativa à base, que divide a base ao meio, mede",
      alts: ["4 cm", "6 cm", "8 cm", m(r`\sqrt{136}`) + " cm", "16 cm"], certa: "C",
      retorno: ["Subtrair as medidas não basta. Use os quadrados.", "Essa é a metade da base, um dos catetos.", null, "O lado de 10 cm é a hipotenusa do triângulo formado pela altura.", "A altura não pode ser maior que o lado de 10 cm."],
      dicas: ["Desenhe o triângulo e a altura.", "A altura forma um triângulo retângulo com metade da base.", "A hipotenusa mede 10 cm e um cateto mede 6 cm."],
      intro: "A altura separa o triângulo isósceles em dois triângulos retângulos iguais.", passos: [["Identificar os lados", p("A hipotenusa mede 10 cm e um dos catetos é metade da base, isto é, 6 cm.")], ["Aplicar o teorema", cat("h", 10, 6) + positivo("h", 8)]], fim: "a altura mede 8 cm." },
    { enun: '<b class="lab">Desafio.</b> Um triângulo tem lados de 13 cm, 13 cm e 10 cm. A área desse triângulo, em centímetros quadrados, é',
      alts: ["30", "60", "65", "120", "130"], certa: "B",
      retorno: ["Confira se você usou a base inteira no cálculo da área.", null, "O lado de 13 cm não é a altura em relação à base de 10 cm.", "A área do triângulo é a metade do produto da base pela altura.", "O lado de 13 cm não é a altura, e a área do triângulo é a metade do produto."],
      dicas: ["Tome o lado de 10 cm como base.", "A altura relativa a essa base a divide ao meio.", "Calcule a altura com o teorema e depois a área."],
      intro: "Falta a altura, que obtemos com o Teorema de Pitágoras.", passos: [["Calcular a altura", p("A altura relativa à base de 10 cm forma um triângulo retângulo com hipotenusa 13 cm e cateto 5 cm.") + cat("h", 13, 5) + positivo("h", 12)], ["Calcular a área", al([["A", r`\dfrac{10 \cdot 12}{2}`], ["", "60"]])]], fim: "a área é de 60 cm²." },
  ],
};

// figuras nas resoluções: logo depois da frase que apresenta o triângulo, antes das contas
const comFig = (html, f) => { if (!f) return html; const img = fig(...f); const i = html.indexOf("</p>"); return html.startsWith("<p>") ? html.slice(0, i + 4) + img + html.slice(i + 4) : img + html; };
[["pit-ex1", 230, "Triângulo retângulo com catetos 8 cm e 6 cm e hipotenusa x"], ["pit-ex2", 230, "Triângulo retângulo com catetos x e 9 cm e hipotenusa 15 cm"], ["pit-ex3", 230, "Triângulo retângulo com catetos 6 cm e 4 cm e hipotenusa x"]].forEach((f, i) => { const x = post.exemplos[i].passos[0]; x[1] = comFig(x[1], f); });
[["pit-ex1a", 230, "Triângulo retângulo com catetos 12 cm e 5 cm e hipotenusa x"], ["pit-ex2a", 230, "Triângulo retângulo com catetos x e 8 cm e hipotenusa 17 cm"], ["pit-ex3a", 230, "Triângulo retângulo com catetos 6 cm e 3 cm e hipotenusa x"]].forEach((f, i) => { const x = post.exemplos[i].agora; x.conta = comFig(x.conta, f); });
[["pit-q1", 230, "Triângulo retângulo com catetos 12 cm e 9 cm e hipotenusa x"], ["pit-q2", 223, "Triângulo retângulo com catetos x e 7 m e hipotenusa 25 m"], ["pit-q3", 230, "Triângulo retângulo com catetos 4 cm e 2 cm e hipotenusa x"], ["pit-q4", 238, "Retângulo de 16 cm por 12 cm com a diagonal d"], ["pit-q5", 197, "Triângulo isósceles de lados 10 cm, com a altura h dividindo a base em duas partes de 6 cm"], ["pit-q6", 182, "Triângulo isósceles de lados 13 cm, com a altura h dividindo a base em duas partes de 5 cm"]].forEach((f, i) => { const x = post.exercicios[i].passos[0]; x[1] = comFig(x[1], f); });
module.exports = post;
