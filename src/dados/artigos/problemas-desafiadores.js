const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
const alL = (linhas) => al(linhas).replace('class="conta"', 'class="conta linha"');
const lado = (linhas) => `<div class="lado">${linhas.map(([no, ex], i) => `<div class="no${i === linhas.length - 1 ? " fim" : ""}"><span>${no}</span></div><div class="ex">${ex}</div>`).join("")}</div>`;
const pistas = (l) => lado(l).replace('class="lado"', 'class="lado pistas"');
const cas = (o, cinza = []) => `<div class="cas" role="img" aria-label="${o.map((x) => x || "vazio").join(" ")}">${o.map((x, i) => `<i class="${!x ? "v" : cinza.includes(i) ? "n" : ""}">${x || ""}</i>`).join("")}</div>`;
// malha de ruas de A (baixo, esquerda) até B (cima, direita), com o cruzamento P
const malha = (px, py, alt) => {
  const X = (i) => 30 + 50 * i, Y = (j) => 170 - 50 * j;
  let s = `<svg class="quadrado" width="260" height="200" viewBox="0 0 260 200" role="img" aria-label="${alt}">`;
  for (let i = 0; i <= 4; i++) s += `<path d="M${X(i)} ${Y(0)}V${Y(3)}" stroke="#1F2A44" stroke-width="2"/>`;
  for (let j = 0; j <= 3; j++) s += `<path d="M${X(0)} ${Y(j)}H${X(4)}" stroke="#1F2A44" stroke-width="2"/>`;
  const no = (i, j, t, dx, dy, vazio) => `<circle cx="${X(i)}" cy="${Y(j)}" r="7" fill="${vazio ? "#fff" : "#1F2A44"}" stroke="#1F2A44" stroke-width="3"/><text x="${X(i) + dx}" y="${Y(j) + dy}" font-size="17" font-weight="700" fill="#1F2A44">${t}</text>`;
  return s + no(0, 0, "A", -24, 20) + no(4, 3, "B", 12, -8) + no(px, py, "P", 9, -9, true) + "</svg>";
};

