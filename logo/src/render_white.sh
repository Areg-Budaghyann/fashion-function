#!/bin/zsh
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
cd "$(dirname "$0")"
mkdir -p ../white-background
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=2000,800 --screenshot="../white-background/logo-horizontal.png" "file://$PWD/white-logo-horizontal.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=1600,1600 --screenshot="../white-background/logo-stacked.png" "file://$PWD/white-logo-stacked.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=1024,1024 --screenshot="../white-background/app-icon.png" "file://$PWD/white-app-icon.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=1024,1024 --screenshot="../white-background/symbol.png" "file://$PWD/white-symbol.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=512,512 --screenshot="../white-background/favicon-512.png" "file://$PWD/white-favicon-512.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=180,180 --screenshot="../white-background/favicon-180.png" "file://$PWD/white-favicon-180.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --virtual-time-budget=4000 --window-size=32,32 --screenshot="../white-background/favicon-32.png" "file://$PWD/white-favicon-32.html" 2>/dev/null
