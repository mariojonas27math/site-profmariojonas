# Gera src/posts/produtos-notaveis/index.html. Rode a partir da raiz do repositório:
#   python3 tools/gerador-post/gen_produtos.py
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *
ALTS1.clear(); ALTS1.add("q10")

# ---------- figuras de áreas ----------
def caixa(x,y,w,h,fill,rotulo,size=24,dash=False,color="#2B59C3"):
    d=' stroke-dasharray="7 6"' if dash else ''
    b='<rect x="%s" y="%s" width="%s" height="%s" fill="%s"%s/>'%(x,y,w,h,fill,d)
    if rotulo: b+=txt(round(x+w/2,1),round(y+h/2+size*0.32,1),rotulo,size,color)
    return b
def lab(x,y,s,size=24,anchor="middle"): return txt(x,y,s,size,INK,"Lexend",anchor).replace('font-family="Lexend"','font-family="Lexend" font-style="normal"')
def italico(x,y,s,size=26,anchor="middle"): return txt(x,y,s,size,"#2B59C3","Caveat",anchor)
def fig_quad_soma(la="a",lb="b",A=130,B=70,ra=None,rb=None,rab=None,sz=26,label=None):
    ra=ra or la+"²"; rb=rb or lb+"²"; rab=rab or la+lb
    x0,y0=70,48
    b=caixa(x0,y0,A,B,"#FCE3D3",rab,sz)+caixa(x0+A,y0,B,B,"#DDF1E6",rb,sz)
    b+=caixa(x0,y0+B,A,A,"#FFF1C9",ra,sz)+caixa(x0+A,y0+B,B,A,"#FCE3D3",rab,sz)
    b+='<path d="M%s %s h%s v%s h-%s Z" fill="none"/>'%(x0,y0,A+B,A+B,A+B)
    b+='<path d="M%s %s v%s M%s %s h%s" stroke-width="2"/>'%(x0+A,y0,A+B,x0,y0+B,A+B)
    b+=italico(x0+A/2,y0-12,la)+italico(x0+A+B/2,y0-12,lb)
    b+=italico(x0-14,y0+B/2+9,lb,anchor="end")+italico(x0-14,y0+B+A/2+9,la,anchor="end")
    return svg("0 0 %d %d"%(x0+A+B+30,y0+A+B+22),b,label or "Quadrado de lado %s + %s dividido em dois quadrados e dois retângulos"%(la,lb))
fig_qs=fig_quad_soma()
fig_terreno=fig_quad_soma("x","3",A=130,B=60,ra="x²",rb="9",rab="3x",label="Quadrado de lado x + 3 dividido em um quadrado de lado x, dois retângulos de lados x e 3 e um quadrado de lado 3")
def fig_quad_dif():
    a,b=160,68; c=a-b; x0,y0=60,52
    f=caixa(x0,y0,c,b,"#FCE3D3","b(a−b)",22)+caixa(x0+c,y0,b,b,"#F6C3A0","b²",24)
    f+=caixa(x0,y0+b,c,c,"#DCEBFA","(a−b)²",22)+caixa(x0+c,y0+b,b,c,"#FCE3D3","b(a−b)",16)
    f+='<path d="M%s %s h%s v%s h-%s Z" fill="none"/><path d="M%s %s v%s M%s %s h%s" stroke-width="2"/>'%(x0,y0,a,a,a,x0+c,y0,a,x0,y0+b,a)
    f+=italico(x0+a/2,y0-12,"a")+italico(x0-14,y0+a/2+9,"a",anchor="end")
    f+=italico(x0+c/2,y0+a+28,"a − b")+italico(x0+c+b/2,y0+a+28,"b")
    ox=310
    f+='<path d="M246 %s H292"/><path d="M282 %s L292 %s L282 %s"/>'%(y0+a/2,y0+a/2-8,y0+a/2,y0+a/2+8)
    f+=caixa(ox,y0+b,c,c,"#DCEBFA","(a−b)²",22)+'<path d="M%s %s h%s v%s h-%s Z" fill="none"/>'%(ox,y0+b,c,c,c)
    f+=lab(ox+c/2,y0+b-14,"região restante",18)+italico(ox+c/2,y0+a+28,"a − b")
    return svg("0 0 460 %d"%(y0+a+44),f,"Quadrado de lado a com duas faixas de largura b retiradas: sobra um quadrado de lado a − b, e o quadrado de lado b nos cantos das faixas é descontado duas vezes")
