# Gera src/posts/ternas-pitagoricas/index.html. Rode a partir da raiz do repositório:
#   python3 tools/gerador-post/gen_ternas.py
import sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import *

ALTS1.clear(); ALTS1.add("q6")
# ---------- figuras ----------
def t_irr():  # triângulo 1,1,√2 e 3,4,5
    b=tri(40,150,90,90,"1","1","√2",26,marker=12)
    b+=tri(250,150,90,120,"3","4","5",26,marker=12)
    return svg("0 0 460 190",b,"Dois triângulos retângulos: um com catetos 1 e 1 e hipotenusa raiz de 2, outro com catetos 3 e 4 e hipotenusa 5")
fig_irr=t_irr()
fig_e1=fig_tri(5,12,"5","12","13",0,"Triângulo retângulo com catetos 5 e 12 e hipotenusa 13")
def t_rec():
    # esquerda: triângulo qualquer de lados b, c, a; direita: triângulo retângulo de catetos b, c e hipotenusa h
    P=[(40,160),(190,160),(110,45)]
    b='<path d="M%s %s L%s %s L%s %s Z" fill="#FFF1C9"/>'%(*P[0],*P[1],*P[2])
    b+=txt(62,95,"b",30)+txt(115,190,"c",30)+txt(170,95,"a",30)
    b+=txt(115,22,"lados b, c, a",20,"#4A5470","Atkinson Hyperlegible")
    b+=tri(270,160,105,150,"b","c","h",30,marker=14)
    b+=txt(345,22,"triângulo retângulo de catetos b e c",20,"#4A5470","Atkinson Hyperlegible")
    return svg("0 0 520 214",b,"À esquerda, um triângulo de lados b, c e a; à direita, um triângulo retângulo de catetos b e c e hipotenusa h")
fig_rec=t_rec()
def t_prop():
    b=tri(40,185,3*25,4*25,"3","4","5",26,marker=10)
    b+=tri(270,185,6*25,8*25,"6","8","10",26,marker=14)
    b+=txt(200,138,"× 2",30,INK,"Lexend")+'<path d="M170 152 H226"/><path d="M216 144 L226 152 L216 160"/>'
    return svg("0 0 520 235",b,"Triângulo de lados 3, 4 e 5 e, multiplicando por 2, triângulo de lados 6, 8 e 10")
fig_prop=t_prop()
def grade_ternas():
    lst=[(3,4,5),(5,12,13),(8,15,17),(7,24,25),(20,21,29),(9,40,41)]
    b=""
    cw,ch=190,130
    for i,(x,y,z) in enumerate(lst):
        r,c=divmod(i,3)
        sc=min(130/max(x,y), 84/min(x,y)) if False else min(120/y,80/x)
        w=y*sc; h=x*sc
        ox=c*cw+(cw-w)/2+14; base=r*(ch+30)+ch-14
        b+=tri(round(ox,1),round(base,1),h,w,str(x),str(y),str(z),24,marker=min(10,h*0.4,w*0.4))
    return svg("0 0 590 312",b,"Seis triângulos retângulos de lados inteiros: 3, 4, 5; 5, 12, 13; 8, 15, 17; 7, 24, 25; 20, 21, 29; 9, 40, 41")
fig_t6=grade_ternas()
fig_e5=fig_tri(18,24,"18 cm","24 cm","x",0,"Triângulo retângulo com catetos de 18 cm e 24 cm e hipotenusa x")
fig_e6=fig_tri(15,36,"15 cm","x","39 cm",0,"Triângulo retângulo com hipotenusa de 39 cm, um cateto de 15 cm e o outro cateto x")
def t_ret():
    x0,y0,w,h=70,20,240,180
    b='<path d="M%s %s H%s V%s H%s Z" fill="#DDF1E6"/>'%(x0,y0,x0+w,y0+h,x0)
    b+='<path d="M%s %s L%s %s" stroke-dasharray="9 7" stroke-width="3"/>'%(x0,y0+h,x0+w,y0)
    b+='<path d="M%s %s H%s V%s"/>'%(x0+w,y0+h-14,x0+w-14,y0+h)
    b+=txt(x0-12,y0+h/2+8,"30 m",26,anchor="end")+txt(x0+w/2,y0+h+30,"40 m",26)+txt(x0+w/2-14,y0+h/2-14,"d",30)
    return svg("0 0 360 245",b,"Terreno retangular de 30 m por 40 m com a diagonal d tracejada")
