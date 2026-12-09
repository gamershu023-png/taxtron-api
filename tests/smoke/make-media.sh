#!/usr/bin/env bash
# Makes the two test files the smoke tests import:
#   talk.mp4  12 s, 1280x720, a tone with two silent gaps (3-5 s and 8-9.5 s) like pauses in speech
#   music.wav 20 s background tone
set -euo pipefail
out="${1:-$(dirname "$0")/.media}"
mkdir -p "$out"
ffmpeg -loglevel error -y -f lavfi -i "testsrc2=size=1280x720:rate=30:duration=12" -f lavfi -i "sine=frequency=300:duration=12" \
  -af "volume='if(between(t,3,5)+between(t,8,9.5),0,1)':eval=frame" -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest "$out/talk.mp4"
ffmpeg -loglevel error -y -f lavfi -i "sine=frequency=523:duration=20" -af "volume=0.3" "$out/music.wav"
echo "$out"
