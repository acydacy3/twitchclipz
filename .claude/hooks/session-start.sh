#!/usr/bin/env bash
# Kurzer Lagebericht. Installiert nichts, laedt nichts, fragt kein Netz ab.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
for b in ffmpeg python3 node; do command -v $b >/dev/null || fehlt="$fehlt $b"; done
s=$(ls daten/snapshots/*.json 2>/dev/null | tail -1); s=$(basename "${s:-keiner}" .json)
alt=$(( ( $(date +%s) - $(date -d "$s" +%s 2>/dev/null || echo 0) ) / 86400 ))
echo "Katastrophenprotokoll · Messpunkt $s ($alt Tage alt)${fehlt:+ · FEHLT:$fehlt}"
grep -E '^\| E[0-9]+ .*(läuft|gestartet)' wissen/EXPERIMENTE.md | cut -c1-160
[ -f wissen/STAND.md ] && sed -n '2,$p' wissen/STAND.md
[ "$alt" -gt 7 ] && echo "Messpunkt veraltet: vor Aussagen zu Zahlen 'python3 studio/metrik.py --snapshot'"
exit 0