fig_qd=fig_quad_dif()
def fig_sd():
    a,b=150,60; c=a-b; x0,y0=50,46
    f=caixa(x0,y0,c,b,"#FCE3D3","b(a−b)",20)+caixa(x0+c,y0,b,b,"#FFFFFF","b²",24,dash=True,color="#4A5470")
    f+=caixa(x0,y0+b,a,c,"#DCEBFA","a(a−b)",24)
    f+='<path d="M%s %s h%s v%s h-%s Z" fill="none"/><path d="M%s %s h%s" stroke-width="2"/><path d="M%s %s v%s" stroke-width="2" stroke-dasharray="7 6"/>'%(x0,y0,a,a,a,x0,y0+b,a,x0+c,y0,b)
    f+=italico(x0+a/2,y0-12,"a")+italico(x0-14,y0+a/2+9,"a",anchor="end")
    f+=lab(x0+a/2,y0+a+30,"retiramos b²",20)
    f+='<path d="M222 %s H268"/><path d="M258 %s L268 %s L258 %s"/>'%(y0+b+c/2,y0+b+c/2-8,y0+b+c/2,y0+b+c/2+8)
    ox=290; oy=y0+b
    f+=caixa(ox,oy,a,c,"#DCEBFA","a(a−b)",24)+caixa(ox+a,oy,b,c,"#FCE3D3","b(a−b)",18)
    f+='<path d="M%s %s h%s v%s h-%s Z" fill="none"/><path d="M%s %s v%s" stroke-width="2"/>'%(ox,oy,a+b,c,a+b,ox+a,oy,c)
    f+=italico(ox+(a+b)/2,oy+c+30,"a + b")+italico(ox+a+b+16,oy+c/2+9,"a − b",anchor="start")
    f+=lab(ox+(a+b)/2,oy-14,"reorganizamos",20)
    return svg("0 0 620 %d"%(y0+a+52),f,"Quadrado de lado a com um quadrado de lado b retirado de um canto; as partes restantes se reorganizam em um retângulo de lados a + b e a − b")
fig_sdq=fig_sd()
fig_e9=fig_tri(20,99,"x","99 cm","101 cm",0,"Triângulo retângulo com hipotenusa de 101 cm, um cateto de 99 cm e o outro cateto x")
fig_q7=fig_tri(28,45,"y","45 cm","53 cm",0,"Triângulo retângulo com hipotenusa de 53 cm, um cateto de 45 cm e o outro cateto y")

# ---------- exercícios ----------
esc=card("ex-quadrado","B","Produtos notáveis",
 r"Desenvolva \((x + 5)^2\) e reduza os termos semelhantes.",None,
 [("A",r"\(x^2 + 25\)"),("B",r"\(x^2 + 10x + 25\)"),("C",r"\(x^2 + 5x + 25\)"),("D",r"\(x^2 + 10\)")],
 {"A":r"Como você chegou em \(x^2 + 25\)? Repare: \((x + 5)^2\) é \((x + 5)(x + 5)\). Quais produtos aparecem além de \(x \cdot x\) e \(5 \cdot 5\)?",
  "C":r"Como você chegou em \(5x\)? Ao multiplicar \((x + 5)(x + 5)\), o termo \(5x\) aparece duas vezes. Quanto dá a soma deles?",
  "D":r"Como você chegou em \(x^2 + 10\)? Calcule passo a passo \((x + 5)(x + 5)\), distribuindo cada termo do primeiro fator.",
  "B":r"Isso! Agora me diga: de onde vem o \(10x\)? A resolução está ao lado."},
 [r"Elevar ao quadrado é multiplicar a expressão por ela mesma: \((x + 5)(x + 5)\).",
  r"Use \((a + b)^2 = a^2 + 2ab + b^2\), com \(a = x\) e \(b = 5\).",
  r"Calcule \(x^2\), \(2 \cdot x \cdot 5\) e \(5^2\) e some os três termos."],
 passo("I",r"Identificamos \(a = x\) e \(b = 5\) no quadrado da soma, \((a + b)^2 = a^2 + 2ab + b^2\).")
 +passo("II","Substituímos:")
 +conta(r"\begin{aligned} (x + 5)^2 &= x^2 + 2 \cdot x \cdot 5 + 5^2 \\ &= x^2 + 10x + 25 \end{aligned}"),
 r"\((x + 5)^2 = x^2 + 10x + 25\) (alternativa B).")
