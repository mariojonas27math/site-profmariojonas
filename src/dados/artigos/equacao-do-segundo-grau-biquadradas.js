const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const S = (t) => m(`S = \\{${t}\\}`);
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
// discriminante e Bháskara: fórmula e, embaixo, a substituição
function bhaskara(v, a, b, c, i = 1) {
  const D = b * b - 4 * a * c, s = Math.sqrt(D), x1 = (-b + s) / (2 * a), x2 = (-b - s) / (2 * a);
  return [
    ["Calcular o discriminante", al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(c)}`], ["", `${D}`]])],
    ["Aplicar a fórmula de Bháskara", al([[v, r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`], ["", `\\dfrac{-${n(b)} \\pm \\sqrt{${D}}}{2 \\cdot ${n(a)}}`], ["", `\\dfrac{${-b} \\pm ${s}}{${2 * a}}`]])
      + al([[`${v}_{${i}}`, `\\dfrac{${-b}+${s}}{${2 * a}} = ${x1}`], [`${v}_{${i + 1}}`, `\\dfrac{${-b}-${s}}{${2 * a}} = ${x2}`]])],
  ];
}
const modulo = (k) => al([["x^{2}", `${k}`], [r`\sqrt{x^{2}}`, `\\sqrt{${k}}`], ["|x|", `${Math.sqrt(k)}`], ["x", `\\pm ${Math.sqrt(k)}`]]);
const junto = (...args) => bhaskara(...args).map((t) => t[1]).join("");
const curta = (linhas) => al(linhas);

