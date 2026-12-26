const { m, p, bloco } = require("./_util");
const r = String.raw;
const al = (linhas) => bloco(`\\begin{aligned}${linhas.map(([e, d]) => e === null ? `&\\phantom{=} ${d}` : `${e} &= ${d}`).join(linhas.some((l) => l.join("").includes("frac")) ? "\\\\[11pt]" : "\\\\[4pt]")}\\end{aligned}`);
const caixa = (t) => `<div class="formula">${bloco(t)}</div>`;
const vagas = (lista) => `<div class="vagas${lista.length > 3 ? " muitas" : ""}">${lista.map(([n, rot], i) => `${i ? '<span class="vz">·</span>' : ""}<span><b>${n}</b><small>${rot}</small></span>`).join("")}</div>`;
const num = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "\\,");
const txt = (v) => String(v).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
const F = (k) => Array.from({ length: k }, (_, i) => i + 1).reduce((a, b) => a * b, 1);
// desenho de uma solução: uma bolinha por unidade e uma barra entre duas incógnitas
const bb = (sol) => `<div class="bb" role="img" aria-label="${sol.join(" bolinhas, barra, ")} bolinhas">${sol.map((k) => "<i></i>".repeat(k)).join("<s></s>")}</div>`;
const lista = (sols) => `<div class="bb-lista">${sols.map((s) => `<b>(${s.join(", ")})</b>${bb(s)}`).join("")}</div>`;
const todas = (n, p_) => p_ === 1 ? [[n]] : Array.from({ length: n + 1 }, (_, i) => n - i).flatMap((i) => todas(n - i, p_ - 1).map((r2) => [i, ...r2]));
// bolinhas já entregues (no quadro tracejado) e as que sobram para repartir
const bbR = (res, sobra, onde = 0) => `<div class="bb" role="img" aria-label="${res} bolinhas já entregues e ${sobra.join(", ")} a repartir">${sobra.map((k, i) => (i === onde ? `<u>${"<i></i>".repeat(res)}</u>` : "") + "<i></i>".repeat(k)).join("<s></s>")}</div>`;
const PINTAS = { 1: [4], 2: [2, 6], 3: [2, 4, 6], 4: [0, 2, 6, 8], 5: [0, 2, 4, 6, 8], 6: [0, 2, 3, 5, 6, 8] };
const face = (k) => `<svg viewBox="0 0 48 48" role="img" aria-label="face ${k}"><rect x="2" y="2" width="44" height="44" rx="9" fill="#fff" stroke="currentColor" stroke-width="2.5"/>${PINTAS[k].map((q) => `<circle cx="${12 + 12 * (q % 3)}" cy="${12 + 12 * Math.floor(q / 3)}" r="4.2" fill="currentColor"/>`).join("")}</svg>`;
const jogada = (rot, faces) => `<div class="dados"><b>${rot}</b>${faces.map(face).join("")}<span>soma ${faces.reduce((x, y) => x + y, 0)}</span></div>`;
// o último grupo (o que sobrou) é desenhado com bolinhas vazadas
const bbF = (sol) => `<div class="bb" role="img" aria-label="${sol.slice(0, -1).join(", ")} bolinhas usadas em cada grupo e ${sol.at(-1)} de sobra">${sol.map((k, i) => (i === sol.length - 1 ? '<i class="v"></i>' : "<i></i>").repeat(k)).join("<s></s>")}</div>`;
const listaF = (sols) => `<div class="bb-lista">${sols.map((s2) => `<b>(${s2.join(", ")})</b>${bbF(s2)}`).join("")}</div>`;
// quantidade de desenhos com n bolinhas e b barras, com o desenvolvimento completo
const conta = (n, b, e = "N") => {
  const altos = Array.from({ length: b }, (_, i) => n + b - i), prod = altos.reduce((a, c) => a * c, 1), den = F(b);
  return al([
    [e, `\\dfrac{${n + b}!}{${n}! \\cdot ${b}!}`],
    ["", `\\dfrac{${altos.join(" \\cdot ")} \\cdot ${n}!}{${n}! \\cdot ${b}!}`],
    ["", `\\dfrac{${altos.join(" \\cdot ")}}{${b}!}`],
    ["", `\\dfrac{${num(prod)}}{${den}}`],
    ["", num(prod / den)],
  ]);
};
const desenhos = (n, b) => p(`Cada solução é um desenho com ${n} bolinhas e ${b} ${b > 1 ? "barras" : "barra"}, ou seja, ${n + b} símbolos. Há ${n} bolinhas iguais${b > 1 ? ` e ${b} barras iguais` : ""}. Então:`) + conta(n, b);

