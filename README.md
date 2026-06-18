# Age Counter

A minimalist Chrome extension that replaces every new tab with your live age,
counted to eight decimal places and ticking in real time.

**Live demo:** https://sattvitripathy.github.io/age-counter/

## Install as a Chrome extension

1. Clone or download this repo.
2. Go to `chrome://extensions` and enable **Developer mode** (top right).
3. Click **Load unpacked** and select this folder.
4. Open a new tab, enter your date & time of birth, and hit **Begin**.

Your birth date is saved with `chrome.storage` and persists across sessions.
Use the **change birth date** link in the corner to reset it.

## Live web version

The same UI runs as a plain web page on GitHub Pages (link above). It stores
your birth date in `localStorage` instead of `chrome.storage`; the code in
[`newtab.js`](newtab.js) detects which environment it's in and uses whichever
is available.

## Files

| File | Purpose |
| --- | --- |
| `manifest.json` | Chrome MV3 manifest; overrides the new tab page |
| `newtab.html` | New-tab page markup (used by the extension) |
| `index.html` | Identical markup served by GitHub Pages |
| `newtab.css` | Styles |
| `newtab.js` | Age calculation + storage shim |
