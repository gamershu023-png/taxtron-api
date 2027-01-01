#!/usr/bin/env bash
# Opens the test app on an emulator, taps into the game and takes pictures.  try.sh <apk> <folder for the pictures> [new|old]
# new: Android 16, 20:9 screen, Vulkan, four places.  old: Android 9, 16:9 screen, 3 GB of memory, no Vulkan, one place
set -euo pipefail
apk=$1; out=$2; pkg=com.belvoid.raipuriha.test; mkdir -p "$out"
if [ "${3:-new}" = old ]; then api=28; long=1280; mem=3072; more="-feature -Vulkan"; else api=36; long=1600; mem=6144; more=""; fi
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME"
image="system-images;android-$api;google_apis;x86_64"
yes | sdkmanager --install emulator "$image" > /dev/null || true
echo no | avdmanager create avd -n phone -k "$image" -d pixel_6 --force
emulator -avd phone -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory $mem -cores 4 $more > "$out/emulator.txt" 2>&1 &
sleep 5; kill -0 $! || { cat "$out/emulator.txt"; exit 1; }
timeout 180 adb wait-for-device; timeout 420 bash -c 'until [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d "\r")" = 1 ]; do sleep 3; done'
adb shell input keyevent 82; adb shell settings put global window_animation_scale 0; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell wm size 720x$long; adb shell wm density 280
shot() { timeout 60 adb exec-out screencap -p > "$out/$1.png" || true; }
sleep 25      # the new screen size reaches every app first: an activity that is rebuilt in its first second makes the engine quit
adb install -r "$apk"; adb logcat -c
timeout 90 adb shell monkey -p $pkg -c android.intent.category.LAUNCHER 1 || true
sleep 15; shot open-15
for _ in $(seq 50); do adb logcat -d | grep -q "loaded in" && break; sleep 4; done     # an emulator without a graphics card can take minutes
adb logcat -d | grep -q "loaded in" || { echo "The game did not finish loading"; adb logcat -d | grep -iE "godot|FATAL|config changes|relaunch" | tail -60; exit 1; }
sleep 15; shot open-40
# $long x 720 on the screen = the same in the game: the first menu button, then sit down and drive
adb shell input tap 250 290; sleep 15; shot play
adb shell input swipe 200 560 200 480 4000; sleep 2; shot walk
adb shell input tap $((long - 110)) 594; sleep 10; shot sit
adb shell input swipe $((long - 102)) 598 $((long - 102)) 598 25000 & sleep 14; shot drive; wait $!; shot drive2
# steer with the button, and the gas at the same time through the other hand's finger is not possible with adb: one after the other
adb shell input swipe 250 600 250 600 2500 & sleep 1; shot steer; wait $!
if [ $api = 36 ]; then      # pause, settings, ways to drive, twice on: tilting the phone. Then out again with the back button
  tap() { adb shell input tap "$1" "$2"; sleep 5; }
  tap $((long - 48)) 40; tap 275 640; tap 275 170; tap 275 170; tap 275 170; shot controls
  for _ in 1 2 3; do adb shell input keyevent 4; sleep 4; done; shot back
  for a in "9.2:3.35:0 right" "9.2:-3.35:0 left"; do set -- $a; adb emu sensor set acceleration "$1" || true; sleep 2; adb shell input swipe $((long - 102)) 598 $((long - 102)) 598 6000 & sleep 4; shot "tilt-$2"; wait $!; done
  adb emu sensor set acceleration 9.81:0:0 || true
fi
# three more places through the menu: pause, "जगह बदलो", a division, its first town
count() { adb logcat -d | grep -c "loaded in" || true; }
places=("bilaspur 351" "kanker 418" "ambikapur 485"); [ $api = 36 ] || places=("bilaspur 351")
for v in "${places[@]}"; do
  set -- $v; n=$(count)
  for try in 1 2; do      # without a graphics card the first pictures of a place take long, and a tap during that time is lost
    [ "$(count)" -gt "$n" ] && break
    adb shell input tap $((long - 48)) 40; sleep 6; adb shell input tap 275 372; sleep 5; adb shell input tap 275 "$2"; sleep 5; shot "$1-list"; adb shell input tap 275 215
    for _ in $(seq 30); do [ "$(count)" -gt "$n" ] && break; sleep 3; done
  done
  [ "$(count)" -gt "$n" ] || { echo "$1 did not load"; adb logcat -d | grep -iE "godot|FATAL" | tail -40; exit 1; }
  sleep 25; shot "$1-menu"; adb shell input tap 275 290; sleep 12; shot "$1"
done
adb shell dumpsys meminfo $pkg | head -40 > "$out/memory.txt" || true
adb shell dumpsys activity activities | grep -E "ResumedActivity|topResumed" | tee "$out/top.txt" || true
adb logcat -d > "$out/log.txt"; grep -iE "godot" "$out/log.txt" | head -80 > "$out/godot.txt" || true; cat "$out/godot.txt"
if grep -E "FATAL EXCEPTION|Fatal signal" -A12 "$out/log.txt" | grep -q "$pkg"; then echo "The app crashed"; exit 1; fi
grep -q "$pkg" "$out/top.txt"
