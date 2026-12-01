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

Every change is a **feature**: `features/<name>.css` and/or `features/<name>.js`, one line in `features.txt`,
and one plain-words line in `CHANGES.md` (the text sent to the site owner).

1. Edit or add a feature, then `scripts/publish-preview.sh "what changed"`.
   It builds `preview/` from `features.txt`, commits, pushes, and waits until GitHub Pages serves it.
2. Open https://www.emmausconnectionco.com/?preview. A **PREVIEW** badge shows; preview stays on as you click around.
   Check computer and phone.
3. When it's right: `scripts/promote.sh "what changed"` copies preview → live, commits and pushes.
   Visitors see it within about 10 minutes (GitHub Pages caches for 10 minutes).
4. `?live` (or tapping the badge) goes back to what everyone sees.

Never edit `live/` or `preview/` by hand; they are built.

Features that rebuild a section (home-paths, shop-cards, services, faq, footer) read her text from the page, so
her wording edits in Squarespace still show. If she deletes or replaces one of those blocks, that feature
quietly leaves the original layout in place (see the console for `[emmaus]` warnings).

## Rules

- Whatever is in `live/` runs on her live site. Keep two-factor authentication on this GitHub account.
- Prefer our own Code Blocks (with our own class names) over restyling Squarespace's internal classes,
  which Squarespace can rename in an update.
- Layout HTML for a custom section is pasted into a Squarespace Code Block once; its look and behaviour live here.
- `archive/` (gitignored) is a local copy of the Squarespace site taken 2026-12-01: pages, product data, extracted text.

## Undo

- **One change:** put `# ` in front of its line in `features.txt`, `scripts/publish-preview.sh "..."`, then `scripts/promote.sh "..."`.
- **Everything, for visitors:** `scripts/revert-all.sh` (live goes back to empty; `scripts/promote.sh` brings it all back).
- **Everything, instantly, without this repo:** delete the snippet from Squarespace Code Injection.
- **Compare:** `?original` shows the site with none of the changes (badge: ORIGINAL SITE), in that browser only.
