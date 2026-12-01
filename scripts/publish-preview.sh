#!/bin/sh
# Build preview/ from features.txt, commit, push, and wait until GitHub Pages serves it.
#   scripts/publish-preview.sh "what changed"
set -eu
cd "$(dirname "$0")/.."
msg="${1:?usage: scripts/publish-preview.sh \"what changed\"}"
python3 scripts/build.py
node --check preview/site.js
git add -A
git commit -q -m "Preview: $msg" -m "Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
git push -q
sha=$(git rev-parse HEAD)
until gh run list --limit 1 --json headSha --jq '.[0].headSha' | grep -q "$sha"; do :; done
gh run watch "$(gh run list --limit 1 --json databaseId --jq '.[0].databaseId')" --exit-status >/dev/null
echo "preview published: $(git rev-parse --short HEAD)"
