#!/usr/bin/env bash
# Kurzer Lagebericht. Installiert nichts. Netz: Zweignamen, dazu neue Zweige.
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
  grep -q 'JETZT' wissen/STAND.md || sag "Zeile JETZT fehlt in STAND.md"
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
# Arbeit, die noch nicht in main ist: Stand von dort gleich mitzeigen. Gepruefte alte Zweigspitzen bleiben still, neue Commits darauf nicht.
alt_ok="e170168b49c0 92a7bcfea709 d5f5f11724be bddb6a2d7690 a7c5631b78ed e62608bd9f42 8d7ff4e53fca 531d58a42866 2dc2f05c6c00"
timeout 5 git ls-remote --heads origin main 'claude/*' 2>/dev/null | while read -r sha ref; do
  case " $alt_ok " in *" ${sha:0:12} "*) continue;; esac
  git merge-base --is-ancestor "$sha" HEAD 2>/dev/null && continue
  z=${ref#refs/heads/}; echo "ACHTUNG: $z ist weiter als dieser Container. Zuerst: git fetch origin $z && git merge --no-edit FETCH_HEAD. Stand dort:"
  timeout 12 git fetch -q origin "$z" 2>/dev/null && git show FETCH_HEAD:wissen/STAND.md 2>/dev/null | grep -m1 'JETZT'
done
[ "$alt" -gt 7 ] && echo "Messpunkt veraltet: vor Aussagen zu Zahlen 'python3 studio/metrik.py --snapshot'"
[ -n "$gross" ] && echo "Ueber 6 KB, kuerzen: $gross"
exit 0
