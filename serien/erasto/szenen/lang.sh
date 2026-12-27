#!/usr/bin/env bash
# Langvideo 16:9 aus lang/ (Szenen aus folgeganz, Text und Ton von ganz). "lang.sh ton" behaelt das Bild, "lang.sh thumb" nur Vorschaubild. W = Render-Prozesse, B = Bilder/s
set -e; cd "$(dirname "$0")"; R=$(realpath ../../..); Z=$R/output/erasto; M=$Z/zwischen; mkdir -p "$M"
T=$(mktemp -d); (cd lang; node $R/studio/stile/render.mjs "index.html?thumb" still 1 "$T"); ffmpeg -v error -y -i "$T/00100.jpg" -vf scale=1280:720:flags=lanczos -q:v 2 "$Z/erasto_lang_thumb.jpg"
[ "$1" = thumb ] && exit 0
E=$(grep -o 'ENDE=[0-9.]*' folgeganz/zeiten.js | cut -d= -f2)
[ "$1" = ton ] || { (cd lang; node $R/studio/stile/render.mjs index.html video "$M/bildlang.mp4" $E ${B:-30} ${W:-3}); rm -rf "$M/bildlang.mp4.parts"; }
ffmpeg -v error -y -i ../voiceover/short_ganz.mp3 -ar 48000 -ac 1 -c:a pcm_s16le "$M/vlang.wav"
SZENEN=$PWD DAUER=$E CRF=${C:-19} python3 ../../ralston/szenen/folgenklang.py ganz "$M/vlang.wav" "$M/bildlang.mp4" "$Z/erasto_lang.mp4"; rm -f "$Z/erasto_lang.mp4.wav"
python3 $R/studio/gate.py "$Z/erasto_lang.mp4" --stimme ../voiceover/short_ganz.mp3 --words ../words/short_ganz.json --skript ../skript/short_ganz.txt
