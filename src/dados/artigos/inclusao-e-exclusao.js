const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => e === null ? `&\\phantom{=} ${d}` : `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
// conta em uma linha, encostada à esquerda
const alL = (linhas) => al(linhas).replace('class="conta"', 'class="conta linha"');
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const F = (k) => Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a * b, 1);

// diagramas: cada região recebe uma lista de linhas de texto
const escreve = (x, y, linhas) => [].concat(linhas).map((t, i, v) => `<text x="${x}" y="${y + (i - (v.length - 1) / 2) * 17 + 5}">${t}</text>`).join("");
const venn2 = (nomes, [a, ab, b], fora, alt) => `<svg class="venn" viewBox="0 0 320 210" role="img" aria-label="${alt}">${fora !== undefined ? '<rect x="4" y="4" width="312" height="202" rx="8"/>' : ""}<circle cx="122" cy="115" r="78"/><circle cx="198" cy="115" r="78"/><text class="nome" x="80" y="27">${nomes[0]}</text><text class="nome" x="240" y="27">${nomes[1]}</text>${escreve(82, 115, a)}${escreve(160, 115, ab)}${escreve(238, 115, b)}${fora !== undefined ? escreve(290, 190, fora) : ""}</svg>`;
// ordem das regiões: só A, só B, só C, só AB, só AC, só BC, ABC
const PONTOS = [[87, 85], [233, 85], [160, 215], [160, 72], [112, 157], [208, 157], [160, 124]];
const venn3 = (nomes, regioes, alt, fora) => `<svg class="venn" viewBox="0 0 320 278" role="img" aria-label="${alt}">${fora !== undefined ? '<rect x="4" y="4" width="312" height="270" rx="8"/>' : ""}<circle cx="120" cy="105" r="80"/><circle cx="200" cy="105" r="80"/><circle cx="160" cy="170" r="80"/><text class="nome" x="66" y="20">${nomes[0]}</text><text class="nome" x="254" y="20">${nomes[1]}</text><text class="nome" x="160" y="268">${nomes[2]}</text>${regioes.map((t, i) => t === "" ? "" : escreve(...PONTOS[i], t)).join("")}${fora !== undefined ? escreve(290, 250, fora) : ""}</svg>`;
const vezes = (v, alt) => venn3(["A", "B", "C"], v.map(String), alt);

// contagens
const comb2 = (s, e) => al([[e, `\\dfrac{${s + 2}!}{${s}! \\cdot 2!}`], ["", `\\dfrac{${s + 2} \\cdot ${s + 1} \\cdot ${s}!}{${s}! \\cdot 2!}`], ["", `\\dfrac{${s + 2} \\cdot ${s + 1}}{2}`], ["", `${(s + 2) * (s + 1) / 2}`]]);
const bbR = (res, sobra) => `<div class="bb" role="img" aria-label="${res.join(", ")} bolinhas já entregues e ${sobra.join(", ")} a repartir">${sobra.map((k, i) => (res[i] ? `<u>${"<i></i>".repeat(res[i])}</u>` : "") + "<i></i>".repeat(k)).join("<s></s>")}</div>`;


module.exports = {
  slug: "inclusao-e-exclusao", titulo: "Inclusão e exclusão",
  chamada: "Como contar quando os casos se sobrepõem, sem contar ninguém duas vezes.",
  abertura: "<b>Desafio:</b> de 1 a 100, quantos números são múltiplos de 2, de 3 ou de 5?",
  definicao: p(`Um <b>conjunto</b> é uma coleção de elementos. Escrevemos ${m("n(A)")} para indicar a <b>quantidade de elementos</b> do conjunto ${m("A")}.`)
    + p(`A <b>união</b> ${m("A \\cup B")} reúne os elementos que estão em ${m("A")}, em ${m("B")} ou nos dois. Em matemática, o “ou” inclui o caso em que as duas condições acontecem.`)
    + p(`A <b>interseção</b> ${m("A \\cap B")} reúne os elementos que estão em ${m("A")} <b>e</b> em ${m("B")}, ao mesmo tempo.`)
    + venn2(["A", "B"], ["só A", ["A e B"], "só B"], undefined, "dois conjuntos que se cruzam: só A, A e B, só B"),
  antes: { enun: "Quantos números de 1 a 20 são múltiplos de 3?", conta: bloco("3,\\ 6,\\ 9,\\ 12,\\ 15,\\ 18") + p("Também podemos dividir 20 por 3 e ficar com a parte inteira do resultado:") + al([["20", "3 \\cdot 6 + 2"]]), fim: "Portanto, há 6 múltiplos de 3." },
  rotulo: "Definição", rotuloDemo: "Construção",
  demonstracao: p(`<b>Dois conjuntos.</b> De 1 a 20, quantos números são múltiplos de 2 <b>ou</b> de 3? Chamamos de ${m("A")} o conjunto dos múltiplos de 2 e de ${m("B")} o conjunto dos múltiplos de 3.`)
    + al([["n(A)", "10"], ["n(B)", "6"]])
    + p("Somar 10 com 6 parece resolver. Vamos colocar cada número no diagrama:")
    + venn2(["Múltiplos de 2", "Múltiplos de 3"], [["2, 4, 8", "10, 14", "16, 20"], ["6", "12", "18"], ["3, 9", "15"]], undefined, "só múltiplos de 2: 2, 4, 8, 10, 14, 16, 20; múltiplos de 2 e de 3: 6, 12, 18; só múltiplos de 3: 3, 9, 15")
    + p("Os números 6, 12 e 18 são múltiplos de 2 <b>e</b> de 3. Na soma, eles foram contados <b>duas vezes</b>: uma em A e outra em B. Basta retirar uma dessas contagens:")
    + al([[r`n(A \cup B)`, "10 + 6 - 3"], ["", "13"]])
    + p("Podemos conferir pelo diagrama, somando as três regiões:") + al([["7 + 3 + 3", "13"]])
    + p("Para quaisquer conjuntos finitos A e B:") + caixa(r`n(A \cup B) = n(A) + n(B) - n(A \cap B)`)
    + p(`<b>Três conjuntos.</b> Agora, de 1 a 30, quantos números são múltiplos de 2, de 3 ou de 5? O conjunto ${m("C")} é o dos múltiplos de 5. O diagrama tem sete regiões:`)
    + venn3(["Múltiplos de 2", "Múltiplos de 3", "Múltiplos de 5"], [["2, 4, 8, 14", "16, 22", "26, 28"], ["3, 9", "21, 27"], "5, 25", ["6, 12", "18, 24"], ["10", "20"], "15", "30"], "números de 1 a 30 distribuídos nas sete regiões dos múltiplos de 2, 3 e 5")
    + p("Vamos acompanhar <b>quantas vezes cada região é contada</b>. O objetivo é que todas terminem contadas exatamente uma vez.")
    + p("<b>Primeiro, somamos os três conjuntos.</b> Uma região que está em dois conjuntos é contada duas vezes. A região central é contada três vezes:")
    + vezes([1, 1, 1, 2, 2, 2, 3], "depois de somar os três conjuntos, as regiões foram contadas 1, 2 ou 3 vezes")
    + p("<b>Depois, retiramos as três interseções de dois conjuntos.</b> As regiões repetidas passam a ser contadas uma vez. Já a região central perde as três contagens:")
    + vezes([1, 1, 1, 1, 1, 1, 0], "depois de retirar as interseções, o centro fica contado zero vez")
    + p("<b>Por fim, devolvemos a região central.</b> Agora, todas as regiões são contadas uma única vez:")
    + vezes([1, 1, 1, 1, 1, 1, 1], "todas as sete regiões contadas uma vez")
    + p("Esse movimento dá nome ao método: <b>incluímos</b> os conjuntos, <b>excluímos</b> o que foi contado a mais e <b>incluímos</b> de novo o que foi retirado demais.")
    + p("Chamando de " + m("N") + " a quantidade de elementos da união dos três conjuntos, temos:")
    + caixa(r`\begin{aligned} N &= n(A) + n(B) + n(C) \\ &\phantom{=} {} - n(A \cap B) - n(A \cap C) \\ &\phantom{=} {} - n(B \cap C) + n(A \cap B \cap C) \end{aligned}`)
    + p("No exemplo de 1 a 30:") + alL([["N", "15 + 10 + 6 - 5 - 3 - 2 + 1"], ["", "22"]]),
  atencao: "Um número que é múltiplo de dois números é múltiplo do <b>mínimo múltiplo comum</b> deles. Por exemplo, os múltiplos de 4 e de 6 ao mesmo tempo são os múltiplos de <b>12</b>, e não os de 24. Observe também que “pelo menos um”, “exatamente um” e “nenhum” são perguntas diferentes.",
  exemplos: [
    { enun: "(O desafio) De 1 a 100, quantos números são múltiplos de 2, de 3 ou de 5?",
      intro: "Chamamos de M₂, M₃ e M₅ os conjuntos dos múltiplos de 2, de 3 e de 5.",
      passos: [
        ["Contar cada conjunto", p("Em cada caso, ficamos com a parte inteira da divisão de 100:") + al([["n(M_2)", "50"], ["n(M_3)", "33"], ["n(M_5)", "20"]])],
        ["Contar as interseções de dois", p("Os múltiplos de 2 e de 3 são os múltiplos de 6. Do mesmo modo, temos os múltiplos de 10 e de 15:") + al([[r`n(M_2 \cap M_3)`, "16"], [r`n(M_2 \cap M_5)`, "10"], [r`n(M_3 \cap M_5)`, "6"]])],
        ["Contar a interseção dos três", p("São os múltiplos de 30, ou seja, os números 30, 60 e 90:") + al([[r`n(M_2 \cap M_3 \cap M_5)`, "3"]])],
        ["Incluir, excluir e incluir", alL([["N", "50 + 33 + 20 - 16 - 10 - 6 + 3"], ["", "103 - 32 + 3"], ["", "74"]])],
      ],
      fim: "há 74 números.",
      agora: { enun: "De 1 a 60, quantos números são múltiplos de 2, de 3 ou de 5?", intro: "Seguimos os mesmos movimentos.", conta: p("<b>Cada conjunto:</b> 30, 20 e 12 elementos.") + p("<b>Interseções de dois</b> (múltiplos de 6, de 10 e de 15): 10, 6 e 4 elementos.") + p("<b>Os três</b> (múltiplos de 30): 2 elementos.") + alL([["N", "30 + 20 + 12 - 10 - 6 - 4 + 2"], ["", "44"]]), fim: "há 44 números." } },
    { enun: "De 1 a 100, quantos números <b>não</b> são múltiplos de 2 <b>nem</b> de 3?",
      intro: "Contar diretamente os que ficam de fora é trabalhoso. É mais simples contar os que são múltiplos de 2 ou de 3 e retirar do total.",
      passos: [
        ["Contar a união", al([[r`n(M_2 \cup M_3)`, "50 + 33 - 16"], ["", "67"]])],
        ["Retirar do total", venn2(["M₂", "M₃"], ["34", "16", "17"], "33", "34 só em M2, 16 nos dois, 17 só em M3 e 33 fora") + al([["N", "100 - 67"], ["", "33"]])],
      ],
      fim: "há 33 números que não são múltiplos de 2 nem de 3.",
      agora: { enun: "De 1 a 100, quantos números não são múltiplos de 2 nem de 5?", intro: "Contamos a união e retiramos do total.", conta: al([[r`n(M_2 \cup M_5)`, "50 + 20 - 10"], ["", "60"], ["N", "100 - 60"], ["", "40"]]), fim: "há 40 números." } },
    { enun: "Em uma turma de 40 estudantes, 25 praticam futebol, 18 praticam vôlei e 8 praticam os dois esportes. Quantos não praticam nenhum deles?",
      intro: "Preenchemos o diagrama <b>de dentro para fora</b>, a começar pela interseção.",
      passos: [
        ["Preencher a interseção", p("São 8 estudantes nos dois esportes.")],
        ["Completar cada conjunto", p("Os 25 do futebol incluem os 8 que também jogam vôlei. O mesmo vale para os 18 do vôlei:") + al([[r`\text{só futebol}`, "25 - 8 = 17"], [r`\text{só vôlei}`, "18 - 8 = 10"]]) + venn2(["Futebol", "Vôlei"], ["17", "8", "10"], "5", "17 só futebol, 8 nos dois, 10 só vôlei e 5 fora")],
        ["Retirar do total", al([[r`\text{pelo menos um}`, "17 + 8 + 10 = 35"], [r`\text{nenhum}`, "40 - 35 = 5"]])],
      ],
      fim: "5 estudantes não praticam nenhum dos dois esportes.",
      agora: { enun: "Em um grupo de 50 pessoas, 30 tomam café, 25 tomam chá e 12 tomam as duas bebidas. Quantas não tomam nenhuma?", intro: "Começamos pela interseção.", conta: venn2(["Café", "Chá"], ["18", "12", "13"], "7", "18 só café, 12 as duas, 13 só chá e 7 nenhuma") + al([[r`\text{nenhuma}`, "50 - (18 + 12 + 13)"], ["", "7"]]), fim: "7 pessoas não tomam nenhuma das duas." } },
    { enun: "Uma pesquisa com 100 pessoas sobre três jornais mostrou que 45 leem A, 38 leem B, 30 leem C, 15 leem A e B, 12 leem A e C, 10 leem B e C e 5 leem os três. Quantas leem <b>exatamente um</b> jornal? Quantas não leem nenhum?",
      intro: "Novamente, preenchemos de dentro para fora.",
      passos: [
        ["Começar pelo centro", venn3(["A", "B", "C"], ["", "", "", "", "", "", "5"], "apenas o centro preenchido com 5")],
        ["Completar as interseções de dois", p("Os 15 que leem A e B incluem os 5 que leem os três:") + al([[r`\text{só A e B}`, "15 - 5 = 10"], [r`\text{só A e C}`, "12 - 5 = 7"], [r`\text{só B e C}`, "10 - 5 = 5"]]) + venn3(["A", "B", "C"], ["", "", "", "10", "7", "5", "5"], "centro 5 e interseções 10, 7 e 5")],
        ["Completar cada jornal", p("De cada total, retiramos o que já está dentro do círculo:") + al([[r`\text{só A}`, "45 - 10 - 7 - 5 = 23"], [r`\text{só B}`, "38 - 10 - 5 - 5 = 18"], [r`\text{só C}`, "30 - 7 - 5 - 5 = 13"]]) + venn3(["A", "B", "C"], ["23", "18", "13", "10", "7", "5", "5"], "diagrama completo com 19 pessoas fora", "19")],
        ["Responder às perguntas", p("<b>Exatamente um:</b> somamos as regiões que estão em um único círculo.") + alL([["E", "23 + 18 + 13"], ["", "54"]])
          + p("<b>Pelo menos um:</b> usamos a inclusão e exclusão.") + alL([["N", "45 + 38 + 30 - 15 - 12 - 10 + 5"], ["", "81"]])
          + p("<b>Nenhum:</b> retiramos do total.") + al([["100 - 81", "19"]])],
      ],
      fim: "54 pessoas leem exatamente um jornal e 19 não leem nenhum.",
      agora: { enun: "Com três aplicativos, 20 pessoas usam A, 18 usam B, 15 usam C, 8 usam A e B, 6 usam A e C, 5 usam B e C e 3 usam os três. Quantas usam exatamente um?", intro: "Preenchemos do centro para fora.", conta: venn3(["A", "B", "C"], ["9", "8", "7", "5", "3", "2", "3"], "9 só A, 8 só B, 7 só C, 5 só A e B, 3 só A e C, 2 só B e C, 3 nos três") + al([[r`\text{exatamente um}`, "9 + 8 + 7"], ["", "24"]]), fim: "24 pessoas usam exatamente um aplicativo." } },
    { enun: "Quantos anagramas da palavra <b>ESCOLA</b> começam <b>ou</b> terminam com vogal?",
      intro: "Há 6 letras diferentes, e as vogais são E, O e A. Chamamos de A o conjunto dos anagramas que começam com vogal e de B o dos que terminam com vogal.",
      passos: [
        ["Contar os que começam com vogal", p("Há 3 vogais para a primeira posição. As outras 5 letras ocupam as demais:") + al([["n(A)", r`3 \cdot 5!`], ["", r`3 \cdot 120`], ["", "360"]])],
        ["Contar os que terminam com vogal", p("A construção é a mesma, agora a partir da última posição:") + al([["n(B)", "360"]])],
        ["Contar a repetição", p("Um anagrama como <b>ESCOLA</b> começa e termina com vogal, e foi contado nos dois conjuntos. São 3 escolhas para o começo e 2 para o fim:") + al([[r`n(A \cap B)`, r`3 \cdot 2 \cdot 4!`], ["", r`6 \cdot 24`], ["", "144"]])],
        ["Retirar a repetição", al([[r`n(A \cup B)`, "360 + 360 - 144"], ["", "576"]])],
      ],
      fim: "há 576 anagramas.",
      agora: { enun: "Quantos anagramas de BRASIL começam ou terminam com vogal?", intro: "As vogais são A e I.", conta: al([["n(A)", r`2 \cdot 5! = 240`], ["n(B)", "240"], [r`n(A \cap B)`, r`2 \cdot 1 \cdot 4! = 48`], [r`n(A \cup B)`, "240 + 240 - 48"], ["", "432"]]), fim: "há 432 anagramas." } },
    { enun: "Lançando três dados de cores diferentes, quantas são as formas de obter soma <b>10</b>?",
      intro: "No post anterior, virar os dados ajudava nas somas grandes. Aqui, a soma embaixo seria 11, que é ainda maior. Precisamos retirar os casos impossíveis.",
      passos: [
        ["Escrever a equação", p("Entregamos uma unidade a cada dado. Cada incógnita pode receber, no máximo, mais 5:") + al([["a + b + c", "10 - 3"], ["", "7"]])],
        ["Contar tudo", p("São 7 bolinhas e 2 barras, sem olhar o limite:") + comb2(7, "T")],
        ["Definir os conjuntos proibidos", p("Chamamos de A o conjunto das soluções em que o primeiro dado passa do limite, ou seja, recebe 6 ou mais. Os conjuntos B e C indicam o mesmo para o segundo e o terceiro dado.")
          + p("Para contar A, entregamos 6 bolinhas ao primeiro grupo. Sobra 1:") + bbR([6, 0, 0], [1, 0, 0]) + comb2(1, "n(A)") + p("Os conjuntos B e C também têm 3 elementos.")],
        ["Procurar sobreposições", p("Para dois dados passarem do limite, seriam necessárias 12 bolinhas, e temos 7. As interseções são vazias:") + venn3(["A", "B", "C"], ["3", "3", "3", "0", "0", "0", "0"], "A, B e C têm 3 elementos cada um, sem sobreposição")],
        ["Retirar do total", al([["N", r`T - n(A \cup B \cup C)`], ["", "36 - (3 + 3 + 3)"], ["", "27"]])],
      ],
      fim: "há 27 formas de obter soma 10.",
      agora: { enun: "Quantas são as formas de obter soma 11?", intro: "Entregamos uma unidade a cada dado e contamos como antes.", conta: al([["a + b + c", "8"]]) + comb2(8, "T") + p("Em A, sobram 8 − 6 = 2 bolinhas:") + comb2(2, "n(A)") + p("Não há sobreposição, pois 12 é maior que 8.") + al([["N", r`45 - 3 \cdot 6`], ["", "27"]]), fim: "há 27 formas." } },
    { enun: "Com os três dados, quantas são as formas de obter soma <b>15</b>?",
      intro: "Agora dois dados podem passar do limite ao mesmo tempo, e os conjuntos proibidos se cruzam. É aqui que a inclusão e exclusão mostra toda a sua força.",
      passos: [
        ["Escrever a equação e contar tudo", al([["a + b + c", "15 - 3"], ["", "12"]]) + comb2(12, "T")],
        ["Contar cada conjunto proibido", p("Entregamos 6 bolinhas ao primeiro grupo, e sobram 6:") + bbR([6, 0, 0], [2, 2, 2]) + comb2(6, "n(A)") + p("O mesmo vale para B e C. Somando, temos 3 · 28 = 84.")],
        ["Contar as sobreposições", p("Para o primeiro e o segundo dado passarem do limite, entregamos 6 bolinhas a cada um. São 12, e não sobra nenhuma:") + bbR([6, 6, 0], [0, 0, 0]) + al([[r`n(A \cap B)`, "1"]])
          + p("Há três pares de dados: A e B, A e C, B e C. Os três dados juntos exigiriam 18 bolinhas, o que é impossível:") + al([[r`n(A \cap B \cap C)`, "0"]])],
        ["Contar os proibidos sem repetir", al([[r`n(A \cup B \cup C)`, r`3 \cdot 28 - 3 \cdot 1 + 0`], ["", "84 - 3"], ["", "81"]]) + p("Sem retirar as 3 sobreposições, os casos com dois dados proibidos seriam descontados duas vezes.")],
        ["Retirar do total", al([["N", "91 - 81"], ["", "10"]])],
      ],
      fim: "há 10 formas de obter soma 15. Virando os dados, a soma embaixo é 6, e contamos as mesmas 10 formas.",
      agora: { enun: "Por inclusão e exclusão, quantas são as formas de obter soma 16?", intro: "Temos 13 bolinhas depois de entregar uma a cada dado.", conta: comb2(13, "T") + p("Em cada conjunto proibido, sobram 7 bolinhas:") + comb2(7, "n(A)") + p("Em cada par, sobra 1 bolinha:") + comb2(1, r`n(A \cap B)`) + al([["N", r`105 - (3 \cdot 36 - 3 \cdot 3)`], ["", "105 - 99"], ["", "6"]]), fim: "há 6 formas." } },
  ],
  exercicios: [
    { enun: "De 1 a 50, a quantidade de números que são múltiplos de 3 ou de 5 é", alts: ["19", "22", "23", "26", "29"], certa: "C",
      retorno: ["Verifique o que foi retirado.", "Confira a contagem de cada conjunto.", null, "Os múltiplos dos dois números foram contados duas vezes.", "Confira quantos números estão nos dois conjuntos."],
      dicas: ["Conte cada conjunto separadamente.", "Quais números estão nos dois?", "São os múltiplos de 15."], intro: "Somamos os conjuntos e retiramos a repetição.", passos: [["Contar", al([["n(M_3)", "16"], ["n(M_5)", "10"], [r`n(M_3 \cap M_5)`, "3"], ["N", "16 + 10 - 3"], ["", "23"]])]], fim: "há 23 números." },
    { enun: "Em um grupo de 45 pessoas, 28 tomam café, 22 tomam suco e 9 tomam as duas bebidas. O número de pessoas que não tomam nenhuma delas é", alts: ["4", "5", "9", "14", "41"], certa: "A",
      retorno: [null, "Confira a conta da união.", "Esse é o número de pessoas que tomam as duas.", "Confira o que foi retirado.", "Esse é o número de pessoas que tomam pelo menos uma."],
      dicas: ["Quantas tomam pelo menos uma bebida?", "Retire a interseção uma vez.", "Depois, compare com o total."], intro: "Contamos a união e retiramos do total.", passos: [["Contar a união", al([[r`n(A \cup B)`, "28 + 22 - 9"], ["", "41"]])], ["Retirar do total", al([["N", "45 - 41"], ["", "4"]])]], fim: "4 pessoas não tomam nenhuma." },
    { enun: "De 1 a 200, a quantidade de números que não são múltiplos de 3 nem de 4 é", alts: ["68", "84", "92", "100", "134"], certa: "D",
      retorno: ["Confira se os múltiplos dos dois foram descontados uma única vez.", "Faltou devolver a sobreposição.", "Confira os múltiplos de 12.", null, "Confira os dois conjuntos, e não apenas um."],
      dicas: ["Conte primeiro os múltiplos de 3 ou de 4.", "A interseção é formada pelos múltiplos de 12.", "Retire a união do total."], intro: "Contamos a união e retiramos do total.", passos: [["Contar a união", al([[r`n(M_3 \cup M_4)`, "66 + 50 - 16"], ["", "100"]])], ["Retirar do total", al([["N", "200 - 100"], ["", "100"]])]], fim: "há 100 números." },
    { enun: "O número de anagramas da palavra MUNDO que começam ou terminam com vogal é", alts: ["72", "84", "96", "108", "120"], certa: "B",
      retorno: ["Confira quantos anagramas começam com vogal.", null, "Os anagramas que começam e terminam com vogal foram contados duas vezes.", "Confira a contagem da interseção.", "Esse é o total de anagramas da palavra."],
      dicas: ["Quais são as vogais?", "Conte os que começam com vogal e os que terminam com vogal.", "Retire os que fazem as duas coisas."], intro: "As vogais são U e O.", passos: [["Contar", al([["n(A)", r`2 \cdot 4! = 48`], ["n(B)", "48"], [r`n(A \cap B)`, r`2 \cdot 1 \cdot 3! = 12`], ["N", "48 + 48 - 12"], ["", "84"]])]], fim: "há 84 anagramas." },
    { enun: "Considere os dados:" + al([["n(A)", "40"], ["n(B)", "35"], ["n(C)", "30"], [r`n(A \cap B)`, "15"], [r`n(A \cap C)`, "12"], [r`n(B \cap C)`, "10"], [r`n(A \cap B \cap C)`, "5"]]) + "O número de elementos da união dos três conjuntos é", alts: ["32", "58", "63", "68", "73"], certa: "E",
      retorno: ["Faltou somar os conjuntos na ordem correta.", "Confira o sinal da interseção dos três.", "Confira as interseções retiradas.", "Falta devolver a interseção dos três.", null],
      dicas: ["Some os três conjuntos.", "Retire as interseções de dois.", "Devolva a interseção dos três."], intro: "Incluímos, excluímos e incluímos.", passos: [["Aplicar a fórmula", alL([["N", "40 + 35 + 30 - 15 - 12 - 10 + 5"], ["", "105 - 37 + 5"], ["", "73"]])]], fim: "a união tem 73 elementos." },
    { enun: "<b>Desafio.</b> Lançando três dados de cores diferentes, o número de formas de obter soma 12 é", alts: ["10", "21", "25", "27", "55"], certa: "C",
      retorno: ["Confira quantas unidades sobram depois de entregar uma a cada dado.", "Confira a contagem dos casos proibidos.", null, "Essa é a quantidade para as somas 10 e 11.", "Faltou retirar os casos em que um dado passa de 6."],
      dicas: ["Entregue uma unidade a cada dado.", "Conte tudo com 9 bolinhas.", "Retire os casos em que um grupo recebe 6 ou mais."], intro: "Contamos tudo e retiramos os casos proibidos.", passos: [["Contar tudo", al([["a + b + c", "9"]]) + comb2(9, "T")], ["Contar os proibidos", p("Sobram 3 bolinhas em cada conjunto, e não há sobreposição, pois 12 é maior que 9:") + comb2(3, "n(A)")], ["Retirar", al([["N", r`55 - 3 \cdot 10`], ["", "25"]])]], fim: "há 25 formas." },
  ],
};
