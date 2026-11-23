#!/bin/zsh
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
cd "$(dirname "$0")"
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=2000,800 --screenshot="../logo-horizontal-coral.png" "file://$PWD/logo-horizontal-coral.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=2000,800 --screenshot="../logo-horizontal-light.png" "file://$PWD/logo-horizontal-light.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=2000,800 --screenshot="../logo-horizontal-white.png" "file://$PWD/logo-horizontal-white.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=1600,1600 --screenshot="../logo-stacked-coral.png" "file://$PWD/logo-stacked-coral.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=1600,1600 --screenshot="../logo-stacked-light.png" "file://$PWD/logo-stacked-light.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=1024,1024 --screenshot="../app-icon.png" "file://$PWD/app-icon.html" 2>/dev/null
"$CHROME" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 --default-background-color=00000000 --virtual-time-budget=4000 --window-size=512,512 --screenshot="../favicon-mark.png" "file://$PWD/favicon-mark.html" 2>/dev/null
