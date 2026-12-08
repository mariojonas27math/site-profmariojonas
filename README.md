# site-profmariojonas

Blog do Prof. Mário Jonas (profmariojonas.com.br). Site estático: posts em `src/`, matemática com KaTeX renderizada na montagem.

- Montar: `npm install && node build.js` (gera `dist/`)
- Cloudflare Pages: comando de build `npm install && node build.js`, pasta de saída `dist`
- Novo post: copie `src/posts/teorema-de-pitagoras/` e edite; use `\( ... \)` e `\[ ... \]` para fórmulas.

## PDF de cada post
O botão "Baixar este post em PDF" baixa um arquivo pronto (A4, layout em `src/assets/print.css`).
Para gerar/atualizar o PDF de um post (precisa de Python + Playwright, rode no computador, não na Cloudflare):

    node build.js && python3 tools/gerar_pdf.py <pasta-do-post>

O PDF é salvo em `src/posts/<pasta>/<pasta>.pdf`; faça commit dele junto com o post.
O texto das seções 1 a 5 fica dentro de `<div class="pg-cols">` (veja o post de Pitágoras e `tools/gerador-post/`) para o PDF ficar em duas colunas.
