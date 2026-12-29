#!/usr/bin/env python3
"""Pruefung am FERTIGEN Video. Exit 0 = darf hochgeladen werden, 1 = nicht.

    python3 studio/gate.py video.mp4 [--stimme vo.mp3] [--words words.json --skript s.txt]

Eine MINDESTPRUEFUNG, kein Qualitaetsurteil: Flackern oder ein wandernder Kasten
taeuschen sie. Untertitel prueft sie an words.json, nicht an den Bildpunkten.
Misst die Datei, nicht die Absicht; kennt keine Engine. upload.py ruft es auf.
Was ein Programm nicht messen kann (passt das Bild zum Satz?), bleibt der
Kontaktabzug: python3 studio/videoblick.py video.mp4 --jede 2
"""
import argparse
import json
import os
import re
import subprocess
import sys
import numpy as np

try:
    import cv2
except ImportError:
    sys.exit("FEHLER: opencv fehlt -> bash studio/setup.sh basis")

# Geeicht 2026-12-25: Zoom, Schwenk und Bildrauschen ueber Standbildern <= 1,5;
# echte Animation im Median meist 14-120 (Tabelle: wissen/PRODUKTION.md)
BEWEGUNG_MIN = 2.5
B, H = 216, 212


def ff(*c, roh=False):
    r = subprocess.run(["ffmpeg", "-hide_banner", *c], capture_output=True)
    return r.stdout if roh else r.stderr.decode(errors="replace")


def info(p):
    d = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_streams", "-show_format", "-of", "json", p],
                                  capture_output=True, text=True).stdout)
    v = next((s for s in d["streams"] if s["codec_type"] == "video"), None)
    t = any(s["codec_type"] == "audio" for s in d["streams"])
    if not v:
        sys.exit("FEHLER: keine Videospur")
    return float(d["format"]["duration"]), v["width"], v["height"], v["pix_fmt"], t


def bewegung(p):
    """Je Halbsekunde: Was bewegt sich IM Bild, nachdem die Kamerabewegung
    herausgerechnet ist? Mittel der bewegtesten 5 % der Flaeche, ohne Untertitelband.
    Die blosse Bilddifferenz taugt nicht: Ein Zoom ueber ein Standbild schlug
    damit staerker aus als eine echte Animation."""
    b = ff("-v", "error", "-i", p, "-vf", f"fps=2,crop=iw:ih*0.55:0:ih*0.05,scale={B}:{H},format=gray",
           "-f", "rawvideo", "-", roh=True)
    f = np.frombuffer(b, np.uint8).reshape(-1, H, B)
    if len(f) < 4:
        sys.exit("FEHLER: zu wenige Bilder zum Messen")
    aus = []
    for a, c in zip(f, f[1:]):
        a, c = (cv2.GaussianBlur(x, (5, 5), 0).astype(np.float32) for x in (a, c))
        try:
            _, m = cv2.findTransformECC(a, c, np.eye(2, 3, dtype=np.float32), cv2.MOTION_AFFINE, (3, 40, 1e-4), None, 5)
            w = cv2.warpAffine(c, m, (B, H), flags=cv2.INTER_LINEAR | cv2.WARP_INVERSE_MAP, borderMode=cv2.BORDER_REPLICATE)
        except cv2.error:       # Schnitt oder leeres Bild: keine Kamerabewegung bestimmbar
            w = c
        d = np.minimum(np.abs(w - a), np.abs(c - a))[10:-10, 10:-10]
        aus.append(np.sort(cv2.resize(d, (14, 14), interpolation=cv2.INTER_AREA).ravel())[-10:].mean())
    return np.array(aus)


def main():
    a = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    a.add_argument("video")
    a.add_argument("--stimme")
    a.add_argument("--words")
    a.add_argument("--skript")
    a.add_argument("--max", type=int, default=60)      # Hochformat, Sekunden; mehr nur je Video ueber laenge_max in metadata.json (hoechstens 180)
    a = a.parse_args()
    aus = []

    def p(name, ok, text):
        aus.append(ok)
        print(f"  {'ok  ' if ok else 'ROT '} {name:<12} {text}")

    for f in (a.video, a.stimme, a.words, a.skript):
        if f and not os.path.exists(f):
            sys.exit(f"FEHLER: Datei fehlt: {f}")
    d, w, h, pix, ton = info(a.video)
    kurz = h > w
    p("Format", (w, h) in ((1080, 1920), (1920, 1080)) and pix == "yuv420p", f"{w}x{h} {pix}")
    p("Laenge", 13 <= d <= min(a.max, 180) if kurz else d >= 60, f"{d:.1f}s")
    if a.stimme:
        s = info_dauer(a.stimme)
        p("Deckt Stimme", -0.1 <= d - s <= 2.5, f"Bild {d:.1f}s, Stimme {s:.1f}s")
    if ton:
        e = ff("-i", a.video, "-af", "ebur128=peak=true", "-f", "null", "-").split("Summary:")[-1]
        i, tp = float(re.search(r"I:\s+(-?[\d.]+)", e)[1]), float(re.search(r"Peak:\s+(-?[\d.]+)", e)[1])
        p("Lautheit", -16 <= i <= -12.5 and tp <= -1.0, f"{i:.1f} LUFS, Spitze {tp:.1f} dBTP")
    else:
        p("Lautheit", False, "keine Tonspur")
    m = bewegung(a.video)
    still = float((m < BEWEGUNG_MIN).mean())
    # Median statt Maximum: ein harter Schnitt allein ist keine Bewegung
    p("Anfang lebt", np.median(m[:3]) >= BEWEGUNG_MIN, f"Bewegung in den ersten 1,5 s: {np.median(m[:3]):.1f}")
    lang = laengste(m < BEWEGUNG_MIN) / 2
    p("Kein Standbild", still <= .25 and lang <= 2.5, f"{still:.0%} stehend, laengster Stillstand {lang:.1f}s")
    if a.words and a.skript:
        n = lambda s: re.sub(r"[\W_]", "", s.lower())
        gw = "".join(n(x["word"]) for x in json.load(open(a.words, encoding="utf-8")))
        p("UT = Skript", gw == n(open(a.skript, encoding="utf-8").read()), "Untertitelwoerter wortgleich mit dem Skript")
    print(f"  => {'GRUEN' if all(aus) else 'ROT'}")
    return 0 if all(aus) else 1


def info_dauer(p):
    return float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p],
                                capture_output=True, text=True).stdout)


def laengste(x):
    best = n = 0
    for v in x:
        n = n + 1 if v else 0
        best = max(best, n)
    return best


if __name__ == "__main__":
    sys.exit(main())
