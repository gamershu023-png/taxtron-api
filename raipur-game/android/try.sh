#!/usr/bin/env bash
# Opens the debug app on an emulator and takes pictures. Used by .github/workflows/build-raipur-app.yml.
# try.sh <folder with app-debug.apk> <folder for the pictures> [Android level] [phone] [memory in MB]
set -euo pipefail
here=$(cd "$(dirname "$0")" && pwd); apk=$1/app-debug.apk; out=$2; pkg=com.belvoid.raipuriha; mkdir -p "$out"
export PATH="$ANDROID_HOME/platform-tools:$ANDROID_HOME/emulator:$ANDROID_HOME/cmdline-tools/latest/bin:$PATH"
export ANDROID_AVD_HOME="$HOME/.android/avd"; mkdir -p "$ANDROID_AVD_HOME" # the two tools below look in different places otherwise
api=${3:-36}; image="system-images;android-$api;google_apis;x86_64"
yes | sdkmanager --install emulator "$image" > /dev/null || true
echo no | avdmanager create avd -n phone -k "$image" -d "${4:-pixel_6}" --force
emulator -avd phone -no-window -no-audio -no-boot-anim -no-snapshot -gpu swiftshader_indirect -memory "${5:-4096}" -cores 4 > "$out/emulator.txt" 2>&1 &
sleep 5; kill -0 $! || { cat "$out/emulator.txt"; exit 1; }
timeout 180 adb wait-for-device; timeout 420 bash -c 'until [ "$(adb shell getprop sys.boot_completed 2>/dev/null | tr -d "\r")" = 1 ]; do sleep 3; done'
adb shell input keyevent 82; adb shell settings put global window_animation_scale 0; adb shell settings put secure immersive_mode_confirmations confirmed; adb shell settings put global hide_error_dialogs 1
shot() { adb exec-out screencap -p > "$out/$1.png"; }
front() { adb shell dumpsys activity activities | grep -E "ResumedActivity" | head -2; }
# What the page says. The port belongs to the process, so it is opened again after every start.
ask() { local pid; pid=$(adb shell pidof $pkg | tr -d '\r') || true; adb forward tcp:9222 "localabstract:webview_devtools_remote_$pid" > /dev/null || true; echo "$1: $(timeout 30 node "$here/probe.mjs" "$2" 2>&1 | tail -1)" | tee -a "$out/page.txt"; }
ends() { adb logcat -d > "$out/log.txt"; if grep -E "FATAL EXCEPTION" -A12 "$out/log.txt" | grep -q "$pkg"; then grep -E "FATAL EXCEPTION" -A25 "$out/log.txt"; echo "The app crashed"; exit 1; fi; }
adb install -r "$apk"; adb logcat -c
timeout 60 adb shell am start -W -n $pkg/.LauncherActivity | tee "$out/start.txt" || true
for t in 1 3 10 30 30; do sleep $t; shot "open-$t"; done
front | tee "$out/top.txt" || true
ask engine "navigator.userAgent"
ask page "({cls: document.documentElement.className, touch: navigator.maxTouchPoints, body: document.body.className, w: innerWidth, h: innerHeight, dpr: devicePixelRatio, online: navigator.onLine, mem: navigator.deviceMemory, rtc: typeof RTCPeerConnection, bridge: typeof RaipurApp, load: document.querySelector('#load p')?.textContent, map: !!window.RAFTAAR?.W, q: localStorage.raftaar_q})"
ask drive "(RAFTAAR.begin('free'), RAFTAAR.state)"; sleep 8; shot drive
adb shell input keyevent 4; sleep 3; shot back; ask back "({menu: !document.querySelector('#menu').hidden})"; front >> "$out/top.txt" || true
adb shell input keyevent 4; sleep 3; front | tee "$out/left.txt" || true; timeout 60 adb shell am start -W -n $pkg/.LauncherActivity > /dev/null || true; sleep 3; shot again; ask again "RAFTAAR.state"
ask save "navigator.serviceWorker.ready.then(async()=>{await new Promise(r=>setTimeout(r,9000));return {kept:(await (await caches.open('raipur-1')).keys()).length, worker:!!navigator.serviceWorker.controller}})"; sleep 12
ask photo "(()=>{const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').fillRect(0,0,64,64);RaipurApp.postMessage(JSON.stringify({photo:c.toDataURL('image/jpeg').split(',')[1],text:'test'}));return 'sent'})()"; sleep 6; shot photo; front >> "$out/top.txt" || true; adb shell input keyevent 4; sleep 2
ask outside "(()=>{const a=document.createElement('a');a.href='https://belvoid.com/privacy';a.target='_blank';document.body.append(a);a.click();return 'clicked'})()"; sleep 8; shot outside; front >> "$out/top.txt" || true
# Without internet: the game that was kept opens again.
adb shell svc wifi disable || true; adb shell svc data disable || true; sleep 4; adb shell am force-stop $pkg; timeout 60 adb shell am start -W -n $pkg/.LauncherActivity > /dev/null || true; sleep 40; shot offline; ask offline "({online: navigator.onLine, map: !!window.RAFTAAR?.W})"
# Nothing kept and no internet: the app says so.
adb shell pm clear $pkg > /dev/null || true; timeout 60 adb shell am start -W -n $pkg/.LauncherActivity > /dev/null || true; sleep 8; shot nothing
adb shell svc wifi enable || true; adb shell svc data enable || true; sleep 12
# A link to the game, as a friend sends it, must open the app.
adb shell pm set-app-links --package $pkg 2 belvoid.com || true
timeout 60 adb shell am start -W -a android.intent.action.VIEW -c android.intent.category.BROWSABLE -d "https://belvoid.com/raipur?city=bhilai" $pkg | tee "$out/link.txt" || true
sleep 45; shot link; ask link "location.href"
ends
# The file players get, signed with a key made up here: it has to start too.
keytool -genkeypair -keystore "$out/try.p12" -storetype PKCS12 -storepass trytry -alias try -keyalg RSA -dname CN=try > /dev/null 2>&1
java -jar "$1/apksigner.jar" sign --ks "$out/try.p12" --ks-pass pass:trytry --out "$out/release.apk" "$1/app-release-unsigned.apk"; rm "$out/try.p12"
adb uninstall $pkg > /dev/null; adb install "$out/release.apk"; rm "$out"/release.apk*; timeout 60 adb shell am start -W -n $pkg/.LauncherActivity > /dev/null || true; sleep 45; shot release; ends
[ "$api" = 36 ] || exit 0
# Any app can start this one with any address: nothing but the game may open, and nothing may crash it.
n=0; for bad in "https://example.com/raipur" "https://belvoid.com.example.com/raipur" "http://belvoid.com/raipur" "https://belvoid.com/privacy" "mailto:someone" "javascript:alert(1)" "https://belvoid.com@example.com/raipur"; do
  adb shell am force-stop $pkg; timeout 60 adb shell "am start -W -n $pkg/.LauncherActivity -a android.intent.action.VIEW -d '$bad'" | tee -a "$out/bad.txt" || true
  sleep 9; n=$((n + 1)); shot "bad-$n"; ask "bad-$n" "location.href"
done
ends
