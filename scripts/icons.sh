#!/bin/bash
# Renders the launcher icon from the vector sources into every Android density.
# Chrome does the rasterising, so the output is a real SVG renderer, not a
# hand-drawn approximation.
#
# Legacy icons (48-192 px) get the cream card and the pale halo from the
# reference; the adaptive foreground (108dp canvas) stays transparent so the
# launcher's own background and mask apply.
set -e
cd "$(dirname "$0")/.."
RES=android/res
CHROME=${CHROME:-google-chrome}
TMP=$(mktemp -d)
CREAM="#FFF7EC"
HALO="#FDEBD8"

render() { # svg size out pad shape(art|square|circle)
    local svg=$1 size=$2 out=$3 pad=${4:-0} shape=${5:-art}
    local inner=$(python3 -c "print(int($size * (1 - 2 * $pad)))")
    local off=$(( (size - inner) / 2 ))
    local radius=0
    local halo=0
    if [ "$shape" = "square" ]; then radius=$(python3 -c "print(int($size * 0.22))"); halo=$(python3 -c "print(int($size * 0.86))"); fi
    if [ "$shape" = "circle" ]; then radius=$(python3 -c "print(int($size * 0.5))"); halo=$(python3 -c "print(int($size * 0.86))"); fi
    local bg="transparent"
    local halohtml=""
    if [ "$shape" != "art" ]; then
        bg=$CREAM
        local hoff=$(( (size - halo) / 2 ))
        halohtml="<div style=\"position:absolute;left:${hoff}px;top:${hoff}px;width:${halo}px;height:${halo}px;border-radius:50%;background:${HALO}\"></div>"
    fi
    cat > "$TMP/page.html" <<HTML
<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;padding:0;background:transparent}
.card{position:absolute;inset:0;border-radius:${radius}px;background:${bg}}
img{position:absolute;left:${off}px;top:${off}px;width:${inner}px;height:${inner}px}
</style></head><body><div class="card"></div>${halohtml}<img src="file://$PWD/$svg"></body></html>
HTML
    "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
        --default-background-color=00000000 --window-size=$size,$size \
        --user-data-dir="$TMP/profile" --virtual-time-budget=2000 \
        --screenshot="$out" "file://$TMP/page.html" >/dev/null 2>&1
    identify -format "%f %wx%h\n" "$out"
}

for pair in "mdpi 48" "hdpi 72" "xhdpi 96" "xxhdpi 144" "xxxhdpi 192"; do
    set -- $pair
    mkdir -p "$RES/mipmap-$1"
    if [ "$2" -le 72 ]; then src=icon/apricot-simple.svg; else src=icon/apricot-full.svg; fi
    render "$src" "$2" "$RES/mipmap-$1/ic_launcher.png" 0.09 square
    render "$src" "$2" "$RES/mipmap-$1/ic_launcher_round.png" 0.09 circle
done

for pair in "mdpi 108" "hdpi 162" "xhdpi 216" "xxhdpi 324" "xxxhdpi 432"; do
    set -- $pair
    render icon/apricot-full.svg "$2" "$RES/mipmap-$1/ic_launcher_foreground.png" 0.20 art
done

echo "icons rendered"