module.exports = {
  slug: "equacao-do-segundo-grau-biquadradas", titulo: "Equações biquadradas",
  chamada: "Como resolver equações do 4º grau com uma troca de incógnita.",
  abertura: "Algumas equações não são do 2º grau, mas podem ser resolvidas com uma equação do 2º grau. A biquadrada é a mais conhecida delas.",
  definicao: p(`Sejam ${m("a")}, ${m("b")} e ${m("c")} números reais, com ${m(r`a \neq 0`)}. Chamamos de equação biquadrada, na incógnita ${m("x")}, toda equação que pode ser escrita na forma`)
    + `<div class="formula">${bloco(r`ax^{4}+bx^{2}+c = 0.`)}</div>`
    + p(`Os expoentes da incógnita são pares. Para resolvê-la, fazemos a troca ${m("y = x^{2}")} e obtemos a equação do 2º grau`)
    + `<div class="formula">${bloco(r`ay^{2}+by+c = 0.`)}</div>`,
  antes: { enun: `Resolva a equação ${m("x^{2} = 9")}.`, conta: modulo(9), fim: `${S("-3,\\ 3")}.` },
  demonstracao: p(`Vejamos por que a troca funciona e quantas raízes reais podem aparecer.`)
    + etapa("I", "Escrever a quarta potência como um quadrado")
    + al([["x^{4}", r`x^{2 \cdot 2}`], ["", r`\left(x^{2}\right)^{2}`]])
    + p("Assim, a equação fica:")
    + al([[r`a\left(x^{2}\right)^{2}+bx^{2}+c`, "0"]])
    + etapa("II", "Trocar a incógnita")
    + p(`Fazemos ${m("y = x^{2}")}.`)
    + al([["ay^{2}+by+c", "0"]])
    + p(`Depois de calcular ${m("y")}, voltamos à igualdade ${m("x^{2} = y")}. São três casos.`)
    + etapa("III", "Se y é positivo")
    + al([["x^{2}", "y"], [r`\sqrt{x^{2}}`, r`\sqrt{y}`], ["|x|", r`\sqrt{y}`], ["x", r`\pm\sqrt{y}`]])
    + p("Temos duas raízes reais.")
    + etapa("IV", "Se y é igual a zero")
    + al([["x^{2}", "0"], ["x", "0"]])
    + p("Temos uma raiz real.")
    + etapa("V", "Se y é negativo")
    + p("O quadrado de um número real nunca é negativo. Portanto, não há raiz real.")
    + p(`A equação em ${m("y")} tem no máximo duas raízes, e cada uma fornece no máximo dois valores de ${m("x")}. Portanto, uma equação biquadrada tem no máximo quatro raízes reais.`),
  atencao: `Os valores de ${m("y")} ainda não são as raízes. Depois de encontrá-los, volte para ${m("x")} usando ${m("x^{2} = y")}.`,
  exemplos: [
    { enun: `Resolva a equação ${m("x^{4}-13x^{2}+36 = 0")}.`, intro: `Fazemos ${m("y = x^{2}")} e obtemos ${m("y^{2}-13y+36 = 0")}.`,
      passos: [...bhaskara("y", 1, -13, 36),
        ["Voltar para x", p(`Para ${m("y = 9")}:`) + modulo(9) + p(`Para ${m("y = 4")}:`) + modulo(4)]],
      fim: `${S("-3,\\ -2,\\ 2,\\ 3")}.`,
      agora: { enun: `Resolva a equação ${m("x^{4}-10x^{2}+9 = 0")}.`, intro: `Fazemos ${m("y = x^{2}")}.`,
        conta: curta([["y^{2}-10y+9", "0"], [r`\Delta`, "64"], ["y_{1}", "9"], ["y_{2}", "1"], ["x", r`\pm 3 \text{ ou } x = \pm 1`]]), fim: `${S("-3,\\ -1,\\ 1,\\ 3")}.` } },
    { enun: `Resolva a equação ${m("x^{4}-3x^{2}-4 = 0")}.`, intro: `Fazemos ${m("y = x^{2}")} e obtemos ${m("y^{2}-3y-4 = 0")}.`,
      passos: [...bhaskara("y", 1, -3, -4),
        ["Voltar para x", p(`Para ${m("y = 4")}:`) + modulo(4) + p(`Para ${m("y = -1")}, temos ${m("x^{2} = -1")}, que não tem solução real.`)]],
      fim: `${S("-2,\\ 2")}.`,
      agora: { enun: `Resolva a equação ${m("x^{4}-8x^{2}-9 = 0")}.`, intro: `Fazemos ${m("y = x^{2}")}.`,
        conta: curta([["y^{2}-8y-9", "0"], [r`\Delta`, "100"], ["y_{1}", "9"], ["y_{2}", "-1"], ["x", r`\pm 3`]]), fim: `${S("-3,\\ 3")}.` } },
    { enun: `Resolva a equação ${m(r`\left(x^{2}-x\right)^{2}-8\left(x^{2}-x\right)+12 = 0`)}.`, intro: `A expressão ${m("x^{2}-x")} se repete. Fazemos ${m("y = x^{2}-x")} e obtemos ${m("y^{2}-8y+12 = 0")}.`,
      passos: [...bhaskara("y", 1, -8, 12),
        ["Voltar para x com y igual a 6", al([["x^{2}-x", "6"], ["x^{2}-x-6", "0"]]) + junto("x", 1, -1, -6, 1)],
        ["Voltar para x com y igual a 2", al([["x^{2}-x", "2"], ["x^{2}-x-2", "0"]]) + junto("x", 1, -1, -2, 3)]],
      fim: `${S("-2,\\ -1,\\ 2,\\ 3")}.`,
      agora: { enun: `Resolva a equação ${m(r`\left(x^{2}+2x\right)^{2}-11\left(x^{2}+2x\right)+24 = 0`)}.`, intro: `Fazemos ${m("y = x^{2}+2x")}.`,
        conta: curta([["y^{2}-11y+24", "0"], ["y_{1}", "8"], ["y_{2}", "3"]]) + p(`Para ${m("y = 8")}:`) + curta([["x^{2}+2x-8", "0"], ["x", r`2 \text{ ou } x = -4`]]) + p(`Para ${m("y = 3")}:`) + curta([["x^{2}+2x-3", "0"], ["x", r`1 \text{ ou } x = -3`]]), fim: `${S("-4,\\ -3,\\ 1,\\ 2")}.` } },
  ],
  exercicios: [
    { enun: "Qual das equações abaixo é biquadrada?",
      alts: [m("x^{4}-5x+4 = 0"), m("x^{4}-5x^{2}+4 = 0"), m("x^{3}-5x^{2}+4 = 0"), m("x^{2}-5x+4 = 0"), m("x^{4}-5x^{3}+4 = 0")], certa: "B",
      retorno: ["Observe o expoente do termo do meio.", null, "Observe o maior expoente.", "Essa equação é do 2º grau.", "Observe se os expoentes são pares."],
      dicas: ["Observe os expoentes da incógnita.", "Os expoentes devem ser pares.", "A forma é ax elevado a 4, mais bx ao quadrado, mais c."],
      intro: "Comparamos com a forma da definição.", passos: [["Identificar", p(`A equação ${m("x^{4}-5x^{2}+4 = 0")} tem a forma ${m("ax^{4}+bx^{2}+c = 0")}.`)]], fim: "essa é a biquadrada." },
    { enun: `Na equação ${m("x^{4}-7x^{2}+12 = 0")}, fazendo ${m("y = x^{2}")}, os valores de ${m("y")} são`,
      alts: [m("-4 \\text{ e } -3"), m("-3 \\text{ e } 4"), m("1 \\text{ e } 12"), m("3 \\text{ e } 4"), m("\\sqrt{3} \\text{ e } 2")], certa: "D",
      retorno: ["Confira o sinal de −b.", "Confira o produto das raízes em y.", "Substitua um desses valores na equação em y.", null, "Esses são valores de x. A pergunta é sobre y."],
      dicas: ["Escreva a equação em y.", "Calcule o discriminante.", "O discriminante é 1."],
      intro: `Obtemos ${m("y^{2}-7y+12 = 0")}.`, passos: bhaskara("y", 1, -7, 12), fim: "os valores de y são 3 e 4." },
    { enun: `O conjunto solução de ${m("x^{4}-16 = 0")}, nos números reais, é`,
      alts: [m("\\{-4,\\ 4\\}"), m("\\{-2,\\ 2\\}"), m("\\{2\\}"), m("\\{4\\}"), m("\\{16\\}")], certa: "B",
      retorno: ["Esses são os valores que x² poderia assumir. Falta voltar para x.", null, "Há outro número cuja quarta potência é 16.", "Calcule a quarta potência desse número.", "Calcule a quarta potência desse número."],
      dicas: ["Faça y igual a x ao quadrado.", "Você obtém y ao quadrado igual a 16.", "Apenas o valor positivo de y fornece raízes reais."],
      intro: `Fazemos ${m("y = x^{2}")}.`,
      passos: [["Calcular y", al([["y^{2}", "16"], [r`\sqrt{y^{2}}`, r`\sqrt{16}`], ["|y|", "4"], ["y", r`\pm 4`]])], ["Voltar para x", modulo(4) + p(`Para ${m("y = -4")}, não há solução real.`)]], fim: `${S("-2,\\ 2")}.` },
    { enun: `O número de raízes reais de ${m("x^{4}-5x^{2}-36 = 0")} é`,
      alts: ["0", "1", "2", "3", "4"], certa: "C",
      retorno: ["Verifique o sinal de cada valor de y.", "Um valor positivo de y fornece mais de uma raiz.", null, "Verifique se algum valor de y é zero.", "Um valor negativo de y não fornece raiz real."],
      dicas: ["Faça y igual a x ao quadrado.", "Os valores de y são 9 e −4.", "Pense em quantos valores de x cada y fornece."],
      intro: `Fazemos ${m("y = x^{2}")} e obtemos ${m("y^{2}-5y-36 = 0")}.`, passos: [...bhaskara("y", 1, -5, -36), ["Contar as raízes", p(`O valor ${m("y = 9")} fornece ${m("x = 3")} e ${m("x = -3")}. O valor ${m("y = -4")} não fornece raiz real.`)]], fim: "há 2 raízes reais." },
    { enun: `A soma dos quadrados de todas as raízes de ${m("x^{4}-5x^{2}+4 = 0")} é`,
      alts: ["3", "5", "8", "10", "17"], certa: "D",
      retorno: ["Essa é a soma apenas das raízes positivas.", "Essa é a soma dos valores de y. Cada y fornece duas raízes.", "Confira os dois valores de y.", null, "Eleve ao quadrado as raízes, e não os valores de y."],
      dicas: ["Encontre os valores de y.", "Escreva as quatro raízes.", "Eleve cada raiz ao quadrado e some."],
      intro: `Fazemos ${m("y = x^{2}")} e obtemos ${m("y^{2}-5y+4 = 0")}.`, passos: [...bhaskara("y", 1, -5, 4), ["Voltar para x", p(`As raízes são ${m("-2")}, ${m("-1")}, ${m("1")} e ${m("2")}.`)], ["Somar os quadrados", al([["(-2)^{2}+(-1)^{2}+1^{2}+2^{2}", "10"]])]], fim: "a soma é 10." },
    { enun: `<b class="lab">Desafio.</b> O conjunto solução de ${m(r`\left(x^{2}-2x\right)^{2}-2\left(x^{2}-2x\right)-3 = 0`)} é`,
      alts: [m("\\{-3,\\ -1,\\ 1\\}"), m("\\{-1,\\ 3\\}"), m("\\{1,\\ 3\\}"), m("\\{3\\}"), m("\\{-1,\\ 1,\\ 3\\}")], certa: "E",
      retorno: ["Confira os sinais das raízes.", "Falta analisar o outro valor de y.", "Confira as raízes obtidas com y igual a 3.", "Há dois valores de y. Analise os dois.", null],
      dicas: ["Faça y igual à expressão que se repete.", "Os valores de y são 3 e −1.", "Agora y negativo não é x ao quadrado. Resolva a equação em x para os dois valores."],
      intro: `Fazemos ${m("y = x^{2}-2x")} e obtemos ${m("y^{2}-2y-3 = 0")}.`,
      passos: [...bhaskara("y", 1, -2, -3),
        ["Voltar para x com y igual a 3", al([["x^{2}-2x-3", "0"]]) + junto("x", 1, -2, -3)],
        ["Voltar para x com y igual a −1", al([["x^{2}-2x+1", "0"]]) + al([[r`\Delta`, "b^{2}-4ac"], ["", r`(-2)^{2}-4 \cdot 1 \cdot 1`], ["", "0"]]) + al([["x", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`], ["", r`\dfrac{-(-2) \pm \sqrt{0}}{2 \cdot 1}`], ["", "1"]]) + p(`Aqui ${m("y")} não é um quadrado, e por isso o valor negativo não é descartado.`)]],
      fim: `${S("-1,\\ 1,\\ 3")}.` },
  ],
};
