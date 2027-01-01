#!/usr/bin/env bash
# Opens the debug app on an emulator and takes pictures. Used by .github/workflows/build-raipur-app.yml.
# try.sh <folder with app-debug.apk> <folder for the pictures> [Android level] [phone] [memory in MB]
set -euo pipefail
apk=$1/app-debug.apk; out=$2; pkg=com.belvoid.raipuriha; mkdir -p "$out"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME" # the two tools below look in different places otherwise
api=${3:-36}; image="system-images;android-$api;google_apis;x86_64"
yes | sdkmanager --install emulator "$image" > /dev/null || true
echo no | avdmanager create avd -n phone -k "$image" -d "${4:-pixel_6}" --force
emulator -avd phone -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory "${5:-4096}" -cores 4 > "$out/emulator.txt" 2>&1 &
sleep 5; kill -0 $! || { cat "$out/emulator.txt"; exit 1; }
timeout 180 adb wait-for-device; timeout 420 bash -c 'until [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d "\r")" = 1 ]; do sleep 3; done'
adb shell input keyevent 82; adb shell settings put global window_animation_scale 0
shot() { adb exec-out screencap -p > "$out/$1.png"; }
adb shell dumpsys package com.android.chrome | grep -m1 versionName | tee "$out/chrome.txt" || true
# Until the site carries this key's fingerprint, Chrome is told to trust the page anyway, as Google's guide does for tests.
adb shell "echo '_ --disable-fre --no-first-run --disable-digital-asset-link-verification-for-url=\"https://belvoid.com\"' > /data/local/tmp/chrome-command-line"
adb shell am set-debug-app --persistent com.android.chrome
adb install -r "$apk"; adb logcat -c
timeout 60 adb shell am start -W -n $pkg/.LauncherActivity | tee "$out/start.txt" || true
for t in 1 3 10 30 45; do sleep $t; shot "open-$t"; done
adb shell dumpsys activity activities | grep -E "ResumedActivity|topResumed" | tee "$out/top.txt" || true
# A link to the game, as a friend sends it, must open the app.
adb shell pm set-app-links --package $pkg 2 belvoid.com || true
adb shell am force-stop $pkg; timeout 60 adb shell am start -W -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d "https://belvoid.com/raipur?city=bhilai" $pkg | tee "$out/link.txt" || true
sleep 45; shot link
[ "$api" = 36 ] || { adb logcat -d > "$out/log.txt"; if grep -E "FATAL EXCEPTION" -A12 "$out/log.txt" | grep -q "$pkg"; then echo "The app crashed"; exit 1; fi; exit 0; }
# Any app can start this one with any address: nothing but the game may open, and nothing may crash it.
n=0; for bad in "https://example.com/raipur" "https://belvoid.com.example.com/raipur" "http://belvoid.com/raipur" "https://belvoid.com/privacy" "mailto:someone" "javascript:alert(1)" "https://belvoid.com@example.com/raipur"; do
  adb shell am force-stop $pkg; adb shell am force-stop com.android.chrome; timeout 60 adb shell "am start -W -n $pkg/.LauncherActivity -a android.intent.action.VIEW -d '$bad'" | tee -a "$out/bad.txt" || true
  sleep 15; n=$((n + 1)); shot "bad-$n"
done
adb logcat -d > "$out/log.txt"; if grep -E "FATAL EXCEPTION" -A12 "$out/log.txt" | grep -q "$pkg"; then echo "The app crashed"; exit 1; fi
