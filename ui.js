// Menus and settings around the franchise game. game.js holds the rules, engine.js draws the stadium.
{const S=(k,d='')=>{try{return localStorage.getItem(k)??d}catch(e){return d}},W=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const q=$('#sQ'),t=$('#sTod'),l=$('#sLg');
const cm=$('#sCam'),co=$('#sCamO'),csh=()=>co.textContent=+cm.value?'+'+cm.value+' in':'Eyes';cm.value=S('gridiron_qbcam','22');csh();cm.oninput=()=>{W('gridiron_qbcam',cm.value);if(window.M3D&&M3D.qbCam)M3D.qbCam(cm.value);csh()};
q.value=S('gridiron_3dq','1')||'1';q.onchange=()=>{W('gridiron_3dq',q.value);if(M3D.quality)M3D.quality(+q.value)};
t.value=S('gridiron_tod');const tod=()=>{M3D.tod=t.value||undefined};tod();t.onchange=()=>{W('gridiron_tod',t.value);tod()};
l.value=S('gridiron_league','current');l.onchange=()=>W('gridiron_league',l.value);
let from='title';$('#bSet').onclick=()=>show('settings');$('#setBack').onclick=renderTitle;$('#selBack').onclick=renderTitle;
$('#bCred').onclick=()=>utModal(`<h2>Credits</h2><p>Bodies and skin: MakeHuman community (CC0). Recorded motion: mocap.cs.cmu.edu, created with funding from NSF EIA-0196217; BVH conversion by Bruce Hahne. Skies: Poly Haven (CC0). Grass, fabric and leather surfaces: ambientCG (CC0). Lettering: Saira by Omnibus-Type (OFL).</p><p>Sound recordings are credited in <a href="vo/CREDITS.txt" target="_blank" rel="noopener">the sound credits</a>.</p>`,[['Close',closeModal,'alt']]);
const title0=renderTitle;window.titleInfo=()=>{let s=null;try{s=load()}catch(e){}const el=$('#tstat');if(!s||!s.teams){el.innerHTML='';return}const u=s.user,tm=s.teams[u],r=s.rec[u];el.innerHTML=`<i style="background:${tm.c1}"></i><span><b>${esc(tm.city)} ${esc(tm.name)}</b>${r.w}-${r.l}${r.t?'-'+r.t:''}, ${s.phase==='regular'?'week '+(s.week+1)+' of 17':s.phase==='playoffs'?'playoffs':'season over'}</span>`};
new MutationObserver(()=>{if(!$('#title').classList.contains('hidden'))titleInfo()}).observe($('#title'),{attributes:true,attributeFilter:['class']});titleInfo()}
// fetch the stadium while the player is still in the menus
for(const id of['#select','#hub'])new MutationObserver(()=>{if(!$(id).classList.contains('hidden'))m3Load().catch(()=>{})}).observe($(id),{attributes:true,attributeFilter:['class']});
let loadT=0;
function loadShow(on){const el=$('#load');clearInterval(loadT);el.classList.toggle('hidden',!on);if(!on)return;const f=()=>{const p=M3D.progress||0;$('#lbi').style.transform=`scaleX(${Math.max(.03,Math.min(1,p))})`;$('#ltx').textContent=p<.35?'Opening the stadium':p<.8?'Players taking the field':'Almost ready'};f();loadT=setInterval(f,120)}
M3D.fail=msg=>{loadShow(false);utModal(`<h2>The game could not start</h2><p>${esc(msg)}</p>`,[['Back to season',()=>{closeModal();G=null;hideOv();if(season){renderHub();show('hub')}else renderTitle()}]])};
