# site-profmariojonas

Blog do Prof. Mário Jonas (profmariojonas.com.br). Site estático: posts em `src/`, matemática com KaTeX renderizada na montagem.

- Montar: `npm install && node build.js` (gera `dist/`)
- Cloudflare Pages: comando de build `npm install && node build.js`, pasta de saída `dist`
- Novo post: copie `src/posts/teorema-de-pitagoras/` e edite; use `\( ... \)` e `\[ ... \]` para fórmulas.

## Artigos em folha única
Um assunto por página. O texto fica em `src/dados/artigos/<post>.js`, a ordem da série em `serie-*.js`,
o molde em `lib/artigo.js` e as figuras (preto e branco) em `src/assets/fig/`. Os posts em `src/posts/` ainda
usam o formato antigo e serão migrados aos poucos.

## PDF
O site não oferece mais PDF para baixar. Os arquivos antigos estão em `arquivo-pdf/` (fora do que vai para o ar).

## Provas resolvidas e banco de questões

O enunciado, as alternativas, o gabarito, a resolução e as figuras das provas saem do banco de questões.
**Sempre que o banco mudar**, atualize o site: `python3 tools/sincronizar_banco.py`, depois `node build.js`,
confira as páginas e faça commit e push. Não edite `src/dados/enem-2026.json` à mão.
