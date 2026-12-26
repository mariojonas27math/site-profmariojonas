const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join("\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
// q: pombos em cada casa; extra: casa que recebe o pombo a mais (vazado); rot: nomes das casas
const pombos = (q, extra = -1, rot = [], mini = false) => `<div class="pombos${mini ? " mini" : ""}" role="img" aria-label="${q.map((n, i) => `casa ${rot[i] || i + 1}: ${n + (i === extra ? 1 : 0)}`).join("; ")}">${q.map((n, i) => `<span><b>${"<i></i>".repeat(n)}${i === extra ? '<i class="x"></i>' : ""}</b>${rot[i] || ""}</span>`).join("")}</div>`;
const lado = (linhas) => `<div class="lado">${linhas.map(([no, ex], i) => `<div class="no${i === linhas.length - 1 ? " fim" : ""}">${no}</div><div class="ex">${ex}</div>`).join("")}</div>`;
// o roteiro que se repete nos exemplos
const roteiro = (pombo, casa, pior, mais, fim) => lado([
  ["<b>Quem são os pombos?</b>", pombo],
  ["<b>Quem são as casas?</b>", casa],
  ["<b>Monte o pior caso</b>", pior],
  ["<b>Coloque mais um</b>", mais],
  ["<b>Conclua</b>", fim],
]);
const MESES = ["jan", "fev", "mar", "abr", "mai", "jun", "jul", "ago", "set", "out", "nov", "dez"];
const doze = (n) => Array(12).fill(n);

const traco = 'stroke="#1F2A44" stroke-width="2" fill="none"';
const ponto = (x, y) => `<circle cx="${x}" cy="${y}" r="5" fill="#1F2A44"/>`;
const quadrado = `<svg class="quadrado" width="220" height="220" viewBox="0 0 220 220" role="img" aria-label="quadrado de lado 2 centímetros dividido em quatro quadrados de lado 1, com cinco pontos; dois estão no mesmo quadrado menor">
<rect x="30" y="10" width="180" height="180" ${traco}/><path d="M120 10V190M30 100H210" ${traco} stroke-dasharray="6 5"/>
${ponto(55, 45)}${ponto(98, 80)}${ponto(165, 40)}${ponto(70, 150)}${ponto(180, 160)}
<path d="M55 45L98 80" ${traco}/><text x="120" y="212" text-anchor="middle" font-size="15" fill="#1F2A44">2 cm</text><text x="14" y="105" text-anchor="middle" font-size="15" fill="#1F2A44" transform="rotate(-90 14 105)">2 cm</text></svg>`;

module.exports = {
  slug: "casa-dos-pombos", titulo: "Casa dos pombos",
  chamada: "Como ter certeza de que uma repetição vai acontecer.",
  abertura: "<b>Desafio:</b> quantas pessoas é preciso reunir para ter certeza de que pelo menos três delas fazem aniversário no mesmo mês?",
  definicao: p("O <b>princípio da casa dos pombos</b> diz que, se colocarmos mais pombos do que casas, então pelo menos uma casa ficará com dois ou mais pombos.")
    + p("Na matemática, ele também é chamado de <b>princípio das gavetas</b>.")
    + pombos([1, 1, 1], 0)
    + p("São 4 pombos em 3 casas. A bolinha vazada é o pombo que não tem casa livre para ocupar."),
  antes: { enun: "Qual é o quociente e qual é o resto da divisão de 25 por 12?", conta: al([["25", r`12 \cdot 2 + 1`]]), fim: "Portanto, o quociente é 2 e o resto é 1." },
  rotulo: "Definição", rotuloDemo: "Construção",
  demonstracao: p("<b>Primeiro, com poucos pombos.</b> Temos 3 casas e queremos que nenhuma fique com dois pombos. Com 3 pombos, isso ainda é possível:")
    + pombos([1, 1, 1])
    + p("O quarto pombo precisa entrar em uma das casas, e todas já estão ocupadas:")
    + pombos([1, 1, 1], 1)
    + p(`<b>Por que sempre vale.</b> Considere ${m("n")} casas. Suponha que cada casa tenha no máximo um pombo. Então há no máximo ${m("n")} pombos. Logo, com ${m("n + 1")} pombos, a suposição é falsa: alguma casa tem pelo menos dois.`)
    + p("<b>Três na mesma casa.</b> Agora queremos forçar uma casa a ter 3 pombos. No pior caso, todas recebem 2 antes de alguma receber o terceiro:")
    + pombos([2, 2, 2])
    + al([[r`2 \cdot 3`, "6"]])
    + p("Com mais um pombo, alguma casa fica com 3:")
    + pombos([2, 2, 2], 0)
    + al([[r`2 \cdot 3 + 1`, "7"]])
    + p(`<b>Regra geral.</b> Temos ${m("n")} casas. Para ter certeza de que alguma casa terá ${m("k + 1")} pombos, a quantidade mínima de pombos é:`)
    + caixa(r`k \cdot n + 1`)
    + p("Também podemos fazer a pergunta ao contrário: com uma quantidade de pombos já definida, quantos ficam, com certeza, na casa mais cheia? Dividimos os pombos pelas casas. Se a divisão deixar resto, somamos 1 ao quociente."),
  atencao: "O princípio garante que a repetição acontece, mas não diz em qual casa. Além disso, “pode acontecer” é diferente de “com certeza acontece”: as duas primeiras meias retiradas de uma gaveta podem formar um par, mas isso não é garantido. Para ter certeza, pense sempre no <b>pior caso</b>.",
  exemplos: [
    { enun: "(O desafio) Quantas pessoas é preciso reunir para ter certeza de que pelo menos três delas fazem aniversário no mesmo mês?",
      intro: "Usamos o roteiro ao lado do raciocínio. Ele se repete nos próximos exemplos.",
      passos: [["Seguir o roteiro", roteiro(
        p("As <b>pessoas</b>."),
        p("Os <b>12 meses</b>."),
        p("Queremos 3 no mesmo mês. No pior caso, cada mês tem apenas 2 pessoas:") + pombos(doze(2), -1, MESES, true) + p("<b>2 · 12 = 24</b>"),
        p("A 25ª pessoa nasceu em algum mês, que passa a ter 3."),
        p("<b>25 pessoas</b>."))]],
      fim: "é preciso reunir 25 pessoas.",
      agora: { enun: "Quantas pessoas garantem pelo menos quatro no mesmo mês?", intro: "No pior caso, cada mês tem 3 pessoas. Depois, somamos mais uma.", conta: al([[r`3 \cdot 12 + 1`, "37"]]), fim: "são necessárias 37 pessoas." } },
    { enun: "Em uma gaveta há muitas meias pretas, brancas e azuis, misturadas. Sem olhar, quantas meias, no mínimo, devemos retirar para ter certeza de formar um par da mesma cor?",
      intro: "Um par são duas meias da mesma cor.",
      passos: [["Seguir o roteiro", roteiro(
        p("As <b>meias retiradas</b>."),
        p("As <b>3 cores</b>."),
        p("Saem três meias de cores diferentes:") + pombos([1, 1, 1], -1, ["preta", "branca", "azul"]),
        p("A 4ª meia repete uma cor:") + pombos([1, 1, 1], 1, ["preta", "branca", "azul"]),
        p("<b>4 meias</b>."))]],
      fim: "devemos retirar, no mínimo, 4 meias.",
      agora: { enun: "E se as meias fossem de cinco cores diferentes?", intro: "No pior caso, saem cinco cores diferentes. A próxima repete uma delas.", conta: al([["5 + 1", "6"]]), fim: "são necessárias 6 meias." } },
    { enun: "Uma gaveta tem 10 meias pretas e 8 brancas. Quantas meias devemos retirar, sem olhar, para ter certeza de obter duas <b>pretas</b>?",
      intro: "Agora a cor foi escolhida. Não basta repetir qualquer cor, e a regra pronta não se aplica. O que continua valendo é o pior caso.",
      passos: [
        ["Montar o pior caso", p("Primeiro saem todas as 8 meias brancas. Nenhuma delas ajuda.")],
        ["Retirar as que faltam", p("Depois disso, só restam meias pretas. Retiramos 2.") + al([["8 + 2", "10"]])],
      ],
      fim: "devemos retirar 10 meias.",
      agora: { enun: "Na mesma gaveta, quantas meias garantem duas brancas?", intro: "No pior caso, saem primeiro as 10 pretas.", conta: al([["10 + 2", "12"]]), fim: "são necessárias 12 meias." } },
    { enun: "Um baralho tem 52 cartas, divididas igualmente em 4 naipes. Quantas cartas devemos retirar para ter certeza de que há 3 do mesmo naipe?",
      intro: "Os pombos são as cartas, e as casas são os naipes.",
      passos: [["Seguir o roteiro", roteiro(
        p("As <b>cartas retiradas</b>."),
        p("Os <b>4 naipes</b>."),
        p("Saem 2 cartas de cada naipe:") + pombos([2, 2, 2, 2], -1, ["♣", "♦", "♥", "♠"]) + p("<b>2 · 4 = 8</b>"),
        p("A 9ª carta completa 3 em um naipe."),
        p("<b>9 cartas</b>."))]],
      fim: "devemos retirar 9 cartas.",
      agora: { enun: "Quantas cartas garantem 5 do mesmo naipe?", intro: "No pior caso, saem 4 cartas de cada naipe, e mais uma.", conta: al([[r`4 \cdot 4 + 1`, "17"]]), fim: "são necessárias 17 cartas." } },
    { enun: "Escolhemos números diferentes entre 1 e 10. Quantos devemos escolher para ter certeza de que dois deles somam 11?",
      intro: "Aqui as casas não aparecem no enunciado: precisamos construí-las.",
      passos: [
        ["Construir as casas", p("Juntamos os números que somam 11. Cada par é uma casa:") + bloco(r`\{1, 10\} \quad \{2, 9\} \quad \{3, 8\}`) + bloco(r`\{4, 7\} \quad \{5, 6\}`)],
        ["Montar o pior caso", p("Escolhemos um número de cada casa. São 5 números, e nenhum par soma 11.") + pombos([1, 1, 1, 1, 1], -1, ["1·10", "2·9", "3·8", "4·7", "5·6"])],
        ["Colocar mais um", p("O 6º número completa uma casa.") + al([["5 + 1", "6"]])],
      ],
      fim: "devemos escolher 6 números.",
      agora: { enun: "Entre 1 e 20, quantos números garantem dois com soma 21?", intro: "Há 10 pares com soma 21. Escolhemos um de cada e mais um.", conta: al([["10 + 1", "11"]]), fim: "devemos escolher 11 números." } },
    { enun: "Marcamos 5 pontos em um quadrado de lado 2 cm. Mostre que há dois deles cuja distância é, no máximo, " + m("\\sqrt{2}") + " cm.",
      intro: "Precisamos de casas em que dois pontos fiquem sempre próximos.",
      passos: [
        ["Construir as casas", p("Dividimos o quadrado em 4 quadrados de lado 1 cm:") + quadrado],
        ["Aplicar o princípio", p("São 5 pontos em 4 quadrados. Logo, pelo menos um quadrado menor tem dois pontos. Um ponto sobre uma divisão pode ser contado em qualquer um dos quadrados vizinhos.")],
        ["Medir a maior distância", p("Dentro de um quadrado de lado 1, os pontos mais afastados são os extremos da diagonal. Pelo teorema de Pitágoras:") + al([["d^2", "1^2 + 1^2"], ["", "2"], ["d", r`\sqrt{2}`]])],
      ],
      fim: "há dois pontos com distância menor ou igual a " + m("\\sqrt{2}") + " cm.",
      agora: { enun: "Um triângulo equilátero de lado 2 cm tem 5 pontos marcados. Qual é a distância máxima que podemos garantir entre dois deles?", intro: "Ligando os pontos médios dos lados, obtemos 4 triângulos equiláteros de lado 1 cm. Um deles tem dois pontos, e a maior distância dentro dele é o próprio lado.", conta: al([["d", r`1\text{ cm}`]]), fim: "há dois pontos com distância de, no máximo, 1 cm." } },
    { enun: "Mostre que, entre 6 números inteiros quaisquer, há dois cuja diferença é múltipla de 5.",
      intro: "As casas são os possíveis restos da divisão por 5.",
      passos: [["Seguir o roteiro", roteiro(
        p("Os <b>6 números</b>."),
        p("Os <b>5 restos</b>: 0, 1, 2, 3 e 4."),
        p("Cinco números com restos diferentes. Por exemplo, 10, 11, 12, 13 e 14:") + pombos([1, 1, 1, 1, 1], -1, ["0", "1", "2", "3", "4"]),
        p("O 6º número repete um resto. Por exemplo, 27 tem resto 2, como o 12."),
        p("<b>27 − 12 = 15</b>, que é múltiplo de 5."))]],
      fim: "entre 6 inteiros, há dois com o mesmo resto, e a diferença deles é múltipla de 5.",
      agora: { enun: "Quantos inteiros garantem dois cuja diferença é múltipla de 7?", intro: "Há 7 restos possíveis: de 0 a 6.", conta: al([["7 + 1", "8"]]), fim: "são necessários 8 números." } },
  ],
  curiosidade: p("Uma pessoa costuma ter menos de 200 000 fios de cabelo. Os pombos são os habitantes de uma cidade, e as casas são as quantidades possíveis de fios. Portanto, em uma cidade com mais de 200 000 habitantes, há pelo menos duas pessoas com exatamente a mesma quantidade de fios, mesmo que ninguém saiba quem são."),
  exercicios: [
    { enun: "O número mínimo de pessoas para termos certeza de que duas nasceram no mesmo dia da semana é", alts: ["2", "7", "8", "14", "15"], certa: "C",
      retorno: ["Duas pessoas podem ter nascido no mesmo dia, mas isso não é garantido.", "Com essa quantidade, cada pessoa ainda pode ter um dia diferente.", null, "É possível garantir com menos pessoas.", "Confira quantas pessoas no mesmo dia o enunciado pede."],
      dicas: ["Quais são as casas?", "São 7 dias da semana.", "Monte o pior caso e acrescente uma pessoa."], intro: "As casas são os 7 dias da semana.", passos: [["Contar", al([["7 + 1", "8"]])]], fim: "são necessárias 8 pessoas." },
    { enun: "Uma urna tem muitas bolas de 4 cores diferentes. O número mínimo de bolas que devemos retirar para ter certeza de obter duas da mesma cor é", alts: ["4", "5", "6", "8", "9"], certa: "B",
      retorno: ["Essas bolas ainda podem ter cores todas diferentes.", null, "É possível garantir com menos bolas.", "Pense em quantas bolas há no pior caso.", "Essa quantidade garante três da mesma cor."],
      dicas: ["As casas são as cores.", "No pior caso, saem cores diferentes.", "Quantas cores diferentes podem sair antes de uma repetir?"], intro: "No pior caso, saem 4 cores diferentes.", passos: [["Contar", al([["4 + 1", "5"]])]], fim: "devemos retirar 5 bolas." },
    { enun: "Em um grupo de 100 estudantes, podemos garantir que há um mês em que fazem aniversário, pelo menos,", alts: ["5 estudantes", "6 estudantes", "8 estudantes", "9 estudantes", "12 estudantes"], certa: "D",
      retorno: ["Podemos garantir mais. Distribua os estudantes igualmente.", "Podemos garantir mais. Divida 100 por 12.", "Confira o que acontece com o resto da divisão.", null, "Essa quantidade pode acontecer, mas não é garantida."],
      dicas: ["Distribua os estudantes pelos meses o mais igualmente possível.", "Divida 100 por 12.", "O que acontece com os estudantes que sobram?"], intro: "Distribuímos os estudantes pelos 12 meses.", passos: [["Dividir", al([["100", r`12 \cdot 8 + 4`]])], ["Colocar os que sobraram", p("Os 4 estudantes restantes vão para algum mês.") + al([["8 + 1", "9"]])]], fim: "há um mês com pelo menos 9 estudantes." },
    { enun: "Uma caixa tem 6 bolas azuis, 5 vermelhas e 4 verdes. O número mínimo de bolas que devemos retirar para ter certeza de obter uma de cada cor é", alts: ["3", "4", "7", "10", "12"], certa: "E",
      retorno: ["As três primeiras podem ser da mesma cor.", "Essa quantidade garante apenas duas da mesma cor.", "Considere que as cores com mais bolas podem sair primeiro.", "Confira quais cores saem primeiro no pior caso.", null],
      dicas: ["Pense no pior caso.", "Primeiro saem todas as bolas das duas cores mais numerosas.", "São 6 azuis e 5 vermelhas."], intro: "No pior caso, saem primeiro as duas cores mais numerosas.", passos: [["Contar", al([["6 + 5 + 1", "12"]])]], fim: "devemos retirar 12 bolas." },
    { enun: "O número mínimo de pessoas para termos certeza de que quatro são do mesmo signo, entre os 12 signos do zodíaco, é", alts: ["37", "38", "48", "49", "60"], certa: "A",
      retorno: [null, "É possível garantir com uma pessoa a menos.", "Quantas pessoas cada signo tem no pior caso?", "Essa quantidade garante cinco do mesmo signo.", "Reveja o pior caso: falta apenas uma pessoa para completar quatro."],
      dicas: ["As casas são os signos.", "No pior caso, cada signo tem 3 pessoas.", "Depois, acrescente mais uma."], intro: "No pior caso, cada signo tem 3 pessoas.", passos: [["Contar", al([[r`3 \cdot 12 + 1`, "37"]])]], fim: "são necessárias 37 pessoas." },
    { enun: "<b>Desafio.</b> O número mínimo de pontos que devemos marcar em um quadrado de lado 3 m para ter certeza de que dois deles distam, no máximo, " + m("\\sqrt{2}") + " m é", alts: ["5", "9", "10", "13", "16"], certa: "C",
      retorno: ["Com essa quantidade, os pontos ainda podem ficar bem afastados.", "Com essa quantidade, ainda é possível afastar todos os pontos. Tente em três linhas.", null, "É possível garantir com menos pontos.", "Divida o quadrado em quadrados com diagonal igual à distância pedida."],
      dicas: ["Construa casas em forma de quadrados.", "Um quadrado de lado 1 m tem diagonal √2 m.", "Quantos quadrados de lado 1 cabem no quadrado maior?"], intro: "Dividimos o quadrado em quadrados menores, cuja diagonal é a distância pedida.", passos: [["Construir as casas", p("Cabem 9 quadrados de lado 1 m, todos com diagonal " + m("\\sqrt{2}") + " m.")], ["Aplicar o princípio", al([["9 + 1", "10"]])], ["Conferir que 9 não bastam", p("Podemos marcar 9 pontos em três linhas e três colunas, com 1,5 m entre vizinhos. Como " + m("1{,}5 > \\sqrt{2}") + ", nenhum par fica tão próximo.")]], fim: "devemos marcar 10 pontos." },
  ],
};
