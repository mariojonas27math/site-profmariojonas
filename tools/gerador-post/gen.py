import re, math
INK="#1F2A44"
def svg(vb, body, label, w=None, extra=""):
    w = w or int(vb.split()[2]); h=int(vb.split()[3])
    return ('<svg viewBox="%s" width="%d" height="%d" role="img" aria-label="%s" fill="none" stroke="%s" '
            'stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">%s</svg>') % (vb,w,h,label,INK,body)
def txt(x,y,s,size=26,color="#2B59C3",fam="Caveat",anchor="middle"):
    return '<text x="%s" y="%s" font-family="%s" font-size="%s" fill="%s" stroke="none" text-anchor="%s">%s</text>'%(x,y,fam,size,color,anchor,s)
def tri(ox,base,v,h,lv,lh,lhyp,size=24,thick=False,marker=14):
    A=(ox,base);C=(ox,base-v);B=(ox+h,base)
    b='<path d="M%s %s L%s %s L%s %s Z" fill="#DCEBFA"/>'%(A[0],A[1],C[0],C[1],B[0],B[1])
    b+='<path d="M%s %s H%s V%s"/>'%(ox,base-marker,ox+marker,base)
    L=math.hypot(v,h); mx,my=ox+h/2,base-v/2
    nx,ny=v/L,-h/L
    b+=txt(ox-10,base-v/2+8,lv,size,anchor="end")
    b+=txt(ox+h/2,base+size+4,lh,size)
    b+=txt(round(mx+nx*(size*0.8)+ (6 if True else 0),1),round(my+ny*(size*0.8)+6,1),lhyp,size)
    return b
# ---- figuras
fig_class=svg("0 0 640 190",
 '<path d="M30 140 L110 20 L190 140 Z"/><path d="M250 140 L250 30 L390 140 Z"/><path d="M250 126 H264 V140"/><path d="M450 140 L500 90 L620 140 Z"/>'
 +txt(110,172,"acutângulo",20,"#4A5470","Atkinson Hyperlegible")+txt(320,172,"retângulo",20,"#4A5470","Atkinson Hyperlegible")+txt(535,172,"obtusângulo",20,"#4A5470","Atkinson Hyperlegible"),
 "Três triângulos: um acutângulo, um retângulo e um obtusângulo",None)
fig_lados=svg("0 0 280 210",
 '<path d="M60 160 L60 40 L230 160 Z"/><path d="M60 146 H74 V160"/>'
 +txt(40,34,"C",24,INK,"Lexend")+txt(36,184,"A",24,INK,"Lexend")+txt(244,184,"B",24,INK,"Lexend")
 +txt(32,106,"b",30)+txt(148,200,"c",30)+txt(166,84,"a",30),
 "Triângulo retângulo ABC com ângulo reto em A: a hipotenusa a é o lado BC e os catetos são b (AC) e c (AB)")
def tri_rot(cx,cy,deg,legv=84,legh=112):
    t=math.radians(deg); co,si=math.cos(t),math.sin(t)
    P=[(0,0),(legh,0),(0,-legv)]  # A (ângulo reto), B, C
    g=(sum(x for x,_ in P)/3,sum(y for _,y in P)/3)
    def R(pt):
        x,y=pt[0]-g[0],pt[1]-g[1]
        return (round(cx+x*co-y*si,1),round(cy+x*si+y*co,1))
    A,B,C=[R(q) for q in P]
    m=14
    def mv(Q,Pt):
        d=math.hypot(Pt[0]-Q[0],Pt[1]-Q[1]); return ((Pt[0]-Q[0])/d*m,(Pt[1]-Q[1])/d*m)
    u=mv(A,B); w=mv(A,C)
    mk='<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f"/>'%(A[0]+u[0],A[1]+u[1],A[0]+u[0]+w[0],A[1]+u[1]+w[1],A[0]+w[0],A[1]+w[1])
    body='<path d="M%s %s L%s %s L%s %s Z" fill="#DCEBFA"/>'%(A+B+C)+mk
    body+='<path d="M%s %s L%s %s" stroke-width="6"/>'%(B+C)
    mx,my=(B[0]+C[0])/2,(B[1]+C[1])/2
    dx,dy=mx-cx,my-cy; d=math.hypot(dx,dy)
    body+=txt(round(mx+dx/d*24,1),round(my+dy/d*24+8,1),"a",28)
    return body
