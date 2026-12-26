# AddAPlate

A free workout planner that builds your sessions and raises your weights and reps automatically (progressive overload). It runs in the browser, installs to your home screen, works offline and keeps your data on your device.

- Workouts generated from your split, goal and available equipment
- Weight and rep targets that adjust to what you actually lifted
- Forgotten workouts end by themselves after an hour with nothing logged
- Rest timer, history, progress charts and weekly muscle volume
- Yoga, Pilates, walks and other activities
- Imports Google Fit (Takeout) daily activity CSVs

## Install

Open the site on your phone and tap **Open the app**.

- **iPhone:** in Safari, tap Share, then Add to Home Screen. Do this before importing anything, because the installed app keeps its own data.
- **Android:** in Chrome, open the menu, then Install app.

## Develop

There is nothing to install or build. Edit the files, then:

```
python -m http.server 8766     # open http://localhost:8766
node --test                    # run the tests
```

- `index.html` is the home page
- `app/` is the workout app (`app.js` holds all the logic)
- `tools/social.html` is the source for the link preview image

## Alpha

The alpha is the same app built as a single page for Claude, where data syncs to a private account. `node tools/build-alpha.js` writes it to `_alpha/`. Only storage differs (`tools/alpha-sync.js`), so make every other change in `app/`.

## Phone apps

`mobile/` packs `app/` into the Android and iPhone apps. See [mobile/STORES.md](mobile/STORES.md).

## Publish

Every push to `main` runs the tests and, if they pass, updates the live site. Installed copies pick up the new version after the app is fully closed and reopened. To host your own copy, fork this repository and set Settings > Pages > Source to **GitHub Actions**.

## Good to know

AddAPlate is a training log, not medical advice. It is not affiliated with Google.

MIT licensed. The Barlow fonts are under the SIL Open Font License.