def Q(n,certa,enun,fig,alts,tutor,dicas,res,resp):
    return card("q%d"%n,certa,"Questão %d"%n,enun,fig,alts,tutor,dicas,res,resp)
Q1=Q(1,"C",r"Desenvolva \((2x - 7)^2\) e reduza os termos semelhantes.",None,
 [("A",r"\(4x^2 - 49\)"),("B",r"\(4x^2 - 14x + 49\)"),("C",r"\(4x^2 - 28x + 49\)"),("D",r"\(2x^2 - 28x + 49\)")],
 {"A":r"Como você chegou em \(4x^2 - 49\)? Essa é a diferença de quadrados. Aqui os dois fatores são iguais, \((2x - 7)(2x - 7)\). O termo do meio some?",
  "B":r"Como você calculou o termo do meio? Lembre: é \(2ab\), com \(a = 2x\) e \(b = 7\). Não esqueça o fator 2.",
  "D":r"Como você calculou o primeiro termo? \((2x)^2 = 4x^2\): a potência vale para o 2 e para o \(x\).",
  "C":r"Isso! Agora me diga: por que o termo do meio é negativo e o último é positivo?"},
 [r"Use \((a - b)^2 = a^2 - 2ab + b^2\), com \(a = 2x\) e \(b = 7\).",
  r"Use parênteses: \((2x)^2\) e \(2 \cdot 2x \cdot 7\).",
  r"Calcule \(4x^2\), \(28x\) e \(49\), e escreva os sinais: \(+\), \(-\), \(+\)."],
 passo("I",r"No quadrado da diferença, \((a - b)^2 = a^2 - 2ab + b^2\), temos \(a = 2x\) e \(b = 7\).")
 +passo("II","Substituímos, usando parênteses:")
 +conta(r"\begin{aligned} (2x - 7)^2 &= (2x)^2 - 2 \cdot 2x \cdot 7 + 7^2 \\ &= 4x^2 - 28x + 49 \end{aligned}"),
 r"\((2x - 7)^2 = 4x^2 - 28x + 49\) (alternativa C).")
Q2=Q(2,"A",r"Efetue o produto \((4x + 3)(4x - 3)\).",None,
 [("A",r"\(16x^2 - 9\)"),("B",r"\(16x^2 + 9\)"),("C",r"\(16x^2 - 24x - 9\)"),("D",r"\(4x^2 - 9\)")],
 {"B":r"Como você chegou em \(+9\)? No produto da soma pela diferença, o segundo termo é elevado ao quadrado, mas aparece com sinal negativo.",
  "C":r"Como você chegou em \(-24x\)? Repare: \(+12x\) e \(-12x\) se anulam. Os termos mistos desaparecem.",
  "D":r"Como você chegou em \(4x^2\)? A potência vale para o 4 e para o \(x\): \((4x)^2 = 16x^2\).",
  "A":r"Isso! Agora me diga: por que os termos do meio se anulam?"},
 [r"Os fatores são \(a + b\) e \(a - b\), com \(a = 4x\) e \(b = 3\).",
  r"O resultado é a diferença de quadrados: \(a^2 - b^2\).",
  r"Calcule \((4x)^2\) e \(3^2\), e subtraia."],
 passo("I",r"É o produto da soma pela diferença, \((a + b)(a - b) = a^2 - b^2\), com \(a = 4x\) e \(b = 3\).")
 +passo("II","Substituímos:")
 +conta(r"\begin{aligned} (4x + 3)(4x - 3) &= (4x)^2 - 3^2 \\ &= 16x^2 - 9 \end{aligned}"),
 r"\((4x + 3)(4x - 3) = 16x^2 - 9\) (alternativa A).")
