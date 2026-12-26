const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
// conta em uma linha, encostada à esquerda
const alL = (linhas) => al(linhas).replace('class="conta"', 'class="conta linha"');
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;

const ordens = (v) => v.length < 2 ? [v] : v.flatMap((x, i) => ordens(v.filter((_, j) => j !== i)).map((o) => [x, ...o]));
const linha = (o, rot) => `<div>${o.map((x, i) => `<i${x === i + 1 ? ' class="f"' : ""}>${x}</i>`).join("")}${rot !== undefined ? `<span>${rot}</span>` : ""}</div>`;
const quadro = (lista, n, rot, alt) => `<div class="perm" role="img" aria-label="${alt}"><div class="cab">${Array.from({ length: n }, (_, i) => `<i>${i + 1}º</i>`).join("")}</div>${lista.map((o) => linha(o, rot ? rot(o) : undefined)).join("")}</div>`;
const caoticas = (n) => ordens(Array.from({ length: n }, (_, i) => i + 1)).filter((o) => o.every((x, i) => x !== i + 1));

// casas de uma ordem: 0 = casa ainda vazia; os números em "novos" ficam em cinza
const cas = (o, novos = []) => `<div class="cas" role="img" aria-label="ordem ${o.map((x) => x || "vazio").join(", ")}">${o.map((x) => `<i class="${!x ? "v" : novos.includes(x) ? "n" : ""}">${x || ""}</i>`).join("")}</div>`;
// cada linha: a caixa do roteiro e o exemplo ao lado
const lado = (linhas) => `<div class="lado">${linhas.map(([no, ex], i) => `<div class="no${i === linhas.length - 1 ? " fim" : ""}">${no}</div><div class="ex">${ex}</div>`).join("")}</div>`;

