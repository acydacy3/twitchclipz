#!/usr/bin/env python3
"""Wortzeiten zum Voiceover: Woerter aus dem SKRIPT, Zeiten aus der Aufnahme.

    python3 studio/worte.py stimme.mp3 skript.txt words.json

Nie den Text der Spracherkennung einblenden: so gingen 10 Shorts mit
"Marathon des Apples" statt "Marathon des Sables" live.
"""
import json
import re
import sys
from align import TOKEN_RE, align


def einrasten(ton, w):
    """Whisper zaehlt Sprechpausen zum naechsten Wort. Beginn auf den ersten Laut nach der Pause setzen."""
    import subprocess
    import numpy as np
    sr, n = 16000, 160
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", ton, "-f", "f32le", "-ac", "1", "-ar", str(sr), "-"],
                                     capture_output=True, check=True).stdout, np.float32)
    r = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1))
    leise = r < np.percentile(r, 95) * .06
    i = 0
    while i < len(r):
        j = i
        while j < len(r) and leise[j]:
            j += 1
        if j - i >= 20:   # echte Pause ab 0,2 s; kuerzer sind Verschlusslaute mitten im Wort
            a, b = i * n / sr, j * n / sr
            for q in w:
                if q["start"] < b - .02 and q["end"] > b + .04 and q["start"] > a - .25:
                    q["start"] = round(b, 3)
                elif q["start"] < a < q["end"] <= b + .04:
                    q["end"] = round(a, 3)
        i = max(j, i + 1)
    return w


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
    w = einrasten(ton, align(gehoert, tok, ende))
    json.dump(w, open(ziel, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print(f"{ziel}: {len(w)} Woerter, {w[-1]['end']:.1f}s")


if __name__ == "__main__":
    main(*sys.argv[1:4])