module.exports = {
  slug: "problemas-desafiadores", titulo: "Problemas desafiadores",
  chamada: "Como escolher a ferramenta certa quando o problema não diz qual é.",
  abertura: "<b>Desafio:</b> em um bairro de ruas retas, uma pessoa vai de A até B andando somente para a direita ou para cima. O cruzamento P está interditado. Quantos caminhos ela pode fazer?" + malha(2, 1, "malha de 4 quarteirões de largura por 3 de altura; A no canto inferior esquerdo, B no canto superior direito e P no cruzamento a 2 quarteirões à direita e 1 acima de A"),
  definicao: p("Em um problema desafiador, o enunciado não diz qual conta fazer. Antes de calcular, precisamos <b>entender a estrutura</b> do que será contado.")
    + p("Para isso, usamos cinco perguntas, sempre na mesma ordem.")
    + lado([
      ["<b>Entender</b>", p("O que forma <b>um</b> resultado?")],
      ["<b>Testar</b>", p("Consigo escrever alguns resultados com números pequenos?")],
      ["<b>Escolher</b>", p("Qual ferramenta se encaixa?")],
      ["<b>Resolver</b>", p("Quais são as etapas ou os casos?")],
      ["<b>Conferir</b>", p("Algum resultado foi contado duas vezes ou esquecido?")],
    ]),
  antes: { enun: "De quantas maneiras podemos escolher 2 entre 5 objetos?", conta: al([["C_{5,2}", r`\dfrac{5!}{2! \cdot 3!}`], ["", r`\dfrac{5 \cdot 4}{2}`], ["", "10"]]), fim: "Portanto, há 10 maneiras." },
  rotulo: "Como resolver", rotuloDemo: "Qual ferramenta usar",
  demonstracao: p("Algumas expressões do enunciado dão pistas. Elas não substituem a leitura, mas indicam por onde começar.")
    + pistas([
      ["“Em que <b>posição</b> está?”", p('Contar os que vêm antes: <a href="/posts/posicao-de-um-anagrama/">posição de um anagrama</a>.')],
      ["“Qual é a <b>soma</b> de todos?”", p('Somar por posição: <a href="/posts/soma-dos-numeros-formados/">soma dos números formados</a>.')],
      ["“Objetos <b>iguais</b> repartidos”", p('Bolinhas e barras: <a href="/posts/solucoes-inteiras-de-equacoes/">soluções inteiras</a>.')],
      ["“Pelo menos”, “nenhum”, “ou”", p('Conjuntos: <a href="/posts/inclusao-e-exclusao/">inclusão e exclusão</a>.')],
      ["“<b>Ninguém</b> no próprio lugar”", p('<a href="/posts/permutacao-caotica/">Permutação caótica</a>.')],
      ["“Com certeza”, “no mínimo”", p('<a href="/posts/casa-dos-pombos/">Casa dos pombos</a>.')],
    ]),
  atencao: "O erro mais comum em problemas longos é <b>contar o mesmo resultado duas vezes</b>. Se escolhemos “um para cada grupo” e depois “os que sobraram”, o mesmo resultado pode aparecer de dois modos diferentes. Teste a contagem em um caso pequeno e liste os resultados.",
  exemplos: [
    { enun: "(O desafio) Na malha do início, quantos caminhos vão de A até B, andando somente para a direita ou para cima, sem passar por P?",
      intro: "Um caminho é uma sequência de passos. Indicamos por D um passo para a direita e por C um passo para cima.",
      passos: [
        ["Entender um caminho", p("De A até B são 4 passos para a direita e 3 para cima. Cada caminho é um anagrama de DDDDCCC. Um exemplo:") + cas(["D", "C", "D", "D", "C", "C", "D"])],
        ["Contar todos os caminhos", al([["T", r`\dfrac{7!}{4! \cdot 3!}`], ["", r`\dfrac{7 \cdot 6 \cdot 5}{3 \cdot 2}`], ["", "35"]])],
        ["Contar os que passam por P", p("De A até P são 2 passos para a direita e 1 para cima. De P até B são 2 para a direita e 2 para cima.")
          + al([[r`A \to P`, r`\dfrac{3!}{2! \cdot 1!} = 3`], [r`P \to B`, r`\dfrac{4!}{2! \cdot 2!} = 6`]])
          + p("Cada caminho até P combina com cada caminho depois de P:") + al([["N", r`3 \cdot 6 = 18`]])],
        ["Retirar do total", al([["35 - 18", "17"]])],
      ],
      fim: "há 17 caminhos que não passam por P.",
      agora: { enun: "E se o cruzamento interditado estivesse 1 quarteirão à direita e 2 acima de A?", intro: "De A até o cruzamento há 3 caminhos, e do cruzamento até B há 4.", conta: al([["35 - 3 \\cdot 4", "23"]]), fim: "há 23 caminhos." } },
    { enun: "Quantos anagramas da palavra BANANA não têm duas letras A juntas?",
      intro: "Em vez de afastar as letras A depois, primeiro colocamos as outras e deixamos vagas entre elas.",
      passos: [
        ["Ordenar B, N e N", al([["n", r`\dfrac{3!}{2!} = 3`]])],
        ["Desenhar as vagas", p("Para a ordem B N N, há 4 vagas, tracejadas:") + cas(["", "B", "", "N", "", "N", ""])],
        ["Escolher 3 vagas para as letras A", p("Cada vaga recebe no máximo um A.") + al([["C_{4,3}", "4"]]) + p("As quatro escolhas, para a ordem B N N, são:")
          + cas(["A", "B", "A", "N", "A", "N"], [0, 2, 4]) + cas(["A", "B", "A", "N", "N", "A"], [0, 2, 5]) + cas(["A", "B", "N", "A", "N", "A"], [0, 3, 5]) + cas(["B", "A", "N", "A", "N", "A"], [1, 3, 5])],
        ["Multiplicar", al([["N", r`3 \cdot 4 = 12`]])],
      ],
      fim: "há 12 anagramas sem duas letras A juntas.",
      agora: { enun: "Quantos anagramas de MARIA não têm as duas letras A juntas?", intro: "Ordenamos M, R e I e escolhemos 2 das 4 vagas.", conta: al([["N", r`3! \cdot C_{4,2}`], ["", r`6 \cdot 6`], ["", "36"]]), fim: "há 36 anagramas." } },
    { enun: "De quantas maneiras podemos repartir 10 balas iguais entre 3 crianças, de modo que cada uma receba pelo menos 1 e no máximo 5?",
      intro: "Há um mínimo e um máximo. Atendemos primeiro o mínimo e depois retiramos o que passa do máximo.",
      passos: [
        ["Garantir o mínimo", p("Entregamos 1 bala para cada criança. Sobram 7, e cada uma pode receber de 0 a 4 a mais:") + al([["a + b + c", "7"]])],
        ["Contar sem o máximo", p("São 7 bolinhas e 2 barras:") + al([["T", "C_{9,2} = 36"]])],
        ["Contar as que passam do máximo", p("Se a primeira criança recebe 5 ou mais, separamos essas 5 balas e repartimos as 2 restantes:") + al([["n(A)", "C_{4,2} = 6"]])
          + p("O mesmo vale para as outras duas. Duas crianças não podem passar ao mesmo tempo, pois precisaríamos de 10 balas, e há 7.")],
        ["Retirar do total", al([["N", r`36 - 3 \cdot 6 = 18`]])],
      ],
      fim: "há 18 maneiras.",
      agora: { enun: "E com 9 balas, nas mesmas condições?", intro: "Sobram 6 balas depois do mínimo.", conta: al([["N", r`C_{8,2} - 3 \cdot C_{3,2}`], ["", r`28 - 9`], ["", "19"]]), fim: "há 19 maneiras." } },
    { enun: "De quantas maneiras podemos distribuir 4 prêmios <b>diferentes</b> entre 3 estudantes, de modo que ninguém fique sem prêmio?",
      intro: "Os prêmios são diferentes, portanto bolinhas e barras não servem. Cada prêmio escolhe um estudante, e usamos a inclusão e exclusão para retirar quem ficou sem nada.",
      passos: [
        ["Contar todas as distribuições", al([["T", "3^4 = 81"]])],
        ["Alguém sem prêmio", p("Escolhemos o estudante que fica sem prêmio, e os prêmios vão para os outros 2:") + al([["3 \\cdot 2^4", "48"]])],
        ["Dois sem prêmio", p("Todos os prêmios vão para um só estudante. Esses casos foram retirados duas vezes:") + al([["3 \\cdot 1^4", "3"]])],
        ["Calcular", al([["N", "81 - 48 + 3 = 36"]])],
      ],
      fim: "há 36 maneiras.",
      agora: { enun: "E se forem 5 prêmios diferentes para os 3 estudantes?", intro: "O raciocínio é o mesmo, com 5 escolhas.", conta: alL([["N", r`3^5 - 3 \cdot 2^5 + 3`], ["", "243 - 96 + 3"], ["", "150"]]), fim: "há 150 maneiras." } },
    { enun: "Em uma pizzaria há 5 sabores, e cada cliente escolhe 2 sabores diferentes. Quantos clientes garantem que pelo menos dois fizeram a mesma escolha?",
      intro: "O problema junta duas ideias: a combinação conta as casas, e a casa dos pombos conclui.",
      passos: [
        ["Contar as casas", p("A ordem dos sabores não importa:") + al([["C_{5,2}", "10"]])],
        ["Montar o pior caso", p("Os 10 primeiros clientes fazem escolhas diferentes.")],
        ["Colocar mais um", al([["10 + 1", "11"]])],
      ],
      fim: "com 11 clientes, há certamente uma escolha repetida.",
      agora: { enun: "E se forem 6 sabores, com 3 sabores diferentes por cliente?", intro: "Primeiro contamos as casas.", conta: al([["C_{6,3}", "20"], ["20 + 1", "21"]]), fim: "são necessários 21 clientes." } },
    { enun: "Qual é a soma de todos os números <b>pares</b> de 4 algarismos distintos formados com 1, 2, 3 e 4?",
      intro: "Somamos cada posição separadamente. Como o número é par, o algarismo das unidades é 2 ou 4.",
      passos: [
        ["Somar as unidades", p("Fixando o 2 ou o 4 no fim, sobram 3! = 6 ordens em cada caso:") + al([["U", r`6 \cdot 2 + 6 \cdot 4 = 36`]])],
        ["Somar as dezenas quando o fim é 2", p("Na casa das dezenas aparecem 1, 3 e 4, cada um 2 vezes:") + al([[r`2 \cdot (1 + 3 + 4)`, "16"]])],
        ["Somar as dezenas quando o fim é 4", p("Aparecem 1, 2 e 3, cada um 2 vezes:") + al([[r`2 \cdot (1 + 2 + 3)`, "12"]])],
        ["Juntar as posições", p("A soma nas dezenas é 16 + 12 = 28. O mesmo vale para as centenas e os milhares:") + alL([["S", r`28 \cdot 1\,110 + 36`], ["", r`31\,080 + 36`], ["", r`31\,116`]])],
      ],
      fim: "a soma é 31 116.",
      agora: { enun: "Qual é a soma dos números <b>ímpares</b>, nas mesmas condições?", intro: "O fim é 1 ou 3. As unidades somam 24, e cada outra posição soma 32.", conta: alL([["S", r`32 \cdot 1\,110 + 24`], ["", r`35\,544`]]), fim: "a soma é 35 544." } },
  ],
  curiosidade: p("A soma dos pares e a soma dos ímpares, juntas, devem dar a soma de todos os números formados. Isso permite conferir os dois resultados de uma só vez:")
    + alL([[r`31\,116 + 35\,544`, r`66\,660`], [r`3! \cdot 10 \cdot 1\,111`, r`66\,660`]]),
  exercicios: [
    { enun: "Em uma malha com 3 quarteirões de largura e 3 de altura, andando somente para a direita ou para cima, o número de caminhos de um canto ao canto oposto que passam pelo cruzamento 1 à direita e 1 acima da partida é", alts: ["8", "10", "12", "14", "20"], certa: "C",
      retorno: ["Separe o caminho em dois trechos e conte cada um.", "Os caminhos dos dois trechos se combinam: não devem ser somados.", null, "Confira os caminhos do segundo trecho.", "Esse é o total de caminhos, passando ou não pelo cruzamento."],
      dicas: ["Divida o caminho em dois trechos.", "O primeiro trecho tem 1 passo para cada lado.", "Multiplique as quantidades dos dois trechos."], intro: "Contamos os dois trechos e multiplicamos.", passos: [["Contar", al([["N", r`2 \cdot \dfrac{4!}{2! \cdot 2!}`], ["", r`2 \cdot 6`], ["", "12"]])]], fim: "há 12 caminhos." },
    { enun: "O número de anagramas da palavra AMORA que não têm as duas letras A juntas é", alts: ["24", "36", "48", "60", "96"], certa: "B",
      retorno: ["Esses são os anagramas com as letras A juntas.", null, "Lembre que as duas letras A são iguais.", "Esse é o total de anagramas.", "Lembre que as duas letras A são iguais e que queremos separá-las."],
      dicas: ["Ordene primeiro M, O e R.", "Há 4 vagas entre elas e nas pontas.", "Escolha 2 das 4 vagas."], intro: "Ordenamos M, O e R e escolhemos as vagas das letras A.", passos: [["Contar", al([["N", r`3! \cdot C_{4,2}`], ["", r`6 \cdot 6`], ["", "36"]])]], fim: "há 36 anagramas." },
    { enun: "O número de maneiras de colocar 8 bolas iguais em 3 caixas diferentes, podendo haver caixas vazias, é", alts: ["21", "24", "36", "45", "56"], certa: "D",
      retorno: ["Aqui as caixas podem ficar vazias.", "As bolas são iguais: não conte uma escolha para cada bola.", "Confira quantos símbolos há entre bolinhas e barras.", null, "Confira quantas barras separam 3 caixas."],
      dicas: ["Use bolinhas e barras.", "São 8 bolinhas e 2 barras.", "Escolha as posições das barras."], intro: "São 8 bolinhas e 2 barras.", passos: [["Contar", al([["N", "C_{10,2} = 45"]])]], fim: "há 45 maneiras." },
    { enun: "Quatro pessoas serão distribuídas em 2 salas diferentes, sem que alguma sala fique vazia. O número de maneiras é", alts: ["14", "15", "16", "18", "20"], certa: "A",
      retorno: [null, "Há duas salas que poderiam ficar vazias.", "Esse total inclui os casos com uma sala vazia.", "Cada pessoa escolhe uma sala.", "Conte as distribuições e retire as que deixam uma sala vazia."],
      dicas: ["Cada pessoa escolhe uma sala.", "O total é 2 elevado a 4.", "Retire os casos em que todos vão para a mesma sala."], intro: "Retiramos do total os casos com uma sala vazia.", passos: [["Contar", al([["N", "2^4 - 2"], ["", "14"]])]], fim: "há 14 maneiras." },
    { enun: "Dois dados são lançados várias vezes, e anota-se a soma. O número mínimo de lançamentos que garante uma soma repetida é", alts: ["2", "6", "7", "11", "12"], certa: "E",
      retorno: ["Duas somas podem ser iguais, mas isso não é garantido.", "As casas são as somas possíveis, e não as faces de um dado.", "A soma mais provável não é o que se pede.", "Com essa quantidade, todas as somas ainda podem ser diferentes.", null],
      dicas: ["Quais somas são possíveis?", "Vão de 2 até 12.", "Monte o pior caso e acrescente um lançamento."], intro: "As casas são as 11 somas, de 2 a 12.", passos: [["Contar", al([["11 + 1", "12"]])]], fim: "são necessários 12 lançamentos." },
    { enun: "<b>Desafio.</b> A quantidade de números inteiros de 1 a 1 000 cuja soma dos algarismos é 5 é", alts: ["15", "21", "28", "35", "56"], certa: "B",
      retorno: ["Inclua os números de um e de dois algarismos.", null, "Confira quantas barras separam 3 algarismos.", "Confira a quantidade de bolinhas e de barras.", "Os números têm no máximo 3 algarismos, além do 1 000."],
      dicas: ["Escreva todos com 3 algarismos, como 005 e 041.", "Resolva a + b + c = 5.", "O número 1 000 não tem soma 5."], intro: "Escrevemos os números de 0 a 999 com três algarismos a, b e c. O número 1 000 tem soma 1.", passos: [["Montar a equação", al([["a + b + c", "5"]])], ["Contar", p("Nenhum algarismo passa de 5, portanto não há casos a retirar.") + al([["N", "C_{7,2} = 21"]])]], fim: "há 21 números." },
  ],
};
