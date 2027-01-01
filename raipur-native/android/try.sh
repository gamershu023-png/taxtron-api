#!/usr/bin/env bash
# Opens the test app on an emulator, taps into the game and takes pictures.  try.sh <apk> <folder for the pictures>
set -euo pipefail
apk=$1; out=$2; pkg=com.belvoid.raipuriha.test; mkdir -p "$out"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME"
image="system-images;android-36;google_apis;x86_64"
yes | sdkmanager --install emulator "$image" > /dev/null || true
echo no | avdmanager create avd -n phone -k "$image" -d pixel_6 --force
emulator -avd phone -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory 6144 -cores 4 > "$out/emulator.txt" 2>&1 &
sleep 5; kill -0 $! || { cat "$out/emulator.txt"; exit 1; }
timeout 180 adb wait-for-device; timeout 420 bash -c 'until [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d "\r")" = 1 ]; do sleep 3; done'
adb shell input keyevent 82; adb shell settings put global window_animation_scale 0; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell wm size 720x1600; adb shell wm density 280
shot() { timeout 60 adb exec-out screencap -p > "$out/$1.png" || true; }
adb install -r "$apk"; adb logcat -c
timeout 90 adb shell monkey -p $pkg -c android.intent.category.LAUNCHER 1 || true
for t in 15 30 40; do sleep $t; shot "open-$t"; done
# 1600 x 720 on the screen = 1600 x 720 in the game: the first menu button, then sit down and drive
adb shell input tap 250 290; sleep 12; shot play
adb shell input swipe 200 560 200 480 4000; sleep 2; shot walk
adb shell input tap 1490 594; sleep 6; shot sit
adb shell input swipe 1498 598 1498 598 15000 & sleep 9; shot drive; wait $!; shot drive2
adb shell dumpsys meminfo $pkg | head -40 > "$out/memory.txt" || true
adb shell dumpsys activity activities | grep -E "ResumedActivity|topResumed" | tee "$out/top.txt" || true
adb logcat -d > "$out/log.txt"; grep -iE "godot" "$out/log.txt" | head -80 > "$out/godot.txt" || true; cat "$out/godot.txt"
if grep -E "FATAL EXCEPTION|Fatal signal" -A12 "$out/log.txt" | grep -q "$pkg"; then echo "The app crashed"; exit 1; fi
grep -q "$pkg" "$out/top.txt"
