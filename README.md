# Whale's Dream launcher

A tiny installable page that puts Whale's Dream on Android and iPhone home screens with its own
whale icon, without an app store. It holds **no student data** and no code from the app itself.

## How it works
- Opened in a normal browser, it shows how to install:
  - **Android (Chrome):** an **Install the app** button, or the ⋮ menu → Install app.
  - **iPhone (Safari):** Share → **Add to Home Screen**.
- Opened from the home-screen icon, it goes straight to the student web app (the existing
  Apps Script deployment) as a normal page, never inside a frame. School Google sign-in is blocked
  in frames on iPhone, so this is the safe route. It goes there only once per launch; coming back
  shows an **Open Whale's Dream** button instead of looping.
- `sw.js` keeps the launcher screen and icons available offline. It never touches
  script.google.com.

## Files
| File | What it is |
|---|---|
| `index.html` | The launcher page. `APP_URL` near the bottom is the student app link. |
| `manifest.webmanifest` | Name, colours, icons and standalone mode, for Android install. |
| `sw.js` | Offline cache for the launcher only. Change `CACHE` (v1 → v2) whenever files change. |
| `icons/` | 192, 512, maskable 512, Apple 180 and favicon 32, drawn from the app's pixel whale. |
| `tools/make_icons.js` | Remakes the icons: `node tools/make_icons.js "<Whales Dream>/Sprites.html"` |

## Hosting (not done yet: needs the teacher's yes)
It must be served over **HTTPS** from a fixed address that never changes, because each
installed icon remembers that address. A free static host works, for example GitHub Pages
from a small **public** repo holding only this folder.

**What would become public:** these files only, which means:
- the page text
- the icons
- the student app link (`APP_URL`), which still only opens for signed-in gafl.hs.kr accounts

Nothing from the app's code, the content or any student data is included.

## Testing locally
```
python -m http.server 8790 --bind 127.0.0.1
```
Then open http://127.0.0.1:8790/. To preview each view, add `?test=android`, `?test=ios` or
`?test=app`. Checked in headless Chrome on 22 Dec 2026:
- the manifest has no errors and Chrome reports no installability errors;
- the service worker activates and the page loads offline;
- all four views look right at 390 px.

**Still to test on real phones:** install on one Android and one iPhone, then sign in with a
school account and open a unit.
