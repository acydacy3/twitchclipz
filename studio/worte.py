#!/usr/bin/env python3
"""Wortzeiten zum Voiceover: Woerter aus dem SKRIPT, Zeiten aus der Aufnahme.

    python3 studio/worte.py stimme.mp3 skript.txt words.json

Nie den Text der Spracherkennung einblenden: so gingen 10 Shorts mit
"Marathon des Apples" statt "Marathon des Sables" live (F-V9-A).
"""
import json
import re
import sys
from align import TOKEN_RE, align


def main(ton, skript, ziel):
    from faster_whisper import WhisperModel
    text = open(skript, encoding="utf-8").read()
    tok, ende = [], []
    # Zahlen mit Punkt/Doppelpunkt ("14:45", "1.500") bleiben ein Wort
    for m in re.finditer(r"\d+(?:[.:,]\d+)+|" + TOKEN_RE, text):
        tok.append(m.group())
        ende.append(bool(re.match(r"\s*[.!?:]", text[m.end():m.end() + 3])))
    seg, _ = WhisperModel("small", device="cpu", compute_type="int8").transcribe(
        ton, language="de", word_timestamps=True)
    gehoert = [{"word": w.word.strip(), "start": round(w.start, 3), "end": round(w.end, 3)}
               for s in seg for w in s.words]
    if not gehoert:
        sys.exit("FEHLER: in der Aufnahme wurde nichts erkannt.")
    w = align(gehoert, tok, ende)
    json.dump(w, open(ziel, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{ziel}: {len(w)} Woerter, {w[-1]['end']:.1f}s")


if __name__ == "__main__":
    main(*sys.argv[1:4])