Q3=Q(3,"B",r"Desenvolva \((2x - 3)^3\).",None,
 [("A",r"\(8x^3 - 27\)"),("B",r"\(8x^3 - 36x^2 + 54x - 27\)"),("C",r"\(8x^3 - 36x^2 + 54x + 27\)"),("D",r"\(8x^3 - 18x^2 + 18x - 27\)")],
 {"A":r"Como você chegou em \(8x^3 - 27\)? Faltaram os termos do meio: \(3a^2b\) e \(3ab^2\).",
  "C":r"Como você escolheu o último sinal? No cubo da diferença os sinais se alternam: \(+,\ -,\ +,\ -\). O último termo é \(-b^3\).",
  "D":r"Como você calculou os termos do meio? Com \(a = 2x\), temos \(a^2 = 4x^2\) e \(b^2 = 9\). Refaça \(3a^2b\) e \(3ab^2\).",
  "B":r"Isso! Agora me diga: como os sinais se alternam no cubo da diferença?"},
 [r"Use \((a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3\), com \(a = 2x\) e \(b = 3\).",
  r"Calcule \(a^3 = 8x^3\) e \(b^3 = 27\). Depois \(3a^2b = 3 \cdot 4x^2 \cdot 3\).",
  r"\(3ab^2 = 3 \cdot 2x \cdot 9 = 54x\). Escreva os sinais: \(+,\ -,\ +,\ -\)."],
 passo("I",r"No cubo da diferença, \((a - b)^3 = a^3 - 3a^2b + 3ab^2 - b^3\), temos \(a = 2x\) e \(b = 3\).")
 +passo("II","Substituímos:")
 +conta(r"\begin{aligned} (2x - 3)^3 &= (2x)^3 - 3(2x)^2 \cdot 3 + 3 \cdot 2x \cdot 3^2 - 3^3 \\ &= 8x^3 - 36x^2 + 54x - 27 \end{aligned}"),
 r"\((2x - 3)^3 = 8x^3 - 36x^2 + 54x - 27\) (alternativa B).")
Q4=Q(4,"C",r"Simplifique a expressão \((x + 4)^2 - (x - 4)^2\).",None,
 [("A","0"),("B","32"),("C",r"\(16x\)"),("D",r"\(2x^2 + 32\)")],
 {"A":r"Como você chegou em 0? As duas expressões não são iguais: \((x + 4)^2\) e \((x - 4)^2\) têm termos do meio com sinais opostos.",
  "B":r"Como você chegou em 32? O que acontece com os termos em \(x\) dos dois quadrados?",
  "D":r"Como você chegou em \(2x^2\)? Ao subtrair, os termos \(x^2\) se anulam. Lembre de distribuir o sinal negativo.",
  "C":r"Isso! Agora me diga: dá para resolver também pela diferença de quadrados?"},
 [r"Desenvolva cada quadrado separadamente.",
  r"\((x + 4)^2 = x^2 + 8x + 16\) e \((x - 4)^2 = x^2 - 8x + 16\).",
  r"Subtraia, distribuindo o sinal negativo: \(x^2 + 8x + 16 - x^2 + 8x - 16\)."],
 passo("I","Desenvolvemos os dois quadrados e distribuímos o sinal negativo:")
 +conta(r"\begin{aligned} (x + 4)^2 - (x - 4)^2 &= x^2 + 8x + 16 - (x^2 - 8x + 16) \\ &= x^2 + 8x + 16 - x^2 + 8x - 16 \\ &= 16x \end{aligned}")
 +passo("II",r"Pela diferença de quadrados, também: \((x + 4 + x - 4)(x + 4 - x + 4) = 2x \cdot 8 = 16x\)."),
 r"a expressão simplificada é \(16x\) (alternativa C).")
