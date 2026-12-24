const { m, al, p, bloco } = require("./_util");
const r = String.raw;
const etapa = (rom, t) => `<p class="passo"><span class="rom">${rom}</span><b>${t}</b></p>`;
const S = (t) => m(`S = \\{${t}\\}`);
const n = (v) => (v < 0 ? `(${v})` : `${v}`);
const mdc = (a, b) => (b ? mdc(b, a % b) : Math.abs(a));
const fr = (num, den) => { const g = mdc(num, den) * Math.sign(den); const a = num / g, b = den / g; return b === 1 ? `${a}` : `${a < 0 ? "-" : ""}\\dfrac{${Math.abs(a)}}{${b}}`; };
// discriminante e Bháskara: fórmula e, embaixo, a substituição
function bhaskara(a, b, c) {
  const D = b * b - 4 * a * c, s = Math.sqrt(D);
  return [
    ["Calcular o discriminante", al([[r`\Delta`, "b^{2}-4ac"], ["", `${n(b)}^{2}-4 \\cdot ${n(a)} \\cdot ${n(c)}`], ["", `${D}`]])],
    ["Aplicar a fórmula de Bháskara", al([["x", r`\dfrac{-b \pm \sqrt{\Delta}}{2a}`], ["", `\\dfrac{-${n(b)} \\pm \\sqrt{${D}}}{2 \\cdot ${n(a)}}`], ["", `\\dfrac{${-b} \\pm ${s}}{${2 * a}}`]])
      + al([["x_{1}", `\\dfrac{${-b}+${s}}{${2 * a}} = ${fr(-b + s, 2 * a)}`], ["x_{2}", `\\dfrac{${-b}-${s}}{${2 * a}} = ${fr(-b - s, 2 * a)}`]])],
  ];
}

