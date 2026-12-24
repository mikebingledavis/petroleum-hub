# Rockies Petroleum Engineering Hub

Static site at https://petroleum.rockymountaingeologist.com: SPE section luncheons, conferences, training and PE licensing, webinars and commission hearings for petroleum engineers. Plain HTML, CSS and JavaScript with no build step. GitHub Pages serves the `main` branch, so whatever reaches `main` is live. Work on a branch and open a pull request.

## Events

- Events are in `data-2026.js` and `data-2027.js`, one per line. The comment at the top of `data-2026.js` explains every field. Copy a nearby line and change it.
- Never guess a date, time, price or link. Take it from the organizer's own page and put that page in `url`. If the date isn't announced, add the event to `expected`, and move it to `events` when it is.
- Times are Mountain Time, 24-hour. Leave `start` out when it isn't known; the page then shows "Time TBA".
- The `#online` link shows region `NAT` only, not every virtual event. Give Wyoming groups' webinars region `WY`, as the existing entries do.
- Links such as `#e12` are an event's place in its file, so they shift when a line is added above. Never write one by hand.
- Category keys are inherited from another calendar and don't match their labels here: `museum` means webinars and lectures and `club` means training and licensing. Read the key list at the top of `data-2026.js`, and never rename a key: the colors in `site.css` use the same names.
- Region `NAT` is shown as "Beyond the Rockies", so it holds in-person events elsewhere as well as online ones.
- Organizations are in `orgs.js`, home-page photos in `photos.js`.
- When you recheck the entries, update the "Compiled" date in the footer of `index.html`, `events.html` and both calendar pages. Don't change it otherwise.

## New year

A new year needs `data-YYYY.js` and `calendar-YYYY.html`, the year in the `[2026, 2027]` list in `index.html`, a card for it in `events.html` (which handles each year separately), and new shortcut links on both pages. A shortcut on the home page should open a calendar that still has events ahead.

## Shared parts

- `ticker.js` is the same file on all six hub sites. Don't change it here alone. Its headlines come from a page on the main site, so a wrong headline is fixed there.
- Outside text must go through the page's `esc()` before it reaches `innerHTML`.

## Checks

Run these from `.github/site-check` after every change. They need Node 24.8 or newer and Chrome.

- First time only: `npm ci --ignore-scripts`
- `npm run check` looks for bad HTML, script errors, missing files, broken links inside the site and bad data entries. It must pass before you finish. It also runs on every pull request.
- `npm run links` visits every outside link. "Couldn't check" often only means the site blocks robots, so open the page before calling it dead.

If a check fails, fix the page or the data. Don't loosen the check to get it to pass. When a page starts to accept a new `#word` link that its script handles, add the word to `config.json`.

To look at the site, run `python -m http.server 8765` in the main folder (`py -m http.server 8765` on Windows) and open http://localhost:8765. Look at phone width too.

## Ask first

Ask before changing `CNAME`, `.nojekyll`, the workflows, the site's colors and fonts, or adding a library. Fix what was asked and leave unrelated entries and formatting alone.

This repository is public. Keep private names, contact details, client work and keys out of files, commits and pull requests.

When you finish, list what changed, the source for each new or changed fact, and which checks you ran.
