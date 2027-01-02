#!/bin/sh
# rebuilds the juke test: its own copy of the engine, then the pages and the version stamp. engine.js is not touched
cd "$(dirname "$0")" && sh build.sh main.js flat-engine.js && sh page.sh
