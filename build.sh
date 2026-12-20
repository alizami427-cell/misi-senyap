#!/bin/sh
# One-command build for 'Misi Senyap: Masak Tengah Malam' (1080x1920, 24fps, Blocky Toon 3D Shorts)
# Usage:
#   sh build.sh stills   # Stage 1 visual QA: key stills + contact_sheet.jpg + readcheck + mix.wav + SRT
#   sh build.sh full     # Stage 2 full render: video.mp4 + mix.wav + mux (-14 LUFS) + self-checks
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
LIB=${LIB:-/data/user/0/ai.antialp/files/home/lemo-opuscar}
export LIB
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the lemo-opuscar library folder"; exit 1; }

MODE="${1:-full}"
SIZE="1080x1920"
FPS="24"
WORKERS="${WORKERS:-4}"
mkdir -p "$HERE/out" "$HERE/stills"

# Generate SRT directly from timeline.js
python3 "$HERE/gen_srt.py"

cd "$LIB"

# Export timeline events & verify readable graphic badges (fast=1 skips WebGL during readcheck)
node core/render/events.mjs "$HERE" --size "$SIZE"
node core/render/readcheck.mjs "$HERE" --size "$SIZE" --q "fast=1"

# Build mixed audio (user voice + 116 BPM sneak pizzicato/marimba score + kitchen foley)
"$LIB/.venv/bin/python" "$HERE/mix.py"

if [ "$MODE" = "stills" ]; then
  # 18 key story & reaction beats across the entire 59.40s film
  node core/render/still.mjs "$HERE" \
    00.8 04.8 07.2 10.6 13.4 18.9 20.4 23.4 26.8 29.2 31.3 32.0 33.3 36.6 41.2 46.3 50.6 53.2 57.6 \
    --size "$SIZE" --out "$HERE/stills"
  "$LIB/.venv/bin/python" core/render/sheet.py "$HERE/out/contact_sheet.jpg" \
    "$HERE"/stills/t_*.jpg --cols 5 --w 320
  # Also render 0.2s motion strip across the critical pot-lid fall & PRANG + CETEK transition (30.8s - 33.4s)
  node core/render/still.mjs "$HERE" --range 30.8:33.4:0.2 --prefix strip_ --size "$SIZE" --out "$HERE/stills"
  "$LIB/.venv/bin/python" core/render/sheet.py "$HERE/out/action_strip.jpg" \
    "$HERE"/stills/strip_*.jpg --cols 7 --w 260
  echo "QA stills + contact_sheet.jpg + action_strip.jpg ready in $HERE/out/"
  exit 0
fi

# Full 24fps 1080x1920 render
node core/render/video.mjs "$HERE" --size "$SIZE" --fps "$FPS" --workers "$WORKERS" --out "$HERE/out/video.mp4"

# Master to -14 LUFS with subtle film grain (1)
sh core/render/mux.sh "$HERE/out/video.mp4" "$HERE/out/mix.wav" "$HERE/misi-senyap.mp4" "$FPS" 1

# Key stills, contact sheet & hero poster.jpg
node core/render/still.mjs "$HERE" \
  00.8 04.8 10.6 13.4 18.9 20.4 26.8 31.3 32.0 33.3 36.6 41.2 46.3 50.6 53.2 57.6 \
  --size "$SIZE" --out "$HERE/stills"
cp "$HERE/stills/t_53.2.jpg" "$HERE/poster.jpg"
"$LIB/.venv/bin/python" core/render/sheet.py "$HERE/out/contact_sheet.jpg" \
  "$HERE"/stills/t_*.jpg --cols 4 --w 340

# Final technical self-checks (loudness + black frame detection)
echo "=== Loudness (ebur128) ==="
ffmpeg -hide_banner -nostats -i "$HERE/misi-senyap.mp4" -vn -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|LRA|Peak):" | head -3
echo "=== Black frame check ==="
ffmpeg -hide_banner -nostats -i "$HERE/misi-senyap.mp4" -vf blackdetect=d=0.1:pix_th=0.1 -an -f null - 2>&1 | grep blackdetect || echo "No black frames detected."
echo "DONE: $HERE/misi-senyap.mp4"
