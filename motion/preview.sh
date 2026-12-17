#!/bin/bash
set -eu
cd "$(dirname "$0")"
tmp=$(mktemp -d)
bash run film.jsx Poly "$tmp/silent.mp4" --scale=0.6666666666666666
ffmpeg -v error -y -i "$tmp/silent.mp4" -i ../assets/audio/polymarket-beat.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 320k -movflags +faststart ../out/preview.mp4
