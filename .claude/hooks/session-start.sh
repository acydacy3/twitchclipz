#!/usr/bin/env bash
# Kurzer Lagebericht. Installiert nichts. Einzige Netzabfrage: Zweignamen, hoechstens 4 s.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
# "session-start.sh ende" prueft die Uebergabe am Schluss einer Sitzung.
gross=$(find wissen CLAUDE.md -name '*.md' -size +6143c 2>/dev/null | tr '\n' ' ')
if [ "$1" = ende ]; then
  o=0; sag() { echo "OFFEN: $1"; o=1; }
  [ -n "$(git status --porcelain)" ] && sag "Aenderungen nicht committet"
  timeout 20 git fetch -q origin main || sag "main nicht erreichbar, Uebergabe ungeprueft"
  [ -n "$(git log --oneline origin/main..HEAD)" ] && sag "Commits fehlen in main"
  [ "$(git log -1 --no-merges --format=%H -- wissen/STAND.md)" = "$(git log -1 --no-merges --format=%H)" ] || sag "STAND.md fehlt im letzten Commit"
  [ "$(wc -l < wissen/STAND.md)" -gt 15 ] && sag "STAND.md hat mehr als 15 Zeilen"
  [ -n "$gross" ] && sag "ueber 6 KB: $gross"
  [ $o = 0 ] && echo "Uebergabe sauber"
  exit $o
fi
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
[ -n "$gross" ] && echo "Ueber 6 KB, kuerzen: $gross"
exit 0
