#!/bin/bash
# bash bauen.sh 01 : rendert, vertont und prueft eine Folge. Stimme unter ../material/vNN.mp3, Woerter wNN.json, Ergebnis output/koepcke/
set -e; cd "$(dirname "$0")"; N=$1; R=../../..; M=$PWD/../material; Z=$PWD/$R/output/koepcke; mkdir -p "$Z"
E=$(grep -o 'ENDE=[0-9.]*' folge$N/zeiten.js | cut -d= -f2)
[ "$2" = ton ] || { node signale.mjs folge$N; (cd folge$N; node ../../../../studio/stile/render.mjs index.html video "$M/bild$N.mp4" $E 24 ${W:-2}); rm -rf "$M/bild$N.mp4.parts"; }
ffmpeg -v error -y -i "$M/v$N.mp3" -ar 48000 -ac 1 "$M/v$N.wav"
DAUER=$E python3 klang.py $N "$M/v$N.wav" "$M/bild$N.mp4" "$Z/koepcke_$N.mp4"; rm -f "$Z/koepcke_$N.mp4.wav"
python3 $R/studio/gate.py "$Z/koepcke_$N.mp4" --stimme "$M/v$N.mp3" --words "$M/w$N.json" --skript ../skript/short_$N.txt
