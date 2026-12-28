#!/usr/bin/env bash
# Nach jeder Antwort: Arbeitsstand auf den Arbeitszweig sichern, damit kein Container etwas mitnimmt. main bleibt unberuehrt.
cd "${CLAUDE_PROJECT_DIR:-$(dirname "$0")/../..}" || exit 0
z=$(git branch --show-current); case $z in claude/*) ;; *) exit 0;; esac
[ -d .git/rebase-merge ] || [ -d .git/rebase-apply ] || [ -f .git/MERGE_HEAD ] && exit 0
git add -A serien wissen studio daten .claude CLAUDE.md 2>/dev/null
# Nichts Grosses und nichts, das nach Schluessel aussieht
git diff --cached --name-only -z | while IFS= read -r -d '' f; do
  [ -f "$f" ] || continue
  if [ "$(stat -c %s "$f")" -gt 5000000 ] || git diff --cached -- "$f" | grep -qE '^\+.*(sk-[A-Za-z0-9_-]{20}|AIza[A-Za-z0-9_-]{30}|gh[pousr]_[A-Za-z0-9]{30}|ya29\.|GOCSPX-[A-Za-z0-9_-]{20}|1//0[A-Za-z0-9_-]{30}|PRIVATE K[E]Y)'; then git reset -q -- "$f"; echo "nicht gesichert: $f" >&2; fi
done
git diff --cached --quiet || git commit -q -m "Zwischenstand automatisch gesichert"
[ -n "$(git log --oneline "origin/$z..HEAD" 2>/dev/null || echo neu)" ] && timeout 40 git push -q -u origin "$z" 2>/dev/null
exit 0
