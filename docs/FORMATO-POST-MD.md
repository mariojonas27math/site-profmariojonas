# Formato do post em Markdown (.md)

É o formato que o ChatGPT entrega e que o gerador (`tools/gerador-post/gerar.py`) lê. Exemplo completo e testado: `tools/gerador-post/exemplos/exemplo.md`.

## Cabeçalho (front matter)
```
---
slug: produtos-notaveis          (minúsculas, hífens, sem acento)
titulo: Produtos notáveis
apoio: Uma linha formal de apoio.
area: Álgebra                    (aparece na trilha e no cartão da home)
etiquetas: Teoria e exercícios | Geometria
resumo: Frase do cartão da home.
descricao: (opcional) meta description; padrão = resumo
minutos: 16
cor: menta | manteiga | pessego   (cor do cartão)
icone: triangulo | quadrados | grafico | mais
meta: Teoria · exercícios com dicas   (opcional)
proximo: Nome do próximo estudo
proximo_slug: slug-do-proximo    (opcional; se a pasta existir vira link, senão "em breve")
treinar: álgebra                 (frase "questões de ___ no Estuda")
simulador: simulador-x.js        (opcional; script já existente em src/assets)
---
```

## Corpo
- `## 1. Título` seção (numerada à mão). `### Subtítulo`.
- Matemática em LaTeX: `$x^2$` no texto; `$$ ... $$` em destaque (pode ter `\begin{aligned} ... \end{aligned}`). Menos verdadeiro, `\cdot`, `\sqrt{}` etc.
- `**negrito**`, `*itálico*`, listas com `- `, tabelas com `| a | b |` (célula `Primitiva {ok}` ou `Não primitiva {nao}` pinta de verde ou pêssego).
- Blocos: `::: definicao Rótulo`, `::: exemplo 1` (1º parágrafo = enunciado; linha `Resposta: ...` fecha), `::: cuidado Fique atento!`, `::: dica Título`, todos terminados por `:::`.
- Figuras: linha `@figura tipo chave=valor ... alt="descrição"`:
  - `tri v=5 h=12 lv="5 cm" lh="12 cm" lhyp=x` (v = cateto vertical, h = horizontal)
  - `cena tipo=escada|poste h=4 f=3 k=40 lh=h lf="3 m" lhip="5 m"`
  - `quad-soma la=a lb=b` (e A, B, ra, rb, rab), `quad-dif`, `quad-reorg`
  - Qualquer outra coisa vira "FIGURA PENDENTE": o Claude desenha por código (lib.py) antes de publicar.
- Marcas de seção final (cada uma em linha própria): `@@tente Título`, `@@questoes Título`, `@@alem Título`.

## Questões (dentro de @@tente e @@questoes)
```
::: questao B "Questão 1"      (letra certa e etiqueta)
Enunciado...
@figura ...                     (opcional)
A) ...
B) ...
C) ...
D) ...
@dicas
- dica 1
- dica 2
- dica 3
@tutor
A: Como você chegou em ...?
C: Como você chegou em ...?
D: Como você chegou em ...?
B: Isso! Agora me diga: ...
@resolucao
I) passo
$$ contas $$
II) passo
@resposta
frase final (alternativa B).
:::
```
O gerador avisa se faltar alternativa, dica, mensagem do tutor, passo I), "(alternativa X)", se houver palavra proibida (grátis, doação, série, ano...), figura pendente ou gabarito concentrado em uma letra.

## Como publicar (passo a passo do Claude)
1. `python3 tools/gerador-post/gerar.py posts-ideias/<slug>.md` (corrigir avisos).
2. Conferir TODAS as contas com Python (sympy) e as medidas das figuras.
3. `tools/gerador-post/construir.sh <slug>`: build, PDF, build e verificações (LaTeX, figuras sem corte, celular sem rolagem lateral, tutor completo). Capturas em `/tmp/post-<slug>/`.
4. Olhar as capturas (desktop, celular, páginas do PDF). Ajustar e repetir.
5. `git add -A && git commit && git push origin main`. Mover o .md para `posts-ideias/publicados/`.
6. Ligar o post anterior ao novo (link "próximo estudo") e regenerar o PDF dele se mudar.
