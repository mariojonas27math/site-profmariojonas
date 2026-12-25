module.exports = {
  slug: "triangulo-retangulo", nome: "Triângulo retângulo", area: "Geometria",
  abertura: "O Teorema de Pitágoras e as ternas pitagóricas, um post para cada assunto.",
  posts: ["teorema-de-pitagoras", "ternas-pitagoricas"].map((s) => require("./" + s)),
};
