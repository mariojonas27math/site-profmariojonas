import hashlib,os,re,subprocess,base64,shutil,tempfile
EQD='/home/claude/out/pit/eq/'
REG={}   # hash -> (tex, kind, size)
def tex(s):
    s=str(s)
    s=re.sub(r'<i>(.*?)</i>',r'\1',s)
    for a,b in (('&gt;','>'),('&lt;','<'),('−','-'),('·','\\cdot '),('±','\\pm '),('≠','\\neq '),('≥','\\geq '),('≤','\\leq '),('Δ','\\Delta '),('²','^{2}'),('³','^{3}')): s=s.replace(a,b)
    return s
def reg(t,kind,fs):
    key=hashlib.md5(f'{kind}|{fs}|{t}'.encode()).hexdigest()[:16]
    REG[key]=(t,kind,fs); return f'@@EQ{key}@@'
def fr(n,d): return f'\\dfrac{{{tex(n)}}}{{{tex(d)}}}'
def rad(s): return f'\\sqrt{{{tex(s)}}}'
def sub(s,n): return f'{{{tex(s)}}}_{{{n}}}'
def M(s,disp=False,fs=11.8):
    t=tex(s)
    if not disp: t=t.replace('\\dfrac','\\tfrac')
    return reg(t,'disp' if disp else 'inl',fs)
def chain(rows,fs=11.4):
    body=' \\\\[5pt] '.join(f'{tex(l)} & {tex(r)}' for l,r in rows)
    return reg(body,'chain',fs)
PRE=r"""\documentclass[border=0pt]{standalone}
\usepackage{amsmath,amssymb}
\usepackage{mathspec}
\setmainfont{Caladea}
\setmathsfont(Digits,Latin){Caladea}
\setmathsfont(Greek){Caladea}
\setmathrm{Caladea}
\newsavebox{\eqbox}
\begin{document}
"""
def _one(k):
    t,kind,fs=REG[k]
    tmp=tempfile.mkdtemp(prefix='mjeq_')
    mk='\\rlap{.}'
    inner={'chain':'$\\displaystyle\\begin{aligned}'+t+'\\end{aligned}$','disp':mk+'$\\displaystyle '+t+'$','inl':mk+'$'+t+'$'}[kind]
    open(tmp+'/e.tex','w').write(PRE+f'\\fontsize{{{fs}}}{{{fs}}}\\selectfont\\sbox{{\\eqbox}}{{{inner}}}\\immediate\\write16{{MJDP \\the\\dp\\eqbox}}\\usebox{{\\eqbox}}\\end{{document}}\n')
    subprocess.run(['xelatex','-interaction=nonstopmode','e.tex'],cwd=tmp,capture_output=True,text=True,timeout=120)
    log=open(tmp+'/e.log',errors='ignore').read()
    m=re.search(r'MJDP ([\d.]+)pt',log)
    if not m or not os.path.exists(tmp+'/e.pdf'):
        print(t); print(log[-800:]); raise SystemExit('eq falhou')
    subprocess.run(['pdftocairo','-svg',tmp+'/e.pdf',EQD+k+'.svg'],check=True)
    sv=open(EQD+k+'.svg').read(); dpv=m.group(1)
    if kind!='chain':
        H=float(re.search(r'height="([\d.]+)"',sv).group(1))
        mu=re.search(r'<use[^>]*y="([\d.]+)"[^>]*/>',sv)
        dpv=str(H-float(mu.group(1))); sv=sv.replace(mu.group(0),'',1)
        open(EQD+k+'.svg','w').write(sv)
    open(EQD+k+'.dp','w').write(dpv); shutil.rmtree(tmp,ignore_errors=True)
def compile_missing():
    need=[k for k in REG if not os.path.exists(EQD+k+'.svg')]
    if not need: return
    from concurrent.futures import ThreadPoolExecutor
    with ThreadPoolExecutor(3) as ex: list(ex.map(_one,need))
def resolve(html):
    compile_missing()
    def rep(m):
        k=m.group(1); pu=m.group(2); t,kind,fs=REG[k]
        svg=open(EQD+k+'.svg').read(); dp=float(open(EQD+k+'.dp').read())
        w=float(re.search(r'width="([\d.]+)',svg).group(1))*96/72; h=float(re.search(r'height="([\d.]+)',svg).group(1))*96/72
        d=base64.b64encode(svg.encode()).decode()
        if kind=='chain':
            return f'<img alt="" src="data:image/svg+xml;base64,{d}" style="display:block;width:{w:.1f}px;height:{h:.1f}px;margin:5px 0 5px 4px">'+pu
        if kind=='disp':
            return f'<img alt="" src="data:image/svg+xml;base64,{d}" style="display:inline-block;width:{w:.1f}px;height:{h:.1f}px;vertical-align:{-dp*96/72:.2f}px">'+pu
        img=f'<img alt="" src="data:image/svg+xml;base64,{d}" style="display:inline-block;width:{w:.1f}px;height:{h:.1f}px;vertical-align:{-dp*96/72:.2f}px{';margin-right:-1px' if pu else ''}">'
        return f'<span style="white-space:nowrap">{img}{pu}</span>' if pu else img
    return re.sub(r'@@EQ([0-9a-f]{16})@@([.,;:?]?)',rep,html)
