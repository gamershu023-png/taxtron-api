# The Android app of Raipuriha

A small app (`com.belvoid.raipuriha`) that opens belvoid.com/raipur full screen, as a [Trusted Web Activity](https://developer.chrome.com/docs/android/trusted-web-activity). The game inside is the one on the site:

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

## Build

GitHub does it: `.github/workflows/build-raipur-app.yml` builds on every change here and opens the app on an emulator (`try.sh`). The files it makes are unsigned.

## Signing

The key is not in the repository, which is public, and must never be. It is an *upload key*: Google keeps the key that signs what players get. `sign.sh <folder from the build> <folder with upload.p12 and password.txt> <out>` makes the test APK and the bundle for Google Play.

`raipur-game/src/assetlinks.json` (served at `/.well-known/assetlinks.json`) lists the fingerprints of the keys that may open the site full screen. **After the first upload, add the one from Play Console** (Test and release, App integrity, App signing, SHA-256), or players see an address bar on top of the game.

## Before the public release

1. Raise `versionCode` in `app/build.gradle` for every upload.
2. Fingerprint from Play Console in `assetlinks.json`, released on the site.
3. The page `/raipur/about` says that there is no app (`FAQ` in `scripts/raipur-pages.mjs`): change it on the day the app is public. The privacy page should name the app.
4. `store/listing.md` has the texts and the answers for Google's forms.
