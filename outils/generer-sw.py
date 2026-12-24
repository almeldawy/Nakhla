#!/usr/bin/env python3
"""Régénère sw.js : liste de TOUS les fichiers du site + version calculée sur leur contenu.
À relancer après chaque modification du site :  python3 outils/generer-sw.py"""
import hashlib, json, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EXCL_DIR = {"outils", ".git", ".github", "android", "vitrine"}
EXCL_FILE = {"sw.js", "vitrine.json", ".DS_Store", "Thumbs.db", "README.md", "LISEZ-MOI.txt"}  # documentation : inutile hors connexion (et README.md n’est pas servi tel quel par GitHub Pages)
files = []
for d, dirs, fs in os.walk(ROOT):
    dirs[:] = sorted(x for x in dirs if x not in EXCL_DIR and not x.startswith("."))
    for f in sorted(fs):
        if f in EXCL_FILE or f.startswith("."): continue
        files.append(os.path.relpath(os.path.join(d, f), ROOT).replace(os.sep, "/"))
files.sort(key=lambda p: (p != "index.html", p))
h = hashlib.sha256()
for p in files:
    h.update(p.encode()); h.update(open(os.path.join(ROOT, p), "rb").read())
ver = h.hexdigest()[:12]
tpl = open(os.path.join(ROOT, "outils", "sw-modele.js"), encoding="utf-8").read()
out = tpl.replace("__VERSION__", ver).replace("__FILES__", json.dumps(["./"] + files, ensure_ascii=False))
open(os.path.join(ROOT, "sw.js"), "w", encoding="utf-8").write(out)
print(f"sw.js : version {ver}, {len(files)} fichiers (+ « ./ »)")
