#!/usr/bin/env python3
"""Bild verdoppeln (Lanczos), optional freistellen.

    python3 studio/material/upscale.py in.jpg out.jpg [--cutout cut.png]
"""
import subprocess
import sys

if len(sys.argv) < 3:
    sys.exit(__doc__)
subprocess.run(["convert", sys.argv[1], "-filter", "Lanczos", "-resize", "200%",
                "-unsharp", "0x1.0+1.0+0.02", sys.argv[2]], check=True)
if "--cutout" in sys.argv:
    try:
        from rembg import remove
    except ImportError:
        sys.exit("rembg fehlt -> pip install 'rembg[cpu]' onnxruntime")
    with open(sys.argv[2], "rb") as q, open(sys.argv[sys.argv.index("--cutout") + 1], "wb") as z:
        z.write(remove(q.read()))
