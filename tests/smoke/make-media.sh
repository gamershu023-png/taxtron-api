#!/usr/bin/env bash
# Makes the two test files the smoke tests import:
#   talk.mp4  12 s, 1280x720, a tone with two silent gaps (3-5 s and 8-9.5 s) like pauses in speech
#   music.wav 20 s background tone
#   web-photo.jpg / web-clip.mp4 / web-song.mp3  stand-ins for Media Finder downloads
#   greenscreen.mp4  6 s green screen with a red box (background removal)
#   beat-music.wav   20 s, 120 BPM kick drum (beat sync)
#   person.mp4       3 s, a real person on a beach (AI person cut-out)
set -euo pipefail
out="${1:-$(dirname "$0")/.media}"
mkdir -p "$out"
ffmpeg -loglevel error -y -f lavfi -i "testsrc2=size=1280x720:rate=30:duration=12" -f lavfi -i "sine=frequency=300:duration=12" \
  -af "volume='if(between(t,3,5)+between(t,8,9.5),0,1)':eval=frame" -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest "$out/talk.mp4"
ffmpeg -loglevel error -y -f lavfi -i "sine=frequency=523:duration=20" -af "volume=0.3" "$out/music.wav"
# Web media fixtures (served as if they came from stock sites): a tall photo, a short clip, a song
ffmpeg -loglevel error -y -f lavfi -i "mandelbrot=size=1080x1920:rate=1" -frames:v 1 "$out/web-photo.jpg"
ffmpeg -loglevel error -y -f lavfi -i "testsrc=size=720x1280:rate=30:duration=5" -c:v libx264 -pix_fmt yuv420p "$out/web-clip.mp4"
ffmpeg -loglevel error -y -f lavfi -i "sine=frequency=440:duration=40" -af "volume=0.4" -c:a libmp3lame -b:a 96k "$out/web-song.mp3"
# Green screen: a red "person" box moving over a studio-green background (background removal)
ffmpeg -loglevel error -y -f lavfi -i "color=c=0x00B140:size=1280x720:rate=30:duration=6,drawbox=x='520+t*20':y=200:w=240:h=320:color=red:t=fill" \
  -c:v libx264 -pix_fmt yuv420p "$out/greenscreen.mp4"
# Beat music: 120 BPM kick drum from 0.1 s plus a pad (beat sync)
ffmpeg -loglevel error -y -f lavfi -i "aevalsrc='0.8*exp(-30*mod(t-0.1\,0.5))*sin(2*PI*60*mod(t-0.1\,0.5))*gte(t\,0.1)+0.12*sin(2*PI*220*t)':s=44100:d=20" "$out/beat-music.wav"
# Person video (AI person cut-out): MediaPipe's own test photo of a person on a beach, slow zoom, 3 s.
if [ ! -s "$out/pose.jpg" ]; then
  curl -fsSL -o "$out/pose.jpg" https://storage.googleapis.com/mediapipe-assets/pose.jpg || echo "pose.jpg download failed: person cut-out robot will skip"
fi
if [ -s "$out/pose.jpg" ]; then
  ffmpeg -loglevel error -y -loop 1 -i "$out/pose.jpg" -f lavfi -i "sine=frequency=330:duration=3" \
    -filter_complex "[0:v]scale=1280:-2,zoompan=z='1+0.001*on':d=1:s=1280x854:fps=25,format=yuv420p[v]" -map "[v]" -map 1:a -t 3 \
    -c:v libx264 -pix_fmt yuv420p -c:a aac -shortest "$out/person.mp4"
fi
echo "$out"
