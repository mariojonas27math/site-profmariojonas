module.exports = {
  slug: "fatoracao-de-expressoes-algebricas", nome: "Fatoração", area: "Álgebra",
  abertura: "Fatorar é escrever uma expressão como um produto. Cada caso tem o seu post, com a definição, exemplos e exercícios.",
  posts: ["fator-comum-em-evidencia", "fatoracao-por-agrupamento", "fatoracao-por-diferenca-de-quadrados", "trinomio-quadrado-perfeito", "trinomio-soma-e-produto", "fatoracao-por-soma-e-diferenca-de-cubos", "fatoracao-casos-combinados"].map((s) => require("./" + s)),
};