fig_or=svg("0 0 680 190",tri_rot(113,95,0)+tri_rot(340,95,90)+tri_rot(567,95,205),
 "Três triângulos retângulos iguais em posições diferentes, com a hipotenusa a destacada em traço mais grosso")
fig_dem=svg("-14 -6 300 294",
 '<path d="M110 30 L230 110 L150 230 L30 150 Z" fill="#FFFFFF"/>'
 '<path d="M30 30 L110 30 L30 150 Z" fill="#DCEBFA"/><path d="M110 30 L230 30 L230 110 Z" fill="#DCEBFA"/>'
 '<path d="M230 110 L230 230 L150 230 Z" fill="#DCEBFA"/><path d="M30 150 L150 230 L30 230 Z" fill="#DCEBFA"/>'
 '<path d="M30 30 H230 V230 H30 Z"/><path d="M110 30 L230 110 L150 230 L30 150 Z"/>'
 +txt(130,138,"a²",34)+txt(70,22,"c",28)+txt(170,22,"b",28)+txt(246,74,"c",28)+txt(246,176,"b",28)
 +txt(90,254,"b",28)+txt(190,254,"c",28)+txt(14,94,"b",28)+txt(14,194,"c",28)+txt(178,58,"a",28),
 "Quadrado de lado b mais c, formado por quatro triângulos retângulos iguais e um quadrado central de lado a")
def fig_tri(v,h,lv,lh,lhyp,sc,label):
    sc=min(165/h,130/v); ox=round(105+(165-h*sc)/2,1)
    return svg("0 0 330 215", tri(ox,172,v*sc,h*sc,lv,lh,lhyp,size=30), label)
fig_e1=fig_tri(6,8,"6 cm","8 cm","x",14,"Triângulo retângulo com catetos de 6 cm e 8 cm e hipotenusa x")
fig_e2=fig_tri(9,12,"9 cm","x","15 cm",10.5,"Triângulo retângulo com hipotenusa de 15 cm, um cateto de 9 cm e o outro cateto x")
fig_e3=fig_tri(4,6,"4 cm","6 cm","x",20,"Triângulo retângulo com catetos de 4 cm e 6 cm e hipotenusa x")
def seta(x,y,ux,uy):
    # ponta de seta em (x,y) apontando na direção (ux,uy)
    nx,ny=-uy,ux; L,W=11,4.5
    return '<path d="M%.1f %.1f L%.1f %.1f L%.1f %.1f Z" fill="%s" stroke="none"/>'%(x,y,x-ux*L+nx*W,y-uy*L+ny*W,x-ux*L-nx*W,y-uy*L-ny*W,INK)
def dim(P,Q,off,label,lx,ly,rot=False,size=30):
    # cota com setas e traços de chamada; off = deslocamento (positivo = para a direita de P->Q)
    dx,dy=Q[0]-P[0],Q[1]-P[1]; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L; nx,ny=-uy,ux
    sg=1 if off>=0 else -1
    P2=(P[0]+nx*off,P[1]+ny*off); Q2=(Q[0]+nx*off,Q[1]+ny*off)
    b='<path d="M%.1f %.1f L%.1f %.1f" stroke-width="1.5"/><path d="M%.1f %.1f L%.1f %.1f" stroke-width="1.5"/>'%(P[0]+nx*sg*5,P[1]+ny*sg*5,P2[0]+nx*sg*8,P2[1]+ny*sg*8,Q[0]+nx*sg*5,Q[1]+ny*sg*5,Q2[0]+nx*sg*8,Q2[1]+ny*sg*8)
    b+='<path d="M%.1f %.1f L%.1f %.1f" stroke-width="1.8"/>'%(P2[0]+ux*8,P2[1]+uy*8,Q2[0]-ux*8,Q2[1]-uy*8)
    b+=seta(P2[0],P2[1],-ux,-uy)+seta(Q2[0],Q2[1],ux,uy)
    if rot:
        ang=math.degrees(math.atan2(dy,dx)); mx,my=(P2[0]+Q2[0])/2+lx,(P2[1]+Q2[1])/2+ly
        b+='<g transform="rotate(%.1f %.1f %.1f)">%s</g>'%(ang,mx,my,txt(round(mx,1),round(my,1),label,size))
    else:
        b+=txt(round((P2[0]+Q2[0])/2+lx,1),round((P2[1]+Q2[1])/2+ly,1),label,size)
    return b
