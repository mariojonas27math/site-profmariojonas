# Figuras de área reutilizáveis (produtos notáveis).
from lib import *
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
def fig_fitas(l1,l2,label):
    x,u,h=20,150,40
    b=txt(x+u/2,32,l1,28)+caixa(x,44,u,h,"#FCE3D3","")
    b+=caixa(x,124,2*u,h,"#DCEBFA","")+'<path d="M%s 124 v%s"/>'%(x+u,h)
    b+=txt(x+u,200,l2,28)+'<path d="M%s 84 V124" stroke-width="2" stroke-dasharray="6 6"/>'%(x+u)
    return svg("0 0 340 214",b,label)
def fig_ret_faixa(label):
    x0,y0,A,K=56,48,160,120
    b=caixa(x0,y0,A,A,"#FFF1C9","x²",30)+caixa(x0+A,y0,K,A,"#DCEBFA","3x",30)
    b+=italico(x0+A/2,y0-14,"x")+italico(x0+A+K/2,y0-14,"3")+italico(x0-16,y0+A/2+9,"x",anchor="end")
    y=y0+A+18
    b+='<path d="M%s %s h%s M%s %s v12 M%s %s v12" stroke-width="2"/>'%(x0,y,A+K,x0,y-6,x0+A+K,y-6)
    b+=italico(x0+(A+K)/2,y+32,"x + 3")
    return svg("0 0 %d %d"%(x0+A+K+20,y+46),b,label)
def fig_quad_area(area,lado,label):
    x0,y0,L=40,16,170
    b=caixa(x0,y0,L,L,"#DDF1E6",area,32)
    # marcas de 90° nos quatro cantos, sempre voltadas para dentro do quadrado
    m=14; x1,y1=x0+L,y0+L
    b+='<path d="M%s %s h%s v%s M%s %s h%s v%s M%s %s h%s v%s M%s %s h%s v%s" stroke-width="2"/>'%(
        x0,y0+m,m,-m, x1,y0+m,-m,-m, x0,y1-m,m,m, x1,y1-m,-m,m)
    b+=italico(x0+L/2,y0+L+32,lado)+italico(x0+L+16,y0+L/2+9,lado,anchor="start")
    return svg("0 0 %d %d"%(x0+L+70,y0+L+46),b,label)