fig_e7=t_ret()
fig_alem=fig_tri(14,32.1,"14 cm","x","35 cm",0,"Triângulo retângulo com hipotenusa de 35 cm, um cateto de 14 cm e o outro cateto x")
fig_esc=svg("0 0 360 340",cena(24,10,6.6,"h","10 m","26 m","escada"),"Parede vertical, chão horizontal e uma escada de 26 m apoiada na parede, com a base a 10 m dela")
fig_q5=fig_tri(28,45,"28 cm","45 cm","x",0,"Triângulo retângulo com catetos de 28 cm e 45 cm e hipotenusa x")

# ---------- exercício "Tente resolver" ----------
esc=card("ex-escada","B","Ternas pitagóricas",
 r"Uma escada de 26&nbsp;m de comprimento está apoiada em uma parede vertical. Sua extremidade inferior está a 10&nbsp;m da parede, sobre um chão horizontal. A que altura \(h\) do chão a escada toca a parede?",
 fig_esc,[("A","16 m"),("B","24 m"),("C",r"\(\sqrt{776}\) m"),("D","36 m")],
 {"A":r"Como você chegou em 16&nbsp;m? Se foi \(26 - 10\), lembre: o teorema relaciona os <strong>quadrados</strong> dos lados.",
  "C":r"Como você chegou em \(\sqrt{776}\)? Se somou \(26^2 + 10^2\), pense: a escada é cateto ou hipotenusa?",
  "D":r"Como você chegou em 36&nbsp;m? Se somou \(26 + 10\), lembre que a soma dos lados não aparece no teorema.",
  "B":r"Isso! E repare: você conseguiu sem calcular \(26^2\)? A resolução mostra um caminho com a terna \((5, 12, 13)\)."},
 [r"A escada é a hipotenusa, pois fica oposta ao ângulo reto entre a parede e o chão.",
  r"Compare \(10\) e \(26\) com os números de uma terna conhecida. Eles são múltiplos de quais números?",
  r"\(10 = 5 \cdot 2\) e \(26 = 13 \cdot 2\). Multiplique a terna \((5, 12, 13)\) por 2."],
 passo("I",r"A escada é a hipotenusa: \(a = 26\), com \(c = 10\) e \(b = h\).")
 +passo("II",r"Observe que \(10 = 5 \cdot 2\) e \(26 = 13 \cdot 2\). Como \((5, 12, 13)\) é uma terna pitagórica, multiplicamos seus elementos por 2:")
 +conta(r"(5,\ 12,\ 13) \cdot 2 = (10,\ 24,\ 26)")
 +passo("III",r"Logo, \(h = 24\). Conferindo:")
 +conta(r"\begin{aligned} 10^2 + 24^2 &= 100 + 576 \\ &= 676 \\ &= 26^2 \end{aligned}"),
 r"a escada toca a parede a 24&nbsp;m de altura (alternativa B).")

# ---------- questões ----------
def Q(n,certa,enun,fig,alts,tutor,dicas,res,resp):
    return card("q%d"%n,certa,"Questão %d"%n,enun,fig,alts,tutor,dicas,res,resp)
def verif(x,y,z): return r"\begin{aligned} %d^2 + %d^2 &= %d + %d \\ &= %d \\ %d^2 &= %d \end{aligned}"%(x,y,x*x,y*y,x*x+y*y,z,z*z)
Q1=Q(1,"C",r"Qual das triplas abaixo \((b, c, a)\) é uma terna pitagórica?",None,
 [("A","(8, 12, 15)"),("B","(9, 12, 16)"),("C","(12, 35, 37)"),("D","(10, 24, 27)")],
 {"A":r"Como você verificou? Veja: \(8^2 + 12^2 = 208\), mas \(15^2 = 225\). Os valores são iguais?",
  "B":r"Como você verificou? Veja: \(9^2 + 12^2 = 225\), mas \(16^2 = 256\). Os valores são iguais?",
  "D":r"Como você verificou? Veja: \(10^2 + 24^2 = 676\), mas \(27^2 = 729\). Os valores são iguais?",
  "C":r"Isso! Agora me diga: por que o maior número deve ser testado como hipotenusa?"},
 [r"Em uma terna \((b, c, a)\), o último número é a hipotenusa, o maior.",
  r"Para cada tripla, calcule \(b^2 + c^2\) e compare com \(a^2\).",
  r"Teste uma tripla por vez. Só uma delas satisfaz a igualdade."],
 passo("I",r"Para cada tripla \((b, c, a)\), verificamos se \(b^2 + c^2 = a^2\).")
 +passo("II","As triplas A, B e D não satisfazem a igualdade:")
 +conta(r"\begin{aligned} 8^2 + 12^2 &= 208 \neq 225 = 15^2 \\ 9^2 + 12^2 &= 225 \neq 256 = 16^2 \\ 10^2 + 24^2 &= 676 \neq 729 = 27^2 \end{aligned}")
 +passo("III","A tripla C satisfaz:")+conta(verif(12,35,37)),
 r"a tripla \((12, 35, 37)\) é uma terna pitagórica (alternativa C).")
