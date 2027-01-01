// What each kickoff condition looks like. The numbers live in looks.json; this file reads them and lets the developer studio change them live.
import * as T from 'three';
import FILE from './looks.json' with {type:'json'};
const KEY='gridiron_looks_dev',copy=o=>JSON.parse(JSON.stringify(o));
export const NAMES=Object.keys(FILE).filter(k=>FILE[k].sun);
const merge=(a,b)=>{for(const k in b){if(b[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])&&a[k])merge(a[k],b[k]);else a[k]=b[k]}return a};
export const LOOKS=Object.fromEntries(NAMES.map(k=>[k,copy(FILE[k])]));
export const CAMERA=copy(FILE.camera);
/** saved tweaks only ever load when the studio is open, so nobody plays on a half finished look by accident */
export const DEV=(()=>{try{return/[?&]studio\b/.test(location.search)||/[?&]studio\b/.test(parent.location.search)||localStorage.getItem('gridiron_studio')==='1'}catch(e){return false}})();
if(DEV)try{const s=JSON.parse(localStorage.getItem(KEY)||'{}');for(const k in s)if(LOOKS[k])merge(LOOKS[k],s[k]);if(s.camera)merge(CAMERA,s.camera)}catch(e){}
export const saveDev=()=>{try{localStorage.setItem(KEY,JSON.stringify({...LOOKS,camera:CAMERA}))}catch(e){}};
export const reset=k=>{LOOKS[k]=copy(FILE[k]);saveDev();return LOOKS[k]};
export const resetCamera=()=>{merge(CAMERA,copy(FILE.camera));saveDev()};
/** the text to paste into looks.json */
export const asText=k=>JSON.stringify({[k]:{...LOOKS[k],away:undefined},camera:CAMERA},null,2);
export const col=h=>new T.Color(h); // sRGB in, linear out
/** unit vector toward a light: az 0 points at the far end zone, el above the grass, both in degrees */
export const toward=(o,v=new T.Vector3())=>{const a=o.az*Math.PI/180,e=o.el*Math.PI/180;return v.set(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e))};
