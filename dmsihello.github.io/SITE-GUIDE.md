# DMSI site guide

Notes for whoever updates https://dmsihello.github.io/. The site is plain HTML, CSS and JavaScript with no build step. Changes go live when they are pushed to GitHub (the `main` branch), usually within a couple of minutes.

The existing `README.md` covers the original setup. This guide covers the 2027 updates.

## Where things are

| What | Where |
| --- | --- |
| Pages | `index.html`, `locations.html` (2027 Sessions & Registration: facts, workshops, programme, fees, deadlines, how to apply), `past-sessions.html` (Past Events), `testimonials.html`, `lightning-talks.html`. `register.html` is only a redirect to `locations.html` so old links keep working. |
| Styles | `css/style.css` |
| Site settings, application links, photo catalogue | `js/config.js` |
| Header, footer, tabs, buttons, lightbox | `js/main.js` |
| Photos (36, 1280 px wide) | `assets/photos/` |
| Application QR codes | `assets/qr/` |
| Co-directors photo | `assets/co-directors.jpg` |
| Edition logos | `assets/kalamazoo-logo.png`, `assets/leeds-logo.png`, `assets/dmsi-logo.png` |

## Current 2027 details

- US edition: Wednesday 12 May 2027, International Congress on Medieval Studies, Kalamazoo. Fee $125.
- UK edition: Friday 9 July 2027, International Medieval Congress, Leeds. Fee £150.
- First-round award and bursary application deadline: 22 January 2027.
- Application forms (linked from every Apply button):
  - US award: https://forms.gle/ihqQkdpT5qwtiLTs8 (short link https://tinyurl.com/DMSI-2027-US-Award-App)
  - UK bursary: https://forms.gle/bqDPWUjjxcqevZ4J8 (short link https://tinyurl.com/DMSI-2027-UK-Bursary-App)
- The number of awards and bursaries is not published. The "Awards" and "Bursaries" boxes were removed; the text on the registration page says the numbers will be announced there.

## Common updates

**Change an application link or close applications.** Open `js/config.js` and edit `applyForms` (`us`, `uk`). Leave a link as `""` and its buttons show "Applications opening soon". Button labels are set per button in the HTML (`data-label`), currently "2027 award application" (US) and "2027 bursary application" (UK).

**Change a deadline, fee or date.** Search the HTML files for the old text. Deadlines and fees are in `locations.html` (US and UK tabs: the facts box, the apply card and the callouts) and in the two edition cards on `index.html`.

**Add photos to the Lightning Talks page.** Open `js/config.js` and find `window.DMSI_LIGHTNING_IDS`. Type the photo IDs in quotes, separated by commas, for example `["leeds-2026-04", "kalamazoo-2026-05"]`. Photo IDs are the file names in `assets/photos/` without `.jpg`. Captions come from the catalogue (`window.DMSI_PHOTOS`) lower in the same file.

**Add a new photo.**
1. Resize it to about 1280 px on the long edge and save it in `assets/photos/` as `place-year-NN.jpg` (for example `leeds-2027-01.jpg`).
2. Add an entry for it to `window.DMSI_PHOTOS` in `js/config.js` with `alt`, `caption` (place and date), `region` (`us` or `uk`) and `year`.
3. Place it in a page with a figure block, copying an existing one:

```html
<figure class="photo wide"><img src="assets/photos/ID.jpg" alt="..." loading="lazy"><figcaption>Place, date</figcaption></figure>
```

Use `photo wide` for a full-width image, `photo narrow` for a centred portrait, and `photo right` or `photo left` to float it beside text. Two images side by side go in a `<div class="photo-pair">`.

**Add a past event.** Copy an existing session card in `past-sessions.html`, edit the date line, summary, workshop list and credits, and add its photo. The expandable sections are `<details>` elements. The workshop list uses `<ul class="wk">`.

**Add testimonials.** Copy a `<figure class="quote">` block in `testimonials.html`. Check that the person agreed to be quoted before publishing.

## Publishing

1. Preview locally by double-clicking `index.html`.
2. Easiest: GitHub Desktop. Add the local repository, commit, and push.
3. Or on github.com, use Add file, then Upload files. Drag the folder itself (for example `assets`), not the files inside it, otherwise the folder structure is lost and images break.
4. After pushing, wait a minute or two and hard-refresh the site (Cmd+Shift+R).

Never type your GitHub password into a terminal or chat. Git needs a personal access token or a browser sign-in.

## Notes

- Past Events cards are ordered with the earlier session first within each year. Years run newest first.
- Photos of the co-directors name both, Laura K. Morreale and N. Kıvılcım Yavuz, without indicating who is who.
- Contact: dmsi.hello@gmail.com
