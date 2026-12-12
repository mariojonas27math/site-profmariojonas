import re,base64,os,subprocess,tempfile,sys
import eqtex
eqtex.EQD='/home/claude/pdfq/eq/'
from eqtex import M,resolve
from playwright.sync_api import sync_playwright
ink='#1F2A44'; tint='#E4E8F0'
F='/home/claude/site-profmariojonas/node_modules/@fontsource/archivo/files/'
FONTS=''.join(f"@font-face{{font-family:Archivo;font-weight:{w};src:url(file://{F}archivo-latin-{w}-normal.woff2)}}" for w in (500,700,800))
def inner(f):
    s=open(f).read(); return s[s.index('>')+1:s.rindex('</svg>')]
def logo(h,slogan):
    vb='-2.7 -21.1 416.7 204' if slogan else '-2.7 -21.1 416.7 177.5'
    t='<text x="-0.7" y="177" textLength="408.7" lengthAdjust="spacing" font-family="Archivo" font-weight="500" font-size="24" fill="#E4E8F0">Matemática com estratégia</text>' if slogan else ''
    return f'<svg viewBox="{vb}" style="height:{h}px;width:auto;display:block">{inner("logo_neg.svg")}{t}</svg>'
# figura
TIKZ=r'''\documentclass[border=2pt]{standalone}
\usepackage{tikz,amsmath}\usepackage{mathspec}\setmainfont{Caladea}\setmathsfont(Digits,Latin){Caladea}\setmathrm{Caladea}
\begin{document}\begin{tikzpicture}[line width=1pt,x=1cm,y=1cm]
\fill[black!10](0,1.3) rectangle (2.4,3.7);\fill[black!15](2.4,0) rectangle (3.7,1.3);
\draw(0,0) rectangle (3.7,3.7);\draw(2.4,0)--(2.4,3.7);\draw(0,1.3)--(3.7,1.3);
\node at(1.2,2.5){$a^2$};\node at(3.05,0.65){$b^2$};\node at(3.05,2.5){$ab$};\node at(1.2,0.65){$ab$};
\node[above]at(1.2,3.7){$a$};\node[above]at(3.05,3.7){$b$};\node[left]at(0,2.5){$a$};\node[left]at(0,0.65){$b$};
\end{tikzpicture}\end{document}'''
open('fig.tex','w').write(TIKZ)
subprocess.run(['xelatex','-interaction=nonstopmode','fig.tex'],capture_output=True); subprocess.run(['pdftocairo','-svg','fig.pdf','fig.svg'],check=True)
def fig(w):
    d=base64.b64encode(open('fig.svg','rb').read()).decode()
    return f'<img src="data:image/svg+xml;base64,{d}" style="width:{w}px;display:block;margin:2px auto">'
def E(t,fs=11.8): return f'<div class="eq">{M(t,True,fs)}</div>'
def U(h,c=''): return f'<div class="u {c}">{h}</div>'
PLAY='<svg width="18" height="18" viewBox="0 0 18 18"><circle cx="9" cy="9" r="9" fill="#F08C3A"/><path d="M7 5l6 4-6 4z" fill="#fff"/></svg>'
def selo(nome,corpo,extra=''):
    return U(f'<div class="molde" {extra}><div class="selo">{PLAY}<span>{nome}</span></div>{corpo}</div>')
def resp(t): return f'<p><b>Resposta:</b> {t}</p>'
def ex(n,enun,passos,r):
    return U(f'<p><span class="lab">Exemplo {n}.</span> {enun}</p><p class="r"><b>Resolução</b></p>{passos}{resp(r)}')
f13=r'(a+b)^{2} = a^{2} + 2ab + b^{2}'
import conteudo
def mc(n,t,alts):
    a=''.join(f'<div>({l}) {x}</div>' for l,x in zip('ABCDE',alts))
    return U(f'<div class="q"><span class="num">{n}</span><div style="flex:1"><div style="text-align:justify;margin:0 0 5px">{t}</div><div class="alts">{a}</div></div></div>')
