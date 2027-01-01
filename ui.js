// Menus and settings around the franchise game. game.js holds the rules, engine.js draws the stadium.
{const S=(k,d='')=>{try{return localStorage.getItem(k)??d}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const q=$('#sQ'),t=$('#sTod'),l=$('#sLg');
// view controls: the same two sliders live in Settings and behind the View button on the field
const VW={fov:{k:'gridiron_fov',d:58,f:'fov',t:v=>v+'\u00b0'},cam:{k:'gridiron_qbcam',d:22,f:'qbCam',t:v=>+v?'+'+v+' in':'Eyes'}},all=s=>[...document.querySelectorAll(s)];
const setV=(n,v,save=1)=>{const o=VW[n];if(save){W(o.k,v);if(window.M3D&&M3D[o.f])M3D[o.f](v)}all(`[data-v="${n}"]`).forEach(e=>{if(e.value!==String(v))e.value=v});all(`[data-o="${n}"]`).forEach(e=>e.textContent=o.t(v))};
for(const n in VW){setV(n,S(VW[n].k,String(VW[n].d))||VW[n].d,0);all(`[data-v="${n}"]`).forEach(e=>e.oninput=()=>setV(n,e.value))}
{const b=$('#vBtn'),p=$('#vPan'),stop=e=>e.stopPropagation(),open=on=>{p.classList.toggle('hidden',!on);b.setAttribute('aria-expanded',on);VIEWP=on;document.body.classList.toggle('viewing',on);if(!on&&document.activeElement&&p.contains(document.activeElement))document.activeElement.blur()};
for(const e of['pointerdown','touchstart','touchmove','touchend','mousedown','click','keydown'])for(const x of[b,p])x.addEventListener(e,stop);
b.onclick=()=>open(p.classList.contains('hidden'));$('#vOk').onclick=()=>open(false);$('#vRst').onclick=()=>{for(const n in VW)setV(n,VW[n].d)};document.addEventListener('keydown',e=>{if(e.key==='Escape'&&VIEWP){e.stopImmediatePropagation();open(false)}},true)}
q.value=S('gridiron_3dq','1')||'1';q.onchange=()=>{W('gridiron_3dq',q.value);if(M3D.quality)M3D.quality(+q.value)};
t.value=S('gridiron_tod');const tod=()=>{M3D.tod=t.value||undefined};tod();t.onchange=()=>{W('gridiron_tod',t.value);tod()};
l.value=S('gridiron_league','current');l.onchange=()=>W('gridiron_league',l.value);
for(const e of['pointerdown','touchstart','touchend','click'])$('#pracBar').addEventListener(e,x=>x.stopPropagation());$('#bPrac').onclick=practice;$('#pracX').onclick=pracEnd;
{const r=$('#sRp');if(r){r.value=S('gridiron_replay','1');r.onchange=()=>{W('gridiron_replay',r.value);if(M3D.replays)M3D.replays(r.value==='1')}}}
let from='title';$('#bSet').onclick=()=>show('settings');$('#setBack').onclick=renderTitle;$('#selBack').onclick=renderTitle;
// seven taps on the word Settings switch the developer studio on or off
{let n=0,t=0;const h=document.querySelector('#settings h1');if(h)h.addEventListener('click',()=>{const w=Date.now();n=w-t<700?n+1:1;t=w;if(n===7){n=0;const on=S('gridiron_studio')!=='1';W('gridiron_studio',on?'1':'0');h.textContent=on?'Studio on, reopen the game':'Studio off';setTimeout(()=>h.textContent='Settings',2200)}})}
$('#bCred').onclick=()=>utModal(`<h2>Credits</h2><p>Hands: based on "Hand" by kevinruiz on Sketchfab (sketchfab.com/3d-models/hand-a43c9c9059b24e2aa4af08d1a76f0916), CC BY 4.0, changed for this game. Bodies and skin: MakeHuman community (CC0). Recorded motion: mocap.cs.cmu.edu, created with funding from NSF EIA-0196217; BVH conversion by Bruce Hahne. Skies: Poly Haven (CC0). Grass, fabric and leather surfaces: ambientCG (CC0). Lettering: Saira by Omnibus-Type, League Gothic, Zilla Slab, UnifrakturCook (OFL). Menu icons: game-icons.net by Lorc, Delapouite, Skoll and contributors, CC BY 3.0, recolored.</p><p>Sound recordings are credited in <a href="vo/CREDITS.txt" target="_blank" rel="noopener">the sound credits</a>.</p>`,[['Close',closeModal,'alt']]);
const title0=renderTitle;window.titleInfo=()=>{let s=null;try{s=load()}catch(e){}const el=$('#tstat');if(!s||!s.teams){el.innerHTML='';return}const u=s.user,tm=s.teams[u],r=s.rec[u];el.innerHTML=`<i style="background:${tm.c1}"></i><span><b>${esc(tm.city)} ${esc(tm.name)}</b>${r.w}-${r.l}${r.t?'-'+r.t:''}, ${s.phase==='regular'?'week '+(s.week+1):s.phase==='playoffs'?'playoffs':'season over'}</span>`};
new MutationObserver(()=>{if(!$('#title').classList.contains('hidden'))titleInfo()}).observe($('#title'),{attributes:true,attributeFilter:['class']});titleInfo()}
// fetch the stadium while the player is still in the menus
for(const id of['#select','#hub'])new MutationObserver(()=>{if(!$(id).classList.contains('hidden'))m3Load().catch(()=>{})}).observe($(id),{attributes:true,attributeFilter:['class']});
let loadT=0;
function loadShow(on){const el=$('#load');clearInterval(loadT);el.classList.toggle('hidden',!on);if(!on)return;const f=()=>{const p=M3D.progress||0;$('#lbi').style.transform=`scaleX(${Math.max(.03,Math.min(1,p))})`;$('#ltx').textContent=p<.35?'Opening the stadium':p<.8?'Players taking the field':'Almost ready'};f();loadT=setInterval(f,120)}
M3D.fail=msg=>{loadShow(false);utModal(`<h2>The game could not start</h2><p>${esc(msg)}</p>`,[['Back to season',()=>{closeModal();G=null;hideOv();if(season){renderHub();show('hub')}else renderTitle()}]])};
