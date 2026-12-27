#!/usr/bin/env bash
# bash stimme.sh ZIEL SERIE NN STARTWERT... (je Teil einer, Langvideo 6 oder 9): fuegt die Teile aus klonen.py zusammen,
# legt voiceover/ und words/ ab und schreibt szenen/folgeNN/zeiten.js (braucht folgeNN/text.txt). Vorher wortlaut.py laufen lassen.
set -e; D=$(cd "$(dirname "$0")"; pwd); G=$(realpath "$D/../../../.."); Z=$(realpath "$1"); S=$2; N=$3; shift 3
cd "$Z/$S"; mkdir -p "f$N"; i=0; for s in "$@"; do cp "${N}_${i}_$s.wav" "f$N/"; i=$((i+1)); done; cd "f$N"
SERIE=$S ~/studio-engines/stimmen/qwen/bin/python "$D/fuegen.py" "$N" "$@" 2>&1 | tail -1
mkdir -p "$G/serien/$S/voiceover" "$G/serien/$S/words"; cp "s3_$N.mp3" "$G/serien/$S/voiceover/short_$N.mp3"; cp "s3_$N.json" "$G/serien/$S/words/short_$N.json"
cd "$G"; SZENEN=$G/serien/$S/szenen python3 serien/ralston/szenen/folgen.py zeiten "$N" "serien/$S/words/short_$N.json"
