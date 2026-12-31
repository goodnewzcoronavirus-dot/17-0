#!/bin/bash
cd /home/claude/hand; cp hands_l.js /home/claude/hg/src3d/hands.js; cp ball_l.js /home/claude/hg/src3d/ball.js; rm -f /home/claude/hg/hd/*; cp lite/* /home/claude/hg/hd/
python3 - <<'P'
p='/home/claude/hg/src3d/main.js';s=open(p).read()
if 'BLL' not in s:s="import * as BLL from './ball.js';window.BLL=BLL;\n"+s;open(p,'w').write(s)
P
cd /home/claude/hg/src3d && node_modules/.bin/esbuild main.js --bundle --minify --format=iife --target=safari16 --outfile=../engine.js --log-level=warning
