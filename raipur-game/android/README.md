# Chhattisgarh Grind: the Android app of Raipuriha

A small app (`com.belvoid.raipuriha`) with the game of belvoid.com/raipur inside, full screen, in the app's own web view (`LauncherActivity.java`). Up to 1.2 it was a Trusted Web Activity, where the game ran in Chrome; testing services refuse those, because Google may see too little use of the app itself in the closed test. The game inside is the one on the site:

- A release of the site reaches the app by itself: new districts, fixes, looks. **Google Play needs a new version only when something in this folder changes**, or when Google asks for a newer Android level (`targetSdk`, usually every August).
- App and web players meet in the same open world and servers, with the same version of the game.
- Google allows this: the rule against apps that update themselves has an [exception for JavaScript in a browser](https://support.google.com/googleplay/android-developer/answer/16559646). What arrives that way must still follow the Play rules, so nothing that is sold for money may be added for the app.

## What the page does differently in the app

The app opens `/raipur?app=1`. `src/app.js` then sets the class `app` on the html element and

- picks the first look from the phone's graphics chip (`chip()`), better than the website's, which starts every phone on low;
- swaps the links to Belvoid's shops for the privacy page (Google Play wants that one, and forbids leading people to digital goods sold elsewhere);
- shows "Maps on this phone" in the menu: download a district for playing without internet, or remove it. The list is made from `places.js` by `build.mjs`;
- turns on `src/sw.js`, which keeps the game and played maps on the phone. When a release changes the version of all maps, it asks the site which ones really changed and downloads only those.

`guard/consent.js` asks nothing in the app: no Google cookies there.

## What the app does around the page

- Only `https://belvoid.com/raipur` opens inside; every other address goes to the phone's browser. No files, no plain http, no camera, place or contacts.
- A start picture, and its own screen when there is no internet at the very first start, when the phone's web engine is older than Chrome 80, or when the memory ran out.
- Back opens the game's menu, and on the first screen leaves the app. The screen stays on. Nothing lies under the camera or behind the keyboard.
- Photos: the page calls `RaipurApp.postMessage()` (`keep()` in `main.js`), and the app opens the phone's share sheet. Only belvoid.com can call it.

Saved games are the app's own, apart from Chrome's. The online save with its code brings them over.

## Build

GitHub does it: `.github/workflows/build-raipur-app.yml` builds on every change here and opens the app on four emulators (`try.sh`; `probe.mjs` asks the page inside). The files it makes are unsigned.

## Signing

The key is not in the repository, which is public, and must never be. It is an *upload key*: Google keeps the key that signs what players get. `sign.sh <folder from the build> <folder with upload.p12 and password.txt> <out>` makes the test APK and the bundle for Google Play.

`raipur-game/src/assetlinks.json` (served at `/.well-known/assetlinks.json`) lists the fingerprints of the keys whose app may open links to the game by itself. **After the first upload, add those from Play Console** (Test and release, App integrity, App signing, SHA-256). Google signs with three: classical and post-quantum for Android 17 on, and the key under "Previous app signing keys" for Android 16 and older. All three must be listed, or a friend's link opens in the browser instead of the app.

## Before the public release

1. Raise `versionCode` in `app/build.gradle` for every upload.
2. Fingerprint from Play Console in `assetlinks.json`, released on the site.
3. The page `/raipur/about` says that there is no app (`FAQ` in `scripts/raipur-pages.mjs`): change it on the day the app is public.
4. `store/listing.md` has the texts and the answers for Google's forms.