def canto(x,y,m=16):
    return '<path d="M%s %s H%s V%s" stroke-width="1.8"/><circle cx="%s" cy="%s" r="1.8" fill="%s" stroke="none"/>'%(x,y-m,x+m,y,x+m/2,y-m/2,INK)
def rot_t(x,y,s,size=22): return txt(x,y,s,size,"#4A5470","Atkinson Hyperlegible")
def cena(h,f,k,lh,lf,lhip,kind):
    X0,Y0=104,250; top=(X0,Y0-h*k); base=(X0+f*k,Y0)
    b='<path d="M%s %s L%s %s L%s %s Z" fill="#DCEBFA" stroke="none"/>'%(X0,Y0,top[0],top[1],base[0],base[1])
    b+='<path d="M%s %s V%s" stroke-width="%s"/>'%(X0,Y0+0,top[1]-30,6 if kind=="poste" else 4)
    b+='<path d="M%s %s H%s" stroke-width="4"/>'%(X0-40,Y0,max(base[0]+70,X0+150))
    if kind=="escada":
        dx,dy=base[0]-top[0],base[1]-top[1]; L=math.hypot(dx,dy); ux,uy=dx/L,dy/L; nx,ny=-uy,ux
        # os dois trilhos encostam na parede e no chão, sem atravessá-los
        H,F=Y0-top[1],base[0]-X0; lam=1+10/(F*H/L)
        for q in (1,lam): b+='<path d="M%.1f %.1f L%.1f %.1f" stroke-width="3"/>'%(X0,Y0-H*q,X0+F*q,Y0)
        for t in [i/9 for i in range(1,9)]:
            cx,cy=top[0]+dx*t,top[1]+dy*t
            b+='<path d="M%.1f %.1f L%.1f %.1f" stroke-width="2"/>'%(cx,cy,cx+uy*10,cy-ux*10)
    else:
        b+='<path d="M%s %s L%s %s" stroke-width="3.5"/>'%(top[0],top[1],base[0],base[1])
    b+=canto(X0,Y0)
    b+=dim((X0,Y0),top,-40,lh,-22,10)                       # altura (à esquerda)
    b+=dim((X0,Y0),base,38,lf,0,34)                         # base (abaixo)
    b+=dim(top,base,-34,lhip,0,-10,rot=True)                # hipotenusa (acima/direita)
    nome="Parede" if kind=="escada" else "Poste"
    b+=rot_t(X0,top[1]-42,nome,24)+rot_t(max(base[0]+70,X0+150)-28,Y0+28,"Chão",24)
    return b
fig_esc=svg("0 0 360 340",cena(4,3,40,"h","3 m","5 m","escada"),"Parede vertical, chão horizontal e uma escada de 5 m apoiada na parede, com a base a 3 m dela")
fig_q1=fig_tri(5,12,"5 cm","12 cm","x",9,"Triângulo retângulo com catetos de 5 cm e 12 cm e hipotenusa x")
fig_q2=fig_tri(8,15,"8 m","x","17 m",8,"Triângulo retângulo com hipotenusa de 17 m, um cateto de 8 m e o outro cateto x")
fig_q3=fig_tri(7,9,"7 cm","9 cm","x",13,"Triângulo retângulo com catetos de 7 cm e 9 cm e hipotenusa x")
fig_q4=svg("0 0 360 340",cena(12,5,15,"h","5 m","13 m","poste"),"Poste vertical e chão horizontal, com um cabo de 13 m do topo do poste até um ponto do chão a 5 m da base")
def terna():
    sc=10
    b=tri(30,170,3*sc,4*sc,"3","4","5",24,marker=9)
    b+=tri(150,170,5*sc,12*sc,"5","12","13",26,marker=12)
    b+=tri(340,170,8*sc,15*sc,"8","15","17",26,marker=14)
    return svg("0 0 540 215",b,"Três triângulos retângulos com lados inteiros: 3, 4 e 5; 5, 12 e 13; 8, 15 e 17")
