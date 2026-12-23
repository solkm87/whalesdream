# Whale's Dream: launch page

A tiny public page that gives Whale's Dream a proper home-screen icon on iPhone and Android.
It holds no student data and no content: only the icon, the add-to-home-screen steps and a link to the
Apps Script app (which itself only lets in school accounts).

- Opened normally: shows the steps for the student's phone and an "Open Whale's Dream" button.
- After the button is tapped once, or when opened from the Android icon (`?go=1`), it goes straight to the app.
- `?help` always shows the steps.

If the app's deployment ID ever changes, update `APP` in index.html.

## Files
| File | What it is |
|---|---|
| `index.html` | The page. `APP` near the top is the student app link (school-only form). |
| `manifest.webmanifest` | Name, icons, start `./?go=1`, display `browser` (opens in the normal browser, so the school sign-in is shared). |
| `icons/` | 32, 180 (iPhone), 192, 512 and maskable 512, drawn from the app's pixel whale (`Whales Dream/tools/icons/icon.html`). |
| `.nojekyll` | Lets GitHub Pages serve the files as they are. |

Marked `noindex`, so search engines leave it out. Why `display: browser` and no service worker: in full-screen
("standalone") mode iPhones keep a separate sign-in, so students would have to sign in to Google again.

## Testing locally
Open `index.html?plat=ios` or `?plat=android` to see each phone's steps on a computer.
