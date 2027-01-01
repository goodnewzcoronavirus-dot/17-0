# sh src3d/build.sh main.js engine.js   (run npm ci in the repository root first)
cd "$(dirname "$0")" && ../node_modules/.bin/esbuild ${1:-main.js} --bundle --minify --format=iife --target=safari16 --outfile=../${2:-engine.js} --log-level=warning
