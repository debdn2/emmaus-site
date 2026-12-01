# emmaus-site

Custom styles and scripts for emmausconnectionco.com (Squarespace 7.1, Core plan).
The site, store, checkout and blog stay on Squarespace. This repo holds only the code layered on top.
GitHub Pages serves it at https://debdn2.github.io/emmaus-site/.

## How it is wired

Squarespace → Code Injection → **Header** holds one snippet (`SNIPPET.html`). It is pasted once and never changes:

```html
<link rel="stylesheet" href="https://debdn2.github.io/emmaus-site/live/site.css">
<script src="https://debdn2.github.io/emmaus-site/loader.js" defer></script>
```

| File | Who gets it |
|------|-------------|
| `live/site.css`, `live/site.js` | every visitor |
| `preview/site.css`, `preview/site.js` | only a browser with preview turned on |
| `loader.js` | every visitor; it picks live or preview (no preview of the loader itself, so change it rarely) |

## Working on it

1. Edit `preview/site.css` / `preview/site.js`, commit, push.
2. Open https://www.emmausconnectionco.com/?preview. A **PREVIEW** badge shows; preview stays on as you click around.
   Preview always fetches the newest push. Check desktop and phone.
3. When it's right: `scripts/promote.sh "what changed"` copies preview → live, commits and pushes.
   Visitors see it within about 10 minutes (GitHub Pages caches for 10 minutes).
4. Turn preview off with `?live` or by tapping the badge.

Never edit `live/` by hand.

## Rules

- Whatever is in `live/` runs on her live site. Keep two-factor authentication on this GitHub account.
- Prefer our own Code Blocks (with our own class names) over restyling Squarespace's internal classes,
  which Squarespace can rename in an update.
- Layout HTML for a custom section is pasted into a Squarespace Code Block once; its look and behaviour live here.
- `archive/` (gitignored) is a local copy of the Squarespace site taken 2026-12-01: pages, product data, extracted text.

## Undo

Remove the snippet from Code Injection and the site returns to plain Squarespace.
