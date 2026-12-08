# Guia: trabalhar com duas contas do Claude no mesmo computador

Objetivo: as duas contas fazem tudo (skills, banco de questões, posts, publicação no site) e **uma alteração feita em uma conta vale para a outra**.

## Princípio: uma fonte da verdade, duas contas só leem

Skills enviadas pelo claude.ai ficam presas a cada conta e **não se sincronizam sozinhas**. Então:

1. **Skills ficam em uma pasta do computador** (a mesma para as duas contas).
2. Em cada conta existe só uma **skill "ponteiro"** curta: "leia e siga `~/Claude-Compartilhado/skills/<nome>/SKILL.md`".
3. Você edita o arquivo da pasta (por qualquer conta) e as duas contas passam a usar a versão nova. Não há download nem reenvio.

O que já mora na nuvem e não precisa de cópia:
- **Banco de questões** e **site**: repositórios no GitHub (`mariojonas27math/banco-de-questoes` e `mariojonas27math/site-profmariojonas`). As duas contas usam os mesmos repositórios.
- **Publicação**: GitHub → Cloudflare publica sozinho a cada `push` na `main`.

## Passo a passo (faça na ordem, na conta nova)

### A. Pasta compartilhada (uma vez só)
1. No Mac, crie `~/Claude-Compartilhado/` com as subpastas `skills/`, `posts-ideias/` e `modelos/`.
2. Em **cada conta**, no Claude Desktop, adicione essa pasta como pasta conectada (menu **+** → **Adicionar pasta**).

### B. Conectar o GitHub na conta nova
1. claude.ai → Configurações → **Conectores** → GitHub → conectar com a **mesma conta do GitHub** (mariojonas27math).
2. No GitHub → Settings → Applications → **Claude** → Configure: confirme acesso aos dois repositórios (o do site e o do banco).
3. Teste: peça à conta nova "liste os repositórios mariojonas27math".

### C. Skills: copiar uma vez, depois só editar na pasta
1. Na conta atual, peça: "copie o texto de todas as minhas skills (design-web-educacional, resolucao-exercicios, base-questoes-mj, teoria-matematica, banco-de-questoes, bancas…) para `~/Claude-Compartilhado/skills/<nome>/SKILL.md`".
2. Em cada conta, crie para cada skill um ponteiro de 3 linhas (a conta pode gerar isso para você):
   ```
   ---
   name: <nome-da-skill>
   description: <mesma descrição da skill original>
   ---
   Leia ~/Claude-Compartilhado/skills/<nome-da-skill>/SKILL.md e siga tudo o que está lá.
   ```
3. Regra de ouro: **só edite o SKILL.md da pasta**, nunca o ponteiro.

### D. Skill nova: criação de post
Guarde em `~/Claude-Compartilhado/skills/criar-post-blog/SKILL.md` (modelo no fim deste guia). Você manda a ideia em Word, a skill lê, escreve o post no molde do Pitágoras, gera o PDF e publica.

### E. Central de IA (GPT)
Mesmo princípio: a central grava as teorias do banco em `~/Claude-Compartilhado/` (ou direto no repositório do banco). Qualquer conta lê de lá. Não copie e cole entre contas.

### F. Regras para não dar conflito
- Uma conta por vez no mesmo repositório. Antes de começar, a conta faz `git pull`; ao terminar, `commit` + `push`.
- Se pedir para as duas contas trabalharem ao mesmo tempo, em arquivos diferentes (um post cada).

