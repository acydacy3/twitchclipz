#!/usr/bin/env bash
# Langvideo 16:9: rendert jeden zusammenhaengenden Abschnitt aus seiner Folge, fuegt zusammen, mischt Ton. "ton" = Bild behalten
set -e; cd "$(dirname "$0")"; R=../../..; M=$PWD/../material/lang; Z=$(realpath -m $R/output/ralston); F=${B:-30}; mkdir -p "$M" "$Z"
python3 - $F > "$M/liste.txt" <<'P'
import json,sys
F=int(sys.argv[1]);D=json.loads(open('folgelang/lang.js').read()[12:-1]);A=[]
for a,b,f,_ in D['LP']:
    if A and A[-1][2]==f: A[-1][1]=b
    else: A.append([a,b,f])
for i,(a,b,f) in enumerate(A):
    x,y=round(a*F),round((b if i+1<len(A) else D['E'])*F); print(f'{i:02d}',f,x/F,(y-x)/F)
P
E=$(python3 -c "import json;print(json.loads(open('folgelang/lang.js').read()[12:-1])['E'])")
if [ "$1" != ton ]; then : > "$M/l.txt"
 while read -r i f a d; do (cd folgelang; AB=$a node ../$R/studio/stile/render.mjs "index.html?f=$f" video "$M/$i.mp4" $d $F ${W:-4} </dev/null); echo "file '$M/$i.mp4'" >> "$M/l.txt"; done < "$M/liste.txt"
 ffmpeg -v error -y -f concat -safe 0 -i "$M/l.txt" -c copy "$M/bild.mp4"; fi
ffmpeg -v error -y -i ../voiceover/short_lang.mp3 -ar 48000 -ac 1 -c:a pcm_s16le "$M/v.wav"
DAUER=$E CRF=${C:-19} SZENEN=$PWD python3 $R/studio/stile/folgenklang.py lang "$M/v.wav" "$M/bild.mp4" "$Z/ralston_lang.mp4"