module.exports = {
  slug: "permutacao-caotica", titulo: "Permutação caótica",
  chamada: "Como contar as trocas em que ninguém fica no próprio lugar.",
  abertura: "<b>Desafio:</b> cinco amigos colocam seus nomes em uma caixa para um amigo secreto. De quantas maneiras o sorteio pode acontecer sem que alguém tire o próprio nome?",
  definicao: p(`Uma <b>permutação caótica</b> é uma reordenação em que <b>nenhum</b> elemento permanece na sua posição original. Também é chamada de <b>desarranjo</b>.`)
    + p(`Indicamos por ${m("D_n")} a quantidade de permutações caóticas de ${m("n")} elementos.`)
    + p("Nas figuras, cada linha é uma ordem. Um quadrado escuro indica um número que ficou no próprio lugar.")
    + quadro([[2, 3, 1], [1, 3, 2]], 3, (o) => (o[0] === 1 ? "não é" : "é caótica"), "2 3 1 é caótica; 1 3 2 não é, pois o 1 ficou no primeiro lugar"),
  antes: { enun: "De quantas maneiras podemos ordenar os números 1, 2 e 3?", conta: al([["3!", r`3 \cdot 2 \cdot 1`], ["", "6"]]), fim: "Portanto, há 6 ordens." },
  rotulo: "Definição", rotuloDemo: "Construção",
  demonstracao: p("<b>Um e dois elementos.</b> Com um só elemento, ele é obrigado a ficar no seu lugar. Com dois, basta trocar um pelo outro:")
    + al([["D_1", "0"], ["D_2", "1"]])
    + p("<b>Três elementos.</b> Escrevemos as 6 ordens e marcamos quem ficou no próprio lugar. Servem apenas as linhas sem nenhum quadrado escuro:")
    + quadro(ordens([1, 2, 3]), 3, (o) => (o.every((x, i) => x !== i + 1) ? "serve" : ""), "as seis ordens de 1, 2 e 3; apenas 2 3 1 e 3 1 2 não têm número no próprio lugar")
    + al([["D_3", "2"]])
    + p("<b>Quatro elementos.</b> São 24 ordens. Listamos apenas as caóticas, separadas pelo primeiro número, que pode ser 2, 3 ou 4:")
    + quadro(caoticas(4), 4, undefined, "as nove permutações caóticas de quatro elementos")
    + p("Há 3 linhas para cada primeiro número:") + al([["D_4", "3 \\cdot 3"], ["", "9"]])
    + p(`<b>Contar sem listar.</b> Vamos usar a inclusão e exclusão. Chamamos de ${m("A_1")} o conjunto das ordens em que o 1 fica no próprio lugar. Do mesmo modo, definimos ${m("A_2")}, ${m("A_3")} e ${m("A_4")}. Queremos as ordens que não estão em nenhum deles.`)
    + p("Fixando um número, os outros três trocam livremente:") + al([["n(A_1)", "3! = 6"]])
    + p("Fixando dois números, sobram dois:") + al([[r`n(A_1 \cap A_2)`, "2! = 2"]])
    + p("Fixando três, o quarto fica automaticamente no seu lugar. O mesmo vale ao fixar os quatro:") + al([[r`n(A_1 \cap A_2 \cap A_3)`, "1"], [r`n(A_1 \cap A_2 \cap A_3 \cap A_4)`, "1"]])
    + p("Há 4 maneiras de escolher um número para fixar, 6 de escolher dois, 4 de escolher três e 1 de escolher os quatro. Retiramos, devolvemos, retiramos e devolvemos:")
    + alL([["D_4", r`24 - 4 \cdot 6 + 6 \cdot 2 - 4 \cdot 1 + 1`], ["", "24 - 24 + 12 - 4 + 1"], ["", "9"]])
    + p(`<b>Regra geral.</b> Repetindo o raciocínio com ${m("n")} elementos e simplificando os fatoriais, obtemos:`)
    + caixa(r`D_n = n! \left( \dfrac{1}{0!} - \dfrac{1}{1!} + \dfrac{1}{2!} - \cdots + \dfrac{(-1)^n}{n!} \right)`)
    + p("Os sinais se alternam, como na inclusão e exclusão. Os primeiros valores são:")
    + bloco(r`\begin{array}{c|cccccc} n & 1 & 2 & 3 & 4 & 5 & 6 \\ \hline D_n & 0 & 1 & 2 & 9 & 44 & 265 \end{array}`),
  atencao: "“Ninguém no próprio lugar” é diferente de “nem todos no próprio lugar”. No segundo caso, basta retirar uma única ordem do total. Observe também que, se <b>todos menos um</b> estão no lugar certo, o último também está: não existe ordem com exatamente n − 1 acertos.",
  exemplos: [
    { enun: "(O desafio) Cinco amigos fazem um amigo secreto. De quantas maneiras o sorteio pode acontecer sem que alguém tire o próprio nome?",
      intro: `Procuramos ${m("D_5")}. Partimos do total de sorteios e aplicamos a inclusão e exclusão.`,
      passos: [
        ["Contar tudo", al([["5!", "120"]])],
        ["Contar os casos com pessoas fixadas", p("Escolhemos quem tira o próprio nome e permutamos os demais:")
          + bloco(r`\begin{array}{c|c|c|c} \text{fixados} & \text{escolhas} & \text{restantes} & \text{total} \\ \hline 1 & 5 & 4! = 24 & 120 \\ 2 & 10 & 3! = 6 & 60 \\ 3 & 10 & 2! = 2 & 20 \\ 4 & 5 & 1! = 1 & 5 \\ 5 & 1 & 0! = 1 & 1 \end{array}`)],
        ["Alternar os sinais", alL([["D_5", "120 - 120 + 60 - 20 + 5 - 1"], ["", "44"]])],
      ],
      fim: "há 44 sorteios em que ninguém tira o próprio nome.",
      agora: { enun: "E se forem seis amigos?", intro: "O total é 720. Os sinais continuam alternados.", conta: alL([["D_6", "720 - 720 + 360 - 120 + 30 - 6 + 1"], ["", "265"]]), fim: "há 265 sorteios." } },
    { enun: "Cinco cartas são colocadas ao acaso em cinco envelopes, uma em cada. De quantas maneiras <b>exatamente duas</b> ficam no envelope certo?",
      intro: "A palavra “exatamente” pede duas escolhas: quais cartas acertam e como as outras <b>erram</b>.",
      passos: [
        ["Escolher as duas cartas certas", al([[r`C_{5,2}`, r`\dfrac{5!}{2! \cdot 3!}`], ["", r`\dfrac{5 \cdot 4 \cdot 3!}{2! \cdot 3!}`], ["", r`\dfrac{5 \cdot 4}{2}`], ["", "10"]])],
        ["Fazer as outras três errarem", p("As três cartas restantes precisam formar uma permutação caótica:") + al([["D_3", "2"]])
          + quadro([[1, 2, 4, 5, 3], [1, 2, 5, 3, 4]], 5, undefined, "com as cartas 1 e 2 certas, há duas ordens: 1 2 4 5 3 e 1 2 5 3 4")],
        ["Multiplicar", al([["N", r`10 \cdot 2`], ["", "20"]])],
      ],
      fim: "há 20 maneiras.",
      agora: { enun: "Nas mesmas condições, de quantas maneiras exatamente uma carta fica no envelope certo?", intro: "Escolhemos a carta certa e fazemos as outras quatro errarem.", conta: al([["N", r`5 \cdot D_4`], ["", r`5 \cdot 9`], ["", "45"]]), fim: "há 45 maneiras." } },
    { enun: "Quatro pessoas guardam seus chapéus, que são devolvidos ao acaso. De quantas maneiras <b>pelo menos uma</b> delas recebe o próprio chapéu?",
      intro: "Em “pelo menos um”, é mais curto contar o contrário: ninguém recebe o próprio chapéu.",
      passos: [
        ["Contar o total", al([["4!", "24"]])],
        ["Contar o contrário", al([["D_4", "9"]])],
        ["Retirar do total", al([["N", "24 - 9"], ["", "15"]])],
      ],
      fim: "há 15 maneiras.",
      agora: { enun: "Com cinco pessoas, de quantas maneiras pelo menos uma recebe o próprio chapéu?", intro: "Retiramos do total os casos em que ninguém acerta.", conta: al([["N", r`5! - D_5`], ["", "120 - 44"], ["", "76"]]), fim: "há 76 maneiras." } },
    { enun: "Quatro pessoas, entre elas Ana e Bia, vão ocupar quatro cadeiras numeradas. Ana não quer a cadeira 1, e Bia não quer a cadeira 2. De quantas maneiras elas podem se sentar?",
      intro: "Agora só duas pessoas têm restrição. A fórmula de D não se aplica, mas a ideia que a construiu funciona.",
      passos: [
        ["Definir os casos proibidos", p(`Seja ${m("A")} o conjunto em que Ana senta na cadeira 1, e ${m("B")} o conjunto em que Bia senta na cadeira 2.`)],
        ["Contar os conjuntos", al([["n(A)", "3! = 6"], ["n(B)", "3! = 6"], [r`n(A \cap B)`, "2! = 2"]])],
        ["Retirar do total", alL([["N", "24 - (6 + 6 - 2)"], ["", "24 - 10"], ["", "14"]])],
      ],
      fim: "há 14 maneiras.",
      agora: { enun: "Com cinco pessoas em cinco cadeiras e as mesmas duas restrições, quantas são as maneiras?", intro: "O raciocínio é o mesmo, com uma pessoa a mais.", conta: alL([["N", "120 - (24 + 24 - 6)"], ["", "120 - 42"], ["", "78"]]), fim: "há 78 maneiras." } },
    { enun: "<b>Um atalho: construir com o roteiro.</b> Construa as permutações caóticas de 4 números e, depois, conte as de 5 e de 6 sem usar a inclusão e exclusão.",
      intro: "À esquerda está o roteiro, que vale para qualquer quantidade n. À direita, fazemos a construção com um exemplo. As casas tracejadas ainda estão vazias, e as casas cinzas mostram o que acabamos de colocar.",
      passos: [
        ["Construir com 4 números", lado([
          ["O 1 vai para uma posição k<br><b>(n − 1 escolhas)</b>", p("O 1 não pode ficar na 1ª posição. Sobram as posições 2, 3 e 4. Escolhemos <b>k = 2</b>:") + cas([0, 1, 0, 0], [1])],
          ["O número k vai para a 1ª posição?", p("Perguntamos se o <b>2</b> vai para a 1ª posição. Há dois caminhos.")],
          ["<b>Sim</b><br>1 e k trocam de lugar<br>D(n − 2)", cas([2, 1, 0, 0], [2]) + p("Faltam o 3 e o 4, que precisam trocar entre si:") + cas([2, 1, 4, 3], [4, 3]) + p("<b>D₂ = 1 ordem</b>")],
          ["<b>Não</b><br>k evita a 1ª posição<br>D(n − 1)", cas([0, 1, 0, 0]) + p("Faltam o 2, o 3 e o 4. O 2 evita a 1ª, o 3 evita a 3ª e o 4 evita a 4ª:") + cas([3, 1, 4, 2], [3, 4, 2]) + cas([4, 1, 2, 3], [4, 2, 3]) + p("<b>D₃ = 2 ordens</b>")],
          ["Somar os dois caminhos", p("Com k = 2, há <b>1 + 2 = 3</b> ordens.")],
        ])],
        ["Repetir para as outras escolhas de k", p("Com k = 3 e com k = 4, o caminho é o mesmo. Em cada grupo, a primeira linha é a do <b>sim</b>:")
          + lado([
            ["<b>k = 2</b>", cas([2, 1, 4, 3]) + cas([3, 1, 4, 2]) + cas([4, 1, 2, 3])],
            ["<b>k = 3</b>", cas([3, 4, 1, 2]) + cas([2, 4, 1, 3]) + cas([4, 3, 1, 2])],
            ["<b>k = 4</b>", cas([4, 3, 2, 1]) + cas([2, 3, 4, 1]) + cas([3, 4, 2, 1])],
            ["Multiplicar por n − 1", p("São 3 escolhas de k, com 3 ordens em cada uma:") + p("<b>D₄ = 3 · 3 = 9</b>")],
          ])
          + p("São as mesmas 9 ordens listadas na construção.")],
        ["Escrever a regra", p("O roteiro, escrito como conta, é:") + caixa(r`D_n = (n - 1) \cdot (D_{n-2} + D_{n-1})`)],
        ["Continuar com 5 números", lado([
          ["O 1 vai para uma posição k<br><b>(n − 1 escolhas)</b>", p("Agora há 4 escolhas. Começamos com <b>k = 2</b>:") + cas([0, 1, 0, 0, 0], [1])],
          ["O número k vai para a 1ª posição?", p("Perguntamos se o 2 vai para a 1ª posição.")],
          ["<b>Sim</b><br>D(n − 2)", cas([2, 1, 0, 0, 0], [2]) + p("Faltam 3, 4 e 5, todos fora do lugar:") + cas([2, 1, 4, 5, 3], [4, 5, 3]) + cas([2, 1, 5, 3, 4], [5, 3, 4]) + p("<b>D₃ = 2 ordens</b>")],
          ["<b>Não</b><br>D(n − 1)", p("Faltam 2, 3, 4 e 5, cada um com uma posição proibida. Um exemplo:") + cas([3, 1, 4, 5, 2], [3, 4, 5, 2]) + p("Há <b>D₄ = 9 ordens</b>, já construídas acima.")],
          ["Somar e multiplicar por n − 1", p("<b>D₅ = 4 · (2 + 9)</b>") + p("<b>D₅ = 44</b>")],
        ])],
        ["Continuar com 6 números", p("Já não é preciso desenhar. Há 5 escolhas de k, e os dois caminhos valem D₄ e D₅:")
          + alL([["D_6", r`5 \cdot (D_4 + D_5)`], ["", r`5 \cdot (9 + 44)`], ["", r`5 \cdot 53`], ["", "265"]])],
      ],
      fim: "D₄ = 9, D₅ = 44 e D₆ = 265, os mesmos valores obtidos pela inclusão e exclusão.",
      agora: { enun: `Calcule ${m("D_7")}.`, intro: `Usamos ${m("D_6 = 265")} e ${m("D_5 = 44")}.`, conta: alL([["D_7", r`6 \cdot (265 + 44)`], ["", r`6 \cdot 309`], ["", r`1\,854`]]), fim: "há 1 854 permutações caóticas." } },
    { enun: "Em um amigo secreto com quatro pessoas, qual é a probabilidade de ninguém tirar o próprio nome?",
      intro: "Todos os sorteios têm a mesma chance. A probabilidade é a razão entre os casos favoráveis e o total.",
      passos: [
        ["Contar", al([["D_4", "9"], ["4!", "24"]])],
        ["Montar a razão", al([["P", r`\dfrac{9}{24}`], ["", r`\dfrac{3}{8}`]])],
      ],
      fim: "a probabilidade é de 3/8, ou 37,5%.",
      agora: { enun: "Qual é essa probabilidade com cinco pessoas?", intro: "Usamos D₅ e 5!.", conta: al([["P", r`\dfrac{44}{120}`], ["", r`\dfrac{11}{30}`]]), fim: "a probabilidade é de 11/30, cerca de 36,7%." } },
  ],
  curiosidade: p("Divida a quantidade de permutações caóticas pelo total de ordens:")
      + bloco(r`\begin{array}{c|cccc} n & 4 & 5 & 6 & 7 \\ \hline D_n / n! & 0{,}375 & 0{,}367 & 0{,}368 & 0{,}368 \end{array}`)
      + p("A partir de 6 pessoas, a chance de ninguém tirar o próprio nome fica próxima de 36,8%, qualquer que seja o tamanho do grupo. Esse valor se aproxima de " + m("\\dfrac{1}{e}") + ", em que " + m("e \\approx 2{,}718") + " é um número importante da matemática."),
  exercicios: [
    { enun: "O número de maneiras de colocar 3 cartas em 3 envelopes, uma em cada, sem que alguma fique no envelope certo, é", alts: ["1", "2", "3", "4", "6"], certa: "B",
      retorno: ["Há mais de uma ordem possível. Liste todas.", null, "Confira se alguma carta ficou no lugar certo.", "Liste as 6 ordens e marque os acertos.", "Esse é o total de ordens."],
      dicas: ["Quantas são as ordens possíveis?", "Liste as 6.", "Risque as que têm algum número no próprio lugar."], intro: "Procuramos a permutação caótica de 3 elementos.", passos: [["Contar", al([["D_3", "2"]])]], fim: "há 2 maneiras." },
    { enun: "Quatro estudantes trocam os cadernos entre si. O número de maneiras de nenhum ficar com o próprio caderno é", alts: ["6", "8", "9", "12", "23"], certa: "C",
      retorno: ["Há mais possibilidades. Separe pelo primeiro caderno.", "Confira os sinais da inclusão e exclusão.", null, "Alguns desses casos têm alguém com o próprio caderno.", "Esse é o número de ordens em que nem todos estão certos."],
      dicas: ["É uma permutação caótica.", "O total de ordens é 24.", "Alterne os sinais: retire, devolva, retire e devolva."], intro: "Aplicamos a inclusão e exclusão.", passos: [["Contar", alL([["D_4", "24 - 24 + 12 - 4 + 1"], ["", "9"]])]], fim: "há 9 maneiras." },
    { enun: "Cinco chapéus são devolvidos ao acaso a seus cinco donos. O número de maneiras de pelo menos um dono receber o próprio chapéu é", alts: ["44", "45", "60", "76", "119"], certa: "D",
      retorno: ["Esses são os casos em que ninguém recebe o próprio chapéu.", "Esses são os casos com exatamente um acerto.", "Confira o total e o que foi retirado.", null, "Retire todos os casos sem acerto, e não apenas um."],
      dicas: ["Conte o contrário.", "Quantas são as permutações caóticas de 5?", "Retire do total."], intro: "Retiramos do total os casos sem acerto.", passos: [["Contar", al([["N", "120 - 44"], ["", "76"]])]], fim: "há 76 maneiras." },
    { enun: "Quatro cartas são colocadas em quatro envelopes. O número de maneiras de <b>exatamente uma</b> ficar no envelope certo é", alts: ["8", "9", "12", "15", "16"], certa: "A",
      retorno: [null, "Esse é o número de casos sem nenhum acerto.", "Confira quantas ordens caóticas há com 3 cartas.", "Esse é o número de casos com pelo menos um acerto.", "Confira se algum caso foi contado com mais de um acerto."],
      dicas: ["Escolha a carta certa.", "As outras três precisam errar.", "Multiplique as duas quantidades."], intro: "Escolhemos a carta certa e fazemos as outras errarem.", passos: [["Contar", al([["N", r`4 \cdot D_3`], ["", r`4 \cdot 2`], ["", "8"]])]], fim: "há 8 maneiras." },
    { enun: "Seis pessoas participam de um sorteio de nomes. O número de maneiras de <b>exatamente duas</b> tirarem o próprio nome é", alts: ["40", "90", "120", "130", "135"], certa: "E",
      retorno: ["Confira quantas pessoas tiram o próprio nome.", "Confira quantas ordens caóticas há com 4 pessoas.", "Confira a escolha das duas pessoas.", "Confira a multiplicação.", null],
      dicas: ["Escolha as duas pessoas.", "As outras quatro formam uma permutação caótica.", "Há 15 maneiras de escolher 2 entre 6."], intro: "Escolhemos as duas pessoas e desarranjamos as demais.", passos: [["Contar", al([["N", r`C_{6,2} \cdot D_4`], ["", r`15 \cdot 9`], ["", "135"]])]], fim: "há 135 maneiras." },
    { enun: "<b>Desafio.</b> Cinco pessoas vão ocupar cinco cadeiras numeradas. Ana, Bia e Caio não querem, respectivamente, as cadeiras 1, 2 e 3. O número de maneiras de se sentarem é", alts: ["44", "53", "64", "78", "96"], certa: "C",
      retorno: ["Aqui apenas três pessoas têm restrição.", "Confira os sinais da inclusão e exclusão.", null, "Essa é a contagem com apenas duas restrições.", "Falta considerar as sobreposições."],
      dicas: ["Defina um conjunto para cada restrição.", "Há três interseções de dois conjuntos.", "Devolva a interseção dos três."], intro: "Usamos a inclusão e exclusão com três conjuntos.", passos: [["Contar os conjuntos", al([["n(A)", "4! = 24"], [r`n(A \cap B)`, "3! = 6"], [r`n(A \cap B \cap C)`, "2! = 2"]])], ["Retirar do total", alL([["N", r`120 - 3 \cdot 24 + 3 \cdot 6 - 2`], ["", "64"]])]], fim: "há 64 maneiras." },
  ],
};
