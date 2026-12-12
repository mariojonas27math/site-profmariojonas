# Texto unico do post: daqui saem o PDF e a pagina do site
def montar(M,E,U,selo,ex,fig,f13):
    teoria=[
     U('<p>Elevar uma soma ao quadrado é multiplicá-la por ela mesma.</p>'),
     selo('Definição',f'<p>O <b>quadrado da soma</b> de dois termos é o quadrado do primeiro, mais duas vezes o primeiro pelo segundo, mais o quadrado do segundo.</p><div class="bloco">{M(f13,True,13.5)}</div><p style="margin:0">válida para quaisquer números reais {M("a")} e {M("b")}.</p>','id="def"'),
     U(f'<p id="dem"><span class="lab">Demonstração.</span> Aplicamos a propriedade distributiva:</p>'+E(r'(a+b)^{2} = (a+b)(a+b)')+E(r'(a+b)^{2} = a^{2} + ab + ba + b^{2}')+E(f13)),
     U(f'<p id="geo"><span class="lab">Interpretação geométrica.</span> Para {M("a")} e {M("b")} positivos, a área do quadrado de lado {M("a+b")} é a soma das áreas das quatro regiões.</p>'+fig(185)),
    ]
    ex1=ex(1,f'Calcule {M("41^{2}")} sem armar a conta.','<p>Escrevemos 41 como uma soma:</p>'+E(r'41^{2} = (40+1)^{2}')+E(r'41^{2} = 40^{2} + 2 \cdot 40 \cdot 1 + 1^{2}')+'<p style="margin:2px 0">Calculamos cada parcela:</p>'+E(r'40^{2} = 1\,600')+E(r'2 \cdot 40 \cdot 1 = 80')+E(r'1^{2} = 1')+'<p style="margin:2px 0">Somando as parcelas:</p>'+E(r'41^{2} = 1\,600 + 80 + 1')+E(r'41^{2} = 1\,681'),'1 681.')
    ex2=ex(2,f'Sabendo que {M("x+y=7")} e {M("xy=10")}, calcule {M("x^{2}+y^{2}")}.',E(r'(x+y)^{2} = x^{2} + 2xy + y^{2}')+E(r'7^{2} = x^{2} + y^{2} + 2 \cdot 10')+E(r'x^{2} + y^{2} = 29'),'29.')
    atencao=U('<div class="aten" id="atencao"><b><svg width="15" height="14" viewBox="0 0 22 20" fill="none" stroke="#1F2A44" stroke-width="2.4"><path d="M11 1.5 21 18.5H1z"/><path d="M11 7v5M11 14.5v1.5"/></svg> Atenção</b><div>'+M(r'(a+b)^{2} \neq a^{2} + b^{2}',True,13)+'</div></div>')
    # (enunciado, alternativas, indice da certa, dicas)
    quest=[
     (f'Um canteiro quadrado tem lado de 10 metros. O jardineiro o amplia acrescentando 2 metros ao comprimento de cada lado, e o canteiro continua quadrado. A área acrescentada, em metro quadrado, é',
      ['4','24','44','104','144'],2,
      ['O novo lado mede 12 metros.','A área acrescentada é a área nova menos a antiga.',f'Use {M("(10+2)^{2} = 10^{2}+2 \\cdot 10 \\cdot 2+2^{2}")} e retire {M("10^{2}")}.']),
     (f'O valor positivo de {M("k")} para que {M("x^{2}+kx+81")} seja o quadrado de uma soma é',
      ['9','12','15','18','27'],3,
      ['81 é o quadrado de 9.',f'Compare com {M("(x+9)^{2}")}.',f'O termo do meio é {M("2 \\cdot x \\cdot 9")}.']),
     (f'(UFG 2027) Os pitagóricos estudaram sequências de números figurados. Os números triangulares são <span style="white-space:nowrap">1, 3, 6, 10, …,</span> {M("T_n")}, …, e os números quadrados são <span style="white-space:nowrap">1, 4, 9, 16, …,</span> {M("Q_n")}, …, sendo:'+E("T_n=1+2+3+\\dots+n \\quad \\text{e} \\quad Q_n=n^{2}")+f'Definimos as variações dessas sequências como:'+E("\\Delta T=T_{n+1}-T_n \\quad \\text{e} \\quad \\Delta Q=Q_{n+1}-Q_n")+f'Qual é a expressão para a diferença {M("\\Delta Q-\\Delta T")}?',
      [M(r'\dfrac{n^{2}-n}{2}'),M('n^{2}-n'),M('n+1'),M('n'),M(r'-\dfrac{n}{2}')],3,
      [f'Cada número triangular é o anterior mais a próxima parcela: quanto vale {M("T_{n+1}-T_n")}?',f'Escreva {M("Q_{n+1}")} como {M("(n+1)^{2}")} e desenvolva.',f'{M("\\Delta Q=2n+1")} e {M("\\Delta T=n+1")}. Agora subtraia.']),
     (f'(OBMEP 2023) Seja {M("x")} um número tal que {M("x^{2}-3x+1=0")}. Qual é o valor de {M(r"x^{2}+\dfrac{1}{x^{2}}")}?',
      ['7','8','9','10','11'],0,
      [f'Note que {M("x")} não é zero. Divida a igualdade por {M("x")}.',f'Você chega a {M(r"x+\dfrac{1}{x}=3")}.',f'Eleve os dois lados ao quadrado: o dobro do produto é 2.']),
     (f'(OBMEP 2025) Qual é a soma dos algarismos do número {M("(10^{25}+25)^{2}")}?',
      ['18','19','20','25','28'],1,
      [f'Use o quadrado da soma com {M("a=10^{25}")} e {M("b=25")}.',f'As parcelas são {M("10^{50}")}, {M(r"50 \cdot 10^{25}")} e 625.','As três parcelas não se sobrepõem: some os algarismos de cada uma.']),
    ]
    return teoria,ex1,ex2,atencao,quest
