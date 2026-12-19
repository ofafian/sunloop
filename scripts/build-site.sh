#!/usr/bin/env bash
# Builds the sales-site zip for Netlify: site/ + the web app at /app/, with the release version in the download links.
# Usage: [KEEP_DIR=1] scripts/build-site.sh [version]   (defaults to package.json's version; KEEP_DIR keeps dist-site/ for upload-artifact)
set -euo pipefail
cd "$(dirname "$0")/.."
V="${1:-$(node -p "require('./package.json').version")}"
OUT="sunloop-site-$V.zip"
rm -rf dist-site "$OUT"
mkdir -p dist-site/app
cp -r site/. dist-site/
cp index.html dist-site/app/index.html
sed -i "s/__VERSION__/$V/g" dist-site/index.html
grep -q "__VERSION__" dist-site/index.html && { echo "unreplaced version token" >&2; exit 1; }
(cd dist-site && zip -qr "../$OUT" .)
[ -n "${KEEP_DIR:-}" ] || rm -rf dist-site
echo "$OUT"
