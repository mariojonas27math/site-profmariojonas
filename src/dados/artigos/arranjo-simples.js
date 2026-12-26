const { m, p, bloco } = require("./_util");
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

// equação do 2º grau n² + bn + c = 0, com discriminante e Bháskara
const bhaskara = (c, d, raiz, x1, x2) => al([[r`\Delta`, "b^{2}-4ac"], ["", `(-1)^{2}-4\\cdot 1\\cdot (${c})`], ["", `${d}`]])
  + al([["n", frac(r`-b \pm \sqrt{\Delta}`, "2a")], ["", frac(`-(-1) \\pm \\sqrt{${d}}`, r`2 \cdot 1`)], ["", frac(`1 \\pm ${raiz}`, "2")]])
  + al([["n_{1}", `${x1}`]]) + al([["n_{2}", `${x2}`]]);
const L = (t) => t.split("");

module.exports = {
  slug: "arranjo-simples", titulo: "Arranjo simples",
  chamada: "Como contar escolhas em que a ordem importa.",
  abertura: "Em uma corrida com 8 atletas, queremos saber quantos pódios são possíveis. Escolhemos apenas 3 atletas, e a posição de cada um faz diferença.",
  definicao: p(`Considere ${m("n")} objetos distintos e um número natural ${m("p")}, com ${m(r`1 \leq p \leq n`)}. Cada maneira de escolher ${m("p")} desses objetos, <b>levando em conta a ordem</b>, é um <b>arranjo simples</b>.`)
    + p(`O número de arranjos simples de ${m("n")} objetos tomados ${m("p")} a ${m("p")} é indicado por ${m("A_{n,p}")}.`),
  antes: { enun: `Calcule ${m(frac("6!", "4!"))}.`, conta: al([[frac("6!", "4!"), frac(r`6 \cdot 5 \cdot 4!`, "4!")], ["", r`6 \cdot 5`], ["", "30"]]), fim: "Portanto, o quociente vale 30." },
  rotulo: "Definição", rotuloDemo: "Contagem",
  demonstracao: p("Vamos formar filas com 2 das letras A, B, C e D. São duas posições: há 4 opções para a primeira e, escolhida a letra, restam 3 para a segunda.")
    + posicoes([4, 3]) + conta(r`4 \cdot 3`, "12")
    + p("As 12 filas são:")
    + `<div class="lista-perm">${["AB", "BA", "AC", "CA", "AD", "DA", "BC", "CB", "BD", "DB", "CD", "DC"].map((s) => fila(L(s))).join("")}</div>`
    + p(`Observe que AB e BA são filas diferentes. No caso geral, preenchemos ${m("p")} posições. A cada posição, há uma opção a menos:`)
    + caixa(r`A_{n,p} = n \cdot (n-1) \cdot \ldots \cdot (n-p+1)`)
    + p(`Para escrever esse produto com fatoriais, multiplicamos e dividimos por ${m("(n-p)!")}:`)
    + al([["A_{n,p}", frac(r`n \cdot (n-1) \cdot \ldots \cdot (n-p+1) \cdot (n-p)!`, "(n-p)!")], ["", frac("n!", "(n-p)!")]])
    + p("Portanto:") + caixa(r`A_{n,p} = \dfrac{n!}{(n-p)!}`),
  atencao: `O princípio multiplicativo resolve todo problema de arranjo simples, mas o contrário não vale. A fórmula do arranjo exige três condições: os objetos saem de um mesmo conjunto, não há repetição e a ordem importa. Se alguma falhar, ela não se aplica diretamente.`,
  exemplos: [
    { enun: "Entre 5 alunos, de quantas maneiras podemos escolher um presidente, um vice e um secretário?", intro: "Vamos resolver o mesmo problema de duas maneiras.",
      passos: [
        ["Aplicar o princípio multiplicativo", p("Desenhamos um espaço para cada cargo e pensamos nas opções de cada um. Uma pessoa não ocupa dois cargos.") + lugares([5, 4, 3], ["pres.", "vice", "secr."]) + conta(r`5 \cdot 4 \cdot 3`, "60")],
        ["Aplicar o arranjo", p(`Primeiro, conferimos as condições: os três escolhidos saem do mesmo grupo, ninguém se repete e a ordem importa, pois os cargos são diferentes. Depois, identificamos ${m("n = 5")} e ${m("p = 3")}.`) + al([["A_{n,p}", frac("n!", "(n-p)!")], ["A_{5,3}", frac("5!", "(5-3)!")], ["", frac("5!", "2!")], ["", frac(r`5 \cdot 4 \cdot 3 \cdot 2!`, "2!")], ["", r`5 \cdot 4 \cdot 3`], ["", "60"]])],
        ["Comparar", p(`Nos dois caminhos aparece o produto ${m(r`5 \cdot 4 \cdot 3`)}. No princípio multiplicativo, construímos esse produto pensando em cada cargo. No arranjo, reconhecemos o tipo de problema e a fórmula monta o produto.`)],
      ], fim: "há 60 maneiras.",
      agora: { enun: "Em uma corrida com 8 atletas, quantos pódios, com 1º, 2º e 3º lugares, são possíveis, sem empates? Resolva das duas maneiras.", intro: "Pelo princípio multiplicativo e, depois, pelo arranjo:", conta: lugares([8, 7, 6], ["1º", "2º", "3º"]) + conta(r`8 \cdot 7 \cdot 6`, "336") + al([["A_{8,3}", frac("8!", "5!")], ["", r`8 \cdot 7 \cdot 6`], ["", "336"]]), fim: "há 336 pódios." } },
    { enun: "Quantos números pares de 3 algarismos distintos podemos formar com os algarismos 1, 2, 3, 4, 5 e 6?", intro: "Aqui há uma restrição: o algarismo da unidade deve ser par.",
      passos: [
        ["Aplicar o princípio multiplicativo", p("Começamos pela unidade, que pode ser 2, 4 ou 6. Depois, restam 5 algarismos para a centena e 4 para a dezena.") + lugares([5, 4, 3], ["centena", "dezena", "unidade"]) + conta(r`5 \cdot 4 \cdot 3`, "60")],
        ["Aplicar o arranjo", p(`A fórmula sozinha não considera a restrição. Escolhemos a unidade (3 opções) e usamos o arranjo apenas na centena e na dezena, com os 5 algarismos restantes.`) + al([[r`3 \cdot A_{5,2}`, r`3 \cdot ` + frac("5!", "3!")], ["", r`3 \cdot 20`], ["", "60"]])],
        ["Comparar", p("O princípio multiplicativo resolve o problema de uma só vez. O arranjo precisa ser combinado com ele.")],
      ], fim: "há 60 números pares.",
      agora: { enun: "Quantos números ímpares de 4 algarismos distintos podemos formar com os algarismos de 1 a 7?", intro: "A unidade é 1, 3, 5 ou 7. Restam 6 algarismos para as outras 3 posições:", conta: lugares([6, 5, 4, 4], ["milhar", "centena", "dezena", "unidade"]) + conta(r`6 \cdot 5 \cdot 4 \cdot 4`, "480") + p("Com o arranjo, escolhemos a unidade e arranjamos os 6 algarismos restantes em 3 posições:") + al([[r`4 \cdot A_{6,3}`, r`4 \cdot 120`], ["", "480"]]), fim: "há 480 números ímpares." } },
    { enun: "Quantas senhas de 3 algarismos podemos formar com os algarismos de 0 a 9, podendo repetir?", intro: "Agora um mesmo algarismo pode aparecer mais de uma vez.",
      passos: [
        ["Aplicar o princípio multiplicativo", p("Como é permitido repetir, cada posição tem 10 opções.") + posicoes([10, 10, 10]) + al([[r`10 \cdot 10 \cdot 10`, r`1\,000`]])],
        ["Tentar o arranjo", p(`O arranjo simples não permite repetição. O valor ${m("A_{10,3} = 720")} conta somente as senhas com algarismos distintos e deixa de fora senhas como 115 e 777.`)],
      ], fim: "há 1\u00a0000 senhas.",
      agora: { enun: "Quantas senhas de 4 letras podemos formar com as letras A, B, C, D e E, podendo repetir? E sem repetir?", intro: "Com repetição, usamos o princípio multiplicativo. Sem repetição, podemos usar também o arranjo:", conta: posicoes([5, 5, 5, 5]) + conta(r`5 \cdot 5 \cdot 5 \cdot 5`, "625") + al([["A_{5,4}", r`5 \cdot 4 \cdot 3 \cdot 2`], ["", "120"]]), fim: "há 625 senhas com repetição e 120 sem repetição." } },
    { enun: `Determine ${m("n")} tal que ${m("A_{n,2} = 56")}.`, intro: `Escrevemos o arranjo como o princípio multiplicativo faria: 2 posições, com ${m("n")} opções na primeira e ${m("n-1")} na segunda, sendo ${m(r`n \geq 2`)}.`,
      passos: [["Montar a equação", al([[r`n \cdot (n-1)`, "56"], ["n^{2}-n-56", "0"]])], ["Resolver a equação", bhaskara(-56, 225, 15, 8, -7)], ["Analisar o resultado", p(`Como ${m(r`n \geq 2`)}, a raiz ${m("-7")} não convém.`)]], fim: `${m("n = 8")}.`,
      agora: { enun: `Determine ${m("n")} tal que ${m("A_{n,2} = 90")}.`, intro: "Montamos e resolvemos a equação:", conta: al([[r`n \cdot (n-1)`, "90"], ["n^{2}-n-90", "0"]]) + bhaskara(-90, 361, 19, 10, -9) + p(`A raiz ${m("-9")} não convém, pois ${m(r`n \geq 2`)}.`), fim: `${m("n = 10")}.` } },
  ],
  exercicios: [
    { enun: "De quantas maneiras podemos escolher, entre 5 pessoas, um presidente e um vice?", alts: ["9", "10", "20", "25", "120"], certa: "C",
      retorno: ["As opções são multiplicadas, e não somadas.", "Os cargos são diferentes: trocar as pessoas muda o resultado.", null, "A mesma pessoa não ocupa os dois cargos.", "Só há 2 cargos a preencher."],
      dicas: ["Desenhe uma posição para cada cargo.", "Há 5 opções para presidente e 4 para vice.", `Calcule ${m(r`5 \cdot 4`)}.`],
      intro: "Preenchemos os dois cargos.", passos: [["Multiplicar as opções", conta(r`5 \cdot 4`, "20")]], fim: "há 20 maneiras." },
    { enun: `O valor de ${m("A_{7,3}")} é`, alts: ["10", "21", "35", "210", "343"], certa: "D",
      retorno: ["Os fatores são multiplicados.", "Confira quantos fatores há no produto.", "Não divida pelas ordens: no arranjo, a ordem importa.", null, "Os fatores diminuem a cada posição."],
      dicas: ["São 3 fatores.", "O primeiro fator é 7.", `Calcule ${m(r`7 \cdot 6 \cdot 5`)}.`],
      intro: "O produto tem 3 fatores.", passos: [["Calcular", al([[r`A_{7,3}`, r`7 \cdot 6 \cdot 5`], ["", "210"]])]], fim: `${m("A_{7,3} = 210")}.` },
    { enun: "Uma bandeira tem 3 listras, de cores diferentes, escolhidas entre 6 cores. O número de bandeiras possíveis é", alts: ["18", "120", "216", "360", "720"], certa: "B",
      retorno: ["As opções são multiplicadas.", null, "As cores não podem se repetir.", "Confira o número de listras.", "Só há 3 listras."],
      dicas: ["Cada listra é uma posição.", "As opções diminuem: 6, depois 5.", `Calcule ${m(r`6 \cdot 5 \cdot 4`)}.`],
      intro: "Cada listra é uma posição.", passos: [["Multiplicar as opções", conta(r`6 \cdot 5 \cdot 4`, "120")]], fim: "há 120 bandeiras." },
    { enun: "Quantos números de 4 algarismos distintos podemos formar com os algarismos de 1 a 9?", alts: ["30", "126", "3\u00a0024", "6\u00a0561", "362\u00a0880"], certa: "C",
      retorno: ["As opções são multiplicadas.", "Trocar a ordem dos algarismos muda o número.", null, "Os algarismos devem ser distintos.", "Só há 4 posições."],
      dicas: ["São 4 posições.", "Há 9 opções para a primeira.", `Calcule ${m(r`9 \cdot 8 \cdot 7 \cdot 6`)}.`],
      intro: "Preenchemos as 4 posições.", passos: [["Multiplicar as opções", conta(r`9 \cdot 8 \cdot 7 \cdot 6`, r`3\,024`)]], fim: "há 3\u00a0024 números." },
    { enun: "Quantos números de 3 algarismos distintos existem no sistema decimal?", alts: ["648", "720", "900", "990", "1\u00a0000"], certa: "A",
      retorno: [null, "O zero pode ser usado nas posições da dezena e da unidade.", "Os algarismos devem ser distintos.", "Confira as opções de cada posição.", "Um número de 3 algarismos não começa por zero."],
      dicas: ["A centena não pode ser zero.", "Há 9 opções para a centena.", "Para a dezena, o zero volta a ser permitido."],
      intro: "Preenchemos primeiro a centena, que não pode ser zero.", passos: [["Preencher as posições", lugares([9, 9, 8], ["centena", "dezena", "unidade"])], ["Multiplicar", conta(r`9 \cdot 9 \cdot 8`, "648")]], fim: "existem 648 números." },
    { enun: `<b>Desafio.</b> O valor de ${m("n")}, com ${m(r`n \geq 3`)}, tal que ${m(r`A_{n,3} = 4 \cdot A_{n,2}`)} é`, alts: ["4", "5", "6", "7", "8"], certa: "C",
      retorno: ["Substitua o valor nos dois membros e compare.", "Substitua o valor nos dois membros e compare.", null, "Confira o último fator de cada arranjo.", "Confira o último fator de cada arranjo."],
      dicas: ["Escreva cada arranjo como produto.", `Os dois membros têm o fator ${m("n(n-1)")}.`, `Como ${m(r`n \geq 3`)}, esse fator não é zero.`],
      intro: "Escrevemos cada arranjo como produto.", passos: [["Montar a equação", al([[r`n(n-1)(n-2)`, r`4 \cdot n(n-1)`]])], ["Resolver", p(`Como ${m(r`n \geq 3`)}, temos ${m(r`n(n-1) \neq 0`)}. Dividimos os dois membros por ${m("n(n-1)")}:`) + al([["n-2", "4"], ["n", "6"]])]], fim: `${m("n = 6")}.` },
  ],
};
