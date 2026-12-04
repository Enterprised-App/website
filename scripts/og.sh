#!/bin/sh
# Renders scripts/og.html to public/og.png (1200x630) with headless Chrome.
cd "$(dirname "$0")/.." && "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1200,630 --screenshot="$PWD/public/og.png" "file://$PWD/scripts/og.html"
