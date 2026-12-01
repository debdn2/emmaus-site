#!/bin/sh
# Publish the tested preview code to every visitor.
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

cp preview/site.css live/site.css
cp preview/site.js live/site.js

if git diff --quiet -- live/; then
  echo "live/ already matches preview/; nothing to promote."
  exit 0
fi

git add live/
git commit -m "promote: $msg"
git push
