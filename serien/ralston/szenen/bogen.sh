#!/usr/bin/env bash
# Kontaktbogen: bash bogen.sh NN ziel.jpg [bilder je Szene, Standard 2] [spalten]. Zeiten aus window.SCHN.
set -e; cd "$(dirname "$0")/folge$1"; D=$(mktemp -d); P=../../../../studio/stile/render.mjs
Z=$(python3 - $1 ${3:-2} <<'P'
import re,json,sys
q=open('zeiten.js').read();e=float(re.search('ENDE=([0-9.]+)',q)[1]);G=json.loads(re.search(r'GR=(\[\[.*?\]\])',q)[1]);n=int(sys.argv[2]);s=[x for g in G for x in g]+[e]
print(','.join(f'{a+(b-a)*(i+.6)/n:.2f}' for a,b in zip(s,s[1:]) for i in range(n) if n<2 or b-a>.0))
P
)
node $P index.html still $Z $D/b >/dev/null; montage $D/b/*.jpg -resize 270x -tile ${4:-8}x -geometry +3+3 $2; rm -rf $D
