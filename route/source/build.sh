#!/bin/bash
# Збирає route/index.html з route/source. Перший раз: npm install
set -e; cd "$(dirname "$0")"
npx tailwindcss -i src/in.css -o out.css --minify
python3 - <<'P'
import re
r=lambda p:open(p,encoding='utf8').read()
fav=r('../../assets/favicon.svg')
mark=re.sub(r'fill="#E7FF6F"','fill="#0a0a0a"',''.join(re.findall(r'<path[^>]*>(?:</path>)?',fav)),flags=re.I)
js=r('src/data.js')+r('src/app.js').replace('{{MARK}}',mark)+r('src/demo.js')
html=f'''<!DOCTYPE html>
<html lang="uk"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex">
<title>Документи — Підписюк</title><link rel="icon" href="../assets/favicon.svg">
<style>{r('../../assets/fonts.css')}</style><style>{r('out.css')}</style></head><body>
{r('src/body.html')}<script>
{js}</script></body></html>'''
open('../index.html','w',encoding='utf8').write(html)
P