Q2=Q(2,"D",r"Qual das ternas pitagóricas abaixo é <strong>primitiva</strong>?",None,
 [("A","(9, 12, 15)"),("B","(21, 28, 35)"),("C","(16, 30, 34)"),("D","(20, 21, 29)")],
 {"A":r"Como você analisou? Os três números são divisíveis por 3: \(9 = 3 \cdot 3\), \(12 = 3 \cdot 4\), \(15 = 3 \cdot 5\). O MDC é 1?",
  "B":r"Como você analisou? Os três números são divisíveis por 7. O MDC é 1?",
  "C":r"Como você analisou? Os três números são pares, logo o MDC não é 1.",
  "D":r"Isso! Agora me diga: como você sabe que o MDC é 1?"},
 [r"Uma terna é primitiva quando o MDC dos três números é 1.",
  r"Procure um fator comum aos três números de cada terna. Os pares, por exemplo, têm fator 2.",
  r"Três das ternas são múltiplas de outra menor. Qual não é?"],
 passo("I",r"Uma terna é primitiva quando \(\mathrm{MDC}(b, c, a) = 1\). Calculando:")
 +conta(r"\begin{aligned} \mathrm{MDC}(9, 12, 15) &= 3 \\ \mathrm{MDC}(21, 28, 35) &= 7 \\ \mathrm{MDC}(16, 30, 34) &= 2 \\ \mathrm{MDC}(20, 21, 29) &= 1 \end{aligned}")
 +passo("II",r"Apenas \((20, 21, 29)\) tem MDC igual a 1. As demais são múltiplas de \((3, 4, 5)\), \((3, 4, 5)\) e \((8, 15, 17)\), respectivamente."),
 r"a terna primitiva é \((20, 21, 29)\) (alternativa D).")
Q3=Q(3,"A",r"Qual é a terna pitagórica primitiva que deu origem à terna \((45, 60, 75)\)?",None,
 [("A","(3, 4, 5)"),("B","(9, 12, 15)"),("C","(5, 12, 13)"),("D","(15, 20, 25)")],
 {"B":r"Como você chegou nela? Dividindo por 5 você obteve \((9, 12, 15)\), mas ainda dá para dividir. Ela é primitiva?",
  "D":r"Como você chegou nela? Dividindo por 3 você obteve \((15, 20, 25)\), mas ainda há fator comum. Ela é primitiva?",
  "C":r"Como você chegou nela? Confira: \(45\), \(60\) e \(75\) são múltiplos dos números de \((5, 12, 13)\) por um mesmo fator?",
  "A":r"Isso! Agora me diga: qual foi o fator pelo qual você dividiu?"},
 [r"A terna primitiva é obtida dividindo os três números pelo MDC.",
  r"Calcule \(\mathrm{MDC}(45, 60, 75)\).",
  r"O MDC é 15. Divida cada número por 15."],
 passo("I",r"Calculamos \(\mathrm{MDC}(45, 60, 75) = 15\).")
 +passo("II","Dividindo os três elementos por 15:")
 +conta(r"\left( \frac{45}{15},\ \frac{60}{15},\ \frac{75}{15} \right) = (3,\ 4,\ 5)"),
 r"a terna primitiva é \((3, 4, 5)\) (alternativa A).")
