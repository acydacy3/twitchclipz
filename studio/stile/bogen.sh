#!/usr/bin/env bash
# Kontaktbogen vor dem Rendern: bash studio/stile/bogen.sh SERIE NN ziel.jpg [Bilder je Untertitelgruppe, Standard 1] [Spalten, Standard 8]
set -e; H=$(cd "$(dirname "$0")"; pwd); Z=$(realpath -m "$3"); cd "$H/../../serien/$1/szenen/folge$2"; D=$(mktemp -d)
S=$(python3 - "${4:-1}" <<'P'
import re,json,sys
q=open('zeiten.js').read();e=float(re.search('ENDE=([0-9.]+)',q)[1]);G=json.loads(re.search(r'GR=(\[\[.*?\]\])',q)[1]);n=int(sys.argv[1]);s=[x for g in G for x in g]+[e]
print(','.join(f'{a+(b-a)*(i+.6)/n:.2f}' for a,b in zip(s,s[1:]) for i in range(n)))
P
)
node "$H/render.mjs" index.html still $S "$D/b" >/dev/null; montage "$D"/b/*.jpg -resize 270x -tile ${5:-8}x -geometry +3+3 "$Z"; rm -rf "$D"; echo "$Z"
