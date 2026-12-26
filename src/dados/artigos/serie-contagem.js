module.exports = {
  slug: "analise-combinatoria", nome: "Contagem", area: "Números e contagem",
  abertura: "Como contar possibilidades sem escrever todas.",
  posts: ["principio-aditivo-e-principio-multiplicativo", "fatorial", "permutacao-simples", "permutacao-com-repeticao", "permutacao-circular", "arranjo-simples", "combinacao-simples"].map((s) => require("./" + s)),
};
