#!/usr/bin/env bash
# Uso (da raiz do repositório): tools/gerador-post/construir.sh <slug>
# Faz: build -> PDF -> build -> verificações visuais. Capturas em /tmp/post-<slug>/
set -e
slug="$1"; [ -z "$slug" ] && { echo "uso: construir.sh <slug>"; exit 1; }
node build.js | tail -1
python3 tools/gerar_pdf.py "$slug" | tail -1
node build.js | tail -1
python3 tools/gerador-post/verificar.py "$slug"
