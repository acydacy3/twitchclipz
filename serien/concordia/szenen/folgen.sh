#!/usr/bin/env bash
# bash folgen.sh 01 : rendert, vertont und prueft eine Folge. "folgen.sh 01 ton" nimmt das vorhandene Bild. Ergebnis output/concordia/
# Ton: Klaenge und Mischung aus ralston/szenen/folgenklang.py, je Folge nur folgeNN/ton.py. W = Render-Prozesse, B = Bilder/s
set -e; cd "$(dirname "$0")"; N=$1; R=$(realpath ../../..); Z=$R/output/concordia; M=$Z/zwischen; mkdir -p "$M"
E=$(grep -o 'ENDE=[0-9.]*' folge$N/zeiten.js | cut -d= -f2)
[ "$2" = ton ] || { (cd folge$N; node $R/studio/stile/render.mjs index.html video "$M/bild$N.mp4" $E ${B:-30} ${W:-3}); rm -rf "$M/bild$N.mp4.parts"; }
ffmpeg -v error -y -i ../voiceover/short_$N.mp3 -ar 48000 -ac 1 -c:a pcm_s16le "$M/v$N.wav"
SZENEN=$PWD DAUER=$E CRF=${C:-19} python3 ../../ralston/szenen/folgenklang.py $N "$M/v$N.wav" "$M/bild$N.mp4" "$Z/concordia_$N.mp4"; rm -f "$Z/concordia_$N.mp4.wav"
python3 $R/studio/gate.py "$Z/concordia_$N.mp4" --stimme ../voiceover/short_$N.mp3 --words ../words/short_$N.json --skript ../skript/short_$N.txt
