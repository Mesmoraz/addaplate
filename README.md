# AddAPlate

A free workout planner that builds your sessions and raises your weights and reps automatically (progressive overload). It runs in the browser, installs to your home screen, works offline and keeps your data on your device.

- Workouts generated from your split, goal and available equipment
- Weight and rep targets that adjust to what you actually lifted
- Rest timer, history, progress charts and weekly muscle volume
- Yoga, Pilates, walks and other activities
- Imports Google Fit (Takeout) daily activity CSVs

## Install

Open the site on your phone and tap **Open the app**.

- **iPhone:** in Safari, tap Share, then Add to Home Screen. Do this before importing anything, because the installed app keeps its own data.
- **Android:** in Chrome, open the menu, then Install app.

## Host your own copy

It is a static site with no build step needed. Fork this repository, then turn on Pages under Settings > Pages. The home page is `index.html` and the app is in `app/`. If you edit anything in `app/`, change the cache name in `app/sw.js` so installed copies update.

## Good to know

AddAPlate is a training log, not medical advice. It is not affiliated with Google.

MIT licensed. The Barlow fonts are under the SIL Open Font License.
