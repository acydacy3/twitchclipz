#!/usr/bin/env bash
# Stiltest einer Reihe: bash studio/stile/stiltest.sh SERIE STIL ZIELORDNER [BILDER/S] [WORKER]  ("TON=1" davor: nur Ton neu)
set -e; G=$(cd "$(dirname "$0")/../.." && pwd); S=$G/serien/$1/szenen; Z=$3; mkdir -p "$Z"
D=$(grep -o 'ENDE=[0-9.]*' $S/folge00/zeiten.js | cut -d= -f2); ffmpeg -v error -y -i $S/../voiceover/short_00.mp3 -ar 48000 -ac 1 -c:a pcm_s16le "$Z/$1.wav"
[ "$TON" ] || (cd $S/$2 && node $G/studio/stile/render.mjs index.html video "$Z/$1_$2.bild.mp4" $D ${4:-24} ${5:-3})
DAUER=$D CRF=${CRF:-18} python3 $S/klang.py $2 "$Z/$1.wav" "$Z/$1_$2.bild.mp4" "$Z/$1_$2.mp4"; ls -la "$Z/$1_$2.mp4"
