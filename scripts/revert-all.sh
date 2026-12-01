#!/bin/sh
# Switch every change off for visitors at once: live/ goes back to empty files, so the site looks
# exactly as it did before this repo. preview/ and features/ are untouched, so nothing is lost and
# scripts/promote.sh brings it all back.
#   scripts/revert-all.sh
# (The other way to switch everything off: delete the snippet from Squarespace Code Injection.)
set -eu
cd "$(dirname "$0")/.."

printf '/* Emmaus Connection Co: all changes switched off (scripts/revert-all.sh). */\n' > live/site.css
printf '/* Emmaus Connection Co: all changes switched off (scripts/revert-all.sh). */\n' > live/site.js

if git diff --quiet -- live/; then
  echo "live/ is already empty."
  exit 0
fi

git add live/
git commit -q -m "Live: switch all changes off" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q
echo "all changes switched off for visitors: $(git rev-parse --short HEAD) (takes effect within ~10 minutes)"