Q5=Q(5,"C",r"Utilizando produtos notáveis, calcule \(102^2\).",None,
 [("A","10.004"),("B","10.204"),("C","10.404"),("D","10.400")],
 {"A":r"Como você chegou em 10.004? Isso é \(100^2 + 2^2\). Falta o termo do meio, \(2ab\).",
  "B":r"Como você calculou o termo do meio? É \(2 \cdot 100 \cdot 2 = 400\), com o fator 2.",
  "D":r"Como você chegou em 10.400? Somou o termo do meio, mas e o último termo, \(2^2\)?",
  "C":r"Isso! Agora me diga: por que escolher \(100 + 2\) facilita a conta?"},
 [r"Escreva 102 como uma soma fácil: \(100 + 2\).",
  r"Use \((a + b)^2 = a^2 + 2ab + b^2\), com \(a = 100\) e \(b = 2\).",
  r"Calcule \(100^2 = 10.000\), \(2 \cdot 100 \cdot 2 = 400\) e \(2^2 = 4\)."],
 passo("I",r"Escrevemos \(102 = 100 + 2\).")+passo("II","Aplicamos o quadrado da soma:")
 +conta(r"\begin{aligned} 102^2 &= (100 + 2)^2 \\ &= 100^2 + 2 \cdot 100 \cdot 2 + 2^2 \\ &= 10000 + 400 + 4 \\ &= 10404 \end{aligned}"),
 r"\(102^2 = 10.404\) (alternativa C).")
Q6=Q(6,"B",r"Um terreno quadrado tem lado de medida \((x + 3)\) m, com \(x > 0\). Qual polinômio representa a área do terreno, em metros quadrados?",fig_terreno,
 [("A",r"\(x^2 + 9\)"),("B",r"\(x^2 + 6x + 9\)"),("C",r"\(x^2 + 3x + 9\)"),("D",r"\(2x + 6\)")],
 {"A":r"Como você chegou em \(x^2 + 9\)? Olhe a figura: além dos quadrados de lados \(x\) e 3, há mais regiões. Quais?",
  "C":r"Como você chegou em \(3x\)? Na figura, quantos retângulos de lados \(x\) e 3 existem?",
  "D":r"Como você chegou em \(2x + 6\)? Esse é o perímetro dividido por 2, não a área. A área é lado vezes lado.",
  "B":r"Isso! Agora me diga: o que representa cada termo na figura?"},
 [r"A área de um quadrado é o lado ao quadrado: \((x + 3)^2\).",
  r"Use \((a + b)^2 = a^2 + 2ab + b^2\), com \(a = x\) e \(b = 3\).",
  r"Compare com a figura: um quadrado \(x \cdot x\), dois retângulos \(x \cdot 3\) e um quadrado \(3 \cdot 3\)."],
 passo("I",r"A área é \(A = (x + 3)^2\).")
 +conta(r"\begin{aligned} A &= x^2 + 2 \cdot x \cdot 3 + 3^2 \\ &= x^2 + 6x + 9 \end{aligned}")
 +passo("II",r"Na figura: um quadrado de lado \(x\) (área \(x^2\)), dois retângulos de lados \(x\) e 3 (área \(3x\) cada, total \(6x\)) e um quadrado de lado 3 (área 9)."),
 r"a área é \(x^2 + 6x + 9\) metros quadrados (alternativa B).")