Q4=Q(4,"A",r"Utilizando a fórmula de Euclides, com \(m = 6\) e \(n = 5\), qual é a terna \((b, c, a)\) obtida?",None,
 [("A","(11, 60, 61)"),("B","(11, 30, 61)"),("C","(1, 60, 61)"),("D","(11, 60, 71)")],
 {"B":r"Como você calculou o segundo número? Lembre: \(c = 2mn\), com o fator 2.",
  "C":r"Como você calculou o primeiro número? \(m^2 - n^2\) é \(36 - 25\), e não \((m - n)^2\).",
  "D":r"Como você calculou o último número? A hipotenusa é \(a = m^2 + n^2\), não a soma dos catetos.",
  "A":r"Isso! Agora me diga: como conferir se a terna está correta?"},
 [r"A fórmula de Euclides é \(b = m^2 - n^2\), \(c = 2mn\) e \(a = m^2 + n^2\).",
  r"Substitua \(m = 6\) e \(n = 5\) em cada expressão.",
  r"Calcule \(36 - 25\), \(2 \cdot 6 \cdot 5\) e \(36 + 25\)."],
 passo("I",r"Substituímos \(m = 6\) e \(n = 5\):")
 +conta(r"\begin{aligned} b &= 6^2 - 5^2 = 36 - 25 = 11 \\ c &= 2 \cdot 6 \cdot 5 = 60 \\ a &= 6^2 + 5^2 = 36 + 25 = 61 \end{aligned}")
 +passo("II","Conferindo:")+conta(verif(11,60,61)),
 r"a terna é \((11, 60, 61)\) (alternativa A).")
Q5=Q(5,"B",r"Os catetos de um triângulo retângulo medem 28&nbsp;cm e 45&nbsp;cm. Determine a medida da hipotenusa.",fig_q5,
 [("A","17 cm"),("B","53 cm"),("C","73 cm"),("D","2.809 cm")],
 {"A":r"Como você chegou em 17? Se foi \(45 - 28\), lembre: no teorema entram os <strong>quadrados</strong> dos catetos.",
  "C":r"Como você chegou em 73? Se foi \(28 + 45\), lembre: o teorema soma os quadrados, \(28^2 + 45^2\).",
  "D":r"Como você chegou em 2.809? Esse é o valor de \(x^2\), não de \(x\). O que falta fazer?",
  "B":r"Isso! Agora me diga: por que \(x = -53\) não serve?"},
 [r"Os catetos são 28&nbsp;cm e 45&nbsp;cm. Qual lado está faltando?",
  r"O lado que falta é a hipotenusa: \(x^2 = 28^2 + 45^2\).",
  r"Calcule \(28^2 = 784\) e \(45^2 = 2.025\), some e extraia a raiz. Se quiser, teste se \(2.809 = 53^2\)."],
 passo("I",r"A hipotenusa é o lado que falta: \(a = x\), com \(b = 28\) e \(c = 45\).")+passo("II","Aplique o teorema:")
 +conta(r"\begin{aligned} x^2 &= 28^2 + 45^2 \\ &= 784 + 2025 \\ &= 2809 \\ \sqrt{x^2} &= \sqrt{2809} \\ |x| &= 53 \\ x &= -53"+OU+r"x = 53 \end{aligned}")
 +passo("III",r"Como \(x\) é uma medida, \(x > 0\). Logo, \(x = 53\)."),
 r"a hipotenusa mede 53&nbsp;cm (alternativa B).")
Q6=Q(6,"A",r"Por que existem infinitas ternas pitagóricas?",None,
 [("A",r"Porque, multiplicando os três elementos de uma terna por qualquer inteiro positivo \(k\), obtemos outra terna, e há infinitos valores de \(k\)."),
  ("B","Porque existem infinitos números inteiros positivos e quaisquer três deles formam uma terna."),
  ("C","Porque a hipotenusa pode ter qualquer valor, desde que seja maior que os catetos."),
  ("D","Porque dividir uma terna por qualquer inteiro positivo sempre produz outra terna.")],
 {"B":r"Como você pensou? Teste: \((1, 2, 3)\) satisfaz \(1^2 + 2^2 = 3^2\)? Quaisquer três números formam uma terna?",
  "C":r"Como você pensou? Se \(b = 1\), \(c = 1\) e \(a = 3\), vale \(a^2 = b^2 + c^2\)? Não basta que a hipotenusa seja maior.",
  "D":r"Como você pensou? Dividir \((3, 4, 5)\) por 2 dá \((1{,}5;\ 2;\ 2{,}5)\). Esses números são inteiros?",
  "A":r"Isso! Agora me diga: por que \((ka)^2 + (kb)^2 = (kc)^2\) continua valendo?"},
 [r"Pense em como obtivemos \((6, 8, 10)\) a partir de \((3, 4, 5)\).",
  r"Se \(b^2 + c^2 = a^2\), o que acontece com \((kb)^2 + (kc)^2\)?",
  r"Existem infinitos valores inteiros positivos de \(k\)."],
 passo("I",r"Seja \((b, c, a)\) uma terna pitagórica, isto é, \(b^2 + c^2 = a^2\). Multiplicando por \(k^2\), com \(k\) inteiro positivo:")
 +conta(r"\begin{aligned} k^2 (b^2 + c^2) &= k^2 a^2 \\ (kb)^2 + (kc)^2 &= (ka)^2 \end{aligned}")
 +passo("II",r"Como \(kb\), \(kc\) e \(ka\) são inteiros positivos, \((kb, kc, ka)\) é uma terna pitagórica para cada \(k\). Como há infinitos valores de \(k\), há infinitas ternas."),
 r"a alternativa A explica por que existem infinitas ternas pitagóricas.")
