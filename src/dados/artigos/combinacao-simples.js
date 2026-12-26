const { m, p, fig, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const conta = (e, d) => al([[e, d]]);
// vagas desenhadas, com a quantidade de opções em cada uma e o que ela representa embaixo
const vagas = (lista) => `<div class="vagas${lista.length > 3 ? " muitas" : ""}">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
// fila: texto é um objeto; lista é um bloco de objetos que ficam juntos
const fila = (itens) => `<div class="fila">${itens.map((x) => Array.isArray(x) ? `<i class="bloco">${x.join(" ")}</i>` : `<i>${x}</i>`).join("")}</div>`;
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const posicoes = (ns) => vagas(ns.map((n, i) => [n, `${i + 1}ª`]));
const lugares = (ns, rot) => vagas(ns.map((n, i) => [n, rot[i]]));

// equação do 2º grau n² + bn + c = 0: um só bloco, para todos os "=" ficarem alinhados
const bhaskara = (c, d, raiz, x1, x2) => al([[r`\Delta`, "b^{2}-4ac"], ["", `(-1)^{2}-4\\cdot 1\\cdot (${c})`], ["", `${d}`],
  ["n", frac(r`-b \pm \sqrt{\Delta}`, "2a")], ["", frac(`-(-1) \\pm \\sqrt{${d}}`, r`2 \cdot 1`)], ["", frac(`1 \\pm ${raiz}`, "2")],
  ["n_{1}", `${x1}`], ["n_{2}", `${x2}`]]);
const lista = (grupos) => `<div class="lista-perm">${grupos.map((t) => fila(t.split(""))).join("")}</div>`;
const pontos = fig("comb-pontos", 170, "Circunferência com seis pontos, A, B, C, D, E e F.");
// desenvolvimento completo da fórmula, cancelando o fatorial de (n − p)
const fat = (k) => Array.from({ length: k }, (_, i) => k - i);
const comb = (n, k) => {
  const sobra = n - k, fatores = fat(n).slice(0, k), prod = fatores.join(r` \cdot `);
  const num = fatores.reduce((a, b) => a * b, 1), den = fat(k).reduce((a, b) => a * b, 1);
  const linhas = [["C_{n,p}", frac("n!", r`p! \cdot (n-p)!`)], [`C_{${n},${k}}`, frac(`${n}!`, `${k}! \\cdot (${n}-${k})!`)], ["", frac(`${n}!`, `${k}! \\cdot ${sobra}!`)]];
  if (sobra > 0) linhas.push(["", frac(`${prod} \\cdot ${sobra}!`, `${k}! \\cdot ${sobra}!`)], ["", frac(prod, `${k}!`)]);
  else linhas.push(["", frac(`${n}!`, `${k}! \\cdot 1`)]);
  if (sobra > 0) linhas.push(["", frac(`${num}`, `${den}`)]);
  linhas.push(["", `${num / den}`]);
  return al(linhas);
};
// C(n,2) = valor, desenvolvida pela fórmula até a equação do 2º grau
const equacao = (v) => al([["C_{n,p}", frac("n!", r`p! \cdot (n-p)!`)], ["C_{n,2}", frac("n!", r`2! \cdot (n-2)!`)],
  [frac("n!", r`2! \cdot (n-2)!`), `${v}`], [frac(r`n \cdot (n-1) \cdot (n-2)!`, r`2! \cdot (n-2)!`), `${v}`],
  [frac("n(n-1)", "2!"), `${v}`], ["n(n-1)", `${2 * v}`], [`n^{2}-n-${2 * v}`, "0"]]);

module.exports = {
  slug: "combinacao-simples", titulo: "Combinação simples",
  chamada: "Como contar escolhas em que a ordem não importa.",
  abertura: "De um grupo de 5 alunos, vamos escolher 3 para uma comissão sem cargos. Escolher Ana, Bia e Caio é o mesmo que escolher Caio, Ana e Bia.",
  definicao: p(`Considere ${m("n")} objetos distintos e um número natural ${m("p")}, com ${m(r`1 \leq p \leq n`)}. Cada maneira de escolher ${m("p")} desses objetos, <b>sem levar em conta a ordem</b>, é uma <b>combinação simples</b>.`)
    + p(`O número de combinações simples de ${m("n")} objetos tomados ${m("p")} a ${m("p")} é indicado por ${m("C_{n,p}")}.`),
  antes: { enun: `Calcule ${m(frac("4 \\cdot 3", "2!"))}.`, conta: al([[frac(r`4 \cdot 3`, "2!"), frac("12", "2")], ["", "6"]]), fim: "Portanto, o quociente vale 6." },
  rotulo: "Definição", rotuloDemo: "Contagem",
  demonstracao: p("Vamos escolher 2 das letras A, B, C e D. Se a ordem importasse, haveria 4 opções para a primeira posição e 3 para a segunda.")
    + posicoes([4, 3]) + conta(r`4 \cdot 3`, "12")
    + p("Nessas 12 filas, cada linha a seguir traz o mesmo grupo de letras escrito em duas ordens:")
    + lista(["AB", "BA", "AC", "CA", "AD", "DA", "BC", "CB", "BD", "DB", "CD", "DC"])
    + p(`Cada grupo foi contado ${m("2!")} vezes. Por isso, dividimos:`) + al([[frac("12", "2!"), "6"]])
    + p(`No caso geral, ${m("A_{n,p}")} conta cada grupo ${m("p!")} vezes, que é o número de ordens dos ${m("p")} objetos escolhidos. Portanto:`)
    + al([["C_{n,p}", frac("A_{n,p}", "p!")], ["", frac("n!", "(n-p)!") + r` \cdot ` + frac("1", "p!")], ["", frac("n!", r`p! \cdot (n-p)!`)]])
    + p("Essa é a fórmula da combinação simples:")
    + caixa(r`C_{n,p} = \dfrac{n!}{p! \cdot (n-p)!}`),
  atencao: `Na combinação, dividimos pelas ordens dos <b>escolhidos</b>, que são ${m("p!")}. Antes de contar, troque dois escolhidos de lugar: se o resultado mudar, é arranjo; se continuar o mesmo, é combinação.`,
  exemplos: [
    { enun: "Entre 5 alunos, de quantas maneiras podemos formar uma comissão de 3 alunos, sem cargos?", intro: "Vamos construir a contagem, aplicar a fórmula e comparar com o arranjo.",
      passos: [
        ["Aplicar o princípio multiplicativo", p("Preenchemos 3 espaços como se a ordem importasse.") + posicoes([5, 4, 3]) + p(`Em seguida, dividimos pelas ${m("3!")} ordens de cada grupo de 3 alunos:`) + al([["C_{5,3}", frac(r`5 \cdot 4 \cdot 3`, "3!")], ["", frac("60", "6")], ["", "10"]])],
        ["Aplicar a fórmula da combinação", comb(5, 3)],
        ["Comparar com o arranjo", p(`Se os 3 alunos fossem presidente, vice e secretário, a ordem importaria, e teríamos um arranjo:`) + al([["A_{n,p}", frac("n!", "(n-p)!")], ["A_{5,3}", frac("5!", "(5-3)!")], ["", frac("5!", "2!")], ["", frac(r`5 \cdot 4 \cdot 3 \cdot 2!`, "2!")], ["", r`5 \cdot 4 \cdot 3`], ["", "60"]]) + p("São 60 escolhas com cargos e apenas 10 comissões.") + p("Uma única comissão, a de Ana (A), Bia (B) e Caio (C), corresponde a 6 distribuições de cargos:") + lista(["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"])],
      ], fim: "há 10 comissões.",
      agora: { enun: "Entre 7 alunos, quantas comissões de 2 alunos podemos formar?", intro: "A ordem não importa:", conta: comb(7, 2), fim: "há 21 comissões." } },
    { enun: "Em uma reunião com 10 pessoas, cada uma cumprimenta todas as outras uma única vez. Quantos apertos de mão são dados?", intro: "Cada aperto de mão é a escolha de 2 pessoas, e a ordem não importa.",
      passos: [["Contar as duplas", comb(10, 2)]], fim: "são dados 45 apertos de mão.",
      agora: { enun: "Em um torneio com 12 equipes, cada uma joga uma única vez contra cada outra. Quantos são os jogos?", intro: "Cada jogo é uma escolha de 2 equipes:", conta: comb(12, 2), fim: "são 66 jogos." } },
    { enun: "Há 5 meninos e 4 meninas. Quantas comissões com 2 meninos e 1 menina podemos formar?", intro: "A comissão é formada em duas etapas.",
      passos: [["Escolher os meninos", comb(5, 2)], ["Escolher a menina", comb(4, 1)], ["Multiplicar", conta(r`10 \cdot 4`, "40")]], fim: "há 40 comissões.",
      agora: { enun: "Com 6 meninos e 5 meninas, quantas comissões têm 2 meninos e 2 meninas?", intro: "Escolhemos cada grupo e multiplicamos:", conta: comb(6, 2) + comb(5, 2) + conta(r`15 \cdot 10`, "150"), fim: "há 150 comissões." } },
    { enun: "Há 4 homens e 3 mulheres. Quantas comissões de 3 pessoas têm <b>pelo menos uma</b> mulher?", intro: "Contamos todas as comissões e retiramos as que não têm mulher.",
      passos: [["Contar todas as comissões", comb(7, 3)], ["Contar as comissões só com homens", comb(4, 3)], ["Subtrair", conta("35 - 4", "31")]], fim: "há 31 comissões.",
      agora: { enun: "Com os mesmos 4 homens e 3 mulheres, quantas comissões de 3 pessoas têm pelo menos um homem?", intro: "Retiramos do total a comissão formada só por mulheres. Lembramos que 0! = 1.", conta: comb(3, 3) + conta("35 - 1", "34"), fim: "há 34 comissões." } },
    { enun: `Determine ${m("n")} tal que ${m("C_{n,2} = 36")}.`, intro: `Aplicamos a fórmula da combinação, com ${m(r`n \geq 2`)}.`,
      passos: [["Montar a equação", equacao(36)], ["Resolver a equação", bhaskara(-72, 289, 17, 9, -8)], ["Analisar o resultado", p(`Como ${m(r`n \geq 2`)}, a raiz ${m("-8")} não convém.`)]], fim: `${m("n = 9")}.`,
      agora: { enun: `Determine ${m("n")} tal que ${m("C_{n,2} = 55")}.`, intro: "Montamos e resolvemos a equação:", conta: equacao(55) + bhaskara(-110, 441, 21, 11, -10) + p(`A raiz ${m("-10")} não convém, pois ${m(r`n \geq 2`)}.`), fim: `${m("n = 11")}.` } },
  ],
  exercicios: [
    { enun: "De quantas maneiras podemos escolher 2 entre 6 livros para levar em uma viagem?", alts: ["8", "12", "15", "30", "36"], certa: "C",
      retorno: ["As opções não são somadas.", "Confira a multiplicação das opções.", null, "Trocar a ordem dos dois livros não muda a escolha.", "Um mesmo livro não é escolhido duas vezes."],
      dicas: ["A ordem dos livros importa?", "Conte como arranjo e divida pelas ordens.", `Calcule ${m(frac(r`6 \cdot 5`, "2!"))}.`],
      intro: "A ordem não importa.", passos: [["Contar as escolhas", comb(6, 2)]], fim: "há 15 maneiras." },
    { enun: `O valor de ${m("C_{8,3}")} é`, alts: ["24", "56", "112", "336", "512"], certa: "B",
      retorno: ["Os fatores do numerador são multiplicados.", null, "Divida pelo fatorial de 3, e não por 3.", "Esse é o valor do arranjo.", "As opções diminuem a cada escolha."],
      dicas: ["Comece pelo arranjo com 3 fatores.", `Divida por ${m("3!")}.`, `Calcule ${m(frac(r`8 \cdot 7 \cdot 6`, "3!"))}.`],
      intro: "Aplicamos a fórmula da combinação.", passos: [["Calcular", comb(8, 3)]], fim: `${m("C_{8,3} = 56")}.` },
    { enun: "Quantos triângulos podemos formar com vértices em 3 dos 6 pontos da circunferência?" + pontos, alts: ["6", "12", "18", "20", "120"], certa: "D",
      retorno: ["Um ponto participa de vários triângulos.", "Conte todas as escolhas de 3 pontos.", "Os vértices podem não ser pontos vizinhos.", null, "Trocar a ordem dos vértices não muda o triângulo."],
      dicas: ["Um triângulo é determinado por 3 pontos.", "A ordem dos vértices não importa.", `Calcule ${m("C_{6,3}")}.`],
      intro: "Três pontos de uma circunferência nunca estão alinhados, e a ordem dos vértices não importa.", passos: [["Contar as escolhas", comb(6, 3)]], fim: "há 20 triângulos." },
    { enun: "Em um grupo de 9 amigos, cada um dá um abraço em cada um dos outros. Cada abraço envolve duas pessoas. O total de abraços é", alts: ["36", "45", "72", "81", "90"], certa: "A",
      retorno: [null, "Ninguém abraça a si mesmo.", "Um abraço de A em B é o mesmo de B em A.", "Ninguém abraça a si mesmo, e a ordem não importa.", "Confira o número de amigos."],
      dicas: ["Cada abraço é uma dupla.", "A ordem não importa.", `Calcule ${m("C_{9,2}")}.`],
      intro: "Cada abraço é uma escolha de 2 pessoas.", passos: [["Contar as duplas", comb(9, 2)]], fim: "são 36 abraços." },
    { enun: "Uma banca terá 2 professores, escolhidos entre 4, e 3 alunos, escolhidos entre 6. O número de bancas possíveis é", alts: ["26", "46", "120", "210", "1\u00a0440"], certa: "C",
      retorno: ["As duas etapas são multiplicadas.", "Confira cada combinação e a operação entre elas.", null, "Os professores e os alunos são escolhidos separadamente.", "Dentro de cada grupo, a ordem não importa."],
      dicas: ["Escolha em duas etapas.", "Professores e alunos são grupos separados.", `Calcule ${m(r`C_{4,2} \cdot C_{6,3}`)}.`],
      intro: "Escolhemos os professores e, depois, os alunos.", passos: [["Escolher os professores", comb(4, 2)], ["Escolher os alunos", comb(6, 3)], ["Multiplicar", conta(r`6 \cdot 20`, "120")]], fim: "há 120 bancas." },
    { enun: "<b>Desafio.</b> Há 5 homens e 4 mulheres. O número de comissões de 3 pessoas com pelo menos uma mulher é", alts: ["74", "80", "84", "144", "504"], certa: "A",
      retorno: [null, "Os casos com mais de uma mulher não podem ser contados duas vezes.", "Esse é o total, sem a condição.", "Escolher uma mulher primeiro repete comissões.", "Na comissão, a ordem não importa."],
      dicas: ["Conte o total de comissões.", "Retire as comissões sem mulheres.", `Calcule ${m("C_{9,3} - C_{5,3}")}.`],
      intro: "Retiramos do total as comissões sem mulheres.", passos: [["Contar o total", comb(9, 3)], ["Contar as comissões só com homens", comb(5, 3)], ["Subtrair", conta("84 - 10", "74")]], fim: "há 74 comissões." },
  ],
};
