#!/usr/bin/env bash
# Holt Werkzeuge und Engines BEI BEDARF (nie beim Sitzungsstart).
#   bash studio/setup.sh [basis|alle|ps2|3d|stile|lemo|hyperframes|manim|blender|stimme|erzaehler]
# Ziel: ~/studio-engines (ausserhalb des Repos). Commits sind festgenagelt:
# ein Upstream-Update darf eine laufende Produktion nicht veraendern.
set -euo pipefail
ZIEL="${STUDIO_ENGINES:-$HOME/studio-engines}"; mkdir -p "$ZIEL"
export PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 PUPPETEER_SKIP_DOWNLOAD=1

hole() { # name url commit
  local d="$ZIEL/$1"
  if [ "$(git -C "$d" rev-parse HEAD 2>/dev/null || true)" != "$3" ]; then
    rm -rf "$d"; git init -q "$d"
    git -C "$d" fetch -q --depth 1 "https://github.com/$2" "$3"
    git -C "$d" checkout -q FETCH_HEAD
  fi
  echo "ok $1 ${3:0:7}"
}
basis() { python3 -c "import cv2" 2>/dev/null || pip install -q --root-user-action=ignore opencv-python-headless
          # faster-whisper 1.2.1 bricht mit av 19 (open() ohne metadata_errors)
          python3 -c "import av,sys; sys.exit(int(av.__version__.split(chr(46))[0]) > 16)" 2>/dev/null || pip install -q --root-user-action=ignore "av<17"
          python3 -c "import scipy" 2>/dev/null || pip install -q --root-user-action=ignore scipy   # tonlib.py
          echo "ok basis"; }
d3()    { hole animation-skills artemnovitckii/claude-animation-skills e225238a715e5533c0c8f1579eb159a2b849760a
          (cd "$ZIEL/animation-skills/kit" && npm install --silent --no-audit --no-fund && mkdir -p vendor
           [ -s vendor/gsap.min.js ] || curl -fsSL -o vendor/gsap.min.js https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js); }
stile() { hole explainer-video doorlessai/explainer-video 54f8e68ff3c52dd3625be3bac966ed9ecfcc5336
          (cd "$ZIEL/explainer-video" && npm install --silent --no-audit --no-fund); }
ps2()   { stile; cp "$ZIEL/explainer-video/node_modules/three/build/three.module.min.js" "$(dirname "$0")/stile/three.js"; echo "ok ps2"; }
lemo()  { hole lemo-opuscar lemomo-ai/lemo-opuscar 439b98af08b04400f8fd8a8dd19cd773c0c96532
          (cd "$ZIEL/lemo-opuscar" && npm install --silent --no-audit --no-fund); }
hf()    { mkdir -p "$ZIEL/hyperframes"
          (cd "$ZIEL/hyperframes" && { [ -f package.json ] || npm init -y >/dev/null; } && npm install --silent --no-audit --no-fund hyperframes@0.8.34 && npx --no-install hyperframes telemetry disable >/dev/null)
          echo "ok hyperframes"; }
manim() { python3 -c "import manim" 2>/dev/null || {
            apt-get update -qq; apt-get install -y -qq libcairo2-dev libpango1.0-dev pkg-config python3-dev >/dev/null
            pip install -q --root-user-action=ignore manim==0.22.1; }
          echo "ok manim"; }
blender() { python3 -c "import bpy" 2>/dev/null || pip install -q --root-user-action=ignore bpy==5.3.1; echo "ok blender"; }
stimme() { local p="$ZIEL/piper" q s v
          mkdir -p "$p"
          [ -x "$p/piper/piper" ] || curl -fsSL https://github.com/rhasspy/piper/releases/download/2023.11.14-2/piper_linux_x86_64.tar.gz | tar xz -C "$p"
          for q in medium high; do
            s=de_DE-thorsten-$q.onnx; v="https://huggingface.co/rhasspy/piper-voices/resolve/v1.0.0/de/de_DE/thorsten/$q/$s"
            [ -s "$p/$s" ] || { curl -fsSL -o "$p/$s.json" "$v.json"; curl -fsSL -o "$p/$s" "$v"; }
          done
          echo "ok stimme"; }
erzaehler() { # Stimme 3 und 4 (Qwen3-TTS, Apache-2.0), rund 6 GB, braucht 9 GB Arbeitsspeicher
          local q="$ZIEL/stimmen/qwen"; python3 -c "import soundfile" 2>/dev/null || pip install -q --root-user-action=ignore soundfile==0.14.0; command -v uv >/dev/null || pip install -q --root-user-action=ignore uv
          [ -x "$q/bin/python" ] || uv venv -q -p 3.12 "$q"
          "$q/bin/python" -c "import qwen_tts" 2>/dev/null || {
            uv pip install -q -p "$q/bin/python" torch==2.8.0 torchaudio==2.8.0 --index-url https://download.pytorch.org/whl/cpu
            uv pip install -q -p "$q/bin/python" qwen-tts==0.1.1 transformers==4.57.3 soundfile==0.14.0; }
          "$q/bin/python" -c "from huggingface_hub import snapshot_download as d; d('Qwen/Qwen3-TTS-12Hz-1.7B-Base',revision='fd4b254389122332181a7c3db7f27e918eec64e3')" 2>/dev/null
          echo "ok erzaehler"; }
basis
case "${1:-basis}" in
  basis) ;; 3d) d3;; stile) stile;; ps2) ps2;; lemo) lemo;; hyperframes) hf;; manim) manim;; blender) blender;; stimme) stimme;; erzaehler) erzaehler;;
  alle) d3; stile; lemo; hf; manim; blender; stimme;;
  *) echo "unbekannt: $1" >&2; exit 2;;
esac
