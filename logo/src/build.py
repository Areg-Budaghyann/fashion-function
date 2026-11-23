"""Builds Fashion Function logo HTML pages; render.sh turns them into PNGs."""
import sys

def mark(stroke, accent, sw=7):
    # f(x): math-italic f, brackets, scissors as the x. One stroke weight throughout.
    return f'''<svg class="mark" viewBox="15 0 180 120" xmlns="http://www.w3.org/2000/svg" fill="none"
  stroke="{stroke}" stroke-width="{sw}" stroke-linecap="round" stroke-linejoin="round">
  <path d="M26 110 C36 112 41 104 43 92 L55 30 C58 15 66 9 79 12"/>
  <path d="M38 47 H67"/>
  <path d="M100 12 C83 38 83 82 100 108"/>
  <path d="M170 12 C187 38 187 82 170 108"/>
  <path d="M113 24 L148 80"/>
  <path d="M157 24 L122 80"/>
  <circle cx="116.2" cy="89.3" r="11"/>
  <circle cx="153.8" cy="89.3" r="11"/>
  <circle cx="135" cy="59.2" r="4.2" fill="{accent}" stroke="none"/>
</svg>'''

FONT = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Unbounded:wght@500;700&display=block">'

def page(w, h, bg, body, extra=""):
    return f'''<!doctype html><html><head><meta charset="utf-8">{FONT}<style>
html,body{{margin:0;width:{w}px;height:{h}px;background:{bg};}}
body{{display:flex;align-items:center;justify-content:center;font-family:Unbounded,sans-serif;}}
.word{{font-weight:500;letter-spacing:-0.03em;line-height:0.98;}}
{extra}</style></head><body>{body}</body></html>'''

CORAL, CREAM, INK, BLUSH, ORANGE = "#BC6266", "#FAF8F5", "#33312E", "#E7B9AB", "#D27D54"

def horizontal(bg, stroke, accent, text):
    return page(2000, 800, bg, f'''<div style="display:flex;align-items:center;gap:70px">
      <div style="width:620px">{mark(stroke, accent)}</div>
      <div class="word" style="font-size:150px;color:{text}">Fashion<br>Function</div></div>''')

def stacked(bg, stroke, accent, text):
    return page(1600, 1600, bg, f'''<div style="display:flex;flex-direction:column;align-items:center;gap:70px">
      <div style="width:900px">{mark(stroke, accent)}</div>
      <div class="word" style="font-size:132px;color:{text}">Fashion Function</div></div>''')

def icon(bg, stroke, accent):
    return page(1024, 1024, bg, f'<div style="width:780px">{mark(stroke, accent, 8)}</div>')

pages = {
  "logo-horizontal-coral": horizontal(CORAL, CREAM, INK, CREAM),
  "logo-horizontal-light": horizontal("transparent", CORAL, ORANGE, INK),
  "logo-horizontal-white": horizontal("transparent", CREAM, BLUSH, CREAM),
  "logo-stacked-coral": stacked(CORAL, CREAM, INK, CREAM),
  "logo-stacked-light": stacked("transparent", CORAL, ORANGE, INK),
  "app-icon": icon(CORAL, CREAM, INK),
  "favicon-mark": page(512, 512, "transparent", f'<div style="width:470px">{mark(CORAL, ORANGE, 9)}</div>'),
}
sizes = {"logo-horizontal-coral": (2000,800), "logo-horizontal-light": (2000,800), "logo-horizontal-white": (2000,800),
         "logo-stacked-coral": (1600,1600), "logo-stacked-light": (1600,1600), "app-icon": (1024,1024), "favicon-mark": (512,512)}
for name, html in pages.items():
    open(f"{name}.html", "w").write(html)
with open("render.sh", "w") as f:
    f.write('#!/bin/zsh\nCHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"\ncd "$(dirname "$0")"\n')
    for name, (w, h) in sizes.items():
        f.write(f'"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size={w},{h} --screenshot="../{name}.png" "file://$PWD/{name}.html" 2>/dev/null\n')
