#!/usr/bin/env bash
# Stiltest neu bauen: bauen.sh ziel_ordner [stil ...]   (je Stil rund 20-45 s Bild, dazu Ton)
set -e; H=$(cd "$(dirname "$0")" && pwd); Z=$(realpath -m "$1"); shift; mkdir -p "$Z"
D=$(grep -o '"ende": [0-9.]*' "$H/zeiten.js" | cut -d' ' -f2); ffmpeg -v error -y -i "$H/../voiceover/test_stil.mp3" -ar 48000 -ac 1 -c:a pcm_s16le "$Z/stimme.wav"
for s in ${@:-comic zeichentrick pixel ps2 bilderbuch lowpoly}; do f=24; [ $s = pixel ] && f=30; c=17; [ $s = ps2 ] && c=22; [ $s = lowpoly ] && c=19
  (cd "$H/$s" && node ../../../../studio/stile/render.mjs index.html video "$Z/$s.bild.mp4" $D $f 3); DAUER=$D CRF=$c python3 "$H/klang.py" $s "$Z/stimme.wav" "$Z/$s.bild.mp4" "$Z/$s.mp4"; done