module.exports = {
  slug: "solucoes-inteiras-de-equacoes", titulo: "Soluções inteiras de equações",
  chamada: "Como contar as soluções de uma equação sem escrever uma por uma.",
  abertura: "<b>Desafio:</b> quantas soluções inteiras não negativas tem a equação x + y + z = 7?",
  definicao: p(`Uma <b>solução</b> da equação ${m("x + y + z = 7")} é uma escolha de valores para ${m("x")}, ${m("y")} e ${m("z")} que torna a igualdade verdadeira. Escrevemos a solução na forma ${m("(x, y, z)")}.`)
    + p("Uma solução é <b>inteira não negativa</b> quando cada valor é 0, 1, 2, 3 e assim por diante.")
    + p("A <b>ordem importa</b>: as soluções abaixo são diferentes, pois os valores de x e de y mudaram.")
    + bloco(r`(5, 2, 0) \neq (2, 5, 0)`),
  antes: { enun: "Quantas sequências diferentes podemos formar com três bolinhas iguais e duas barras iguais?", conta: bb([3, 0, 0]) + conta(3, 2), fim: "Portanto, há 10 sequências." },
  rotulo: "Definição", rotuloDemo: "Construção",
  demonstracao: p(`<b>Duas incógnitas.</b> Comecemos por ${m("x + y = 4")}. Podemos escrever todas as soluções. Ao lado de cada uma, desenhamos ${m("x")} bolinhas, uma barra e ${m("y")} bolinhas:`)
    + lista(todas(4, 2))
    + p("Cada solução gera um único desenho, e cada desenho mostra uma única solução: contamos as bolinhas antes da barra e depois dela. Então <b>contar soluções é o mesmo que contar desenhos</b>.")
    + p("São 5 soluções. Também podemos obter esse número sem a lista, contando as posições possíveis da barra entre os símbolos:") + conta(4, 1)
    + p(`<b>Três incógnitas.</b> Agora, ${m("x + y + z = 3")}. Para separar três valores, precisamos de <b>duas</b> barras:`)
    + lista(todas(3, 3))
    + p("São 10 soluções, e cada desenho tem 3 bolinhas e 2 barras. É a sequência que contamos em “Antes de começar”.")
    + p(`<b>Quatro incógnitas.</b> Em ${m("x + y + z + w = 4")}, já não vale a pena listar. Precisamos de 4 bolinhas e 3 barras. Veja, por exemplo, a solução ${m("(1, 0, 2, 1)")}:`)
    + bb([1, 0, 2, 1]) + p("Duas barras juntas indicam que uma incógnita vale zero. O mesmo acontece quando há uma barra no começo ou no fim do desenho.") + desenhos(4, 3)
    + p("<b>O padrão.</b> O número de bolinhas é o resultado da soma. O número de barras é uma unidade menor que o número de incógnitas.")
    + p(`Seja ${m("n")} um número inteiro não negativo e ${m("p")} o número de incógnitas. O número ${m("N")} de soluções inteiras não negativas de ${m("x_1 + x_2 + \\cdots + x_p = n")} é:`)
    + caixa(r`N = \dfrac{(n + p - 1)!}{n! \cdot (p - 1)!}`),
  atencao: "O número de barras é o número de incógnitas <b>menos 1</b>. A contagem vale para soluções <b>inteiras não negativas</b>. Se houver outra condição, como valores positivos, precisamos antes transformar a equação. Se houver um valor <b>máximo</b>, como nas faces de um dado, precisamos retirar as soluções que o ultrapassam.",
  exemplos: [
    { enun: `(O desafio) Quantas soluções inteiras não negativas tem a equação ${m("x + y + z = 7")}?`,
      intro: "Há 7 unidades para repartir entre 3 incógnitas.",
      passos: [
        ["Desenhar uma solução", p(`Usamos 7 bolinhas e 2 barras. A solução ${m("(3, 1, 3)")}, por exemplo, é:`) + bb([3, 1, 3])],
        ["Contar os desenhos", desenhos(7, 2)],
      ],
      fim: "a equação tem 36 soluções inteiras não negativas.",
      agora: { enun: `Quantas soluções inteiras não negativas tem ${m("x + y + z + w = 6")}?`, intro: "São 6 bolinhas e 3 barras.", conta: conta(6, 3), fim: "há 84 soluções." } },
    { enun: `Quantas soluções inteiras <b>positivas</b> tem ${m("x + y + z = 7")}?`,
      intro: "Agora nenhuma incógnita pode valer zero. Garantimos isso entregando, antes de tudo, uma unidade para cada uma.",
      passos: [
        ["Entregar uma bolinha a cada incógnita", p("Já usamos 3 das 7 bolinhas:") + bb([1, 1, 1]) + p(`Chamamos de ${m("a")}, ${m("b")} e ${m("c")} o que cada incógnita ainda vai receber:`) + al([["x", "a + 1"], ["y", "b + 1"], ["z", "c + 1"]])],
        ["Escrever a nova equação", al([["x + y + z", "7"], ["(a + 1) + (b + 1) + (c + 1)", "7"], ["a + b + c + 3", "7"], ["a + b + c", "4"]]) + p(`Os valores ${m("a")}, ${m("b")} e ${m("c")} são inteiros não negativos.`)],
        ["Contar", desenhos(4, 2)],
      ],
      fim: "há 15 soluções inteiras positivas.",
      agora: { enun: `Quantas soluções inteiras positivas tem ${m("x + y + z + w = 11")}?`, intro: "Entregamos uma unidade a cada uma das 4 incógnitas. Sobram 7 unidades.", conta: al([["a + b + c + d", "11 - 4"], ["", "7"]]) + conta(7, 3), fim: "há 120 soluções." } },
    { enun: `Quantas soluções inteiras tem ${m("x + y + z = 15")}, com ${m("x \\ge 2")}, ${m("y \\ge 3")} e ${m("z \\ge 0")}?`,
      intro: "Cada incógnita tem um valor mínimo. Entregamos primeiro esses mínimos e repartimos apenas o que sobra.",
      passos: [
        ["Entregar os mínimos", p(`A incógnita ${m("x")} recebe 2 e a incógnita ${m("y")} recebe 3:`) + al([["x", "a + 2"], ["y", "b + 3"], ["z", "c"]])],
        ["Escrever a nova equação", al([["(a + 2) + (b + 3) + c", "15"], ["a + b + c + 5", "15"], ["a + b + c", "10"]])],
        ["Contar", desenhos(10, 2)],
      ],
      fim: "há 66 soluções.",
      agora: { enun: `Quantas soluções inteiras tem ${m("x + y + z = 14")}, com ${m("x \\ge 1")}, ${m("y \\ge 4")} e ${m("z \\ge 0")}?`, intro: "Entregamos 1 unidade a x e 4 unidades a y.", conta: al([["a + b + c", "14 - 1 - 4"], ["", "9"]]) + conta(9, 2), fim: "há 55 soluções." } },
    { enun: "(UE-CE) Uma lanchonete serve suco de frutas, em copos padronizados para viagem, nos sabores uva, laranja e limão. Qual é o número de formas possíveis de adquirir cinco copos de suco?",
      intro: "Os copos de um mesmo sabor são iguais. O que distingue uma compra da outra é a quantidade de copos de cada sabor.",
      passos: [
        ["Montar a equação", p(`Sejam ${m("x")}, ${m("y")} e ${m("z")} as quantidades de copos de uva, de laranja e de limão. Algum sabor pode não ser escolhido:`) + bloco("x + y + z = 5")],
        ["Contar", desenhos(5, 2)],
      ],
      fim: "há 21 formas de adquirir os copos.",
      agora: { enun: "Uma sorveteria tem 3 sabores. De quantas maneiras podemos montar um pedido de 4 picolés, podendo repetir sabores?", intro: "Sejam x, y e z as quantidades de picolés de cada sabor.", conta: bloco("x + y + z = 4") + conta(4, 2), fim: "há 15 pedidos diferentes." } },
    { enun: "(UPE-PE) Rita tem três dados: um branco, um azul e um vermelho. Quantas são as formas de ela obter soma seis no lançamento simultâneo dos três dados?",
      intro: "Os dados têm cores diferentes. Então a ordem importa: (1, 2, 3) e (3, 2, 1) são resultados distintos. Além disso, cada face vai de 1 a 6.",
      passos: [
        ["Montar a equação", p(`Sejam ${m("x")}, ${m("y")} e ${m("z")} os números dos dados branco, azul e vermelho:`) + al([["x + y + z", "6"]]) + p("Nenhum dado mostra zero. Procuramos soluções positivas.")],
        ["Entregar uma unidade a cada dado", al([["(a + 1) + (b + 1) + (c + 1)", "6"], ["a + b + c", "3"]])],
        ["Verificar o máximo do dado", p("Como a soma de a, b e c é 3, o maior número que um dado pode mostrar é 4. Nenhum ultrapassa 6, e o limite do dado não interfere.")],
        ["Contar", desenhos(3, 2) + p("São as 10 soluções desenhadas na construção, com uma unidade a mais em cada incógnita.")],
      ],
      fim: "há 10 formas de obter soma 6.",
      agora: { enun: "Nas mesmas condições, quantas são as formas de obter soma 8?", intro: "Entregamos uma unidade a cada dado. O maior número possível é 6, e o limite não interfere.", conta: al([["a + b + c", "8 - 3"], ["", "5"]]) + conta(5, 2), fim: "há 21 formas." } },
    { enun: "Com os mesmos três dados de Rita, quantas são as formas de obter soma <b>13</b>?",
      intro: "Agora a soma é grande, e o limite de 6 passa a interferir. A estratégia tem três movimentos: contar <b>tudo</b>, contar o que é <b>impossível</b> e <b>retirar</b> o impossível do total.",
      passos: [
        ["Entregar uma unidade a cada dado", p("Nenhum dado mostra zero. Então cada um já começa com 1:") + al([["x", "a + 1"], ["y", "b + 1"], ["z", "c + 1"]]) + al([["x + y + z", "13"], ["a + b + c + 3", "13"], ["a + b + c", "10"]])
          + p("Um dado mostra, no máximo, 6, e já recebeu 1. Então cada uma das incógnitas a, b e c recebe, no máximo, <b>5</b>.")],
        ["Contar tudo, sem olhar o limite", p("Por enquanto, esquecemos que o máximo é 5:") + conta(10, 2, "T")
          + p("Entre esses 66 desenhos, alguns não podem acontecer. Este é um deles, pois o primeiro grupo tem 7 bolinhas:") + bb([7, 2, 1]) + al([["(a, b, c)", "(7, 2, 1)"], ["(x, y, z)", "(8, 3, 2)"]]) + p("Não existe face com o número 8.")],
        ["Contar os impossíveis do primeiro dado", p("Um desenho é impossível no primeiro dado quando o primeiro grupo tem <b>6 bolinhas ou mais</b>. Para contar só esses, separamos 6 bolinhas e as colocamos no primeiro grupo <b>antes</b> de repartir. No desenho, elas estão no quadro tracejado:") + bbR(6, [1, 2, 1])
          + p("Sobram 10 − 6 = 4 bolinhas. Elas podem ir para qualquer um dos três grupos, inclusive para o primeiro. Veja três maneiras:")
          + bbR(6, [4, 0, 0]) + bbR(6, [1, 2, 1]) + bbR(6, [0, 0, 4])
          + p("<b>Por que isso funciona?</b> Cada maneira de repartir as 4 bolinhas que sobraram forma um desenho impossível, pois o primeiro grupo já tem 6. E todo desenho impossível aparece assim: se o primeiro grupo tem 6 ou mais, podemos separar 6 bolinhas dele, e sobram 4. Portanto, há tantos desenhos impossíveis quantas são as maneiras de repartir 4 bolinhas:")
          + conta(4, 2, "E")],
        ["Fazer o mesmo com os outros dois dados", p("O quadro tracejado pode estar em qualquer um dos três grupos:")
          + bbR(6, [1, 2, 1], 0) + bbR(6, [1, 2, 1], 1) + bbR(6, [1, 2, 1], 2)
          + p("São 15 desenhos impossíveis para cada dado.")
          + p("<b>Algum desenho foi contado duas vezes?</b> Isso só ocorreria se dois grupos tivessem 6 bolinhas cada um. Seriam necessárias 12 bolinhas, e temos apenas 10. Logo, não há repetição:")
          + al([["R", "15 + 15 + 15"], ["", "45"]])],
        ["Retirar os impossíveis", al([["N", "T - R"], ["", "66 - 45"], ["", "21"]])],
      ],
      fim: "há 21 formas de obter soma 13. O próximo exemplo mostra uma dica que encurta esse caminho.",
      agora: { enun: "Quantas são as formas de obter soma 12?", intro: "Seguimos os mesmos movimentos: contar tudo, contar os impossíveis e retirar.", conta: p("<b>Nova equação.</b>") + al([["a + b + c", "12 - 3"], ["", "9"]]) + p("<b>Tudo.</b>") + conta(9, 2, "T") + p("<b>Impossíveis no primeiro dado.</b> Separamos 6 bolinhas e sobram 3:") + bbR(6, [1, 1, 1]) + conta(3, 2, "E") + p("<b>Total.</b> Há três dados, e não há repetição, pois 6 + 6 = 12 é maior que 9:") + al([["N", r`T - 3 \cdot E`], ["", r`55 - 3 \cdot 10`], ["", "25"]]), fim: "há 25 formas." } },
    { enun: "<b>Dica de resolução: virar os dados.</b> Vamos resolver novamente o problema anterior, olhando de outra forma: quantas são as formas de obter soma <b>13</b> com os três dados?",
      intro: "Em um dado comum, a soma das faces opostas é sempre 7. Com essa propriedade, trocamos a soma 13, que esbarra no limite do dado, por uma soma menor. Vamos construir a ideia passo a passo.",
      passos: [
        ["Olhar as faces opostas", p("Em cada linha, temos duas faces opostas do mesmo dado. A soma é sempre 7:") + [6, 5, 4].map((k) => `<div class="dados par">${face(k)}<em>+</em>${face(7 - k)}<em>=</em><em>7</em></div>`).join("")],
        ["Virar um lançamento", p("Lançamos os três dados e anotamos o que aparece em cima e o que fica embaixo:") + jogada("Em cima", [6, 4, 3]) + jogada("Embaixo", [1, 3, 4])
          + p("São três dados, e em cada um as faces de cima e de baixo somam 7. Então as seis faces somam:") + al([[r`3 \cdot 7`, "21"]])
          + p("Se em cima a soma é 13, então embaixo a soma é:") + al([["21 - 13", "8"]])],
        ["Entender por que as quantidades são iguais", p("Cada resultado de soma 13 em cima corresponde a <b>um único</b> resultado de soma 8 embaixo. Virando os dados de volta, recuperamos o resultado original. Veja outros dois pares:")
          + jogada("Em cima", [6, 6, 1]) + jogada("Embaixo", [1, 1, 6]) + `<div style="height:14px"></div>` + jogada("Em cima", [5, 4, 4]) + jogada("Embaixo", [2, 3, 3])
          + p("Os resultados formam pares, sem sobra e sem repetição. Por isso, contar as somas 13 em cima é o mesmo que contar as somas 8 embaixo.")],
        ["Montar a equação das faces de baixo", p(`Sejam ${m("x")}, ${m("y")} e ${m("z")} os números que ficam embaixo nos três dados. Cada um vale pelo menos 1:`) + bloco("x + y + z = 8")
          + p("Entregamos uma unidade a cada dado:") + al([["x", "a + 1"], ["y", "b + 1"], ["z", "c + 1"]]) + al([["a + b + c + 3", "8"], ["a + b + c", "5"]])
          + p("Restam 5 bolinhas. Mesmo que todas fiquem com o mesmo dado, ele mostra 1 + 5 = 6. Portanto, o limite do dado nunca é ultrapassado, e não há nada a retirar:") + bb([5, 0, 0])],
        ["Desenhar e contar", p("Veja três soluções desenhadas:") + bb([5, 0, 0]) + bb([2, 2, 1]) + bb([0, 1, 4]) + desenhos(5, 2)],
      ],
      fim: "há 21 formas de obter soma 13, o mesmo resultado do Exemplo 6. A dica é: para uma soma S maior que 12, conte a soma 21 − S, em que o limite do dado não interfere.",
      agora: { enun: "Usando a dica, quantas são as formas de obter soma 15?", intro: "Virando os dados, a soma embaixo é 21 − 15 = 6. Entregamos uma unidade a cada dado:", conta: al([["a + b + c", "6 - 3"], ["", "3"]]) + desenhos(3, 2), fim: "há 10 formas." } },
    { enun: `Quantas soluções inteiras não negativas tem a <b>inequação</b> ${m("x + y + z \\le 5")}?`,
      intro: `O sinal ${m("\\le")} indica que a soma pode ser <b>menor ou igual</b> a 5. Ou seja, ela pode valer 0, 1, 2, 3, 4 ou 5. Poderíamos resolver seis equações, uma para cada valor, mas há um caminho mais curto. Vamos construí-lo passo a passo.`,
      passos: [
        ["Entender o que pode sobrar", p("Imagine que temos 5 bolinhas para repartir entre x, y e z, mas <b>não somos obrigados a usar todas</b>. Veja três soluções:")
          + p("Na solução (1, 2, 0), usamos 3 bolinhas, e sobram 2.") + p("Na solução (2, 2, 1), usamos as 5 bolinhas, e não sobra nenhuma.") + p("Na solução (0, 0, 0), não usamos nenhuma, e sobram as 5.")],
        ["Dar um nome para a sobra", p(`Chamamos de ${m("f")} a quantidade de bolinhas que <b>faltam</b> para a soma chegar a 5, isto é, as que sobraram:`) + al([["f", "5 - (x + y + z)"]])
          + p("Nos desenhos, as bolinhas <b>cheias</b> são as usadas, e as <b>vazadas</b> são as que sobraram. Escrevemos cada solução na forma (x, y, z, f):")
          + listaF([[1, 2, 0, 2], [2, 2, 1, 0], [0, 0, 0, 5]])
          + p("Em todos os desenhos há exatamente 5 bolinhas. A terceira barra separa o que foi usado do que sobrou.")],
        ["Transformar a inequação em equação", p("Como f completa o que falta, a soma das quatro quantidades é sempre 5:") + bloco("x + y + z + f = 5")
          + p("A sobra nunca é negativa, pois a soma de x, y e z não passa de 5. Portanto, f também é um número inteiro não negativo.")
          + p("<b>Por que podemos fazer essa troca?</b> Cada solução da inequação determina um único valor de f. No sentido contrário, em cada solução da equação, basta apagar f para obter uma solução da inequação:")
          + bloco(r`(1, 2, 0) \longleftrightarrow (1, 2, 0, 2)`) + p("As soluções formam pares. Então as duas quantidades são iguais.")],
        ["Desenhar e contar", p("Agora temos 4 incógnitas. São 5 bolinhas e 3 barras, ou seja, 8 símbolos. Há 5 bolinhas iguais e 3 barras iguais. Uma bolinha é cheia ou vazada apenas por causa do grupo em que está, e isso não cria um desenho novo:") + conta(5, 3)],
        ["Conferir somando os casos", p("Podemos confirmar o resultado contando separadamente cada valor da soma, sempre com 3 incógnitas e 2 barras:")
          + bloco(r`\begin{array}{c|c} \text{soma} & \text{soluções} \\ \hline ${[0, 1, 2, 3, 4, 5].map((k) => `${k} & ${(k + 1) * (k + 2) / 2}`).join(r` \\ `)} \end{array}`)
          + al([["N", "1 + 3 + 6 + 10 + 15 + 21"], ["", "56"]])],
      ],
      fim: "a inequação tem 56 soluções.",
      agora: { enun: `Quantas soluções inteiras não negativas tem ${m("x + y \\le 6")}?`, intro: "Temos 6 bolinhas, e algumas podem sobrar.",
        conta: p("<b>Nome para a sobra.</b>") + al([["f", "6 - (x + y)"]]) + p("Por exemplo, na solução (2, 1), usamos 3 bolinhas e sobram 3:") + listaF([[2, 1, 3]])
          + p("<b>Nova equação.</b>") + bloco("x + y + f = 6") + p("<b>Contagem.</b> São 6 bolinhas e 2 barras:") + conta(6, 2), fim: "há 28 soluções." } },
  ],
  exercicios: [
    { enun: `O número de soluções inteiras não negativas de ${m("x + y = 6")} é`, alts: ["5", "6", "7", "8", "12"], certa: "C",
      retorno: ["Verifique se as soluções com zero foram contadas.", "Há uma solução para cada valor de x, a começar por zero.", null, "Confira o número de barras.", "Cada solução deve ser contada uma única vez."],
      dicas: ["Quais valores x pode assumir?", "Desenhe 6 bolinhas e 1 barra.", "São 7 símbolos."], intro: "Contamos os desenhos.", passos: [["Contar", desenhos(6, 1)]], fim: "há 7 soluções." },
    { enun: `O número de soluções inteiras não negativas de ${m("x + y + z = 8")} é`, alts: ["45", "55", "66", "72", "90"], certa: "A",
      retorno: [null, "Confira o total de símbolos.", "Confira o número de bolinhas.", "Confira o desenvolvimento do fatorial.", "Falta dividir pelas trocas entre as barras."],
      dicas: ["Quantas bolinhas há?", "Para três incógnitas, usamos duas barras.", "São 10 símbolos, com 8 iguais de um tipo e 2 de outro."], intro: "Contamos os desenhos.", passos: [["Contar", desenhos(8, 2)]], fim: "há 45 soluções." },
    { enun: `O número de soluções inteiras <b>positivas</b> de ${m("x + y + z + w = 8")} é`, alts: ["15", "35", "70", "120", "165"], certa: "B",
      retorno: ["Confira quantas unidades sobram depois de entregar uma a cada incógnita.", null, "Confira os fatoriais do denominador.", "Confira quantas unidades são entregues no começo.", "Esse total inclui soluções com zero."],
      dicas: ["Entregue uma unidade a cada incógnita.", "Sobram 4 unidades.", "São 4 bolinhas e 3 barras."], intro: "Entregamos uma unidade a cada incógnita.", passos: [["Escrever a nova equação", al([["a + b + c + d", "8 - 4"], ["", "4"]])], ["Contar", desenhos(4, 3)]], fim: "há 35 soluções." },
    { enun: "O número de maneiras de distribuir 6 livros iguais entre 4 estudantes, podendo algum ficar sem livro, é", alts: ["24", "36", "60", "84", "126"], certa: "D",
      retorno: ["Os livros são iguais. Não basta multiplicar as quantidades.", "Confira o número de barras.", "Confira o desenvolvimento dos fatoriais.", null, "Com 4 estudantes, são 3 barras, e não 4."],
      dicas: ["Que equação representa a situação?", "Cada estudante é uma incógnita.", "São 6 bolinhas e 3 barras."], intro: "Cada estudante é uma incógnita.", passos: [["Montar a equação", bloco("x + y + z + w = 6")], ["Contar", desenhos(6, 3)]], fim: "há 84 maneiras." },
    { enun: "Uma padaria oferece 4 tipos de pão. O número de maneiras de comprar 5 pães, podendo repetir o tipo, é", alts: ["5", "20", "24", "32", "56"], certa: "E",
      retorno: ["Há muitas combinações de quantidades possíveis.", "A multiplicação conta apenas pares, e não as quantidades.", "Aqui não se trata de ordenar os tipos.", "A ordem em que os pães são colocados não importa.", null],
      dicas: ["O que muda de uma compra para outra?", "A quantidade de cada tipo é uma incógnita.", "São 5 bolinhas e 3 barras."], intro: "A quantidade de cada tipo de pão é uma incógnita.", passos: [["Montar a equação", bloco("x + y + z + w = 5")], ["Contar", desenhos(5, 3)]], fim: "há 56 maneiras." },
    { enun: `<b>Desafio.</b> O número de soluções inteiras de ${m("x + y + z \\le 10")}, com ${m("x \\ge 1")}, ${m("y \\ge 0")} e ${m("z \\ge 0")}, é`, alts: ["55", "165", "220", "286", "364"], certa: "C",
      retorno: ["Essa é a contagem apenas quando a soma é exatamente 10.", "Confira quantas unidades sobram depois de garantir o mínimo de x.", null, "Falta considerar a condição sobre x.", "Confira o número de bolinhas."],
      dicas: ["Primeiro, garanta o mínimo de x.", "Depois, crie uma incógnita para o que falta até a soma máxima.", "Você chegará a 9 bolinhas e 3 barras."], intro: "Juntamos as duas ideias: o valor mínimo e a incógnita que completa a soma.",
      passos: [["Garantir o mínimo de x", bloco(r`x = a + 1`) + bloco(r`a + y + z \le 9`)], ["Completar a soma", bloco("a + y + z + f = 9")], ["Contar", desenhos(9, 3)]], fim: "há 220 soluções." },
  ],
};