fig_terna=terna()

def opts(lst):
    return "".join('<button class="alt" data-alt="%s"><b>%s</b><span>%s</span></button>'%(l,l,t) for l,t in lst)
def tpl(kind,key,html): return '<template data-%s="%s"><p>%s</p></template>'%(kind,key,html)
def card(id_,certa,tag,enun,fig,alts,tutor,dicas,res,resp):
    h='<div class="exercicio" id="%s" data-certa="%s">\n<div class="questao">\n<div class="etiquetas"><span class="etq menta">%s</span></div>\n<p>%s</p>\n'%(id_,certa,tag,enun)
    if fig: h+='<div class="figura" style="margin:12px 0">%s</div>\n'%fig
    h+='<div class="alts%s" role="group" aria-label="Alternativas">%s</div>\n'%(" alts-1" if id_=="q5" else "",opts(alts))
    h+='<div class="acoes"><button class="bt bt-travei" data-acao="dica">Travei</button><button class="bt" data-acao="recomecar">Recomeçar</button></div>\n<div class="retorno" aria-live="polite"></div>\n'
    for l,t in tutor.items(): h+=tpl("tutor",l,t)+"\n"
    for i,t in enumerate(dicas,1): h+=tpl("dica",str(i),t)+"\n"
    h+='</div>\n<div class="resolucao">\n<span class="rotulo">Resolução</span>\n<div class="fechada"><span class="cadeado">A resolução aparece aqui quando você acertar.</span><button class="bt" data-acao="ver" hidden>Prefiro ver a resolução</button></div>\n<div data-aberta hidden>\n%s\n<p class="resposta"><strong>Resposta:</strong> %s</p>\n</div>\n</div>\n</div>\n'%(res,resp)
    return h
def passo(n,t): return '<div class="passo"><span class="num">%s)</span><span>%s</span></div>'%(n,t)
def conta(t): return '<div class="conta">\\[ %s \\]</div>'%t
OU=r"\ \text{ ou }\ "
def sqrt_block(var,val_sq,root_tex,root_val):
    pass

# ---- exercício da escada
esc=card("ex-escada","C","Pitágoras",
 r"Uma escada de 5&nbsp;m de comprimento está apoiada em uma parede vertical. A extremidade inferior da escada está a 3&nbsp;m da parede, sobre um chão horizontal. A que altura \(h\) do chão a escada toca a parede?",
 fig_esc,[("A","2 m"),("B",r"\(\sqrt{34}\) m"),("C","4 m"),("D","8 m")],
 {"A":r"Como você chegou em 2&nbsp;m? Se foi \(5 - 3\), lembre: no teorema entram os <strong>quadrados</strong> dos lados.",
  "B":r"Como você chegou em \(\sqrt{34}\)? Se somou \(5^2 + 3^2\), pense: quem é a hipotenusa, a escada ou a distância até a parede?",
  "D":r"Como você chegou em 8&nbsp;m? Se somou \(5 + 3\), lembre que o teorema relaciona os quadrados, não os próprios lados.",
  "C":r"Isso! Agora me diga: como você sabe que a escada é a hipotenusa? A resolução completa está ao lado."},
 [r"A parede, o chão e a escada formam um triângulo. Onde está o ângulo reto?",
  r"O ângulo reto fica entre a parede e o chão. A escada está de frente para ele, então é a hipotenusa: \(5^2 = h^2 + 3^2\).",
  r"Calcule os quadrados: \(5^2 = 25\) e \(3^2 = 9\). Quanto vale \(h^2\)? E \(h\)?"],
 passo("I",r"A parede, o chão e a escada formam um triângulo retângulo, com o ângulo reto entre a parede e o chão. A escada é a hipotenusa: \(a = 5\), e os catetos são \(b = h\) e \(c = 3\).")
 +passo("II","Aplique o teorema:")
 +conta(r"\begin{aligned} 5^2 &= h^2 + 3^2 \\ 25 &= h^2 + 9 \\ h^2 &= 25 - 9 \\ h^2 &= 16 \\ \sqrt{h^2} &= \sqrt{16} \\ |h| &= 4 \\ h &= -4"+OU+r"h = 4 \end{aligned}")
 +passo("III",r"Como \(h\) é uma medida de comprimento, \(h > 0\) e a solução negativa não convém. Logo, \(h = 4\)."),
 r"a escada toca a parede a 4&nbsp;m de altura (alternativa C).")

