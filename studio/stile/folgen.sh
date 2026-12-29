#!/usr/bin/env bash
# bash studio/stile/folgen.sh SERIE NN [ton] : rendert, vertont und prueft eine Folge jeder Reihe. "ton" nimmt das vorhandene Bild. Ergebnis output/SERIE/
# Neue Reihe: cp -r studio/stile/vorlage serien/SERIE/szenen. Fehlt etwas, bricht es vor dem Rendern ab. Ueber 60 s: laenge_max in metadata.json. W = Render-Prozesse, B = Bilder/s, C = CRF
set -e; H=$(cd "$(dirname "$0")"; pwd); R=$(realpath "$H/../.."); S=$1; N=$2; [ -n "$S" ] && [ -n "$N" ] && [ -d "$R/serien/$S/szenen/folge$N" ] || { echo "Aufruf: folgen.sh SERIE NN [ton]; serien/$S/szenen/folge$N fehlt" >&2; exit 1; }
cd "$R/serien/$S/szenen"; for f in folge$N/{index.html,scene.js,text.txt,zeiten.js,ton.py} ../voiceover/short_$N.mp3 ../words/short_$N.json ../skript/short_$N.txt; do [ -s "$f" ] || { echo "FEHLT: serien/$S/szenen/$f" >&2; exit 1; }; done
X=$(python3 -c "import json,os,sys;p='../metadata.json';print(next((s.get('laenge_max') or 60 for s in (json.load(open(p))['shorts'] if os.path.exists(p) else []) if s['id']=='$N'),60))")
Z=$R/output/$S; M=$Z/zwischen; mkdir -p "$M"
E=$(grep -o 'ENDE=[0-9.]*' folge$N/zeiten.js | cut -d= -f2)
[ "$3" = ton ] || { (cd folge$N; node "$H/render.mjs" index.html video "$M/bild$N.mp4" $E ${B:-30} ${W:-3}); rm -rf "${M:?}/bild${N:?}.mp4.parts"; }
ffmpeg -v error -y -i ../voiceover/short_$N.mp3 -ar 48000 -ac 1 -c:a pcm_s16le "$M/v$N.wav"
SZENEN=$PWD DAUER=$E CRF=${C:-19} python3 "$H/folgenklang.py" $N "$M/v$N.wav" "$M/bild$N.mp4" "$Z/${S}_$N.mp4"; rm -f "${Z:?}/${S:?}_${N:?}.mp4.wav"
python3 "$R/studio/gate.py" "$Z/${S}_$N.mp4" --stimme ../voiceover/short_$N.mp3 --words ../words/short_$N.json --skript ../skript/short_$N.txt --max "$X"
