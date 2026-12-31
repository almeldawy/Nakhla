#!/usr/bin/env python3
"""Icônes « papier découpé » de Nakhla (demande playwright, Pillow et Chrome).
Depuis la racine du dépôt :  python3 outils/icone/generer-icones.py"""
import io, math, os
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
def dune(y, h, l, f):
    p = " ".join(f"L{x} {y + h*math.sin(x/l+f):.1f}" for x in range(-400, 913, 8))
    return f"M-400 960 {p} L912 960Z"
def feuille(d, c, o=9): return f'<path d="{d}" fill="#2b0f0a" opacity=".24" transform="translate(0 -{o})"/><path d="{d}" fill="{c}"/>'
FOND = ('<path d="M-400-400h1400v1400h-1400z" fill="#F7D9A3"/><circle cx="338" cy="190" r="104" fill="#2b0f0a" opacity=".16"/><circle cx="330" cy="180" r="104" fill="#FFF3CF"/>'
        + feuille(dune(326, 22, 92, .3), "#F3B45C") + feuille(dune(384, 20, 105, 2.5), "#DD7040"))
DEVANT = feuille(dune(436, 15, 98, .6), "#8C312E")
def palmier(simple):
    f = lambda a, c: f'<ellipse cx="60" cy="31" rx="10" ry="31" transform="rotate({a} 60 58)" fill="{c}"/>'
    corps = '<path d="M43 133Q35 92 47 58h26q12 34 4 75z" fill="#B9783F"/><path d="M60 58h13q12 34 4 75H66q8-38-6-75z" fill="#9A5F2C" opacity=".55"/>'
    yeux = '<circle cx="51.5" cy="84" r="8" fill="#fff"/><circle cx="68.5" cy="84" r="8" fill="#fff"/><circle cx="53" cy="85" r="4.2" fill="#3b2a1a"/><circle cx="70" cy="85" r="4.2" fill="#3b2a1a"/><path d="M52 99q8 9 16 0" stroke="#3b2a1a" stroke-width="3.6" fill="none" stroke-linecap="round"/>'
    noix = "".join(f'<circle cx="{x}" cy="{y}" r="5.5" fill="#7a3e12"/>' for x, y in ((50, 63), (59, 68), (68, 65)))
    forme = lambda c: corps + "".join(f(a, k) for a, k in zip((-80, 80, -40, 40, 0), c)) + noix
    V = ("#2E9E4F", "#2E9E4F", "#46C06A", "#46C06A", "#1F7A3D")
    ombre = '<g transform="translate(5 6)" opacity=".28" style="filter:brightness(0)">' + forme(V) + "</g>"
    return ombre + forme(V) + ("" if simple else yeux)
def svg(fond=True, sujet=True, zoom=1.0, decor=1.0, forme="carre", simple=False):
    # zoom < 1 : marge de sécurité des icônes adaptatives (Android rogne les bords)
    s = f'<g transform="translate(79 56) scale(2.95)">{palmier(simple)}</g>{DEVANT}' if sujet else ""
    autour = lambda z, c: f'<g transform="translate({256*(1-z):.1f} {256*(1-z):.1f}) scale({z})">{c}</g>'
    s, f = autour(zoom, s), autour(decor, FOND) if fond else ""
    clip = {"carre": '<rect width="512" height="512"/>', "arrondi": '<rect width="512" height="512" rx="112"/>', "rond": '<circle cx="256" cy="256" r="256"/>'}[forme]
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="1024" height="1024"><clipPath id="c">{clip}</clipPath><g clip-path="url(#c)">{f}{s}</g></svg>'
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"), args=["--no-sandbox"])
    g = b.new_page(viewport={"width": 1024, "height": 1024})
    def img(**k):
        g.set_content(f'<style>body{{margin:0}}svg{{display:block}}</style>{svg(**k)}')
        return Image.open(io.BytesIO(g.screenshot(omit_background=True))).convert("RGBA")
    arr, rond, plein = img(forme="arrondi"), img(forme="rond", zoom=.88, decor=.88), img(zoom=.76, decor=.76)
    petit, fg, bg = img(forme="arrondi", simple=True, zoom=1.1), img(fond=False, zoom=.6), img(sujet=False, decor=.6)
    b.close()
def ecrit(im, chemin, n, rgb=False):
    im = im.resize((n, n), Image.LANCZOS)
    (im.convert("RGB") if rgb else im).save(os.path.join(R, chemin), optimize=True)
I = "assets/icons/"
ecrit(arr, I+"icon-192.png", 192); ecrit(arr, I+"icon-512.png", 512); ecrit(arr, I+"logo.png", Image.open(os.path.join(R, I+"logo.png")).size[0])
ecrit(plein, I+"icon-maskable-192.png", 192, True); ecrit(plein, I+"icon-maskable-512.png", 512, True); ecrit(plein, I+"apple-touch-icon.png", 180, True)
ecrit(petit, I+"favicon-32.png", 32)
petit.save(os.path.join(R, "favicon.ico"), sizes=[(16, 16), (32, 32), (48, 48)])
A = "android/app/src/main/res/mipmap-"
for d, k in (("mdpi", 1), ("hdpi", 1.5), ("xhdpi", 2), ("xxhdpi", 3), ("xxxhdpi", 4)):
    ecrit(arr, f"{A}{d}/ic_launcher.png", int(48*k)); ecrit(rond, f"{A}{d}/ic_launcher_round.png", int(48*k))
    ecrit(fg, f"{A}{d}/ic_launcher_foreground.png", int(108*k)); ecrit(bg, f"{A}{d}/ic_launcher_background.png", int(108*k), True)
print("Icônes générées")
