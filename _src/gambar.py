#!/usr/bin/env python3
"""Ikon dan og.png Psikotesku. Jalankan dari akar repo: python3 _src/gambar.py"""
import base64, pathlib, random
from playwright.sync_api import sync_playwright
AKAR = pathlib.Path(__file__).resolve().parent.parent
IMG = AKAR / "assets" / "img"; IMG.mkdir(parents=True, exist_ok=True)
def b64(p): return "data:font/woff2;base64," + base64.b64encode((AKAR / p).read_bytes()).decode()
H = b64("assets/fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2"); T = b64("assets/fonts/tulisan-tangan-angka.woff2")
LOGO = ('<svg viewBox="0 0 30 34" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="2" width="24" height="30" rx="3" fill="#fff" stroke="#22252A" stroke-width="2"/>'
        '<rect x="8" y="12.5" width="14" height="9" rx="1.5" fill="#D4F25C"/><g font-family="Arial, sans-serif" font-weight="700" font-size="7.2" fill="#22252A" text-anchor="middle">'
        '<text x="15" y="10">4</text><text x="15" y="19.4">7</text><text x="15" y="28.6">9</text></g></svg>')
(IMG / "favicon.svg").write_text(LOGO, encoding="utf-8")
IKON = """<!doctype html><html><head><style>html,body{margin:0;width:%(s)dpx;height:%(s)dpx;background:%(bg)s;display:grid;place-items:center}svg{width:%(w)dpx;height:auto}</style></head><body>%(logo)s</body></html>"""


def lembar(isi, lajur=11, baris=9, sx=54, sy=56, seed=20270120):
    """Lembar Kraepelin yang sebagian sudah dikerjakan: angka, jawaban pulpen biru, dan garis merah di ujung tiap lajur."""
    r = random.Random(seed)
    A = [[r.randint(1, 9) for _ in range(baris)] for _ in range(lajur)]
    x, y, k0 = (lambda k: 36 + k * sx), (lambda b: 486 - b * sy), len(isi)
    o = [f'<rect x="{x(k0) - 21}" y="{y(1) - 40}" width="64" height="{sy + 52}" rx="12" fill="#D4F25C"/>']
    for k, L in enumerate(A):
        o += [f'<text x="{x(k)}" y="{y(b)}" text-anchor="middle" font-family="H" font-weight="700" font-size="37" fill="{"#9AA0AA" if k < k0 else "#22252A"}">{d}</text>' for b, d in enumerate(L)]
    for k, n in enumerate(isi):
        o += [f'<text x="{x(k) + 24}" y="{y(b) - sy / 2 + 4}" text-anchor="middle" font-family="T" font-weight="700" font-size="31" fill="#1D4FD8">{(A[k][b] + A[k][b + 1]) % 10}</text>' for b in range(n)]
    o.append('<polyline points="' + ' '.join(f'{x(k) + 24},{y(n) + 2}' for k, n in enumerate(isi)) + '" fill="none" stroke="#C8302A" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>')
    return f'<svg viewBox="0 0 {36 * 2 + (lajur - 1) * sx + 20} 520" xmlns="http://www.w3.org/2000/svg">' + ''.join(o) + '</svg>'


OG = """<!doctype html><html><head><style>
@font-face{font-family:H;src:url(%(h)s) format('woff2');font-weight:200 800}@font-face{font-family:T;src:url(%(t)s) format('woff2');font-weight:400 700}
html,body{margin:0;width:1200px;height:630px;background:#D4F25C;font-family:H;color:#22252A;overflow:hidden}
.k{position:absolute;left:60px;top:0;bottom:0;width:540px;display:flex;flex-direction:column;justify-content:center}
.m{display:flex;gap:14px;align-items:center;font-weight:750;font-size:40px;letter-spacing:-.02em;margin-bottom:30px}.m svg{width:42px;height:48px}
h1{font-size:88px;line-height:.96;letter-spacing:-.045em;font-weight:780;margin:0 0 28px}p{font-size:30px;line-height:1.32;margin:0;color:#343C22;font-weight:500}
.l{position:absolute;left:628px;top:52px;width:640px;height:640px;background:#fff;border-radius:8px;box-shadow:0 30px 60px -20px rgba(48,62,0,.55)}.l svg{position:absolute;left:6px;top:14px;width:640px}
</style></head><body><div class="k"><div class="m">%(logo)s<span>Psikotesku</span></div>
<h1>Latihan psikotes sampai hari tesmu</h1><p>Program harian, Kraepelin, dan simulasi untuk pabrik, bank, kasir, admin, dan BUMN.</p></div>
<div class="l">%(lembar)s</div></body></html>"""
with sync_playwright() as p:
    b = p.chromium.launch()
    for n, s, w, bg in [("ikon-32.png", 32, 24, "#fff"), ("ikon-180.png", 180, 112, "#D4F25C"), ("ikon-192.png", 192, 120, "#D4F25C"), ("ikon-512.png", 512, 320, "#D4F25C"), ("ikon-maskable-512.png", 512, 240, "#D4F25C")]:
        pg = b.new_page(viewport={"width": s, "height": s}); pg.set_content(IKON % {"s": s, "w": w, "logo": LOGO, "bg": bg}); pg.screenshot(path=str(IMG / n)); pg.close()
    pg = b.new_page(viewport={"width": 1200, "height": 630}); pg.set_content(OG % {"h": H, "t": T, "logo": LOGO, "lembar": lembar([4, 5, 5, 6, 5, 7, 6])}); pg.evaluate("document.fonts.ready"); pg.wait_for_timeout(300)
    pg.screenshot(path=str(IMG / "og.png")); b.close()
print("ok")
