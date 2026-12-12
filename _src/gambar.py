#!/usr/bin/env python3
"""Ikon dan og.png Psikotesku. Jalankan dari akar repo: python3 _src/gambar.py"""
import base64, pathlib
from playwright.sync_api import sync_playwright
AKAR = pathlib.Path(__file__).resolve().parent.parent
IMG = AKAR / "assets" / "img"; IMG.mkdir(parents=True, exist_ok=True)
def b64(p): return "data:font/woff2;base64," + base64.b64encode((AKAR / p).read_bytes()).decode()
B = b64("assets/fonts/atkinson-hyperlegible-latin-700-normal.woff2"); R = b64("assets/fonts/atkinson-hyperlegible-latin-400-normal.woff2")
LOGO = ('<svg viewBox="0 0 30 34" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="2" width="24" height="30" rx="3" fill="#fff" stroke="#22252A" stroke-width="2"/>'
        '<rect x="8" y="12.5" width="14" height="9" rx="1.5" fill="#D4F25C"/><g font-family="Arial, sans-serif" font-weight="700" font-size="7.2" fill="#22252A" text-anchor="middle">'
        '<text x="15" y="10">4</text><text x="15" y="19.4">7</text><text x="15" y="28.6">9</text></g></svg>')
(IMG / "favicon.svg").write_text(LOGO, encoding="utf-8")
IKON = """<!doctype html><html><head><style>html,body{margin:0;width:%(s)dpx;height:%(s)dpx;background:%(bg)s;display:grid;place-items:center}svg{width:%(w)dpx;height:auto}</style></head><body>%(logo)s</body></html>"""
OG = """<!doctype html><html><head><style>
@font-face{font-family:A;src:url(%(b)s) format('woff2');font-weight:700}@font-face{font-family:A;src:url(%(r)s) format('woff2');font-weight:400}
html,body{margin:0;width:1200px;height:630px;background:#fff;font-family:A;color:#22252A;overflow:hidden}
.w{display:grid;grid-template-columns:640px 1fr;height:100%%;align-items:center}.k{padding-left:64px}
.m{display:flex;gap:12px;align-items:center;font-weight:700;font-size:40px;margin-bottom:26px}.m svg{width:40px;height:46px}
h1{font-size:70px;line-height:1.03;margin:0 0 22px}p{font-size:29px;line-height:1.35;margin:0;color:#555B66}
.lj{justify-self:center;border:3px solid #22252A;border-radius:22px;padding:18px 40px;box-shadow:14px 14px 0 #D4F25C;font-weight:700;font-size:58px;line-height:76px;text-align:center}
.lj div{display:grid;grid-template-columns:70px 50px;color:#9AA0AA}.lj .a{background:#D4F25C;color:#22252A;border-radius:12px}.lj span:last-child{font-size:34px;color:#555B66;transform:translateY(38px)}
</style></head><body><div class="w"><div class="k"><div class="m">%(logo)s<span>Psikotesku</span></div>
<h1>Latihan psikotes kerja, langsung di HP</h1><p>Kraepelin, Pauli, deret angka, hitungan cepat, verbal, dan ketelitian.</p></div>
<div class="lj"><div><span>3</span><span></span></div><div class="a"><span>8</span><span></span></div><div class="a"><span>6</span><span>4</span></div><div><span>9</span><span>5</span></div><div><span>7</span><span>6</span></div><div><span>2</span><span></span></div></div></div></body></html>"""
with sync_playwright() as p:
    b = p.chromium.launch()
    for n, s, w, bg in [("ikon-32.png", 32, 24, "#fff"), ("ikon-180.png", 180, 112, "#D4F25C"), ("ikon-192.png", 192, 120, "#D4F25C"), ("ikon-512.png", 512, 320, "#D4F25C"), ("ikon-maskable-512.png", 512, 240, "#D4F25C")]:
        pg = b.new_page(viewport={"width": s, "height": s}); pg.set_content(IKON % {"s": s, "w": w, "logo": LOGO, "bg": bg}); pg.screenshot(path=str(IMG / n)); pg.close()
    pg = b.new_page(viewport={"width": 1200, "height": 630}); pg.set_content(OG % {"b": B, "r": R, "logo": LOGO}); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300)
    pg.screenshot(path=str(IMG / "og.png")); b.close()
print("ok")
