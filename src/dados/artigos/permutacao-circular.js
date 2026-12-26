const { m, p, fig, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join("\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const conta = (e, d) => al([[e, d]]);
// vagas desenhadas, com a quantidade de opções em cada uma e o que ela representa embaixo
const vagas = (lista) => `<div class="vagas${lista.length > 3 ? " muitas" : ""}">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
// fila: texto é um objeto; lista é um bloco de objetos que ficam juntos
const fila = (itens) => `<div class="fila">${itens.map((x) => Array.isArray(x) ? `<i class="bloco">${x.join(" ")}</i>` : `<i>${x}</i>`).join("")}</div>`;
const frac = (a, b) => r`\dfrac{${a}}{${b}}`;
const posicoes = (ns) => vagas(ns.map((n, i) => [n, `${i + 1}ª`]));
const lugares = (ns, rot) => vagas(ns.map((n, i) => [n, rot[i]]));

const giros = fig("circ-giros", 300, "Três mesas redondas com A, B e C. Cada mesa é um giro da anterior, e a ordem em volta da mesa é a mesma.");
const duas = fig("circ-duas", 200, "Duas mesas redondas diferentes: na primeira, a ordem no sentido horário é A, B, C; na segunda, A, C, B.");
const fixa = fig("circ-fixa", 110, "Mesa redonda com A fixada no alto e, nos outros três lugares, as quantidades de opções 3, 2 e 1.");
const alterna = fig("circ-alterna", 135, "Mesa redonda com seis lugares ocupados alternadamente por meninos, H, e meninas, M.");
const circ = (n, fat, v) => al([["P_{c}", fat], ["", v]]);

module.exports = {
  slug: "permutacao-circular", titulo: "Permutação circular",
  chamada: "Como contar arrumações em volta de uma mesa.",
  abertura: "Em uma mesa redonda, não há primeiro nem último lugar. Se todos mudarem uma cadeira para o mesmo lado, cada pessoa continuará com os mesmos vizinhos.",
  definicao: p(`Considere ${m("n")} objetos distintos dispostos em volta de um círculo, com ${m(r`n \geq 2`)}. Cada ordem diferente é uma <b>permutação circular</b>.`)
    + p("Duas disposições são consideradas iguais quando uma é obtida da outra por um giro."),
  antes: { enun: `Calcule ${m(frac("4!", "4"))}.`, conta: al([[frac("4!", "4"), frac(r`4 \cdot 3!`, "4")], ["", "3!"], ["", "6"]]), fim: "Portanto, o quociente vale 6." },
  rotulo: "Definição", rotuloDemo: "Contagem",
  demonstracao: p("Vamos acomodar Ana (A), Bia (B) e Caio (C) em uma mesa redonda. Em uma fila, haveria 3! = 6 ordens. Na mesa, as três disposições a seguir são iguais, pois uma é o giro da outra:")
    + giros
    + p("Cada disposição foi contada 3 vezes, uma para cada giro. Por isso, dividimos:")
    + al([[frac("3!", "3"), frac("6", "3")], ["", "2"]])
    + p("As duas disposições diferentes são:") + duas
    + p(`Há outra maneira de contar, que evita os giros: <b>fixamos</b> uma pessoa e ordenamos as demais em relação a ela. Com 4 pessoas, fixada A, restam 3 opções para o lugar seguinte, depois 2 e depois 1.`)
    + fixa + al([[r`3 \cdot 2 \cdot 1`, "3!"], ["", "6"]])
    + p(`No caso geral, fixamos um dos ${m("n")} objetos e ordenamos os outros ${m("n-1")}. Portanto:`)
    + caixa(r`P_{c} = (n-1)!`),
  atencao: `A igualdade ${m("P_{c} = (n-1)!")} vale quando apenas a posição de um objeto em relação aos outros importa. Se as cadeiras forem numeradas ou tiverem alguma diferença entre si, um giro muda quem ocupa cada cadeira, e a contagem é ${m("n!")}.`,
  exemplos: [
    { enun: "De quantas maneiras 5 pessoas podem sentar-se em volta de uma mesa redonda?", intro: "Fixamos uma pessoa e ordenamos as outras 4.",
      passos: [["Fixar uma pessoa", p("Restam 4 lugares para 4 pessoas.") + lugares([4, 3, 2, 1], ["1º", "2º", "3º", "4º"])], ["Multiplicar as opções", al([["P_{c}", "4!"], ["", "24"]])]], fim: "há 24 maneiras.",
      agora: { enun: "De quantas maneiras 6 crianças podem formar uma roda?", intro: "Fixamos uma criança e ordenamos as outras 5:", conta: circ(6, "5!", "120"), fim: "há 120 maneiras." } },
    { enun: "De quantas maneiras 6 pessoas podem sentar-se em uma mesa redonda de modo que duas delas, Ana e Bia, fiquem juntas?", intro: "Consideramos Ana e Bia como um único bloco.",
      passos: [["Contar as ordens na mesa", p("O bloco e as outras 4 pessoas formam 5 objetos em círculo.") + circ(5, "4!", "24")], ["Ordenar dentro do bloco", conta("2!", "2")], ["Multiplicar", conta(r`24 \cdot 2`, "48")]], fim: "há 48 maneiras.",
      agora: { enun: "Com 7 pessoas, duas delas juntas, quantas são as maneiras?", intro: "O bloco e as outras 5 pessoas formam 6 objetos:", conta: al([[r`5! \cdot 2!`, r`120 \cdot 2`], ["", "240"]]), fim: "há 240 maneiras." } },
    { enun: "De quantas maneiras as 6 pessoas do Exemplo 2 podem sentar-se de modo que Ana e Bia <b>não</b> fiquem juntas?", intro: "Retiramos do total as disposições com as duas juntas.",
      passos: [["Contar o total", circ(6, "5!", "120")], ["Subtrair", p("Pelo Exemplo 2, há 48 disposições com as duas juntas.") + conta("120 - 48", "72")]], fim: "há 72 maneiras.",
      agora: { enun: "E com 7 pessoas, sem que duas delas fiquem juntas?", intro: "O total é 6!, e há 240 disposições com as duas juntas:", conta: al([["6! - 240", "720 - 240"], ["", "480"]]), fim: "há 480 maneiras." } },
    { enun: "De quantas maneiras 3 meninos e 3 meninas podem sentar-se em uma mesa redonda, alternando meninos e meninas?", intro: "Acomodamos primeiro os meninos e, depois, as meninas nos espaços entre eles." + alterna,
      passos: [["Acomodar os meninos em círculo", circ(3, "2!", "2")], ["Acomodar as meninas", p("Depois que os meninos se sentam, os 3 espaços ficam diferentes entre si, pois cada um tem vizinhos diferentes.") + conta("3!", "6")], ["Multiplicar", conta(r`2 \cdot 6`, "12")]], fim: "há 12 maneiras.",
      agora: { enun: "E com 4 meninos e 4 meninas?", intro: "Os meninos são acomodados em círculo, e as meninas ocupam os 4 espaços:", conta: al([[r`3! \cdot 4!`, r`6 \cdot 24`], ["", "144"]]), fim: "há 144 maneiras." } },
  ],
  exercicios: [
    { enun: "De quantas maneiras 4 pessoas podem sentar-se em uma mesa redonda?", alts: ["4", "6", "12", "24", "256"], certa: "B",
      retorno: ["Fixe uma pessoa e conte as ordens das outras.", null, "Confira quantos giros representam a mesma disposição.", "Essa é a contagem em fila: os giros foram contados como diferentes.", "Uma pessoa não ocupa dois lugares."],
      dicas: ["Fixe uma pessoa.", "Restam 3 pessoas para ordenar.", `Calcule ${m("3!")}.`],
      intro: "Fixamos uma pessoa e ordenamos as outras 3.", passos: [["Contar as ordens", circ(4, "3!", "6")]], fim: "há 6 maneiras." },
    { enun: "De quantas maneiras 7 crianças podem formar uma roda?", alts: ["49", "120", "720", "5 040", "823 543"], certa: "C",
      retorno: ["As opções são multiplicadas, e diminuem a cada lugar.", "Fixe apenas uma criança.", null, "Os giros da roda não mudam a disposição.", "Uma criança não ocupa dois lugares."],
      dicas: ["É uma permutação circular.", "Fixe uma criança.", `Calcule ${m("6!")}.`],
      intro: "Fixamos uma criança e ordenamos as outras 6.", passos: [["Contar as ordens", circ(7, "6!", "720")]], fim: "há 720 maneiras." },
    { enun: "Cinco pessoas vão sentar-se em uma mesa redonda com 5 cadeiras <b>numeradas</b>. O número de maneiras é", alts: ["5", "24", "25", "120", "720"], certa: "D",
      retorno: ["Cada cadeira recebe uma pessoa diferente.", "Com cadeiras numeradas, um giro produz outra disposição.", "As opções diminuem a cada cadeira.", null, "Confira o número de pessoas."],
      dicas: ["Leia a parte Atenção.", "A numeração torna as cadeiras diferentes.", `Calcule ${m("5!")}.`],
      intro: "As cadeiras são diferentes, por isso os giros não são iguais.", passos: [["Contar as ordens", al([["P_{5}", "5!"], ["", "120"]])]], fim: "há 120 maneiras." },
    { enun: "De quantas maneiras 5 pessoas podem sentar-se em uma mesa redonda de modo que duas delas fiquem juntas?", alts: ["6", "12", "24", "48", "120"], certa: "B",
      retorno: ["As duas pessoas podem trocar de lugar dentro do bloco.", null, "Essa é a contagem sem a condição.", "Os objetos estão em círculo, e não em fila.", "Essa é a contagem em fila, sem a condição."],
      dicas: ["Forme um bloco.", "O bloco e as outras 3 pessoas formam 4 objetos em círculo.", `Calcule ${m(r`3! \cdot 2!`)}.`],
      intro: "As duas pessoas formam um bloco.", passos: [["Contar as ordens na mesa", circ(4, "3!", "6")], ["Ordenar dentro do bloco", conta("2!", "2")], ["Multiplicar", conta(r`6 \cdot 2`, "12")]], fim: "há 12 maneiras." },
    { enun: "Cinco meninos e cinco meninas vão sentar-se em uma mesa redonda, alternadamente. O número de maneiras é", alts: ["240", "576", "2 880", "14 400", "362 880"], certa: "C",
      retorno: ["As ordens dos dois grupos são multiplicadas.", "Confira o fatorial de cada grupo.", null, "Os meninos, acomodados primeiro, estão em círculo.", "Essa é a contagem sem a condição de alternar."],
      dicas: ["Acomode primeiro os meninos.", "Depois, as meninas ocupam os 5 espaços.", `Calcule ${m(r`4! \cdot 5!`)}.`],
      intro: "Acomodamos os meninos e, depois, as meninas.", passos: [["Acomodar os meninos", circ(5, "4!", "24")], ["Acomodar as meninas", conta("5!", "120")], ["Multiplicar", conta(r`24 \cdot 120`, r`2\,880`)]], fim: "há 2 880 maneiras." },
    { enun: "<b>Desafio.</b> Três casais vão sentar-se em uma mesa redonda de modo que cada casal fique junto. O número de maneiras é", alts: ["12", "16", "48", "96", "120"], certa: "B",
      retorno: ["Cada um dos três casais tem duas ordens.", null, "Os três blocos estão em círculo.", "Confira a contagem dos blocos em círculo.", "Essa é a contagem sem a condição."],
      dicas: ["Considere cada casal como um bloco.", "São 3 blocos em círculo.", "Dentro de cada bloco há 2 ordens."],
      intro: "Cada casal forma um bloco.", passos: [["Contar as ordens dos blocos", circ(3, "2!", "2")], ["Ordenar dentro dos blocos", conta(r`2! \cdot 2! \cdot 2!`, "8")], ["Multiplicar", conta(r`2 \cdot 8`, "16")]], fim: "há 16 maneiras." },
  ],
};