Q7=Q(7,"D",r"A hipotenusa de um triângulo retângulo mede 53&nbsp;cm e um cateto mede 45&nbsp;cm. Determine a medida \(y\) do outro cateto, usando o produto da soma pela diferença.",fig_q7,
 [("A","8 cm"),("B","98 cm"),("C",r"\(\sqrt{4834}\) cm"),("D","28 cm")],
 {"A":r"Como você chegou em 8? Esse é um dos fatores, \(53 - 45\). Falta multiplicar pelo outro e extrair a raiz.",
  "B":r"Como você chegou em 98? Esse é o fator \(53 + 45\). Falta multiplicar pelo outro fator e extrair a raiz.",
  "C":r"Como você chegou em \(\sqrt{4834}\)? Se somou \(53^2 + 45^2\), pense: 53 é cateto ou hipotenusa?",
  "D":r"Isso! Agora me diga: por que a diferença de quadrados evita calcular \(53^2\) e \(45^2\)?"},
 [r"A hipotenusa é 53: \(53^2 = 45^2 + y^2\).",
  r"Isole \(y^2 = 53^2 - 45^2\) e use a diferença de quadrados.",
  r"\(y^2 = (53 + 45)(53 - 45) = 98 \cdot 8\). Quanto vale \(y\)?"],
 passo("I",r"A hipotenusa é \(a = 53\), com \(b = 45\) e \(c = y\). Pelo teorema, \(53^2 = 45^2 + y^2\).")
 +passo("II",r"Isolamos \(y^2\) e usamos a diferença de quadrados:")
 +conta(r"\begin{aligned} y^2 &= 53^2 - 45^2 \\ &= (53 + 45)(53 - 45) \\ &= 98 \cdot 8 \\ &= 784 \\ \sqrt{y^2} &= \sqrt{784} \\ |y| &= 28 \\ y &= -28"+OU+r"y = 28 \end{aligned}")
 +passo("III",r"Como \(y\) é uma medida, \(y > 0\). Logo, \(y = 28\)."),
 r"o outro cateto mede 28&nbsp;cm (alternativa D).")
Q8=Q(8,"C",r"Desenvolva \((x + 8)(x - 5)\).",None,
 [("A",r"\(x^2 - 40\)"),("B",r"\(x^2 + 13x - 40\)"),("C",r"\(x^2 + 3x - 40\)"),("D",r"\(x^2 + 3x + 40\)")],
 {"A":r"Como você chegou em \(x^2 - 40\)? Esquecer o termo em \(x\) é comum. Qual é a soma \(p + q\)?",
  "B":r"Como você chegou em \(13x\)? O coeficiente é a soma \(p + q\), com \(p = 8\) e \(q = -5\).",
  "D":r"Como você chegou em \(+40\)? O termo independente é o produto \(pq = 8 \cdot (-5)\).",
  "C":r"Isso! Agora me diga: como você montou o coeficiente de \(x\)?"},
 [r"Use \((x + p)(x + q) = x^2 + (p + q)x + pq\), com \(p = 8\) e \(q = -5\).",
  r"Calcule \(p + q = 8 + (-5)\) e \(pq = 8 \cdot (-5)\).",
  r"Monte \(x^2 + (p + q)x + pq\)."],
 passo("I",r"Termo comum \(x\), com \(p = 8\) e \(q = -5\): \((x + p)(x + q) = x^2 + (p + q)x + pq\).")
 +conta(r"\begin{aligned} (x + 8)(x - 5) &= x^2 + (8 - 5)x + 8 \cdot (-5) \\ &= x^2 + 3x - 40 \end{aligned}"),
 r"\((x + 8)(x - 5) = x^2 + 3x - 40\) (alternativa C).")
