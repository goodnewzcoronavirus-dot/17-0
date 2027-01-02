// writes flat.html, the juke test, out of the game's own page. Called by page.sh with the version stamp. The menu button for it is at the end of ui.js
import fs from 'node:fs';
const V=process.argv[2];let s=fs.readFileSync('src3d/page.html','utf8').replace(/__[VB]__/g,V);
const cut=(a,b,to='')=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error('page.html changed: '+a);s=s.slice(0,i)+to+s.slice(j+b.length)};
cut('<script>\nconst BUILD','</script>');
cut('<script>try{if(parent!==window','</script>',`<i id="edge"></i><div id="start"><button class="btn" id="back">Back</button><button id="go" aria-label="Play"><svg viewBox="0 0 24 24" width="40" height="40" fill="currentColor"><path d="M7 4.5v15l12.5-7.5z"/></svg></button></div><div id="tally" aria-live="polite"></div>`);
cut('<link rel="manifest"','>\n');
cut('</head>','</head>',`<style>#title,#bug,#callbar,#hint,#keys,#vBtn,#toast,#tmini,#gain{display:none!important}html.up,html.up body{overflow:hidden}html.up body{position:fixed!important;inset:auto!important;left:0!important;top:0!important;transform-origin:0 0}
#edge{position:fixed;visibility:hidden;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px)}#start{position:absolute;inset:0;z-index:60;display:grid;place-items:center;background:#0b0d10}#go{width:96px;height:96px;border-radius:50%;border:0;background:#e9e7e1;color:#0b0d10;display:grid;place-items:center;padding:0 0 0 6px;cursor:pointer}#go:focus-visible{outline:3px solid #69be28;outline-offset:4px}#back{position:absolute;left:calc(16px + var(--sl,0px));top:calc(12px + var(--st,0px))}
#tally{position:absolute;z-index:12;right:calc(16px + var(--sr,0px));top:calc(12px + var(--st,0px));font:700 18px/1 "Saira Condensed","Arial Narrow",sans-serif;color:#e9e7e1;opacity:.72;pointer-events:none;text-shadow:0 1px 3px #000;white-space:pre}</style>
</head>`);
cut('</body>','</body>',`<script src="flat.js?v=${V}"></script>\n</body>`);
fs.writeFileSync('flat.html',s);
