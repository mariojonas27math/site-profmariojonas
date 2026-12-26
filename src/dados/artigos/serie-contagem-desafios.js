module.exports = {
  slug: "contagem-desafios", nome: "Contagem: desafios", area: "Números e contagem",
  abertura: "Problemas de contagem que pedem uma boa construção antes da conta.",
  posts: ["posicao-de-um-anagrama", "soma-dos-numeros-formados", "solucoes-inteiras-de-equacoes", "inclusao-e-exclusao", "permutacao-caotica", "casa-dos-pombos", "problemas-desafiadores"].map((s) => require("./" + s)),
};
