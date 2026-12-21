# Store releases

The Android and iPhone apps are the web app in `app/`, packed with [Capacitor](https://capacitorjs.com). They add rest alerts on a locked phone, haptics, a second private copy of the data, and the share sheet for backups. Every push builds both and tests them on GitHub (Actions > Phone apps).

App ID on both stores: `io.github.mesmoraz.addaplate`. It can't change after the first upload.

## Listing

**Name:** AddAPlate
**Subtitle (App Store):** Strength workout planner
**Short description (Google Play):** Free workout planner that tells you when to add weight. No account, no ads.
**Category:** Health & Fitness
**Keywords (App Store):** `gym,lifting,progressive overload,workout log,tracker,barbell,reps,sets,muscle,rest timer,split`
**Price:** Free, no in-app purchases
**Website:** https://mesmoraz.github.io/addaplate/
**Privacy policy:** https://mesmoraz.github.io/addaplate/app/privacy.html
**Support:** https://github.com/Mesmoraz/addaplate/issues

**Description:**

Know when to add weight. AddAPlate plans your workout, remembers every set, and sets the next target from what you lifted.

- Hit the top of the rep range on every set and the weight goes up
- Land inside the range and you go for one more rep
- Fall short twice in a row and the weight drops 10% so you can build back up

Built around your gym: choose strength, hypertrophy or general fitness, pick the equipment you have, and edit the split, rep ranges, rest times and exercises.

- Rest timer that alerts you when your phone is locked
- Estimated one-rep max, weekly volume and streaks
- Log yoga, Pilates, runs and walks
- Works offline
- Export a backup any time

Free and open source. No account, no ads, and your workouts stay on your phone.

AddAPlate is a training log, not medical advice. Talk to a doctor before starting a new program.

**Pictures:** `mobile/store/`, made by `node tools/store-shots.js` with made-up workouts. Google Play also takes `app/icons/icon-512.png` as the icon.

## Store questions

| Question | Answer |
|---|---|
| Data collected or shared | None |
| Tracking, ads | No |
| Sign-in needed for review | No |
| Uses encryption (Apple) | No non-exempt encryption |
| Target age (Google) | 18 and over |
| Health features (Google) | Activity and fitness |
| Made for medical use | No |

**Note for Apple's reviewer:** AddAPlate runs entirely on the device, with no website or account behind it. It creates each workout and works out the next weight and reps from the person's own history. To see the rest alert: tap Build my workout, Start workout, enter a weight, check off a set, allow notifications, then lock the phone.

## Google Play, step by step

1. Open a personal Play Console account, pay the fee, and finish the ID and Android device checks.
2. Create an app: name AddAPlate, type App, Free. Accept Play App Signing.
3. Fill in "Set up your app" from the tables above.
4. Run `powershell -ExecutionPolicy Bypass -File tools/sign-android.ps1` and upload `_alpha/addaplate-play.aab` to a closed test.
5. Add testers' Google account emails and send them the opt-in link. At least 12 must stay opted in for 14 days in a row.
6. Apply for production access, then release.

## Signing

`tools/sign-android.ps1` takes the newest Android build that passed on GitHub and signs it with your upload key. The first run creates the key in `addaplate-keys` in your home folder and asks for a password. Back up that folder and password. Keys never go in this repository.
