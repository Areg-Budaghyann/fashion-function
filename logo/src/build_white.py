"""White-background set: coral mark, orange pivot, ink wordmark."""
from build import horizontal, stacked, icon, page, mark, CORAL, INK, ORANGE
W = "#FFFFFF"
pages = {
  "logo-horizontal": (horizontal(W, CORAL, ORANGE, INK), 2000, 800),
  "logo-stacked": (stacked(W, CORAL, ORANGE, INK), 1600, 1600),
  "app-icon": (icon(W, CORAL, ORANGE), 1024, 1024),
  "symbol": (page(1024, 1024, W, f'<div style="width:820px">{mark(CORAL, ORANGE, 8)}</div>'), 1024, 1024),
  "favicon-512": (page(512, 512, W, f'<div style="width:470px">{mark(CORAL, ORANGE, 9)}</div>'), 512, 512),
  "favicon-180": (page(180, 180, W, f'<div style="width:162px">{mark(CORAL, ORANGE, 10)}</div>'), 180, 180),
  "favicon-32": (page(32, 32, W, f'<div style="width:31px">{mark(CORAL, ORANGE, 12)}</div>'), 32, 32),
}
with open("render_white.sh", "w") as f:
    f.write('#!/bin/zsh\nCHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"\ncd "$(dirname "$0")"\nmkdir -p ../white-background\n')
    for name, (html, w, h) in pages.items():
        open(f"white-{name}.html", "w").write(html)
        f.write(f'"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size={w},{h} --screenshot="../white-background/{name}.png" "file://$PWD/white-{name}.html" 2>/dev/null\n')
