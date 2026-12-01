#!/bin/sh
# Publish the tested preview to every visitor.
#   scripts/promote.sh "what changed"
# Copies preview/ over live/, commits, and pushes. Visitors see it within about 10 minutes
# (GitHub Pages caches files for 10 minutes).
set -eu
cd "$(dirname "$0")/.."

msg="${1:-}"
if [ -z "$msg" ]; then
  echo 'usage: scripts/promote.sh "what changed"' >&2
  exit 1
fi

# preview/ must already be built from features.txt and published (so it was checked with ?preview).
python3 scripts/build.py >/dev/null
if ! git diff --quiet -- preview/ features/ features.txt; then
  echo "preview/ or features/ has changes that were not published to preview yet." >&2
  echo "Run scripts/publish-preview.sh, check with ?preview, then promote." >&2
  exit 1
fi

cp preview/site.css live/site.css
cp preview/site.js live/site.js

if git diff --quiet -- live/; then
  echo "live/ already matches preview/; nothing to promote."
  exit 0
fi

git add live/
git commit -q -m "Live: $msg" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q
echo "promoted to live: $(git rev-parse --short HEAD) (visitors see it within ~10 minutes)"
