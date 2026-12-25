#!/usr/bin/env python3
"""Deutsche Stimme lokal und kostenlos (Piper, Thorsten high). Spricht Zeile fuer Zeile.

    python3 studio/material/tts.py skript.txt|"Text" out.mp3

Zeilenende "|0.7" = Pause danach in Sekunden (Standard 0.45), "|0.7|1.08" zusaetzlich Tempo (groesser = langsamer).
Pausen nur in eine eigene Sprechfassung schreiben; worte.py und gate.py bekommen immer das reine Skript.
"""
import os
import pathlib
import re
import subprocess
import sys
import tempfile

import numpy as np

P = pathlib.Path(os.environ.get("STUDIO_ENGINES", pathlib.Path.home() / "studio-engines")) / "piper"
BIN, STIMME, SR = P / "piper" / "piper", P / "de_DE-thorsten-high.onnx", 22050
AUSSPRACHE = {"Koepcke": "Köpke"}  # nur fuers Sprechen, Untertitel nehmen das Skript


EINER = " ein zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn sechzehn siebzehn achtzehn neunzehn".split(" ")
ZEHNER = " . zwanzig dreißig vierzig fünfzig sechzig siebzig achtzig neunzig".split(" ")


def jahr(m):
    """1971 -> neunzehnhundert einundsiebzig, Piper sagt sonst "eintausendneunhundert…". Nur 1100-1999 ohne Tausenderpunkt."""
    h, r = divmod(int(m[0]), 100)
    e = "" if not r else "eins" if r == 1 else EINER[r] if r < 20 else (EINER[r % 10] + "und" if r % 10 else "") + ZEHNER[r // 10]
    return (EINER[h] + "hundert " + e).strip()   # Leerzeichen: sonst klingt 71 wie 79


def zeile(text, tempo):
    text = re.sub(r"(?<![\d.,])1[1-9]\d\d(?![\d.,]\d|\d|\s*(?:Meter|Kilometer|Menschen|Euro|Mark|Tonnen)\b)", jahr, text)
    for a, b in AUSSPRACHE.items():
        text = text.replace(a, b)
    wav = tempfile.mktemp(suffix=".wav")
    subprocess.run([str(BIN), "--model", str(STIMME), "--length_scale", str(tempo), "--noise_scale", "0.75",
                    "--noise_w", "0.9", "--output_file", wav], input=text, text=True, check=True, capture_output=True)
    x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", wav, "-f", "f32le", "-ac", "1", "-ar", str(SR), "-"],
                                     capture_output=True, check=True).stdout, np.float32)
    os.unlink(wav)
    n = SR // 100
    r = np.sqrt((x[:len(x) // n * n].reshape(-1, n) ** 2).mean(1))
    k = np.where(r > r.max() * .03)[0]
    x = x[max(0, k[0] * n - 550):(k[-1] + 1) * n + 1500].copy()
    x[-550:] *= np.linspace(1, 0, 550)
    return x


def main(text, ziel):
    if not BIN.exists() or not STIMME.exists():
        sys.exit("Piper fehlt -> bash studio/setup.sh stimme")
    if os.path.exists(text):
        text = open(text, encoding="utf-8").read()
    teile = []
    for z in filter(None, map(str.strip, text.split("\n"))):
        s, *rest = z.split("|")
        teile += [zeile(s.strip(), float(rest[1]) if len(rest) > 1 else 1.0),
                  np.zeros(int((float(rest[0]) if rest else .45) * SR), np.float32)]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-af",
                    "highpass=f=60,acompressor=threshold=-20dB:ratio=2.5:attack=8:release=120,"
                    "loudnorm=I=-16:TP=-1.5,aresample=48000", "-b:a", "192k", ziel],
                   input=np.concatenate(teile[:-1]).tobytes(), check=True)
    print(ziel)


if __name__ == "__main__":
    if len(sys.argv) != 3:
        sys.exit(__doc__)
    main(*sys.argv[1:])
