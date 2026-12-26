const { m, p, fig, bloco } = require("./_util");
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

const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
// divisão pelas ordens repetidas, sempre com o divisor escrito como fatorial
const repetidas = (letras, num, den, desenvolvido, total) => al([["P", frac(num, den)], ["", desenvolvido], ["", total]]);
const contagem = (itens) => p(itens.map(([l, q]) => `${l}: ${q}`).join("; ") + ".");
const caminho = fig("per-caminho", 190, "Malha com 3 colunas e 2 linhas, com um caminho de A até B: direita, cima, direita, direita, cima.");
const malha = fig("per-malha", 180, "Malha quadrada com 3 colunas e 3 linhas, com A no canto inferior esquerdo e B no canto superior direito.");

module.exports = {
  slug: "permutacao-com-repeticao", titulo: "Permutação com repetição",
  chamada: "Como contar ordens quando há objetos iguais.",
  abertura: "A palavra ANA tem três letras, mas não tem 6 anagramas, pois duas letras são iguais. Nosso objetivo é descontar as ordens que se repetem.",
  definicao: p(`Considere ${m("n")} objetos, entre os quais há objetos iguais. Cada ordenação diferente desses ${m("n")} objetos é uma <b>permutação com repetição</b>.`)
    + p("Trocar entre si dois objetos iguais não produz uma nova ordenação."),
  antes: { enun: `Calcule ${m(frac("5!", "3!"))}.`, conta: al([[frac("5!", "3!"), frac(r`5 \cdot 4 \cdot 3!`, "3!")], ["", r`5 \cdot 4`], ["", "20"]]), fim: "Portanto, o quociente vale 20." },
  rotulo: "Definição", rotuloDemo: "Contagem",
  demonstracao: p("Vamos contar os anagramas de ANA. Primeiro, fingimos que as duas letras A são diferentes e as marcamos como A₁ e A₂. Com três letras distintas, há 3! ordens:")
    + `<div class="lista-perm">${[["A₁", "N", "A₂"], ["A₂", "N", "A₁"], ["A₁", "A₂", "N"], ["A₂", "A₁", "N"], ["N", "A₁", "A₂"], ["N", "A₂", "A₁"]].map(fila).join("")}</div>`
    + p("Na tabela, as duas filas de cada linha diferem apenas pela troca de A₁ com A₂. Sem as marcas, elas formam o mesmo anagrama:")
    + `<div class="lista-perm uma">${["ANA", "AAN", "NAA"].map((s) => fila(s.split(""))).join("")}</div>`
    + p(`Cada anagrama foi contado ${m("2!")} vezes, que é o número de ordens das duas letras A. Por isso, dividimos:`)
    + al([[frac("3!", "2!"), frac("6", "2")], ["", "3"]])
    + p(`No caso geral, considere ${m("n")} objetos, em que um deles aparece ${m("a")} vezes, outro aparece ${m("b")} vezes, outro ${m("c")} vezes e assim por diante. Dividimos ${m("n!")} pelas ordens de cada grupo de objetos iguais:`)
    + caixa(r`P_{n}^{(a,\,b,\,c,\,\ldots)} = \dfrac{n!}{a! \cdot b! \cdot c! \cdot \ldots}`),
  atencao: `Divida pelo <b>fatorial</b> do número de repetições, e não pelo próprio número. Uma letra que aparece 3 vezes pede a divisão por ${m("3!")}, que vale 6. E, se houver mais de uma letra repetida, divida por todos os fatoriais.`,
  exemplos: [
    { enun: "Quantos anagramas tem a palavra ARARA?", intro: "Contamos quantas vezes cada letra aparece.",
      passos: [["Contar as letras", contagem([["A", "3 vezes"], ["R", "2 vezes"]])], ["Dividir pelas ordens repetidas", repetidas("", "5!", r`3! \cdot 2!`, frac("120", r`6 \cdot 2`), "10")]], fim: "a palavra ARARA tem 10 anagramas.",
      agora: { enun: "Quantos anagramas tem a palavra BANANA?", intro: "A letra A aparece 3 vezes, e a letra N, 2 vezes:", conta: repetidas("", "6!", r`3! \cdot 2!`, frac("720", r`6 \cdot 2`), "60"), fim: "a palavra BANANA tem 60 anagramas." } },
    { enun: "Quantos anagramas tem a palavra MATEMATICA? Desconsidere os acentos.", intro: "São 10 letras, e três delas se repetem.",
      passos: [["Contar as letras", contagem([["A", "3 vezes"], ["M", "2 vezes"], ["T", "2 vezes"], ["E, I e C", "1 vez cada"]])], ["Dividir pelas ordens repetidas", repetidas("", "10!", r`3! \cdot 2! \cdot 2!`, frac(r`3\,628\,800`, "24"), r`151\,200`)]], fim: `há ${m(r`151\,200`)} anagramas.`,
      agora: { enun: "Quantos anagramas tem a palavra ARITMETICA? Desconsidere os acentos.", intro: "São 10 letras, e A, I e T aparecem 2 vezes cada:", conta: repetidas("", "10!", r`2! \cdot 2! \cdot 2!`, frac(r`3\,628\,800`, "8"), r`453\,600`), fim: `há ${m(r`453\,600`)} anagramas.` } },
    { enun: "Quantos anagramas da palavra BANANA começam pela letra B?", intro: "Fixamos a letra B e ordenamos as demais.",
      passos: [["Fixar a 1ª posição", fila(["B", "_", "_", "_", "_", "_"]) + p("Restam as letras A, A, A, N, N para 5 posições.")], ["Dividir pelas ordens repetidas", repetidas("", "5!", r`3! \cdot 2!`, frac("120", "12"), "10")]], fim: "há 10 anagramas que começam por B.",
      agora: { enun: "Quantos anagramas da palavra BANANA começam pela letra N?", intro: "Fixado um N, restam as letras B, A, A, A, N:", conta: al([["P", frac("5!", "3!")], ["", "20"]]), fim: "há 20 anagramas que começam por N." } },
    { enun: "Na malha a seguir, um caminho vai de A até B andando uma unidade de cada vez, apenas para a direita (D) ou para cima (C). Quantos caminhos existem? A figura mostra um deles." + caminho, intro: "Cada caminho corresponde a uma palavra formada com as letras D e C.",
      passos: [["Escrever o caminho como palavra", p("Todo caminho tem 3 passos para a direita e 2 para cima. O caminho da figura é:") + fila(["D", "C", "D", "D", "C"])], ["Contar as palavras", p("Contar os caminhos é contar os anagramas de DDDCC.") + repetidas("", "5!", r`3! \cdot 2!`, frac("120", "12"), "10")]], fim: "existem 10 caminhos.",
      agora: { enun: "Em uma malha com 4 unidades na horizontal e 3 na vertical, quantos caminhos desse tipo existem de um canto ao canto oposto?", intro: "São anagramas de DDDDCCC:", conta: repetidas("", "7!", r`4! \cdot 3!`, frac(r`5\,040`, r`24 \cdot 6`), "35"), fim: "existem 35 caminhos." } },
  ],
  exercicios: [
    { enun: "O número de anagramas da palavra OVO é", alts: ["2", "3", "6", "8", "9"], certa: "B",
      retorno: ["Escreva os anagramas e confira se falta algum.", null, "As duas letras O são iguais: há ordens contadas em dobro.", "Cada letra é usada uma única vez em cada posição.", "Não há 3 opções independentes para cada posição."],
      dicas: ["Há uma letra repetida.", "A letra O aparece 2 vezes.", `Calcule ${m(frac("3!", "2!"))}.`],
      intro: "A letra O aparece 2 vezes.", passos: [["Dividir pelas ordens repetidas", al([["P", frac("3!", "2!")], ["", "3"]])]], fim: "há 3 anagramas." },
    { enun: "Quantos anagramas tem a palavra CASA?", alts: ["4", "6", "12", "24", "48"], certa: "C",
      retorno: ["Há mais de um anagrama começando por cada letra.", "Confira quantas vezes a letra A aparece.", null, "As duas letras A são iguais.", "As ordens repetidas são descontadas com uma divisão."],
      dicas: ["Conte as letras.", "São 4 letras, e uma delas aparece 2 vezes.", `Calcule ${m(frac("4!", "2!"))}.`],
      intro: "A letra A aparece 2 vezes.", passos: [["Dividir pelas ordens repetidas", al([["P", frac("4!", "2!")], ["", frac("24", "2")], ["", "12"]])]], fim: "há 12 anagramas." },
    { enun: "O número de anagramas da palavra BATATA é", alts: ["12", "60", "120", "360", "720"], certa: "B",
      retorno: ["Confira o número total de letras.", null, "Há duas letras repetidas, e não apenas uma.", "Divida pelo fatorial das repetições de cada letra repetida.", "Essa é a contagem com todas as letras distintas."],
      dicas: ["Conte quantas vezes cada letra aparece.", "A aparece 3 vezes e T, 2 vezes.", `Calcule ${m(frac("6!", r`3! \cdot 2!`))}.`],
      intro: "A letra A aparece 3 vezes, e a letra T, 2 vezes.", passos: [["Dividir pelas ordens repetidas", repetidas("", "6!", r`3! \cdot 2!`, frac("720", "12"), "60")]], fim: "há 60 anagramas." },
    { enun: "Quantos anagramas da palavra BATATA começam pela letra T?", alts: ["5", "10", "12", "20", "120"], certa: "D",
      retorno: ["Confira quais letras restam depois de fixar o T.", "Ainda resta apenas um T depois de fixar o primeiro.", "Confira o fatorial usado no denominador.", null, "Há letras repetidas entre as que restam."],
      dicas: ["Fixe um T na primeira posição.", "Restam B, A, A, A, T.", `Calcule ${m(frac("5!", "3!"))}.`],
      intro: "Fixamos um T e ordenamos as letras restantes.", passos: [["Ordenar as letras restantes", al([["P", frac("5!", "3!")], ["", "20"]])]], fim: "há 20 anagramas." },
    { enun: "Na malha a seguir, andando apenas para a direita ou para cima, uma unidade de cada vez, o número de caminhos de A até B é" + malha, alts: ["6", "9", "20", "36", "720"], certa: "C",
      retorno: ["São seis passos, mas há passos iguais entre si.", "Não conte os quadrados da malha: conte as ordens dos passos.", null, "Divida pelas ordens dos dois tipos de passo.", "Os passos para a mesma direção são iguais."],
      dicas: ["Escreva um caminho com as letras D e C.", "São 3 letras D e 3 letras C.", `Calcule ${m(frac("6!", r`3! \cdot 3!`))}.`],
      intro: "Cada caminho é um anagrama de DDDCCC.", passos: [["Contar as palavras", repetidas("", "6!", r`3! \cdot 3!`, frac("720", "36"), "20")]], fim: "existem 20 caminhos." },
    { enun: "<b>Desafio.</b> Quantos anagramas da palavra BANANA não têm as duas letras N juntas?", alts: ["20", "40", "48", "60", "240"], certa: "B",
      retorno: ["Essa é a quantidade com as letras N juntas.", null, "As letras repetidas também precisam ser descontadas.", "Esse é o total, sem a condição.", "Como as letras N são iguais, a ordem dentro do bloco não muda a palavra."],
      dicas: ["Conte o total e retire os casos com as letras N juntas.", "Considere NN como um único bloco.", `Com o bloco, calcule ${m(frac("5!", "3!"))}.`],
      intro: "Retiramos do total os anagramas com as letras N juntas.", passos: [["Contar o total", p("Pelo Exemplo 1, na parte Agora você, são 60 anagramas.")], ["Contar com as letras N juntas", fila([["N", "N"], "B", "A", "A", "A"]) + al([["P", frac("5!", "3!")], ["", "20"]])], ["Subtrair", conta("60 - 20", "40")]], fim: "há 40 anagramas com as letras N separadas." },
  ],
};