teoria,EX1,EX2,ATEN,QUEST=conteudo.montar(M,E,U,selo,ex,fig,f13)
QS=[U('<div class="sec" style="margin:0">2. Exercícios</div>')]+[mc(i+1,q[0],q[1]) for i,q in enumerate(QUEST)]
GAB=U('<div class="gab"><b>Gabarito</b><div class="gl">'+''.join(f'<span><b>{i+1})</b> {"ABCDE"[q[2]]}</span>' for i,q in enumerate(QUEST))+'</div></div>')
L1=[U('<div class="sec" style="margin:0">1. Quadrado da soma</div>')+teoria[0]]+teoria[1:]+[EX1]
R1=[EX2,ATEN]+QS+[GAB]
CSS=FONTS+f'''@page{{size:794px 1123px;margin:0}} body{{margin:0;font-family:Carlito,Calibri;font-size:14.2px;line-height:1.33;color:{ink};-webkit-print-color-adjust:exact}}
.pg{{width:794px;height:1123px;position:relative;overflow:hidden;break-after:page}}
.body{{position:absolute;left:52px;right:52px;bottom:42px;display:grid;grid-template-columns:1fr 1fr}}
.line{{position:absolute;left:50%;top:0;bottom:0;width:1.5px;margin-left:-.75px;background:{ink}}}
.col{{display:flex;flex-direction:column;justify-content:space-between;padding:20px 0 16px;min-height:0;box-sizing:border-box;height:100%;overflow:hidden}}
.col:nth-child(2){{padding-right:24px}} .col:nth-child(3){{padding-left:24px}}
p{{margin:0 0 6px;text-align:justify}} .u{{display:flow-root}}
.sec{{font:800 18px Archivo;margin-bottom:8px}} .lab,.num{{font-family:Archivo;font-weight:800}} .lab{{font-size:13px}}
.eq{{text-align:center;padding:2px 0}} .r{{margin:2px 0}}
.molde{{border:1.5px solid {ink};border-radius:8px;padding:20px 14px 10px;margin-top:14px;position:relative}}
.selo{{position:absolute;top:-13px;left:12px;background:{ink};color:#fff;border-radius:6px;padding:4px 12px 4px 6px;font:800 13px Archivo;display:flex;gap:8px;align-items:center}}
.bloco{{background:{tint};border-radius:6px;text-align:center;padding:12px 0;margin:6px 0 8px}}
.aten{{background:{tint};border-radius:6px;padding:10px 14px;text-align:center}} .aten b{{font:800 13px Archivo;display:flex;gap:8px;align-items:center;margin-bottom:6px}}
.alts{{display:flex;justify-content:space-between;line-height:1.3}} .gl{{display:flex;gap:18px}} .q{{display:flex;gap:8px;margin:0}} .q .num{{flex:none;width:20px;height:20px;border:1.5px solid {ink};border-radius:4px;display:flex;align-items:center;justify-content:center;font-size:11px}}
.gab>b{{font:800 14px Archivo}} .gab ol{{list-style:none;padding:0;margin:4px 0 0;columns:2;column-gap:16px}} .gab li{{break-inside:avoid;margin-bottom:2px}}
.foot{{position:absolute;left:0;right:0;bottom:0;height:42px;background:{ink};color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 52px;font:700 12px Archivo}}
.head{{position:absolute;left:0;right:0;top:0;background:{ink};color:#fff;display:flex;justify-content:space-between;align-items:center;padding:0 52px;text-align:right}}'''
def page(n,L,R):
    h=118 if n==1 else 58
    if n==1: head=f'<div class="head" style="height:118px">{logo(72,True)}<div><div style="font:700 12px Archivo;color:{tint};margin-bottom:7px">Teoria, exemplos e exercícios</div><div style="font:800 22px Archivo">Quadrado da soma</div></div></div>'
    else: head=f'<div class="head" style="height:58px">{logo(40,False)}<div><div style="font:700 11px Archivo;color:{tint};margin-bottom:4px">Quadrado da soma</div><div style="font:800 16px Archivo">Exercícios propostos</div></div></div>'
    return f'<div class="pg">{head}<div class="body" style="top:{h}px;grid-template-rows:100%"><div class="line"></div><div class="col" style="grid-area:1/1;padding-right:24px">{"".join(L)}</div><div class="col" style="grid-area:1/2;padding-left:24px;padding-right:0">{"".join(R)}</div></div><div class="foot"><span>profmariojonas.com.br</span><span>{n}</span></div></div>'
html=f'<!doctype html><html lang="pt-BR"><meta charset="utf-8"><style>{CSS}</style><body>{page(1,L1,R1)}</body></html>'
with sync_playwright() as p:
    b=p.chromium.launch(); g=b.new_page(viewport={'width':794,'height':1123})
    open('doc.html','w').write(resolve(html)); g.goto('file:///home/claude/pdfq/doc.html'); g.wait_for_timeout(1200)
    print(g.evaluate("""()=>[...document.querySelectorAll('.col')].map(c=>{const u=[...c.children];const s=u.reduce((a,e)=>a+e.getBoundingClientRect().height,0);const cs=getComputedStyle(c);return Math.round(c.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-s)})"""))
    g.pdf(path='Quadrado da soma - rascunho.pdf',width='794px',height='1123px',print_background=True); b.close()

