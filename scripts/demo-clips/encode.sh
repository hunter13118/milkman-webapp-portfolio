#!/usr/bin/env bash
# Turn an edited master clip into the web files the sign-in backdrop loads.
# Usage: scripts/demo-clips/encode.sh <master.mov|mp4> <slug> [version]
#   e.g. scripts/demo-clips/encode.sh D:/demo-clips/gyokan-master.mov gyokan v1
# Output goes to public/hub/demos/. Then list the files under clips.<slug> in
# public/hub/demos/manifest.json (webm first, then mp4; portrait and poster separately).
set -euo pipefail
master="$1"; slug="$2"; ver="${3:-v1}"
out="$(cd "$(dirname "$0")/../.." && pwd)/public/hub/demos"
mkdir -p "$out"
base="$out/$slug-$ver"

# H.264 MP4: plays everywhere, Safari included. Target 3 to 6 MB for 20 to 40 s.
ffmpeg -y -i "$master" -an -vf "scale=1280:-2,fps=30" -c:v libx264 -preset slow -crf 26 \
  -profile:v high -pix_fmt yuv420p -movflags +faststart "$base.mp4"

# AV1 WebM: about 40% smaller where supported. Skipped if this ffmpeg has no SVT-AV1.
if ffmpeg -hide_banner -encoders 2>/dev/null | grep -q libsvtav1; then
  ffmpeg -y -i "$master" -an -vf "scale=1280:-2,fps=30" -c:v libsvtav1 -crf 38 -preset 6 "$base.webm"
fi

# Portrait cut for phones, from the center of the frame.
ffmpeg -y -i "$master" -an -vf "crop=ih*9/16:ih,scale=540:-2,fps=30" -c:v libx264 -crf 28 \
  -pix_fmt yuv420p -movflags +faststart "$base-portrait.mp4"

# Poster: first frame, shown before the clip plays and instead of it when motion is off.
ffmpeg -y -i "$base.mp4" -frames:v 1 -vf scale=1280:-2 -c:v libwebp -quality 70 "$base-poster.webp"

ls -la "$base"*
