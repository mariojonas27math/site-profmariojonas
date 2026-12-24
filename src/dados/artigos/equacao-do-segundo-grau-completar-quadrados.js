const { m, al, p, fig, bloco } = require("./_util");
const r = String.raw;
const S = (t) => m(`S = \\{${t}\\}`);
const c = (a, b) => S(`${a},\\ ${b}`);
const ou = (a, b) => p(`Temos ${m(a)} ou ${m(b)}.`);
module.exports = {
  slug: "equacao-do-segundo-grau-completar-quadrados", titulo: "Completar quadrados",
  chamada: "Transformar a equação em um quadrado igual a um número.",
  abertura: `Toda equação do 2º grau pode ser escrita com a incógnita dentro de um quadrado. Esse é o método de completar quadrados.`,
  rotulo: "Método",
  definicao: p(`Sejam ${m("b")} e ${m("c")} números reais. Para resolver a equação ${m("x^{2}+bx+c = 0")}, passamos ${m("c")} para o segundo membro e somamos ${m(r`\left(\dfrac{b}{2}\right)^{2}`)} aos dois membros:`)
    + `<div class="formula">${bloco(r`\left(x+\dfrac{b}{2}\right)^{2} = \left(\dfrac{b}{2}\right)^{2}-c.`)}</div>`
    + p(`Se o coeficiente de ${m("x^{2}")} for diferente de 1, então antes dividimos todos os termos por ele.`),
  antes: { enun: `Desenvolva ${m("(x+3)^{2}")}.`,
    conta: al([["(x+3)^{2}", r`x^{2}+2 \cdot x \cdot 3+3^{2}`], ["", "x^{2}+6x+9"]]),
    fim: "Esse resultado é um trinômio quadrado perfeito." },
  rotuloDemo: "Justificativa",
  demonstracao: p("Pelo quadrado da soma, temos:")
    + al([[r`\left(x+\dfrac{b}{2}\right)^{2}`, r`x^{2}+bx+\left(\dfrac{b}{2}\right)^{2}`]])
    + p(`Portanto, à expressão ${m("x^{2}+bx")} falta o termo ${m(r`\left(\dfrac{b}{2}\right)^{2}`)} para ser um quadrado perfeito. Somamos esse termo aos dois membros de ${m("x^{2}+bx = -c")} e chamamos o segundo membro de ${m("k")}:`)
    + al([[r`\left(x+\dfrac{b}{2}\right)^{2}`, "k"]])
    + p(`Se ${m("k > 0")}, então há duas raízes reais diferentes. Se ${m("k = 0")}, então há uma única raiz. Se ${m("k < 0")}, então não há raiz real.`),
  geometria: p(`Considere a equação ${m("x^{2}+6x = 16")}, com ${m("x")} positivo. O primeiro membro é a área de um quadrado de lado ${m("x")} com dois retângulos de lados 3 e ${m("x")}.`)
    + fig("completar-quadrado", 230, "Quadrado de área x ao quadrado, dois retângulos de área 3x e, no canto tracejado, o quadrado de área 9 que falta")
    + p(`Falta o canto, um quadrado de área 9. Somamos 9 aos dois membros:`)
    + al([["x^{2}+6x+9", "16+9"], ["(x+3)^{2}", "25"]])
    + p(`O quadrado maior tem lado 5. Logo, ${m("x+3 = 5")} e ${m("x = 2")}. A figura mostra apenas a raiz positiva, pois um lado não pode ser negativo. A raiz ${m("-8")} aparece no cálculo algébrico.`),
  atencao: "O número somado para completar o quadrado deve ser somado aos dois membros. Se somarmos apenas em um, então a equação muda.",
  exemplos: [
    { enun: `Resolva a equação ${m("x^{2}+6x-16 = 0")} no conjunto dos números reais.`,
      intro: "Completamos o quadrado no primeiro membro.",
      agora: { enun: `Resolva a equação ${m("x^{2}+8x-9 = 0")} no conjunto dos números reais.`, intro: "Metade de 8 é 4, e o quadrado de 4 é 16.",
        conta: al([["x^{2}+8x", "9"], ["x^{2}+8x+16", "25"], ["(x+4)^{2}", "25"], ["x+4", r`\pm 5`]]) + ou("x = 1", "x = -9"), fim: `${c("-9", "1")}.` },
      passos: [["Isolar os termos com a incógnita", al([["x^{2}+6x", "16"]])],
        ["Completar o quadrado", al([["x^{2}+6x+9", "16+9"], ["(x+3)^{2}", "25"]])],
        ["Usar o módulo", al([["|x+3|", "5"], ["x+3", r`\pm 5`]]) + ou("x = 2", "x = -8")]],
      fim: `${c("-8", "2")}.` },
    { enun: `Resolva a equação ${m("2x^{2}-12x+10 = 0")} no conjunto dos números reais.`,
      intro: "O coeficiente do quadrado é 2, e por isso dividimos primeiro todos os termos por 2.",
      agora: { enun: `Resolva a equação ${m("3x^{2}-12x-15 = 0")} no conjunto dos números reais.`, intro: "Dividimos todos os termos por 3.",
        conta: al([["x^{2}-4x", "5"], ["x^{2}-4x+4", "9"], ["(x-2)^{2}", "9"], ["x-2", r`\pm 3`]]) + ou("x = 5", "x = -1"), fim: `${c("-1", "5")}.` },
      passos: [["Dividir pelo coeficiente", al([["x^{2}-6x+5", "0"], ["x^{2}-6x", "-5"]])],
        ["Completar o quadrado", al([["x^{2}-6x+9", "-5+9"], ["(x-3)^{2}", "4"]])],
        ["Usar o módulo", al([["|x-3|", "2"], ["x-3", r`\pm 2`]]) + ou("x = 5", "x = 1")]],
      fim: `${c("1", "5")}.` },
  ],
  exercicios: [
    { enun: `O número que se deve somar à expressão ${m("x^{2}+10x")} para obter um trinômio quadrado perfeito é`,
      alts: ["5", "10", "20", "25", "100"], certa: "D",
      retorno: ["Esse número é a metade de 10. O que falta fazer com ele?", "Calcule primeiro a metade do coeficiente de x.", "Qual é a operação feita com a metade do coeficiente?", null, "Eleve ao quadrado a metade do coeficiente, e não o coeficiente inteiro."],
      dicas: ["Compare com o quadrado da soma.", "Calcule a metade do coeficiente de x.", "Depois, eleve essa metade ao quadrado."],
      intro: "Tomamos a metade do coeficiente de x e elevamos ao quadrado.",
      passos: [["Calcular", al([[r`\left(\dfrac{10}{2}\right)^{2}`, "5^{2} = 25"]])]], fim: "o número é 25." },
    { enun: `A equação ${m("x^{2}+4x-21 = 0")} é equivalente a`,
      alts: [m("(x+2)^{2} = 25"), m("(x+2)^{2} = 21"), m("(x+2)^{2} = 17"), m("(x-2)^{2} = 25"), m("(x+4)^{2} = 37")], certa: "A",
      retorno: [null, "O que foi somado ao primeiro membro também entrou no segundo?", "Confira o sinal ao somar no segundo membro.", "Desenvolva o quadrado e compare o termo em x.", "Qual é a metade do coeficiente de x?"],
      dicas: ["Passe 21 para o segundo membro.", "Metade de 4 é 2.", "Some o quadrado de 2 aos dois membros."],
      intro: "Completamos o quadrado.",
      passos: [["Completar", al([["x^{2}+4x", "21"], ["x^{2}+4x+4", "25"], ["(x+2)^{2}", "25"]])]], fim: `a equação equivalente é ${m("(x+2)^{2} = 25")}.` },
    { enun: `O conjunto solução da equação ${m("x^{2}-2x-15 = 0")}, nos números reais, é`,
      alts: [c("-5", "3"), c("3", "5"), c("-5", "-3"), c("-15", "1"), c("-3", "5")], certa: "E",
      retorno: ["Confira o sinal dentro do quadrado.", "Substitua cada número na equação.", "Substitua cada número na equação.", "Complete o quadrado antes de encontrar as raízes.", null],
      dicas: ["Passe 15 para o segundo membro.", "Some 1 aos dois membros.", "Use o módulo."],
      intro: "Completamos o quadrado.",
      passos: [["Completar", al([["x^{2}-2x+1", "15+1"], ["(x-1)^{2}", "16"]])], ["Resolver", al([["x-1", r`\pm 4`]]) + ou("x = 5", "x = -3")]], fim: `${c("-3", "5")}.` },
    { enun: `O conjunto solução da equação ${m("x^{2}+2x-2 = 0")}, nos números reais, é`,
      alts: [c(r`1-\sqrt{3}`, r`1+\sqrt{3}`), c(r`-1-\sqrt{3}`, r`-1+\sqrt{3}`), c(r`-1-\sqrt{2}`, r`-1+\sqrt{2}`), c(r`-2-\sqrt{3}`, r`-2+\sqrt{3}`), c(r`-\sqrt{3}`, r`\sqrt{3}`)], certa: "B",
      retorno: ["Confira o sinal ao isolar x.", null, "O que foi somado ao primeiro membro também entrou no segundo?", "Qual é a metade do coeficiente de x?", "O que está dentro do quadrado não é apenas x."],
      dicas: ["Passe 2 para o segundo membro.", "Some 1 aos dois membros.", "A raiz permanece indicada."],
      intro: "O método funciona mesmo quando as raízes não são inteiras.",
      passos: [["Completar", al([["x^{2}+2x+1", "3"], ["(x+1)^{2}", "3"]])], ["Resolver", al([["x+1", r`\pm \sqrt{3}`], ["x", r`-1 \pm \sqrt{3}`]])]], fim: `${c(r`-1-\sqrt{3}`, r`-1+\sqrt{3}`)}.` },
    { enun: `Um canteiro quadrado de lado ${m("x")}, em metros, é ampliado com duas faixas retangulares de 5 m de largura e comprimento ${m("x")}. A área total, sem o canto, é de 39 m². O valor de ${m("x")} é`,
      alts: ["1 m", "2 m", "3 m", "4 m", "5 m"], certa: "C",
      retorno: ["Calcule a área total com esse valor.", "Calcule a área total com esse valor.", null, "Calcule a área total com esse valor.", "Essa é a largura da faixa. O que o enunciado pede?"],
      dicas: ["Some as áreas do quadrado e das duas faixas.", "A equação tem o termo 10x.", "Complete o quadrado somando 25."],
      intro: `A área é ${m("x^{2}+10x")}.`,
      passos: [["Montar e completar", al([["x^{2}+10x", "39"], ["x^{2}+10x+25", "64"], ["(x+5)^{2}", "64"], ["x+5", r`\pm 8`]]) + ou("x = 3", "x = -13")],
        ["Interpretar", p(`Como ${m("x")} representa uma medida, a raiz negativa não convém.`)]], fim: "o lado mede 3 m." },
    { enun: `<b class="lab">Desafio.</b> O valor de ${m("k")} para que a equação ${m("x^{2}-12x+k = 0")} tenha uma única raiz real é`,
      alts: [m("-36"), "6", "12", "36", "144"], certa: "D",
      retorno: ["Confira o sinal de k no segundo membro.", "Esse número é a metade de 12. O que falta fazer com ele?", "Calcule primeiro a metade do coeficiente de x.", null, "Eleve ao quadrado a metade do coeficiente, e não o coeficiente inteiro."],
      dicas: ["Complete o quadrado.", "Escreva o segundo membro usando k.", "Há uma única raiz quando o segundo membro é zero."],
      intro: "Completamos o quadrado e observamos o segundo membro.",
      passos: [["Completar", al([["x^{2}-12x+36", "36-k"], ["(x-6)^{2}", "36-k"]])], ["Usar a condição", al([["36-k", "0"], ["k", "36"]])]], fim: "o valor de k é 36." },
  ],
};
