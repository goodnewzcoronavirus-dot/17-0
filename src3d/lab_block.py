#!/usr/bin/env python3
# writes block.html (the blocking lab) from the game's own page
import re,os,sys
d=os.path.dirname(os.path.abspath(__file__));s=open(d+'/page.html').read();v=re.search(r"const M3V='(\d+)'",open(d+'/../game.js').read()).group(1)
s=s.replace('__V__',v).replace('__B__',v)
s=re.sub(r"<script>\nconst BUILD.*?</script>\n","",s,flags=re.S)
s=re.sub(r'<link rel="(manifest|apple-touch-icon|icon)[^>]*>\n','',s);s=re.sub(r'<meta name="(apple|mobile)[^>]*>\n?','',s)
s=s.replace('<title>17&amp;0</title>','<title>Blocking Lab</title>').replace('<body>','<body class="lab">').replace('<section id="title" class="screen">','<section id="title" class="screen hidden">').replace('<section id="game" class="screen hidden">','<section id="game" class="screen">')
css=open(d+'/lab_block.css').read();s=s.replace('</head>','<style>\n'+css+'</style>\n</head>')
s=s.replace('<script src="trench.js','<aside id="pane" aria-label="Lab controls"></aside>\n<div id="lbusy">Building the players</div>\n<script src="trench.js',1).replace('<script src="ui.js?v='+v+'"></script>','<script src="ui.js?v='+v+'"></script>\n<script src="lab_block.js?v='+v+'"></script>')
open(d+'/../block.html','w').write(s)
