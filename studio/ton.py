#!/usr/bin/env python3
"""Fertigen Ton mischen und auf das stumme Bild legen.

    python3 studio/ton.py bild.mp4 stimme.mp3 fertig.mp4 [--sfx sfx.json] [--ass ut.ass]

sfx.json: [{"t": 4.2, "art": "schlag"}, ...]
  schlag (Aufprall) · knack (Bruch) · zug (Whoosh) · grollen (Spannung)
Musik und Effekte werden erzeugt, nicht geladen: keine Content-ID-Sperren und
keine geteilten Shorts-Einnahmen. Ziel -14 LUFS, Spitze unter -1 dBTP.
"""
import argparse
import json
import re
import subprocess
import tempfile
import numpy as np
import musik

SR = musik.SR


def effekt(art, rng):
    if art == "schlag":
        t = np.arange(int(1.1 * SR)) / SR
        ton = np.sin(2 * np.pi * (38 * t + 9 * (1 - np.exp(-t * 18)))) * np.exp(-t * 5)
        return 0.95 * ton + 0.35 * rng.normal(0, 1, len(t)) * np.exp(-t * 38)
    if art == "knack":
        t = np.arange(int(0.3 * SR)) / SR
        y = np.zeros(len(t))
        for s in (0, .022, .05, .061, .11):
            k = t >= s
            y[k] += rng.normal(0, 1, k.sum()) * np.exp(-(t[k] - s) * 170)
        return 0.6 * y
    if art == "zug":
        t = np.arange(int(0.5 * SR)) / SR
        r = np.diff(rng.normal(0, 1, len(t) + 1))
        return 0.16 * r * np.sin(np.pi * t / 0.5) ** 2
    if art == "grollen":
        t = np.arange(int(2.4 * SR)) / SR
        return 0.55 * musik.tiefpass(rng.normal(0, 1, len(t)), 70) * 9 * np.sin(np.pi * t / 2.4)
    raise SystemExit(f"unbekannter Effekt: {art}")


def lauf(*c):
    r = subprocess.run(c, capture_output=True, text=True)
    if r.returncode:
        raise SystemExit(f"ffmpeg-Fehler:\n{r.stderr[-1500:]}")
    return r.stderr


def dauer(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                 "-of", "csv=p=0", p], capture_output=True, text=True).stdout)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    for x in ("bild", "stimme", "ziel"):
        a.add_argument(x)
    a.add_argument("--sfx")
    a.add_argument("--ass")
    a = a.parse_args()
    d = dauer(a.bild)
    tmp = tempfile.mkdtemp()
    musik.schreiben(f"{tmp}/m.wav", musik.bett(d))
    fx, rng = np.zeros(int(d * SR) + 3 * SR), np.random.default_rng(3)
    for e in json.load(open(a.sfx)) if a.sfx else []:
        y, i = effekt(e["art"], rng) * e.get("staerke", 1), int(e["t"] * SR)
        fx[i:i + len(y)] += y[:len(fx) - i]
    musik.schreiben(f"{tmp}/fx.wav", fx[:int(d * SR)])
    # Musik weicht der Stimme aus (Sidechain), Effekte bleiben stehen
    lauf("ffmpeg", "-y", "-i", a.stimme, "-i", f"{tmp}/m.wav", "-i", f"{tmp}/fx.wav", "-filter_complex",
         "[0]aresample=48000,aformat=channel_layouts=stereo,apad,asplit[s][k];[1]volume=-14dB[m];"
         "[m][k]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[md];[2]volume=-5dB[f];"
         "[s][md][f]amix=inputs=3:normalize=0:duration=first[o]", "-map", "[o]", "-t", str(d), f"{tmp}/mix.wav")
    log = lauf("ffmpeg", "-i", f"{tmp}/mix.wav", "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-")
    w = json.loads(re.search(r"\{[^{}]+\}\s*$", log).group())
    gain = -14 - float(w["input_i"])
    vf = ["-vf", f"ass={a.ass}", "-c:v", "libx264", "-crf", "18", "-preset", "medium"] if a.ass else ["-c:v", "copy"]
    # Vierfach abgetastet begrenzen: sonst ueberschwingt AAC bis fast 0 dBTP.
    # Limiter statt loudnorm im zweiten Schritt: loudnorm bremst bei dichter Stimme
    lauf("ffmpeg", "-y", "-i", a.bild, "-i", f"{tmp}/mix.wav", "-map", "0:v", "-map", "1:a", *vf,
         "-pix_fmt", "yuv420p", "-af", f"volume={gain:.2f}dB,aresample=192000,alimiter=limit=0.76:level=false", "-ar", "48000",
         "-c:a", "aac", "-b:a", "192k", "-movflags", "+faststart", "-t", str(d), a.ziel)
    print(f"{a.ziel}: {d:.1f}s")


if __name__ == "__main__":
    main()