Q9=Q(9,"B",r"Um estudante afirmou que \((a + b)^2 = a^2 + b^2\) para quaisquer números reais. Qual par \((a, b)\) é um contraexemplo dessa afirmação?",None,
 [("A","(0, 5)"),("B","(1, 1)"),("C","(3, 0)"),("D","(0, 0)")],
 {"A":r"Como você verificou? Com \(a = 0\) e \(b = 5\): \((0 + 5)^2 = 25\) e \(0^2 + 5^2 = 25\). Os valores são iguais, então o par não contradiz a afirmação.",
  "C":r"Como você verificou? Com \(a = 3\) e \(b = 0\): \((3 + 0)^2 = 9\) e \(3^2 + 0^2 = 9\). Os valores são iguais.",
  "D":r"Como você verificou? Com \(a = b = 0\), os dois lados valem 0. O par não contradiz a afirmação.",
  "B":r"Isso! Agora me diga: em quais casos a igualdade é verdadeira?"},
 [r"Um contraexemplo é um par para o qual os dois lados da igualdade são diferentes.",
  r"Calcule \((a + b)^2\) e \(a^2 + b^2\) para cada par.",
  r"Lembre que \((a + b)^2 = a^2 + 2ab + b^2\). Quando o termo \(2ab\) muda o resultado?"],
 passo("I",r"Para \(a = 1\) e \(b = 1\): \((1 + 1)^2 = 4\), mas \(1^2 + 1^2 = 2\). Como \(4 \neq 2\), o par é um contraexemplo.")
 +passo("II",r"Em geral, \((a + b)^2 = a^2 + 2ab + b^2\). A igualdade \((a + b)^2 = a^2 + b^2\) equivale a \(2ab = 0\), isto é, a \(a = 0\) ou \(b = 0\). Por isso os pares (0, 5), (3, 0) e (0, 0) não são contraexemplos."),
 r"o contraexemplo é \((1, 1)\) (alternativa B).")
Q10=Q(10,"D",r"<strong>Desafio.</strong> Qual é o desenvolvimento de \((a + b + c)^2\)?",None,
 [("A",r"\(a^2 + b^2 + c^2\)"),("B",r"\(a^2 + b^2 + c^2 + ab + ac + bc\)"),("C",r"\(a^2 + b^2 + c^2 + 2abc\)"),("D",r"\(a^2 + b^2 + c^2 + 2ab + 2ac + 2bc\)")],
 {"A":r"Como você chegou nele? Isso omite todos os termos mistos. Lembre que \((a + b)^2\) tem o termo \(2ab\).",
  "B":r"Como você chegou nele? Os termos mistos aparecem duas vezes cada, como em \(2ab\).",
  "C":r"Como você chegou nele? Não há termo com os três fatores. Os termos mistos envolvem apenas dois fatores.",
  "D":r"Isso! Agora me diga: como agrupar os termos para demonstrar?"},
 [r"Agrupe dois termos: \((a + b + c)^2 = [(a + b) + c]^2\).",
  r"Use o quadrado da soma duas vezes: \([(a + b) + c]^2 = (a + b)^2 + 2(a + b)c + c^2\).",
  r"Desenvolva \((a + b)^2\) e distribua \(2(a + b)c\)."],
 passo("I",r"Agrupamos os dois primeiros termos e usamos o quadrado da soma:")
 +conta(r"\begin{aligned} (a + b + c)^2 &= [(a + b) + c]^2 \\ &= (a + b)^2 + 2(a + b)c + c^2 \\ &= a^2 + 2ab + b^2 + 2ac + 2bc + c^2 \\ &= a^2 + b^2 + c^2 + 2ab + 2ac + 2bc \end{aligned}")
 +passo("II",r"A identidade vale para quaisquer números reais \(a\), \(b\) e \(c\)."),
 r"\((a + b + c)^2 = a^2 + b^2 + c^2 + 2ab + 2ac + 2bc\) (alternativa D).")

html=open('tools/gerador-post/produtos.tpl.html',encoding='utf-8').read()
subs={"@@QS@@":fig_qs,"@@QD@@":fig_qd,"@@SD@@":fig_sdq,"@@E9@@":fig_e9,"@@ESC@@":esc,"@@Q@@":Q1+Q2+Q3+Q4+Q5+Q6+Q7+Q8+Q9+Q10}
for k,v in subs.items():
    assert k in html,k
    html=html.replace(k,v)
os.makedirs('src/posts/produtos-notaveis',exist_ok=True)
open('src/posts/produtos-notaveis/index.html','w',encoding='utf-8').write(html)
print("ok",len(html))
