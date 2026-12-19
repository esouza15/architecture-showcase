#!/usr/bin/env python3
"""Builds index.html (self-contained) from index.modular.html for htmlpreview.github.io.

htmlpreview cannot reliably load relative CSS/JS, so this script:
  1. inlines style.css, global.css, the page CSS and the page JS;
  2. drops the local @font-face rules (fonts come from Google Fonts);
  3. rewrites assets/img/ paths to absolute raw.githubusercontent.com URLs.
Usage: python3 build_preview.py [user] [repo] [branch]
"""
import re, sys
user, repo, branch = (sys.argv[1:4] + ["esouza15", "architecture-showcase", "main"][len(sys.argv[1:4]):])
raw = f"https://raw.githubusercontent.com/{user}/{repo}/{branch}/liberi-ebooks/"
rd = lambda p: open(p, encoding="utf-8").read()
h = rd("index.modular.html")

def css(m):
    t = rd(m.group(1))
    t = re.sub(r"@font-face\{[^}]*\}\n?", "", t)
    return f"<style>\n{t}\n</style>"
h = re.sub(r'<link rel="stylesheet" href="((?:style|assets/css/[^"]+)\.css)">', css, h)
h = re.sub(r'<script src="(assets/js/[^"]+)"></script>',
           lambda m: f"<script>\n{rd(m.group(1))}\n</script>" if rd(m.group(1)).strip() else "", h)
h = h.replace('"assets/img/', f'"{raw}assets/img/')
open("index.html", "w", encoding="utf-8").write(h)
print("index.html built ->", raw)
