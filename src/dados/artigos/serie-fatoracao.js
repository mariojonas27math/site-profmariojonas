module.exports = {
  slug: "fatoracao-de-expressoes-algebricas", nome: "Fatoração", area: "Álgebra",
  abertura: "Fatorar é escrever uma expressão como um produto. Cada caso tem o seu post, com a definição, exemplos e exercícios.",
  // enquanto a série não está completa, o post antigo continua no endereço da série
  parcial: true,
  posts: ["fator-comum-em-evidencia", "fatoracao-por-agrupamento", "fatoracao-por-diferenca-de-quadrados", "trinomio-quadrado-perfeito", "trinomio-soma-e-produto", "fatoracao-por-soma-e-diferenca-de-cubos"].map((s) => require("./" + s)),
};
