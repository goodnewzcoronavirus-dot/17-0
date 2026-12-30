#!/bin/sh
# writes index.html from page.html with one version stamp for every file
V=$(date -u +%Y%m%d%H%M%S)
cd "$(dirname "$0")/.."
sed "s/__V__/$V/g;s/__B__/$V/g" src3d/page.html > index.html
sed -i "s/^const M3V='[^']*'/const M3V='$V'/" game.js
[ -f sw.js ] && sed -i "s/^const C='[^']*'/const C='seventeen-$V'/" sw.js
echo "$V"
