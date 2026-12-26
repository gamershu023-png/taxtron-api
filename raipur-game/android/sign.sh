#!/usr/bin/env bash
# Signs what the build made. sign.sh <folder from the build> <folder with upload.p12 and password.txt> <out>
set -euo pipefail
in=$1 key=$2 out=$3; mkdir -p "$out"
java -jar "$in/apksigner.jar" sign --ks "$key/upload.p12" --ks-type PKCS12 --ks-key-alias upload --ks-pass "file:$key/password.txt" --out "$out/raipuriha.apk" "$in/app-release-unsigned.apk"
java -jar "$in/apksigner.jar" verify --print-certs "$out/raipuriha.apk" | grep SHA-256
jarsigner -keystore "$key/upload.p12" -storetype PKCS12 -storepass:file "$key/password.txt" -signedjar "$out/raipuriha-for-google-play.aab" "$in/app-release.aab" upload | grep -i "jar signed"
rm -f "$out/raipuriha.apk.idsig"
