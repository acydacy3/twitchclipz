#!/usr/bin/env bash
# Langvideo 16:9 aus folgelang/ (plan.js: welche Szene welcher Folge wann, neu.js neue Szenen, quer.js Breitbild). "lang.sh ton" behaelt das Bild, "lang.sh thumb" nur Vorschaubild. W = Render-Prozesse, B = Bilder/s
# Zeiten vorher: SZENEN=$PWD python3 ../../ralston/szenen/folgen.py zeiten lang ../words/short_lang.json (Untertitelgruppen und Schnitte aus folgelang/text.txt)
set -e; cd "$(dirname "$0")"; R=$(realpath ../../..); Z=$R/output/concordia; M=$Z/zwischen; mkdir -p "$M"
T=$(mktemp -d); (cd folgelang; node $R/studio/stile/render.mjs "index.html?thumb&f=neu" still 1 "$T"); ffmpeg -v error -y -i "$T/00100.jpg" -vf scale=1280:720:flags=lanczos -q:v 2 "$Z/concordia_lang.jpg"
[ "$1" = thumb ] && exit 0
E=$(grep -o 'ENDE=[0-9.]*' folgelang/zeiten.js | cut -d= -f2)
[ "$1" = ton ] || { (cd folgelang; node $R/studio/stile/render.mjs index.html video "$M/bildlang.mp4" $E ${B:-30} ${W:-3}); rm -rf "$M/bildlang.mp4.parts"; }
ffmpeg -v error -y -i ../voiceover/short_lang.mp3 -ar 48000 -ac 1 -c:a pcm_s16le "$M/vlang.wav"
SZENEN=$PWD DAUER=$E CRF=${C:-19} python3 ../../ralston/szenen/folgenklang.py lang "$M/vlang.wav" "$M/bildlang.mp4" "$Z/concordia_lang.mp4"; rm -f "$Z/concordia_lang.mp4.wav"
python3 $R/studio/gate.py "$Z/concordia_lang.mp4" --stimme ../voiceover/short_lang.mp3 --words ../words/short_lang.json --skript ../skript/short_lang.txt