# --- pagina do site (quadro de design), com o mesmo texto do PDF
B='/home/claude/quadro/project/PostNovo.dc.html'
s=open('/tmp/icone/novo_orig.html').read()
def bt(q,i):
    k=i+1
    alts=''.join(f'<button type="button" onClick="{{{{ e{k}.p{j} }}}}" style="min-height:44px;flex:1 1 90px;border-radius:6px;border:1.5px solid {{{{ e{k}.b{j} }}}};background:{{{{ e{k}.g{j} }}}};color:{ink};font-family:Carlito,Calibri,sans-serif;font-size:14.2px;cursor:pointer">({l}) {x}</button>' for j,(l,x) in enumerate(zip('ABCDE',q[1])))
    dicas=''.join(f'<sc-if value="{{{{ e{k}.d{j} }}}}" hint-placeholder-val="{{{{ false }}}}"><p style="background:{tint};padding:8px 12px;border-radius:6px">{t}</p></sc-if>' for j,t in enumerate(q[3]))
    msg=lambda v,cor,t:f'<sc-if value="{{{{ e{k}.{v} }}}}" hint-placeholder-val="{{{{ false }}}}"><p role="status" style="color:{cor};font:700 13px Archivo">{t}</p></sc-if>'
    return f'<div class="u"><div class="q"><span class="num">{k}</span><div style="flex:1;min-width:0"><div style="text-align:justify;margin:0 0 8px">{q[0]}</div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">{alts}</div>{dicas}{msg("wrong","#B3261E","Ainda não. Como você chegou nesse resultado?")}{msg("right","#2E7D4F","Isso!")}<sc-if value="{{{{ e{k}.can }}}}" hint-placeholder-val="{{{{ true }}}}"><button type="button" onClick="{{{{ e{k}.hint }}}}" style="min-height:40px;padding:0 14px;border-radius:8px;border:0;background:{tint};color:{ink};font:700 13px Archivo;cursor:pointer">Quero uma dica</button></sc-if></div></div></div>'
corpo=teoria+[EX1.replace('class="u "','class="u " id="ex"'),EX2,ATEN,U('<div class="sec" id="tente" style="margin:8px 0 0">2. Exercícios</div>')]+[bt(q,i) for i,q in enumerate(QUEST)]
css=CSS[CSS.index('p{{') if False else CSS.index('p{margin'):CSS.index('.foot{')]
mat=f'<style>{css} .mat{{zoom:1.22;font-size:14.2px;line-height:1.45;display:flex;flex-direction:column;gap:14px}}</style><div class="mat">'+resolve(''.join(corpo))+f'</div><a href="#" style="align-self:center;display:inline-flex;align-items:center;min-height:48px;padding:0 28px;border-radius:8px;background:{ink};color:#FFFFFF;font:700 16px Archivo;text-decoration:none">Baixar em PDF</a>\n'
a=s.index('</h1>')+5; b=s.index('<h2 style="margin:36px 0 0')
s=s[:a]+mat+s[b:]
a=s.index('<a href="#def"'); b=s.index('</nav>',a)
s=s[:a]+''.join(f'<a href="#{h}" style="min-height:44px;display:flex;align-items:center;border-top:1px solid #DCE0DA;text-decoration:none;font-family:Archivo,system-ui,sans-serif;font-weight:500;font-size:15px">{t}</a>' for h,t in [('def','Definição'),('dem','Demonstração'),('geo','Interpretação geométrica'),('ex','Exemplos'),('atencao','Atenção'),('tente','Exercícios')])+s[b:]
certas=[q[2] for q in QUEST]
a=s.index('class Component extends DCLogic'); b=s.index('</script>',a)
s=s[:a]+'''class Component extends DCLogic {
state={};
ex(k,ok){
const s=this.state['s'+k],n=this.state['n'+k]||0,o={};
for(let i=0;i<5;i++){o['p'+i]=()=>this.setState({['s'+k]:i});o['b'+i]=s===i?(i===ok?'#2E7D4F':'#B3261E'):'#DCE0DA';o['g'+i]=s===i?(i===ok?'#E3F2E8':'#FBE4E2'):'#FFFFFF';}
for(let j=0;j<3;j++)o['d'+j]=n>j;
o.hint=()=>this.setState({['n'+k]:Math.min(3,n+1)});o.can=n<3&&s!==ok;o.wrong=s!==undefined&&s!==ok;o.right=s===ok;
return o;
}
renderVals(){
return {'''+','.join(f'e{i+1}:this.ex({i+1},{c})' for i,c in enumerate(certas))+'''};
}
}
'''+s[b:]
open(B,'w').write(s); print('quadro',len(s))