module.exports = {
  slug: "equacao-do-segundo-grau-fracionarias", titulo: "Equações fracionárias",
  chamada: "Como resolver equações com a incógnita no denominador.",
  abertura: "Algumas equações têm a incógnita no denominador. Depois de eliminar os denominadores, muitas delas se tornam equações do 2º grau.",
  definicao: p(`Chamamos de equação fracionária toda equação em que a incógnita aparece em pelo menos um denominador. Por exemplo,`)
    + `<div class="formula">${bloco(r`x+\dfrac{6}{x} = 5.`)}</div>`
    + p(`Não existe divisão por zero. Por isso, cada denominador deve ser diferente de zero. Essa exigência é a condição de existência. No exemplo, ela é`)
    + `<div class="formula">${bloco(r`x \neq 0.`)}</div>`,
  antes: { enun: `Para quais valores de ${m("x")} existe a fração ${m(r`\dfrac{1}{x-3}`)}?`,
    conta: al([["x-3", r`\neq 0`]]).replace("&=", "&") + al([["x", r`\neq 3`]]).replace("&=", "&"), fim: `a fração existe para todo ${m("x")} real diferente de 3.` },
  demonstracao: p(`Sejam ${m("A")}, ${m("B")} e ${m("D")} expressões na incógnita ${m("x")}. Vejamos por que podemos eliminar um denominador ${m(r`D \neq 0`)}.`)
    + etapa("I", "Partir da equação com denominador")
    + bloco(r`\dfrac{A}{D} = \dfrac{B}{D}`)
    + etapa("II", "Multiplicar os dois membros pelo denominador")
    + al([[r`\dfrac{A}{D} \cdot D`, r`\dfrac{B}{D} \cdot D`], ["A", "B"]])
    + etapa("III", "Fazer o caminho de volta")
    + p(`Como ${m(r`D \neq 0`)}, podemos dividir os dois membros por ${m("D")}.`)
    + al([["A", "B"], [r`\dfrac{A}{D}`, r`\dfrac{B}{D}`]])
    + p(`Assim, as duas equações têm as mesmas soluções entre os valores de ${m("x")} em que ${m(r`D \neq 0`)}. Os valores em que ${m("D = 0")} não podem ser soluções, mesmo que satisfaçam ${m("A = B")}.`),
  atencao: `Escreva a condição de existência antes de resolver. No final, descarte o valor que anula algum denominador.`,
  exemplos: [
    { enun: `Resolva a equação ${m(r`x+\dfrac{6}{x} = 5`)}.`, intro: "Começamos pela condição de existência.",
      passos: [["Escrever a condição de existência", al([["x", "0"]]).replace("&= 0", r`&\neq 0`)],
        ["Eliminar o denominador", p(`Multiplicamos todos os termos por ${m("x")}.`) + al([[r`x \cdot x+\dfrac{6}{x} \cdot x`, r`5 \cdot x`], ["x^{2}+6", "5x"], ["x^{2}-5x+6", "0"]])],
        ...bhaskara(1, -5, 6),
        ["Conferir a condição", p("Os valores 3 e 2 são diferentes de zero. Os dois são soluções.")]],
      fim: `${S("2,\\ 3")}.`,
      agora: { enun: `Resolva a equação ${m(r`x+\dfrac{8}{x} = 6`)}.`, intro: `Temos ${m(r`x \neq 0`)}.`,
        conta: al([["x^{2}-6x+8", "0"], [r`\Delta`, "4"], ["x_{1}", "4"], ["x_{2}", "2"]]), fim: `${S("2,\\ 4")}.` } },
    { enun: `Resolva a equação ${m(r`\dfrac{1}{x-1}+\dfrac{1}{x+1} = \dfrac{3}{4}`)}.`, intro: "Há dois denominadores com a incógnita.",
      passos: [["Escrever a condição de existência", p(`Devemos ter ${m(r`x \neq 1`)} e ${m(r`x \neq -1`)}.`)],
        ["Eliminar os denominadores", p(`O mínimo múltiplo comum dos denominadores é ${m("4(x-1)(x+1)")}. Multiplicamos todos os termos por ele.`)
          + al([["4(x+1)+4(x-1)", "3(x-1)(x+1)"], ["4x+4+4x-4", "3(x^{2}-1)"], ["8x", "3x^{2}-3"], ["0", "3x^{2}-8x-3"]])],
        ...bhaskara(3, -8, -3),
        ["Conferir a condição", p(`Os valores ${m("3")} e ${m(r`-\dfrac{1}{3}`)} não anulam os denominadores.`)]],
      fim: `${S(r`-\dfrac{1}{3},\ 3`)}.`,
      agora: { enun: `Resolva a equação ${m(r`\dfrac{1}{x}+\dfrac{1}{x+3} = \dfrac{1}{2}`)}.`, intro: `Temos ${m(r`x \neq 0`)} e ${m(r`x \neq -3`)}. Multiplicamos todos os termos por ${m("2x(x+3)")}.`,
        conta: al([["2(x+3)+2x", "x(x+3)"], ["x^{2}-x-6", "0"], [r`\Delta`, "25"], ["x_{1}", "3"], ["x_{2}", "-2"]]), fim: `${S("-2,\\ 3")}.` } },
    { enun: `Resolva a equação ${m(r`\dfrac{x^{2}}{x-3} = \dfrac{x+6}{x-3}`)}.`, intro: "Os dois membros têm o mesmo denominador.",
      passos: [["Escrever a condição de existência", p(`Devemos ter ${m(r`x \neq 3`)}.`)],
        ["Eliminar o denominador", p(`Multiplicamos os dois membros por ${m("x-3")}.`) + al([["x^{2}", "x+6"], ["x^{2}-x-6", "0"]])],
        ...bhaskara(1, -1, -6),
        ["Conferir a condição", p(`O valor ${m("3")} anula o denominador e deve ser descartado. O valor ${m("-2")} é solução.`)]],
      fim: `${S("-2")}.`,
      agora: { enun: `Resolva a equação ${m(r`\dfrac{x^{2}-3x}{x-1} = \dfrac{x-3}{x-1}`)}.`, intro: `Temos ${m(r`x \neq 1`)}.`,
        conta: al([["x^{2}-3x", "x-3"], ["x^{2}-4x+3", "0"], [r`\Delta`, "4"], ["x_{1}", "3"], ["x_{2}", "1"]]) + p(`O valor ${m("1")} deve ser descartado.`), fim: `${S("3")}.` } },
  ],
  exercicios: [
    { enun: `A condição de existência da equação ${m(r`\dfrac{3}{x-5} = \dfrac{x}{x+1}`)} é`,
      alts: [m(r`x \neq -5 \text{ e } x \neq 1`), m(r`x \neq -5 \text{ e } x \neq -1`), m(r`x \neq 5 \text{ e } x \neq -1`), m(r`x \neq 5 \text{ e } x \neq 1`), m(r`x \neq 0`)], certa: "C",
      retorno: ["Iguale cada denominador a zero e resolva.", "Confira o primeiro denominador.", null, "Confira o segundo denominador.", "Observe quais expressões estão nos denominadores."],
      dicas: ["Nenhum denominador pode ser zero.", "Há dois denominadores.", "Resolva x menos 5 diferente de zero e x mais 1 diferente de zero."],
      intro: "Cada denominador deve ser diferente de zero.", passos: [["Calcular", p(`De ${m(r`x-5 \neq 0`)}, temos ${m(r`x \neq 5`)}. De ${m(r`x+1 \neq 0`)}, temos ${m(r`x \neq -1`)}.`)]], fim: `${m(r`x \neq 5`)} e ${m(r`x \neq -1`)}.` },
    { enun: `Eliminando o denominador de ${m(r`x+\dfrac{4}{x} = 5`)}, com ${m(r`x \neq 0`)}, obtemos`,
      alts: [m("x^{2}-5x+4 = 0"), m("x^{2}-4x+5 = 0"), m("x^{2}+5x+4 = 0"), m("x^{2}-5x-4 = 0"), m("x+4 = 5")], certa: "A",
      retorno: [null, "Observe qual número fica multiplicado por x.", "Confira o sinal do termo que mudou de membro.", "Confira o sinal do termo independente.", "Todos os termos devem ser multiplicados por x."],
      dicas: ["Multiplique por x.", "Todos os termos devem ser multiplicados.", "Depois, deixe zero no segundo membro."],
      intro: `Multiplicamos todos os termos por ${m("x")}.`, passos: [["Calcular", al([["x^{2}+4", "5x"], ["x^{2}-5x+4", "0"]])]], fim: `obtemos ${m("x^{2}-5x+4 = 0")}.` },
    { enun: `O conjunto solução de ${m(r`x-\dfrac{12}{x} = 1`)} é`,
      alts: [m("\\{-4,\\ 3\\}"), m("\\{-2,\\ 6\\}"), m("\\{-1,\\ 12\\}"), m("\\{-3,\\ 4\\}"), m("\\{3,\\ 4\\}")], certa: "D",
      retorno: ["Confira os sinais das raízes.", "Substitua um desses valores na equação.", "Substitua um desses valores na equação.", null, "Substitua o número 3 na equação."],
      dicas: ["Escreva a condição de existência.", "Multiplique todos os termos por x.", "Você obtém x ao quadrado, menos x, menos 12, igual a zero."],
      intro: `Temos ${m(r`x \neq 0`)}. Multiplicamos todos os termos por ${m("x")} e obtemos ${m("x^{2}-x-12 = 0")}.`, passos: bhaskara(1, -1, -12), fim: `${S("-3,\\ 4")}.` },
    { enun: `O conjunto solução de ${m(r`\dfrac{x^{2}}{x-4} = \dfrac{16}{x-4}`)} é`,
      alts: [m("\\{-4,\\ 4\\}"), m("\\{-4\\}"), m("\\{4\\}"), m("\\{16\\}"), m(r`\varnothing`)], certa: "B",
      retorno: ["Verifique o denominador para cada valor.", null, "Verifique o que acontece com o denominador nesse valor.", "Confira se o número ao quadrado é 16.", "Há um valor que satisfaz a equação."],
      dicas: ["Escreva a condição de existência.", "Depois, iguale os numeradores.", "Um dos valores encontrados anula o denominador."],
      intro: `Temos ${m(r`x \neq 4`)}.`, passos: [["Resolver", al([["x^{2}", "16"], [r`\sqrt{x^{2}}`, r`\sqrt{16}`], ["|x|", "4"], ["x", r`\pm 4`]])], ["Conferir a condição", p("O valor 4 deve ser descartado.")]], fim: `${S("-4")}.` },
    { enun: `A soma das raízes de ${m(r`\dfrac{1}{x-2}+\dfrac{1}{x+2} = \dfrac{2}{3}`)} é`,
      alts: ["−4", "−1", "0", "2", "3"], certa: "E",
      retorno: ["Esse é o produto das raízes.", "Essa é apenas uma das raízes.", "Confira os numeradores depois de multiplicar.", "Confira a fórmula de Bháskara.", null],
      dicas: ["Escreva a condição de existência.", "Multiplique por 3 vezes (x menos 2) vezes (x mais 2).", "Você obtém x ao quadrado, menos 3x, menos 4, igual a zero."],
      intro: `Temos ${m(r`x \neq 2`)} e ${m(r`x \neq -2`)}.`,
      passos: [["Eliminar os denominadores", al([["3(x+2)+3(x-2)", "2(x-2)(x+2)"], ["6x", "2x^{2}-8"], ["0", "x^{2}-3x-4"]])], ...bhaskara(1, -3, -4), ["Somar", al([["4+(-1)", "3"]])]], fim: "a soma é 3." },
    { enun: `<b class="lab">Desafio.</b> O conjunto solução de ${m(r`\dfrac{x}{x-2}+\dfrac{1}{x+2} = \dfrac{8}{x^{2}-4}`)} é`,
      alts: [m(r`\varnothing`), m("\\{-5,\\ 2\\}"), m("\\{-5\\}"), m("\\{2\\}"), m("\\{5\\}")], certa: "C",
      retorno: ["Um dos valores encontrados é solução.", "Verifique os denominadores para cada valor.", null, "Verifique o que acontece com os denominadores nesse valor.", "Confira o sinal da raiz."],
      dicas: ["Fatore o denominador x ao quadrado menos 4.", "Ele é o produto de x menos 2 por x mais 2.", "Multiplique todos os termos por esse produto e confira a condição no final."],
      intro: `Como ${m("x^{2}-4 = (x-2)(x+2)")}, temos ${m(r`x \neq 2`)} e ${m(r`x \neq -2`)}.`,
      passos: [["Eliminar os denominadores", al([["x(x+2)+(x-2)", "8"], ["x^{2}+3x-10", "0"]])], ...bhaskara(1, 3, -10), ["Conferir a condição", p("O valor 2 deve ser descartado.")]], fim: `${S("-5")}.` },
  ],
};
