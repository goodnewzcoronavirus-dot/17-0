// Uniforms. Every team is a set of looks: plain colors plus small painters for the shoulders, pants, helmet, collar, hem, socks and crown.
// Team colors and number styles only. All marks, patterns and numerals here are our own drawings.
export const TW_=2048,TH_=512;
const rad=a=>a*Math.PI/180;
// one tile per team: four 512 squares side by side: shoulder, pants side, helmet side, small strips
const HR=(a,e)=>{const x=Math.sin(a)*Math.cos(e),z=Math.cos(a)*Math.cos(e),y=Math.sin(e),k=2.22;return Math.pow(Math.pow(Math.abs(x/1.215),k)+Math.pow(Math.abs(y/(y>0?1.42:1.36)),k)+Math.pow(Math.abs(z/(z>0?1.47:1.5)),k),-1/k)};
/** a spot on the side of the helmet, centimetres forward and up from the middle of the shell, to its place on the tile */
export function hp(zc,yc){const z=zc/10,y=yc/10;let lo=0,hi=1.7,a=0,e=0;for(let i=0;i<30;i++){const x=(lo+hi)/2,d=Math.hypot(x,y,z);a=Math.atan2(x,z);e=Math.asin(y/d);if(d<HR(a,e))lo=x;else hi=x}return[a/Math.PI*512,(1-(e+.75)/(Math.PI/2+.75))*512]}
const S={x:v=>(v-.05)/.30*512,y:d=>(.5-rad(d)/3.8)*512}; // shoulder tile: metres out from the middle, degrees forward of the top of the shoulder
const poly=(g,c,P)=>{g.fillStyle=c;g.beginPath();P.forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fill()};
const sh=(g,c,P)=>poly(g,c,P.map(([x,d])=>[S.x(x),S.y(d)]));
const hel=(g,c,P)=>{const Q=[];P.forEach((p,i)=>{const n=P[(i+1)%P.length];for(let k=0;k<8;k++)Q.push(hp(p[0]+(n[0]-p[0])*k/8,p[1]+(n[1]-p[1])*k/8))});poly(g,c,Q)};
const curve=(P,n=10)=>{const o=[];for(let i=0;i<P.length-1;i++){const a=P[i-1]||P[i],b=P[i],c=P[i+1],d=P[i+2]||c;for(let k=0;k<n;k++){const t=k/n;o.push([0,1].map(j=>.5*(2*b[j]+(c[j]-a[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t*t+(3*b[j]-a[j]-3*c[j]+d[j])*t*t*t)))}}o.push(P[P.length-1]);return o};
const bars=(g,W,H,rows)=>{for(const[c,a,b]of rows){g.fillStyle=c;g.fillRect(0,(1-b)*H,W,(b-a)*H)}};
// ---- Seattle: a mountain ridge, evergreens and the Sound
const N='#0b2850',G='#69be28',W='#a3abb0',WH='#eceae5',DK='#04101f',ST='#2f5680';
// a jagged ridge line between two points on the shoulder
const RIDGE=[[0,0],[.07,.55],[.12,.25],[.20,1],[.27,.42],[.33,.66],[.41,.12],[.49,.60],[.55,.34],[.63,.88],[.71,.22],[.78,.52],[.85,.18],[.93,.44],[1,0]];
const seaShoulder=(p)=>(g)=>{ // slab over the front of the shoulder, its lower edge cut like a ridge line, a bright line behind it
  sh(g,p.back,[[.17,-6],[.37,-16],[.37,-62],[.25,-54],[.19,-34]]);sh(g,p.line,[[.10,22],[.37,8],[.37,13],[.095,28]]);
  const top=[[.095,31],[.37,17]],lo=RIDGE.map(([t,h])=>[.105+t*.265,58-t*8-h*9]).reverse();sh(g,p.slab,[...top,...lo]);
  if(p.shade)sh(g,p.shade,[...RIDGE.map(([t,h])=>[.105+t*.265,58-t*8-h*9]),...RIDGE.map(([t,h])=>[.105+t*.265,58-t*8-h*9-3.2]).reverse()])};
const tree=(g,c,x,y,w,h)=>{poly(g,c,[[x,y-h],[x+w*.30,y-h*.66],[x+w*.17,y-h*.66],[x+w*.42,y-h*.33],[x+w*.24,y-h*.33],[x+w*.5,y],[x-w*.5,y],[x-w*.24,y-h*.33],[x-w*.42,y-h*.33],[x-w*.17,y-h*.66],[x-w*.30,y-h*.66]])};
const seaSide=p=>g=>{ // a stand of evergreens climbing the outside of the leg, getting smaller toward the knee
  let y=78;for(let i=0;i<8;i++){const s=1-i*.082,h=62*s;tree(g,p.edge,256,y+h+3,132*s+18,h+10);tree(g,p.tree,256,y+h,132*s,h);y+=h*.84}};
const seaMark=p=>g=>{ // snow-capped peak with two ridges falling away behind it, water below
  const pk=[[1.6,1.6],[3.0,3.3],[3.7,3.0],[5.6,6.4],[6.6,5.6],[7.4,6.1],[8.3,4.2]];
  const under=curve([[9.0,2.3],[4.5,1.5],[0,1.9],[-5,1.1],[-9.5,.5],[-13.2,1.6]]);
  const ridge=[[-13.2,1.9],[-11.2,4.2],[-10.1,3.4],[-7.6,6.2],[-6.4,4.9],[-4.9,6.5],[-3.4,4.7],[-1.6,7.4],[-.6,6.5],[2.6,10.3],[3.7,9.5],[4.5,9.9],[7.0,5.6],[7.7,5.9],[9.0,2.3]];
  hel(g,p.rim,[...ridge.map(([x,y])=>[x*1.02,y+.45]),...under.map(([x,y])=>[x*1.02,y-.45])]);hel(g,p.rock,[...ridge,...under]);
  hel(g,p.snow,[[2.6,10.3],[3.7,9.5],[4.5,9.9],[5.9,7.5],[4.9,7.9],[4.3,6.6],[3.4,7.7],[2.5,6.3],[1.9,7.6],[.4,7.65]]);hel(g,p.snow,[[-1.6,7.4],[-.75,6.6],[-1.3,5.6],[-1.9,6.2],[-2.7,5.8]]);hel(g,p.snow,[[-7.6,6.2],[-6.6,5.1],[-7.3,4.6],[-7.9,5.0],[-8.8,4.8]]);
  for(const[d,w]of[[1.15,.62],[2.35,.42]]){const l=under.map(([x,y],i)=>[x*(1-d*.03),y-d+Math.sin(i*.42)*.28]);hel(g,p.water,[...l.map(([x,y],i)=>[x,y+w*Math.sin(Math.PI*i/(l.length-1))]),...l.map(([x,y],i)=>[x,y-w*Math.sin(Math.PI*i/(l.length-1))]).reverse()])}};
const seaCollar=p=>(g,w,h)=>{g.fillStyle=p.base;g.fillRect(0,0,w,h);g.fillStyle=p.pip;for(let i=0;i<13;i++){const x=16+i*24;g.beginPath();g.moveTo(x,h*.80);g.lineTo(x+17,h*.80);g.lineTo(x+21,h*.24);g.lineTo(x+7,h*.24);g.closePath();g.fill()}};
const seaCrown=c=>(g,w,h)=>{g.fillStyle=c;g.beginPath();g.moveTo(0,h*.16);g.lineTo(w*.18,h*.20);g.lineTo(w*.52,h*.95);g.lineTo(0,h*.95);g.closePath();g.fill()};
export const TEAMS={SEA:{city:'Seattle',looks:{
  home:{n:'Home',jersey:N,trim:G,num:W,out:G,out2:N,pants:N,helmet:N,fin:2,mask:'#0b1830',bump:'#0c1a33',sock:N,sleeve:N,glove:G,font:1,
    shoulder:seaShoulder({slab:W,shade:'#7d868d',line:G,back:ST}),side:seaSide({tree:G,edge:ST}),mark:seaMark({rim:DK,rock:'#8b969d',snow:'#f4f3ef',water:G}),collar:seaCollar({base:N,pip:G}),crown:seaCrown('#173a6b'),socks:[[G,.03,.075]]},
  grey:{n:'Home, grey pants',from:'home',pants:'#8f989e',side:seaSide({tree:N,edge:G})},
  road:{n:'Road',from:'home',jersey:WH,trim:N,num:N,out:G,out2:WH,sleeve:WH,shoulder:seaShoulder({slab:N,shade:'#24466b',line:G,back:W}),collar:seaCollar({base:N,pip:G})},
  green:{n:'Bright green',from:'home',jersey:G,trim:N,num:N,out:WH,out2:G,pants:G,sock:G,sleeve:G,glove:N,shoulder:seaShoulder({slab:N,shade:'#24466b',line:WH,back:'#4f9a19'}),side:seaSide({tree:N,edge:'#4f9a19'}),collar:seaCollar({base:N,pip:G}),socks:[[N,.03,.075]]},
  storm:{n:'Storm grey',from:'home',jersey:'#9aa3a8',trim:N,num:'#1d7a45',out:N,out2:'#9aa3a8',pants:'#9aa3a8',helmet:'#17653a',fin:3,irid:1,mask:'#0b1830',sock:N,sleeve:N,shoulder:seaShoulder({slab:N,shade:'#38556f',line:'#2f9a5a',back:'#7b858b'}),side:seaSide({tree:N,edge:'#7b858b'}),mark:seaMark({rim:DK,rock:'#8b969d',snow:'#f4f3ef',water:N}),crown:null},
  retro:{n:'Throwback',jersey:'#0a4f9c',trim:'#00864a',num:WH,out:WH,out2:'#0a4f9c',pants:'#a9aeb1',helmet:'#b4b9bc',fin:1,mask:'#0a4f9c',bump:'#0a4f9c',sock:'#0a4f9c',sleeve:'#0a4f9c',glove:WH,font:0,big:1,
    hem:[[WH,.18,.30],['#00864a',.30,.62],[WH,.62,.72]],side:g=>{for(const[c,x,w]of[['#00864a',256,150],['#a9aeb1',256,96],['#0a4f9c',256,78]]){g.fillStyle=c;g.fillRect(x-w/2,0,w,512)}},
    mark:g=>{const b=(c,o,w)=>{const l=curve([[9.4,4.6+o],[5,3.2+o],[0,3.6+o],[-6,2.8+o],[-12,3.4+o],[-14.4,3.6+o]]);hel(g,c,[...l.map(([x,y])=>[x,y+w]),...l.map(([x,y])=>[x,y-w]).reverse()])};b('#0a4f9c',2.35,1.25);b('#00864a',-.75,1.25)},
    collar:(g,w,h)=>{g.fillStyle=WH;g.fillRect(0,0,w,h);g.fillStyle='#00864a';g.fillRect(0,h*.30,w,h*.36)}}
}}};
/** a look with everything it inherits */
export function look(team,id){const L=TEAMS[team].looks,q=L[id]||L.home;return q.from?{...look(team,q.from),...q}:{...q}}
/** the plain look built from eight colors, used by any team without its own designs */
export function plain(c,mask){const[j,t,n,o,p,h,s,sl]=c;return{n:'Plain',jersey:j,trim:t,num:n,out:o,out2:j,pants:p,helmet:h,fin:1,mask:mask||t,bump:'#cfd2d4',sock:s,sleeve:sl,glove:j,font:0,hem:[[t,.60,.93],[j,.72,.81]],
  side:g=>{for(const[q,w]of[[j,96],[t,50]]){g.fillStyle=q;g.fillRect(256-w/2,0,w,512)}},collar:(g,w,h2)=>{g.fillStyle=t;g.fillRect(0,0,w,h2)},crown:(g,w,h2)=>{g.fillStyle=t;g.fillRect(0,0,w*.375,h2);g.fillStyle=j;g.fillRect(0,0,w*.21,h2)},socks:[[t,0,.055]]}}
export const slots=k=>[k.jersey,k.trim,k.num,k.out,k.pants,k.helmet,k.sock,k.sleeve,k.mask||k.trim,k.glove||k.jersey,k.out2||k.jersey,k.bump||'#cfd2d4'];
/** paint one team's tile. y0 is its top edge on the canvas */
export function paint(g,y0,k){const box=(x,y,w,h,base,fn)=>{g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.translate(x,y);g.fillStyle=base;g.fillRect(0,0,w,h);if(fn)fn(g,w,h);g.restore()};
  box(0,y0,512,512,k.jersey,k.shoulder);box(512,y0,512,512,k.pants,k.side);box(1024,y0,512,512,k.helmet,k.mark);
  box(1536,y0,512,128,k.trim,k.collar);box(1536,y0+128,512,128,k.jersey,k.hem&&((q,w,h)=>bars(q,w,h,k.hem)));box(1536,y0+256,512,128,k.sock,k.socks&&((q,w,h)=>{for(const[c,a,b]of k.socks){q.fillStyle=c;q.fillRect(0,a*h,w,(b-a)*h)}}));box(1536,y0+384,512,128,k.helmet,k.crown)}
// ---- numerals: ten cells across, one row per style. red is the fill, green adds the outline, blue adds a second outline
const L=18,Rr=110,Tt=20,Bb=172,M=96,c=20;
const FONT=[ // 0 block
 {w:30,P:[[[L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Tt]],[[44,Tt+4,68,Tt,68,Bb],[40,Bb,96,Bb]],[[L,Tt+30,L,Tt,Rr,Tt,Rr,M-4,L,Bb-26,L,Bb,Rr+2,Bb]],[[L,Tt+26,L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Bb-26],[40,M,Rr,M]],[[84,Bb,84,Tt,L,M+30,Rr+8,M+30]],[[Rr,Tt,L,Tt,L,M-6,Rr,M-6,Rr,Bb,L,Bb,L,Bb-26]],[[Rr,Tt+26,Rr,Tt,L,Tt,L,Bb,Rr,Bb,Rr,M,L,M]],[[L,Tt+24,L,Tt,Rr,Tt,Rr,Tt+30,58,Bb]],[[L,Tt,Rr,Tt,Rr,Bb,L,Bb,L,Tt],[L,M,Rr,M]],[[L,Bb-26,L,Bb,Rr,Bb,Rr,Tt,L,Tt,L,M,Rr,M]]]},
 // 1 cut corners: heavy uprights, two opposite corners sliced off, angled ends
 {w:35,skew:-.045,P:[[[L+c,Tt,Rr,Tt,Rr,Bb-c,Rr-c,Bb,L,Bb,L,Tt+c,L+c,Tt,L+c+1,Tt]],[[36,Tt+20,64,Tt+2,68,Tt+2,68,Bb+17]],[[L-14,Tt,Rr-c,Tt,Rr,Tt+c,Rr,M-14,L,Bb-44,L,Bb,Rr+15,Bb]],[[L-14,Tt,Rr-c,Tt,Rr,Tt+c,Rr,M-10,Rr-10,M,Rr,M+10,Rr,Bb-c,Rr-c,Bb,L-14,Bb],[44,M,Rr-10,M]],[[92,Bb+17,92,Tt-17],[34,Tt-17,L-1,M+28,Rr+20,M+28]],[[Rr+12,Tt,L,Tt,L,M-12,Rr-c,M-12,Rr,M+8,Rr,Bb-c,Rr-c,Bb,L-14,Bb]],[[Rr+10,Tt,L+c,Tt,L,Tt+c,L,Bb,Rr-c,Bb,Rr,Bb-c,Rr,M-4,L,M-4]],[[L-14,Tt,Rr+4,Tt,Rr+4,Tt+26,56,Bb+17]],[[L+c,Tt,Rr,Tt,Rr,Bb-c,Rr-c,Bb,L,Bb,L,Tt+c,L+c,Tt,L+c+1,Tt],[L,M,Rr,M]],[[L-10,Bb,Rr-c,Bb,Rr,Bb-c,Rr,Tt,L+c,Tt,L,Tt+c,L,M+4,Rr,M+4]]]}];
export const FONTS=FONT.length;
export function numerals(T){const cv=document.createElement('canvas');cv.width=1280;cv.height=192*FONTS;const g=cv.getContext('2d');g.fillStyle='#000';g.fillRect(0,0,cv.width,cv.height);g.globalCompositeOperation='lighter';g.lineJoin='miter';g.miterLimit=2.6;
  FONT.forEach((f,r)=>f.P.forEach((D,i)=>{g.save();g.beginPath();g.rect(i*128,r*192,128,192);g.clip();g.translate(i*128+64,r*192+96);g.transform(1,0,f.skew||0,1,0,0);g.scale(.76,.81);g.translate(-64,-96);
    for(const[lw,cs]of[[f.w+27,'#00f'],[f.w+14,'#0f0'],[f.w,'#f00']]){ // draw each layer once so crossings do not double up
      g.strokeStyle=cs;g.lineWidth=lw;g.beginPath();for(const p of D)for(let k=0;k<p.length;k+=2)k?g.lineTo(p[k],p[k+1]):g.moveTo(p[k],p[k+1]);g.stroke()}g.restore()}));
  const t=new T.CanvasTexture(cv);t.anisotropy=8;t.generateMipmaps=true;return t}
