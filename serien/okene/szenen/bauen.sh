#!/bin/bash
# bash bauen.sh 01 : rendert, vertont und prueft eine Folge. "bash bauen.sh 01 ton" nimmt das vorhandene Bild. Ergebnis output/okene/
set -e; cd "$(dirname "$0")"; N=$1; R=../../..; M=$PWD/../material; Z=$PWD/$R/output/okene; mkdir -p "$Z" "$M"
E=$(grep -o 'ENDE=[0-9.]*' folge$N/zeiten.js | cut -d= -f2)
[ "$2" = ton ] || { (cd folge$N; node ../../../../studio/stile/render.mjs index.html video "$M/bild$N.mp4" $E 24 ${W:-4}); rm -rf "$M/bild$N.mp4.parts"; }
ffmpeg -v error -y -i ../voiceover/short_$N.mp3 -ar 48000 -ac 1 "$M/v$N.wav"
DAUER=$E python3 klang.py $N "$M/v$N.wav" "$M/bild$N.mp4" "$Z/okene_$N.mp4"; rm -f "$Z/okene_$N.mp4.wav"
python3 $R/studio/gate.py "$Z/okene_$N.mp4" --stimme ../voiceover/short_$N.mp3 --words ../words/short_$N.json --skript ../skript/short_$N.txt