def q(n,certa,enun,fig,alts,tutor,dicas,res,resp):
    return card("q%d"%n,certa,"Questão %d"%n,enun,fig,alts,tutor,dicas,res,resp)
Q1=q(1,"B",r"Os catetos de um triângulo retângulo medem 5&nbsp;cm e 12&nbsp;cm. Determine a medida da hipotenusa.",fig_q1,
 [("A","7 cm"),("B","13 cm"),("C","17 cm"),("D","169 cm")],
 {"A":r"Como você chegou em 7? Se foi \(12 - 5\), repare: no teorema os <strong>quadrados</strong> dos catetos se somam.",
  "C":r"Como você chegou em 17? Se foi \(5 + 12\), lembre: o teorema soma os quadrados, \(5^2 + 12^2\).",
  "D":r"Como você chegou em 169? Esse é o valor de \(a^2\), não de \(a\). O que falta fazer?",
  "B":r"Isso! Agora me diga: por que \(x = -13\) não serve? A resolução está ao lado."},
 [r"Os catetos são os lados que formam o ângulo reto. Qual lado está faltando?",
  r"O lado que falta é a hipotenusa: \(x^2 = 5^2 + 12^2\).",
  r"Calcule \(5^2\) e \(12^2\), some os resultados e extraia a raiz quadrada."],
 passo("I",r"A hipotenusa é o lado que falta: \(a = x\), com \(b = 5\) e \(c = 12\).")+passo("II","Aplique o teorema:")
 +conta(r"\begin{aligned} x^2 &= 5^2 + 12^2 \\ &= 25 + 144 \\ &= 169 \\ \sqrt{x^2} &= \sqrt{169} \\ |x| &= 13 \\ x &= -13"+OU+r"x = 13 \end{aligned}")
 +passo("III",r"Como \(x\) é uma medida, \(x > 0\). Logo, \(x = 13\)."),
 r"a hipotenusa mede 13&nbsp;cm (alternativa B).")