Q7=Q(7,"C",r"<strong>Desafio.</strong> Seja \(p\) um inteiro ímpar maior que 1. Para mostrar que \(p\), \(\dfrac{p^2 - 1}{2}\) e \(\dfrac{p^2 + 1}{2}\) formam uma terna pitagórica, tomamos \(a = \dfrac{p^2 + 1}{2}\) e \(c = \dfrac{p^2 - 1}{2}\). Qual é o valor de \(a^2 - c^2\)?",None,
 [("A","1"),("B",r"\(p\)"),("C",r"\(p^2\)"),("D",r"\(p^4\)")],
 {"A":r"Como você chegou em 1? Esse é só o valor de \(a - c\). Falta multiplicar por \(a + c\).",
  "B":r"Como você chegou em \(p\)? Repare que \(a + c = p^2\). Quanto vale \((a - c)(a + c)\)?",
  "D":r"Como você chegou em \(p^4\)? Veja: \(a - c = 1\) e \(a + c = p^2\). O produto é \(p^2\), e não \(p^4\).",
  "C":r"Isso! Agora me diga: por que isso prova que \(p^2 + c^2 = a^2\)?"},
 [r"Use a diferença de quadrados: \(a^2 - c^2 = (a - c)(a + c)\).",
  r"Calcule \(a - c = \dfrac{p^2 + 1}{2} - \dfrac{p^2 - 1}{2}\).",
  r"Calcule também \(a + c\) e multiplique os dois resultados."],
 passo("I","Pela diferença de quadrados:")+conta(r"a^2 - c^2 = (a - c)(a + c)")
 +passo("II","Calculando cada fator:")
 +conta(r"\begin{aligned} a - c &= \frac{p^2 + 1}{2} - \frac{p^2 - 1}{2} = \frac{2}{2} = 1 \\ a + c &= \frac{p^2 + 1}{2} + \frac{p^2 - 1}{2} = \frac{2p^2}{2} = p^2 \end{aligned}")
 +passo("III",r"Logo, \(a^2 - c^2 = 1 \cdot p^2 = p^2\), ou seja, \(p^2 + c^2 = a^2\). Os números \(p\), \(c\) e \(a\) formam uma terna pitagórica. Por exemplo, com \(p = 5\) obtemos \((5, 12, 13)\)."),
 r"\(a^2 - c^2 = p^2\) (alternativa C).")

# ---------- monta ----------
html=open('tools/gerador-post/ternas.tpl.html',encoding='utf-8').read()
for k,v in {"@@IRR@@":fig_irr,"@@E1@@":fig_e1,"@@REC@@":fig_rec,"@@PROP@@":fig_prop,"@@T6@@":fig_t6,"@@E5@@":fig_e5,"@@E6@@":fig_e6,"@@E7@@":fig_e7,"@@ALEM@@":fig_alem,"@@ESC@@":esc,"@@Q@@":Q1+Q2+Q3+Q4+Q5+Q6+Q7}.items():
    assert k in html,k
    html=html.replace(k,v)
os.makedirs('src/posts/ternas-pitagoricas',exist_ok=True)
open('src/posts/ternas-pitagoricas/index.html','w',encoding='utf-8').write(html)
print("ok",len(html))
