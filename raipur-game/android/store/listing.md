# Google Play: texts and answers

Checked against Google's pages on 26 December 2026. Pictures of the game, made on 27 December 2026 with the look of the app on a strong phone, are in `pictures/`; take them again when the look changes much.

## Store page

- **App name** (30 at most): `Chhattisgarh Grind: Raipuriha` (29). Raghav's choice, 1 January 2027: Chhattisgarh Grind, subtitle Raipuriha. The website keeps the name रइपुरिहा
- **Short description** (80 at most): `Drive real roads across Chhattisgarh: Raipur, Bhilai, Bastar, Surguja. Free.`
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
> Free. No ads, nothing to buy, no sign-up.
>
> Roads and building positions come from open map data (© OpenStreetMap contributors, Overture Maps). Building heights, colours, most shops, the shapes of waterfalls and the insides of temples are drawn from imagination. This is an independent game and is not connected with any government, temple, railway or company shown in it.

"No ads" is true because the app leaves out the hoardings that name belvoid.com (`APP` in `src/geo.js`). Keep it so.

## Forms in Play Console

- **App access**: everything is open, no sign-in.
- **Ads**: No (see above).
- **Target age**: 13-15, 16-17, 18 and over. Not under 13: strangers meet in the open world, and the Families rules would apply. Pictures and texts must not look made for small children.
- **News, health, finance, government app**: No to all.
- **Advertising ID**: not used.
- **Content rating** (answer what is true that day; the result is Google's):
  - Violence: no blood or weapons. A mild police chase; vehicles bump into things. People jump aside.
  - Fear, sex, bad language, gambling, real-money play: none. Coins have no value outside the game.
  - Alcohol: a tipsy man now and then who talks funny. Nobody is seen drinking. Answer yes to a mention of alcohol.
  - Players interact: **yes**. Ready-made shouts and positions in the game; no typed chat, voice or pictures. A name typed by the player is seen on their own server and on the same Wi-Fi.
  - Shares the player's real location: **no**.
- **Data safety**:
  - Collects data: yes. Encrypted on the way: yes. Can be deleted: yes, in the game ("Delete the online copy") or by email.
  - Name (a nickname; optional): for the online save and for playing with others.
  - App activity, other actions (coins, vehicles; optional): for the online save.
  - App interactions: daily totals of visits without any ID.
  - Device or other IDs: a random number that counts three servers a week (optional).
  - Shared with companies: no. Players see each other's data only when they choose to play together. Google Firebase and Vercel work for us as service providers.
  - Accounts: none can be made, so the rule on deleting accounts doesn't apply.

## Closed test (new personal accounts)

At least 12 people who stay in for 14 days in a row. Google asks afterwards how the test went, so keep what testers say and what was changed. Message to send:

> Chhattisgarh Grind (रइपुरिहा) ऐप के टेस्ट म मोर मदद करव! 1) ए लिंक खोलव अउ "Become a tester" दबावव 2) ऐप डाउनलोड करव 3) 14 दिन तक फोन म रखव अउ बीच-बीच म खेलव। कुछु गड़बड़ दिखे त मोला बतावव।