## Como criar um post (para qualquer conta)
1. `git pull` no repositório do site; `npm install` (primeira vez).
2. Copiar `src/posts/teorema-de-pitagoras/` para `src/posts/<novo-slug>/` e trocar o conteúdo, mantendo a estrutura: faixa do título → `<div class="pg-cols">` (CSS em duas colunas, seções 1 a 5 e "Fique atento") → exercício interativo → "Agora é com você" (5 questões) → "Indo além" → botão PDF → chamada para o Estuda. Os posts são gerados por `tools/gerador-post/`: `lib.py` (figuras e cartões de exercício, compartilhados), `gen.py` + `post.tpl.html` (Pitágoras) e `gen_ternas.py` + `ternas.tpl.html` (Ternas pitagóricas, com tabelas `.tabela` e simulador `simulador-ternas.js`): para um post novo, copie essa pasta, troque o texto, as figuras e as questões e rode `python3 gen.py`. Scripts no fim da página: `/assets/katex/katex.min.js`, `/assets/simulador.js` (só se o post tiver simulador) e `/assets/exercicio.js`.
3. Incluir o card do post em `src/index.html`.
4. `node build.js && python3 tools/gerar_pdf.py <novo-slug> && node build.js`.
5. Conferir o PDF (hoje 5 páginas) e `git add`, `commit`, `push`.

## Decisões de conteúdo já tomadas
- Título formal e direto (ex.: "Teorema de Pitágoras"), com uma frase de apoio embaixo. O gancho de pergunta foi descartado pelo professor.
- Exemplos: rótulo só "Exemplo 1", "Exemplo 2". O enunciado já diz o que se pede.
- Rigor: ao tirar raiz de `x² = k`, mostrar `√(x²) = √k`, `|x| = n`, `x = −n ou x = n`, e depois discutir o domínio (medida → positivo).
- Cada post tem uma **dica** que puxa outro post (ex.: diferença de quadrados → post de produtos notáveis). Só vira link quando o post de destino existir.
- Layout do PDF: duas colunas por CSS (`.pg-cols`); a coluna esquerda lê-se inteira, depois a direita. Questões em cartões (enunciado à esquerda, resolução à direita).
- Letras: hipotenusa `a`, catetos `b` e `c` (ângulo reto em A; a = BC, b = AC, c = AB).
- Exercícios sempre de múltipla escolha, com 3 dicas, tutor por alternativa errada e resolução (I, II, III, "Resposta: ... (alternativa X)").
- Sem indicação de ano/série nos posts.
- Figuras (padrão aprovado): SVG gerado por código com medidas conferidas; triângulos com fundo azul-claro (#DCEBFA) e escala automática; rótulos de 28 a 30 px; hipotenusa em traço grosso com a letra `a`; ângulo reto com quadradinho e ponto; cenas (escada, poste) com cotas (setas nas duas pontas e traços de chamada, texto girado na cota inclinada) e "Parede", "Poste", "Chão" escritos. Funções `dim`, `canto`, `cena`, `tri`, `tri_rot` em `tools/gerador-post/gen.py`.
- Texto justificado (telas ≥ 640 px e PDF), incluindo questões e resoluções; equações no meio do texto nunca quebram.
- Tabelas: sempre `<div class="tabela"><table>` (cabeçalho manteiga, linhas com fio, centralizada, espaço lateral generoso; `td.ok` verde e `td.nao` pêssego para classificações). Conferir no celular e no PDF antes de publicar.
- Antes de publicar, conferir que nenhuma figura corta rótulos nem bordas (checagem do getBBox contra o viewBox no navegador).
- Simulador interativo quando fizer sentido (Pitágoras tem um: `src/assets/simulador.js`).
- Layout, cores e fontes do site estão aprovados (modelo Ilustrada 3). Não mudar.

## Gerador genérico (08/12/2026)
Posts novos NÃO precisam mais de um gen_<post>.py. O ChatGPT entrega um .md (formato em docs/FORMATO-POST-MD.md, prompt em docs/PROMPT-CHATGPT-POSTS.md). Rode `python3 tools/gerador-post/gerar.py <arquivo.md>` e depois `tools/gerador-post/construir.sh <slug>` (build, PDF e verificações). Figuras fora do catálogo (tri, cena, quad-soma, quad-dif, quad-reorg) aparecem como FIGURA PENDENTE e são desenhadas por código em lib.py/figuras.py. Os geradores antigos (gen.py, gen_ternas.py, gen_produtos.py) ficam como referência de posts já publicados.
