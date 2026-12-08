#!/usr/bin/env bash
# Converte um Word (.docx) em Markdown com equações em $...$, como ponto de partida.
# O Word do ChatGPT não traz as marcações do formato (::: exemplo, @dicas...), então o resultado
# precisa ser ajustado ao formato de docs/FORMATO-POST-MD.md. O ideal é o ChatGPT já entregar em .md.
# Uso: docx_para_md.sh entrada.docx saida.md
pandoc "$1" -t markdown+tex_math_dollars --wrap=none -o "$2"
echo "gerado $2 (ajuste ao formato do post antes de rodar gerar.py)"
