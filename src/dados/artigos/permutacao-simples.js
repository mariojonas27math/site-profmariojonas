const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join("\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const conta = (e, d) => al([[e, d]]);
// vagas desenhadas, com a quantidade de opções em cada uma e o que ela representa embaixo
const vagas = (lista) => `<div class="vagas${lista.length > 3 ? " muitas" : ""}">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
// fila: texto é um objeto; lista é um bloco de objetos que ficam juntos
const fila = (itens) => `<div class="fila">${itens.map((x) => Array.isArray(x) ? `<i class="bloco">${x.join(" ")}</i>` : `<i>${x}</i>`).join("")}</div>`;
const posicoes = (ns) => vagas(ns.map((n, i) => [n, `${i + 1}ª`]));
const lugares = (ns, rot) => vagas(ns.map((n, i) => [n, rot[i]]));

module.exports = {
  slug: "permutacao-simples", titulo: "Permutação simples",
  chamada: "De quantas maneiras podemos colocar objetos distintos em ordem.",
  abertura: "Três pessoas vão formar uma fila. Trocando a ordem das pessoas, obtemos outra fila. Nosso objetivo é contar todas as filas possíveis.",
  definicao: p(`Considere ${m("n")} objetos distintos, com ${m(r`n \geq 1`)} natural. Cada maneira de colocar <b>todos</b> esses objetos em ordem é uma <b>permutação simples</b> deles.`)
    + p(`O número de permutações simples de ${m("n")} objetos é indicado por ${m("P_{n}")}.`),
  antes: { enun: `Calcule ${m("4!")}.`, conta: al([["4!", r`4 \cdot 3 \cdot 2 \cdot 1`], ["", "24"]]), fim: `Portanto, ${m("4! = 24")}.` },
  rotulo: "Definição", rotuloDemo: "Contagem",
  demonstracao: p("Vamos contar as filas formadas por Ana (A), Bia (B) e Caio (C). Há três posições para preencher. Cada pessoa ocupa uma única posição, por isso as opções diminuem.")
    + posicoes([3, 2, 1]) + conta(r`3 \cdot 2 \cdot 1`, "6")
    + p("As 6 filas são:")
    + `<div class="lista-perm">${["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"].map((s) => fila(s.split(""))).join("")}</div>`
    + p(`No caso geral, há ${m("n")} opções para a 1ª posição, ${m("n-1")} para a 2ª, ${m("n-2")} para a 3ª e assim por diante, até restar 1 opção para a última. Pelo princípio multiplicativo, temos:`)
    + caixa(r`P_{n} = n \cdot (n-1) \cdot (n-2) \cdot \ldots \cdot 1`)
    + p("Esse produto é um fatorial. Portanto:")
    + caixa(r`P_{n} = n!`),
  atencao: `A igualdade ${m("P_{n} = n!")} vale quando os ${m("n")} objetos são distintos e todos são ordenados. Com objetos repetidos, como nas letras da palavra ARARA, a contagem é outra. E, quando alguns objetos ficam juntos em um bloco, não se esqueça das ordens dentro do bloco.`,
  exemplos: [
    { enun: "Um <b>anagrama</b> é qualquer ordenação das letras de uma palavra, mesmo sem significado. Quantos anagramas tem a palavra AMOR?", intro: "As 4 letras são distintas, e cada posição recebe uma delas.",
      passos: [["Preencher as posições", posicoes([4, 3, 2, 1])], ["Multiplicar as opções", al([[r`4 \cdot 3 \cdot 2 \cdot 1`, "4!"], ["", "24"]])]], fim: "a palavra AMOR tem 24 anagramas.",
      agora: { enun: "Quantos anagramas tem a palavra LIVRO?", intro: "São 5 letras distintas:", conta: posicoes([5, 4, 3, 2, 1]) + al([["P_{5}", "5!"], ["", "120"]]), fim: "a palavra LIVRO tem 120 anagramas." } },
    { enun: "Quantos anagramas da palavra PORTA começam por vogal?", intro: "Preenchemos primeiro a posição que tem restrição.",
      passos: [["Preencher a 1ª posição", p("A primeira letra é O ou A. São 2 opções.")], ["Preencher as demais posições", p("Restam 4 letras para as outras 4 posições.") + lugares([2, 4, 3, 2, 1], ["vogal", "2ª", "3ª", "4ª", "5ª"])], ["Multiplicar as opções", al([[r`2 \cdot 4!`, r`2 \cdot 24`], ["", "48"]])]], fim: "há 48 anagramas que começam por vogal.",
      agora: { enun: "Quantos anagramas da palavra FESTA começam por consoante?", intro: "A primeira letra é F, S ou T. Restam 4 letras para as demais posições:", conta: lugares([3, 4, 3, 2, 1], ["cons.", "2ª", "3ª", "4ª", "5ª"]) + al([[r`3 \cdot 4!`, r`3 \cdot 24`], ["", "72"]]), fim: "há 72 anagramas que começam por consoante." } },
    { enun: "De quantas maneiras Ana, Bia, Caio, Davi e Eva podem formar uma fila em que Ana e Bia fiquem juntas?", intro: "Como Ana e Bia ficam juntas, consideramos as duas como um único bloco.",
      passos: [["Ordenar o bloco e as demais pessoas", p("Passamos a ter 4 objetos: o bloco, Caio, Davi e Eva.") + fila([["Ana", "Bia"], "Caio", "Davi", "Eva"]) + al([["P_{4}", "4!"], ["", "24"]])], ["Ordenar dentro do bloco", p("Dentro do bloco, há duas ordens possíveis.") + fila([["Ana", "Bia"]]) + fila([["Bia", "Ana"]]) + al([["P_{2}", "2!"], ["", "2"]])], ["Multiplicar", conta(r`24 \cdot 2`, "48")]], fim: "há 48 filas com Ana e Bia juntas.",
      agora: { enun: "De quantas maneiras podemos enfileirar 6 livros distintos em uma prateleira, de modo que 3 deles, os de Matemática, fiquem juntos?", intro: "O bloco de Matemática e os outros 3 livros formam 4 objetos. Dentro do bloco, ordenamos 3 livros:", conta: fila([["M", "M", "M"], "L", "L", "L"]) + al([[r`4! \cdot 3!`, r`24 \cdot 6`], ["", "144"]]), fim: "há 144 maneiras." } },
    { enun: "De quantas maneiras as 5 pessoas do Exemplo 3 podem formar uma fila em que Ana e Bia <b>não</b> fiquem juntas?", intro: "Contamos todas as filas e retiramos aquelas em que Ana e Bia estão juntas.",
      passos: [["Contar todas as filas", al([["P_{5}", "5!"], ["", "120"]])], ["Retirar as filas com as duas juntas", p("Pelo Exemplo 3, são 48 filas.") + conta("120 - 48", "72")]], fim: "há 72 filas com Ana e Bia separadas.",
      agora: { enun: "De quantas maneiras 6 pessoas podem formar uma fila em que duas delas, Rui e Sara, não fiquem juntas?", intro: "Retiramos do total as filas com os dois juntos:", conta: al([["6!", "720"], [r`5! \cdot 2!`, "240"], ["720 - 240", "480"]]), fim: "há 480 filas." } },
  ],
  exercicios: [
    { enun: "De quantas maneiras 4 pessoas podem formar uma fila?", alts: ["4", "10", "16", "24", "256"], certa: "D",
      retorno: ["Há mais de uma escolha a fazer: uma para cada posição.", "As opções de cada posição são multiplicadas, e não somadas.", "As opções diminuem a cada posição preenchida.", null, "Uma pessoa não pode ocupar duas posições."],
      dicas: ["Desenhe as posições da fila.", "Há 4 opções para a 1ª posição e 3 para a 2ª.", `Calcule ${m(r`4 \cdot 3 \cdot 2 \cdot 1`)}.`],
      intro: "Preenchemos as 4 posições.", passos: [["Preencher as posições", posicoes([4, 3, 2, 1])], ["Multiplicar", conta(r`4 \cdot 3 \cdot 2 \cdot 1`, "24")]], fim: "há 24 filas." },
    { enun: "O número de anagramas da palavra BRASIL é", alts: ["21", "720", "1 440", "5 040", "46 656"], certa: "B",
      retorno: ["As opções de cada posição são multiplicadas, e não somadas.", null, "Não há duas ordens a considerar além das posições.", "Conte novamente as letras da palavra.", "Cada letra é usada uma única vez."],
      dicas: ["Verifique se há letras repetidas.", "São 6 letras distintas.", `Calcule ${m("6!")}.`],
      intro: "As 6 letras são distintas.", passos: [["Contar as permutações", al([["P_{6}", "6!"], ["", "720"]])]], fim: "há 720 anagramas." },
    { enun: "Quantos anagramas da palavra ESCOLA começam pela letra E?", alts: ["5", "24", "120", "600", "720"], certa: "C",
      retorno: ["Conte todas as ordens das letras restantes.", "Confira quantas letras restam depois da letra E.", null, "A primeira posição já está definida: há uma única opção para ela.", "A primeira letra não pode variar."],
      dicas: ["A primeira posição tem uma única opção.", "Restam 5 letras para 5 posições.", `Calcule ${m("5!")}.`],
      intro: "Fixamos a letra E na primeira posição.", passos: [["Preencher as posições", lugares([1, 5, 4, 3, 2, 1], ["E", "2ª", "3ª", "4ª", "5ª", "6ª"])], ["Multiplicar", conta(r`1 \cdot 5!`, "120")]], fim: "há 120 anagramas." },
    { enun: "Quantos anagramas da palavra LIVRO têm as duas vogais juntas?", alts: ["24", "48", "72", "96", "120"], certa: "B",
      retorno: ["As vogais podem trocar de lugar dentro do bloco.", null, "Essa é a quantidade com as vogais separadas.", "Confira quantos objetos existem depois de formar o bloco.", "Esse é o total de anagramas, sem a condição."],
      dicas: ["Considere as vogais I e O como um bloco.", "O bloco e as 3 consoantes formam 4 objetos.", `Multiplique ${m("4!")} pelas ordens dentro do bloco.`],
      intro: "As vogais I e O formam um bloco.", passos: [["Ordenar o bloco e as consoantes", fila([["I", "O"], "L", "V", "R"]) + conta("4!", "24")], ["Ordenar dentro do bloco", conta("2!", "2")], ["Multiplicar", conta(r`24 \cdot 2`, "48")]], fim: "há 48 anagramas." },
    { enun: "Três meninos e três meninas vão formar uma fila em que meninos e meninas se alternam. O número de filas possíveis é", alts: ["12", "18", "36", "72", "720"], certa: "D",
      retorno: ["Dentro de cada grupo, conte todas as ordens.", "As ordens dos dois grupos são multiplicadas.", "A fila pode começar por menino ou por menina.", null, "Essa é a contagem sem a condição de alternar."],
      dicas: ["Desenhe a fila começando por menino (H) e, depois, por menina (M).", `Em cada caso, ordene os meninos e as meninas.`, "Há dois casos."],
      intro: "A fila começa por menino (H) ou por menina (M).", passos: [["Começando por menino", fila(["H", "M", "H", "M", "H", "M"]) + conta(r`3! \cdot 3!`, "36")], ["Começando por menina", fila(["M", "H", "M", "H", "M", "H"]) + conta(r`3! \cdot 3!`, "36")], ["Somar os casos", conta("36 + 36", "72")]], fim: "há 72 filas." },
    { enun: `<b>Desafio.</b> Em uma fila formada por ${m("n")} pessoas, com ${m(r`n \geq 2`)}, duas delas devem ficar juntas. Se há 240 filas possíveis, o valor de ${m("n")} é`, alts: ["5", "6", "7", "120", "121"], certa: "B",
      retorno: ["Substitua o valor e confira o número de filas.", null, "Depois de formar o bloco, há um objeto a menos.", "Esse é o valor de um fatorial, e não o número de pessoas.", "Confira o que representa a incógnita."],
      dicas: ["Forme um bloco com as duas pessoas.", `O número de filas é ${m(r`(n-1)! \cdot 2!`)}.`, `Descubra qual fatorial vale 120.`],
      intro: "Formamos um bloco com as duas pessoas.", passos: [["Montar a equação", p(`O bloco e as outras ${m("n-2")} pessoas formam ${m("n-1")} objetos.`) + conta(r`(n-1)! \cdot 2!`, "240")], ["Resolver a equação", al([[r`(n-1)! \cdot 2`, "240"], ["(n-1)!", "120"], ["(n-1)!", "5!"], ["n-1", "5"], ["n", "6"]])]], fim: `${m("n = 6")}.` },
  ],
};
