# Google Play: texts and answers

Checked against Google's pages on 26 December 2026 and again on 1 January 2027 (policies effective 9 December 2026). Pictures of the game, made on 1 January 2027 with the look of the app on a strong phone, are in `pictures/`; take them again when the look changes much.

## Store page

- **App name** (30 at most): `Chhattisgarh Grind: Raipuriha` (29). Raghav's choice, 1 January 2027: Chhattisgarh Grind, subtitle Raipuriha. The website keeps the name रइपुरिहा
- **Short description** (80 at most): `Drive real roads across Chhattisgarh, from Raipur and Bhilai to Bastar, by auto.` (80)
- **Category**: Game, Racing. **Email**: bliss@belvoid.com. **Website**: https://belvoid.com/raipur
- **Privacy policy**: https://belvoid.com/privacy#raipur-game
- **Pictures**: `icon-512.png`, `feature-1024x500.png`, the six in `pictures/` (1920 x 1080)

Full description:

> Chhattisgarh Grind: Raipuriha (रइपुरिहा)
>
> Drive an auto, a car, a bus or a tractor on the real roads of Chhattisgarh. The maps cover every district, from Raipur, Bhilai and Bilaspur to Bastar and Surguja, with towns and villages in between.
>
> • Real road maps, lakes, rivers and railway lines
> • Hills, valleys and waterfalls such as Chitrakote
> • Jobs: auto rides, city bus, ambulance, deliveries, street races
> • Lane cricket, gupchup, the village fair, boat rides
> • Trains on the real tracks, and an imagined metro and bullet train
> • Temples and campuses you can walk into
> • Play with friends: open world, your own server, or the same Wi-Fi
> • People on the website and in the app play together
> • Download a district and play without internet
> • New places and features arrive by themselves
>
> Coins are only for playing: they have no real value and can't be bought or paid out. No account is needed. Before you play with others you agree to short rules, and you can hide and report any player.
>
> Roads and building positions come from open map data (© OpenStreetMap contributors, Overture Maps). Building heights, colours, most shops, the shapes of waterfalls and the insides of temples are drawn from imagination. This is an independent game and is not connected with any government, temple, railway or company shown in it.

No "free", "no ads", "best" or other price and rank words in any text or picture: Google's [store page advice](https://support.google.com/googleplay/android-developer/answer/13393723) rules them out. The answer "no ads" in the form is true because the app leaves out the hoardings that name belvoid.com (`APP` in `src/geo.js`). Keep it so.

## Forms in Play Console

- **App access**: everything is open, no sign-in.
- **Ads**: No (see above).
- **Target age**: 13-15, 16-17, 18 and over. Not under 13: strangers meet in the open world, and the Families rules would apply. Pictures and texts must not look made for small children.
- **News, health, finance, government app**: No to all.
- **Advertising ID**: not used.
- **Content rating** (answer what is true that day; the result is Google's):
  Given by Raghav on 1 January 2027; change them when the game changes.
  - Violence: vehicles count as violence against non-humans: realistic setting, unrealistic reactions, often, seen from a distance, no blood. No weapons. A mild police chase; people jump aside.
  - Animals: **yes**, a vehicle can bump a cow.
  - Fear, sex, bad language, gambling, real-money play: none. Coins have no value outside the game.
  - Alcohol: a reference, rarely. A tipsy man now and then who talks funny; nobody is seen drinking.
  - Players interact: **yes**. Block, report and playing with friends only: **yes**. Chat moderation: **no**, because there is no typed chat, voice or picture, only ready-made shouts. A name typed by the player is seen on their own server and on the same Wi-Fi.
  - Shares the player's real location: **no**.
- **Data safety**:
  - Collects data: yes. Encrypted on the way: yes. Can be deleted: yes, in the game ("Delete online copy") or by email. Delete data URL: https://belvoid.com/privacy#raipur-game, where "Delete your data" stands at the top.
  - Name (a nickname; optional): for the online save and for playing with others.
  - App activity, other actions (coins, vehicles; optional): for the online save.
  - App interactions: daily totals of visits without any ID.
  - Device or other IDs: a random number that counts three servers a week (optional). The same answer covers the internet address, which two phones need to find each other and the server uses against flooding: purposes app functionality and fraud prevention, security.
  - A report about a player (reason, the name seen, map, time; 90 days; optional): under App activity, other actions.
  - Shared with companies: no. Players see each other's data only when they choose to play together. Google Firebase and Vercel work for us as service providers.
  - Accounts: none can be made, so the rule on deleting accounts doesn't apply.

## Player content (Google's rules for content from users)

The only thing a player types that others see is a nickname, on a private server and on the same Wi-Fi. What Google asks for is there: rules to accept before the first time (belvoid.com/raipur/about#rules), Report and Hide beside every player, the maker of a server can remove anybody, four hides take somebody out of the open world, rude names never show (`src/names.js`), reports are read on the private page /numbers. Never add typed chat, voice or pictures without new checks.

## What gets an account closed

- A second developer account, or using this one for somebody whose account was closed.
- Bought or swapped installs, ratings or reviews, and rewards for them. Paid testers for the closed test are neither allowed nor forbidden in Google's texts (checked 1 January 2027); if they are used, they must really play, leave no public reviews, and the answer to "how did you recruit testers" must say so.
- Wrong answers in the forms. Change the answer when the game changes.
- Sending the same rejected version again. Fix everything first; three suspensions or one grave violation can end the account.
- Logos, film songs or names of other companies made to look official.
- The app opens our own site, which Google allows. Never let it open other sites full screen.

## Closed test (new personal accounts)

Raghav's choice, 1 January 2027: Testers Community (testerscommunity.com), paid. It adds its testers through the Google Group `testers-community@googlegroups.com` and refuses Trusted Web Activity apps, so the app has its own web view since 1.3. Countries of the closed test: all except the 30 of the European Economic Area and the United Kingdom, because the account is non-trader. Public release: India only.

At least 12 people who stay in for 14 days in a row. Google asks afterwards how the test went, so keep what testers say and what was changed. Message to send:

> Chhattisgarh Grind (रइपुरिहा) ऐप के टेस्ट म मोर मदद करव! 1) ए लिंक खोलव अउ "Become a tester" दबावव 2) ऐप डाउनलोड करव 3) 14 दिन तक फोन म रखव अउ बीच-बीच म खेलव। कुछु गड़बड़ दिखे त मोला बतावव।
