# Ponto de partida (atualizado em 14/12/2026, noite)

Leia isto antes de mexer no site. Responder ao professor em português.

## Como trabalhar
- Não publicar nada sem o "pode" do professor. **Exceção autorizada:** quando as resoluções mudarem no banco,
  sincronizar, conferir e publicar o site sem perguntar de novo.
- Nunca pedir senha.
- Publicar = commit e push na `main` (a Cloudflare publica em 1 a 2 minutos). Depois, conferir no site no ar.
- O padrão visual vem do manual da marca. Prioridade: matemática correta e página bonita, limpa, sem amontoar.

## O que já está no ar
- Página inicial de notícias, blog por assunto, provas resolvidas (ENEM 2026, questões 136 a 180).
- Produtos notáveis em seis posts + página da série: quadrado da soma, quadrado da diferença, soma pela diferença,
  cubo da soma, cubo da diferença e Produto de Stevin (endereço `/posts/binomios-com-termo-comum/`).
- Sem botão de baixar PDF no site.

## Decisões sobre os posts
- Folha branca sobre fundo claro; definição, demonstração, interpretação geométrica, 2 exemplos, 5 exercícios.
- Alternativas **sempre na vertical**. Sem o título "Resolução" nem traço nos posts.
- Resolução no padrão da skill `resolucao-exercicios`.
- No celular o texto fica alinhado à esquerda; no computador, justificado.
- Fonte dos posts: `src/dados/artigos/`; estrutura em `lib/artigo.js`; estilo em `src/assets/artigo.css`.

## Provas e banco de questões
- Banco: repositório `banco-de-questoes`, `data/lotes/ENEM-2026-D2.json`.
- Atualizar o site: `git pull` nos dois repositórios, `python3 tools/sincronizar_banco.py`, `node build.js`,
  conferir as páginas no computador e no celular, commit e push.
- Outra prova no site: acrescentar em `PROVAS` no script e criar as páginas em `build.js`.
- A atualização ainda não é automática (precisaria de uma chave do GitHub criada pelo professor).
- Termo cancelado: o banco usa caixa (`\boxed`); o site troca por risco.

## Próximos passos
1. O professor analisa os seis posts e manda sugestões, **um post por vez** (estrutura, matemática e exemplos).
2. Depois, migrar os outros posts do blog para o mesmo layout, um a um, quando ele pedir.

## Pendências sem data
- Questão 159 do ENEM 2026 (anulada) ainda no formato antigo no banco.
- Exercícios dos posts são textos próprios: não mudam junto com o banco.
- Material pago em PDF (blocos temáticos): falta preço, forma de pagamento e conferir o uso de questões de vestibular.
- Motor de notícias (Claude Duet) e cadastro de newsletter.
