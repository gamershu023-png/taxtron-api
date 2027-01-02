#!/usr/bin/env bash
# Opens the test app on an emulator, taps into the game and takes pictures.  try.sh <apk> <folder for the pictures> [new|old]
# new: Android 16, 20:9 screen, Vulkan, four places.  old: Android 9, 16:9 screen, 3 GB of memory, no Vulkan, one place
set -euo pipefail
apk=$1; out=$2; pkg=com.belvoid.raipuriha.test; mkdir -p "$out"
if [ "${3:-new}" = old ]; then api=28; long=1280; mem=3072; more="-feature -Vulkan"; gpu=swangle_indirect; else api=36; long=1600; mem=6144; more=""; gpu=swiftshader_indirect; fi
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME"
image="system-images;android-$api;google_apis;x86_64"
yes | sdkmanager --install emulator "$image" > /dev/null || true
echo no | avdmanager create avd -n phone -k "$image" -d pixel_6 --force
# now and then an emulator hangs while it starts, before the game is on it: then a second one gets a try
phone() {
  emulator -avd phone -no-window -no-audio -no-boot-anim -no-snapshot -wipe-data -gpu $gpu -memory $mem -cores 4 $more > "$out/emulator.txt" 2>&1 &
  emu=$!; sleep 5; kill -0 $emu || { cat "$out/emulator.txt"; return 1; }
  timeout 180 adb wait-for-device || return 1
  timeout 300 bash -c 'until [ "$(timeout 10 adb shell getprop sys.boot_completed 2>/dev/null | tr -d "\r")" = 1 ]; do sleep 3; done' || return 1
  local c; for c in "input keyevent 82" "settings put global window_animation_scale 0" "settings put secure immersive_mode_confirmations confirmed" "wm size 720x$long" "wm density 280"; do timeout 60 adb shell $c || { echo "No answer to: $c"; return 1; }; done
}
phone || { echo "The emulator did not start; once more"; kill -9 $emu || true; timeout 20 adb kill-server || true; sleep 5; phone; }
shot() { timeout 60 adb exec-out screencap -p > "$out/$1.png" || true; }
sleep 25      # the new screen size reaches every app first: an activity that is rebuilt in its first second makes the engine quit
put_on() {      # copied first, then installed: sent in one stream, a big app can hang on the old Android
  echo "$(date +%T) copying"; timeout 240 adb push "$apk" /data/local/tmp/game.apk || return 1
  echo "$(date +%T) installing"; timeout 300 adb shell pm install -r /data/local/tmp/game.apk || return 1; echo "$(date +%T) installed"; timeout 60 adb shell rm -f /data/local/tmp/game.apk || true
}
put_on || { echo "The game did not go on the phone"; timeout 20 adb devices -l || true; timeout 20 adb shell df /data || true; timeout 20 adb logcat -d -t 400 | grep -iE "package|install|lowmem|fatal|dex" | tail -40 || true
  echo "a fresh phone"; kill -9 $emu || true; timeout 20 adb kill-server || true; sleep 5; phone; sleep 25; put_on; }
timeout 30 adb logcat -G 16M; timeout 30 adb logcat -c
adb logcat -v time godot:V Godot:V AndroidRuntime:E DEBUG:V "*:S" > "$out/game.txt" & 
# without a graphics card a picture can take a second and a tap can be lost: tap again until the game says that it happened
count() { grep -c "$1" "$out/game.txt" || true; }
until_says() { local w=$1 n; n=$(count "$w"); shift; for _ in 1 2 3 4 5; do adb shell input "$@"; for _ in $(seq 12); do [ "$(count "$w")" -gt "$n" ] && return 0; sleep 1; done; done; echo "The game never said: $w"; shot "no-answer"; tail -30 "$out/game.txt"; exit 1; }
timeout 90 adb shell monkey -p $pkg -c android.intent.category.LAUNCHER 1 || true
sleep 15; shot open-15
for _ in $(seq 50); do grep -q "loaded in" "$out/game.txt" && break; sleep 4; done     # an emulator without a graphics card can take minutes
grep -q "loaded in" "$out/game.txt" || { echo "The game did not finish loading"; adb logcat -d | grep -iE "godot|FATAL|config changes|relaunch" | tail -60; exit 1; }
sleep 15; shot open-40
# $long x 720 on the screen = the same in the game: the first menu button, then sit down and drive
until_says "now: playing" tap 250 290; sleep 8; shot play
adb shell input swipe 200 560 200 480 4000; sleep 2; shot walk
until_says "now: in auto" tap $((long - 110)) 594; sleep 4; shot sit
adb shell input swipe $((long - 102)) 598 $((long - 102)) 598 25000 & sleep 14; shot drive; wait $!; shot drive2
# adb has one finger: gas first, then the button for the right while it still rolls
adb shell input swipe 380 600 380 600 9000 & sleep 6; shot steer; wait $!; sleep 6
grep -qE "now: turn -?(0\.[3-9]|1)" "$out/game.txt" || { echo "The steering button did nothing"; exit 1; }
if [ $api = 36 ]; then      # pause, settings, ways to drive, twice on: tilting the phone. Then out again with the back button
  until_says "now: page" tap $((long - 48)) 40; for y in 438 170 170 170; do until_says "now: page" tap 275 $y; done; sleep 3; shot controls
  for _ in 1 2; do until_says "now: page" keyevent 4; done; until_says "now: playing" keyevent 4; sleep 3; shot back
  for a in "9.2:3.35:0 right" "9.2:-3.35:0 left"; do set -- $a; adb emu sensor set acceleration "$1" || true; sleep 2; adb shell input swipe $((long - 102)) 598 $((long - 102)) 598 12000 & sleep 9; shot "tilt-$2"; wait $!; sleep 3; echo "tilted to the $2: $(grep "now: turn" "$out/game.txt" | tail -1)"; done
  adb emu sensor set acceleration 9.81:0:0 || true
fi
# three more places through the menu: pause, "जगह बदलो", a division, its first town
places=("bilaspur 351" "kanker 418" "ambikapur 485"); [ $api = 36 ] || places=("bilaspur 351")
for v in "${places[@]}"; do
  set -- $v; n=$(count "loaded in")
  for try in 1 2; do      # without a graphics card the first pictures of a place take long, and a tap during that time is lost
    [ "$(count "loaded in")" -gt "$n" ] && break
    adb shell input tap $((long - 48)) 40; sleep 6; adb shell input tap 275 305; sleep 5; adb shell input tap 275 "$2"; sleep 5; shot "$1-list"; adb shell input tap 275 215
    for _ in $(seq 30); do [ "$(count "loaded in")" -gt "$n" ] && break; sleep 3; done
  done
  [ "$(count "loaded in")" -gt "$n" ] || { echo "$1 did not load"; adb logcat -d | grep -iE "godot|FATAL" | tail -40; exit 1; }
  sleep 25; shot "$1-menu"; adb shell input tap 275 290; sleep 12; shot "$1"
done
adb shell dumpsys meminfo $pkg | head -40 > "$out/memory.txt" || true
adb shell dumpsys activity activities | grep -E "ResumedActivity|topResumed" | tee "$out/top.txt" || true
adb logcat -d > "$out/log.txt"; grep -v "now: turn" "$out/game.txt" | head -120
if grep -E "FATAL EXCEPTION|Fatal signal" -A12 "$out/log.txt" | grep -q "$pkg"; then echo "The app crashed"; exit 1; fi
grep -q "$pkg" "$out/top.txt"
