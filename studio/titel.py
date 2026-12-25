#!/usr/bin/env python3
"""Titel und Bildtext als Paar pruefen, bevor sie zum Nutzer gehen. Kein Erfolgsversprechen.

    python3 studio/titel.py --bild "3000 METER" "Titel 1" "Titel 2" ...

Nach yt-package aus github.com/Jakeschincariol/youtube-agent-skill (MIT), auf Deutsch umgestellt.
"""
import argparse
import re

FLOSKEL = {"unglaublich", "unfassbar", "schockierend", "wahnsinn", "krass", "extrem", "gewaltig", "einzigartig", "geheim"}
FUELL = set("der die das ein eine einen im in am an auf und oder ist sind mit von zu wie was warum es sie er".split())


def woerter(t):
    return re.findall(r"[a-zäöüß0-9]+", t.lower())


def pruefe(t, bild=""):
    m, w = [], woerter(t)
    if len(t) > 100: m.append(f"{len(t)} Zeichen, YouTube erlaubt 100")
    elif len(t) > 60: m.append(f"{len(t)} Zeichen, die Suche schneidet etwa bei 60 ab")
    if len(t) > 40: m.append(f"Handy zeigt nur: „{t[:40].rsplit(' ', 1)[0]} …“")
    if sum(x.isupper() and len(x) > 2 for x in t.split()) > 2: m.append("mehr als zwei Woerter in Grossbuchstaben")
    if f := FLOSKEL & set(w): m.append("Floskel: " + ", ".join(sorted(f)))
    if not re.search(r"\d", t): m.append("keine Zahl: steht wenigstens Ort oder Name vorn?")
    if doppelt := (set(w) & set(woerter(bild))) - FUELL: m.append("Bildtext wiederholt: " + ", ".join(sorted(doppelt)))
    if len(woerter(bild)) > 3: m.append("Bildtext ueber drei Woerter")
    return m


if __name__ == "__main__":
    a = argparse.ArgumentParser()
    a.add_argument("titel", nargs="+")
    a.add_argument("--bild", default="")
    a = a.parse_args()
    for n, t, m in sorted((len(pruefe(t, a.bild)), t, pruefe(t, a.bild)) for t in a.titel):
        print(f"{n} Hinweise  {t}  ({len(t)})", *("    - " + x for x in m), sep="\n")
