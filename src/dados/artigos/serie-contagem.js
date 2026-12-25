module.exports = {
  slug: "analise-combinatoria", nome: "Contagem", area: "Números e contagem",
  abertura: "Como contar possibilidades sem escrever todas.",
  posts: ["principio-aditivo-e-principio-multiplicativo"].map((s) => require("./" + s)),
};
