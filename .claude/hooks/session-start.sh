#!/usr/bin/env bash
# Kurzer Lagebericht. Installiert nichts. Einzige Netzabfrage: Zweignamen, hoechstens 4 s.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
for b in ffmpeg python3 node; do command -v $b >/dev/null || fehlt="$fehlt $b"; done
s=$(ls daten/snapshots/*.json 2>/dev/null | tail -1); s=$(basename "${s:-keiner}" .json)
alt=$(( ( $(date +%s) - $(date -d "$s" +%s 2>/dev/null || echo 0) ) / 86400 ))
echo "Katastrophenprotokoll · Messpunkt $s ($alt Tage alt)${fehlt:+ · FEHLT:$fehlt}"
grep -E '^\| E[0-9]+ .*(läuft|gestartet)' wissen/EXPERIMENTE.md | cut -c1-110
[ -f wissen/STAND.md ] && sed -n '2,$p' wissen/STAND.md
# Arbeit, die nie nach main kam, ging bei der letzten Uebergabe fast verloren. Vier alte Zweige sind bekannt und bleiben still.
timeout 4 git ls-remote --heads origin 'claude/*' 2>/dev/null | while read -r sha ref; do
  case $ref in *guardrails-vszcn7|*neubeginn-fhivk4|*neubeginn-ijwlpu|*prosperi-6mmj14) continue;; esac
  git merge-base --is-ancestor "$sha" HEAD 2>/dev/null || echo "ACHTUNG: Zweig ${ref#refs/heads/} hat Arbeit, die hier fehlt. Zuerst holen und STAND.md dort lesen."
done
[ "$alt" -gt 7 ] && echo "Messpunkt veraltet: vor Aussagen zu Zahlen 'python3 studio/metrik.py --snapshot'"
exit 0
