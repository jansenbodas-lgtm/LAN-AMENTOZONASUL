"""Gera miniaturas de 900 px (img/t/...) para os cards da home e as miniaturas do carrossel.

Uso: python3 scripts/miniaturas.py   (só cria as que faltam; --todas recria tudo)
"""
import os, sys
from PIL import Image

RAIZ = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "img")
LARG = 900
todas = "--todas" in sys.argv
n = 0
for d, _, fs in os.walk(os.path.join(RAIZ, "e")):
    for f in fs:
        if not f.endswith(".webp") or f.startswith("planta"):
            continue
        src = os.path.join(d, f)
        dst = os.path.join(RAIZ, "t", os.path.relpath(src, RAIZ))
        if not todas and os.path.exists(dst) and os.path.getmtime(dst) >= os.path.getmtime(src):
            continue
        os.makedirs(os.path.dirname(dst), exist_ok=True)
        im = Image.open(src).convert("RGB")
        if im.width > LARG:
            im = im.resize((LARG, round(im.height * LARG / im.width)), Image.LANCZOS)
        im.save(dst, "WEBP", quality=72, method=6)
        n += 1
print(n, "miniaturas geradas")
