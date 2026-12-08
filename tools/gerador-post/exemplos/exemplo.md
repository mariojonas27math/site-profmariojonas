---
slug: teste-gerador
titulo: Fatoração por fator comum
apoio: Como colocar em evidência o fator que se repete em todos os termos.
area: Álgebra
etiquetas: Teoria e exercícios | Geometria
resumo: Fator comum em evidência, com demonstração, interpretação geométrica e questões com tutor.
minutos: 8
cor: manteiga
icone: quadrados
proximo: Fatoração por agrupamento
treinar: álgebra
---

## 1. O que é fatorar?

Fatorar é escrever uma soma como um produto. Pela propriedade distributiva, $a(b + c) = ab + ac$. Lida da direita para a esquerda, ela diz que o fator $a$, comum aos dois termos, pode ser colocado em evidência.

::: definicao Fator comum em evidência
Para quaisquer números reais $a$, $b$ e $c$: $ab + ac = a(b + c)$.
:::

::: exemplo 1
Fatore $6x^2 + 9x$.

**Resolução.** O maior fator numérico comum a 6 e 9 é 3, e a menor potência de $x$ é $x$. Então o fator comum é $3x$:

$$\begin{aligned} 6x^2 + 9x &= 3x \cdot 2x + 3x \cdot 3 \\ &= 3x(2x + 3) \end{aligned}$$

Resposta: $6x^2 + 9x = 3x(2x + 3)$.
:::


@figura quad-soma la=x lb=3 A=130 B=60 ra=x² rb=9 rab=3x alt="Quadrado de lado x + 3"

::: cuidado Fique atento!
**Não esqueça o 1.** Em $5x + 5$, o fator comum é 5 e sobra $1$: $5x + 5 = 5(x + 1)$.
:::

@@tente 2. Tente resolver

Escolha uma alternativa. Se errar, eu pergunto como você pensou. Se travar, peça uma dica.

::: questao B "Fator comum"
Fatore $4x^2 - 8x$.
A) $4(x^2 - 8x)$
B) $4x(x - 2)$
C) $x(4x - 8)$
D) $4x(x - 8)$
@dicas
- Procure o maior número que divide 4 e 8.
- Veja também qual a menor potência de $x$ nos dois termos.
- O fator comum é $4x$. Divida cada termo por ele.
@tutor
A: Como você chegou em $4(x^2 - 8x)$? Esse fator comum ainda pode crescer: há algo em comum também na parte da letra.
C: Como você chegou em $x(4x - 8)$? Ainda dá para colocar mais em evidência: dentro dos parênteses, 4 e 8 têm divisor comum.
D: Como você chegou em $4x(x - 8)$? Confira: $4x \cdot 8$ é igual ao termo $8x$ do enunciado?
B: Isso! Agora me diga: como você sabe que não dá para fatorar mais?
@resolucao
I) O maior divisor comum de 4 e 8 é 4, e a menor potência de $x$ é $x$. O fator comum é $4x$.
II) Dividimos cada termo por $4x$:
$$\begin{aligned} 4x^2 - 8x &= 4x \cdot x - 4x \cdot 2 \\ &= 4x(x - 2) \end{aligned}$$
@resposta
$4x^2 - 8x = 4x(x - 2)$ (alternativa B).
:::

@@questoes 3. Mais questões para praticar

Tente sem olhar a resolução.

::: questao C "Questão 1"
Fatore $10a + 15b$.
A) $10(a + 15b)$
B) $5(a + b)$
C) $5(2a + 3b)$
D) $25ab$
@dicas
- Qual o maior número que divide 10 e 15?
- Esse número é 5. Divida cada termo por ele.
- $10a \div 5 = 2a$. Falta dividir $15b$.
@tutor
A: Como você chegou em $10(a + 15b)$? Repare que 10 não divide 15b; o fator colocado em evidência precisa dividir os dois termos.
B: Como você chegou em $5(a + b)$? Multiplique de volta: $5a + 5b$ é igual a $10a + 15b$?
D: Como você chegou em $25ab$? Somar os coeficientes não é fatorar. Fatorar escreve a soma como produto.
C: Isso! Agora me diga: como conferir o resultado pela propriedade distributiva?
@resolucao
I) O maior divisor comum de 10 e 15 é 5.
II) Dividimos cada termo por 5:
$$10a + 15b = 5 \cdot 2a + 5 \cdot 3b = 5(2a + 3b)$$
@resposta
$10a + 15b = 5(2a + 3b)$ (alternativa C).
:::

@@alem Indo além

Quando nenhum fator é comum a todos os termos, como em $ax + ay + bx + by$, ainda é possível fatorar agrupando os termos.
