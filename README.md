# Umrah Guide

A mobile-first, step-by-step ʿUmrah "book". Each screen covers one step, with its recitations in Arabic (with optional English meaning), illustrations, and the sources. Ṭawāf and saʿī get one screen per round, so you swipe once each time you finish a round and the app keeps count.

Static HTML/CSS/JS with no build step. Works offline after the first visit (service worker).

## Structure

| File | Purpose |
|---|---|
| `index.html` | App shell (top bar, view, bottom nav, contents and settings sheets) |
| `js/data.js` | **All content**: recitations (`DUA`), screens (`SCREENS`), "not established" list |
| `js/illustrations.js` | Inline SVG diagrams (maṭāf, saʿī, miqāt map, iḥrām, etc.) |
| `js/app.js` | Rendering, swipe/keyboard navigation, progress, settings, wake lock |
| `css/style.css` | Styles |
| `sw.js` | Offline cache. **Bump `VERSION` on each deploy** (and `APP_VERSION` in `js/app.js`, shown in Settings) |

## Run locally

```sh
python3 -m http.server 8000   # then open http://localhost:8000
```

## Deploy (GitHub Pages)

Push to the Pages branch. `.nojekyll` is included and all paths are relative, so it works from a project sub-path (`user.github.io/repo/`).

## Editing content

Each recitation in `DUA` has `ar`, `tr`, `en` and `src` fields. `src` is a list of `{label, url, grade}`, where grade is one of `sahih | hasan | athar | quran | general`. The Sources screen is generated automatically from every `src`/`refs` in `data.js`.

## License

[MIT](LICENSE)
