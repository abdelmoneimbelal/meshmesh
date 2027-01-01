#!/bin/bash
# Renders one icon direction into the full Android set, plus preview sizes.
# usage: scripts/icon-set.sh <direction-dir> <adaptive-background-hex> <res-out> <preview-out>
set -e
DIR=$1; BG=$2; RES=$3; OUT=$4
CHROME=${CHROME:-google-chrome}
TMP=$(mktemp -d)

render() { # svg size out pad shape
    local svg=$1 size=$2 out=$3 pad=${4:-0} shape=${5:-plain}
    local inner=$(python3 -c "print(max(1, int($size * (1 - 2 * $pad))))")
    local off=$(( (size - inner) / 2 ))
    local radius=0
    [ "$shape" = "circle" ] && radius=$(python3 -c "print(int($size / 2))")
    # Rasterise large and downscale: crisper at 48 px, and it avoids Chrome
    # writing a half-drawn file at small window sizes.
    local big=$(( size * 4 ))
    [ "$big" -lt 512 ] && big=512
    local binner=$(python3 -c "print(int($big * (1 - 2 * $pad)))")
    local boff=$(( (big - binner) / 2 ))
    local bradius=$(python3 -c "print(int($radius * $big / $size))")
    cat > "$TMP/p.html" <<HTML
<!doctype html><html><head><meta charset="utf-8"><style>
html,body{margin:0;padding:0;background:transparent}
img{position:absolute;left:${boff}px;top:${boff}px;width:${binner}px;height:${binner}px;
    border-radius:${bradius}px}
</style></head><body><img src="file://$PWD/$svg"></body></html>
HTML
    # A fresh profile per shot: a reused one makes Chrome exit early and write a
    # blank file, which is how a launcher icon ships as an empty square.
    local attempt=0
    while [ $attempt -lt 3 ]; do
        attempt=$((attempt + 1))
        local profile
        profile=$(mktemp -d)
        "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
            --default-background-color=00000000 --window-size=$big,$big \
            --user-data-dir="$profile" --virtual-time-budget=1500 \
            --screenshot="$out" "file://$TMP/p.html" >/dev/null 2>&1 || true
        rm -rf "$profile"
        # A blank or half-drawn PNG is the failure mode that matters, and file
        # size does not catch it: check how much of the canvas is actually painted.
        magick "$out" -resize "${size}x${size}" -strip "$out" 2>/dev/null || true
        local cov
        cov=$(magick "$out" -alpha extract -format "%[fx:mean]" info: 2>/dev/null || echo 0)
        local floor=0.5
        [ "$pad" != "0" ] && floor=0.08
        if awk -v c="$cov" -v f="$floor" 'BEGIN{exit !(c > f)}'; then return 0; fi
        sleep 0.2
    done
    echo "render failed for $out ($(stat -c%s "$out" 2>/dev/null || echo 0) bytes)" >&2
    return 1
}

mkdir -p "$OUT"
for pair in "mdpi 48" "hdpi 72" "xhdpi 96" "xxhdpi 144" "xxxhdpi 192"; do
    set -- $pair
    mkdir -p "$RES/mipmap-$1"
    render "$DIR/full.svg" "$2" "$RES/mipmap-$1/ic_launcher.png" 0 plain
    render "$DIR/full.svg" "$2" "$RES/mipmap-$1/ic_launcher_round.png" 0 circle
done
for pair in "mdpi 108" "hdpi 162" "xhdpi 216" "xxhdpi 324" "xxxhdpi 432"; do
    set -- $pair
    render "$DIR/foreground.svg" "$2" "$RES/mipmap-$1/ic_launcher_foreground.png" 0.17 plain
done
render "$DIR/full.svg" 48 "$OUT/48.png" 0 plain
render "$DIR/full.svg" 192 "$OUT/192.png" 0 plain
echo "$BG" > "$OUT/background.txt"
echo "rendered $DIR"
