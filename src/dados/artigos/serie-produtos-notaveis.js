module.exports = {
  slug: "produtos-notaveis", nome: "Produtos notáveis", area: "Álgebra",
  abertura: "Os produtos notáveis são identidades que aparecem o tempo todo em álgebra. Cada uma tem o seu post, com a definição, exemplos e exercícios.",
  posts: ["propriedade-distributiva", "quadrado-da-soma", "quadrado-da-diferenca", "produto-da-soma-pela-diferenca", "cubo-da-soma", "cubo-da-diferenca", "binomios-com-termo-comum"].map((s) => require("./" + s)),
};
