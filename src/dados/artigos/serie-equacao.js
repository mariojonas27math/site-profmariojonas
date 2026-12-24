module.exports = {
  slug: "equacoes-do-segundo-grau-por-fatoracao", nome: "Equações do 2º grau", area: "Álgebra",
  abertura: "Cada post trata de uma ideia sobre as equações do 2º grau, com exemplos e exercícios.",
  // enquanto a série não está completa, o post antigo continua no endereço da série
  parcial: true,
  posts: ["equacao-do-segundo-grau-o-que-e", "equacao-do-segundo-grau-sem-termo-em-x", "equacao-do-segundo-grau-sem-termo-independente", "equacao-do-segundo-grau-completar-quadrados", "equacao-do-segundo-grau-formula-de-bhaskara", "equacao-do-segundo-grau-discriminante", "equacao-do-segundo-grau-soma-e-produto", "equacao-do-segundo-grau-forma-fatorada", "equacao-do-segundo-grau-atalhos", "equacao-do-segundo-grau-po-shen-loh", "equacao-do-segundo-grau-biquadradas", "equacao-do-segundo-grau-fracionarias", "equacao-do-segundo-grau-irracionais", "equacao-do-segundo-grau-problemas"].map((s) => require("./" + s)),
};
