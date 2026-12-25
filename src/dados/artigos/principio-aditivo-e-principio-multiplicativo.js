const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
// vagas desenhadas, com a quantidade de opções embaixo de cada uma
const vagas = (lista) => `<div class="vagas">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
const conta = (e, d) => al([[e, d]]);
module.exports = {
  slug: "principio-aditivo-e-principio-multiplicativo", titulo: "Princípios aditivo e multiplicativo",
  chamada: "Como contar possibilidades por casos separados e por etapas.",
  abertura: "Contar possibilidades é descobrir quantos resultados existem sem precisar escrever todos. Antes de calcular, identificamos o que é um resultado completo.",
  rotulo: "Princípios",
  definicao: p(`<b>Princípio aditivo.</b> Considere uma escolha que pode ser feita em um caso <b>ou</b> em outro, sem nenhuma opção repetida entre eles. Se há ${m("m")} opções no primeiro caso e ${m("n")} no segundo, então o número total de opções é:`)
    + `<div class="formula">${bloco("m+n")}</div>`
    + p(`<b>Princípio multiplicativo.</b> Considere uma escolha feita em duas etapas, uma <b>e</b> depois a outra. Se há ${m("m")} opções na primeira etapa e, para cada uma delas, ${m("n")} opções na segunda, então o número total de resultados é:`)
    + `<div class="formula">${bloco(r`m \cdot n`)}</div>`,
  antes: { enun: `Escreva ${m("3+3+3+3")} como uma multiplicação.`, conta: al([["3+3+3+3", r`4 \cdot 3`], ["", "12"]]), fim: "A multiplicação abrevia uma soma de parcelas iguais." },
  rotuloDemo: "Justificativa",
  demonstracao: p(`Considere 3 camisetas ${m("(C_1, C_2, C_3)")} e 2 bermudas ${m("(B_1, B_2)")}. Cada camiseta pode ser usada com as 2 bermudas.`)
    + fig("contagem-arvore", 260, "Árvore de possibilidades com três camisetas, cada uma ligada a duas bermudas, formando seis conjuntos")
    + p("Há 3 grupos com 2 conjuntos cada, e nenhum conjunto aparece em dois grupos. Pelo princípio aditivo:") + al([["2+2+2", r`3 \cdot 2`], ["", "6"]])
    + p(`No caso geral, há ${m("m")} grupos com ${m("n")} resultados cada, e a soma de ${m("m")} parcelas iguais a ${m("n")} é:`) + bloco(r`m \cdot n`) + p("Com mais etapas, o raciocínio se repete."),
  atencao: "Quando o resultado exige uma escolha <b>e</b> outra, as etapas se multiplicam. Quando exige uma escolha <b>ou</b> outra, em casos sem resultado em comum, as quantidades se somam. Confira sempre o que forma um resultado completo.",
  exemplos: [
    { enun: "Uma estante tem 4 romances e 3 livros de crônicas. De quantas maneiras podemos escolher um único livro?", intro: "A escolha termina com um livro, que é um romance ou um livro de crônicas.",
      passos: [["Separar os casos", p("Há 4 escolhas entre os romances e 3 entre as crônicas, sem livro em comum.")], ["Somar", conta("4+3", "7")]], fim: "há 7 maneiras de escolher o livro.",
      agora: { enun: "Um cardápio tem 5 sucos e 3 refrigerantes. De quantas maneiras podemos escolher uma única bebida?", intro: "São dois casos sem bebida em comum:", conta: conta("5+3", "8"), fim: "há 8 maneiras de escolher." } },
    { enun: "Com 3 camisetas, 2 bermudas e 2 pares de tênis, quantos conjuntos diferentes podemos montar com uma peça de cada tipo?", intro: "Cada conjunto é formado em três etapas.",
      passos: [["Preencher as vagas", vagas([[3, "camiseta"], [2, "bermuda"], [2, "tênis"]])], ["Multiplicar as opções", conta(r`3 \cdot 2 \cdot 2`, "12")]], fim: "podemos montar 12 conjuntos.",
      agora: { enun: "Com 4 blusas, 3 calças e 2 pares de sapatos, quantos conjuntos podemos montar com uma peça de cada tipo?", intro: "São três etapas:", conta: vagas([[4, "blusa"], [3, "calça"], [2, "sapatos"]]) + conta(r`4 \cdot 3 \cdot 2`, "24"), fim: "podemos montar 24 conjuntos." } },
    { enun: "Entre 5 pessoas, de quantas maneiras podemos escolher um presidente e um vice, sendo pessoas diferentes?", intro: "Depois de escolhido o presidente, ele não pode ocupar o segundo cargo.",
      passos: [["Preencher as vagas", vagas([[5, "presidente"], [4, "vice"]]) + p("Para o vice restam 4 pessoas, qualquer que seja o presidente.")], ["Multiplicar as opções", conta(r`5 \cdot 4`, "20")]], fim: "há 20 maneiras de preencher os cargos.",
      agora: { enun: "Entre 7 atletas, de quantas maneiras podemos definir o primeiro e o segundo lugares, sem empate?", intro: "Quem fica em primeiro lugar não pode ficar em segundo:", conta: vagas([[7, "1º lugar"], [6, "2º lugar"]]) + conta(r`7 \cdot 6`, "42"), fim: "há 42 maneiras." } },
    { enun: "Para ir de casa à praça, passamos pelo mercado ou pela escola. Pelo mercado, há 2 caminhos no primeiro trecho e 3 no segundo. Pela escola, há 3 no primeiro e 2 no segundo. Quantos trajetos existem?", intro: "Há dois casos e, em cada um, duas etapas.",
      passos: [["Contar pelo mercado", vagas([[2, "casa ao mercado"], [3, "mercado à praça"]]) + conta(r`2 \cdot 3`, "6")], ["Contar pela escola", vagas([[3, "casa à escola"], [2, "escola à praça"]]) + conta(r`3 \cdot 2`, "6")], ["Somar os casos", conta("6+6", "12")]], fim: "existem 12 trajetos.",
      agora: { enun: "Para ir de uma cidade A a uma cidade B, passamos por C, com 4 estradas até C e 2 de C até B, ou por D, com 3 estradas até D e 3 de D até B. Quantos trajetos existem?", intro: "Multiplicamos em cada caso e somamos:", conta: al([[r`4 \cdot 2 + 3 \cdot 3`, "8+9"], ["", "17"]]), fim: "existem 17 trajetos." } },
  ],
  exercicios: [
    { enun: "Uma lanchonete oferece 4 sanduíches e 3 saladas. O número de maneiras de escolher um único item é", alts: ["1", "3", "4", "7", "12"], certa: "D",
      retorno: ["Os itens disponíveis são somados, e não subtraídos.", "Também podemos escolher um sanduíche.", "Também podemos escolher uma salada.", null, "Escolhemos um único item, e não um sanduíche e uma salada."],
      dicas: ["O resultado é um único item.", "Há dois casos sem item em comum.", "Some as quantidades."],
      intro: "O item escolhido é um sanduíche ou uma salada.", passos: [["Somar os casos", conta("4+3", "7")]], fim: "há 7 maneiras de escolher." },
    { enun: "Um código tem uma das letras A, B ou C seguida de um dos algarismos 0, 1, 2 ou 3. O número de códigos diferentes é", alts: ["7", "12", "16", "24", "64"], certa: "B",
      retorno: ["Cada código tem uma letra e um algarismo.", null, "A primeira posição tem 3 opções, e não 4.", "A ordem já está definida: primeiro a letra.", "Há apenas duas posições no código."],
      dicas: ["O código tem duas posições.", "Quantas opções há em cada posição?", "Multiplique 3 por 4."],
      intro: "O código é formado em duas etapas.", passos: [["Preencher as vagas", vagas([[3, "letra"], [4, "algarismo"]])], ["Multiplicar", conta(r`3 \cdot 4`, "12")]], fim: "há 12 códigos." },
    { enun: "Entre 6 pessoas, serão escolhidos um representante e um suplente, que devem ser pessoas diferentes. O número de escolhas possíveis é", alts: ["6", "11", "12", "15", "30"], certa: "E",
      retorno: ["Esse é apenas o número de escolhas do representante.", "As etapas são multiplicadas, e não somadas.", "O número de cargos não multiplica o número de pessoas.", "Os cargos são diferentes: trocar as pessoas muda o resultado.", null],
      dicas: ["São duas etapas.", "Depois do representante, quantas pessoas restam?", "Multiplique 6 por 5."],
      intro: "O suplente é escolhido entre as pessoas restantes.", passos: [["Preencher as vagas", vagas([[6, "representante"], [5, "suplente"]])], ["Multiplicar", conta(r`6 \cdot 5`, "30")]], fim: "há 30 escolhas possíveis." },
    { enun: "Para chegar à biblioteca, podemos usar uma de 3 linhas diretas ou fazer uma conexão, com 2 linhas no primeiro trecho e 4 no segundo. O número de opções de viagem é", alts: ["11", "14", "20", "24", "48"], certa: "A",
      retorno: [null, "As linhas diretas não são combinadas com os dois trechos separadamente.", "As linhas diretas não fazem parte do primeiro trecho da conexão.", "A viagem direta é um caso separado, que não se multiplica.", "Há dois casos diferentes, e um deles não tem etapas."],
      dicas: ["Separe a viagem direta da viagem com conexão.", "Na conexão há duas etapas.", "Some os totais dos dois casos."],
      intro: "Há dois casos: viagem direta ou com conexão.", passos: [["Contar a conexão", conta(r`2 \cdot 4`, "8")], ["Somar os casos", conta("3+8", "11")]], fim: "há 11 opções de viagem." },
    { enun: "Com os algarismos 0, 1, 2, 3 e 4, a quantidade de números de três algarismos distintos que podemos formar é", alts: ["24", "36", "48", "60", "100"], certa: "C",
      retorno: ["Depois da centena, o zero volta a ser uma opção para a dezena.", "Refaça a contagem posição por posição.", null, "O zero não pode ocupar a centena.", "Os algarismos devem ser distintos."],
      dicas: ["Comece pela centena.", "A centena não pode ser zero.", "Há 4 opções na centena, 4 na dezena e 3 na unidade."],
      intro: "Preenchemos primeiro a posição que tem restrição.", passos: [["Preencher as vagas", vagas([[4, "centena"], [4, "dezena"], [3, "unidade"]])], ["Multiplicar", conta(r`4 \cdot 4 \cdot 3`, "48")]], fim: "podemos formar 48 números." },
    { enun: '<b class="lab">Desafio.</b> Com os algarismos 0, 1, 2, 3 e 4, a quantidade de números pares de três algarismos distintos que podemos formar é', alts: ["12", "18", "24", "30", "60"], certa: "D",
      retorno: ["Esses são apenas os números terminados em zero.", "Esses são apenas os números terminados em 2 ou em 4.", "Quando a unidade é zero, a contagem muda. Separe os casos.", null, "Nem todos os números formados são pares."],
      dicas: ["Um número par termina em 0, 2 ou 4.", "Separe o caso em que a unidade é zero.", "Nos outros casos, a centena não pode ser zero nem repetir a unidade."],
      intro: "Separamos os casos pela unidade, pois o zero não pode ocupar a centena.", passos: [["Unidade igual a zero", vagas([[4, "centena"], [3, "dezena"], [1, "unidade"]]) + conta(r`4 \cdot 3 \cdot 1`, "12")], ["Unidade igual a 2 ou a 4", vagas([[3, "centena"], [3, "dezena"], [2, "unidade"]]) + conta(r`3 \cdot 3 \cdot 2`, "18")], ["Somar os casos", conta("12+18", "30")]], fim: "podemos formar 30 números pares." },
  ],
};