Q2=q(2,"C",r"A hipotenusa de um triângulo retângulo mede 17&nbsp;m e um dos catetos mede 8&nbsp;m. Determine a medida do outro cateto.",fig_q2,
 [("A","9 m"),("B","25 m"),("C","15 m"),("D",r"\(\sqrt{353}\) m")],
 {"A":r"Como você chegou em 9? Se foi \(17 - 8\), lembre: o teorema relaciona os <strong>quadrados</strong> dos lados.",
  "B":r"Como você chegou em 25? Se foi \(17 + 8\), pense: a hipotenusa não se soma aos catetos. De que lado da igualdade ela fica?",
  "D":r"Como você chegou em \(\sqrt{353}\)? Se somou \(17^2 + 8^2\), pense: 17 é cateto ou hipotenusa?",
  "C":r"Isso! Repare que a hipotenusa ficou sozinha de um lado: \(17^2 = 8^2 + x^2\). A resolução está ao lado."},
 [r"Qual é a hipotenusa: o lado de 17&nbsp;m ou o de 8&nbsp;m?",
  r"A hipotenusa é o maior lado e fica sozinha de um lado da igualdade: \(17^2 = 8^2 + x^2\).",
  r"Calcule \(17^2\) e \(8^2\), isole \(x^2\) e depois extraia a raiz quadrada."],
 passo("I",r"A hipotenusa mede 17&nbsp;m: \(a = 17\). Um cateto mede \(b = 8\) e o outro é \(c = x\).")+passo("II","Aplique o teorema:")
 +conta(r"\begin{aligned} 17^2 &= 8^2 + x^2 \\ 289 &= 64 + x^2 \\ x^2 &= 289 - 64 \\ x^2 &= 225 \\ \sqrt{x^2} &= \sqrt{225} \\ |x| &= 15 \\ x &= -15"+OU+r"x = 15 \end{aligned}")
 +passo("III",r"Como \(x > 0\), temos \(x = 15\)."),
 r"o outro cateto mede 15&nbsp;m (alternativa C).")
Q3=q(3,"D",r"Determine a medida exata da hipotenusa de um triângulo retângulo cujos catetos medem 7&nbsp;cm e 9&nbsp;cm.",fig_q3,
 [("A","4 cm"),("B","16 cm"),("C","130 cm"),("D",r"\(\sqrt{130}\) cm")],
 {"A":r"Como você chegou em 4? Se fez \(\sqrt{7 + 9}\), lembre: o que se soma são os quadrados, \(7^2 + 9^2\).",
  "B":r"Como você chegou em 16? Se foi \(7 + 9\), o teorema pede a soma dos <strong>quadrados</strong>.",
  "C":r"Como você chegou em 130? Esse é o valor de \(a^2\). O que falta para chegar em \(a\)?",
  "D":r"Isso! E por que não dá para simplificar \(\sqrt{130}\)? A resolução está ao lado."},
 [r"Quem falta é a hipotenusa ou um cateto?",
  r"Falta a hipotenusa: \(x^2 = 7^2 + 9^2\). Quanto dá a soma dos quadrados?",
  r"Veja se 130 tem algum fator quadrado perfeito (4, 9, 25, ...) para simplificar a raiz."],
 passo("I",r"A hipotenusa é o lado que falta: \(a = x\), com \(b = 7\) e \(c = 9\).")+passo("II","Aplique o teorema:")
 +conta(r"\begin{aligned} x^2 &= 7^2 + 9^2 \\ &= 49 + 81 \\ &= 130 \\ \sqrt{x^2} &= \sqrt{130} \\ |x| &= \sqrt{130} \\ x &= -\sqrt{130}"+OU+r"x = \sqrt{130} \end{aligned}")
 +passo("III",r"Como \(x > 0\), temos \(x = \sqrt{130}\). Como \(130 = 2 \cdot 5 \cdot 13\) não tem fator quadrado perfeito, o radical já está na forma mais simples."),
 r"a hipotenusa mede \(\sqrt{130}\)&nbsp;cm (alternativa D).")
