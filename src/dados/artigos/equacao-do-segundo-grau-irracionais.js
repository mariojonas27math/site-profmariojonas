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

const q = (k) => `\\sqrt{${k}}`;
const quadrado = (b) => al([[`(x${b < 0 ? "-" : "+"}${Math.abs(b)})^{2}`, `x^{2}${b < 0 ? "-" : "+"}2 \\cdot x \\cdot ${Math.abs(b)}+${Math.abs(b)}^{2}`], ["", `x^{2}${b < 0 ? "-" : "+"}${2 * Math.abs(b)}x+${b * b}`]]);
const ver = (v) => p(`Substituímos ${m("x")} por ${m(v)} na equação original.`);

module.exports = {
  slug: "equacao-do-segundo-grau-irracionais", titulo: "Equações irracionais",
  chamada: "Como resolver equações com a incógnita dentro de uma raiz.",
  abertura: "Algumas equações têm a incógnita dentro de uma raiz quadrada. Para resolvê-las, eliminamos a raiz e conferimos o resultado.",
  definicao: p("Chamamos de equação irracional toda equação em que a incógnita aparece no radicando. Por exemplo,")
    + `<div class="formula">${bloco(r`\sqrt{x+3} = x-3.`)}</div>`
    + p("Nos números reais, o radicando de uma raiz quadrada não pode ser negativo, e o resultado da raiz também não é negativo.")
    + p("Para resolver, isolamos a raiz, elevamos os dois membros ao quadrado e verificamos cada valor encontrado na equação original."),
  antes: { enun: `Desenvolva ${m("(x-3)^{2}")}.`, conta: quadrado(-3), fim: `o resultado é ${m("x^{2}-6x+9")}.` },
  demonstracao: p(`Sejam ${m("A")} e ${m("B")} expressões na incógnita ${m("x")}. Vejamos por que a verificação é necessária.`)
    + etapa("I", "Partir de uma igualdade")
    + bloco("A = B")
    + etapa("II", "Elevar os dois membros ao quadrado")
    + p("Números iguais têm quadrados iguais.")
    + al([["A^{2}", "B^{2}"]])
    + p("Portanto, toda solução da primeira equação é solução da segunda.")
    + etapa("III", "Fazer o caminho de volta")
    + al([["A^{2}", "B^{2}"], ["A^{2}-B^{2}", "0"], ["(A-B)(A+B)", "0"]])
    + p("Um produto é zero quando pelo menos um dos fatores é zero.")
    + bloco(r`A = B \quad \text{ou} \quad A = -B`)
    + p(`A segunda equação também aceita as soluções de ${m("A = -B")}. Elas são chamadas de raízes estranhas, pois podem não satisfazer a equação inicial.`),
  atencao: "Um valor encontrado depois de elevar ao quadrado ainda não é, com certeza, uma solução. Substitua cada um na equação original.",
  exemplos: [
    { enun: `Resolva a equação ${m(r`\sqrt{x+3} = x-3`)}.`, intro: "A raiz já está isolada.",
      passos: [["Elevar ao quadrado", al([[r`\left(\sqrt{x+3}\right)^{2}`, "(x-3)^{2}"], ["x+3", "x^{2}-6x+9"], ["0", "x^{2}-7x+6"]])],
        ...bhaskara(1, -7, 6),
        ["Verificar os valores", ver("6") + al([[r`\sqrt{6+3}`, "3"], ["6-3", "3"]]) + p("Os dois membros são iguais. O valor 6 é solução.") + ver("1") + al([[r`\sqrt{1+3}`, "2"], ["1-3", "-2"]]) + p("Os dois membros são diferentes. O valor 1 não é solução.")]],
      fim: `${S("6")}.`,
      agora: { enun: `Resolva a equação ${m(r`\sqrt{x+7} = x+1`)}.`, intro: "Elevamos os dois membros ao quadrado.",
        conta: al([["x+7", "x^{2}+2x+1"], ["x^{2}+x-6", "0"], [r`\Delta`, "25"], ["x_{1}", "2"], ["x_{2}", "-3"]]) + p("Na verificação, apenas o valor 2 satisfaz a equação."), fim: `${S("2")}.` } },
    { enun: `Resolva a equação ${m(r`\sqrt{2x+1}+1 = x`)}.`, intro: "Primeiro, isolamos a raiz.",
      passos: [["Isolar a raiz", al([[r`\sqrt{2x+1}`, "x-1"]])],
        ["Elevar ao quadrado", al([["2x+1", "(x-1)^{2}"], ["2x+1", "x^{2}-2x+1"], ["0", "x^{2}-4x"]])],
        ["Resolver a equação incompleta", al([["x(x-4)", "0"]]) + p(`Um dos fatores é zero. Portanto, ${m("x = 0")} ou ${m("x = 4")}.`)],
        ["Verificar os valores", ver("0") + al([[r`\sqrt{2 \cdot 0+1}+1`, "2"]]) + p("O resultado é 2, e não 0. O valor 0 não é solução.") + ver("4") + al([[r`\sqrt{2 \cdot 4+1}+1`, "4"]]) + p("O valor 4 é solução.")]],
      fim: `${S("4")}.`,
      agora: { enun: `Resolva a equação ${m(r`\sqrt{3x+4}-2 = x`)}.`, intro: "Isolamos a raiz e elevamos ao quadrado.",
        conta: al([[q("3x+4"), "x+2"], ["3x+4", "x^{2}+4x+4"], ["x^{2}+x", "0"], ["x_{1}", "0"], ["x_{2}", "-1"]]) + p("Na verificação, os dois valores satisfazem a equação."), fim: `${S("-1,\\ 0")}.` } },
    { enun: `Resolva a equação ${m(r`\sqrt{2x+3}-\sqrt{x+1} = 1`)}.`, intro: "Há duas raízes. Eliminamos uma de cada vez.",
      passos: [["Isolar uma raiz", al([[q("2x+3"), `1+${q("x+1")}`]])],
        ["Elevar ao quadrado", al([["2x+3", `1^{2}+2 \\cdot 1 \\cdot ${q("x+1")}`], [null, `+\\left(${q("x+1")}\\right)^{2}`], ["2x+3", `1+2${q("x+1")}+x+1`], ["2x+3-x-2", `2${q("x+1")}`], ["x+1", `2${q("x+1")}`]])],
        ["Elevar ao quadrado outra vez", al([["(x+1)^{2}", `\\left(2${q("x+1")}\\right)^{2}`], ["x^{2}+2x+1", "4(x+1)"], ["x^{2}+2x+1", "4x+4"], ["x^{2}-2x-3", "0"]])],
        ...bhaskara(1, -2, -3),
        ["Verificar os valores", ver("3") + al([[`${q("2 \\cdot 3+3")}-${q("3+1")}`, `${q("9")}-${q("4")}`], ["", "3-2 = 1"]]) + ver("-1") + al([[`${q("2 \\cdot (-1)+3")}-${q("-1+1")}`, `${q("1")}-${q("0")}`], ["", "1-0 = 1"]]) + p("Os dois valores são soluções.")]],
      fim: `${S("-1,\\ 3")}.`,
      agora: { enun: `Resolva a equação ${m(r`\sqrt{3x+7}-\sqrt{x+2} = 1`)}.`, intro: `Isolamos ${m(q("3x+7"))} e elevamos ao quadrado.`,
        conta: al([["3x+7", `1+2${q("x+2")}+x+2`], ["2x+4", `2${q("x+2")}`], ["x+2", q("x+2")], ["x^{2}+4x+4", "x+2"], ["x^{2}+3x+2", "0"], ["x_{1}", "-1"], ["x_{2}", "-2"]]) + p("Na verificação, os dois valores satisfazem a equação."), fim: `${S("-2,\\ -1")}.` } },
  ],
  exercicios: [
    { enun: "Qual das equações abaixo é irracional?",
      alts: [m(r`x^{2}-\sqrt{2}\,x = 0`), m(r`x+\sqrt{5} = x^{2}`), m(r`\sqrt{3}\,x^{2} = 1`), m(r`\sqrt{x-1} = 4`), m(r`x^{2} = \sqrt{9}`)], certa: "D",
      retorno: ["Observe se a incógnita está dentro da raiz.", "A raiz contém apenas um número.", "Observe o que está no radicando.", null, "A raiz contém apenas um número."],
      dicas: ["Observe os radicandos.", "A incógnita deve estar dentro da raiz.", "Uma raiz que só tem números não torna a equação irracional."],
      intro: "Procuramos a incógnita no radicando.", passos: [["Identificar", p(`Apenas em ${m(r`\sqrt{x-1} = 4`)} a incógnita está dentro da raiz.`)]], fim: "essa é a equação irracional." },
    { enun: `A solução de ${m(r`\sqrt{x-2} = 3`)} é`,
      alts: [m("7"), m("11"), m("13"), m("25"), m("83")], certa: "B",
      retorno: ["Confira o sinal ao isolar x.", null, "Substitua esse valor na equação.", "Substitua esse valor na equação.", "Confira qual membro foi elevado ao quadrado."],
      dicas: ["Eleve os dois membros ao quadrado.", "O quadrado de 3 é 9.", "Depois, isole x e verifique."],
      intro: "Elevamos ao quadrado.", passos: [["Calcular", al([["x-2", "9"], ["x", "11"]])], ["Verificar", al([[q("11-2"), "3"]])]], fim: "a solução é 11." },
    { enun: `O conjunto solução de ${m(r`\sqrt{x} = x-2`)} é`,
      alts: [m(r`\varnothing`), m("\\{1\\}"), m("\\{2\\}"), m("\\{1,\\ 4\\}"), m("\\{4\\}")], certa: "E",
      retorno: ["Um dos valores encontrados é solução.", "Substitua esse valor na equação original.", "Substitua esse valor na equação original.", "Falta verificar cada valor na equação original.", null],
      dicas: ["Eleve ao quadrado.", "Você obtém x ao quadrado, menos 5x, mais 4, igual a zero.", "Substitua cada valor na equação original."],
      intro: `Elevamos ao quadrado e obtemos ${m("x^{2}-5x+4 = 0")}.`, passos: [...bhaskara(1, -5, 4), ["Verificar os valores", p(`Para ${m("x = 4")}, os dois membros valem 2. Para ${m("x = 1")}, temos 1 no primeiro membro e −1 no segundo.`)]], fim: `${S("4")}.` },
    { enun: `O conjunto solução de ${m(r`\sqrt{x^{2}+9} = 5`)} é`,
      alts: [m("\\{-4,\\ 4\\}"), m("\\{4\\}"), m("\\{16\\}"), m("\\{-16,\\ 16\\}"), m(r`\varnothing`)], certa: "A",
      retorno: [null, "Há outro número com o mesmo quadrado.", "Esse é o valor de x ao quadrado.", "Esses são opostos do valor de x ao quadrado. Falta resolver em x.", "Há valores que satisfazem a equação."],
      dicas: ["Eleve ao quadrado.", "Você obtém x ao quadrado igual a 16.", "Use o módulo e verifique."],
      intro: "Elevamos ao quadrado.", passos: [["Calcular", al([["x^{2}+9", "25"], ["x^{2}", "16"], ["|x|", "4"], ["x", r`\pm 4`]])], ["Verificar", p("Os dois valores satisfazem a equação.")]], fim: `${S("-4,\\ 4")}.` },
    { enun: `A soma das soluções de ${m(r`\sqrt{5x-4} = x`)} é`,
      alts: ["1", "4", "5", "6", "9"], certa: "C",
      retorno: ["Essa é apenas uma das soluções.", "Essa é apenas uma das soluções.", null, "Confira os valores na equação original.", "Confira a soma dos valores encontrados."],
      dicas: ["Eleve ao quadrado.", "Você obtém x ao quadrado, menos 5x, mais 4, igual a zero.", "Verifique os dois valores antes de somar."],
      intro: `Elevamos ao quadrado e obtemos ${m("x^{2}-5x+4 = 0")}.`, passos: [...bhaskara(1, -5, 4), ["Verificar e somar", p("Os valores 4 e 1 satisfazem a equação. A soma é 5.")]], fim: "a soma é 5." },
    { enun: `<b class="lab">Desafio.</b> O conjunto solução de ${m(r`x-\sqrt{25-x^{2}} = 1`)} é`,
      alts: [m("\\{-3\\}"), m("\\{4\\}"), m("\\{-3,\\ 4\\}"), m("\\{3\\}"), m(r`\varnothing`)], certa: "B",
      retorno: ["Substitua esse valor na equação original.", null, "Falta verificar cada valor na equação original.", "Substitua esse valor na equação original.", "Um dos valores encontrados é solução."],
      dicas: ["Isole a raiz.", "A raiz é igual a x menos 1.", "Eleve ao quadrado e, no final, verifique cada valor."],
      intro: "Isolamos a raiz.",
      passos: [["Elevar ao quadrado", al([[q("25-x^{2}"), "x-1"], ["25-x^{2}", "x^{2}-2x+1"], ["0", "2x^{2}-2x-24"], ["0", "x^{2}-x-12"]])], ...bhaskara(1, -1, -12), ["Verificar os valores", p(`Para ${m("x = 4")}, obtemos ${m("4-3 = 1")}. Para ${m("x = -3")}, obtemos ${m("-3-4 = -7")}.`)]],
      fim: `${S("4")}.` },
  ],
};
