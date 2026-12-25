#!/usr/bin/env python3
"""Deutsche Stimme lokal und kostenlos (Piper, Thorsten).

    python3 studio/material/tts.py skript.txt|"Text" out.mp3
"""
import os
import pathlib
import subprocess
import sys
import tempfile

P = pathlib.Path(os.environ.get("STUDIO_ENGINES", pathlib.Path.home() / "studio-engines")) / "piper"
BIN, STIMME = P / "piper" / "piper", P / "de_DE-thorsten-medium.onnx"

if len(sys.argv) != 3:
    sys.exit(__doc__)
if not BIN.exists() or not STIMME.exists():
    sys.exit("Piper fehlt -> bash studio/setup.sh stimme")
text, ziel = sys.argv[1:]
if os.path.exists(text):
    text = open(text, encoding="utf-8").read()
wav = tempfile.mktemp(suffix=".wav")
subprocess.run([str(BIN), "--model", str(STIMME), "--output_file", wav], input=" ".join(text.split()),
               text=True, check=True, capture_output=True)
subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", wav, "-ar", "48000", "-b:a", "192k", ziel], check=True)
print(ziel)