Q4=q(4,"A",r"Um cabo de aço de 13&nbsp;m de comprimento liga o topo de um poste vertical a um ponto do chão situado a 5&nbsp;m de sua base. Considerando o chão horizontal, qual é a altura \(h\) do poste?",fig_q4,
 [("A","12 m"),("B","8 m"),("C","18 m"),("D",r"\(\sqrt{194}\) m")],
 {"B":r"Como você chegou em 8? Se foi \(13 - 5\), lembre: o teorema relaciona os <strong>quadrados</strong> dos lados.",
  "C":r"Como você chegou em 18? Se foi \(13 + 5\), pense: o cabo é a hipotenusa, e ela não se soma aos catetos.",
  "D":r"Como você chegou em \(\sqrt{194}\)? Se somou \(13^2 + 5^2\), pense: o cabo é cateto ou hipotenusa?",
  "A":r"Isso! O cabo é a hipotenusa. A resolução está ao lado."},
 [r"Faça um desenho: o poste, o chão e o cabo formam que figura? Onde está o ângulo reto?",
  r"O cabo está de frente para o ângulo reto, então é a hipotenusa: \(13^2 = h^2 + 5^2\).",
  r"Calcule \(13^2\) e \(5^2\), isole \(h^2\) e extraia a raiz quadrada."],
 passo("I",r"O poste e o chão formam o ângulo reto, e o cabo é a hipotenusa: \(a = 13\), com \(b = h\) e \(c = 5\).")+passo("II","Aplique o teorema:")
 +conta(r"\begin{aligned} 13^2 &= h^2 + 5^2 \\ 169 &= h^2 + 25 \\ h^2 &= 169 - 25 \\ h^2 &= 144 \\ \sqrt{h^2} &= \sqrt{144} \\ |h| &= 12 \\ h &= -12"+OU+r"h = 12 \end{aligned}")
 +passo("III",r"Como \(h > 0\), temos \(h = 12\)."),
 r"o poste tem 12&nbsp;m de altura (alternativa A).")
Q5=q(5,"B",r"Um estudante afirmou que os catetos de um triângulo retângulo medem 8&nbsp;cm e 6&nbsp;cm e que a hipotenusa mede 9&nbsp;cm. Por que essa afirmação está incorreta?",None,
 [("A","Porque a hipotenusa deve ser menor que cada cateto."),("B",r"Porque \(6^2 + 8^2 = 100\), mas \(9^2 = 81\)."),("C","Porque os catetos de um triângulo retângulo não podem ser números pares."),("D","Porque a hipotenusa deveria medir 14 cm, a soma dos catetos.")],
 {"A":r"Lembre: a hipotenusa é o <strong>maior</strong> lado do triângulo retângulo. Então qual condição o teorema impõe?",
  "C":r"Existem triângulos retângulos com catetos pares. Teste a igualdade do teorema com esses valores.",
  "D":r"A hipotenusa não é a soma dos catetos. Qual igualdade o teorema estabelece?",
  "B":r"Isso! Se \(a^2\) não é igual a \(b^2 + c^2\), o triângulo não é retângulo. Qual seria a hipotenusa correta? A resolução está ao lado."},
 [r"Se o triângulo fosse retângulo, qual igualdade deveria valer entre os lados?",
  r"Escreva \(a^2 = b^2 + c^2\) com \(b = 6\) e \(c = 8\), e compare com \(a^2\) para \(a = 9\).",
  r"Calcule \(6^2 + 8^2\) e \(9^2\). Os resultados são iguais?"],
 passo("I",r"Se o triângulo fosse retângulo com catetos \(b = 6\) e \(c = 8\), a hipotenusa \(a\) deveria satisfazer \(a^2 = b^2 + c^2\).")
 +conta(r"\begin{aligned} b^2 + c^2 &= 6^2 + 8^2 \\ &= 36 + 64 \\ &= 100 \end{aligned}")
 +passo("II",r"Para a hipotenusa informada, \(a = 9\), temos \(a^2 = 81\).")
 +passo("III",r"Como \(100 \neq 81\), os valores não satisfazem o Teorema de Pitágoras. Com esses catetos, a hipotenusa mede \(\sqrt{100} = 10\)."),
 r"a afirmação está incorreta porque \(6^2 + 8^2 = 100 \neq 81 = 9^2\) (alternativa B).")

html=open('tools/gerador-post/post.tpl.html',encoding='utf-8').read()
for k,v in {"@@CLASS@@":fig_class,"@@LADOS@@":fig_lados,"@@OR@@":fig_or,"@@DEM@@":fig_dem,"@@E1@@":fig_e1,"@@E2@@":fig_e2,"@@E3@@":fig_e3,"@@ESC@@":esc,"@@Q@@":Q1+Q2+Q3+Q4+Q5,"@@TERNA@@":fig_terna}.items():
    assert k in html,k
    html=html.replace(k,v)
open('src/posts/teorema-de-pitagoras/index.html','w',encoding='utf-8').write(html)
print("ok",len(html))
