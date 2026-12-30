(()=>{var cp=Object.defineProperty;var hp=(i,t)=>{for(var e in t)cp(i,e,{get:t[e],enumerable:!0})};var Zu=0,qc=1,Ju=2;var Ds=1,$u=2,br=3,Li=0,vn=1,nn=2,Ns=0,wr=1,Xc=2,Yc=3,Zc=4,Ku=5;var Us=100,Qu=101,ju=102,tf=103,ef=104,nf=200,sf=201,rf=202,af=203,Jc=204,$c=205,of=206,lf=207,cf=208,hf=209,uf=210,ff=211,df=212,pf=213,mf=214,mo=0,go=1,xo=2,ar=3,vo=4,_o=5,yo=6,Mo=7,Kc=0,gf=1,xf=2,ai=0,Qc=1,jc=2,th=3,eh=4,nh=5,ih=6,sh=7;var rh=300,Yi=301,ds=302,Fs=303,da=304,qi=1e3,Ei=1001,So=1002,Ne=1003,jo=1004;var ah=1005;var gn=1006,vf=1007;var Bs=1008;var Ln=1009,oh=1010,pa=1011,Tr=1012,tl=1013,Mi=1014,Ke=1015,Dn=1016,el=1017,nl=1018,Os=1020,lh=35902,ch=35899,hh=1021,uh=1022,cn=1023,Ri=1026,Di=1027,il=1028,sl=1029,ps=1030,rl=1031;var Ar=1033,ma=33776,ga=33777,xa=33778,va=33779,al=35840,ol=35841,ll=35842,cl=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,_a=37490,ml=37491,gl=37808,xl=37809,vl=37810,_l=37811,yl=37812,Ml=37813,Sl=37814,bl=37815,wl=37816,Tl=37817,Al=37818,El=37819,Rl=37820,Cl=37821,Pl=36492,Il=36494,Ll=36495,Dl=36283,Nl=36284,ya=36285,Ul=36286;var Zr=2300,bo=2301,uo=2302,Oc=2303,zc=2400,kc=2401,Gc=2402;var _f=3200,fh=3201;var Fl=0,yf=1,oi="",pn="srgb",Ps="srgb-linear",Jr="linear",we="srgb";var fo=7680;var Mf=519,Sf=512,bf=513,wf=514,dh=515,Tf=516,Af=517,ph=518,mh=519,Ef=35044,gh=35048;var xh="300 es",Kn=2e3,or=2001;function up(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var fp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(fp.Float16Array=Float16Array);function dp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rf(){let i=lr("canvas");return i.style.display="block",i}var gu={},cr=null;function vh(...i){let t="THREE."+i.shift();cr?cr("log",t,...i):console.log(t,...i)}function Cf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=Cf(i);let t="THREE."+i.shift();if(cr)cr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=Cf(i);let t="THREE."+i.shift();if(cr)cr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Qn(...i){let t=i.join(" ");t in gu||(gu[t]=!0,$t(...i))}function Pf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var If={[mo]:mo,[xo]:yo,[vo]:vo,[ar]:_o,[go]:go,[yo]:xo,[Mo]:Mo,[_o]:ar},Ci=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uc=Math.PI/180,wo=180/Math.PI;function Ma(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Sn[i&255]+Sn[i>>8&255]+Sn[i>>16&255]+Sn[i>>24&255]+"-"+Sn[t&255]+Sn[t>>8&255]+"-"+Sn[t>>16&15|64]+Sn[t>>24&255]+"-"+Sn[e&63|128]+Sn[e>>8&255]+"-"+Sn[e>>16&255]+Sn[e>>24&255]+Sn[n&255]+Sn[n>>8&255]+Sn[n>>16&255]+Sn[n>>24&255]).toLowerCase()}function ce(i,t,e){return Math.max(t,Math.min(e,i))}function pp(i,t){return(i%t+t)%t}function fc(i,t,e){return(1-e)*i+e*t}function Bl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function mp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function gp(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=_h(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Th=class Th{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Th.prototype.isVector2=!0;var Rt=Th,Ve=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let c=n[s+0],u=n[s+1],h=n[s+2],f=n[s+3],d=r[o+0],p=r[o+1],g=r[o+2],_=r[o+3];if(f!==_||c!==d||u!==p||h!==g){let m=c*d+u*p+h*g+f*_;m<0&&(d=-d,p=-p,g=-g,_=-_,m=-m);let x=1-l;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);x=Math.sin(x*y)/b,l=Math.sin(l*y)/b,c=c*x+d*l,u=u*x+p*l,h=h*x+g*l,f=f*x+_*l}else{c=c*x+d*l,u=u*x+p*l,h=h*x+g*l,f=f*x+_*l;let y=1/Math.sqrt(c*c+u*u+h*h+f*f);c*=y,u*=y,h*=y,f*=y}}t[e]=c,t[e+1]=u,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],c=n[s+1],u=n[s+2],h=n[s+3],f=r[o],d=r[o+1],p=r[o+2],g=r[o+3];return t[e]=l*g+h*f+c*p-u*d,t[e+1]=c*g+h*d+u*f-l*p,t[e+2]=u*g+h*p+l*d-c*f,t[e+3]=h*g-l*f-c*d-u*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,c=Math.sin,u=l(n/2),h=l(s/2),f=l(r/2),d=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=d*h*f+u*p*g,this._y=u*p*f-d*h*g,this._z=u*h*g+d*p*f,this._w=u*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+u*p*g,this._y=u*p*f-d*h*g,this._z=u*h*g-d*p*f,this._w=u*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-u*p*g,this._y=u*p*f+d*h*g,this._z=u*h*g+d*p*f,this._w=u*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-u*p*g,this._y=u*p*f+d*h*g,this._z=u*h*g-d*p*f,this._w=u*h*f+d*p*g;break;case"YZX":this._x=d*h*f+u*p*g,this._y=u*p*f+d*h*g,this._z=u*h*g-d*p*f,this._w=u*h*f-d*p*g;break;case"XZY":this._x=d*h*f-u*p*g,this._y=u*p*f-d*h*g,this._z=u*h*g+d*p*f,this._w=u*h*f+d*p*g;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],c=e[9],u=e[2],h=e[6],f=e[10],d=n+l+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-u)*p,this._z=(o-s)*p}else if(n>l&&n>f){let p=2*Math.sqrt(1+n-l-f);this._w=(h-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+u)/p}else if(l>f){let p=2*Math.sqrt(1+l-n-f);this._w=(r-u)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+f-n-l);this._w=(o-s)/p,this._x=(r+u)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ce(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,c=e._y,u=e._z,h=e._w;return this._x=n*h+o*l+s*u-r*c,this._y=s*h+o*c+r*l-n*u,this._z=r*h+o*u+n*c-s*l,this._w=o*h-n*l-s*c-r*u,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=this.dot(t);l<0&&(n=-n,s=-s,r=-r,o=-o,l=-l);let c=1-e;if(l<.9995){let u=Math.acos(l),h=Math.sin(u);c=Math.sin(c*u)/h,e=Math.sin(e*u)/h,this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+s*e,this._z=this._z*c+r*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ah=class Ah{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,c=t.w,u=2*(o*s-l*n),h=2*(l*e-r*s),f=2*(r*n-o*e);return this.x=e+c*u+o*f-l*h,this.y=n+c*h+l*u-r*f,this.z=s+c*f+r*h-o*u,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,c=e.z;return this.x=s*c-r*l,this.y=r*o-n*c,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return dc.copy(this).projectOnVector(t),this.sub(dc)}reflect(t){return this.sub(dc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ce(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ah.prototype.isVector3=!0;var U=Ah,dc=new U,xu=new Ve,Eh=class Eh{constructor(t,e,n,s,r,o,l,c,u){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,u)}set(t,e,n,s,r,o,l,c,u){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],c=n[6],u=n[1],h=n[4],f=n[7],d=n[2],p=n[5],g=n[8],_=s[0],m=s[3],x=s[6],y=s[1],b=s[4],M=s[7],w=s[2],S=s[5],v=s[8];return r[0]=o*_+l*y+c*w,r[3]=o*m+l*b+c*S,r[6]=o*x+l*M+c*v,r[1]=u*_+h*y+f*w,r[4]=u*m+h*b+f*S,r[7]=u*x+h*M+f*v,r[2]=d*_+p*y+g*w,r[5]=d*m+p*b+g*S,r[8]=d*x+p*M+g*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],u=t[7],h=t[8];return e*o*h-e*l*u-n*r*h+n*l*c+s*r*u-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],u=t[7],h=t[8],f=h*o-l*u,d=l*c-h*r,p=u*r-o*c,g=e*f+n*d+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=f*_,t[1]=(s*u-h*n)*_,t[2]=(l*n-s*o)*_,t[3]=d*_,t[4]=(h*e-s*c)*_,t[5]=(s*r-l*e)*_,t[6]=p*_,t[7]=(n*c-u*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let c=Math.cos(r),u=Math.sin(r);return this.set(n*c,n*u,-n*(c*o+u*l)+o+t,-s*u,s*c,-s*(-u*o+c*l)+l+e,0,0,1),this}scale(t,e){return Qn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pc.makeScale(t,e)),this}rotate(t){return Qn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pc.makeRotation(-t)),this}translate(t,e){return Qn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Eh.prototype.isMatrix3=!0;var ee=Eh,pc=new ee,vu=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_u=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function xp(){let i={enabled:!0,workingColorSpace:Ps,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=rr(s.r),s.g=rr(s.g),s.b=rr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===oi?Jr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ps]:{primaries:t,whitePoint:n,transfer:Jr,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:t,whitePoint:n,transfer:we,toXYZ:vu,fromXYZ:_u,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}}),i}var ge=xp();function Wi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function rr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,To=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Ws===void 0&&(Ws=lr("canvas")),Ws.width=t.width,Ws.height=t.height;let s=Ws.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Ws}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=lr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Wi(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Wi(e[n]/255)*255):e[n]=Wi(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},vp=0,hr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:vp++}),this.uuid=Ma(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(mc(s[o].image)):r.push(mc(s[o]))}else r=mc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?To.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var _p=0,gc=new U,wn=class i extends Ci{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ei,s=Ei,r=gn,o=Bs,l=cn,c=Ln,u=i.DEFAULT_ANISOTROPY,h=oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ma(),this.name="",this.source=new hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=u,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gc).x}get height(){return this.source.getSize(gc).y}get depth(){return this.source.getSize(gc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==rh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case Ei:t.x=t.x<0?0:1;break;case So:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case Ei:t.y=t.y<0?0:1;break;case So:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=rh;wn.DEFAULT_ANISOTROPY=1;var Rh=class Rh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ce(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,u=c[0],h=c[4],f=c[8],d=c[1],p=c[5],g=c[9],_=c[2],m=c[6],x=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(u+p+x-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(u+1)/2,M=(p+1)/2,w=(x+1)/2,S=(h+d)/4,v=(f+_)/4,T=(g+m)/4;return b>M&&b>w?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=S/n,r=v/n):M>w?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):w<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),n=v/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-_)/y,this.z=(d-h)/y,this.w=Math.acos((u+p+x-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ce(this.x,t.x,e.x),this.y=ce(this.y,t.y,e.y),this.z=ce(this.z,t.z,e.z),this.w=ce(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ce(this.x,t,e),this.y=ce(this.y,t,e),this.z=ce(this.z,t,e),this.w=ce(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ce(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Rh.prototype.isVector4=!0;var Te=Rh,Ao=class extends Ci{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Te(0,0,t,e),this.scissorTest=!1,this.viewport=new Te(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new wn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let l=this.textures[r],c=l.images?l.images[0]:l.image;c.width=t,c.height=e,c.depth=n,l.isData3DTexture!==!0&&(l.isArrayTexture=c.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new hr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends Ao{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$r=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Eo=class extends wn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=Ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Qo=class Qo{constructor(t,e,n,s,r,o,l,c,u,h,f,d,p,g,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,c,u,h,f,d,p,g,_,m)}set(t,e,n,s,r,o,l,c,u,h,f,d,p,g,_,m){let x=this.elements;return x[0]=t,x[4]=e,x[8]=n,x[12]=s,x[1]=r,x[5]=o,x[9]=l,x[13]=c,x[2]=u,x[6]=h,x[10]=f,x[14]=d,x[3]=p,x[7]=g,x[11]=_,x[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qo().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/qs.setFromMatrixColumn(t,0).length(),r=1/qs.setFromMatrixColumn(t,1).length(),o=1/qs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),c=Math.cos(s),u=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*f,g=l*h,_=l*f;e[0]=c*h,e[4]=-c*f,e[8]=u,e[1]=p+g*u,e[5]=d-_*u,e[9]=-l*c,e[2]=_-d*u,e[6]=g+p*u,e[10]=o*c}else if(t.order==="YXZ"){let d=c*h,p=c*f,g=u*h,_=u*f;e[0]=d+_*l,e[4]=g*l-p,e[8]=o*u,e[1]=o*f,e[5]=o*h,e[9]=-l,e[2]=p*l-g,e[6]=_+d*l,e[10]=o*c}else if(t.order==="ZXY"){let d=c*h,p=c*f,g=u*h,_=u*f;e[0]=d-_*l,e[4]=-o*f,e[8]=g+p*l,e[1]=p+g*l,e[5]=o*h,e[9]=_-d*l,e[2]=-o*u,e[6]=l,e[10]=o*c}else if(t.order==="ZYX"){let d=o*h,p=o*f,g=l*h,_=l*f;e[0]=c*h,e[4]=g*u-p,e[8]=d*u+_,e[1]=c*f,e[5]=_*u+d,e[9]=p*u-g,e[2]=-u,e[6]=l*c,e[10]=o*c}else if(t.order==="YZX"){let d=o*c,p=o*u,g=l*c,_=l*u;e[0]=c*h,e[4]=_-d*f,e[8]=g*f+p,e[1]=f,e[5]=o*h,e[9]=-l*h,e[2]=-u*h,e[6]=p*f+g,e[10]=d-_*f}else if(t.order==="XZY"){let d=o*c,p=o*u,g=l*c,_=l*u;e[0]=c*h,e[4]=-f,e[8]=u*h,e[1]=d*f+_,e[5]=o*h,e[9]=p*f-g,e[2]=g*f-p,e[6]=l*h,e[10]=_*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(yp,t,Mp)}lookAt(t,e,n){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),es.crossVectors(n,kn),es.lengthSq()===0&&(Math.abs(n.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),es.crossVectors(n,kn)),es.normalize(),za.crossVectors(kn,es),s[0]=es.x,s[4]=za.x,s[8]=kn.x,s[1]=es.y,s[5]=za.y,s[9]=kn.y,s[2]=es.z,s[6]=za.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],c=n[8],u=n[12],h=n[1],f=n[5],d=n[9],p=n[13],g=n[2],_=n[6],m=n[10],x=n[14],y=n[3],b=n[7],M=n[11],w=n[15],S=s[0],v=s[4],T=s[8],I=s[12],R=s[1],D=s[5],O=s[9],F=s[13],V=s[2],Z=s[6],j=s[10],X=s[14],it=s[3],J=s[7],rt=s[11],St=s[15];return r[0]=o*S+l*R+c*V+u*it,r[4]=o*v+l*D+c*Z+u*J,r[8]=o*T+l*O+c*j+u*rt,r[12]=o*I+l*F+c*X+u*St,r[1]=h*S+f*R+d*V+p*it,r[5]=h*v+f*D+d*Z+p*J,r[9]=h*T+f*O+d*j+p*rt,r[13]=h*I+f*F+d*X+p*St,r[2]=g*S+_*R+m*V+x*it,r[6]=g*v+_*D+m*Z+x*J,r[10]=g*T+_*O+m*j+x*rt,r[14]=g*I+_*F+m*X+x*St,r[3]=y*S+b*R+M*V+w*it,r[7]=y*v+b*D+M*Z+w*J,r[11]=y*T+b*O+M*j+w*rt,r[15]=y*I+b*F+M*X+w*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],c=t[9],u=t[13],h=t[2],f=t[6],d=t[10],p=t[14],g=t[3],_=t[7],m=t[11],x=t[15],y=c*p-u*d,b=l*p-u*f,M=l*d-c*f,w=o*p-u*h,S=o*d-c*h,v=o*f-l*h;return e*(_*y-m*b+x*M)-n*(g*y-m*w+x*S)+s*(g*b-_*w+x*v)-r*(g*M-_*S+m*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10];return e*(o*h-l*u)-n*(r*h-l*c)+s*(r*u-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],c=t[6],u=t[7],h=t[8],f=t[9],d=t[10],p=t[11],g=t[12],_=t[13],m=t[14],x=t[15],y=e*l-n*o,b=e*c-s*o,M=e*u-r*o,w=n*c-s*l,S=n*u-r*l,v=s*u-r*c,T=h*_-f*g,I=h*m-d*g,R=h*x-p*g,D=f*m-d*_,O=f*x-p*_,F=d*x-p*m,V=y*F-b*O+M*D+w*R-S*I+v*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return t[0]=(l*F-c*O+u*D)*Z,t[1]=(s*O-n*F-r*D)*Z,t[2]=(_*v-m*S+x*w)*Z,t[3]=(d*S-f*v-p*w)*Z,t[4]=(c*R-o*F-u*I)*Z,t[5]=(e*F-s*R+r*I)*Z,t[6]=(m*M-g*v-x*b)*Z,t[7]=(h*v-d*M+p*b)*Z,t[8]=(o*O-l*R+u*T)*Z,t[9]=(n*R-e*O-r*T)*Z,t[10]=(g*S-_*M+x*y)*Z,t[11]=(f*M-h*S-p*y)*Z,t[12]=(l*I-o*D-c*T)*Z,t[13]=(e*D-n*I+s*T)*Z,t[14]=(_*b-g*w-m*y)*Z,t[15]=(h*w-f*b+d*y)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,c=t.z,u=r*o,h=r*l;return this.set(u*o+n,u*l-s*c,u*c+s*l,0,u*l+s*c,h*l+n,h*c-s*o,0,u*c-s*l,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,c=e._w,u=r+r,h=o+o,f=l+l,d=r*u,p=r*h,g=r*f,_=o*h,m=o*f,x=l*f,y=c*u,b=c*h,M=c*f,w=n.x,S=n.y,v=n.z;return s[0]=(1-(_+x))*w,s[1]=(p+M)*w,s[2]=(g-b)*w,s[3]=0,s[4]=(p-M)*S,s[5]=(1-(d+x))*S,s[6]=(m+y)*S,s[7]=0,s[8]=(g+b)*v,s[9]=(m-y)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=qs.set(s[0],s[1],s[2]).length(),l=qs.set(s[4],s[5],s[6]).length(),c=qs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),mi.copy(this);let u=1/o,h=1/l,f=1/c;return mi.elements[0]*=u,mi.elements[1]*=u,mi.elements[2]*=u,mi.elements[4]*=h,mi.elements[5]*=h,mi.elements[6]*=h,mi.elements[8]*=f,mi.elements[9]*=f,mi.elements[10]*=f,e.setFromRotationMatrix(mi),n.x=o,n.y=l,n.z=c,this}makePerspective(t,e,n,s,r,o,l=Kn,c=!1){let u=this.elements,h=2*r/(e-t),f=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),g,_;if(c)g=r/(o-r),_=o*r/(o-r);else if(l===Kn)g=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(l===or)g=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=d,u[12]=0,u[1]=0,u[5]=f,u[9]=p,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=Kn,c=!1){let u=this.elements,h=2/(e-t),f=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),g,_;if(c)g=1/(o-r),_=o/(o-r);else if(l===Kn)g=-2/(o-r),_=-(o+r)/(o-r);else if(l===or)g=-1/(o-r),_=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return u[0]=h,u[4]=0,u[8]=0,u[12]=d,u[1]=0,u[5]=f,u[9]=0,u[13]=p,u[2]=0,u[6]=0,u[10]=g,u[14]=_,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Qo.prototype.isMatrix4=!0;var xe=Qo,qs=new U,mi=new xe,yp=new U(0,0,0),Mp=new U(1,1,1),es=new U,za=new U,kn=new U,yu=new xe,Mu=new Ve,ti=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],c=s[1],u=s[5],h=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(ce(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,u),this._z=0);break;case"YXZ":this._x=Math.asin(-ce(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ce(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,u)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ce(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,u));break;case"YZX":this._z=Math.asin(ce(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,u),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ce(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,u),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ti.DEFAULT_ORDER="XYZ";var Kr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Sp=0,Su=new U,Xs=new Ve,zi=new xe,ka=new U,kr=new U,bp=new U,wp=new Ve,bu=new U(1,0,0),wu=new U(0,1,0),Tu=new U(0,0,1),Au={type:"added"},Tp={type:"removed"},Ys={type:"childadded",child:null},xc={type:"childremoved",child:null},vc=!0,_c=!0,Vn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=Ma(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new ti,n=new Ve,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new xe},normalMatrix:{value:new ee}}),this.matrix=new xe,this.matrixWorld=new xe,this.matrixAutoUpdate=vc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new Kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.multiply(Xs),this}rotateOnWorldAxis(t,e){return Xs.setFromAxisAngle(t,e),this.quaternion.premultiply(Xs),this}rotateX(t){return this.rotateOnAxis(bu,t)}rotateY(t){return this.rotateOnAxis(wu,t)}rotateZ(t){return this.rotateOnAxis(Tu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(bu,t)}translateY(t){return this.translateOnAxis(wu,t)}translateZ(t){return this.translateOnAxis(Tu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ka.copy(t):ka.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),kr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zi.lookAt(kr,ka,this.up):zi.lookAt(ka,kr,this.up),this.quaternion.setFromRotationMatrix(zi),s&&(zi.extractRotation(s.matrixWorld),Xs.setFromRotationMatrix(zi),this.quaternion.premultiply(Xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Au),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Tp),xc.child=t,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zi.multiply(t.parent.matrixWorld)),t.applyMatrix4(zi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Au),Ys.child=t,this.dispatchEvent(Ys),Ys.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,t,bp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(kr,wp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,l=r.length;o<l;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let u=0,h=c.length;u<h;u++){let f=c[u];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,u=this.material.length;c<u;c++)l.push(r(t.materials,this.material[c]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];s.animations.push(r(t.animations,c))}}if(e){let l=o(t.geometries),c=o(t.materials),u=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),p=o(t.animations),g=o(t.nodes);l.length>0&&(n.geometries=l),c.length>0&&(n.materials=c),u.length>0&&(n.textures=u),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(l){let c=[];for(let u in l){let h=l[u];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),vc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Qn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=t}};Vn.DEFAULT_UP=new U(0,1,0);var jn=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ap={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,c=this._grip,u=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(u&&t.hand){o=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),x=this._getHandJoint(u,_);m!==null&&(x.matrix.fromArray(m.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=m.radius),x.visible=m!==null}let h=u.joints["index-finger-tip"],f=u.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;u.inputState.pinching&&d>p+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!u.inputState.pinching&&d<=p-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Ap)))}return l!==null&&(l.visible=s!==null),c!==null&&(c.visible=r!==null),u!==null&&(u.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new jn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Lf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},Ts={h:0,s:0,l:0};function yc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ht=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ge.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ge.workingColorSpace){return this.r=t,this.g=e,this.b=n,ge.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ge.workingColorSpace){if(t=pp(t,1),e=ce(e,0,1),n=ce(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=yc(o,r,t+1/3),this.g=yc(o,r,t),this.b=yc(o,r,t-1/3)}return ge.colorSpaceToWorking(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=Lf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}copyLinearToSRGB(t){return this.r=rr(t.r),this.g=rr(t.g),this.b=rr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return ge.workingToColorSpace(bn.copy(this),t),Math.round(ce(bn.r*255,0,255))*65536+Math.round(ce(bn.g*255,0,255))*256+Math.round(ce(bn.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ge.workingColorSpace){ge.workingToColorSpace(bn.copy(this),e);let n=bn.r,s=bn.g,r=bn.b,o=Math.max(n,s,r),l=Math.min(n,s,r),c,u,h=(l+o)/2;if(l===o)c=0,u=0;else{let f=o-l;switch(u=h<=.5?f/(o+l):f/(2-o-l),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=u,t.l=h,t}getRGB(t,e=ge.workingColorSpace){return ge.workingToColorSpace(bn.copy(this),e),t.r=bn.r,t.g=bn.g,t.b=bn.b,t}getStyle(t=pn){ge.workingToColorSpace(bn.copy(this),t);let e=bn.r,n=bn.g,s=bn.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+e,gi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(gi),t.getHSL(Ts),gi.s===0&&(gi.h=Ts.h),Ts.s===0&&(Ts.h=gi.h);let n=fc(gi.h,Ts.h,e),s=fc(gi.s,Ts.s,e),r=fc(gi.l,Ts.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ht;Ht.NAMES=Lf;var Qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ht(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var rs=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ti,this.environmentIntensity=1,this.environmentRotation=new ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},xi=new U,ki=new U,Mc=new U,Gi=new U,Zs=new U,Js=new U,Eu=new U,Sc=new U,bc=new U,wc=new U,Tc=new Te,Ac=new Te,Ec=new Te,jr=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),xi.subVectors(t,e),s.cross(xi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){xi.subVectors(s,e),ki.subVectors(n,e),Mc.subVectors(t,e);let o=xi.dot(xi),l=xi.dot(ki),c=xi.dot(Mc),u=ki.dot(ki),h=ki.dot(Mc),f=o*u-l*l;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(u*c-l*h)*d,g=(o*h-l*c)*d;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Gi)===null?!1:Gi.x>=0&&Gi.y>=0&&Gi.x+Gi.y<=1}static getInterpolation(t,e,n,s,r,o,l,c){return this.getBarycoord(t,e,n,s,Gi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gi.x),c.addScaledVector(o,Gi.y),c.addScaledVector(l,Gi.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return Tc.setScalar(0),Ac.setScalar(0),Ec.setScalar(0),Tc.fromBufferAttribute(t,e),Ac.fromBufferAttribute(t,n),Ec.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Tc,r.x),o.addScaledVector(Ac,r.y),o.addScaledVector(Ec,r.z),o}static isFrontFacing(t,e,n,s){return xi.subVectors(n,e),ki.subVectors(t,e),xi.cross(ki).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return xi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),xi.cross(ki).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;Zs.subVectors(s,n),Js.subVectors(r,n),Sc.subVectors(t,n);let c=Zs.dot(Sc),u=Js.dot(Sc);if(c<=0&&u<=0)return e.copy(n);bc.subVectors(t,s);let h=Zs.dot(bc),f=Js.dot(bc);if(h>=0&&f<=h)return e.copy(s);let d=c*f-h*u;if(d<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(Zs,o);wc.subVectors(t,r);let p=Zs.dot(wc),g=Js.dot(wc);if(g>=0&&p<=g)return e.copy(r);let _=p*u-c*g;if(_<=0&&u>=0&&g<=0)return l=u/(u-g),e.copy(n).addScaledVector(Js,l);let m=h*g-p*f;if(m<=0&&f-h>=0&&p-g>=0)return Eu.subVectors(r,s),l=(f-h)/(f-h+(p-g)),e.copy(s).addScaledVector(Eu,l);let x=1/(m+_+d);return o=_*x,l=d*x,e.copy(n).addScaledVector(Zs,o).addScaledVector(Js,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Pi=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=vi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,vi):vi.fromBufferAttribute(r,o),vi.applyMatrix4(t.matrixWorld),this.expandByPoint(vi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ga.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ga.copy(n.boundingBox)),Ga.applyMatrix4(t.matrixWorld),this.union(Ga)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,vi),vi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Gr),Va.subVectors(this.max,Gr),$s.subVectors(t.a,Gr),Ks.subVectors(t.b,Gr),Qs.subVectors(t.c,Gr),!Rc(Ep,$s,Ks,Qs,Va)))return!1;ns.subVectors(Ks,$s),is.subVectors(Qs,Ks),As.subVectors($s,Qs);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-As.z,As.y,ns.z,0,-ns.x,is.z,0,-is.x,As.z,0,-As.x,-ns.y,ns.x,0,-is.y,is.x,0,-As.y,As.x,0];return Rc(e,$s,Ks,Qs,Va)?(Ha.crossVectors(ns,is),e=[Ha.x,Ha.y,Ha.z],Rc(e,$s,Ks,Qs,Va)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Vi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Vi=[new U,new U,new U,new U,new U,new U,new U,new U],vi=new U,Ga=new Pi,$s=new U,Ks=new U,Qs=new U,ns=new U,is=new U,As=new U,Gr=new U,Va=new U,Ha=new U,Es=new U,Ep=[1,0,0,0,1,0,0,0,1];function Rc(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Es.fromArray(i,r);let l=s.x*Math.abs(Es.x)+s.y*Math.abs(Es.y)+s.z*Math.abs(Es.z),c=t.dot(Es),u=e.dot(Es),h=n.dot(Es);if(Math.max(-Math.max(c,u,h),Math.min(c,u,h))>l)return!1}return!0}var Je=new U,Wa=new Rt,Rp=0,ze=class extends Ci{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ef,this.updateRanges=[],this.gpuType=Ke,this.version=0,this._normalizationScale=t!==void 0?_h(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wa.fromBufferAttribute(this,e),Wa.applyMatrix3(t),this.setXY(e,Wa.x,Wa.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix3(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyMatrix4(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.applyNormalMatrix(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Je.fromBufferAttribute(this,e),Je.transformDirection(t),this.setXYZ(e,Je.x,Je.y,Je.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):mp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):gp(t,this.array)}};var fr=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var dr=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Qt=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},Cp=new Pi,Vr=new U,Cc=new U,as=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Cp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vr.subVectors(t,this.center);let e=Vr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Vr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vr.copy(t.center).add(Cc)),this.expandByPoint(Vr.copy(t.center).sub(Cc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Pp=0,$n=new xe,Pc=new Vn,js=new U,Gn=new Pi,Hr=new Pi,Ti=new U,qa=new U,Xa=new U,$e=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=Ma(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(up(t)?dr:fr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ee().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return $n.makeRotationFromQuaternion(t),this.applyMatrix4($n),this}rotateX(t){return $n.makeRotationX(t),this.applyMatrix4($n),this}rotateY(t){return $n.makeRotationY(t),this.applyMatrix4($n),this}rotateZ(t){return $n.makeRotationZ(t),this.applyMatrix4($n),this}translate(t,e,n){return $n.makeTranslation(t,e,n),this.applyMatrix4($n),this}scale(t,e,n){return $n.makeScale(t,e,n),this.applyMatrix4($n),this}lookAt(t){return Pc.lookAt(t),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(js).negate(),this.translate(js.x,js.y,js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,Gn.min),Xa.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Xa)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];Hr.setFromBufferAttribute(l),this.morphTargetsRelative?(qa.addVectors(Gn.min,Hr.min),Xa.addVectors(Gn.max,Hr.max),Gn.expandByPoint(qa),Gn.expandByPoint(Xa)):(Gn.expandByPoint(Hr.min),Gn.expandByPoint(Hr.max))}Gn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Ti.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ti));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],c=this.morphTargetsRelative;for(let u=0,h=l.count;u<h;u++)Ti.fromBufferAttribute(l,u),c&&(js.fromBufferAttribute(t,u),Ti.add(js)),s=Math.max(s,n.distanceToSquared(Ti))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let l=[],c=[],u=new Uint8Array(n.count);for(let I=0;I<n.count;I++)l[I]=new U,c[I]=new U;let h=new U,f=new U,d=new U,p=new Rt,g=new Rt,_=new Rt,m=new U,x=new U;function y(I,R,D){u[I]=u[R]=u[D]=1,h.fromBufferAttribute(n,I),f.fromBufferAttribute(n,R),d.fromBufferAttribute(n,D),p.fromBufferAttribute(r,I),g.fromBufferAttribute(r,R),_.fromBufferAttribute(r,D),f.sub(h),d.sub(h),g.sub(p),_.sub(p);let O=1/(g.x*_.y-_.x*g.y);isFinite(O)&&(m.copy(f).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(O),x.copy(d).multiplyScalar(g.x).addScaledVector(f,-_.x).multiplyScalar(O),l[I].add(m),l[R].add(m),l[D].add(m),c[I].add(x),c[R].add(x),c[D].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,R=b.length;I<R;++I){let D=b[I],O=D.start,F=D.count;for(let V=O,Z=Math.min(t.count,O+F);V<Z;V+=3)y(t.getX(V+0),t.getX(V+1),t.getX(V+2))}let M=new U,w=new U,S=new U,v=new U;function T(I){S.fromBufferAttribute(s,I),v.copy(S);let R=l[I];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(v.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(v,M).normalize()),w.crossVectors(v,R);let O=w.dot(c[I])<0?-1:1;o.setXYZW(I,M.x,M.y,M.z,O)}for(let I=0,R=n.count;I<R;++I)u[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,l=new U,c=new U,u=new U,h=new U,f=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(n,g),c.fromBufferAttribute(n,_),u.fromBufferAttribute(n,m),l.add(h),c.add(h),u.add(h),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(m,u.x,u.y,u.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ti.fromBufferAttribute(t,e),Ti.normalize(),t.setXYZ(e,Ti.x,Ti.y,Ti.z)}toNonIndexed(){function t(l,c){let u=l.array,h=l.itemSize,f=l.normalized,d=new u.constructor(c.length*h),p=0,g=0;for(let _=0,m=c.length;_<m;_++){l.isInterleavedBufferAttribute?p=c[_]*l.data.stride+l.offset:p=c[_]*h;for(let x=0;x<h;x++)d[g++]=u[p++]}return new ze(d,h,f)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let c=s[l],u=t(c,n);e.setAttribute(l,u)}let r=this.morphAttributes;for(let l in r){let c=[],u=r[l];for(let h=0,f=u.length;h<f;h++){let d=u[h],p=t(d,n);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,c=o.length;l<c;l++){let u=o[l];e.addGroup(u.start,u.count,u.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let u in c)c[u]!==void 0&&(t[u]=c[u]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let u=n[c];t.data.attributes[c]=u.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let u=this.morphAttributes[c],h=[];for(let f=0,d=u.length;f<d;f++){let p=u[f];h.push(p.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let u in s){let h=s[u];this.setAttribute(u,h.clone(e))}let r=t.morphAttributes;for(let u in r){let h=[],f=r[u];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(e));this.morphAttributes[u]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let u=0,h=o.length;u<h;u++){let f=o[u];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Ic=new U,Ip=new U,Lp=new ee,_i=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ic.subVectors(n,e).cross(Ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Ic),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Lp.getNormalMatrix(t),s=this.coplanarPoint(Ic).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Dp=0,os=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Dp++}),this.uuid=Ma(),this.name="",this.type="Material",this.blending=wr,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jc,this.blendDst=$c,this.blendEquation=Us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Mf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fo,this.stencilZFail=fo,this.stencilZPass=fo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let c=r[l];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Ht().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new _i().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Hi=new U,Lc=new U,Ya=new U,Za=new U,Ro=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Hi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Hi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Hi.copy(this.origin).addScaledVector(this.direction,e),Hi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),Ya.copy(e).sub(t).normalize(),Za.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ya),l=Za.dot(this.direction),c=-Za.dot(Ya),u=Za.lengthSq(),h=Math.abs(1-o*o),f,d,p,g;if(h>0)if(f=o*c-l,d=o*l-c,g=r*h,f>=0)if(d>=-g)if(d<=g){let _=1/h;f*=_,d*=_,p=f*(f+o*d+2*l)+d*(o*f+d+2*c)+u}else d=r,f=Math.max(0,-(o*d+l)),p=-f*f+d*(d+2*c)+u;else d=-r,f=Math.max(0,-(o*d+l)),p=-f*f+d*(d+2*c)+u;else d<=-g?(f=Math.max(0,-(-o*r+l)),d=f>0?-r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+u):d<=g?(f=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+u):(f=Math.max(0,-(o*r+l)),d=f>0?r:Math.min(Math.max(-r,-c),r),p=-f*f+d*(d+2*c)+u);else d=o>0?-r:r,f=Math.max(0,-(o*d+l)),p=-f*f+d*(d+2*c)+u;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Lc).addScaledVector(Ya,d),p}intersectSphere(t,e){if(t.radius<0)return null;Hi.subVectors(t.center,this.origin);let n=Hi.dot(this.direction),s=Hi.dot(Hi)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,c=n+o;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,c,u=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return u>=0?(n=(t.min.x-d.x)*u,s=(t.max.x-d.x)*u):(n=(t.max.x-d.x)*u,s=(t.min.x-d.x)*u),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(l=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(l=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||l>s)||((l>n||n!==n)&&(n=l),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Hi)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,l=this.direction,c=l.x,u=l.y,h=l.z,f=t.x-o.x,d=t.y-o.y,p=t.z-o.z,g=e.x-o.x,_=e.y-o.y,m=e.z-o.z,x=n.x-o.x,y=n.y-o.y,b=n.z-o.z,M=Math.abs(c),w=Math.abs(u),S=Math.abs(h),v,T,I,R,D,O,F,V,Z,j,X,it;if(M>=w&&M>=S?(I=c,O=f,Z=g,it=x,c>=0?(v=u,T=h,R=d,D=p,F=_,V=m,j=y,X=b):(v=h,T=u,R=p,D=d,F=m,V=_,j=b,X=y)):w>=S?(I=u,O=d,Z=_,it=y,u>=0?(v=h,T=c,R=p,D=f,F=m,V=g,j=b,X=x):(v=c,T=h,R=f,D=p,F=g,V=m,j=x,X=b)):(I=h,O=p,Z=m,it=b,h>=0?(v=c,T=u,R=f,D=d,F=g,V=_,j=x,X=y):(v=u,T=c,R=d,D=f,F=_,V=g,j=y,X=x)),I===0)return null;let J=v/I,rt=T/I,St=1/I,Pt=R-J*O,ht=D-rt*O,q=F-J*Z,ut=V-rt*Z,dt=j-J*it,Q=X-rt*it,at=dt*ut-Q*q,Nt=Pt*Q-ht*dt,fe=q*ht-ut*Pt;if(s){if(at<0||Nt<0||fe<0)return null}else if((at<0||Nt<0||fe<0)&&(at>0||Nt>0||fe>0))return null;let zt=at+Nt+fe;if(zt===0)return null;let te=St*(at*O+Nt*Z+fe*it);return(zt>0?te<0:te>0)?null:this.at(te/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ii=class extends os{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.combine=Kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Ru=new xe,Rs=new Ro,Ja=new as,Cu=new U,$a=new U,Ka=new U,Qa=new U,Pu=new U,Iu=new U,Lu=new U,ja=new Rt,to=new Rt,eo=new Rt,Dc=new Te,no=new Te,Du=new U,io=new U,ie=class extends Vn{constructor(t=new $e,e=new Ii){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],l=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let c=this.morphTargetInfluences;if(o&&c){no.setScalar(0);for(let u=0,h=o.length;u<h;u++){let f=c[u];f!==0&&(Dc.fromBufferAttribute(o[u],e),l?no.addScaledVector(Dc,f):no.addScaledVector(Dc.sub(n),f))}n.add(no)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Rs.copy(t.ray).recast(t.near),!(Ja.containsPoint(Rs.origin)===!1&&(Rs.intersectSphere(Ja,Cu)===null||Rs.origin.distanceToSquared(Cu)>(t.far-t.near)**2))&&(Ru.copy(r).invert(),Rs.copy(t.ray).applyMatrix4(Ru),!(n.boundingBox!==null&&Rs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Rs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,c=r.attributes.position,u=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],x=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,w=b;M<w;M+=3){let S=l.getX(M),v=l.getX(M+1),T=l.getX(M+2);s=so(this,x,t,n,u,h,f,S,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let m=g,x=_;m<x;m+=3){let y=l.getX(m),b=l.getX(m+1),M=l.getX(m+2);s=so(this,o,t,n,u,h,f,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,_=d.length;g<_;g++){let m=d[g],x=o[m.materialIndex],y=Math.max(m.start,p.start),b=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let M=y,w=b;M<w;M+=3){let S=M,v=M+1,T=M+2;s=so(this,x,t,n,u,h,f,S,v,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let m=g,x=_;m<x;m+=3){let y=m,b=m+1,M=m+2;s=so(this,o,t,n,u,h,f,y,b,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Np(i,t,e,n,s,r,o,l){let c;if(t.side===vn?c=n.intersectTriangle(o,r,s,!0,l):c=n.intersectTriangle(s,r,o,t.side===Li,l),c===null)return null;io.copy(l),io.applyMatrix4(i.matrixWorld);let u=e.ray.origin.distanceTo(io);return u<e.near||u>e.far?null:{distance:u,point:io.clone(),object:i}}function so(i,t,e,n,s,r,o,l,c,u){i.getVertexAttribute("position",l,$a),i.getVertexAttribute("position",c,Ka),i.getVertexAttribute("position",u,Qa);let h=Np(i,t,e,n,$a,Ka,Qa,Du);if(h){let f=new U;jr.getBarycoord(Du,$a,Ka,Qa,f),s&&(i.getVertexAttribute("uv",l,ja),i.getVertexAttribute("uv",c,to),i.getVertexAttribute("uv",u,eo),h.uv=new Rt().addScaledVector(ja,f.x).addScaledVector(to,f.y).addScaledVector(eo,f.z)),r&&(i.getVertexAttribute("uv1",l,ja),i.getVertexAttribute("uv1",c,to),i.getVertexAttribute("uv1",u,eo),h.uv1=new Rt().addScaledVector(ja,f.x).addScaledVector(to,f.y).addScaledVector(eo,f.z)),o&&(i.getVertexAttribute("normal",l,Pu),i.getVertexAttribute("normal",c,Iu),i.getVertexAttribute("normal",u,Lu),h.normal=new U().addScaledVector(Pu,f.x).addScaledVector(Iu,f.y).addScaledVector(Lu,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:c,c:u,normal:new U,materialIndex:0};jr.getNormal($a,Ka,Qa,d.normal),h.face=d,h.barycoord=f}return h}var ei=class extends wn{constructor(t=null,e=1,n=1,s,r,o,l,c,u=Ne,h=Ne,f,d){super(null,o,l,c,u,h,s,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new xe,Nu=new xe,ro=[],Uu=new Pi,Up=new xe,Wr=new ie,qr=new as,ls=class extends ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Up)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Pi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),Uu.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Uu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,tr),qr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let l=0;l<n.length;l++)n[l]=s[o+l]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Wr.geometry=this.geometry,Wr.material=this.material,Wr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(n),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Nu.multiplyMatrices(n,tr),Wr.matrixWorld=Nu,Wr.raycast(t,ro);for(let o=0,l=ro.length;o<l;o++){let c=ro[o];c.instanceId=r,c.object=this,e.push(c)}ro.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Tn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ei(new Float32Array(s*this.count),s,this.count,il,Ke));let r=this.morphTexture.source.data.data,o=0;for(let u=0;u<n.length;u++)o+=n[u];let l=this.geometry.morphTargetsRelative?1:1-o,c=s*t;return r[c]=l,r.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cs=new as,Fp=new Rt(.5,.5),ao=new U,cs=class{constructor(t=new _i,e=new _i,n=new _i,s=new _i,r=new _i,o=new _i){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Kn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],c=r[2],u=r[3],h=r[4],f=r[5],d=r[6],p=r[7],g=r[8],_=r[9],m=r[10],x=r[11],y=r[12],b=r[13],M=r[14],w=r[15];if(s[0].setComponents(u-o,p-h,x-g,w-y).normalize(),s[1].setComponents(u+o,p+h,x+g,w+y).normalize(),s[2].setComponents(u+l,p+f,x+_,w+b).normalize(),s[3].setComponents(u-l,p-f,x-_,w-b).normalize(),n)s[4].setComponents(c,d,m,M).normalize(),s[5].setComponents(u-c,p-d,x-m,w-M).normalize();else if(s[4].setComponents(u-c,p-d,x-m,w-M).normalize(),e===Kn)s[5].setComponents(u+c,p+d,x+m,w+M).normalize();else if(e===or)s[5].setComponents(c,d,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cs)}intersectsSprite(t){Cs.center.set(0,0,0);let e=Fp.distanceTo(t.center);return Cs.radius=.7071067811865476+e,Cs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ao.x=s.normal.x>0?t.max.x:t.min.x,ao.y=s.normal.y>0?t.max.y:t.min.y,ao.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ao)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Fu=new xe,Co=class i{constructor(){this.coordinateSystem=Kn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new cs),n[s].setFromProjectionMatrix(Fu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new cs),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var ta=class extends wn{constructor(t=[],e=Yi,n,s,r,o,l,c,u,h){super(t,e,n,s,r,o,l,c,u,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},ni=class extends wn{constructor(t,e,n,s,r,o,l,c,u){super(t,e,n,s,r,o,l,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Xi=class extends wn{constructor(t,e,n=Mi,s,r,o,l=Ne,c=Ne,u,h=Ri,f=1){if(h!==Ri&&h!==Di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:f};super(d,s,r,o,l,c,h,n,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new hr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},ea=class extends Xi{constructor(t,e=Mi,n=Yi,s,r,o=Ne,l=Ne,c,u=Ri){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,n,s,r,o,l,c,u),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},na=class extends wn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},yi=class i extends $e{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],u=[],h=[],f=[],d=0,p=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Qt(u,3)),this.setAttribute("normal",new Qt(h,3)),this.setAttribute("uv",new Qt(f,2));function g(_,m,x,y,b,M,w,S,v,T,I){let R=M/v,D=w/T,O=M/2,F=w/2,V=S/2,Z=v+1,j=T+1,X=0,it=0,J=new U;for(let rt=0;rt<j;rt++){let St=rt*D-F;for(let Pt=0;Pt<Z;Pt++){let ht=Pt*R-O;J[_]=ht*y,J[m]=St*b,J[x]=V,u.push(J.x,J.y,J.z),J[_]=0,J[m]=0,J[x]=S>0?1:-1,h.push(J.x,J.y,J.z),f.push(Pt/v),f.push(1-rt/T),X+=1}}for(let rt=0;rt<T;rt++)for(let St=0;St<v;St++){let Pt=d+St+Z*rt,ht=d+St+Z*(rt+1),q=d+(St+1)+Z*(rt+1),ut=d+(St+1)+Z*rt;c.push(Pt,ht,ut),c.push(ht,q,ut),it+=6}l.addGroup(p,it,I),p+=it,d+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},pr=class i extends $e{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],l=[],c=[],u=[],h=e/2,f=Math.PI/2*t,d=e,p=2*f+d,g=n*2+r,_=s+1,m=new U,x=new U;for(let y=0;y<=g;y++){let b=0,M=0,w=0,S=0;if(y<=n){let I=y/n,R=I*Math.PI/2;M=-h-t*Math.cos(R),w=t*Math.sin(R),S=-t*Math.cos(R),b=I*f}else if(y<=n+r){let I=(y-n)/r;M=-h+I*e,w=t,S=0,b=f+I*d}else{let I=(y-n-r)/n,R=I*Math.PI/2;M=h+t*Math.sin(R),w=t*Math.cos(R),S=t*Math.sin(R),b=f+d+I*f}let v=Math.max(0,Math.min(1,b/p)),T=0;y===0?T=-.5/s:y===g&&(T=.5/s);for(let I=0;I<=s;I++){let R=I/s,D=R*Math.PI*2,O=Math.sin(D),F=Math.cos(D);x.x=-w*F,x.y=M,x.z=w*O,l.push(x.x,x.y,x.z),m.set(-w*F,S,w*O),m.normalize(),c.push(m.x,m.y,m.z),u.push(R+T,v)}if(y>0){let I=(y-1)*_;for(let R=0;R<s;R++){let D=I+R,O=I+R+1,F=y*_+R,V=y*_+R+1;o.push(D,O,F),o.push(O,V,F)}}}this.setIndex(o),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},mr=class i extends $e{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],l=[],c=[],u=new U,h=new Rt;o.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let f=0,d=3;f<=e;f++,d+=3){let p=n+f/e*s;u.x=t*Math.cos(p),u.y=t*Math.sin(p),o.push(u.x,u.y,u.z),l.push(0,0,1),h.x=(o[d]/t+1)/2,h.y=(o[d+1]/t+1)/2,c.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},gr=class i extends $e{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:l,thetaLength:c};let u=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],d=[],p=[],g=0,_=[],m=n/2,x=0;y(),o===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function y(){let M=new U,w=new U,S=0,v=(e-t)/n;for(let T=0;T<=r;T++){let I=[],R=T/r,D=R*(e-t)+t;for(let O=0;O<=s;O++){let F=O/s,V=F*c+l,Z=Math.sin(V),j=Math.cos(V);w.x=D*Z,w.y=-R*n+m,w.z=D*j,f.push(w.x,w.y,w.z),M.set(Z,v,j).normalize(),d.push(M.x,M.y,M.z),p.push(F,1-R),I.push(g++)}_.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let R=_[I][T],D=_[I+1][T],O=_[I+1][T+1],F=_[I][T+1];(t>0||I!==0)&&(h.push(R,D,F),S+=3),(e>0||I!==r-1)&&(h.push(D,O,F),S+=3)}u.addGroup(x,S,0),x+=S}function b(M){let w=g,S=new Rt,v=new U,T=0,I=M===!0?t:e,R=M===!0?1:-1;for(let O=1;O<=s;O++)f.push(0,m*R,0),d.push(0,R,0),p.push(.5,.5),g++;let D=g;for(let O=0;O<=s;O++){let V=O/s*c+l,Z=Math.cos(V),j=Math.sin(V);v.x=I*j,v.y=m*R,v.z=I*Z,f.push(v.x,v.y,v.z),d.push(0,R,0),S.x=Z*.5+.5,S.y=j*.5*R+.5,p.push(S.x,S.y),g++}for(let O=0;O<s;O++){let F=w+O,V=D+O;M===!0?h.push(V,V+1,F):h.push(V+1,V,F),T+=3}u.addGroup(x,T,M===!0?1:2),x+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ia=class i extends $e{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];l(s),u(n),h(),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(r.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(y){let b=new U,M=new U,w=new U;for(let S=0;S<e.length;S+=3)p(e[S+0],b),p(e[S+1],M),p(e[S+2],w),c(b,M,w,y)}function c(y,b,M,w){let S=w+1,v=[];for(let T=0;T<=S;T++){v[T]=[];let I=y.clone().lerp(M,T/S),R=b.clone().lerp(M,T/S),D=S-T;for(let O=0;O<=D;O++)O===0&&T===S?v[T][O]=I:v[T][O]=I.clone().lerp(R,O/D)}for(let T=0;T<S;T++)for(let I=0;I<2*(S-T)-1;I++){let R=Math.floor(I/2);I%2===0?(d(v[T][R+1]),d(v[T+1][R]),d(v[T][R])):(d(v[T][R+1]),d(v[T+1][R+1]),d(v[T+1][R]))}}function u(y){let b=new U;for(let M=0;M<r.length;M+=3)b.x=r[M+0],b.y=r[M+1],b.z=r[M+2],b.normalize().multiplyScalar(y),r[M+0]=b.x,r[M+1]=b.y,r[M+2]=b.z}function h(){let y=new U;for(let b=0;b<r.length;b+=3){y.x=r[b+0],y.y=r[b+1],y.z=r[b+2];let M=m(y)/2/Math.PI+.5,w=x(y)/Math.PI+.5;o.push(M,1-w)}g(),f()}function f(){for(let y=0;y<o.length;y+=6){let b=o[y+0],M=o[y+2],w=o[y+4],S=Math.max(b,M,w),v=Math.min(b,M,w);S>.9&&v<.1&&(b<.2&&(o[y+0]+=1),M<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function p(y,b){let M=y*3;b.x=t[M+0],b.y=t[M+1],b.z=t[M+2]}function g(){let y=new U,b=new U,M=new U,w=new U,S=new Rt,v=new Rt,T=new Rt;for(let I=0,R=0;I<r.length;I+=9,R+=6){y.set(r[I+0],r[I+1],r[I+2]),b.set(r[I+3],r[I+4],r[I+5]),M.set(r[I+6],r[I+7],r[I+8]),S.set(o[R+0],o[R+1]),v.set(o[R+2],o[R+3]),T.set(o[R+4],o[R+5]),w.copy(y).add(b).add(M).divideScalar(3);let D=m(w);_(S,R+0,y,D),_(v,R+2,b,D),_(T,R+4,M,D)}}function _(y,b,M,w){w<0&&y.x===1&&(o[b]=y.x-1),M.x===0&&M.z===0&&(o[b]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function x(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var ii=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let l=0,c=r-1,u;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),u=n[s]-o,u<0)l=s+1;else if(u>0)c=s-1;else{c=s;break}if(s=c,n[s]===o)return s/(r-1);let h=n[s],d=n[s+1]-h,p=(o-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),l=this.getPoint(r),c=e||(o.isVector2?new Rt:new U);return c.copy(l).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],o=[],l=new U,c=new xe;for(let p=0;p<=t;p++){let g=p/t;s[p]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let u=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=u&&(u=h,n.set(1,0,0)),f<=u&&(u=f,n.set(0,1,0)),d<=u&&n.set(0,0,1),l.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],l),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),l.crossVectors(s[p-1],s[p]),l.length()>Number.EPSILON){l.normalize();let g=Math.acos(ce(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(l,g))}o[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(ce(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(p=-p);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],p*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},sa=class extends ii{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=l,this.aRotation=c}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(l),u=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,p=u-this.aY;c=d*h-p*f+this.aX,u=d*f+p*h+this.aY}return n.set(c,u)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Po=class extends sa{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,t=0,e=0,n=0;function s(r,o,l,c){i=r,t=l,e=-3*r+3*o-2*l-c,n=2*r-2*o+l+c}return{initCatmullRom:function(r,o,l,c,u){s(o,l,u*(l-r),u*(c-o))},initNonuniformCatmullRom:function(r,o,l,c,u,h,f){let d=(o-r)/u-(l-r)/(u+h)+(l-o)/h,p=(l-o)/h-(c-o)/(h+f)+(c-l)/f;d*=h,p*=h,s(o,l,d,p)},calc:function(r){let o=r*r,l=o*r;return i+t*r+e*o+n*l}}}var Bu=new U,Ou=new U,Nc=new yh,Uc=new yh,Fc=new yh,xr=class extends ii{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,l=Math.floor(o),c=o-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:c===0&&l===r-1&&(l=r-2,c=1);let u,h;this.closed||l>0?u=s[(l-1)%r]:(Ou.subVectors(s[0],s[1]).add(s[0]),u=Ou);let f=s[l%r],d=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bu),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,g=Math.pow(u.distanceToSquared(f),p),_=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(h),p);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Nc.initNonuniformCatmullRom(u.x,f.x,d.x,h.x,g,_,m),Uc.initNonuniformCatmullRom(u.y,f.y,d.y,h.y,g,_,m),Fc.initNonuniformCatmullRom(u.z,f.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Nc.initCatmullRom(u.x,f.x,d.x,h.x,this.tension),Uc.initCatmullRom(u.y,f.y,d.y,h.y,this.tension),Fc.initCatmullRom(u.z,f.z,d.z,h.z,this.tension));return n.set(Nc.calc(c),Uc.calc(c),Fc.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function zu(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,l=i*i,c=i*l;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*l+r*i+e}function Bp(i,t){let e=1-i;return e*e*t}function Op(i,t){return 2*(1-i)*i*t}function zp(i,t){return i*i*t}function Xr(i,t,e,n){return Bp(i,t)+Op(i,e)+zp(i,n)}function kp(i,t){let e=1-i;return e*e*e*t}function Gp(i,t){let e=1-i;return 3*e*e*i*t}function Vp(i,t){return 3*(1-i)*i*i*t}function Hp(i,t){return i*i*i*t}function Yr(i,t,e,n,s){return kp(i,t)+Gp(i,e)+Vp(i,n)+Hp(i,s)}var Io=class extends ii{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Yr(t,s.x,r.x,o.x,l.x),Yr(t,s.y,r.y,o.y,l.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Lo=class extends ii{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2,l=this.v3;return n.set(Yr(t,s.x,r.x,o.x,l.x),Yr(t,s.y,r.y,o.y,l.y),Yr(t,s.z,r.z,o.z,l.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Do=class extends ii{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},No=class extends ii{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends ii{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ra=class extends ii{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Xr(t,s.x,r.x,o.x),Xr(t,s.y,r.y,o.y),Xr(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends ii{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),l=r-o,c=s[o===0?o:o-1],u=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(zu(l,c.x,u.x,h.x,f.x),zu(l,c.y,u.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},Wp=Object.freeze({__proto__:null,ArcCurve:Po,CatmullRomCurve3:xr,CubicBezierCurve:Io,CubicBezierCurve3:Lo,EllipseCurve:sa,LineCurve:Do,LineCurve3:No,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:ra,SplineCurve:Fo});var aa=class i extends ia{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},oa=class i extends $e{constructor(t=[new Rt(0,-.5),new Rt(.5,0),new Rt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ce(s,0,Math.PI*2);let r=[],o=[],l=[],c=[],u=[],h=1/e,f=new U,d=new Rt,p=new U,g=new U,_=new U,m=0,x=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,p.x=x*1,p.y=-m,p.z=x*0,_.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:_.normalize(),c.push(_.x,_.y,_.z);break;default:m=t[y+1].x-t[y].x,x=t[y+1].y-t[y].y,p.x=x*1,p.y=-m,p.z=x*0,g.copy(p),p.x+=_.x,p.y+=_.y,p.z+=_.z,p.normalize(),c.push(p.x,p.y,p.z),_.copy(g)}for(let y=0;y<=e;y++){let b=n+y*h*s,M=Math.sin(b),w=Math.cos(b);for(let S=0;S<=t.length-1;S++){f.x=t[S].x*M,f.y=t[S].y,f.z=t[S].x*w,o.push(f.x,f.y,f.z),d.x=y/e,d.y=S/(t.length-1),l.push(d.x,d.y);let v=c[3*S+0]*M,T=c[3*S+1],I=c[3*S+0]*w;u.push(v,T,I)}}for(let y=0;y<e;y++)for(let b=0;b<t.length-1;b++){let M=b+y*t.length,w=M,S=M+t.length,v=M+t.length+1,T=M+1;r.push(w,S,T),r.push(v,T,S)}this.setIndex(r),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(l,2)),this.setAttribute("normal",new Qt(u,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class i extends $e{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),c=Math.floor(s),u=l+1,h=c+1,f=t/l,d=e/c,p=[],g=[],_=[],m=[];for(let x=0;x<h;x++){let y=x*d-o;for(let b=0;b<u;b++){let M=b*f-r;g.push(M,-y,0),_.push(0,0,1),m.push(b/l),m.push(1-x/c)}}for(let x=0;x<c;x++)for(let y=0;y<l;y++){let b=y+u*x,M=y+u*(x+1),w=y+1+u*(x+1),S=y+1+u*x;p.push(b,M,S),p.push(M,w,S)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var vr=class i extends $e{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+l,Math.PI),u=0,h=[],f=new U,d=new U,p=[],g=[],_=[],m=[];for(let x=0;x<=n;x++){let y=[],b=x/n,M=o+b*l,w=t*Math.cos(M),S=Math.sqrt(t*t-w*w),v=0;x===0&&o===0?v=.5/e:x===n&&c===Math.PI&&(v=-.5/e);for(let T=0;T<=e;T++){let I=T/e,R=s+I*r;f.x=-S*Math.cos(R),f.y=w,f.z=S*Math.sin(R),g.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),m.push(I+v,1-b),y.push(u++)}h.push(y)}for(let x=0;x<n;x++)for(let y=0;y<e;y++){let b=h[x][y+1],M=h[x][y],w=h[x+1][y],S=h[x+1][y+1];(x!==0||o>0)&&p.push(b,M,S),(x!==n-1||c<Math.PI)&&p.push(M,w,S)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},la=class i extends ia{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var ca=class i extends $e{constructor(t=new ra(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let l=new U,c=new U,u=new Rt,h=new U,f=[],d=[],p=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new Qt(f,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(p,2));function _(){for(let b=0;b<e;b++)m(b);m(r===!1?e:0),y(),x()}function m(b){h=t.getPointAt(b/e,h);let M=o.normals[b],w=o.binormals[b];for(let S=0;S<=s;S++){let v=S/s*Math.PI*2,T=Math.sin(v),I=-Math.cos(v);c.x=I*M.x+T*w.x,c.y=I*M.y+T*w.y,c.z=I*M.z+T*w.z,c.normalize(),d.push(c.x,c.y,c.z),l.x=h.x+n*c.x,l.y=h.y+n*c.y,l.z=h.z+n*c.z,f.push(l.x,l.y,l.z)}}function x(){for(let b=1;b<=e;b++)for(let M=1;M<=s;M++){let w=(s+1)*(b-1)+(M-1),S=(s+1)*b+(M-1),v=(s+1)*b+M,T=(s+1)*(b-1)+M;g.push(w,S,T),g.push(S,v,T)}}function y(){for(let b=0;b<=e;b++)for(let M=0;M<=s;M++)u.x=b/e,u.y=M/s,p.push(u.x,u.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Wp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function zs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(ku(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(ku(s[0])){let r=[];for(let o=0,l=s.length;o<l;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function An(i){let t={};for(let e=0;e<i.length;e++){let n=zs(i[e]);for(let s in n)t[s]=n[s]}return t}function ku(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function qp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Mh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ge.workingColorSpace}var Df={clone:zs,merge:An},Xp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pn=class extends os{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xp,this.fragmentShader=Yp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=qp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Ht().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Te().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[n].value=new xe().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends Pn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},xn=class extends os{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new Rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ti,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ha=class extends xn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Rt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return ce(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Qn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var _r=class extends os{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=_f,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends os{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function oo(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var hs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},zo=class extends hs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zc,endingEnd:zc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],c=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case kc:r=t,l=2*e-n;break;case Gc:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(c===void 0)switch(this.getSettings_().endingEnd){case kc:o=t,c=2*n-e;break;case Gc:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let u=(n-e)*.5,h=this.valueSize;this._weightPrev=u/(e-l),this._weightNext=u/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,h=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,x=-d*m+2*d*_-d*g,y=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,b=(-1-p)*m+(1.5+p)*_+.5*g,M=p*m-p*_;for(let w=0;w!==l;++w)r[w]=x*o[h+w]+y*o[u+w]+b*o[c+w]+M*o[f+w];return r}},ko=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,h=(n-e)/(s-e),f=1-h;for(let d=0;d!==l;++d)r[d]=o[u+d]*f+o[c+d]*h;return r}},Go=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vo=class extends hs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=t*l,u=c-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(n-e)/(s-e),_=1-g;for(let m=0;m!==l;++m)r[m]=o[u+m]*_+o[c+m]*g;return r}let d=l*2,p=t-1;for(let g=0;g!==l;++g){let _=o[u+g],m=o[c+g],x=p*d+g*2,y=f[x],b=f[x+1],M=t*d+g*2,w=h[M],S=h[M+1],v=Jp(n,e,y,w,s);r[g]=Nf(v,_,b,S,m)}return r}};function Nf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Zp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Jp(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let l=Nf(r,t,e,n,s)-i;if(Math.abs(l)<1e-10)break;let c=Zp(r,t,e,n,s);if(Math.abs(c)<1e-10)break;r=Math.max(0,Math.min(1,r-l/c))}return r}var Hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),oo(t.settings)&&(n.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Zr:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case uo:e=this.InterpolantFactoryMethodSmooth;break;case Oc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Zr;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return uo;case this.InterpolantFactoryMethodBezier:return Oc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;oo(this.settings)&&(Gu(this.settings.inTangents,t),Gu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;oo(this.settings)&&(Vu(this.settings.inTangents,t),Vu(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let c=n[l];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(o!==null&&o>c){Jt("KeyframeTrack: Out of order keys.",this,l,c,o),t=!1;break}o=c}if(s!==void 0&&dp(s))for(let l=0,c=s.length;l!==c;++l){let u=s[l];if(isNaN(u)){Jt("KeyframeTrack: Value is not a valid number.",this,l,u),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===uo,r=t.length-1,o=1;for(let l=1;l<r;++l){let c=!1,u=t[l],h=t[l+1];if(u!==h&&(l!==1||u!==t[0]))if(s)c=!0;else{let f=l*n,d=f-n,p=f+n;for(let g=0;g!==n;++g){let _=e[f+g];if(_!==e[d+g]||_!==e[p+g]){c=!0;break}}}if(c){if(l!==o){t[o]=t[l];let f=l*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[f+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,c=o*n,u=0;u!==n;++u)e[c+u]=e[l+u];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,oo(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Gu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Vu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Hn.prototype.ValueTypeName="";Hn.prototype.TimeBufferType=Float32Array;Hn.prototype.ValueBufferType=Float32Array;Hn.prototype.DefaultInterpolation=bo;var us=class extends Hn{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=Zr;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Ho.prototype.ValueTypeName="color";var Wo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="number";var qo=class extends hs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,c=(n-e)/(s-e),u=t*l;for(let h=u+l;u!==h;u+=4)Ve.slerpFlat(r,0,o,u-l,o,u,c);return r}},ua=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};ua.prototype.ValueTypeName="quaternion";ua.prototype.InterpolantFactoryMethodSmooth=void 0;var fs=class extends Hn{constructor(t,e,n){super(t,e,n)}};fs.prototype.ValueTypeName="string";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=Zr;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Hn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="vector";var po={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Hu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Hu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Hu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Yo=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,c,u=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return u.push(h,f),this},this.removeHandler=function(h){let f=u.indexOf(h);return f!==-1&&u.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=u.length;f<d;f+=2){let p=u[f],g=u[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Uf=new Yo,yr=class{constructor(t){this.manager=t!==void 0?t:Uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};yr.DEFAULT_MATERIAL_NAME="__DEFAULT";var nr=new WeakMap,Zo=class extends yr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=po.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let f=nr.get(o);f===void 0&&(f=[],nr.set(o,f)),f.push({onLoad:e,onError:s})}return o}let l=lr("img");function c(){h(),e&&e(this);let f=nr.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}nr.delete(this),r.manager.itemEnd(t)}function u(f){h(),s&&s(f),po.remove(`image:${t}`);let d=nr.get(this)||[];for(let p=0;p<d.length;p++){let g=d[p];g.onError&&g.onError(f)}nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){l.removeEventListener("load",c,!1),l.removeEventListener("error",u,!1)}return l.addEventListener("load",c,!1),l.addEventListener("error",u,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(l.crossOrigin=this.crossOrigin),po.add(`image:${t}`,l),r.manager.itemStart(t),l.fetchPriority=this.priority,l.src=t,l}};var Mr=class extends yr{constructor(t){super(t)}load(t,e,n,s){let r=new wn,o=new Zo(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(l){r.image=l,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},Jo=class extends Vn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Bc=new xe,Wu=new U,qu=new U,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Rt(512,512),this.mapType=Ln,this.map=null,this.mapPass=null,this.matrix=new xe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cs,this._frameExtents=new Rt(1,1),this._viewportCount=1,this._viewports=[new Te(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Wu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Wu),qu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(qu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Bc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Bc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,l=s?s.w/r.y:1,c=s?s.x/r.x:0,u=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*l,0,.5*l+u,0,0,.5,.5,0,0,0,1),e.multiply(Bc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},lo=new U,co=new Ve,Ai=new U,fa=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new xe,this.projectionMatrix=new xe,this.projectionMatrixInverse=new xe,this.coordinateSystem=Kn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(lo,co,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Ai.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(lo,co,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(lo,co,Ai.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ss=new U,Xu=new Rt,Yu=new Rt,Cn=class extends fa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wo*2*Math.atan(Math.tan(uc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ss.x,ss.y).multiplyScalar(-t/ss.z),ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ss.x,ss.y).multiplyScalar(-t/ss.z)}getViewSize(t,e){return this.getViewBounds(t,Xu,Yu),e.subVectors(Yu,Xu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,u=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/u,s*=o.width/c,n*=o.height/u}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Is=class extends fa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=u*this.view.offsetX,o=r+u*this.view.width,l-=h*this.view.offsetY,c=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Vc=class extends $o{constructor(){super(new Is(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ls=class extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vn.DEFAULT_UP),this.updateMatrix(),this.target=new Vn,this.shadow=new Vc}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ri=class extends $e{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var ir=-90,sr=1,Sr=class extends Vn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(ir,sr,t,e);s.layers=this.layers,this.add(s);let r=new Cn(ir,sr,t,e);r.layers=this.layers,this.add(r);let o=new Cn(ir,sr,t,e);o.layers=this.layers,this.add(o);let l=new Cn(ir,sr,t,e);l.layers=this.layers,this.add(l);let c=new Cn(ir,sr,t,e);c.layers=this.layers,this.add(c);let u=new Cn(ir,sr,t,e);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,c]=e;for(let u of e)this.remove(u);if(t===Kn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let u of e)this.add(u),u.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,c,u,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),n.texture.mipmapsAutoUpdate=_,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,d,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ko=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sh="\\[\\]\\.:\\/",$p=new RegExp("["+Sh+"]","g"),bh="[^"+Sh+"]",Kp="[^"+Sh.replace("\\.","")+"]",Qp=/((?:WC+[\/:])*)/.source.replace("WC",bh),jp=/(WCOD+)?/.source.replace("WCOD",Kp),tm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),nm=new RegExp("^"+Qp+jp+tm+em+"$"),im=["material","materials","bones","map"],ho=["__proto__","constructor","prototype"],Hc=class{constructor(t,e,n){let s=n||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},De=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($p,"")}static parseTrackName(t){let e=nm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);im.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let c=n(l.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(ho.includes(n)||ho.includes(e.objectIndex)||ho.includes(s)||ho.includes(r)){Jt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let u=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===u){u=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(u!==void 0){if(t[u]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[u]}}let o=t[s];if(o===void 0){let u=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){Jt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Hc;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Q_=new Float32Array(1);var Ch=class Ch{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};Ch.prototype.isMatrix2=!0;var Wc=Ch;function wh(i,t,e,n){let s=sm(n);switch(e){case hh:return i*t;case il:return i*t/s.components*s.byteLength;case sl:return i*t/s.components*s.byteLength;case ps:return i*t*2/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case uh:return i*t*3/s.components*s.byteLength;case cn:return i*t*4/s.components*s.byteLength;case Ar:return i*t*4/s.components*s.byteLength;case ma:case ga:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xa:case va:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ol:case cl:return Math.max(i,16)*Math.max(t,8)/4;case al:case ll:return Math.max(i,8)*Math.max(t,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fl:case _a:case ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case _l:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case bl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case El:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Pl:case Il:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dl:case Nl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ya:case Ul:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sm(i){switch(i){case Ln:case oh:return{byteLength:1,components:1};case Tr:case pa:case Dn:return{byteLength:2,components:1};case el:case nl:return{byteLength:2,components:4};case Mi:case tl:case Ke:return{byteLength:4,components:1};case lh:case ch:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function id(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fm(i){let t=new WeakMap;function e(c,u){let h=c.array,f=c.usage,d=h.byteLength,p=i.createBuffer();i.bindBuffer(u,p),i.bufferData(u,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=i.HALF_FLOAT;else if(h instanceof Uint16Array)g=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=i.SHORT;else if(h instanceof Uint32Array)g=i.UNSIGNED_INT;else if(h instanceof Int32Array)g=i.INT;else if(h instanceof Int8Array)g=i.BYTE;else if(h instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:p,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:d}}function n(c,u,h){let f=u.array,d=u.updateRanges;if(i.bindBuffer(h,c),d.length===0)i.bufferSubData(h,0,f);else{d.sort(s);let p=0;for(let g=1;g<d.length;g++){let _=d[p],m=d[g];m.start<=_.start+_.count+1?_.count=Math.max(_.count,m.start+m.count-_.start):(++p,d[p]=m)}d.length=p+1;for(let g=0,_=d.length;g<_;g++){let m=d[g];i.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(c,u){return c.start-u.start}function r(c){return c.isInterleavedBufferAttribute&&(c=c.data),t.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=t.get(c);u&&(i.deleteBuffer(u.buffer),t.delete(c))}function l(c,u){if(c.isInterleavedBufferAttribute&&(c=c.data),c.isGLBufferAttribute){let f=t.get(c);(!f||f.version<c.version)&&t.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}let h=t.get(c);if(h===void 0)t.set(c,e(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,c,u),h.version=c.version}}return{get:r,remove:o,update:l}}var dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,mm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,vm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,_m=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,ym=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mm=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Sm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Am=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Em=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Cm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Fm=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Bm=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Om=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,km=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Wm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Ym=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Jm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$m=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Km=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,t0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,e0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,n0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,i0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,s0=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,r0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,a0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,o0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,l0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,c0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,h0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,u0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,f0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,d0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,p0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,m0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,g0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,x0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,v0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,_0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,y0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,M0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,S0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,b0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,T0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,A0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,R0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,C0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,I0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,L0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,U0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,F0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,B0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,O0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,k0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,G0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,V0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,W0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,X0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Z0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,J0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,K0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Q0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,j0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,tg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,eg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ng=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,sg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,rg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ag=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,og=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,cg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ug=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dg=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,_g=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,yg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Mg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Sg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,bg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Tg=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ag=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Eg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ig=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Dg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ng=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ug=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Bg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Og=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,kg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Gg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Hg=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Wg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ae={alphahash_fragment:dm,alphahash_pars_fragment:pm,alphamap_fragment:mm,alphamap_pars_fragment:gm,alphatest_fragment:xm,alphatest_pars_fragment:vm,aomap_fragment:_m,aomap_pars_fragment:ym,batching_pars_vertex:Mm,batching_vertex:Sm,begin_vertex:bm,beginnormal_vertex:wm,bsdfs:Tm,iridescence_fragment:Am,bumpmap_pars_fragment:Em,clipping_planes_fragment:Rm,clipping_planes_pars_fragment:Cm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Im,color_fragment:Lm,color_pars_fragment:Dm,color_pars_vertex:Nm,color_vertex:Um,common:Fm,defaultnormal_vertex:Bm,displacementmap_pars_vertex:Om,displacementmap_vertex:zm,emissivemap_fragment:km,emissivemap_pars_fragment:Gm,colorspace_fragment:Vm,colorspace_pars_fragment:Hm,envmap_fragment:Wm,envmap_common_pars_fragment:qm,envmap_pars_fragment:Xm,envmap_pars_vertex:Ym,envmap_physical_pars_fragment:s0,envmap_vertex:Zm,fog_vertex:Jm,fog_pars_vertex:$m,fog_fragment:Km,fog_pars_fragment:Qm,gradientmap_pars_fragment:jm,lightmap_pars_fragment:t0,lights_lambert_fragment:e0,lights_lambert_pars_fragment:n0,lights_pars_begin:i0,lights_toon_fragment:r0,lights_toon_pars_fragment:a0,lights_phong_fragment:o0,lights_phong_pars_fragment:l0,lights_physical_fragment:c0,lights_physical_pars_fragment:h0,lights_fragment_begin:u0,lights_fragment_maps:f0,lights_fragment_end:d0,lightprobes_pars_fragment:p0,logdepthbuf_fragment:m0,logdepthbuf_pars_fragment:g0,logdepthbuf_pars_vertex:x0,logdepthbuf_vertex:v0,map_fragment:_0,map_pars_fragment:y0,map_particle_fragment:M0,map_particle_pars_fragment:S0,metalnessmap_fragment:b0,metalnessmap_pars_fragment:w0,morphinstance_vertex:T0,morphcolor_vertex:A0,morphnormal_vertex:E0,morphtarget_pars_vertex:R0,morphtarget_vertex:C0,normal_fragment_begin:P0,normal_fragment_maps:I0,normal_pars_fragment:L0,normal_pars_vertex:D0,normal_vertex:N0,normalmap_pars_fragment:U0,clearcoat_normal_fragment_begin:F0,clearcoat_normal_fragment_maps:B0,clearcoat_pars_fragment:O0,iridescence_pars_fragment:z0,opaque_fragment:k0,packing:G0,premultiplied_alpha_fragment:V0,project_vertex:H0,dithering_fragment:W0,dithering_pars_fragment:q0,roughnessmap_fragment:X0,roughnessmap_pars_fragment:Y0,shadowmap_pars_fragment:Z0,shadowmap_pars_vertex:J0,shadowmap_vertex:$0,shadowmask_pars_fragment:K0,skinbase_vertex:Q0,skinning_pars_vertex:j0,skinning_vertex:tg,skinnormal_vertex:eg,specularmap_fragment:ng,specularmap_pars_fragment:ig,tonemapping_fragment:sg,tonemapping_pars_fragment:rg,transmission_fragment:ag,transmission_pars_fragment:og,uv_pars_fragment:lg,uv_pars_vertex:cg,uv_vertex:hg,worldpos_vertex:ug,background_vert:fg,background_frag:dg,backgroundCube_vert:pg,backgroundCube_frag:mg,cube_vert:gg,cube_frag:xg,depth_vert:vg,depth_frag:_g,distance_vert:yg,distance_frag:Mg,equirect_vert:Sg,equirect_frag:bg,linedashed_vert:wg,linedashed_frag:Tg,meshbasic_vert:Ag,meshbasic_frag:Eg,meshlambert_vert:Rg,meshlambert_frag:Cg,meshmatcap_vert:Pg,meshmatcap_frag:Ig,meshnormal_vert:Lg,meshnormal_frag:Dg,meshphong_vert:Ng,meshphong_frag:Ug,meshphysical_vert:Fg,meshphysical_frag:Bg,meshtoon_vert:Og,meshtoon_frag:zg,points_vert:kg,points_frag:Gg,shadow_vert:Vg,shadow_frag:Hg,sprite_vert:Wg,sprite_frag:qg},wa=class extends en{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new ta(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new yi(5,5,5),r=new Pn({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:vn,blending:Ns});r.uniforms.tEquirect.value=e;let o=new ie(s,r),l=e.minFilter;return e.minFilter===Bs&&(e.minFilter=gn),new Sr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},kl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new ie(new yi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Yi||t.mapping===ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ff(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ff(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Gl(i,t,e){return new wa(i,{minFilter:Bs,generateMipmaps:t,type:Dn,colorSpace:Ps,depthBuffer:e})}function Cr(i,t,e){return new Pn({name:i,uniforms:t,vertexShader:ae.cube_vert,fragmentShader:e,side:vn,blending:Ns,depthTest:!1,depthWrite:!1})}function Ff(i){return Cr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Bf(i){return Cr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Xg=256,Of=256,Yg=512,Lh=class{constructor(t){this._cubeMapGenerator=new kl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Bl(6/r),16),Xg),l=Math.min(2*o,Of),c=2/l,u=2/o,h=Math.max(Math.sqrt(Math.max(r*r-u*u/3-c*c/6,0)),.25*u);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Gl(o,!1,!1),n.texture.minFilter=gn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Zg());let d=this._blurMaterial.uniforms;return d.envMap.value=f.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(f.width/l),d.sourceSize.value=l,d.radius.value=o>16?Math.ceil(4*h/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Yi||t.mapping===ds?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Bl(s),Of),Yg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Gl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Zg(){return Cr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Ui={basic:{uniforms:An([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:An([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ht(0)},envMapIntensity:{value:1}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:An([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:An([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:An([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new Ht(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:An([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:An([At.points,At.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:An([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:An([At.common,At.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:An([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:An([At.sprite,At.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distance:{uniforms:An([At.common,At.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distance_vert,fragmentShader:ae.distance_frag},shadow:{uniforms:An([At.lights,At.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};Ui.physical={uniforms:An([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var Ol={r:0,b:0,g:0},Jg=new xe,sd=new ee;sd.set(-1,0,0,0,1,0,0,0,1);function $g(i,t,e,n,s,r){let o=new Ht(0),l=s===!0?0:1,c,u,h=null,f=0,d=null,p=new WeakMap,g=null;function _(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){let v=S.mapping;(v===Yi||v===ds||v===Fs||v===da)&&w.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=m(w):S=t.get(S)}return S}function m(w){let S=w.background,v=p.get(w);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},p.set(w,v));let T=w.backgroundBlurriness;if(v.texture!==S||v.version!==S.pmremVersion||v.blurriness!==T){let I=S.image;if(!(I&&(S.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new Lh(i)),v.renderTarget=g.fromTexture(S,T,v.renderTarget),v.texture!==S&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),S.addEventListener("dispose",v.onTextureDispose),v.texture=S),v.version=S.pmremVersion,v.blurriness=T}return v.renderTarget.texture}function x(w){let S=!1,v=_(w);v===null?b(o,l):v&&v.isColor&&(b(v,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(w,S){let v=_(S);v&&v.isCubeTexture?(u===void 0&&(u=new ie(new yi(1,1,1),new Pn({name:"BackgroundCubeMaterial",uniforms:zs(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:vn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(sd),u.material.toneMapped=ge.getTransfer(v.colorSpace)!==we,(h!==v||f!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new ie(new si(2,2),new Pn({name:"BackgroundMaterial",uniforms:zs(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=ge.getTransfer(v.colorSpace)!==we,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=v,f=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function b(w,S){w.getRGB(Ol,Mh(i)),e.buffers.color.setClear(Ol.r,Ol.g,Ol.b,S,r)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),l=S,b(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,b(o,l)},render:x,addToRenderList:y,dispose:M}}function Kg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(D,O,F,V,Z){let j=!1,X=f(D,V,F,O);r!==X&&(r=X,u(r.object)),j=p(D,V,F,Z),j&&g(D,V,F,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(j||o)&&(o=!1,M(D,O,F,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function c(){return i.createVertexArray()}function u(D){return i.bindVertexArray(D)}function h(D){return i.deleteVertexArray(D)}function f(D,O,F,V){let Z=V.wireframe===!0,j=n[O.id];j===void 0&&(j={},n[O.id]=j);let X=D.isInstancedMesh===!0?D.id:0,it=j[X];it===void 0&&(it={},j[X]=it);let J=it[F.id];J===void 0&&(J={},it[F.id]=J);let rt=J[Z];return rt===void 0&&(rt=d(c()),J[Z]=rt),rt}function d(D){let O=[],F=[],V=[];for(let Z=0;Z<e;Z++)O[Z]=0,F[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:F,attributeDivisors:V,object:D,attributes:{},index:null}}function p(D,O,F,V){let Z=r.attributes,j=O.attributes,X=0,it=F.getAttributes();for(let J in it)if(it[J].location>=0){let St=Z[J],Pt=j[J];if(Pt===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(Pt=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(Pt=D.instanceColor)),St===void 0||St.attribute!==Pt||Pt&&St.data!==Pt.data)return!0;X++}return r.attributesNum!==X||r.index!==V}function g(D,O,F,V){let Z={},j=O.attributes,X=0,it=F.getAttributes();for(let J in it)if(it[J].location>=0){let St=j[J];St===void 0&&(J==="instanceMatrix"&&D.instanceMatrix&&(St=D.instanceMatrix),J==="instanceColor"&&D.instanceColor&&(St=D.instanceColor));let Pt={};Pt.attribute=St,St&&St.data&&(Pt.data=St.data),Z[J]=Pt,X++}r.attributes=Z,r.attributesNum=X,r.index=V}function _(){let D=r.newAttributes;for(let O=0,F=D.length;O<F;O++)D[O]=0}function m(D){x(D,0)}function x(D,O){let F=r.newAttributes,V=r.enabledAttributes,Z=r.attributeDivisors;F[D]=1,V[D]===0&&(i.enableVertexAttribArray(D),V[D]=1),Z[D]!==O&&(i.vertexAttribDivisor(D,O),Z[D]=O)}function y(){let D=r.newAttributes,O=r.enabledAttributes;for(let F=0,V=O.length;F<V;F++)O[F]!==D[F]&&(i.disableVertexAttribArray(F),O[F]=0)}function b(D,O,F,V,Z,j,X){X===!0?i.vertexAttribIPointer(D,O,F,Z,j):i.vertexAttribPointer(D,O,F,V,Z,j)}function M(D,O,F,V){_();let Z=V.attributes,j=F.getAttributes(),X=O.defaultAttributeValues;for(let it in j){let J=j[it];if(J.location>=0){let rt=Z[it];if(rt===void 0&&(it==="instanceMatrix"&&D.instanceMatrix&&(rt=D.instanceMatrix),it==="instanceColor"&&D.instanceColor&&(rt=D.instanceColor)),rt!==void 0){let St=rt.normalized,Pt=rt.itemSize,ht=t.get(rt);if(ht===void 0)continue;let q=ht.buffer,ut=ht.type,dt=ht.bytesPerElement,Q=ut===i.INT||ut===i.UNSIGNED_INT||rt.gpuType===tl;if(rt.isInterleavedBufferAttribute){let at=rt.data,Nt=at.isInterleavedBuffer===!0?at.stride:at.itemSize,fe=rt.offset;if(at.isInstancedInterleavedBuffer||at.isInstancedBufferAttribute){for(let zt=0;zt<J.locationSize;zt++)x(J.location+zt,at.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let zt=0;zt<J.locationSize;zt++)m(J.location+zt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let zt=0;zt<J.locationSize;zt++)b(J.location+zt,Pt/J.locationSize,ut,St,Nt*dt,(fe+Pt/J.locationSize*zt)*dt,Q)}else{if(rt.isInstancedBufferAttribute){for(let at=0;at<J.locationSize;at++)x(J.location+at,rt.meshPerAttribute);D.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let at=0;at<J.locationSize;at++)m(J.location+at);i.bindBuffer(i.ARRAY_BUFFER,q);for(let at=0;at<J.locationSize;at++)b(J.location+at,Pt/J.locationSize,ut,St,Pt*dt,Pt/J.locationSize*at*dt,Q)}}else if(X!==void 0){let St=X[it];if(St!==void 0)switch(St.length){case 2:i.vertexAttrib2fv(J.location,St);break;case 3:i.vertexAttrib3fv(J.location,St);break;case 4:i.vertexAttrib4fv(J.location,St);break;default:i.vertexAttrib1fv(J.location,St)}}}}y()}function w(){I();for(let D in n){let O=n[D];for(let F in O){let V=O[F];for(let Z in V){let j=V[Z];for(let X in j)h(j[X].object),delete j[X];delete V[Z]}}delete n[D]}}function S(D){if(n[D.id]===void 0)return;let O=n[D.id];for(let F in O){let V=O[F];for(let Z in V){let j=V[Z];for(let X in j)h(j[X].object),delete j[X];delete V[Z]}}delete n[D.id]}function v(D){for(let O in n){let F=n[O];for(let V in F){let Z=F[V];if(Z[D.id]===void 0)continue;let j=Z[D.id];for(let X in j)h(j[X].object),delete j[X];delete Z[D.id]}}}function T(D){for(let O in n){let F=n[O],V=D.isInstancedMesh===!0?D.id:0,Z=F[V];if(Z!==void 0){for(let j in Z){let X=Z[j];for(let it in X)h(X[it].object),delete X[it];delete Z[j]}delete F[V],Object.keys(F).length===0&&delete n[O]}}}function I(){R(),o=!0,r!==s&&(r=s,u(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:I,resetDefaultState:R,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:y}}function Qg(i,t,e){let n;function s(c){n=c}function r(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,h){h!==0&&(i.drawArraysInstanced(n,c,u,h),e.update(u,n,h))}function l(c,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let d=0;for(let p=0;p<h;p++)d+=u[p];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l}function jg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(v){return!(v!==cn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(v){let T=v===Dn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Ln&&v!==Ke&&!T&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=e.precision!==void 0?e.precision:"highp",h=c(u);h!==u&&($t("WebGLRenderer:",u,"not supported, using",h,"instead."),u=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),w=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:l,precision:u,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:x,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:M,maxSamples:w,samples:S}}function tx(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _i,l=new ee,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||s;return s=d,n=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,p){let g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,x=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?h(null):u();else{let y=r?0:n,b=y*4,M=x.clippingState||null;c.value=M,M=h(g,d,b,p);for(let w=0;w!==b;++w)M[w]=e[w];x.clippingState=M,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function u(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,p,g){let _=f!==null?f.length:0,m=null;if(_!==0){if(m=c.value,g!==!0||m===null){let x=p+_*4,y=d.matrixWorldInverse;l.getNormalMatrix(y),(m===null||m.length<x)&&(m=new Float32Array(x));for(let b=0,M=p;b!==_;++b,M+=4)o.copy(f[b]).applyMatrix4(y,l),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}var zf=256,ex=3,nx=20,rd=256,ad=16,ix=3,sx=new U,rx=new Ht,Rr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new kl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=sx}=r,c=this._renderer;this._setSize(o);let u=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=c.autoClear,d=c.autoClearColor,p=c.autoClearDepth,g=c.autoClearStencil,_=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,_===null&&(t.background=c.getClearColor(rx));let m=new Sr(n,s,h);return m.position.copy(l),m.update(c,t),c.autoClear=f,c.autoClearColor=d,c.autoClearDepth=p,c.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(u,e)),this._applyPMREM(u),u}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(zf,Bl(t))}_fromTexture(t,e){t.mapping===Yi||t.mapping===ds?this._setSize(t.image.length===0?zf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Gl(t,!1,!1),n=Math.log2(t)-ex;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Gl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=ax(),this._integrationMaterial=ox());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/ad);for(let o=0;o<=n;o++){let l=i.lodToRoughness(o,n);if(o>n-ix)r.roughness.value=l,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(rd*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=c,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=lx());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function ax(){return Cr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ox(){return Cr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:ad}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function lx(){return Cr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nx}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function cx(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,p=!1){return d==null?null:p?o(d):r(d)}function r(d){if(d&&d.isTexture){let p=d.mapping;if(p===Fs||p===da)if(t.has(d)){let g=t.get(d).texture;return l(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new wa(g.height);return _.fromEquirectangularTexture(i,d),t.set(d,_),d.addEventListener("dispose",u),l(_.texture,d.mapping)}else return null}}return d}function o(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let p=d.mapping,g=p===Fs||p===da,_=p===Yi||p===ds;if(g||_){let m=e.get(d),x=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==x)return n===null&&(n=new Rr(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&c(y)?(n===null&&(n=new Rr(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function l(d,p){return p===Fs?d.mapping=Yi:p===da&&(d.mapping=ds),d}function c(d){let p=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&p++;return p===g}function u(d){let p=d.target;p.removeEventListener("dispose",u);let g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(d){let p=d.target;p.removeEventListener("dispose",h);let g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function hx(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Qn("WebGLRenderer: "+n+" extension not supported."),s}}}function ux(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function l(g){c(g.target)}function c(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",l),delete s[g.id],o.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function u(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",l),s[_.id]=new WeakRef(_),o.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let m in _)t.update(_[m],i.ARRAY_BUFFER)}function f(g){let _=g.index,m=g.attributes.position,x=0;if(m===void 0)return;let y=_!==null?_.count:m.count-1,b=m.count>=65535?dr:fr,M=new b(Math.ceil(y/3)*6,1),w=M.array;if(_!==null){let v=_.array;x=_.version;for(let T=0,I=0;T<y;T+=3){let R=v[T+0],D=v[T+1],O=v[T+2];w[I++]=R,w[I++]=D,w[I++]=D,w[I++]=O,w[I++]=O,w[I++]=R}}else{x=m.version;for(let v=0,T=0;v<y;v+=3){let I=v+0,R=v+1,D=v+2;w[T++]=I,w[T++]=R,w[T++]=R,w[T++]=D,w[T++]=D,w[T++]=I}}M.version=x;let S=r.get(g);S&&t.remove(S),r.set(g,M)}function d(g){let _=r.get(g);if(_){let m=g.index;m!==null&&_.version<m.version&&f(g)}else f(g);return r.get(g)}function p(){for(let g in s){let _=s[g].deref();_!==void 0&&c(_)}}return{get:u,update:h,getWireframeAttribute:d,dispose:p}}function fx(i,t,e){let n;function s(f){n=f}let r,o;function l(f){r=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,r,f*o),e.update(d,n,1)}function u(f,d,p){p!==0&&(i.drawElementsInstanced(n,d,r,f*o,p),e.update(d,n,p))}function h(f,d,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,p);let _=0;for(let m=0;m<p;m++)_+=d[m];e.update(_,n,1)}this.setMode=s,this.setIndex=l,this.render=c,this.renderInstances=u,this.renderMultiDraw=h}function dx(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function px(i,t,e){let n=new WeakMap,s=new Te;function r(o,l,c){let u=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==f){let I=function(){v.dispose(),n.delete(l),l.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,g=l.morphAttributes.normal!==void 0,_=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],x=l.morphAttributes.normal||[],y=l.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),_===!0&&(b=3);let M=l.attributes.position.count*b,w=1;M>t.maxTextureSize&&(w=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let S=new Float32Array(M*w*4*f),v=new $r(S,M,w,f);v.type=Ke,v.needsUpdate=!0;let T=b*4;for(let R=0;R<f;R++){let D=m[R],O=x[R],F=y[R],V=M*w*4*R;for(let Z=0;Z<D.count;Z++){let j=Z*T;p===!0&&(s.fromBufferAttribute(D,Z),S[V+j+0]=s.x,S[V+j+1]=s.y,S[V+j+2]=s.z,S[V+j+3]=0),g===!0&&(s.fromBufferAttribute(O,Z),S[V+j+4]=s.x,S[V+j+5]=s.y,S[V+j+6]=s.z,S[V+j+7]=0),_===!0&&(s.fromBufferAttribute(F,Z),S[V+j+8]=s.x,S[V+j+9]=s.y,S[V+j+10]=s.z,S[V+j+11]=F.itemSize===4?s.w:1)}}d={count:f,texture:v,size:new Rt(M,w)},n.set(l,d),l.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let _=0;_<u.length;_++)p+=u[_];let g=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",u)}c.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function mx(i,t,e,n,s){let r=new WeakMap;function o(u){let h=s.render.frame,f=u.geometry,d=t.get(u,f);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),u.isInstancedMesh&&(u.hasEventListener("dispose",c)===!1&&u.addEventListener("dispose",c),r.get(u)!==h&&(e.update(u.instanceMatrix,i.ARRAY_BUFFER),u.instanceColor!==null&&e.update(u.instanceColor,i.ARRAY_BUFFER),r.set(u,h))),u.isSkinnedMesh){let p=u.skeleton;r.get(p)!==h&&(p.update(),r.set(p,h))}return d}function l(){r=new WeakMap}function c(u){let h=u.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:l}}var gx={[Qc]:"LINEAR_TONE_MAPPING",[jc]:"REINHARD_TONE_MAPPING",[th]:"CINEON_TONE_MAPPING",[eh]:"ACES_FILMIC_TONE_MAPPING",[ih]:"AGX_TONE_MAPPING",[sh]:"NEUTRAL_TONE_MAPPING",[nh]:"CUSTOM_TONE_MAPPING"};function xx(i,t,e,n,s,r){let o=new en(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,u=null,h=new $e;h.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Qt([0,2,0,0,2,0],2));let f=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ie(h,f),p=new Is(-1,1,1,-1,0,1),g=null,_=null,m=!1,x,y=null,b=[],M=!1,w=performance.now();this.setSize=function(S,v){o.setSize(S,v),l!==null&&l.setSize(S,v),c!==null&&c.setSize(S,v);for(let T=0;T<b.length;T++){let I=b[T];I.setSize&&I.setSize(S,v)}},this.setEffects=function(S){b=S,M=b.length>0&&b[0].isRenderPass===!0;let v=o.width,T=o.height;b.length>0&&l===null&&(l=new en(v,T,{type:Dn,depthBuffer:!1,stencilBuffer:!1}),c=new en(v,T,{type:Dn,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(R=>R.needsDepthTexture===!0);I!==(o.depthTexture!==null)&&(I===!0&&u===null&&(u=new Xi(v,T),r===!0&&(u.format=Di,u.type=Os)),o.dispose(),o.depthTexture=I?u:null,o.resolveDepthBuffer=I,o.storeMultisampledDepthBuffer=I);for(let R=0;R<b.length;R++){let D=b[R];D.setSize&&D.setSize(v,T),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(u)}},this.begin=function(S,v){if(m||S.toneMapping===ai&&b.length===0)return!1;if(y=v,v!==null){let T=v.width,I=v.height;(o.width!==T||o.height!==I)&&this.setSize(T,I)}return M===!1&&S.setRenderTarget(o),x=S.toneMapping,S.toneMapping=ai,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=x,m=!0;let v=performance.now(),T=(v-w)/1e3;w=v;let I=o,R=l;for(let D=0;D<b.length;D++){let O=b[D];O.enabled!==!1&&(O.render(S,R,I,T),O.needsSwap!==!1&&(I=R,R=R===l?c:l))}if(g!==S.outputColorSpace||_!==S.toneMapping){g=S.outputColorSpace,_=S.toneMapping,f.defines={},ge.getTransfer(g)===we&&(f.defines.SRGB_TRANSFER="");let D=gx[_];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=I.texture,S.setRenderTarget(y),S.render(d,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u!==null&&u.dispose(),h.dispose(),f.dispose()}}var od=new wn,ld=new Xi(1,1),cd=new ea(1),hd=new $r,ud=new Eo,fd=new ta,kf=[],Gf=[],Vf=new Float32Array(16),Hf=new Float32Array(9),Wf=new Float32Array(4);function Pr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=kf[s];if(r===void 0&&(r=new Float32Array(s),kf[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function sn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function rn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hl(i,t){let e=Gf[t];e===void 0&&(e=new Int32Array(t),Gf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function _x(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2fv(this.addr,t),rn(e,t)}}function yx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(sn(e,t))return;i.uniform3fv(this.addr,t),rn(e,t)}}function Mx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4fv(this.addr,t),rn(e,t)}}function Sx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Wf.set(n),i.uniformMatrix2fv(this.addr,!1,Wf),rn(e,n)}}function bx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Hf.set(n),i.uniformMatrix3fv(this.addr,!1,Hf),rn(e,n)}}function wx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(sn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),rn(e,t)}else{if(sn(e,n))return;Vf.set(n),i.uniformMatrix4fv(this.addr,!1,Vf),rn(e,n)}}function Tx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Ax(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2iv(this.addr,t),rn(e,t)}}function Ex(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3iv(this.addr,t),rn(e,t)}}function Rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4iv(this.addr,t),rn(e,t)}}function Cx(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Px(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(sn(e,t))return;i.uniform2uiv(this.addr,t),rn(e,t)}}function Ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(sn(e,t))return;i.uniform3uiv(this.addr,t),rn(e,t)}}function Lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(sn(e,t))return;i.uniform4uiv(this.addr,t),rn(e,t)}}function Wl(i){return i.version===0&&(i.compareFunction=mh,i.needsUpdate=!0),i}function Dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Wl(ld):r=od,e.setTexture2D(t||r,s)}function Nx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ud,s)}function Ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Wl(cd):r=fd,e.setTextureCube(t||r,s)}function Fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||hd,s)}function Bx(i){switch(i){case 5126:return vx;case 35664:return _x;case 35665:return yx;case 35666:return Mx;case 35674:return Sx;case 35675:return bx;case 35676:return wx;case 5124:case 35670:return Tx;case 35667:case 35671:return Ax;case 35668:case 35672:return Ex;case 35669:case 35673:return Rx;case 5125:return Cx;case 36294:return Px;case 36295:return Ix;case 36296:return Lx;case 35678:case 36198:case 36298:case 36306:case 35682:return Dx;case 35679:case 36299:case 36307:return Nx;case 35680:case 36300:case 36308:case 36293:return Ux;case 36289:case 36303:case 36311:case 36292:return Fx}}function Ox(i,t){i.uniform1fv(this.addr,t)}function zx(i,t){let e=Pr(t,this.size,2);i.uniform2fv(this.addr,e)}function kx(i,t){let e=Pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Gx(i,t){let e=Pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Vx(i,t){let e=Pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Hx(i,t){let e=Pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Wx(i,t){let e=Pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function qx(i,t){i.uniform1iv(this.addr,t)}function Xx(i,t){i.uniform2iv(this.addr,t)}function Yx(i,t){i.uniform3iv(this.addr,t)}function Zx(i,t){i.uniform4iv(this.addr,t)}function Jx(i,t){i.uniform1uiv(this.addr,t)}function $x(i,t){i.uniform2uiv(this.addr,t)}function Kx(i,t){i.uniform3uiv(this.addr,t)}function Qx(i,t){i.uniform4uiv(this.addr,t)}function jx(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Wl(ld):o=od;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||o,r[l])}function tv(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ud,r[o])}function ev(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Wl(cd):o=fd;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||o,r[l])}function nv(i,t,e){let n=this.cache,s=t.length,r=Hl(e,s);sn(n,r)||(i.uniform1iv(this.addr,r),rn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||hd,r[o])}function iv(i){switch(i){case 5126:return Ox;case 35664:return zx;case 35665:return kx;case 35666:return Gx;case 35674:return Vx;case 35675:return Hx;case 35676:return Wx;case 5124:case 35670:return qx;case 35667:case 35671:return Xx;case 35668:case 35672:return Yx;case 35669:case 35673:return Zx;case 5125:return Jx;case 36294:return $x;case 36295:return Kx;case 36296:return Qx;case 35678:case 36198:case 36298:case 36306:case 35682:return jx;case 35679:case 36299:case 36307:return tv;case 35680:case 36300:case 36308:case 36293:return ev;case 36289:case 36303:case 36311:case 36292:return nv}}var Dh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Bx(e.type)}},Nh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=iv(e.type)}},Uh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},Ph=/(\w+)(\])?(\[|\.)?/g;function qf(i,t){i.seq.push(t),i.map[t.id]=t}function sv(i,t,e){let n=i.name,s=n.length;for(Ph.lastIndex=0;;){let r=Ph.exec(n),o=Ph.lastIndex,l=r[1],c=r[2]==="]",u=r[3];if(c&&(l=l|0),u===void 0||u==="["&&o+2===s){qf(e,u===void 0?new Dh(l,i,t):new Nh(l,i,t));break}else{let f=e.map[l];f===void 0&&(f=new Uh(l),qf(e,f)),e=f}}}var Er=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let l=t.getActiveUniform(e,o),c=t.getUniformLocation(e,l.name);sv(l,c,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],c=n[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Xf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var rv=37297,av=0;function ov(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Yf=new ee;function lv(i){ge._getMatrix(Yf,ge.workingColorSpace,i);let t=`mat3( ${Yf.elements.map(e=>e.toFixed(4))} )`;switch(ge.getTransfer(i)){case Jr:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Zf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ov(i.getShaderSource(t),l)}else return r}function cv(i,t){let e=lv(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hv={[Qc]:"Linear",[jc]:"Reinhard",[th]:"Cineon",[eh]:"ACESFilmic",[ih]:"AgX",[sh]:"Neutral",[nh]:"Custom"};function uv(i,t){let e=hv[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zl=new U;function fv(){ge.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),t=zl.y.toFixed(4),e=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ba).join(`
`)}function pv(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function mv(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function ba(i){return i!==""}function Jf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function $f(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var gv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fh(i){return i.replace(gv,xv)}function xv(i,t){let e=ae[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Fh(e)}var vv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kf(i){return i.replace(vv,_v)}function _v(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Qf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var yv={[Ds]:"SHADOWMAP_TYPE_PCF",[br]:"SHADOWMAP_TYPE_VSM"};function Mv(i){return yv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Sv={[ds]:"ENVMAP_MODE_REFRACTION"};function bv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Sv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wv={[Kc]:"ENVMAP_BLENDING_MULTIPLY",[gf]:"ENVMAP_BLENDING_MIX",[xf]:"ENVMAP_BLENDING_ADD"};function Tv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wv[i.combine]||"ENVMAP_BLENDING_NONE"}function Av(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,c=Mv(e),u=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bv(e),f=Tv(e),d=dv(e),p=pv(r),g=s.createProgram(),_,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(ba).join(`
`),m.length>0&&(m+=`
`)):(_=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ba).join(`
`),m=[Qf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ai?"#define TONE_MAPPING":"",e.toneMapping!==ai?ae.tonemapping_pars_fragment:"",e.toneMapping!==ai?uv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,cv("linearToOutputTexel",e.outputColorSpace),fv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ba).join(`
`)),o=Fh(o),o=Jf(o,e),o=$f(o,e),l=Fh(l),l=Jf(l,e),l=$f(l,e),o=Kf(o),l=Kf(l),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",e.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=x+_+o,b=x+m+l,M=Xf(s,s.VERTEX_SHADER,y),w=Xf(s,s.FRAGMENT_SHADER,b);s.attachShader(g,M),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function S(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",O=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(w)||"",V=D.trim(),Z=O.trim(),j=F.trim(),X=!0,it=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,M,w);else{let J=Zf(s,M,"vertex"),rt=Zf(s,w,"fragment");Jt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+J+`
`+rt)}else V!==""?$t("WebGLProgram: Program Info Log:",V):(Z===""||j==="")&&(it=!1);it&&(R.diagnostics={runnable:X,programLog:V,vertexShader:{log:Z,prefix:_},fragmentShader:{log:j,prefix:m}})}s.deleteShader(M),s.deleteShader(w),v=new Er(s,g),T=mv(s,g)}let v;this.getUniforms=function(){return v===void 0&&S(this),v};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,rv)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=av++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=M,this.fragmentShader=w,this}var Ev=0,Bh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Oh(t),e.set(t,n)),n}},Oh=class{constructor(t){this.id=Ev++,this.code=t,this.usedTimes=0}};function Rv(i){return i===ps||i===_a||i===ya}function Cv(i,t,e,n,s,r){let o=new Kr,l=new Bh,c=new Set,u=[],h=new Map,f=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(v){return c.add(v),v===0?"uv":`uv${v}`}function g(v,T,I,R,D,O){let F=R.fog,V=D.geometry,Z=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,j=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,X=t.get(v.envMap||Z,j),it=d[v.type],J=n.precision;v.precision!==null&&(J=n.getMaxPrecision(v.precision),J!==v.precision&&$t("WebGLProgram.getParameters:",v.precision,"not supported, using",J,"instead."));let rt=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,St=rt!==void 0?rt.length:0,Pt=0;V.morphAttributes.position!==void 0&&(Pt=1),V.morphAttributes.normal!==void 0&&(Pt=2),V.morphAttributes.color!==void 0&&(Pt=3);let ht,q,ut,dt;if(it){let wt=Ui[it];ht=wt.vertexShader,q=wt.fragmentShader}else{ht=v.vertexShader,q=v.fragmentShader;let wt=l.getVertexShaderStage(v),le=l.getFragmentShaderStage(v);l.update(v,wt,le),ut=wt.id,dt=le.id}let Q=i.getRenderTarget(),at=i.state.buffers.depth.getReversed(),Nt=D.isInstancedMesh===!0,fe=D.isBatchedMesh===!0,zt=!!v.map,te=!!v.matcap,he=!!X,Wt=he&&X.isPMREMTexture===!0,be=!!v.aoMap,Ae=!!v.lightMap,fn=!!v.bumpMap&&v.wireframe===!1,Ue=!!v.normalMap,ui=!!v.displacementMap,dn=!!v.emissiveMap,zn=!!v.metalnessMap,Yn=!!v.roughnessMap,Zn=v.anisotropy>0,z=v.clearcoat>0,Jn=v.diffuseRoughness>0,Fe=v.dispersion>0,Be=v.retroreflectivity>0,gt=v.iridescence>0,je=v.sheen>0,Yt=v.transmission>0,ne=Zn&&!!v.anisotropyMap,C=z&&!!v.clearcoatMap,A=z&&!!v.clearcoatNormalMap,H=z&&!!v.clearcoatRoughnessMap,ot=Jn&&!!v.diffuseRoughnessMap,st=gt&&!!v.iridescenceMap,pt=gt&&!!v.iridescenceThicknessMap,xt=je&&!!v.sheenColorMap,et=je&&!!v.sheenRoughnessMap,nt=!!v.specularMap,mt=!!v.specularColorMap,Ut=!!v.specularIntensityMap,N=Yt&&!!v.transmissionMap,tt=Yt&&!!v.thicknessMap,lt=!!v.gradientMap,ft=!!v.alphaMap,Mt=v.alphaTest>0,bt=!!v.alphaHash,Zt=!!v.extensions,ct=ai;v.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(ct=i.toneMapping);let oe=Wt?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Vt={shaderID:it,shaderType:v.type,shaderName:v.name,vertexShader:ht,fragmentShader:q,defines:v.defines,customVertexShaderID:ut,customFragmentShaderID:dt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:J,batching:fe,batchingColor:fe&&D._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&D.instanceColor!==null,instancingMorph:Nt&&D.morphTexture!==null,outputColorSpace:Q===null?i.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:ge.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:te,envMap:he,envMapMode:he&&X.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?oe.length-1:null,envMapSize:Wt?oe[0].width:null,aoMap:be,lightMap:Ae,bumpMap:fn,normalMap:Ue,displacementMap:ui,emissiveMap:dn,normalMapObjectSpace:Ue&&v.normalMapType===yf,normalMapTangentSpace:Ue&&v.normalMapType===Fl,packedNormalMap:Ue&&v.normalMapType===Fl&&Rv(v.normalMap.format),metalnessMap:zn,roughnessMap:Yn,anisotropy:Zn,anisotropyMap:ne,clearcoat:z,clearcoatMap:C,clearcoatNormalMap:A,clearcoatRoughnessMap:H,diffuseRoughness:Jn,diffuseRoughnessMap:ot,dispersion:Fe,retroreflection:Be,iridescence:gt,iridescenceMap:st,iridescenceThicknessMap:pt,sheen:je,sheenColorMap:xt,sheenRoughnessMap:et,specularMap:nt,specularColorMap:mt,specularIntensityMap:Ut,transmission:Yt,transmissionMap:N,thicknessMap:tt,gradientMap:lt,opaque:v.transparent===!1&&v.blending===wr&&v.alphaToCoverage===!1,alphaMap:ft,alphaTest:Mt,alphaHash:bt,combine:v.combine,mapUv:zt&&p(v.map.channel),aoMapUv:be&&p(v.aoMap.channel),lightMapUv:Ae&&p(v.lightMap.channel),bumpMapUv:fn&&p(v.bumpMap.channel),normalMapUv:Ue&&p(v.normalMap.channel),displacementMapUv:ui&&p(v.displacementMap.channel),emissiveMapUv:dn&&p(v.emissiveMap.channel),metalnessMapUv:zn&&p(v.metalnessMap.channel),roughnessMapUv:Yn&&p(v.roughnessMap.channel),anisotropyMapUv:ne&&p(v.anisotropyMap.channel),clearcoatMapUv:C&&p(v.clearcoatMap.channel),clearcoatNormalMapUv:A&&p(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:H&&p(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(v.diffuseRoughnessMap.channel),iridescenceMapUv:st&&p(v.iridescenceMap.channel),iridescenceThicknessMapUv:pt&&p(v.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&p(v.sheenColorMap.channel),sheenRoughnessMapUv:et&&p(v.sheenRoughnessMap.channel),specularMapUv:nt&&p(v.specularMap.channel),specularColorMapUv:mt&&p(v.specularColorMap.channel),specularIntensityMapUv:Ut&&p(v.specularIntensityMap.channel),transmissionMapUv:N&&p(v.transmissionMap.channel),thicknessMapUv:tt&&p(v.thicknessMap.channel),alphaMapUv:ft&&p(v.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Ue||Zn),vertexNormals:!!V.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(zt||ft),fog:!!F,useFog:v.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||V.attributes.normal===void 0&&Ue===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:at,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Pt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ct,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&ge.getTransfer(v.map.colorSpace)===we,decodeVideoTextureEmissive:dn&&v.emissiveMap.isVideoTexture===!0&&ge.getTransfer(v.emissiveMap.colorSpace)===we,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===nn,flipSided:v.side===vn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Zt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&v.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Vt.vertexUv1s=c.has(1),Vt.vertexUv2s=c.has(2),Vt.vertexUv3s=c.has(3),c.clear(),Vt}function _(v){let T=[];if(v.shaderID?T.push(v.shaderID):(T.push(v.customVertexShaderID),T.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)T.push(I),T.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(m(T,v),x(T,v)),T.push(v.customProgramCacheKey),T.join()}function m(v,T){v.push(T.precision),v.push(T.outputColorSpace),v.push(T.envMapMode),v.push(T.envMapPMREM),v.push(T.envMapMaxLod),v.push(T.envMapSize),v.push(T.mapUv),v.push(T.alphaMapUv),v.push(T.lightMapUv),v.push(T.aoMapUv),v.push(T.bumpMapUv),v.push(T.normalMapUv),v.push(T.displacementMapUv),v.push(T.emissiveMapUv),v.push(T.metalnessMapUv),v.push(T.roughnessMapUv),v.push(T.anisotropyMapUv),v.push(T.clearcoatMapUv),v.push(T.clearcoatNormalMapUv),v.push(T.clearcoatRoughnessMapUv),v.push(T.diffuseRoughnessMapUv),v.push(T.iridescenceMapUv),v.push(T.iridescenceThicknessMapUv),v.push(T.sheenColorMapUv),v.push(T.sheenRoughnessMapUv),v.push(T.specularMapUv),v.push(T.specularColorMapUv),v.push(T.specularIntensityMapUv),v.push(T.transmissionMapUv),v.push(T.thicknessMapUv),v.push(T.combine),v.push(T.fogExp2),v.push(T.sizeAttenuation),v.push(T.morphTargetsCount),v.push(T.numSunLights),v.push(T.numDirLights),v.push(T.numPointLights),v.push(T.numSpotLights),v.push(T.numSpotLightMaps),v.push(T.numHemiLights),v.push(T.numRectAreaLights),v.push(T.numSunLightShadows),v.push(T.numDirLightShadows),v.push(T.numPointLightShadows),v.push(T.numSpotLightShadows),v.push(T.numSpotLightShadowsWithMaps),v.push(T.numLightProbeGrids),v.push(T.shadowMapType),v.push(T.toneMapping),v.push(T.numClippingPlanes),v.push(T.numClipIntersection),v.push(T.depthPacking)}function x(v,T){o.disableAll(),T.instancing&&o.enable(0),T.instancingColor&&o.enable(1),T.instancingMorph&&o.enable(2),T.matcap&&o.enable(3),T.envMap&&o.enable(4),T.normalMapObjectSpace&&o.enable(5),T.normalMapTangentSpace&&o.enable(6),T.clearcoat&&o.enable(7),T.iridescence&&o.enable(8),T.alphaTest&&o.enable(9),T.vertexColors&&o.enable(10),T.vertexAlphas&&o.enable(11),T.vertexUv1s&&o.enable(12),T.vertexUv2s&&o.enable(13),T.vertexUv3s&&o.enable(14),T.vertexTangents&&o.enable(15),T.anisotropy&&o.enable(16),T.alphaHash&&o.enable(17),T.batching&&o.enable(18),T.dispersion&&o.enable(19),T.retroreflection&&o.enable(24),T.diffuseRoughness&&o.enable(25),T.batchingColor&&o.enable(20),T.gradientMap&&o.enable(21),T.packedNormalMap&&o.enable(22),T.vertexNormals&&o.enable(23),v.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.reversedDepthBuffer&&o.enable(4),T.skinning&&o.enable(5),T.morphTargets&&o.enable(6),T.morphNormals&&o.enable(7),T.morphColors&&o.enable(8),T.premultipliedAlpha&&o.enable(9),T.shadowMapEnabled&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.decodeVideoTextureEmissive&&o.enable(20),T.alphaToCoverage&&o.enable(21),T.numLightProbeGrids>0&&o.enable(22),T.hasPositionAttribute&&o.enable(23),v.push(o.mask)}function y(v){let T=d[v.type],I;if(T){let R=Ui[T];I=Df.clone(R.uniforms)}else I=v.uniforms;return I}function b(v,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new Av(i,T,v,s),u.push(I),h.set(T,I)),I}function M(v){if(--v.usedTimes===0){let T=u.indexOf(v);u[T]=u[u.length-1],u.pop(),h.delete(v.cacheKey),v.destroy()}}function w(v){l.remove(v)}function S(){l.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:b,releaseProgram:M,releaseShaderCache:w,programs:u,dispose:S}}function Pv(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,c){i.get(o)[l]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Iv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function jf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function l(d,p,g,_,m,x){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:p,material:g,materialVariant:o(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:x},i[t]=y):(y.id=d.id,y.object=d,y.geometry=p,y.material=g,y.materialVariant=o(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=m,y.group=x),t++,y}function c(d,p,g,_,m,x,y){y.reversedDepth===!0&&(m=-m);let b=l(d,p,g,_,m,x);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function u(d,p,g,_,m,x){let y=l(d,p,g,_,m,x);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,p){e.length>1&&e.sort(d||Iv),n.length>1&&n.sort(p||jf),s.length>1&&s.sort(p||jf)}function f(){for(let d=t,p=i.length;d<p;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:c,unshift:u,finish:f,sort:h}}function Lv(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Ht};break;case"SpotLight":e={position:new U,direction:new U,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function Nv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Uv=0;function Fv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Bv(i){let t=new Dv,e=Nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new U,r=new xe,o=new xe;function l(u){let h=0,f=0,d=0,p=0,g=0,_=0,m=0,x=0,y=0,b=0,M=0,w=0,S=0,v=0,T=0,I=0;u.sort(Fv);for(let D=0,O=u.length;D<O;D++){let F=u[D],V=F.color,Z=F.intensity,j=F.distance,X=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===ps?X=F.shadow.map.texture:X=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)h+=V.r*Z,f+=V.g*Z,d+=V.b*Z;else if(F.isSunLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,rt=e.get(F);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[g]=rt,n.sunShadowMap[g]=X;let St=J.getViewportCount();for(let Pt=0;Pt<St;Pt++)n.sunShadowMatrix[_+Pt]=J.getMatrix(Pt),n.sunShadowCascade[_+Pt]=J._cascadeData[Pt];_+=St,g++}n.sun[p]=it,p++}else if(F.isDirectionalLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let J=F.shadow,rt=e.get(F);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,n.directionalShadow[m]=rt,n.directionalShadowMap[m]=X,n.directionalShadowMatrix[m]=F.shadow.matrix,w++}n.directional[m]=it,m++}else if(F.isSpotLight){let it=t.get(F);it.position.setFromMatrixPosition(F.matrixWorld),it.color.copy(V).multiplyScalar(Z),it.distance=j,it.coneCos=Math.cos(F.angle),it.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),it.decay=F.decay,n.spot[y]=it;let J=F.shadow;if(F.map&&(n.spotLightMap[T]=F.map,T++,J.updateMatrices(F),F.castShadow&&I++),n.spotLightMatrix[y]=J.matrix,F.castShadow){let rt=e.get(F);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,n.spotShadow[y]=rt,n.spotShadowMap[y]=X,v++}y++}else if(F.isRectAreaLight){let it=t.get(F);it.color.copy(V).multiplyScalar(Z),it.halfWidth.set(F.width*.5,0,0),it.halfHeight.set(0,F.height*.5,0),n.rectArea[b]=it,b++}else if(F.isPointLight){let it=t.get(F);if(it.color.copy(F.color).multiplyScalar(F.intensity),it.distance=F.distance,it.decay=F.decay,F.castShadow){let J=F.shadow,rt=e.get(F);rt.shadowIntensity=J.intensity,rt.shadowBias=J.bias,rt.shadowNormalBias=J.normalBias,rt.shadowRadius=J.radius,rt.shadowMapSize=J.mapSize,rt.shadowCameraNear=J.camera.near,rt.shadowCameraFar=J.camera.far,n.pointShadow[x]=rt,n.pointShadowMap[x]=X,n.pointShadowMatrix[x]=F.shadow.matrix,S++}n.point[x]=it,x++}else if(F.isHemisphereLight){let it=t.get(F);it.skyColor.copy(F.color).multiplyScalar(Z),it.groundColor.copy(F.groundColor).multiplyScalar(Z),n.hemi[M]=it,M++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=At.LTC_FLOAT_1,n.rectAreaLTC2=At.LTC_FLOAT_2):(n.rectAreaLTC1=At.LTC_HALF_1,n.rectAreaLTC2=At.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;let R=n.hash;(R.sunLength!==p||R.directionalLength!==m||R.pointLength!==x||R.spotLength!==y||R.rectAreaLength!==b||R.hemiLength!==M||R.numSunShadows!==g||R.numDirectionalShadows!==w||R.numPointShadows!==S||R.numSpotShadows!==v||R.numSpotMaps!==T)&&(n.sun.length=p,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=x,n.hemi.length=M,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=w,n.directionalShadowMap.length=w,n.directionalShadowMatrix.length=w,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+T-I,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=I,R.sunLength=p,R.directionalLength=m,R.pointLength=x,R.spotLength=y,R.rectAreaLength=b,R.hemiLength=M,R.numSunShadows=g,R.numDirectionalShadows=w,R.numPointShadows=S,R.numSpotShadows=v,R.numSpotMaps=T,n.version=Uv++)}function c(u,h){let f=0,d=0,p=0,g=0,_=0,m=0,x=h.matrixWorldInverse;for(let y=0,b=u.length;y<b;y++){let M=u[y];if(M.isSunLight){let w=n.sun[f];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),f++}else if(M.isDirectionalLight){let w=n.directional[d];w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),d++}else if(M.isSpotLight){let w=n.spot[g];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),w.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(x),g++}else if(M.isRectAreaLight){let w=n.rectArea[_];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),o.identity(),r.copy(M.matrixWorld),r.premultiply(x),o.extractRotation(r),w.halfWidth.set(M.width*.5,0,0),w.halfHeight.set(0,M.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),_++}else if(M.isPointLight){let w=n.point[p];w.position.setFromMatrixPosition(M.matrixWorld),w.position.applyMatrix4(x),p++}else if(M.isHemisphereLight){let w=n.hemi[m];w.direction.setFromMatrixPosition(M.matrixWorld),w.direction.transformDirection(x),m++}}}return{setup:l,setupView:c,state:n}}function ed(i){let t=new Bv(i),e=[],n=[],s=[];function r(f){h.camera=f,e.length=0,n.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){n.push(f)}function c(){t.setup(e),s.sort((f,d)=>f.priority-d.priority||f.id-d.id)}function u(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:u,pushLight:o,pushShadow:l}}function Ov(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new ed(i),t.set(s,[l])):r>=o.length?(l=new ed(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Gv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Vv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],nd=new xe,Sa=new U,Ih=new U;function Hv(i,t,e){let n=new cs,s=new Rt,r=new Rt,o=new Te,l=new _r,c=new Oo,u={},h=e.maxTextureSize,f={[Li]:vn,[vn]:Li,[nn]:nn},d=new Pn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:zv,fragmentShader:kv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let g=new $e;g.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ds;let x=this.type;this.render=function(S,v,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===$u&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ds);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Ns),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let F=x!==this.type;F&&v.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=S.length;V<Z;V++){let j=S[V],X=j.shadow;if(X===void 0){$t("WebGLShadowMap:",j,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let it=X.getFrameExtents();s.multiply(it),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/it.x),s.x=r.x*it.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/it.y),s.y=r.y*it.y,X.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=J,X.map===null||F===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===br){if(j.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new en(s.x,s.y,{format:ps,type:Dn,minFilter:gn,magFilter:gn,generateMipmaps:!1}),X.map.texture.name=j.name+".shadowMap",X.map.depthTexture=new Xi(s.x,s.y,Ke),X.map.depthTexture.name=j.name+".shadowMapDepth",X.map.depthTexture.format=Ri,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ne,X.map.depthTexture.magFilter=Ne}else j.isPointLight?(X.map=new wa(s.x),X.map.depthTexture=new ea(s.x,Mi)):(X.map=new en(s.x,s.y),X.map.depthTexture=new Xi(s.x,s.y,Mi)),X.map.depthTexture.name=j.name+".shadowMap",X.map.depthTexture.format=Ri,this.type===Ds?(X.map.depthTexture.compareFunction=J?ph:dh,X.map.depthTexture.minFilter=gn,X.map.depthTexture.magFilter=gn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Ne,X.map.depthTexture.magFilter=Ne);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let rt=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();j.isPointLight!==!0&&X.updateMatrices(j,T);let St=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:T.layers;for(let Pt=0;Pt<rt;Pt++){let ht=X.getCamera(Pt);if(j.isPointLight){let q=X.camera,ut=X.matrix,dt=j.distance||q.far;dt!==q.far&&(q.far=dt,q.updateProjectionMatrix()),Sa.setFromMatrixPosition(j.matrixWorld),q.position.copy(Sa),Ih.copy(q.position),Ih.add(Gv[Pt]),q.up.copy(Vv[Pt]),q.lookAt(Ih),q.updateMatrixWorld(),ut.makeTranslation(-Sa.x,-Sa.y,-Sa.z),nd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),X._frustum.setFromProjectionMatrix(nd,q.coordinateSystem,q.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(X.map),i.clear());let q=X.getViewport(Pt);o.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),O.viewport(o)}n=X.getFrustum(Pt),M(v,T,ht,j,St,this.type)}X.isPointLightShadow!==!0&&this.type===br&&y(X,T),X.needsUpdate=!1}x=this.type,m.needsUpdate=!1,i.setRenderTarget(I,R,D)};function y(S,v){let T=t.update(_);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null?S.mapPass=new en(s.x,s.y,{format:ps,type:Dn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(v,null,T,d,_,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value.set(S.map.width,S.map.height),p.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(v,null,T,p,_,null)}function b(S,v,T,I){let R=null,D=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(D!==void 0)R=D;else if(R=T.isPointLight===!0?c:l,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let O=R.uuid,F=v.uuid,V=u[O];V===void 0&&(V={},u[O]=V);let Z=V[F];Z===void 0&&(Z=R.clone(),V[F]=Z,v.addEventListener("dispose",w)),R=Z}if(R.visible=v.visible,R.wireframe=v.wireframe,I===br?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:f[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let O=i.properties.get(R);O.light=T}return R}function M(S,v,T,I,R,D){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&D===br)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let V=t.update(S),Z=S.material;if(Array.isArray(Z)){let j=V.groups;for(let X=0,it=j.length;X<it;X++){let J=j[X],rt=Z[J.materialIndex];if(rt&&rt.visible){let St=b(S,rt,I,D);S.onBeforeShadow(i,S,v,T,V,St,J),i.renderBufferDirect(T,null,V,St,S,J),S.onAfterShadow(i,S,v,T,V,St,J)}}}else if(Z.visible){let j=b(S,Z,I,D);S.onBeforeShadow(i,S,v,T,V,j,null),i.renderBufferDirect(T,null,V,j,S,null),S.onAfterShadow(i,S,v,T,V,j,null)}}let F=S.children;for(let V=0,Z=F.length;V<Z;V++)M(F[V],v,T,I,R,D)}function w(S){S.target.removeEventListener("dispose",w);for(let T in u){let I=u[T],R=S.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Wv(i,t){function e(){let N=!1,tt=new Te,lt=null,ft=new Te(0,0,0,0);return{setMask:function(Mt){lt!==Mt&&!N&&(i.colorMask(Mt,Mt,Mt,Mt),lt=Mt)},setLocked:function(Mt){N=Mt},setClear:function(Mt,bt,Zt,ct,oe){oe===!0&&(Mt*=ct,bt*=ct,Zt*=ct),tt.set(Mt,bt,Zt,ct),ft.equals(tt)===!1&&(i.clearColor(Mt,bt,Zt,ct),ft.copy(tt))},reset:function(){N=!1,lt=null,ft.set(-1,0,0,0)}}}function n(){let N=!1,tt=!1,lt=null,ft=null,Mt=null;return{setReversed:function(bt){if(tt!==bt){let Zt=t.get("EXT_clip_control");bt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT),tt=bt;let ct=Mt;Mt=null,this.setClear(ct)}},getReversed:function(){return tt},setTest:function(bt){bt?at(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(bt){lt!==bt&&!N&&(i.depthMask(bt),lt=bt)},setFunc:function(bt){if(tt&&(bt=If[bt]),ft!==bt){switch(bt){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case xo:i.depthFunc(i.LESS);break;case ar:i.depthFunc(i.LEQUAL);break;case vo:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case yo:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=bt}},setLocked:function(bt){N=bt},setClear:function(bt){Mt!==bt&&(Mt=bt,tt&&(bt=1-bt),i.clearDepth(bt))},reset:function(){N=!1,lt=null,ft=null,Mt=null,tt=!1}}}function s(){let N=!1,tt=null,lt=null,ft=null,Mt=null,bt=null,Zt=null,ct=null,oe=null;return{setTest:function(Vt){N||(Vt?at(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Vt){tt!==Vt&&!N&&(i.stencilMask(Vt),tt=Vt)},setFunc:function(Vt,wt,le){(lt!==Vt||ft!==wt||Mt!==le)&&(i.stencilFunc(Vt,wt,le),lt=Vt,ft=wt,Mt=le)},setOp:function(Vt,wt,le){(bt!==Vt||Zt!==wt||ct!==le)&&(i.stencilOp(Vt,wt,le),bt=Vt,Zt=wt,ct=le)},setLocked:function(Vt){N=Vt},setClear:function(Vt){oe!==Vt&&(i.clearStencil(Vt),oe=Vt)},reset:function(){N=!1,tt=null,lt=null,ft=null,Mt=null,bt=null,Zt=null,ct=null,oe=null}}}let r=new e,o=new n,l=new s,c={},u=new WeakMap,h={},f={},d={},p=new WeakMap,g=[],_=null,m=!1,x=null,y=null,b=null,M=null,w=null,S=null,v=null,T=new Ht(0,0,0),I=0,R=!1,D=null,O=null,F=null,V=null,Z=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,it=0,J=i.getParameter(i.VERSION);J.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(J)[1]),X=it>=1):J.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(J)[1]),X=it>=2);let rt=null,St={},Pt=i.getParameter(i.SCISSOR_BOX),ht=i.getParameter(i.VIEWPORT),q=new Te().fromArray(Pt),ut=new Te().fromArray(ht);function dt(N,tt,lt,ft){let Mt=new Uint8Array(4),bt=i.createTexture();i.bindTexture(N,bt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<lt;Zt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(tt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return bt}let Q={};Q[i.TEXTURE_2D]=dt(i.TEXTURE_2D,i.TEXTURE_2D,1),Q[i.TEXTURE_CUBE_MAP]=dt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[i.TEXTURE_2D_ARRAY]=dt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Q[i.TEXTURE_3D]=dt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),at(i.DEPTH_TEST),o.setFunc(ar),Ue(!1),ui(qc),at(i.CULL_FACE),Ae(Ns);function at(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function Nt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function fe(N,tt){return N===i.FRAMEBUFFER?d[i.DRAW_FRAMEBUFFER]===tt&&d[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),d[i.DRAW_FRAMEBUFFER]=tt,d[i.READ_FRAMEBUFFER]=tt,!0):d[N]===tt?!1:(i.bindFramebuffer(N,tt),d[N]=tt,!0)}function zt(N){return N===i.FRAMEBUFFER&&(N=i.DRAW_FRAMEBUFFER),d[N]||null}function te(N,tt){let lt=g,ft=!1;if(N){lt=p.get(tt),lt===void 0&&(lt=[],p.set(tt,lt));let Mt=N.textures;if(lt.length!==Mt.length||lt[0]!==i.COLOR_ATTACHMENT0){for(let bt=0,Zt=Mt.length;bt<Zt;bt++)lt[bt]=i.COLOR_ATTACHMENT0+bt;lt.length=Mt.length,ft=!0}}else lt[0]!==i.BACK&&(lt[0]=i.BACK,ft=!0);ft&&i.drawBuffers(lt)}function he(N){return _!==N?(i.useProgram(N),_=N,!0):!1}let Wt={[Us]:i.FUNC_ADD,[Qu]:i.FUNC_SUBTRACT,[ju]:i.FUNC_REVERSE_SUBTRACT};Wt[tf]=i.MIN,Wt[ef]=i.MAX;let be={[nf]:i.ZERO,[sf]:i.ONE,[rf]:i.SRC_COLOR,[Jc]:i.SRC_ALPHA,[uf]:i.SRC_ALPHA_SATURATE,[cf]:i.DST_COLOR,[of]:i.DST_ALPHA,[af]:i.ONE_MINUS_SRC_COLOR,[$c]:i.ONE_MINUS_SRC_ALPHA,[hf]:i.ONE_MINUS_DST_COLOR,[lf]:i.ONE_MINUS_DST_ALPHA,[ff]:i.CONSTANT_COLOR,[df]:i.ONE_MINUS_CONSTANT_COLOR,[pf]:i.CONSTANT_ALPHA,[mf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ae(N,tt,lt,ft,Mt,bt,Zt,ct,oe,Vt){if(N===Ns){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(at(i.BLEND),m=!0),N!==Ku){if(N!==x||Vt!==R){if((y!==Us||w!==Us)&&(i.blendEquation(i.FUNC_ADD),y=Us,w=Us),Vt)switch(N){case wr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFunc(i.ONE,i.ONE);break;case Yc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",N);break}else switch(N){case wr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Yc:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zc:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",N);break}b=null,M=null,S=null,v=null,T.set(0,0,0),I=0,x=N,R=Vt}return}Mt=Mt||tt,bt=bt||lt,Zt=Zt||ft,(tt!==y||Mt!==w)&&(i.blendEquationSeparate(Wt[tt],Wt[Mt]),y=tt,w=Mt),(lt!==b||ft!==M||bt!==S||Zt!==v)&&(i.blendFuncSeparate(be[lt],be[ft],be[bt],be[Zt]),b=lt,M=ft,S=bt,v=Zt),(ct.equals(T)===!1||oe!==I)&&(i.blendColor(ct.r,ct.g,ct.b,oe),T.copy(ct),I=oe),x=N,R=!1}function fn(N,tt){N.side===nn?Nt(i.CULL_FACE):at(i.CULL_FACE);let lt=N.side===vn;tt&&(lt=!lt),Ue(lt),N.blending===wr&&N.transparent===!1?Ae(Ns):Ae(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),o.setFunc(N.depthFunc),o.setTest(N.depthTest),o.setMask(N.depthWrite),r.setMask(N.colorWrite);let ft=N.stencilWrite;l.setTest(ft),ft&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),zn(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?at(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ue(N){D!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),D=N)}function ui(N){N!==Zu?(at(i.CULL_FACE),N!==O&&(N===qc?i.cullFace(i.BACK):N===Ju?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),O=N}function dn(N){N!==F&&(X&&i.lineWidth(N),F=N)}function zn(N,tt,lt){N?(at(i.POLYGON_OFFSET_FILL),(V!==tt||Z!==lt)&&(V=tt,Z=lt,o.getReversed()&&(tt=-tt,lt=-lt),i.polygonOffset(tt,lt))):Nt(i.POLYGON_OFFSET_FILL)}function Yn(N){N?at(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function Zn(N){N===void 0&&(N=i.TEXTURE0+j-1),rt!==N&&(i.activeTexture(N),rt=N)}function z(N,tt,lt){lt===void 0&&(rt===null?lt=i.TEXTURE0+j-1:lt=rt);let ft=St[lt];ft===void 0&&(ft={type:void 0,texture:void 0},St[lt]=ft),(ft.type!==N||ft.texture!==tt)&&(rt!==lt&&(i.activeTexture(lt),rt=lt),i.bindTexture(N,tt||Q[N]),ft.type=N,ft.texture=tt)}function Jn(){let N=St[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Fe(){try{i.compressedTexImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Be(){try{i.compressedTexImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function gt(){try{i.texSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function je(){try{i.texSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function ne(){try{i.compressedTexSubImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function C(){try{i.texStorage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function A(){try{i.texStorage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function H(){try{i.texImage2D(...arguments)}catch(N){Jt("WebGLState:",N)}}function ot(){try{i.texImage3D(...arguments)}catch(N){Jt("WebGLState:",N)}}function st(N){return f[N]!==void 0?f[N]:i.getParameter(N)}function pt(N,tt){f[N]!==tt&&(i.pixelStorei(N,tt),f[N]=tt)}function xt(N){q.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),q.copy(N))}function et(N){ut.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),ut.copy(N))}function nt(N,tt){let lt=u.get(tt);lt===void 0&&(lt=new WeakMap,u.set(tt,lt));let ft=lt.get(N);ft===void 0&&(ft=i.getUniformBlockIndex(tt,N.name),i.uniformBlockBinding(tt,ft,ft),lt.set(N,ft))}function mt(N,tt,lt){let Mt=u.get(tt).get(N);c[Mt]!==lt&&(i.bindBufferBase(i.UNIFORM_BUFFER,Mt,lt),c[Mt]=lt)}function Ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},rt=null,St={},d={},c={},p=new WeakMap,g=[],_=null,m=!1,x=null,y=null,b=null,M=null,w=null,S=null,v=null,T=new Ht(0,0,0),I=0,R=!1,D=null,O=null,F=null,V=null,Z=null,q.set(0,0,i.canvas.width,i.canvas.height),ut.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:at,disable:Nt,bindFramebuffer:fe,getBoundFramebuffer:zt,drawBuffers:te,useProgram:he,setBlending:Ae,setMaterial:fn,setFlipSided:Ue,setCullFace:ui,setLineWidth:dn,setPolygonOffset:zn,setScissorTest:Yn,activeTexture:Zn,bindTexture:z,unbindTexture:Jn,compressedTexImage2D:Fe,compressedTexImage3D:Be,texImage2D:H,texImage3D:ot,pixelStorei:pt,getParameter:st,updateUBOMapping:nt,uniformBlockBinding:mt,texStorage2D:C,texStorage3D:A,texSubImage2D:gt,texSubImage3D:je,compressedTexSubImage2D:Yt,compressedTexSubImage3D:ne,scissor:xt,viewport:et,reset:Ut}}function qv(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Rt,h=new WeakMap,f=new Set,d,p=new WeakMap,g=new Set,_=new FinalizationRegistry(C=>g.delete(C)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(C,A){return m?new OffscreenCanvas(C,A):lr("canvas")}function y(C,A,H){let ot=1,st=ne(C);if((st.width>H||st.height>H)&&(ot=H/Math.max(st.width,st.height)),ot<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){let pt=Math.floor(ot*st.width),xt=Math.floor(ot*st.height);d===void 0&&(d=x(pt,xt));let et=A?x(pt,xt):d;return et.width=pt,et.height=xt,et.getContext("2d").drawImage(C,0,0,pt,xt),$t("WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+pt+"x"+xt+")."),et}else return"data"in C&&$t("WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),C;return C}function b(C){return C.type===Ke&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:C.generateMipmaps}function M(C){i.generateMipmap(C)}function w(C){return C.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?i.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(C,A,H,ot,st,pt=!1){if(C!==null){if(i[C]!==void 0)return i[C];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let xt;ot&&(xt=t.get("EXT_texture_norm16"),xt||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let et=A;if(A===i.RED&&(H===i.FLOAT&&(et=i.R32F),H===i.HALF_FLOAT&&(et=i.R16F),H===i.UNSIGNED_BYTE&&(et=i.R8),H===i.UNSIGNED_SHORT&&xt&&(et=xt.R16_EXT),H===i.SHORT&&xt&&(et=xt.R16_SNORM_EXT)),A===i.RED_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.R8UI),H===i.UNSIGNED_SHORT&&(et=i.R16UI),H===i.UNSIGNED_INT&&(et=i.R32UI),H===i.BYTE&&(et=i.R8I),H===i.SHORT&&(et=i.R16I),H===i.INT&&(et=i.R32I)),A===i.RG&&(H===i.FLOAT&&(et=i.RG32F),H===i.HALF_FLOAT&&(et=i.RG16F),H===i.UNSIGNED_BYTE&&(et=i.RG8),H===i.UNSIGNED_SHORT&&xt&&(et=xt.RG16_EXT),H===i.SHORT&&xt&&(et=xt.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RG8UI),H===i.UNSIGNED_SHORT&&(et=i.RG16UI),H===i.UNSIGNED_INT&&(et=i.RG32UI),H===i.BYTE&&(et=i.RG8I),H===i.SHORT&&(et=i.RG16I),H===i.INT&&(et=i.RG32I)),A===i.RGB_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGB8UI),H===i.UNSIGNED_SHORT&&(et=i.RGB16UI),H===i.UNSIGNED_INT&&(et=i.RGB32UI),H===i.BYTE&&(et=i.RGB8I),H===i.SHORT&&(et=i.RGB16I),H===i.INT&&(et=i.RGB32I)),A===i.RGBA_INTEGER&&(H===i.UNSIGNED_BYTE&&(et=i.RGBA8UI),H===i.UNSIGNED_SHORT&&(et=i.RGBA16UI),H===i.UNSIGNED_INT&&(et=i.RGBA32UI),H===i.BYTE&&(et=i.RGBA8I),H===i.SHORT&&(et=i.RGBA16I),H===i.INT&&(et=i.RGBA32I)),A===i.RGB&&(H===i.UNSIGNED_SHORT&&xt&&(et=xt.RGB16_EXT),H===i.SHORT&&xt&&(et=xt.RGB16_SNORM_EXT),H===i.UNSIGNED_INT_5_9_9_9_REV&&(et=i.RGB9_E5),H===i.UNSIGNED_INT_10F_11F_11F_REV&&(et=i.R11F_G11F_B10F)),A===i.RGBA){let nt=pt?Jr:ge.getTransfer(st);H===i.FLOAT&&(et=i.RGBA32F),H===i.HALF_FLOAT&&(et=i.RGBA16F),H===i.UNSIGNED_BYTE&&(et=nt===we?i.SRGB8_ALPHA8:i.RGBA8),H===i.UNSIGNED_SHORT&&xt&&(et=xt.RGBA16_EXT),H===i.SHORT&&xt&&(et=xt.RGBA16_SNORM_EXT),H===i.UNSIGNED_SHORT_4_4_4_4&&(et=i.RGBA4),H===i.UNSIGNED_SHORT_5_5_5_1&&(et=i.RGB5_A1)}return(et===i.R16F||et===i.R32F||et===i.RG16F||et===i.RG32F||et===i.RGBA16F||et===i.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function v(C,A){let H;return C?A===null||A===Mi||A===Os?H=i.DEPTH24_STENCIL8:A===Ke?H=i.DEPTH32F_STENCIL8:A===Tr&&(H=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Mi||A===Os?H=i.DEPTH_COMPONENT24:A===Ke?H=i.DEPTH_COMPONENT32F:A===Tr&&(H=i.DEPTH_COMPONENT16),H}function T(C,A){return b(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ne&&C.minFilter!==gn?Math.log2(Math.max(A.width,A.height))+1:C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?A.mipmaps.length:1}function I(C){let A=new WeakRef(C);n.get(C).__ref=A,g.add(A),_.register(C,A,A)}function R(C){let A=n.get(C).__ref;A!==void 0&&(g.delete(A),_.unregister(A))}function D(C){F(C.target)}function O(C){V(C.target)}function F(C){C.removeEventListener("dispose",D),R(C),j(C),C.isVideoTexture&&h.delete(C),C.isHTMLTexture&&f.delete(C)}function V(C){C.removeEventListener("dispose",O),R(C),it(C)}function Z(){for(let C of g){let A=C.deref();A!==void 0&&(A.isRenderTarget===!0?V(A):F(A))}g.clear(),f.clear()}function j(C){let A=n.get(C);if(A.__webglInit===void 0)return;let H=C.source,ot=p.get(H);if(ot){let st=ot[A.__cacheKey];st.usedTimes--,st.usedTimes===0&&X(C),Object.keys(ot).length===0&&p.delete(H)}n.remove(C)}function X(C){let A=n.get(C);i.deleteTexture(A.__webglTexture);let H=C.source,ot=p.get(H);delete ot[A.__cacheKey],o.memory.textures--}function it(C){let A=n.get(C);A.__depthDisposeCallback&&A.__depthDisposeCallback();let H=C.depthTexture;if(H&&H.renderTarget===C&&F(H),C.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(A.__webglFramebuffer[st]))for(let pt=0;pt<A.__webglFramebuffer[st].length;pt++)i.deleteFramebuffer(A.__webglFramebuffer[st][pt]);else i.deleteFramebuffer(A.__webglFramebuffer[st]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[st])}else{if(Array.isArray(A.__webglFramebuffer))for(let st=0;st<A.__webglFramebuffer.length;st++)i.deleteFramebuffer(A.__webglFramebuffer[st]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let st=0;st<A.__webglColorRenderbuffer.length;st++)A.__webglColorRenderbuffer[st]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[st]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let ot=C.textures;for(let st=0,pt=ot.length;st<pt;st++){let xt=n.get(ot[st]);xt.__webglTexture&&(i.deleteTexture(xt.__webglTexture),o.memory.textures--),n.remove(ot[st])}n.remove(C)}let J=0;function rt(){J=0}function St(){return J}function Pt(C){J=C}function ht(){let C=J;return C>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(C+1)+" texture units while this GPU supports only "+s.maxTextures),J+=1,C}function q(C){let A=[];return A.push(C.wrapS),A.push(C.wrapT),A.push(C.wrapR||0),A.push(C.magFilter),A.push(C.minFilter),A.push(C.anisotropy),A.push(C.internalFormat),A.push(C.format),A.push(C.type),A.push(C.generateMipmaps),A.push(C.mipmapsAutoUpdate),A.push(C.premultiplyAlpha),A.push(C.flipY),A.push(C.unpackAlignment),A.push(C.colorSpace),A.join()}function ut(C,A){let H=n.get(C);if(C.isVideoTexture&&je(C),C.isRenderTargetTexture===!1&&C.isExternalTexture!==!0&&C.version>0&&H.__version!==C.version){let ot=C.image;if(ot===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ae(H,C,A);return}}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,H.__webglTexture,i.TEXTURE0+A)}function dt(C,A){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ae(H,C,A);return}else C.isExternalTexture&&(H.__webglTexture=C.sourceTexture?C.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,H.__webglTexture,i.TEXTURE0+A)}function Q(C,A){let H=n.get(C);if(C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){Ae(H,C,A);return}e.bindTexture(i.TEXTURE_3D,H.__webglTexture,i.TEXTURE0+A)}function at(C,A){let H=n.get(C);if(C.version>0&&H.__version!==C.version){fn(H,C,A);return}e.bindTexture(i.TEXTURE_CUBE_MAP,H.__webglTexture,i.TEXTURE0+A)}let Nt={[qi]:i.REPEAT,[Ei]:i.CLAMP_TO_EDGE,[So]:i.MIRRORED_REPEAT},fe={[Ne]:i.NEAREST,[jo]:i.NEAREST_MIPMAP_NEAREST,[ah]:i.NEAREST_MIPMAP_LINEAR,[gn]:i.LINEAR,[vf]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},zt={[Sf]:i.NEVER,[mh]:i.ALWAYS,[bf]:i.LESS,[dh]:i.LEQUAL,[wf]:i.EQUAL,[ph]:i.GEQUAL,[Tf]:i.GREATER,[Af]:i.NOTEQUAL};function te(C,A){let H=A.magFilter,ot=A.minFilter;if(A.type===Ke&&A.format!==Ri&&A.format!==Di&&t.has("OES_texture_float_linear")===!1&&((H!==Ne||ot!==Ne&&ot!==jo)&&Qn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),H=Ne,ot=ot!==Ne&&ot!==gn&&A.mipmaps.length>0?jo:Ne),i.texParameteri(C,i.TEXTURE_WRAP_S,Nt[A.wrapS]),i.texParameteri(C,i.TEXTURE_WRAP_T,Nt[A.wrapT]),(C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY)&&i.texParameteri(C,i.TEXTURE_WRAP_R,Nt[A.wrapR]),i.texParameteri(C,i.TEXTURE_MAG_FILTER,fe[H]),i.texParameteri(C,i.TEXTURE_MIN_FILTER,fe[ot]),A.compareFunction&&(i.texParameteri(C,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(C,i.TEXTURE_COMPARE_FUNC,zt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Ne||A.minFilter!==ah&&A.minFilter!==Bs||A.type===Ke&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let st=t.get("EXT_texture_filter_anisotropic");i.texParameterf(C,st.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function he(C,A){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,A.addEventListener("dispose",D),I(A));let ot=A.source,st=p.get(ot);st===void 0&&(st={},p.set(ot,st));let pt=q(A);if(pt!==C.__cacheKey){st[pt]===void 0&&(st[pt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,H=!0),st[pt].usedTimes++;let xt=st[C.__cacheKey];xt!==void 0&&(st[C.__cacheKey].usedTimes--,xt.usedTimes===0&&X(A)),C.__cacheKey=pt,C.__webglTexture=st[pt].texture}return H}function Wt(C,A,H){return Math.floor(Math.floor(C/H)/A)}function be(C,A,H,ot){let pt=C.updateRanges;if(pt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,H,ot,A.data);else{pt.sort((Ut,N)=>Ut.start-N.start);let xt=0;for(let Ut=1;Ut<pt.length;Ut++){let N=pt[xt],tt=pt[Ut],lt=N.start+N.count,ft=Wt(tt.start,A.width,4),Mt=Wt(N.start,A.width,4);tt.start<=lt+1&&ft===Mt&&Wt(tt.start+tt.count-1,A.width,4)===ft?N.count=Math.max(N.count,tt.start+tt.count-N.start):(++xt,pt[xt]=tt)}pt.length=xt+1;let et=e.getParameter(i.UNPACK_ROW_LENGTH),nt=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let Ut=0,N=pt.length;Ut<N;Ut++){let tt=pt[Ut],lt=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),Mt=lt%A.width,bt=Math.floor(lt/A.width),Zt=ft,ct=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(i.UNPACK_SKIP_ROWS,bt),e.texSubImage2D(i.TEXTURE_2D,0,Mt,bt,Zt,ct,H,ot,A.data)}C.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,et),e.pixelStorei(i.UNPACK_SKIP_PIXELS,nt),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function Ae(C,A,H){let ot=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(ot=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(ot=i.TEXTURE_3D);let st=he(C,A),pt=A.source;e.bindTexture(ot,C.__webglTexture,i.TEXTURE0+H);let xt=n.get(pt);if(pt.version!==xt.__version||st===!0){if(e.activeTexture(i.TEXTURE0+H),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ct=ge.getPrimaries(ge.workingColorSpace),oe=A.colorSpace===oi?null:ge.getPrimaries(A.colorSpace),Vt=A.colorSpace===oi||ct===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt)}e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let nt=y(A.image,!1,s.maxTextureSize);nt=Yt(A,nt);let mt=r.convert(A.format,A.colorSpace),Ut=r.convert(A.type),N=S(A.internalFormat,mt,Ut,A.normalized,A.colorSpace,A.isVideoTexture);te(ot,A);let tt,lt=A.mipmaps,ft=A.isVideoTexture!==!0,Mt=xt.__version===void 0||st===!0,bt=pt.dataReady,Zt=T(A,nt);if(A.isDepthTexture)N=v(A.format===Di,A.type),Mt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,N,nt.width,nt.height):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,mt,Ut,null));else if(A.isDataTexture)if(lt.length>0){ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,lt[0].width,lt[0].height);for(let ct=0,oe=lt.length;ct<oe;ct++)tt=lt[ct],ft?bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Ut,tt.data):e.texImage2D(i.TEXTURE_2D,ct,N,tt.width,tt.height,0,mt,Ut,tt.data);A.generateMipmaps=!1}else ft?(Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,nt.width,nt.height),bt&&be(A,nt,mt,Ut)):e.texImage2D(i.TEXTURE_2D,0,N,nt.width,nt.height,0,mt,Ut,nt.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ft&&Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,lt[0].width,lt[0].height,nt.depth);for(let ct=0,oe=lt.length;ct<oe;ct++)if(tt=lt[ct],A.format!==cn)if(mt!==null)if(ft){if(bt)if(A.layerUpdates.size>0){let Vt=wh(tt.width,tt.height,A.format,A.type);for(let wt of A.layerUpdates){let le=tt.data.subarray(wt*Vt/tt.data.BYTES_PER_ELEMENT,(wt+1)*Vt/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,wt,tt.width,tt.height,1,mt,le)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,mt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ct,N,tt.width,tt.height,nt.depth,0,tt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?bt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,ct,0,0,0,tt.width,tt.height,nt.depth,mt,Ut,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,ct,N,tt.width,tt.height,nt.depth,0,mt,Ut,tt.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ft&&Mt&&e.texStorage2D(i.TEXTURE_2D,Zt,N,lt[0].width,lt[0].height);for(let ct=0,oe=lt.length;ct<oe;ct++)tt=lt[ct],A.format!==cn?mt!==null?ft?bt&&e.compressedTexSubImage2D(i.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,ct,N,tt.width,tt.height,0,tt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,tt.width,tt.height,mt,Ut,tt.data):e.texImage2D(i.TEXTURE_2D,ct,N,tt.width,tt.height,0,mt,Ut,tt.data)}else if(A.isDataArrayTexture)if(ft){if(Mt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Zt,N,nt.width,nt.height,nt.depth),bt)if(A.layerUpdates.size>0){let ct=wh(nt.width,nt.height,A.format,A.type);for(let oe of A.layerUpdates){let Vt=nt.data.subarray(oe*ct/nt.data.BYTES_PER_ELEMENT,(oe+1)*ct/nt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,oe,nt.width,nt.height,1,mt,Ut,Vt)}A.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ut,nt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,N,nt.width,nt.height,nt.depth,0,mt,Ut,nt.data);else if(A.isData3DTexture)ft?(Mt&&e.texStorage3D(i.TEXTURE_3D,Zt,N,nt.width,nt.height,nt.depth),bt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,nt.width,nt.height,nt.depth,mt,Ut,nt.data)):e.texImage3D(i.TEXTURE_3D,0,N,nt.width,nt.height,nt.depth,0,mt,Ut,nt.data);else if(A.isFramebufferTexture){if(Mt)if(ft)e.texStorage2D(i.TEXTURE_2D,Zt,N,nt.width,nt.height);else{let ct=nt.width,oe=nt.height;for(let Vt=0;Vt<Zt;Vt++)e.texImage2D(i.TEXTURE_2D,Vt,N,ct,oe,0,mt,Ut,null),ct>>=1,oe>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ct=i.canvas;if(ct.getAttribute("content")!=="drawable"&&ct.setAttribute("content","drawable"),nt.hasAttribute("drawable")||nt.setAttribute("drawable",""),nt.parentNode!==ct){ct.appendChild(nt),f.add(A),ct.onpaint=le=>{let Ze=le.changedElements;for(let di of f)Ze.includes(di.image)&&(di.needsUpdate=!0)},ct.requestPaint();return}let oe;try{oe=ct.getElementImageDefaultSize(nt)}catch(le){if(le.name!=="InvalidStateError")throw le;ct.requestPaint();return}let Vt=Math.ceil(oe.width),wt=Math.ceil(oe.height);if(Vt===0||wt===0)return;(Mt||C.__width!==Vt||C.__height!==wt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Vt,wt,0,i.RGBA,i.UNSIGNED_BYTE,null),C.__width=Vt,C.__height=wt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,nt,{width:Vt,height:wt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(lt.length>0){if(ft&&Mt){let ct=ne(lt[0]);e.texStorage2D(i.TEXTURE_2D,Zt,N,ct.width,ct.height)}for(let ct=0,oe=lt.length;ct<oe;ct++)tt=lt[ct],ft?bt&&e.texSubImage2D(i.TEXTURE_2D,ct,0,0,mt,Ut,tt):e.texImage2D(i.TEXTURE_2D,ct,N,mt,Ut,tt);A.generateMipmaps=!1}else if(ft){if(Mt){let ct=ne(nt);e.texStorage2D(i.TEXTURE_2D,Zt,N,ct.width,ct.height)}bt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,Ut,nt)}else e.texImage2D(i.TEXTURE_2D,0,N,mt,Ut,nt);b(A)&&A.mipmapsAutoUpdate===!0&&M(ot),xt.__version=pt.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function fn(C,A,H){if(A.image.length!==6)return;let ot=he(C,A),st=A.source;e.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+H);let pt=n.get(st);if(st.version!==pt.__version||ot===!0){e.activeTexture(i.TEXTURE0+H);let xt=ge.getPrimaries(ge.workingColorSpace),et=A.colorSpace===oi?null:ge.getPrimaries(A.colorSpace),nt=A.colorSpace===oi||xt===et?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt);let mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Ut=A.image[0]&&A.image[0].isDataTexture,N=[];for(let wt=0;wt<6;wt++)!mt&&!Ut?N[wt]=y(A.image[wt],!0,s.maxCubemapSize):N[wt]=Ut?A.image[wt].image:A.image[wt],N[wt]=Yt(A,N[wt]);let tt=N[0],lt=r.convert(A.format,A.colorSpace),ft=r.convert(A.type),Mt=S(A.internalFormat,lt,ft,A.normalized,A.colorSpace),bt=A.isVideoTexture!==!0,Zt=pt.__version===void 0||ot===!0,ct=st.dataReady,oe=T(A,tt);te(i.TEXTURE_CUBE_MAP,A);let Vt;if(A.isDepthTexture){if(Mt=v(A.format===Di,A.type),Zt)if(bt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,Mt,tt.width,tt.height);else for(let wt=0;wt<6;wt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,tt.width,tt.height,0,lt,ft,null)}else if(mt){bt&&Zt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Mt,tt.width,tt.height);for(let wt=0;wt<6;wt++){Vt=N[wt].mipmaps;for(let le=0;le<Vt.length;le++){let Ze=Vt[le];A.format!==cn?lt!==null?bt?ct&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,0,0,Ze.width,Ze.height,lt,Ze.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,Mt,Ze.width,Ze.height,0,Ze.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,0,0,Ze.width,Ze.height,lt,ft,Ze.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le,Mt,Ze.width,Ze.height,0,lt,ft,Ze.data)}}}else{if(Vt=A.mipmaps,bt&&Zt){Vt.length>0&&oe++;let wt=ne(N[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,oe,Mt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(Ut){bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,N[wt].width,N[wt].height,lt,ft,N[wt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,N[wt].width,N[wt].height,0,lt,ft,N[wt].data);for(let le=0;le<Vt.length;le++){let di=Vt[le].image[wt].image;bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,0,0,di.width,di.height,lt,ft,di.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,Mt,di.width,di.height,0,lt,ft,di.data)}}else{bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,lt,ft,N[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,Mt,lt,ft,N[wt]);for(let le=0;le<Vt.length;le++){let Ze=Vt[le];bt?ct&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,0,0,lt,ft,Ze.image[wt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+wt,le+1,Mt,lt,ft,Ze.image[wt])}}}b(A)&&A.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),pt.__version=st.version,A.onUpdate&&A.onUpdate(A)}C.__version=A.version}function Ue(C,A,H,ot,st,pt){let xt=r.convert(H.format,H.colorSpace),et=r.convert(H.type),nt=S(H.internalFormat,xt,et,H.normalized,H.colorSpace),mt=n.get(A),Ut=n.get(H);if(Ut.__renderTarget=A,!mt.__hasExternalTextures){let N=Math.max(1,A.width>>pt),tt=Math.max(1,A.height>>pt);st===i.TEXTURE_3D||st===i.TEXTURE_2D_ARRAY?e.texImage3D(st,pt,nt,N,tt,A.depth,0,xt,et,null):e.texImage2D(st,pt,nt,N,tt,0,xt,et,null)}e.bindFramebuffer(i.FRAMEBUFFER,C),gt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,st,Ut.__webglTexture,0,Be(A)):(st===i.TEXTURE_2D||st>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ot,st,Ut.__webglTexture,pt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ui(C,A,H){if(i.bindRenderbuffer(i.RENDERBUFFER,C),A.depthBuffer){let ot=A.depthTexture,st=ot&&ot.isDepthTexture?ot.type:null,pt=v(A.stencilBuffer,st),xt=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(A),pt,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(A),pt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,pt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,xt,i.RENDERBUFFER,C)}else{let ot=A.textures;for(let st=0;st<ot.length;st++){let pt=ot[st],xt=r.convert(pt.format,pt.colorSpace),et=r.convert(pt.type),nt=S(pt.internalFormat,xt,et,pt.normalized,pt.colorSpace);gt(A)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Be(A),nt,A.width,A.height):H?i.renderbufferStorageMultisample(i.RENDERBUFFER,Be(A),nt,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,nt,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function dn(C,A,H){let ot=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,C),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let st=n.get(A.depthTexture);st.__renderTarget=A;let pt=ot?A.depthTexture.image[0]:A.depthTexture.image;(!st.__webglTexture||pt.width!==A.width||pt.height!==A.height)&&(pt.width=A.width,pt.height=A.height,A.depthTexture.needsUpdate=!0),ot?at(A.depthTexture,0):ut(A.depthTexture,0);let xt=st.__webglTexture,et=Be(A),nt=ot?i.TEXTURE_CUBE_MAP_POSITIVE_X+H:i.TEXTURE_2D,mt=A.depthTexture.format===Di?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Ri)gt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,nt,xt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,mt,nt,xt,0);else if(A.depthTexture.format===Di)gt(A)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,nt,xt,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,mt,nt,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zn(C){let A=n.get(C),H=C.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==C.depthTexture){let ot=C.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),ot){let st=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,ot.removeEventListener("dispose",st)};ot.addEventListener("dispose",st),A.__depthDisposeCallback=st}A.__boundDepthTexture=ot}if(C.depthTexture&&!A.__autoAllocateDepthBuffer)if(H)for(let ot=0;ot<6;ot++)dn(A.__webglFramebuffer[ot],C,ot);else C.texture.mipmaps.length>0?dn(A.__webglFramebuffer[0],C,0):dn(A.__webglFramebuffer,C,0);else if(H){A.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[ot]),A.__webglDepthbuffer[ot]===void 0)A.__webglDepthbuffer[ot]=i.createRenderbuffer(),ui(A.__webglDepthbuffer[ot],C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer[ot];i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}}else if(C.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),ui(A.__webglDepthbuffer,C,!1);else{let st=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pt=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,pt),i.framebufferRenderbuffer(i.FRAMEBUFFER,st,i.RENDERBUFFER,pt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Yn(C,A,H){let ot=n.get(C);A!==void 0&&Ue(ot.__webglFramebuffer,C,C.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),H!==void 0&&zn(C)}function Zn(C){let A=C.texture,H=n.get(C),ot=n.get(A);C.addEventListener("dispose",O),I(C);let st=C.textures,pt=C.isWebGLCubeRenderTarget===!0,xt=st.length>1;if(xt||(ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture()),ot.__version=A.version,o.memory.textures++),pt){H.__webglFramebuffer=[];for(let et=0;et<6;et++)if(A.mipmaps.length>0){H.__webglFramebuffer[et]=[];for(let nt=0;nt<A.mipmaps.length;nt++)H.__webglFramebuffer[et][nt]=i.createFramebuffer()}else H.__webglFramebuffer[et]=i.createFramebuffer()}else{if(A.mipmaps.length>0){H.__webglFramebuffer=[];for(let et=0;et<A.mipmaps.length;et++)H.__webglFramebuffer[et]=i.createFramebuffer()}else H.__webglFramebuffer=i.createFramebuffer();if(xt)for(let et=0,nt=st.length;et<nt;et++){let mt=n.get(st[et]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(C.samples>0&&gt(C)===!1){H.__webglMultisampledFramebuffer=i.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let et=0;et<st.length;et++){let nt=st[et];H.__webglColorRenderbuffer[et]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,H.__webglColorRenderbuffer[et]);let mt=r.convert(nt.format,nt.colorSpace),Ut=r.convert(nt.type),N=S(nt.internalFormat,mt,Ut,nt.normalized,nt.colorSpace,C.isXRRenderTarget===!0),tt=Be(C);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,N,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+et,i.RENDERBUFFER,H.__webglColorRenderbuffer[et])}i.bindRenderbuffer(i.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=i.createRenderbuffer(),ui(H.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(pt){e.bindTexture(i.TEXTURE_CUBE_MAP,ot.__webglTexture),te(i.TEXTURE_CUBE_MAP,A);for(let et=0;et<6;et++)if(A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)Ue(H.__webglFramebuffer[et][nt],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,nt);else Ue(H.__webglFramebuffer[et],C,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0);b(A)?M(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let et=0,nt=st.length;et<nt;et++){let mt=st[et],Ut=n.get(mt),N=i.TEXTURE_2D;(C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(N=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(N,Ut.__webglTexture),te(N,mt),Ue(H.__webglFramebuffer,C,mt,i.COLOR_ATTACHMENT0+et,N,0),b(mt)&&M(N)}e.unbindTexture()}else{let et=i.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(et=C.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(et,ot.__webglTexture),te(et,A),A.mipmaps.length>0)for(let nt=0;nt<A.mipmaps.length;nt++)Ue(H.__webglFramebuffer[nt],C,A,i.COLOR_ATTACHMENT0,et,nt);else Ue(H.__webglFramebuffer,C,A,i.COLOR_ATTACHMENT0,et,0);b(A)?M(et):A.mipmaps.length>0&&i.texParameteri(et,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}C.depthBuffer&&zn(C)}function z(C){let A=C.textures;for(let H=0,ot=A.length;H<ot;H++){let st=A[H];if(b(st)&&st.mipmapsAutoUpdate===!0){let pt=w(C),xt=n.get(st).__webglTexture;e.bindTexture(pt,xt),M(pt),e.unbindTexture()}}}let Jn=[];function Fe(C){if(C.samples>0){if(gt(C)===!1){let A=C.textures,H=C.width,ot=C.height,st=i.COLOR_BUFFER_BIT,pt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,xt=n.get(C),et=A.length>1;if(et)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),C.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(st|=i.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(st|=i.STENCIL_BUFFER_BIT)),et){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Ut=n.get(A[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Ut,0)}i.blitFramebuffer(0,0,H,ot,0,0,H,ot,st,i.NEAREST),c===!0&&(Jn.length=0,Jn.push(i.COLOR_ATTACHMENT0+mt),C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&Jn.push(pt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Jn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),et)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Ut=n.get(A[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,xt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.storeMultisampledDepthBuffer===!1&&c){let A=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Be(C){return Math.min(s.maxSamples,C.samples)}function gt(C){let A=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function je(C){let A=o.render.frame;h.get(C)!==A&&(h.set(C,A),C.update())}function Yt(C,A){let H=C.colorSpace,ot=C.format,st=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Ps&&H!==oi&&(ge.getTransfer(H)===we?(ot!==cn||st!==Ln)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",H)),A}function ne(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=ht,this.resetTextureUnits=rt,this.getTextureUnits=St,this.setTextureUnits=Pt,this.setTexture2D=ut,this.setTexture2DArray=dt,this.setTexture3D=Q,this.setTextureCube=at,this.rebindTextures=Yn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=zn,this.setupFrameBufferTexture=Ue,this.useMultisampledRTT=gt,this.dispose=Z}function Xv(i,t){function e(n,s=oi){let r,o=ge.getTransfer(s);if(n===Ln)return i.UNSIGNED_BYTE;if(n===el)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===lh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ch)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===oh)return i.BYTE;if(n===pa)return i.SHORT;if(n===Tr)return i.UNSIGNED_SHORT;if(n===tl)return i.INT;if(n===Mi)return i.UNSIGNED_INT;if(n===Ke)return i.FLOAT;if(n===Dn)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===uh)return i.RGB;if(n===cn)return i.RGBA;if(n===Ri)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===il)return i.RED;if(n===sl)return i.RED_INTEGER;if(n===ps)return i.RG;if(n===rl)return i.RG_INTEGER;if(n===Ar)return i.RGBA_INTEGER;if(n===ma||n===ga||n===xa||n===va)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===xa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===al||n===ol||n===ll||n===cl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===al)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ol)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===_a||n===ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===_a)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml||n===Sl||n===bl||n===wl||n===Tl||n===Al||n===El||n===Rl||n===Cl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===vl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===_l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ml)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===bl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Tl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Al)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===El)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Rl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Cl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Il||n===Ll)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Il)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ll)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Dl||n===Nl||n===ya||n===Ul)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Dl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ya)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Os?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Yv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new na(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Pn({vertexShader:Yv,fragmentShader:Zv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new si(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},kh=class extends Ci{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",c=1,u=null,h=null,f=null,d=null,p=null,g=null,_=typeof XRWebGLBinding<"u",m=new zh,x={},y=e.getContextAttributes(),b=null,M=null,w=[],S=[],v=new Rt,T=null,I=null,R=new Cn;R.viewport=new Te;let D=new Cn;D.viewport=new Te;let O=[R,D],F=new Ko,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let ut=w[q];return ut===void 0&&(ut=new ur,w[q]=ut),ut.getTargetRaySpace()},this.getControllerGrip=function(q){let ut=w[q];return ut===void 0&&(ut=new ur,w[q]=ut),ut.getGripSpace()},this.getHand=function(q){let ut=w[q];return ut===void 0&&(ut=new ur,w[q]=ut),ut.getHandSpace()};function j(q){let ut=S.indexOf(q.inputSource);if(ut===-1)return;let dt=w[ut];dt!==void 0&&(dt.update(q.inputSource,q.frame,u||o),dt.dispatchEvent({type:q.type,data:q.inputSource}))}function X(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",it);for(let q=0;q<w.length;q++){let ut=S[q];ut!==null&&(S[q]=null,w[q].disconnect(ut))}V=null,Z=null,m.reset();for(let q in x)delete x[q];if(t.setRenderTarget(b),p=null,d=null,f=null,s=null,M=null,ht.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(v.width,v.height,!1),I!==null){let q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){l=q,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||o},this.setReferenceSpace=function(q){u=q},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",X),s.addEventListener("inputsourceschange",it),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let dt=null,Q=null,at=null;y.depth&&(at=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,dt=y.stencil?Di:Ri,Q=y.stencil?Os:Mi);let Nt={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};f=this.getBinding(),d=f.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),M=new en(d.textureWidth,d.textureHeight,{format:cn,type:Ln,depthTexture:new Xi(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,dt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let dt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,dt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new en(p.framebufferWidth,p.framebufferHeight,{format:cn,type:Ln,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),u=null,o=await s.requestReferenceSpace(l),ht.setContext(s),ht.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function it(q){for(let ut=0;ut<q.removed.length;ut++){let dt=q.removed[ut],Q=S.indexOf(dt);Q>=0&&(S[Q]=null,w[Q].disconnect(dt))}for(let ut=0;ut<q.added.length;ut++){let dt=q.added[ut],Q=S.indexOf(dt);if(Q===-1){for(let Nt=0;Nt<w.length;Nt++)if(Nt>=S.length){S.push(dt),Q=Nt;break}else if(S[Nt]===null){S[Nt]=dt,Q=Nt;break}if(Q===-1)break}let at=w[Q];at&&at.connect(dt)}}function J(q,ut){ut===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(ut.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let ut=q.near,dt=q.far;m.texture!==null&&(m.depthNear>0&&(ut=m.depthNear),m.depthFar>0&&(dt=m.depthFar)),F.near=D.near=R.near=ut,F.far=D.far=R.far=dt,(V!==F.near||Z!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),V=F.near,Z=F.far),F.layers.mask=q.layers.mask|6,R.layers.mask=F.layers.mask&-5,D.layers.mask=F.layers.mask&-3;let Q=q.parent,at=F.cameras;J(F,Q);for(let Nt=0;Nt<at.length;Nt++)J(at[Nt],Q);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),rt(q,F,Q)};function rt(q,ut,dt){dt===null?q.matrix.copy(ut.matrixWorld):(q.matrix.copy(dt.matrixWorld),q.matrix.invert(),q.matrix.multiply(ut.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(ut.projectionMatrix),q.projectionMatrixInverse.copy(ut.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=wo*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(q){c=q,d!==null&&(d.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return x[q]};let St=null;function Pt(q,ut){if(h=ut.getViewerPose(u||o),g=ut,h!==null){let dt=h.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Q=!1;dt.length!==F.cameras.length&&(F.cameras.length=0,Q=!0);for(let zt=0;zt<dt.length;zt++){let te=dt[zt],he=null;if(p!==null)he=p.getViewport(te);else{let be=f.getViewSubImage(d,te);he=be.viewport,zt===0&&(t.setRenderTargetTextures(M,be.colorTexture,be.depthStencilTexture),t.setRenderTarget(M))}let Wt=O[zt];Wt===void 0&&(Wt=new Cn,Wt.layers.enable(zt),Wt.viewport=new Te,O[zt]=Wt),Wt.matrix.fromArray(te.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(te.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(he.x,he.y,he.width,he.height),zt===0&&(F.matrix.copy(Wt.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Q===!0&&F.cameras.push(Wt)}let at=s.enabledFeatures;if(at&&at.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let zt=f.getDepthInformation(dt[0]);zt&&zt.isValid&&zt.texture&&m.init(zt,s.renderState)}if(at&&at.includes("camera-access")&&_){t.state.unbindTexture(),f=n.getBinding();for(let zt=0;zt<dt.length;zt++){let te=dt[zt].camera;if(te){let he=x[te];he||(he=new na,x[te]=he);let Wt=f.getCameraImage(te);he.sourceTexture=Wt}}}}for(let dt=0;dt<w.length;dt++){let Q=S[dt],at=w[dt];Q!==null&&at!==void 0&&at.update(Q,ut,u||o)}St&&St(q,ut),ut.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ut}),g=null}let ht=new id;ht.setAnimationLoop(Pt),this.setAnimationLoop=function(q){St=q},this.dispose=function(){}}},Jv=new xe,dd=new ee;dd.set(-1,0,0,0,1,0,0,0,1);function $v(i,t){function e(m,x){m.matrixAutoUpdate===!0&&m.updateMatrix(),x.value.copy(m.matrix)}function n(m,x){x.color.getRGB(m.fogColor.value,Mh(i)),x.isFog?(m.fogNear.value=x.near,m.fogFar.value=x.far):x.isFogExp2&&(m.fogDensity.value=x.density)}function s(m,x,y,b,M){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?r(m,x):x.isMeshLambertMaterial?(r(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(r(m,x),f(m,x)):x.isMeshPhongMaterial?(r(m,x),h(m,x),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(r(m,x),d(m,x),x.isMeshPhysicalMaterial&&p(m,x,M)):x.isMeshMatcapMaterial?(r(m,x),g(m,x)):x.isMeshDepthMaterial?r(m,x):x.isMeshDistanceMaterial?(r(m,x),_(m,x)):x.isMeshNormalMaterial?r(m,x):x.isLineBasicMaterial?(o(m,x),x.isLineDashedMaterial&&l(m,x)):x.isPointsMaterial?c(m,x,y,b):x.isSpriteMaterial?u(m,x):x.isShadowMaterial?(m.color.value.copy(x.color),m.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function r(m,x){m.opacity.value=x.opacity,x.color&&m.diffuse.value.copy(x.color),x.emissive&&m.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.bumpMap&&(m.bumpMap.value=x.bumpMap,e(x.bumpMap,m.bumpMapTransform),m.bumpScale.value=x.bumpScale,x.side===vn&&(m.bumpScale.value*=-1)),x.normalMap&&(m.normalMap.value=x.normalMap,e(x.normalMap,m.normalMapTransform),m.normalScale.value.copy(x.normalScale),x.side===vn&&m.normalScale.value.negate()),x.displacementMap&&(m.displacementMap.value=x.displacementMap,e(x.displacementMap,m.displacementMapTransform),m.displacementScale.value=x.displacementScale,m.displacementBias.value=x.displacementBias),x.emissiveMap&&(m.emissiveMap.value=x.emissiveMap,e(x.emissiveMap,m.emissiveMapTransform)),x.specularMap&&(m.specularMap.value=x.specularMap,e(x.specularMap,m.specularMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest);let y=t.get(x),b=y.envMap,M=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(Jv.makeRotationFromEuler(M)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dd),m.reflectivity.value=x.reflectivity,m.ior.value=x.ior,m.refractionRatio.value=x.refractionRatio),x.lightMap&&(m.lightMap.value=x.lightMap,m.lightMapIntensity.value=x.lightMapIntensity,e(x.lightMap,m.lightMapTransform)),x.aoMap&&(m.aoMap.value=x.aoMap,m.aoMapIntensity.value=x.aoMapIntensity,e(x.aoMap,m.aoMapTransform))}function o(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform))}function l(m,x){m.dashSize.value=x.dashSize,m.totalSize.value=x.dashSize+x.gapSize,m.scale.value=x.scale}function c(m,x,y,b){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.size.value=x.size*y,m.scale.value=b*.5,x.map&&(m.map.value=x.map,e(x.map,m.uvTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function u(m,x){m.diffuse.value.copy(x.color),m.opacity.value=x.opacity,m.rotation.value=x.rotation,x.map&&(m.map.value=x.map,e(x.map,m.mapTransform)),x.alphaMap&&(m.alphaMap.value=x.alphaMap,e(x.alphaMap,m.alphaMapTransform)),x.alphaTest>0&&(m.alphaTest.value=x.alphaTest)}function h(m,x){m.specular.value.copy(x.specular),m.shininess.value=Math.max(x.shininess,1e-4)}function f(m,x){x.gradientMap&&(m.gradientMap.value=x.gradientMap)}function d(m,x){m.metalness.value=x.metalness,x.metalnessMap&&(m.metalnessMap.value=x.metalnessMap,e(x.metalnessMap,m.metalnessMapTransform)),m.roughness.value=x.roughness,x.roughnessMap&&(m.roughnessMap.value=x.roughnessMap,e(x.roughnessMap,m.roughnessMapTransform)),x.envMap&&(m.envMapIntensity.value=x.envMapIntensity)}function p(m,x,y){m.ior.value=x.ior,x.diffuseRoughness>0&&(m.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=x.diffuseRoughnessMap,e(x.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),x.sheen>0&&(m.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),m.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(m.sheenColorMap.value=x.sheenColorMap,e(x.sheenColorMap,m.sheenColorMapTransform)),x.sheenRoughnessMap&&(m.sheenRoughnessMap.value=x.sheenRoughnessMap,e(x.sheenRoughnessMap,m.sheenRoughnessMapTransform))),x.clearcoat>0&&(m.clearcoat.value=x.clearcoat,m.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(m.clearcoatMap.value=x.clearcoatMap,e(x.clearcoatMap,m.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,e(x.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(m.clearcoatNormalMap.value=x.clearcoatNormalMap,e(x.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===vn&&m.clearcoatNormalScale.value.negate())),x.dispersion>0&&(m.dispersion.value=x.dispersion),x.retroreflectivity>0&&(m.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(m.iridescence.value=x.iridescence,m.iridescenceIOR.value=x.iridescenceIOR,m.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(m.iridescenceMap.value=x.iridescenceMap,e(x.iridescenceMap,m.iridescenceMapTransform)),x.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=x.iridescenceThicknessMap,e(x.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),x.transmission>0&&(m.transmission.value=x.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),x.transmissionMap&&(m.transmissionMap.value=x.transmissionMap,e(x.transmissionMap,m.transmissionMapTransform)),m.thickness.value=x.thickness,x.thicknessMap&&(m.thicknessMap.value=x.thicknessMap,e(x.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=x.attenuationDistance,m.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(m.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(m.anisotropyMap.value=x.anisotropyMap,e(x.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=x.specularIntensity,m.specularColor.value.copy(x.specularColor),x.specularColorMap&&(m.specularColorMap.value=x.specularColorMap,e(x.specularColorMap,m.specularColorMapTransform)),x.specularIntensityMap&&(m.specularIntensityMap.value=x.specularIntensityMap,e(x.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,x){x.matcap&&(m.matcap.value=x.matcap)}function _(m,x){let y=t.get(x).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Kv(i,t,e,n){let s={},r={};function o(y,b){let M=b.program;n.uniformBlockBinding(y,M,s[y.id])}function l(y,b){let M=s[y.id];M===void 0&&(g(y),M=c(y),s[y.id]=M,y.addEventListener("dispose",m));let w=b.program;n.updateUBOMapping(y,w);let S=t.render.frame;r[y.id]!==S&&(u(y),r[y.id]=S)}function c(y){let b=i.createBuffer(),M=y.__size,w=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,M,w),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function u(y){let b=s[y.id],M=y.uniforms,w=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let S=0,v=M.length;S<v;S++){let T=M[S];if(Array.isArray(T))for(let I=0,R=T.length;I<R;I++)h(T[I],S,I,w);else h(T,S,0,w)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,M,w){if(d(y,b,M,w)===!0){let S=y.__offset,v=y.value;if(Array.isArray(v)){let T=0;for(let I=0;I<v.length;I++){let R=v[I],D=_(R,!0);f(R,y.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else f(v,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,y.__data)}}function f(y,b,M){typeof y=="number"||typeof y=="boolean"?b[M]=y:y.isMatrix3?(b[M]=y.elements[0],b[M+1]=y.elements[1],b[M+2]=y.elements[2],b[M+3]=0,b[M+4]=y.elements[3],b[M+5]=y.elements[4],b[M+6]=y.elements[5],b[M+7]=0,b[M+8]=y.elements[6],b[M+9]=y.elements[7],b[M+10]=y.elements[8],b[M+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-M),M):y.toArray(b,M)}function d(y,b,M,w){let S=y.value,v=b+"_"+M;if(Array.isArray(S)){w[v]===void 0&&(w[v]=[]);let T=w[v],I=!1;for(let R=0;R<S.length;R++)p(S[R],T,R)===!0&&(I=!0);return I}return p(S,w,v)}function p(y,b,M){if(b[M]===void 0)return typeof y=="number"||typeof y=="boolean"?b[M]=y:ArrayBuffer.isView(y)?b[M]=y.slice():b[M]=y.clone(),!0;{let w=b[M];if(typeof y=="number"||typeof y=="boolean"){if(w!==y)return b[M]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(w.equals(y)===!1)return w.copy(y),!0}}return!1}function g(y){let b=y.uniforms,M=0,w=16;for(let v=0,T=b.length;v<T;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,D=I.length;R<D;R++){let O=I[R],F=Array.isArray(O.value)?O.value:[O.value],V=Array.isArray(b[v])||Array.isArray(O.value),Z=M;for(let X=0,it=F.length;X<it;X++){let J=F[X],rt=_(J,V),St=M%w,Pt=St%rt.boundary,ht=St+Pt;M+=Pt,ht!==0&&w-ht<rt.storage&&(M+=w-ht),X===0&&(Z=M),M+=rt.storage}let j=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new j((M-Z)/Float32Array.BYTES_PER_ELEMENT),O.__offset=Z}}let S=M%w;return S>0&&(M+=w-S),y.__size=M,y.__cache={},this}function _(y,b){let M={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(M.boundary=4,M.storage=4):y.isVector2?(M.boundary=8,M.storage=8):y.isVector3||y.isColor?(M.boundary=16,M.storage=12):y.isVector4?(M.boundary=16,M.storage=16):y.isMatrix3?(M.boundary=16,M.storage=48):y.isMatrix4?(M.boundary=16,M.storage=64):y.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(M.boundary=16,M.storage=y.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function x(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:l,dispose:x}}var Qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ni=null;function jv(){return Ni===null&&(Ni=new ei(Qv,16,16,ps,Dn),Ni.name="DFG_LUT",Ni.minFilter=gn,Ni.magFilter=gn,Ni.wrapS=Ei,Ni.wrapT=Ei,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}var Vl=class{constructor(t={}){let{canvas:e=Rf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Ln}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=o;let _=p,m=new Set([Ar,rl,sl]),x=new Set([Ln,Mi,Tr,Os,el,nl]),y=new Uint32Array(4),b=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},w=null,S=null,v=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,O=null,F=null,V=null,Z=null;this._outputColorSpace=pn;let j=0,X=0,it=null,J=-1,rt=null,St=new Te,Pt=new Te,ht=null,q=new Ht(0),ut=0,dt=e.width,Q=e.height,at=1,Nt=null,fe=null,zt=new Te(0,0,dt,Q),te=new Te(0,0,dt,Q),he=!1,Wt=new cs,be=new Co,Ae=!1,fn=!1,Ue=new xe,ui=new U,dn=new Te,zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Yn=!1;function Zn(){return it===null?at:1}let z=n;function Jn(E,B){return e.getContext(E,B)}let Fe,Be,gt,je,Yt,ne,C,A,H,ot,st,pt,xt,et,nt,mt,Ut,N,tt,lt,ft,Mt,bt;try{let E={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Vt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),z===null){let B="webgl2";if(z=Jn(B,E),z===null)throw Jn(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Zt()}catch(E){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),Jt("WebGLRenderer: "+E.message),E}function Zt(){Fe=new hx(z),Fe.init(),ft=new Xv(z,Fe),Be=new jg(z,Fe,t,ft),gt=new Wv(z,Fe),Be.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),F=z.createFramebuffer(),V=z.createFramebuffer(),Z=z.createFramebuffer(),je=new dx(z),Yt=new Pv,ne=new qv(z,Fe,gt,Yt,Be,ft,je),C=new cx(R),A=new fm(z),Mt=new Kg(z,A),H=new ux(z,A,je,Mt),ot=new mx(z,H,A,Mt,je),N=new px(z,Be,ne),nt=new tx(Yt),st=new Cv(R,C,Fe,Be,Mt,nt),pt=new $v(R,Yt),xt=new Lv,et=new Ov(Fe),Ut=new $g(R,C,gt,ot,g,c),mt=new Hv(R,ot,Be),bt=new Kv(z,je,Be,gt),tt=new Qg(z,Fe,je),lt=new fx(z,Fe,je),je.programs=st.programs,R.capabilities=Be,R.extensions=Fe,R.properties=Yt,R.renderLists=xt,R.shadowMap=mt,R.state=gt,R.info=je}_!==Ln&&(I=new xx(_,e.width,e.height,l,s,r));let ct=new kh(R,z);this.xr=ct,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let E=Fe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Fe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return at},this.setPixelRatio=function(E){E===void 0||E===at||(at=E,this.setSize(dt,Q,!1))},this.getSize=function(E){return E.set(dt,Q)},this.setSize=function(E,B,$=!0){if(ct.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}dt=E,Q=B,e.width=Math.floor(E*at),e.height=Math.floor(B*at),$===!0&&(e.style.width=E+"px",e.style.height=B+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(dt*at,Q*at).floor()},this.setDrawingBufferSize=function(E,B,$){dt=E,Q=B,at=$,e.width=Math.floor(E*$),e.height=Math.floor(B*$),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,B)},this.setEffects=function(E){if(_===Ln){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let B=0;B<E.length;B++)if(E[B].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(St)},this.getViewport=function(E){return E.copy(zt)},this.setViewport=function(E,B,$,W){E.isVector4?zt.set(E.x,E.y,E.z,E.w):zt.set(E,B,$,W),gt.viewport(St.copy(zt).multiplyScalar(Zn()).round())},this.getScissor=function(E){return E.copy(te)},this.setScissor=function(E,B,$,W){E.isVector4?te.set(E.x,E.y,E.z,E.w):te.set(E,B,$,W),gt.scissor(Pt.copy(te).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return he},this.setScissorTest=function(E){gt.setScissorTest(he=E)},this.setOpaqueSort=function(E){Nt=E},this.setTransparentSort=function(E){fe=E},this.getClearColor=function(E){return E.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor(...arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha(...arguments)},this.clear=function(E=!0,B=!0,$=!0){let W=0;if(E){let Y=!1;if(it!==null){let vt=it.texture.format;Y=m.has(vt)}if(Y){let vt=it.texture.type,Ft=x.has(vt),_t=Ut.getClearColor(),Et=Ut.getClearAlpha(),qt=_t.r,Kt=_t.g,me=_t.b;Ft?(y[0]=qt,y[1]=Kt,y[2]=me,y[3]=Et,z.clearBufferuiv(z.COLOR,0,y)):(b[0]=qt,b[1]=Kt,b[2]=me,b[3]=Et,z.clearBufferiv(z.COLOR,0,b))}else W|=z.COLOR_BUFFER_BIT}B&&(W|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&z.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Vt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),I!==null&&I.dispose(),Ut.dispose(),xt.dispose(),et.dispose(),ne.dispose(),Yt.dispose(),C.dispose(),ot.dispose(),H.dispose(),Mt.dispose(),bt.dispose(),st.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",au),ct.removeEventListener("sessionend",ou),Ss.stop()};function oe(E){E.preventDefault(),vh("WebGLRenderer: Context Lost."),D=!0}function Vt(){vh("WebGLRenderer: Context Restored."),D=!1;let E=je.autoReset,B=mt.enabled,$=mt.autoUpdate,W=mt.needsUpdate,Y=mt.type;Zt(),je.autoReset=E,mt.enabled=B,mt.autoUpdate=$,mt.needsUpdate=W,mt.type=Y}function wt(E){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function le(E){let B=E.target;B.removeEventListener("dispose",le),Ze(B)}function Ze(E){di(E),Yt.remove(E)}function di(E){let B=Yt.get(E).programs;B!==void 0&&(B.forEach(function($){st.releaseProgram($)}),(E.isShaderMaterial||E.isNodeMaterial)&&st.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,$,W,Y,vt){B===null&&(B=zn);let Ft=Y.isMesh&&Y.matrixWorld.determinantAffine()<0,_t=ap(E,B,$,W,Y);gt.setMaterial(W,Ft);let Et=$.index,qt=1;if(W.wireframe===!0){if(Et=H.getWireframeAttribute($),Et===void 0)return;qt=2}let Kt=$.drawRange,me=$.attributes.position,kt=Kt.start*qt,ue=(Kt.start+Kt.count)*qt;vt!==null&&(kt=Math.max(kt,vt.start*qt),ue=Math.min(ue,(vt.start+vt.count)*qt)),Et!==null?(kt=Math.max(kt,0),ue=Math.min(ue,Et.count)):me!=null&&(kt=Math.max(kt,0),ue=Math.min(ue,me.count));let Oe=ue-kt;if(Oe<0||Oe===1/0)return;Mt.setup(Y,W,_t,$,Et);let Ie,Re=tt;if(Et!==null&&(Ie=A.get(Et),Re=lt,Re.setIndex(Ie)),Y.isMesh)W.wireframe===!0?(gt.setLineWidth(W.wireframeLinewidth*Zn()),Re.setMode(z.LINES)):Re.setMode(z.TRIANGLES);else if(Y.isLine){let yn=W.linewidth;yn===void 0&&(yn=1),gt.setLineWidth(yn*Zn()),Y.isLineSegments?Re.setMode(z.LINES):Y.isLineLoop?Re.setMode(z.LINE_LOOP):Re.setMode(z.LINE_STRIP)}else Y.isPoints?Re.setMode(z.POINTS):Y.isSprite&&Re.setMode(z.TRIANGLES);if(Y.isBatchedMesh)if(Fe.get("WEBGL_multi_draw"))Re.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{let yn=Y._multiDrawStarts,Bt=Y._multiDrawCounts,Rn=Y._multiDrawCount,ye=Et?A.get(Et).bytesPerElement:1,bs=Yt.get(W).currentProgram.getUniforms();for(let Mn=0;Mn<Rn;Mn++)bs.setValue(z,"_gl_DrawID",Mn),Re.render(yn[Mn]/ye,Bt[Mn])}else if(Y.isInstancedMesh)Re.renderInstances(kt,Oe,Y.count);else if($.isInstancedBufferGeometry){let yn=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Bt=Math.min($.instanceCount,yn);Re.renderInstances(kt,Oe,Bt)}else Re.render(kt,Oe)};function ru(E,B,$,W){O!==null&&E.isNodeMaterial&&O.setObject(W,E),Ae===!0&&nt.setState(E,$,!1),E.transparent===!0&&E.side===nn&&E.forceSinglePass===!1?(E.side=vn,E.needsUpdate=!0,zr(E,B,W),E.side=Li,E.needsUpdate=!0,zr(E,B,W),E.side=nn):zr(E,B,W)}this.compile=function(E,B,$=null){$===null&&($=E),O!==null&&O.renderStart(E,B,$),S=et.get($),S.init(B),T.push(S),$.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),E!==$&&E.traverseVisible(function(Y){Y.isLight&&Y.layers.test(B.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights(),O!==null&&O.updateLights(S.state.lightsArray),fn=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,fn),Ae===!0&&nt.setGlobalState(this.clippingPlanes,B),O!==null&&mt.render(S.state.shadowsArray,$,B);let W=new Set;return E.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;let vt=Y.material;if(vt)if(Array.isArray(vt))for(let Ft=0;Ft<vt.length;Ft++){let _t=vt[Ft];ru(_t,$,B,Y),W.add(_t)}else ru(vt,$,B,Y),W.add(vt)}),S=T.pop(),O!==null&&O.renderEnd(),W},this.compileAsync=function(E,B,$=null){let W=this.compile(E,B,$);return new Promise(Y=>{function vt(){if(W.forEach(function(Ft){let Et=Yt.get(Ft).currentProgram;(Et===void 0||Et.isReady())&&W.delete(Ft)}),W.size===0){Y(E);return}setTimeout(vt,10)}Fe.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let cc=null;function sp(E){cc&&cc(E)}function au(){Ss.stop()}function ou(){Ss.start()}let Ss=new id;Ss.setAnimationLoop(sp),typeof self<"u"&&Ss.setContext(self),this.setAnimationLoop=function(E){cc=E,ct.setAnimationLoop(E),E===null?Ss.stop():Ss.start()},ct.addEventListener("sessionstart",au),ct.addEventListener("sessionend",ou),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(E,B);let $=ct.enabled===!0&&ct.isPresenting===!0,W=I!==null&&(it===null||$)&&I.begin(R,it);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(B),B=ct.getCamera()),E.isScene===!0&&E.onBeforeRender(R,E,B,it),S=et.get(E,T.length),S.init(B),S.state.textureUnits=ne.getTextureUnits(),T.push(S),Ue.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?be.setFromArrayCamera(B):Wt.setFromProjectionMatrix(Ue,Kn,B.reversedDepth),fn=this.localClippingEnabled,Ae=nt.init(this.clippingPlanes,fn),w=xt.get(E,v.length),w.init(),v.push(w),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Ft=R.xr.getDepthSensingMesh();Ft!==null&&hc(Ft,B,-1/0,R.sortObjects)}hc(E,B,0,R.sortObjects),w.finish(),O!==null&&O.updateLights(S.state.lightsArray),R.sortObjects===!0&&w.sort(Nt,fe),Yn=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,Yn&&Ut.addToRenderList(w,E),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&nt.beginShadows();let Y=S.state.shadowsArray;if(mt.render(Y,E,B),Ae===!0&&nt.endShadows(),(W&&I.hasRenderPass())===!1){let Ft=w.opaque,_t=w.transmissive;if(S.setupLights(),B.isArrayCamera){let Et=B.cameras;if(_t.length>0)for(let qt=0,Kt=Et.length;qt<Kt;qt++){let me=Et[qt];cu(Ft,_t,E,me)}Yn&&Ut.render(E);for(let qt=0,Kt=Et.length;qt<Kt;qt++){let me=Et[qt];lu(w,E,me,me.viewport)}}else _t.length>0&&cu(Ft,_t,E,B),Yn&&Ut.render(E),lu(w,E,B)}it!==null&&X===0&&(ne.updateMultisampleRenderTarget(it),ne.updateRenderTargetMipmap(it)),W&&I.end(R),E.isScene===!0&&E.onAfterRender(R,E,B),Mt.resetDefaultState(),J=-1,rt=null,T.pop(),T.length>0?(S=T[T.length-1],ne.setTextureUnits(S.state.textureUnits),Ae===!0&&nt.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,v.pop(),v.length>0?w=v[v.length-1]:w=null,O!==null&&O.renderEnd()};function hc(E,B,$,W){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)S.pushLight(E),E.castShadow&&S.pushShadow(E);else if(E.isSprite){let Ft=B.isArrayCamera?be:Wt;if(!E.frustumCulled||E.intersectsFrustum(Ft)){W&&dn.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ue);let _t=ot.update(E),Et=E.material;Et.visible&&w.push(E,_t,Et,$,dn.z,null,B)}}else if(E.isMesh||E.isLine||E.isPoints){let Ft=B.isArrayCamera?be:Wt;if(!E.frustumCulled||E.intersectsFrustum(Ft)){let _t=ot.update(E),Et=E.material;if(W&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),dn.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),dn.copy(_t.boundingSphere.center)),dn.applyMatrix4(E.matrixWorld).applyMatrix4(Ue)),Array.isArray(Et)){let qt=_t.groups;for(let Kt=0,me=qt.length;Kt<me;Kt++){let kt=qt[Kt],ue=Et[kt.materialIndex];ue&&ue.visible&&w.push(E,_t,ue,$,dn.z,kt,B)}}else Et.visible&&w.push(E,_t,Et,$,dn.z,null,B)}}}let vt=E.children;for(let Ft=0,_t=vt.length;Ft<_t;Ft++)hc(vt[Ft],B,$,W)}function lu(E,B,$,W){let{opaque:Y,transmissive:vt,transparent:Ft}=E;S.setupLightsView($),Ae===!0&&nt.setGlobalState(R.clippingPlanes,$),W&&gt.viewport(St.copy(W)),Y.length>0&&Ba(Y,B,$),vt.length>0&&Ba(vt,B,$),Ft.length>0&&Ba(Ft,B,$),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function cu(E,B,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[W.id]===void 0){let kt=Fe.has("EXT_color_buffer_half_float")||Fe.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[W.id]=new en(1,1,{generateMipmaps:!0,type:kt?Dn:Ln,minFilter:Bs,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ge.workingColorSpace})}let vt=S.state.transmissionRenderTarget[W.id],Ft=W.viewport||St;vt.setSize(Ft.z*R.transmissionResolutionScale,Ft.w*R.transmissionResolutionScale);let _t=R.getRenderTarget(),Et=R.getActiveCubeFace(),qt=R.getActiveMipmapLevel();R.setRenderTarget(vt),R.getClearColor(q),ut=R.getClearAlpha(),ut<1&&R.setClearColor(16777215,.5),R.clear(),Yn&&Ut.render($);let Kt=R.toneMapping;R.toneMapping=ai;let me=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),S.setupLightsView(W),Ae===!0&&nt.setGlobalState(R.clippingPlanes,W),Ba(E,$,W),ne.updateMultisampleRenderTarget(vt),ne.updateRenderTargetMipmap(vt),Fe.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let ue=0,Oe=B.length;ue<Oe;ue++){let Ie=B[ue],{object:Re,geometry:yn,material:Bt,group:Rn}=Ie;if(Bt.side===nn&&Re.layers.test(W.layers)){let ye=Bt.side;Bt.side=vn,Bt.needsUpdate=!0,hu(Re,$,W,yn,Bt,Rn),Bt.side=ye,Bt.needsUpdate=!0,kt=!0}}kt===!0&&(ne.updateMultisampleRenderTarget(vt),ne.updateRenderTargetMipmap(vt))}R.setRenderTarget(_t,Et,qt),R.setClearColor(q,ut),me!==void 0&&(W.viewport=me),R.toneMapping=Kt}function Ba(E,B,$){let W=B.isScene===!0?B.overrideMaterial:null;for(let Y=0,vt=E.length;Y<vt;Y++){let Ft=E[Y],{object:_t,geometry:Et,group:qt}=Ft,Kt=Ft.material;Kt.allowOverride===!0&&W!==null&&(Kt=W),_t.layers.test($.layers)&&hu(_t,B,$,Et,Kt,qt)}}function hu(E,B,$,W,Y,vt){O!==null&&Y.isNodeMaterial&&O.setObject(E,Y),E.onBeforeRender(R,B,$,W,Y,vt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),Y.onBeforeRender(R,B,$,W,E,vt),Y.transparent===!0&&Y.side===nn&&Y.forceSinglePass===!1?(Y.side=vn,Y.needsUpdate=!0,R.renderBufferDirect($,B,W,Y,E,vt),Y.side=Li,Y.needsUpdate=!0,R.renderBufferDirect($,B,W,Y,E,vt),Y.side=nn):R.renderBufferDirect($,B,W,Y,E,vt),E.onAfterRender(R,B,$,W,Y,vt)}function uu(E){let B=0;for(let $ of E)$.texture!==null&&B++;return B}function zr(E,B,$){B.isScene!==!0&&(B=zn);let W=Yt.get(E),Y=S.state.lights,vt=S.state.shadowsArray,Ft=Y.state.version,_t=st.getParameters(E,Y.state,vt,B,$,S.state.lightProbeGridArray),Et=st.getProgramCacheKey(_t),qt=W.programs;W.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?B.environment:null,W.fog=B.fog;let Kt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;W.envMap=C.get(E.envMap||W.environment,Kt),W.envMapRotation=W.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,qt===void 0&&(E.addEventListener("dispose",le),qt=new Map,W.programs=qt,W.programVariants=new Map);let me=qt.get(Et);if(me!==void 0){if(W.currentProgram===me&&W.lightsStateVersion===Ft)return du(E,_t),me}else _t.uniforms=st.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,$,_t),E.onBeforeCompile(_t,R),me=st.acquireProgram(_t,Et),qt.set(Et,me),W.uniforms=_t.uniforms;let kt=W.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(kt.clippingPlanes=nt.uniform),du(E,_t),W.needsLights=lp(E),W.lightsStateVersion=Ft,W.needsLights&&(kt.ambientLightColor.value=Y.state.ambient,kt.sunLights.value=Y.state.sun,kt.sunLightShadows.value=Y.state.sunShadow,kt.directionalLights.value=Y.state.directional,kt.directionalLightShadows.value=Y.state.directionalShadow,kt.spotLights.value=Y.state.spot,kt.spotLightShadows.value=Y.state.spotShadow,kt.rectAreaLights.value=Y.state.rectArea,kt.ltc_1.value=Y.state.rectAreaLTC1,kt.ltc_2.value=Y.state.rectAreaLTC2,kt.pointLights.value=Y.state.point,kt.pointLightShadows.value=Y.state.pointShadow,kt.hemisphereLights.value=Y.state.hemi,kt.sunShadowMatrix.value=Y.state.sunShadowMatrix,kt.sunShadowCascade.value=Y.state.sunShadowCascade,kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,kt.spotLightMatrix.value=Y.state.spotLightMatrix,kt.spotLightMap.value=Y.state.spotLightMap,kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),W.numLightProbeGrids=uu(S.state.lightProbeGridArray),W.currentProgram=me,W.uniformsList=null,me}function rp(E,B,$,W,Y){let vt=Yt.get(E),Ft=vt.currentProgram.id+","+W+","+Y,_t=vt.programVariants.get(Ft);return _t===void 0?(_t=zr(E,B,$),vt.programVariants.set(Ft,_t)):(vt.currentProgram=_t,vt.uniformsList=null,vt.outputColorSpace=W,vt.toneMapping=Y),_t}function fu(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=Er.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function du(E,B){let $=Yt.get(E);$.outputColorSpace=B.outputColorSpace,$.batching=B.batching,$.batchingColor=B.batchingColor,$.instancing=B.instancing,$.instancingColor=B.instancingColor,$.instancingMorph=B.instancingMorph,$.skinning=B.skinning,$.morphTargets=B.morphTargets,$.morphNormals=B.morphNormals,$.morphColors=B.morphColors,$.morphTargetsCount=B.morphTargetsCount,$.numClippingPlanes=B.numClippingPlanes,$.numIntersection=B.numClipIntersection,$.vertexAlphas=B.vertexAlphas,$.vertexTangents=B.vertexTangents,$.toneMapping=B.toneMapping}function ap(E,B,$,W,Y){B.isScene!==!0&&(B=zn),ne.resetTextureUnits();let vt=B.fog,Ft=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?B.environment:null,_t=it===null?R.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:ge.workingColorSpace,Et=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,qt=C.get(W.envMap||Ft,Et),Kt=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,me=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),kt=!!$.morphAttributes.position,ue=!!$.morphAttributes.normal,Oe=!!$.morphAttributes.color,Ie=ai;W.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(Ie=R.toneMapping);let Re=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,yn=Re!==void 0?Re.length:0,Bt=Yt.get(W),Rn=S.state.lights;if(Ae===!0&&(fn===!0||E!==rt)){let Le=E===rt&&W.id===J;nt.setState(W,E,Le)}let ye=!1,bs=!1;W.version===Bt.__version?Bt.needsLights&&Bt.lightsStateVersion!==Rn.state.version||Y.isBatchedMesh&&Bt.batching===!1||!Y.isBatchedMesh&&Bt.batching===!0||Y.isBatchedMesh&&Bt.batchingColor===!0&&Y._colorsTexture===null||Y.isBatchedMesh&&Bt.batchingColor===!1&&Y._colorsTexture!==null||Y.isInstancedMesh&&Bt.instancing===!1||!Y.isInstancedMesh&&Bt.instancing===!0||Y.isSkinnedMesh&&Bt.skinning===!1||!Y.isSkinnedMesh&&Bt.skinning===!0||Y.isInstancedMesh&&Bt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&Bt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&Bt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&Bt.instancingMorph===!1&&Y.morphTexture!==null||Bt.envMap!==qt||W.fog===!0&&Bt.fog!==vt||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==nt.numPlanes||Bt.numIntersection!==nt.numIntersection)||Bt.vertexAlphas!==Kt||Bt.vertexTangents!==me||Bt.morphTargets!==kt||Bt.morphNormals!==ue||Bt.morphColors!==Oe||Bt.morphTargetsCount!==yn||Bt.numLightProbeGrids!==uu(S.state.lightProbeGridArray)?ye=!0:(Bt.outputColorSpace!==_t||Bt.toneMapping!==Ie)&&(bs=!0):(ye=!0,Bt.__version=W.version);let Mn=Bt.currentProgram;(ye===!0||bs===!0)&&(Mn=bs===!0?rp(W,B,Y,_t,Ie):zr(W,B,Y),O&&W.isNodeMaterial&&O.onUpdateProgram(W,Mn,Bt));let Oa=!1,ts=!1,ws=!1,_e=Mn.getUniforms(),ln=Bt.uniforms;if(gt.useProgram(Mn.program)&&(Oa=!0,ts=!0,ws=!0),W.id!==J&&(J=W.id,ts=!0),Oa||rt!==E){gt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),_e.setValue(z,"projectionMatrix",E.projectionMatrix),_e.setValue(z,"viewMatrix",E.matrixWorldInverse);let tn=_e.map.cameraPosition;tn!==void 0&&tn.setValue(z,ui.setFromMatrixPosition(E.matrixWorld)),Be.logarithmicDepthBuffer&&_e.setValue(z,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(z,"isOrthographic",E.isOrthographicCamera===!0),rt!==E&&(rt=E,ts=!0,ws=!0)}if(Bt.needsLights&&(Rn.state.sunShadowMap.length>0&&_e.setValue(z,"sunShadowMap",Rn.state.sunShadowMap,ne),Rn.state.directionalShadowMap.length>0&&_e.setValue(z,"directionalShadowMap",Rn.state.directionalShadowMap,ne),Rn.state.spotShadowMap.length>0&&_e.setValue(z,"spotShadowMap",Rn.state.spotShadowMap,ne),Rn.state.pointShadowMap.length>0&&_e.setValue(z,"pointShadowMap",Rn.state.pointShadowMap,ne)),Y.isSkinnedMesh){_e.setOptional(z,Y,"bindMatrix"),_e.setOptional(z,Y,"bindMatrixInverse");let Le=Y.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),_e.setValue(z,"boneTexture",Le.boneTexture,ne))}Y.isBatchedMesh&&(_e.setOptional(z,Y,"batchingTexture"),_e.setValue(z,"batchingTexture",Y._matricesTexture,ne),_e.setOptional(z,Y,"batchingIdTexture"),_e.setValue(z,"batchingIdTexture",Y._indirectTexture,ne),_e.setOptional(z,Y,"batchingColorTexture"),Y._colorsTexture!==null&&_e.setValue(z,"batchingColorTexture",Y._colorsTexture,ne));let pi=$.morphAttributes;if((pi.position!==void 0||pi.normal!==void 0||pi.color!==void 0)&&N.update(Y,$,Mn),(ts||Bt.receiveShadow!==Y.receiveShadow)&&(Bt.receiveShadow=Y.receiveShadow,_e.setValue(z,"receiveShadow",Y.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&B.environment!==null&&(ln.envMapIntensity.value=B.environmentIntensity),ln.dfgLUT!==void 0&&(ln.dfgLUT.value=jv()),ts){if(_e.setValue(z,"toneMappingExposure",R.toneMappingExposure),Bt.needsLights&&op(ln,ws),vt&&W.fog===!0&&pt.refreshFogUniforms(ln,vt),pt.refreshMaterialUniforms(ln,W,at,Q,S.state.transmissionRenderTarget[E.id]),Bt.needsLights&&Bt.numLightProbeGrids>0){let Le=M,tn=0;for(let wi of S.state.lightProbeGridArray)wi.texture!==null&&(Le.textures[tn]=wi.texture,Le.min[tn]=wi.boundingBox.min,Le.max[tn]=wi.boundingBox.max,Le.resolution[tn]=wi.resolution,Le.intensity[tn]=wi.intensity,tn++);for(let wi in Le)Le[wi].length=tn;ln.probesSH.value=Le.textures,ln.probesMin.value=Le.min,ln.probesMax.value=Le.max,ln.probesResolution.value=Le.resolution,ln.probesIntensity.value=Le.intensity}Er.upload(z,fu(Bt),ln,ne)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Er.upload(z,fu(Bt),ln,ne),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(z,"center",Y.center),_e.setValue(z,"modelViewMatrix",Y.modelViewMatrix),_e.setValue(z,"normalMatrix",Y.normalMatrix),_e.setValue(z,"modelMatrix",Y.matrixWorld),W.uniformsGroups!==void 0){let Le=W.uniformsGroups;for(let tn=0,wi=Le.length;tn<wi;tn++){let mu=Le[tn];bt.update(mu,Mn),bt.bind(mu,Mn)}}return Mn}function op(E,B){E.ambientLightColor.needsUpdate=B,E.sunLights.needsUpdate=B,E.sunLightShadows.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function lp(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return it},this.setRenderTargetTextures=function(E,B,$){let W=Yt.get(E);W.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),Yt.get(E.texture).__webglTexture=B,Yt.get(E.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,B){let $=Yt.get(E);$.__webglFramebuffer=B,$.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,$=0){it=E,j=B,X=$;let W=null,Y=!1,vt=!1;if(E){let _t=Yt.get(E);if(_t.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(z.FRAMEBUFFER,_t.__webglFramebuffer),St.copy(E.viewport),Pt.copy(E.scissor),ht=E.scissorTest,gt.viewport(St),gt.scissor(Pt),gt.setScissorTest(ht),J=-1;return}else if(_t.__webglFramebuffer===void 0)ne.setupRenderTarget(E);else if(_t.__hasExternalTextures)ne.rebindTextures(E,Yt.get(E.texture).__webglTexture,Yt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Kt=E.depthTexture;if(_t.__boundDepthTexture!==Kt){if(Kt!==null&&Yt.has(Kt)&&(E.width!==Kt.image.width||E.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ne.setupDepthRenderbuffer(E)}}let Et=E.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(vt=!0);let qt=Yt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(qt[B])?W=qt[B][$]:W=qt[B],Y=!0):E.samples>0&&ne.useMultisampledRTT(E)===!1?W=Yt.get(E).__webglMultisampledFramebuffer:Array.isArray(qt)?W=qt[$]:W=qt,St.copy(E.viewport),Pt.copy(E.scissor),ht=E.scissorTest}else St.copy(zt).multiplyScalar(at).round(),Pt.copy(te).multiplyScalar(at).round(),ht=he;if($!==0&&(W=F),gt.bindFramebuffer(z.FRAMEBUFFER,W)&&gt.drawBuffers(E,W),gt.viewport(St),gt.scissor(Pt),gt.setScissorTest(ht),Y){let _t=Yt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+B,_t.__webglTexture,$)}else if(vt){let _t=B;for(let Et=0;Et<E.textures.length;Et++){let qt=Yt.get(E.textures[Et]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Et,qt.__webglTexture,$,_t)}}else if(E!==null&&$!==0){let _t=Yt.get(E.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_t.__webglTexture,$)}J=-1};function pu(E){let B=Yt.get(E);return(B.__readFormat!==E.format||B.__readType!==E.type)&&(B.__readFormat=E.format,B.__readType=E.type,B.__formatReadable=Be.textureFormatReadable(E.format),B.__typeReadable=Be.textureTypeReadable(E.type)),B}this.readRenderTargetPixels=function(E,B,$,W,Y,vt,Ft,_t=0){if(!(E&&E.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(Et=Et[Ft]),Array.isArray(Et)&&(Et=Et[0]),Et){let qt=gt.getBoundFramebuffer(z.READ_FRAMEBUFFER);gt.bindFramebuffer(z.READ_FRAMEBUFFER,Et);try{let Kt=E.textures[_t],me=Kt.format,kt=Kt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_t);let ue=pu(Kt);if(ue.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ue.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-W&&$>=0&&$<=E.height-Y&&z.readPixels(B,$,W,Y,ft.convert(me),ft.convert(kt),vt)}finally{gt.bindFramebuffer(z.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(E,B,$,W,Y,vt,Ft,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Yt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ft!==void 0&&(Et=Et[Ft]),Array.isArray(Et)&&(Et=Et[0]),Et)if(B>=0&&B<=E.width-W&&$>=0&&$<=E.height-Y){let qt=gt.getBoundFramebuffer(z.READ_FRAMEBUFFER);gt.bindFramebuffer(z.READ_FRAMEBUFFER,Et);let Kt=E.textures[_t],me=Kt.format,kt=Kt.type;E.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+_t);let ue=pu(Kt);if(ue.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ue.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Oe=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.bufferData(z.PIXEL_PACK_BUFFER,vt.byteLength,z.STREAM_READ),z.readPixels(B,$,W,Y,ft.convert(me),ft.convert(kt),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(z.READ_FRAMEBUFFER,qt);let Ie=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Pf(z,Ie,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,Oe),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,vt),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(Oe),z.deleteSync(Ie),vt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,B=null,$=0){let W=Math.pow(2,-$),Y=Math.floor(E.image.width*W),vt=Math.floor(E.image.height*W),Ft=B!==null?B.x:0,_t=B!==null?B.y:0;ne.setTexture2D(E,0),gt.activeTexture(z.TEXTURE0),z.copyTexSubImage2D(z.TEXTURE_2D,$,0,0,Ft,_t,Y,vt),gt.unbindTexture()},this.copyTextureToTexture=function(E,B,$=null,W=null,Y=0,vt=0){let Ft,_t,Et,qt,Kt,me,kt,ue,Oe,Ie=E.isCompressedTexture?E.mipmaps[vt]:E.image;if($!==null)Ft=$.max.x-$.min.x,_t=$.max.y-$.min.y,Et=$.isBox3?$.max.z-$.min.z:1,qt=$.min.x,Kt=$.min.y,me=$.isBox3?$.min.z:0;else{let _e=Math.pow(2,-Y);Ft=Math.floor(E.width*_e),_t=Math.floor(E.height*_e),E.isDataArrayTexture?Et=Ie.depth:E.isData3DTexture?Et=Math.floor(Ie.depth*_e):Et=1,qt=0,Kt=0,me=0}W!==null?(kt=W.x,ue=W.y,Oe=W.z):(kt=0,ue=0,Oe=0);let Re=ft.convert(B.format),yn=ft.convert(B.type),Bt;B.isData3DTexture?(ne.setTexture3D(B,0),Bt=z.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ne.setTexture2DArray(B,0),Bt=z.TEXTURE_2D_ARRAY):(ne.setTexture2D(B,0),Bt=z.TEXTURE_2D),gt.activeTexture(z.TEXTURE0),gt.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,B.flipY),gt.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),gt.pixelStorei(z.UNPACK_ALIGNMENT,B.unpackAlignment);let Rn=gt.getParameter(z.UNPACK_ROW_LENGTH),ye=gt.getParameter(z.UNPACK_IMAGE_HEIGHT),bs=gt.getParameter(z.UNPACK_SKIP_PIXELS),Mn=gt.getParameter(z.UNPACK_SKIP_ROWS),Oa=gt.getParameter(z.UNPACK_SKIP_IMAGES);gt.pixelStorei(z.UNPACK_ROW_LENGTH,Ie.width),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ie.height),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,qt),gt.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,me);let ts=E.isDataArrayTexture||E.isData3DTexture,ws=B.isDataArrayTexture||B.isData3DTexture;if(E.isDepthTexture){let _e=Yt.get(E),ln=Yt.get(B),pi=Yt.get(_e.__renderTarget),Le=Yt.get(ln.__renderTarget);gt.bindFramebuffer(z.READ_FRAMEBUFFER,pi.__webglFramebuffer),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let tn=0;tn<Et;tn++)ts&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(E).__webglTexture,Y,me+tn),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Yt.get(B).__webglTexture,vt,Oe+tn)),z.blitFramebuffer(qt,Kt,qt+Ft,Kt+_t,kt,ue,kt+Ft,ue+_t,z.DEPTH_BUFFER_BIT,z.NEAREST);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(Y!==0||E.isRenderTargetTexture||Yt.has(E)){let _e=Yt.get(E),ln=Yt.get(B);gt.bindFramebuffer(z.READ_FRAMEBUFFER,V),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,Z);for(let pi=0;pi<Et;pi++)ts?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,_e.__webglTexture,Y,me+pi):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,_e.__webglTexture,Y),ws?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ln.__webglTexture,vt,Oe+pi):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ln.__webglTexture,vt),Y!==0?z.blitFramebuffer(qt,Kt,qt+Ft,Kt+_t,kt,ue,kt+Ft,ue+_t,z.COLOR_BUFFER_BIT,z.NEAREST):ws?z.copyTexSubImage3D(Bt,vt,kt,ue,Oe+pi,qt,Kt,Ft,_t):z.copyTexSubImage2D(Bt,vt,kt,ue,qt,Kt,Ft,_t);gt.bindFramebuffer(z.READ_FRAMEBUFFER,null),gt.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ws?E.isDataTexture||E.isData3DTexture?z.texSubImage3D(Bt,vt,kt,ue,Oe,Ft,_t,Et,Re,yn,Ie.data):B.isCompressedArrayTexture?z.compressedTexSubImage3D(Bt,vt,kt,ue,Oe,Ie.width,Ie.height,Et,Re,Ie.data):z.texSubImage3D(Bt,vt,kt,ue,Oe,Ft,_t,Et,Re,yn,Ie):E.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,vt,kt,ue,Ft,_t,Re,yn,Ie.data):E.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,vt,kt,ue,Ie.width,Ie.height,Re,Ie.data):z.texSubImage2D(z.TEXTURE_2D,vt,kt,ue,Ft,_t,Re,yn,Ie);gt.pixelStorei(z.UNPACK_ROW_LENGTH,Rn),gt.pixelStorei(z.UNPACK_IMAGE_HEIGHT,ye),gt.pixelStorei(z.UNPACK_SKIP_PIXELS,bs),gt.pixelStorei(z.UNPACK_SKIP_ROWS,Mn),gt.pixelStorei(z.UNPACK_SKIP_IMAGES,Oa),vt===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&z.generateMipmap(Bt),gt.unbindTexture()},this.initRenderTarget=function(E){Yt.get(E).__webglFramebuffer===void 0&&ne.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?ne.setTextureCube(E,0):E.isData3DTexture?ne.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?ne.setTexture2DArray(E,0):ne.setTexture2D(E,0),gt.unbindTexture()},this.resetState=function(){j=0,X=0,it=null,gt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Kn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ge._getDrawingBufferColorSpace(t),e.unpackColorSpace=ge._getUnpackColorSpace()}};var Gt=Math.PI,de=.9144,Tt=(i,t,e)=>i<t?t:i>e?e:i,Ct=(i,t,e)=>i+(t-i)*e,hn=(i,t,e)=>(e=Tt((e-i)/(t-i),0,1),e*e*(3-2*e)),pe=(i,t)=>1-Math.exp(-i*t),un=(i,t)=>{let e=(t-i)%(2*Gt);return e>Gt&&(e-=2*Gt),e<-Gt&&(e+=2*Gt),e};var It=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Dt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Lt=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Ce=(i,t,e)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],Nn=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],He=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],We=i=>Math.hypot(i[0],i[1],i[2]),Ot=i=>{let t=We(i)||1e-9;return[i[0]/t,i[1]/t,i[2]/t]},Wn=(i,t,e)=>[Ct(i[0],t[0],e),Ct(i[1],t[1],e),Ct(i[2],t[2],e)],se=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],ke=i=>[-i[0],-i[1],-i[2],i[3]],Me=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},Xt=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],o=2*(n*t[2]-s*t[1]),l=2*(s*t[0]-e*t[2]),c=2*(e*t[1]-n*t[0]);return[t[0]+r*o+n*c-s*l,t[1]+r*l+s*o-e*c,t[2]+r*c+e*l-n*o]},pd=i=>{let t=Math.hypot(i[0],i[1],i[2],i[3])||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]},Qe=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=1;if(n<0&&(n=-n,s=-1),n>.9995)return pd([Ct(i[0],t[0]*s,e),Ct(i[1],t[1]*s,e),Ct(i[2],t[2]*s,e),Ct(i[3],t[3]*s,e)]);let r=Math.acos(n),o=1/Math.sin(r),l=Math.sin((1-e)*r)*o,c=Math.sin(e*r)*o*s;return[i[0]*l+t[0]*c,i[1]*l+t[1]*c,i[2]*l+t[2]*c,i[3]*l+t[3]*c]};var t_=(i,t,e)=>{let n=i[0],s=i[1],r=i[2],o=t[0],l=t[1],c=t[2],u=e[0],h=e[1],f=e[2],d=n+l+f,p;return d>0?(p=.5/Math.sqrt(d+1),[(c-h)*p,(u-r)*p,(s-o)*p,.25/p]):n>l&&n>f?(p=2*Math.sqrt(1+n-l-f),[.25*p,(o+s)/p,(u+r)/p,(c-h)/p]):l>f?(p=2*Math.sqrt(1+l-n-f),[(o+s)/p,.25*p,(h+c)/p,(u-r)/p]):(p=2*Math.sqrt(1+f-n-l),[(u+r)/p,(h+c)/p,.25*p,(s-o)/p])},qe=(i,t)=>{let e=Ot(i),n=Ce(t,e,-Nn(t,e));return We(n)<1e-5&&(n=Math.abs(e[1])<.9?He(e,[0,1,0]):He(e,[1,0,0])),n=Ot(n),t_(e,n,He(e,n))};var Gh=(i,t)=>{let e=Nn(i,t);return pd([t[0]*e,t[1]*e,t[2]*e,i[3]||1e-9])},ql=7,Ir=i=>{ql=i||7},jt=()=>(ql=ql*16807%2147483647,ql/2147483647);var K={},e_=["thumb","index","middle","ring","pinky"];function gd(i,t,e){K.H=i,K.NB=i.bones.length,K.name=i.bones,K.par=i.parent,K.ix={},i.bones.forEach((o,l)=>K.ix[o]=l);let n=i.j.map(o=>[o[0],o[1]+.82,o[2]]),s=i.tips.map(o=>[o[0],o[1]+.82,o[2]]);K.J=[n,n,n,n],K.tips=[s,s,s,s],K.M=t,K.CB=t._bones,K.cb=K.CB.map(o=>K.ix[o]),K.q16=new Int16Array(e),K.NC=K.CB.length,K.ci={},K.CB.forEach((o,l)=>K.ci[o]=l),K.cp=t._parent.map(o=>o?K.ci[o]:-1);let r=(o,l=1)=>K.J[l][K.ix[o]];K.fing=[];for(let[o,l,c]of[["L",1,0],["R",-1,6]]){let u=Ot(It(r("index1"+o),r("pinky1"+o))),h=Ot(It(r("middle1"+o),r("hand"+o))),f=Ot(He(u,h));l<0&&(f=Lt(f,-1));let d=It(r("thumb3"+o),r("hand"+o));Nn(f,d)<0&&(f=Lt(f,-1)),K["palm"+o]=f,K["side"+o]=u,K["mid"+o]=h,K["handF"+o]=qe(h,f),e_.forEach((x,y)=>{for(let b=1;b<4;b++){let M=K.ix[x+b+o],w=K.J[1][M],S=b<3?K.J[1][K.ix[x+(b+1)+o]]:K.tips[1][c+y],v=Ot(It(S,w)),T=y?Ot(He(v,f)):Ot(He(v,Ot(Dt(Lt(f,.75),Lt(u,-.75)))));K.fing.push({b:M,ax:T,i:y,k:b,s:o,spread:f})}});let p=It(r("fa"+o),r("ua"+o)),g=It(r("hand"+o),r("fa"+o));K["uaF"+o]=qe(p,He(p,g)),K["faF"+o]=qe(g,He(p,g)),K["uaD"+o]=Ot(p),K["faD"+o]=Ot(g);let _=It(r("shin"+o),r("thigh"+o)),m=It(r("foot"+o),r("shin"+o));K["thF"+o]=qe(_,[1,0,0]),K["shF"+o]=qe(m,[1,0,0]),K["ftD"+o]=Ot(It(r("toe"+o),r("foot"+o)))}K.hipH=K.J.map(o=>o[0][1]),K.leg=K.J.map(o=>We(It(o[K.ix.shinL],o[K.ix.thighL]))+We(It(o[K.ix.footL],o[K.ix.shinL])))}var Lr=()=>({q:new Float32Array(K.NC*4),r:[0,.95,0]});function Hh(i,t,e){let n=t*4,s=i.q;s[n]=e[0],s[n+1]=e[1],s[n+2]=e[2],s[n+3]=e[3]}var md=(i,t)=>{let e=t*4,n=i.q;return[n[e],n[e+1],n[e+2],n[e+3]]};function xd(i,t){i.q.set(t.q),i.r[0]=t.r[0],i.r[1]=t.r[1],i.r[2]=t.r[2]}var Vh=1/32767;function ms(i,t,e){let n=K.M[t],s=n.n,r,o,l;if(n.loop&&n.T)e=(e%s+s)%s,r=Math.floor(e),o=(r+1)%s,l=e-r;else if(n.loop){let m=2*(s-1);e=(e%m+m)%m,e>s-1&&(e=m-e),r=Math.min(s-2,Math.floor(e)),o=r+1,l=e-r}else e=Tt(e,0,s-1),r=Math.min(s-2,Math.floor(e)),o=r+1,l=e-r;let c=K.q16,u=K.NC*4,h=n.q/2+r*u,f=n.q/2+o*u,d=i.q,p=1-l;for(let m=0;m<u;m+=4){let y=c[h+m]*c[f+m]+c[h+m+1]*c[f+m+1]+c[h+m+2]*c[f+m+2]+c[h+m+3]*c[f+m+3]<0?-l*Vh:l*Vh,b=p*Vh,M=c[h+m]*b+c[f+m]*y,w=c[h+m+1]*b+c[f+m+1]*y,S=c[h+m+2]*b+c[f+m+2]*y,v=c[h+m+3]*b+c[f+m+3]*y,T=1/Math.hypot(M,w,S,v);d[m]=M*T,d[m+1]=w*T,d[m+2]=S*T,d[m+3]=v*T}let g=n.r/2+r*3,_=n.r/2+o*3;for(let m=0;m<3;m++)i.r[m]=(c[g+m]*p+c[_+m]*l)/4e3;return i}function gs(i,t,e,n,s=!0){if(e<=0)return;let r=i.q,o=t.q;for(let l=0,c=0;l<K.NC;l++,c+=4){let u=n?e*n[l]:e;if(u<=0)continue;let f=r[c]*o[c]+r[c+1]*o[c+1]+r[c+2]*o[c+2]+r[c+3]*o[c+3]<0?-u:u,d=1-u,p=r[c]*d+o[c]*f,g=r[c+1]*d+o[c+1]*f,_=r[c+2]*d+o[c+2]*f,m=r[c+3]*d+o[c+3]*f,x=1/(Math.hypot(p,g,_,m)||1);r[c]=p*x,r[c+1]=g*x,r[c+2]=_*x,r[c+3]=m*x}if(s){let l=n?e*n[0]:e;for(let c=0;c<3;c++)i.r[c]=Ct(i.r[c],t.r[c],l)}}var ks=i=>Float32Array.from(K.CB,(t,e)=>i(t)?1:0),Xl=class{constructor(t=1,e=1,n=null){this.k=t,this.size=e,this.W=new Array(K.NB),this.P=new Array(K.NB),this.J=n?n.J:K.J[t],this.lg=n?n.leg:K.leg[1],this.fing=new Float32Array(30),this.fT=new Float32Array(30),this.spread=[0,0],this.m=new Float32Array(K.NB*12);for(let s=0;s<K.NB;s++)this.W[s]=[0,0,0,1],this.P[s]=[0,0,0]}fk(t,e,n,s,r){let{W:o,J:l}=this,c=this.size,u=Me([0,1,0],r),h=this.lg/K.leg[1],f=Xt(u,[t.r[0]*h*c,0,t.r[2]*h*c]);this.P[0]=[e+f[0],n+t.r[1]*h*c,s+f[2]],o[0]=se(u,md(t,0)),this.kids(t)}kids(t,e=1){let{W:n,J:s,size:r}=this;for(let o=e;o<K.NC;o++){let l=K.cb[o],c=K.cb[K.cp[o]];n[l]=se(n[c],md(t,o));let u=Xt(n[c],It(s[l],s[c]));this.P[l]=Ce(this.P[c],u,r)}}arm(t){let e=K.ix,n=this.J,s=this.size,r=e["ua"+t],o=e["fa"+t],l=e["hand"+t];this.P[o]=Ce(this.P[r],Xt(this.W[r],It(n[o],n[r])),s),this.P[l]=Ce(this.P[o],Xt(this.W[o],It(n[l],n[o])),s)}leg(t){let e=K.ix,n=this.J,s=this.size,r=e["thigh"+t],o=e["shin"+t],l=e["foot"+t],c=e["toe"+t];this.P[o]=Ce(this.P[r],Xt(this.W[r],It(n[o],n[r])),s),this.P[l]=Ce(this.P[o],Xt(this.W[o],It(n[l],n[o])),s),this.P[c]=Ce(this.P[l],Xt(this.W[l],It(n[c],n[l])),s)}ik(t,e,n,s,r,o){if(s<=.002)return;let l=K.ix,c=this.J,u=this.size,h=t==="arm"?l["ua"+e]:l["thigh"+e],f=t==="arm"?l["fa"+e]:l["shin"+e],d=t==="arm"?l["hand"+e]:l["foot"+e],p=this.P[h],g=We(It(c[f],c[h]))*u,_=We(It(c[d],c[f]))*u,m=It(n,p),x=We(m),y=(g+_)*.998,b=Math.abs(g-_)+.06;(x>y||x<b)&&(m=Lt(Ot(m),Tt(x,b,y)),x=We(m),n=Dt(p,m));let M=Ot(m),w=r?Ce(r,M,-Nn(r,M)):null;if(!w||We(w)<.05){let J=It(this.P[f],p),rt=It(this.P[d],this.P[f]);w=He(J,rt),w=Ce(w,M,-Nn(w,M))}w=Ot(w);let S=Tt((g*g+x*x-_*_)/(2*g*x),-1,1),v=Math.acos(S),T=Xt(Me(w,-v),M);t!=="arm"&&(T=Xt(Me(w,-v),M));let I=Ce(p,T,g),R=It(n,I),D=t==="arm"?K["uaF"+e]:K["thF"+e],O=t==="arm"?K["faF"+e]:K["shF"+e],F=se(qe(T,w),ke(D)),V=se(qe(R,w),ke(O)),Z=this.W[d],j=Qe(this.W[h],F,s),X=Qe(this.W[f],V,s),it=se(ke(this.W[f]),Z);this.W[h]=j,this.W[f]=X,t==="arm"?(this.arm(e),this.W[d]=o?Qe(se(X,it),o,s):se(X,it)):this.leg(e)}handQ(t,e,n){return se(qe(e,n),ke(K["handF"+t]))}grip(t,e,n=e,s=0){let r=t==="L"?0:15;for(let o=0;o<5;o++)for(let l=0;l<3;l++)this.fT[r+o*3+l]=o?(Array.isArray(e)?e[o-1]:e)*[1.05,1.15,.8][l]:n*[.45,.5,.6][l];this.spread[r?1:0]=s}finish(t=1){let{W:e,P:n,J:s,size:r,m:o}=this,l=K.ix,c=1-Math.exp(-14*t);for(let u=0;u<30;u++)this.fing[u]+=(this.fT[u]-this.fing[u])*c;for(let u of"LR"){let h=l["ua"+u],f=l["uaT"+u],d=l["fa"+u],p=l["faT"+u],g=l["hand"+u],_=se(ke(e[l["clav"+u]]),e[h]),m=Gh(_,K["uaD"+u]);e[f]=e[h],n[f]=Ce(n[h],Xt(e[h],It(s[f],s[h])),r),this["_u"+u]=se(e[h],Qe([0,0,0,1],ke(m),.55));let x=se(ke(e[d]),e[g]),y=Gh(x,K["faD"+u]);e[p]=se(e[d],Qe([0,0,0,1],y,.6)),n[p]=Ce(n[d],Xt(e[d],It(s[p],s[d])),r)}for(let u=0;u<30;u++){let h=K.fing[u],f=h.b,d=K.par[f],p=Me(h.ax,this.fing[u]);if(h.k===1&&h.i){let g=this.spread[u<15?0:1];g&&(p=se(Me(h.spread,g*(h.i-2.4)*(u<15?-1:1)),p))}e[f]=se(e[d],p),n[f]=Ce(n[d],Xt(e[d],It(s[f],s[d])),r)}for(let u=0,h=0;u<K.NB;u++,h+=12){let f=u===l.uaL?this._uL:u===l.uaR?this._uR:e[u],d=n[u],p=s[u],g=f[0],_=f[1],m=f[2],x=f[3],y=(1-2*(_*_+m*m))*r,b=2*(g*_-m*x)*r,M=2*(g*m+_*x)*r,w=2*(g*_+m*x)*r,S=(1-2*(g*g+m*m))*r,v=2*(_*m-g*x)*r,T=2*(g*m-_*x)*r,I=2*(_*m+g*x)*r,R=(1-2*(g*g+_*_))*r;o[h]=y,o[h+1]=b,o[h+2]=M,o[h+3]=d[0]-(y*p[0]+b*p[1]+M*p[2]),o[h+4]=w,o[h+5]=S,o[h+6]=v,o[h+7]=d[1]-(w*p[0]+S*p[1]+v*p[2]),o[h+8]=T,o[h+9]=I,o[h+10]=R,o[h+11]=d[2]-(T*p[0]+I*p[1]+R*p[2])}}};var Gs=null,Yl=null,Jl={},Aa=["hero","l0","l1","l2","r0","r1"],Zl=2048,n_={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array},li=i=>new n_[i[2]](Yl,i[0],i[1]);function yd(i,t){Gs=i,Yl=t;for(let e of Aa){let n=Gs[e];Jl[e]={n:n.n,rows:Math.ceil(n.n/Zl),p:li(n.p),wd:li(n.wd),ix:li(n.ix),m:Object.fromEntries(Object.entries(n.m).map(([s,[r,o,l]])=>[s,[new Uint16Array(Yl,r,l),new Int16Array(Yl,o,l*3)]]))}}}var Md=i=>Jl[i],i_=i=>{let t=Gs.cal,e=t.k,n=e.length,s=e.map(l=>i[l]||0),r=t.v[0],o=1+n;for(let l=0;l<n;l++)r+=t.v[1+l]*s[l];for(let l=0;l<n;l++)for(let c=l;c<n;c++)r+=t.v[o++]*s[l]*s[c];return r},vd=i=>{let t=Gs.cal,e=t.h0;return t.k.forEach((n,s)=>e+=t.dh[s]*(i[n]||0)),e},Wh={QB:{ht:75,wt:220,fat:.35,belly:.12,frame:.1,arms:0,legs:.1,glute:.1,neck:.1},RB:{ht:70,wt:214,fat:.18,belly:.05,frame:.2,arms:.4,legs:.9,glute:.6,neck:.4},WR:{ht:72,wt:195,fat:.12,belly:0,frame:.05,arms:.1,legs:.1,glute:.1,neck:0},TE:{ht:77,wt:250,fat:.35,belly:.15,frame:.4,arms:.4,legs:.4,glute:.3,neck:.4},OT:{ht:78,wt:315,fat:.62,belly:.55,frame:.55,arms:.35,legs:.35,glute:.5,neck:.6},OG:{ht:76,wt:318,fat:.68,belly:.75,frame:.6,arms:.45,legs:.5,glute:.6,neck:.8},C:{ht:75,wt:305,fat:.66,belly:.7,frame:.55,arms:.4,legs:.5,glute:.55,neck:.8},DE:{ht:77,wt:270,fat:.32,belly:.15,frame:.55,arms:.6,legs:.45,glute:.35,neck:.6},DT:{ht:75,wt:312,fat:.62,belly:.8,frame:.65,arms:.6,legs:.6,glute:.6,neck:.9},LB:{ht:74,wt:236,fat:.26,belly:.08,frame:.4,arms:.45,legs:.5,glute:.35,neck:.5},CB:{ht:71,wt:192,fat:.1,belly:0,frame:0,arms:.1,legs:.2,glute:.1,neck:0},S:{ht:72,wt:205,fat:.15,belly:.02,frame:.15,arms:.25,legs:.3,glute:.2,neck:.2}},s_=2.2046;function Sd(i){let t=u=>i[u]||0,e=Tt(i.fat??.3,0,1),n={frame:t("frame"),arms:t("arms"),legs:t("legs"),glute:t("glute"),neck:t("neck"),legL:t("legL"),armL:t("armL"),face:t("face"),jaw:t("jaw"),asym:t("asym"),padS:t("padS"),padL:t("padL"),loose:t("loose"),hem:t("hem"),plate:t("plate"),locS:t("locS")},s=u=>{let h={...n};return u>=0?(h.heavy=u*(.25+1.25*e),h.thick=u*(1.05-.95*e),h.lean=0):(h.lean=-u,h.heavy=h.thick=0),h.soft=Tt(e*1.05-.12*(u>0?u:0),0,1),h.belly=t("belly")*(.8+.35*Math.max(0,u)),h},r=u=>{let h=i.ht*.254/vd(u);return i_(u)*h*h*h*Ct(1.055,1.005,e)*s_},o=-1.5,l=2.4;for(let u=0;u<26;u++){let h=(o+l)/2;r(s(h))<i.wt?o=h:l=h}let c=s((o+l)/2);return{w:c,size:i.ht*.254/vd(c),lbs:r(c),m:(o+l)/2}}function bd(i){let t=Gs.j.map(n=>[n[0],n[1]+.82,n[2]]);for(let n in Gs.dj){let s=i[n];if(!s)continue;let r=Gs.dj[n];for(let o=0;o<t.length;o++)for(let l=0;l<3;l++)t[o][l]+=r[o][l]*s}let e=K.ix;return{J:t,leg:We(It(t[e.shinL],t[e.thighL]))+We(It(t[e.footL],t[e.shinL]))}}var _d={};function qh(i,t,e,n){let s=Jl[i],r=s.n,o=_d[i]||(_d[i]={P:new Float32Array(r*3),N:new Float32Array(r*3)}),l=o.P,c=o.N;l.set(s.p),c.fill(0);for(let d in s.m){let p=t[d];if(!p)continue;let[g,_]=s.m[d];for(let m=0,x=0;m<g.length;m++,x+=3){let y=g[m]*3;l[y]+=_[x]*p,l[y+1]+=_[x+1]*p,l[y+2]+=_[x+2]*p}}let u=s.ix,h=s.wd;for(let d=0;d<u.length;d+=3){let p=u[d]*3,g=u[d+1]*3,_=u[d+2]*3,m=l[g]-l[p],x=l[g+1]-l[p+1],y=l[g+2]-l[p+2],b=l[_]-l[p],M=l[_+1]-l[p+1],w=l[_+2]-l[p+2],S=x*w-y*M,v=y*b-m*w,T=m*M-x*b;for(let I=0;I<3;I++){let R=h[u[d+I]]*3;c[R]+=S,c[R+1]+=v,c[R+2]+=T}}let f=n*s.rows*Zl*4;for(let d=0;d<r;d++,f+=4){let p=d*3,g=h[d]*3,_=c[g],m=c[g+1],x=c[g+2],y=1/(Math.abs(_)+Math.abs(m)+Math.abs(x)||1);if(_*=y,m*=y,x*=y,x<0){let b=(1-Math.abs(m))*(_<0?-1:1);m=(1-Math.abs(_))*(m<0?-1:1),_=b}e[f]=l[p],e[f+1]=l[p+1],e[f+2]=l[p+2],e[f+3]=(Math.round((_*.5+.5)*255)<<8|Math.round((m*.5+.5)*255))-32768}}function wd(i,t){let e=Jl[i],n=new Int16Array(Zl*e.rows*t*4),s=new ei(n,Zl,e.rows*t,Ar,pa);return s.internalFormat="RGBA16I",s.minFilter=s.magFilter=Ne,s.generateMipmaps=!1,s.unpackAlignment=4,s.needsUpdate=!0,s}var Ge={braceL:1,braceR:2,elbowL:4,elbowR:8,forearm:16,wrist:32,coach:64,towelF:128,towelB:256,roll:512,spat:1024,visor:2048,mouth:4096};var Fi=112,Zi={sun:{value:new Te(.3,.8,.2,1)},stand:{value:new Te(0,0,0,0)}},Dr=`
uniform vec4 uSunD; uniform vec4 uStand;
float hs1(float x){return fract(sin(x*127.1)*43758.5);}
float stadSun(vec3 p){
  if(uSunD.w<.5)return 1.;
  // the near and far stands are walls at z = zc +- d with a stepped roofline
  float zc=24.38,side=sign(uSunD.z),d=uStand.x; float t=(zc+side*d-p.z)/uSunD.z; vec3 q=p+uSunD.xyz*t;
  float x=q.x-54.86, top=uStand.y*(1.-smoothstep(62.,96.,abs(x))*.55); top+=step(abs(x),31.)*uStand.z; 
  float s1=smoothstep(-.35,.35,q.y-top);
  float sx=sign(uSunD.x); float t2=(54.86+sx*uStand.w-p.x)/uSunD.x; float s2=1.;
  if(abs(uSunD.x)>.02){vec3 r=p+uSunD.xyz*t2; s2=smoothstep(-.35,.35,r.y-uStand.y*.62*(1.-smoothstep(20.,40.,abs(r.z-zc))));}
  return min(s1,s2);}
`,Td=`
attribute float iRow; attribute vec4 si; attribute vec4 sw; attribute vec4 pt; attribute vec4 hm;
uniform highp sampler2D uBones; uniform highp sampler2D uAct; uniform highp isampler2D uShp; uniform int uRows;
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
flat varying vec4 vA4; flat varying vec4 vA5; flat varying vec4 vA6; flat varying vec4 vA7;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP; varying vec4 vHm;
mat4 bM(float b,int r){int x=int(b+.5)*3;vec4 a=texelFetch(uBones,ivec2(x,r),0),c=texelFetch(uBones,ivec2(x+1,r),0),d=texelFetch(uBones,ivec2(x+2,r),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 skinM(){int r=int(iRow+.5);return bM(si.x,r)*sw.x+bM(si.y,r)*sw.y+bM(si.z,r)*sw.z+bM(si.w,r)*sw.w;}
vec3 sP,sN;
void shp(){int s=int(texelFetch(uAct,ivec2(4,int(iRow+.5)),0).w+.5);ivec4 q=texelFetch(uShp,ivec2(gl_VertexID%2048,gl_VertexID/2048+s*uRows),0);sP=vec3(q.xyz)/32767.*1.6;int w=q.w+32768;vec2 e=vec2(float(w>>8),float(w&255))/255.*2.-1.;vec3 n=vec3(e,1.-abs(e.x)-abs(e.y));if(n.z<0.)n.xy=(1.-abs(n.yx))*vec2(n.x<0.?-1.:1.,n.y<0.?-1.:1.);sN=normalize(n);}
bool bitOn(float f,int b){return (int(f+.5)&b)!=0;}
float hs(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
// which pieces this man is wearing, and the thickness of his beard
bool gone(){ float part=floor(pt.w*255.+.5); int r=int(iRow+.5); vec4 a1=texelFetch(uAct,ivec2(1,r),0),a3=texelFetch(uAct,ivec2(3,r),0),a4=texelFetch(uAct,ivec2(4,r),0),a5=texelFetch(uAct,ivec2(5,r),0); float g=a4.x;
    bool hel=a4.z>.5;
    if(part==4.||part==5.||part==6.||part==7.||part==13.||part==14.){ if(!hel)return true; if(part==7.&&a1.x<.5)return true; if(part==5.&&a4.y>.5&&a4.y<1.5)return true; if(part==13.&&(a4.y<.5||a4.y>1.5))return true; if(part==14.&&a4.y<1.5)return true; }
    if(part>14.&&part<34.){
      if(part==15.&&!bitOn(g,1)||part==16.&&!bitOn(g,2)||part==17.&&!bitOn(g,4)||part==18.&&!bitOn(g,8)||part==19.&&!bitOn(g,16)||part==20.&&!bitOn(g,32)||part==21.&&!bitOn(g,64)||part==22.&&!bitOn(g,128)||part==23.&&!bitOn(g,256)||part==25.&&!bitOn(g,512))return true;
      if(part==26.&&a5.x!=1.||part==27.&&a5.x!=2.)return true;
      if(part>=30.){ if(hel||part-27.!=a5.z)return true; } }
    // the man you are: nothing on the head
    if(a3.x>.5){float hw=0.; for(int i=0;i<4;i++){float b=i==0?si.x:i==1?si.y:i==2?si.z:si.w,w=i==0?sw.x:i==1?sw.y:i==2?sw.z:sw.w; if(b>=4.&&b<=5.)hw+=w;} if(hw>.35||(part>3.5&&part<7.5)||part==10.||part==13.||part==14.||part==24.||part==25.||part==26.||part==27.||part>=30.)return true; if(part==1.&&a3.x<1.5){ vec3 q=position*1.6; if(q.y>.80&&length(vec2(q.x,q.z-.02))<.17)return true; } }
    return false; }
`;function r_(i){let t={};for(let e of Aa){let n=i[e],s=new ri;s.setIndex(new ze(li(n.ix),1)),s.setAttribute("position",new ze(li(n.p),3,!0)),s.setAttribute("normal",new ze(li(n.n_),4,!0)),s.setAttribute("uv",new ze(li(n.uv),2,!0)),s.setAttribute("si",new ze(li(n.si),4,!1)),s.setAttribute("sw",new ze(li(n.sw),4,!0)),s.setAttribute("pt",new ze(li(n.pt),4,!0)),s.setAttribute("hm",new ze(li(n.hm),4,!0)),s.instanceCount=0,t[e]=s}return t}var a_=`
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP;
flat varying vec4 vA4; flat varying vec4 vA5; flat varying vec4 vA6; flat varying vec4 vA7; varying vec4 vHm;
uniform sampler2D tHair; uniform sampler2D tSkin,tSkinN,tCloth,tHelm,tWeave,tDig,tName; uniform vec3 uTeam[32]; uniform float uNear;
#ifdef HERO
uniform sampler2D tHand,tHandN;
#endif
vec3 oN; float oPart; float oGloss; vec3 oSSS;
vec3 TC(int i){return uTeam[int(vA0.x+.5)*8+i];}
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
vec3 pert(vec3 N,vec3 P,vec2 uv,vec2 n,float k){
  vec3 q0=dFdx(P),q1=dFdy(P);vec2 s0=dFdx(uv),s1=dFdy(uv);vec3 q1p=cross(q1,N),q0p=cross(N,q0);vec3 Tn=q1p*s0.x+q0p*s1.x,B=q1p*s0.y+q0p*s1.y;float d=max(dot(Tn,Tn),dot(B,B));if(d<=1e-20)return N;float s=inversesqrt(d);
  return normalize(Tn*n.x*k*s+B*n.y*k*s+N);}
vec2 dig(float num,vec2 p,vec2 dx,vec2 dy){ // p in 0..1 box covering the whole number
  if(p.x<0.||p.x>1.||p.y<0.||p.y>1.)return vec2(0.);
  float a=floor(num/10.),b=mod(num,10.);float c;vec2 q=p;vec2 gx=dx,gy=dy;
  if(num<10.){q.x=(p.x-.25)*2.;if(q.x<0.||q.x>1.)return vec2(0.);c=b;}else if(p.x<.5){c=a;q.x=p.x*2.;}else{c=b;q.x=p.x*2.-1.;}
  return textureGrad(tDig,vec2((c+.03+q.x*.94)/10.,q.y),dx*vec2(.19,1.),dy*vec2(.19,1.)).rg;}
`,o_=`
  float part=floor(vPt.w*255.+.5); oPart=part; vec3 N0=normalize(vNormal)*(gl_FrontFacing?1.:-1.); vec3 col=vec3(.5); float ro=.7,me=0.,ao=1.; vec3 P=-vViewPosition; oSSS=vec3(0.); oGloss=0.; float dist=length(vViewPosition); float nearK=1.-smoothstep(5.,13.,dist);
  vec3 rp=vRest;
  if(part<.5||part==10.){
    float tone=vA0.z; vec2 su=vec2(vU.x*.5,vU.y); vec3 cd=texture2D(tSkin,su).rgb, cl=texture2D(tSkin,su+vec2(.5,0.)).rgb; vec2 sn=texture2D(tSkinN,vU).rg*2.-1.;
    #ifdef HERO
      vec2 hu=(vU-vec2(.3516,0.))/vec2(.42,.209); if(hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.&&vPt.z>.02){vec2 h2=vec2(hu.x,hu.y*.5);cd=texture2D(tHand,h2+vec2(0.,.5)).rgb;cl=texture2D(tHand,h2).rgb;sn=(texture2D(tHandN,hu).rg*2.-1.)*1.2;}
    #endif
    col=mix(cd,cl,tone); col=pow(max(col,0.),vec3(2.2)); col=mix(vec3(dot(col,vec3(.3,.59,.11))),col,mix(.95,.68,tone)); col*=mix(vec3(1.02,.99,.97),vec3(.66,.67,.69),tone)*(.88+.24*vA0.w); ro=.58-.16*vA2.w; 
    ro+=.12*(vn(vU*420.)-.5); N0=pert(N0,P,vU,sn,.7*nearK+.15); oSSS=vec3(.15,.05,.03)*(.35+.55*tone); oGloss=vA2.w;
    float arm=vPt.x,leg=vPt.y,hand=vPt.z; float left=step(0.,rp.x);
    col*=.88+.24*vn(rp.xy*13.+rp.zz*7.+vA3.w*31.); col*=mix(vec3(1.),vec3(1.10,.94,.90),smoothstep(.55,.8,vn(rp.zy*17.+vA3.w*11.))*(1.-tone)*.8);
    if(vA7.x>.5&&arm>.02&&hand<.5&&(vA7.x>2.5||(vA7.x>1.5?left>.5:left<.5))){ // sleeve of ink: panels, line work and shading that follow the arm
      vec2 q=vec2(rp.z*30.+rp.y*9.,arm*13.+vA3.w*40.); vec2 w=q+vec2(vn(q*1.3),vn(q*1.3+7.))*2.2; float a=vn(w*.9),b=vn(w*2.1+3.),c=abs(vn(w*1.4+9.)-.5); float ink=smoothstep(.50,.56,a)*(.45+.5*b); ink=max(ink,smoothstep(.035,.012,c)*.9); ink=max(ink,smoothstep(.52,.60,vn(w*3.4+21.))*.42);
      ink*=smoothstep(.02,.08,arm)*smoothstep(.93,.88,arm)*(.55+.45*vn(q*6.)); col=mix(col,col*vec3(.13,.16,.20)+vec3(.004,.006,.009),ink*.86); }
    { vec3 hc=vA6.rgb; float st=vA5.z,s=vHm.x,bd=vHm.y*vA5.w; float fine=vn(vU*1500.)*.6+vn(vU*760.+3.)*.4;
      if(s>.02){ float up=smoothstep(1.03,1.13,rp.y); float dn=st<.5?.10:st<1.5?.80:st<2.5?mix(.05,1.,up):.9; float hl=smoothstep(1.-s*1.02-.12,1.-s*1.02+.22,.25+fine*.6); float d=hl*dn; col=mix(col,hc*(.5+.9*fine),d*.94); ro=mix(ro,.78,d); oSSS*=1.-d; oGloss*=1.-d; }
      if(bd>.02){ float d=smoothstep(1.-bd-.12,1.-bd+.30,fine*.85+.10); d*=vA5.w<.5?.62:.96; col=mix(col,hc*(.45+1.0*fine),d); ro=mix(ro,.8,d); oSSS*=1.-d; oGloss*=1.-d; }
      vec2 e=vec2(abs(rp.x)-.0335,rp.y-(1.0905+.0028*vn(vec2(vA3.w*9.,1.)))); e.y-=.0055*(1.-pow(abs(e.x-.004)/.021,2.)); if(vHm.z>.5&&rp.z>.07){float bw=smoothstep(.0225,.014,abs(e.x))*smoothstep(.0046,.0016,abs(e.y))*(.55+.5*vn(vec2(rp.x*1500.+rp.y*600.,rp.y*380.))); col=mix(col,hc*.8,clamp(bw,0.,.88));}
    }
    float sl=arm>.001?mix(vA1.z,vA1.y,left):0.; // 0 bare, 1 full sleeve, 2 elbow band, 3 wrist tape, 4 half sleeve
    float cov=0.; if(sl>.5&&sl<1.5)cov=step(arm,.955); else if(sl>1.5&&sl<2.5)cov=step(.42,arm)*step(arm,.62); else if(sl>2.5&&sl<3.5)cov=step(.90,arm)*step(arm,.985); else if(sl>3.5)cov=step(arm,.70);
    vec3 sc=sl>2.5&&sl<3.5?vec3(.82):TC(7);
    if(cov>.5&&hand<.5){vec2 w=texture2D(tWeave,vec2(arm*22.,vU.y*60.)).rg*2.-1.;col=sc;ro=.72;N0=pert(normalize(vNormal),P,vU,w,.18*nearK);oSSS=vec3(0.);oGloss=0.;ao=.85+.15*vn(vU*300.);}
    float gl=vA1.w; if(gl>.5&&(hand>.5||arm>.945)&&arm>.001){ // receiver gloves: tacky palm, knit back, cuff
      vec3 gc=gl<1.5?vec3(.86):gl<2.5?vec3(.025):TC(0)*.9; float palm=smoothstep(.2,-.2,dot(normalize(vRN),vec3(0.,.5,.6)*vec3(left*2.-1.,1.,1.))); vec2 w=texture2D(tWeave,vU*vec2(46.)).rg*2.-1.; float seam=smoothstep(.06,.0,abs(fract(vU.x*38.)-.5))*.0;
      col=mix(gc,gl<1.5?vec3(.55):vec3(.10),palm*.55); ro=mix(.62,.38,palm); if(arm<.965&&hand<.5)col=gl<1.5?TC(1)*.8+.03:vec3(.7); N0=pert(normalize(vNormal),P,vU,w,.28*nearK); oSSS=vec3(0.);oGloss=0.;}
    if(leg>.001){float ss=vA2.x; float topS=(ss<.5?.46:ss<1.5?.17:.64)+vA6.w*(left*2.-1.); if(leg>topS){ // socks
        vec3 kc=TC(6); float band=leg-topS; if(band<.035)kc=mix(TC(1),kc,.15); float rib=abs(sin(vU.x*900.)); col=kc*(.86+.14*rib); ro=.86; ao=1.-.25*smoothstep(.02,.0,band); N0=normalize(vNormal);oSSS=vec3(0.);oGloss=0.;if((int(vA4.x+.5)&1024)!=0&&leg>.865){float wr=smoothstep(.35,.5,abs(fract(leg*70.+rp.x*22.)-.5));col=vec3(.74)*(1.-.28*wr);ro=.7;}}
      else if(false&&leg>.10&&leg<.24){col=mix(vec3(.02),TC(1),.0);ro=.6;oSSS=vec3(0.);oGloss=0.;} }
    if(part==10.){vec2 e=vU*2.-1.;float r=length(e);col=mix(vec3(.62,.58,.55),vec3(.055,.025,.012),smoothstep(.46,.42,r));col*=1.-.95*smoothstep(.19,.16,r);ro=.06;oSSS=vec3(0.);N0=normalize(vNormal);oGloss=0.;}
    ao*=1.-.75*smoothstep(1.42,1.60,rp.y+.0)*step(arm,.001)*step(leg,.001);
  }
  else if(part<1.5){ // jersey
    vec4 c=texture2D(tCloth,vec2(vU.x*.5,vU.y)); ao=clamp((c.b-.35)/.65,0.,1.); ao=.45+.55*ao; N0=pert(N0,P,vU,c.rg*2.-1.,1.25);
    vec2 wu=rp.xy*vec2(1.,1.)*17.+vec2(rp.z*9.,0.); vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.22*nearK); 
    col=TC(0); float sx=vPt.x, v=vPt.y*.68+.27; float back=step(vRN.z,0.);
    if(sx>.80&&sx<.965)col=TC(1); if(sx>.86&&sx<.905)col=TC(0);
    float nr=length(vec2(rp.x*1.02,rp.z-.018)); if(v>.76&&nr<.128)col=TC(1);
    float isTV=step(.35,vRN.y);
    vec2 np=vec2((back>.5?-rp.x:rp.x)/ (back>.5?.27:.25)+.5,(v-(back>.5?.525:.535))/(back>.5?.245:.205));
    vec2 ndx=dFdx(np),ndy=dFdy(np); if(abs(ndx.x)+abs(ndy.x)>.4){ndx=vec2(.02);ndy=vec2(.02);} if(abs(vRN.z)>.30&&vA0.x<1.5){vec2 d=dig(vA0.y,np,ndx,ndy); col=mix(col,TC(3),smoothstep(.35,.65,d.g)); col=mix(col,TC(2),smoothstep(.35,.65,d.r)); ro-=.12*d.g;}
    vec2 tv=vec2((rp.z+.055)/.13*(rp.x>0.?1.:-1.)+(rp.x>0.?0.:1.),1.-(abs(rp.x)-.165)/.10); tv.x=1.-tv.x; vec2 tdx=dFdx(tv),tdy=dFdy(tv); if(isTV>.5&&v>.72&&vA0.x<1.5){vec2 d=dig(vA0.y,tv,tdx,tdy);col=mix(col,TC(2),smoothstep(.35,.65,d.r));}
    if(back>.5&&uNear>.5){vec2 nu=vec2(-rp.x/.30+.5,(v-.785)/.05); if(nu.x>0.&&nu.x<1.&&nu.y>0.&&nu.y<1.){float a=texture2D(tName,vec2(nu.x,(vA3.z+nu.y)/${Fi}.)).r;col=mix(col,TC(2),smoothstep(.3,.7,a));}}
    ro=.74+ro*0.; col*=.90+.10*w.b;
    float d=vA2.z; if(d>.01){float n=vn(rp.xy*9.+vA3.w*50.)*.6+vn(rp.zy*31.+vA3.w*20.)*.4; float m=smoothstep(1.-d*.62,1.05-d*.45,n); col=mix(col,mix(vec3(.075,.095,.025),vec3(.10,.065,.035),vn(rp.xy*14.)),m*.62);}
    if(vA0.x>1.5&&vA0.x<2.5){N0=normalize(vNormal);N0=pert(N0,P,wu,w.rg*2.-1.,.2*nearK);ao=1.;float st=step(.5,fract((back>.5?-1.:1.)*rp.x*17.+.25));col=mix(vec3(.02),vec3(.80),st);if(sx>.05)col=mix(vec3(.02),vec3(.80),step(.5,fract(sx*4.5)));if(nr<.115&&v>.76)col=vec3(.02);}
  }
  else if(part<2.5||part==11.){ // pants and belt
    if(part==11.){col=mix(TC(1),vec3(.03),.35);ro=.45;ao=.8;}
    else{vec4 c=texture2D(tCloth,vec2(.5+vU.x*.5,vU.y)); ao=.5+.5*clamp((c.b-.35)/.65,0.,1.); N0=pert(N0,P,vU,c.rg*2.-1.,1.35); vec2 wu=vec2(rp.x+rp.z,rp.y)*26.; vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.10*nearK);
    col=TC(4); float s=abs(vPt.x-.5)*2.; if(s<.165)col=TC(0); if(s<.085)col=TC(1); ro=.50;
    float d=vA2.z; if(d>.01){float n=vn(vec2(rp.x*13.+rp.z*8.,rp.y*8.)+vA3.w*30.)*.65+vn(rp.xy*37.)*.35; float kn=smoothstep(.35,.0,vPt.y)*.35; float m=smoothstep(1.02-d*.62-kn*d,1.08-d*.42,n); col=mix(col,mix(vec3(.07,.10,.02),vec3(.11,.07,.035),vn(rp.zy*12.)),m*.72);}
    if(vA0.x>1.5&&vA0.x<2.5){col=vec3(.022);N0=normalize(vNormal);ao=1.;} }
  }
  else if(part<3.5||part==8.||part==9.){ // cleats
    vec3 sc=vA2.y<.5?vec3(.78):vA2.y<1.5?vec3(.020):TC(0),ac=vA2.y<.5?TC(0):vA2.y<1.5?vec3(.75):vec3(.78);
    if(part==8.){col=vA2.y<1.5&&vA2.y>.5?vec3(.05):vec3(.70);ro=.42;col*=.75+.25*smoothstep(-.812,-.795,rp.y);}
    else if(part==9.){col=vA2.y<.5?vec3(.72):ac;ro=.85;}
    else{ // knit upper, moulded toe and heel, tongue, side bars
      float h=rp.y+.82,z=rp.z; vec2 wu=rp.zy*46.;vec4 w=texture2D(tWeave,wu); col=sc*(.80+.24*w.b); ro=.74; N0=pert(N0,P,wu,w.rg*2.-1.,.45*nearK);
      float ax=abs(abs(rp.x)-.228); float top=smoothstep(.55,.85,vRN.y);
      float toe=smoothstep(.172,.178,z+.25*h*.4), heel=smoothstep(-.018,-.024,z-.10*h); float shell=max(toe,heel)*step(h,.09); col=mix(col,sc*.72,shell); ro=mix(ro,.42,shell); if(shell>.5)N0=normalize(vNormal);
      float seam=max(smoothstep(.0022,.0006,abs(z+.1*h-.175)),smoothstep(.0022,.0006,abs(z-.10*h+.021))); col*=1.-.45*seam;
      if(top>.4&&z>.028&&z<.150&&ax<.026){col=mix(col,sc*.55,.8);ro=.9;} // tongue under the laces
      float k=abs(h-.050-.045*(z-.06)/.10+.018*sin(z*34.)); if(abs(vRN.x)>.35&&h>.02)col=mix(col,ac,smoothstep(.0085,.0070,k)*smoothstep(.012,.03,z)*smoothstep(.150,.125,z)); // one wave down the side
      if(h>.100&&z<.045){col=sc*.6*(.8+.25*sin(h*2400.)*.3);ro=.9;} // knit collar
      if((int(vA4.x+.5)&1024)!=0&&h>.034&&z<.135+.35*(h-.08)){float wr=smoothstep(.36,.5,abs(fract((h+z*.55)*44.)-.5));col=vec3(.74)*(1.-.30*wr)*(.93+.1*vn(rp.zy*60.));ro=.72;N0=normalize(vNormal);}
      col*=.72+.28*smoothstep(.012,.035,h); }
    float d=vA2.z;col=mix(col,vec3(.06,.07,.02),smoothstep(.75-d*.5,.95,vn(rp.xz*40.+vA3.w*9.))*(.25+d*.5));
  }
  else if(part<4.5){ // helmet shell
    vec4 h=texture2D(tHelm,vU); N0=pert(N0,P,vU,h.rg*2.-1.,1.); float dk=h.b; col=TC(5); float ax=abs(rp.x); if(rp.y>1.12-.0){ if(ax<.030)col=TC(1); if(ax<.017)col=TC(0)*.0+mix(TC(0),TC(2),.0); }
    ro=.17; me=0.; float sp=h21(floor(vU*1800.)); col*=.94+.12*sp; ro=mix(.6,ro,dk); col=mix(vec3(.012),col,dk); oGloss=2.*dk;
    vec2 lg=vec2((rp.x>0.?-1.:1.)*(rp.z-.015)/.115+.5,(rp.y-1.075)/.10+.5); if(ax>.06&&lg.x>0.&&lg.x<1.&&lg.y>0.&&lg.y<1.){vec2 L=texture2D(tDig,vec2((vA0.x+lg.x)/2.*.2+.0,0.)).ba*0.; vec4 q=texture2D(tName,vec2((vA0.x*.5+lg.x*.5),(${Fi-4}.+lg.y*3.9)/${Fi}.));col=mix(col,TC(1),smoothstep(.3,.7,q.g));col=mix(col,TC(2),smoothstep(.3,.7,q.r));}
    float sc=vn(vU*vec2(60.,240.)+vA3.w*40.);col=mix(col,vec3(.5),smoothstep(.83,.9,sc)*.16*vA2.z);ro+=smoothstep(.6,.9,sc)*.25*vA2.z;
  }
  else if(part<5.5||part==13.||part==14.){col=uTeam[int(vA0.x+.5)*8+7];col=mix(TC(1),TC(5),step(.5,fract(vA0.x*.0+.0)));col=TC(1);ro=.24;oGloss=1.;}
  else if(part<6.5){col=vec3(.62);ro=.55; float ins=smoothstep(.118,.10,length(vec3(rp.x,rp.y-1.076,rp.z-.042))); col=mix(col,vec3(.05),ins);ao=mix(1.,.35,ins);}
  else if(part==12.){col=vec3(.02);ro=.8;if(vRN.y>-.5&&abs(abs(rp.x)-.045)<.0022&&rp.y>1.11)col=vec3(.7);}
  else if(part==15.||part==16.){ // hinged knee brace: moulded shells and bars, webbing straps
    if(vU.x>.5){col=vec3(.018);ro=.34;oGloss=.8;col=mix(col,vec3(.10),smoothstep(.75,.95,vn(rp.xy*90.))*.35);}
    else{vec2 wu=vec2(rp.x+rp.z,rp.y)*40.;vec4 w=texture2D(tWeave,wu);col=vec3(.022)*(.7+.6*w.b);ro=.86;N0=pert(N0,P,wu,w.rg*2.-1.,.3*nearK);}
    float d=vA2.z;col=mix(col,vec3(.09,.09,.04),smoothstep(1.-d*.5,1.05,vn(rp.xy*30.))*.5); }
  else if(part>=17.&&part<=20.){ vec3 c=vA7.y<.5?vec3(.020):vA7.y<1.5?vec3(.76):TC(7); if(part==20.)c=vA3.w<.5?vec3(.76):TC(0); vec2 wu=vU*vec2(9.,5.); vec4 w=texture2D(tWeave,wu*3.); col=c*(.8+.25*w.b); ro=.82; N0=pert(N0,P,wu*3.,w.rg*2.-1.,.35*nearK);
    if(part==17.||part==18.){float rb=smoothstep(.30,.36,vU.y)*smoothstep(.70,.64,vU.y);float g_=abs(fract(vU.x*8.)-.5);col*=1.-.35*rb*smoothstep(.42,.5,g_);} if(part==19.){float g_=abs(fract(vU.y*7.)-.5);col*=1.-.4*smoothstep(.40,.5,g_);} if(part==20.){col*=.85+.3*vn(rp.xy*420.);ro=.95;} }
  else if(part==21.){ vec2 q=vU; col=vec3(.02);ro=.5; if(q.x>.10&&q.x<.90&&q.y>.36&&q.y<.64){ vec2 c=vec2((q.x-.1)/.8,(q.y-.36)/.28); col=vec3(.72); float ln=step(.35,fract(c.y*9.))*step(.32,vn(vec2(c.x*42.,floor(c.y*9.)*5.)))*step(.06,c.x)*step(c.x,.94); col=mix(col,vec3(.08),ln*.8); if(fract(c.x*2.)<.03)col=vec3(.1); ro=.12; oGloss=1.; } }
  else if(part==22.||part==23.){ float n=vn(rp.xy*430.+rp.zz*300.); col=vec3(.74)*(.80+.22*n); ro=.96; if(vU.y>.80&&vU.y<.86)col=mix(col,TC(0),.75); float d=.15+vA2.z*.85; col=mix(col,vec3(.17,.14,.075),smoothstep(1.-d*.55,1.12-d*.3,vn(vec2(vU.x*4.,vU.y*7.)+vA3.w*20.))*.55); ao=.75+.25*smoothstep(0.,.15,vU.y); }
  else if(part==24.){ col=vU.y>.8?vec3(.02):vec3(.30)*(.85+.3*vn(rp.xz*70.)); ro=.65; ao=mix(1.,.3,smoothstep(.45,1.,vU.y)); }
  else if(part==25.){ vec2 wu=vU*vec2(5.,20.);vec4 w=texture2D(tWeave,wu);col=vec3(.03)*(.8+.3*w.b);ro=.8;N0=pert(N0,P,wu,w.rg*2.-1.,.3*nearK); }
  else if(part==26.||part==27.){ float id=floor(vHm.w*16.+.5),s=vU.y; vec3 hc=vA6.rgb; float n=part==26.?vn(vec2(vU.x*9.+id*3.,s*46.)):vn(vec2(vU.x*42.+id*7.,s*5.)); col=hc*(.55+1.0*n)*(.75+.5*h21(vec2(id,2.))); if(part==26.)N0=normalize(N0+.55*vec3(vn(vec2(vU.x*8.,s*60.+id))-.5,vn(vec2(vU.x*8.+5.,s*60.+id))-.5,0.)); ro=part==26.?.72:.48; ao=.45+.55*smoothstep(0.,.35,s); }
  #ifdef HERO
  else if(part>=30.){ vec4 h=texture2D(tHair,vU); if(h.a<.42)discard; col=vA6.rgb*(.25+2.6*h.r); ro=.55; ao=.5+.5*h.r; }
  #endif
  else {col=vec3(.006);ro=.045;me=.0;oGloss=2.;} 
  if(part>.5&&part<3.)col*=.80; diffuseColor.rgb=col; oN=normalize(N0); float roughnessFactor=clamp(ro,.04,1.); float metalnessFactor=me; float cAO=ao;
`;function Nr(i){i.uniforms.uSunD=Zi.sun,i.uniforms.uStand=Zi.stand,i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",()=>ae.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap/,t=>"directLight.color *= stadSun(vWP); "+t))}function l_(i,t,e,n){let s=new xn({roughness:.7,metalness:0,envMapIntensity:1});return s.defines={...s.defines||{},...e?{HERO:1}:{}},e&&(s.side=nn,s.shadowSide=Li),s.onBeforeCompile=r=>{Object.assign(r.uniforms,t,n,{tHair:{value:i.hair},tSkin:{value:i.skin},tSkinN:{value:i.skin_n},tCloth:{value:i.cloth_n},tHelm:{value:i.helm_n},tWeave:{value:i.weave_n}}),e&&(r.uniforms.tHand={value:i.hand},r.uniforms.tHandN={value:i.hand_n}),r.vertexShader=Td+r.vertexShader.replace("#include <beginnormal_vertex>","shp(); mat4 sM=skinM(); vec3 objectNormal=mat3(sM)*sN; vRN=normal.xyz;").replace("#include <begin_vertex>","vRest=position*1.6; vPt=pt; vU=uv; vHm=hm; {int r=int(iRow+.5);vA0=texelFetch(uAct,ivec2(0,r),0);vA1=texelFetch(uAct,ivec2(1,r),0);vA2=texelFetch(uAct,ivec2(2,r),0);vA3=texelFetch(uAct,ivec2(3,r),0);vA4=texelFetch(uAct,ivec2(4,r),0);vA5=texelFetch(uAct,ivec2(5,r),0);vA6=texelFetch(uAct,ivec2(6,r),0);vA7=texelFetch(uAct,ivec2(7,r),0);} float bdL=hm.y*vA5.w; if(bdL>.45)sP+=sN*(bdL-.45)*(.016+.014*hs(floor(vRest*140.))); vec3 transformed=(sM*vec4(sP+vec3(0.,.82,0.),1.)).xyz; if(gone())transformed=vec3(0.,-60.,0.); vWP=transformed;"),r.fragmentShader=Dr+a_+r.fragmentShader,Nr(r),r.fragmentShader=r.fragmentShader.replace("#include <map_fragment>",o_).replace("#include <roughnessmap_fragment>","").replace("#include <metalnessmap_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=oN; vec3 nonPerturbedNormal=normalize(vNormal); float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=cAO; reflectedLight.indirectSpecular*=cAO*mix(.55,1.,step(.5,oGloss)); reflectedLight.directDiffuse*=mix(1.,cAO,.45);
        #if NUM_DIR_LIGHTS > 0
        { // light bleeding through skin at the edge of the shadow
          float nl=dot(oN,directionalLights[0].direction); float wrap=smoothstep(-.45,.35,nl)-clamp(nl,0.,1.)*.8; reflectedLight.directDiffuse+=oSSS*diffuseColor.rgb*directionalLights[0].color*max(wrap,0.)*.42*stadSun(vWP); }
        #endif`)},s.customProgramCacheKey=()=>"ppl2"+(e?1:0),s}function c_(i,t){let e=new _r({depthPacking:fh});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,t,{uBones:i.uBones,uAct:i.uAct}),n.vertexShader=Td.replace(/(flat )?varying[^;]*;/g,"")+n.vertexShader.replace("#include <begin_vertex>","shp(); mat4 sM=skinM(); vec3 transformed=(sM*vec4(sP+vec3(0.,.82,0.),1.)).xyz; { float part=floor(pt.w*255.+.5); if(part==7.||part==10.||gone())transformed=vec3(0.,-60.,0.); }")},e.customProgramCacheKey=()=>"pplD2",e}var $l=class{constructor(t,e,n,s,r=40,o=Aa){this.G=r_(e),this.slots=r,this.bones=new Float32Array(168*Fi*4),this.act=new Float32Array(8*Fi*4);let l=this.bt=new ei(this.bones,168,Fi,cn,Ke);l.needsUpdate=!0;let c=this.at=new ei(this.act,8,Fi,cn,Ke);c.needsUpdate=!0,this.team=Array.from({length:32},()=>new Ht(1,1,1)),this.nameC=document.createElement("canvas"),this.nameC.width=512,this.nameC.height=Fi*24,this.nameT=new ni(this.nameC),this.nameT.generateMipmaps=!0,this.nameT.anisotropy=8,this.U={uBones:{value:l},uAct:{value:c},uTeam:{value:this.team},tDig:{value:h_()},tName:{value:this.nameT},uNear:{value:1}},this.ms=[],this.S={},Aa.forEach(u=>{if(!o.includes(u)){this.ms.push(null);return}let h=u[0]==="r",f=wd(u,h?1:typeof r=="function"?r(u):r),d={uShp:{value:f},uRows:{value:Md(u).rows}};this.S[u]=f,h&&qh(u,{},f.image.data,0);let p=this.G[u],g=new Tn(new Float32Array(Fi),1);g.setUsage(gh),p.setAttribute("iRow",g);let _=new ie(p,l_(s,this.U,u==="hero",d));_.customDepthMaterial=c_(this.U,d),_.castShadow=!0,_.receiveShadow=!0,_.frustumCulled=!1,_.visible=!1,t.add(_),this.ms.push({l:u,m:_,a:g,n:0})})}shape(t,e,n=["l0","l1","l2"]){for(let s of n)this.S[s]&&(qh(s,e,this.S[s].image.data,t),this.S[s].needsUpdate=!0)}begin(){for(let t of this.ms)t&&(t.n=0)}put(t,e){let n=this.ms[t<0?0:t+1];n.a.array[n.n++]=e}end(){for(let t of this.ms)t&&(t.m.visible=t.n>0,t.m.geometry.instanceCount=t.n,t.n&&(t.a.needsUpdate=!0));this.bt.needsUpdate=!0,this.at.needsUpdate=!0}setBones(t,e){this.bones.set(e,t*168*4)}setAct(t,e){this.act.fill(0,t*32,t*32+32),this.act.set(e,t*32)}setTeam(t,e){e.forEach((n,s)=>this.team[t*8+s].set(n))}name(t,e){let n=this.nameC.getContext("2d"),s=24,r=(Fi-1-t)*s;n.fillStyle="#000",n.fillRect(0,r,512,s),n.fillStyle="#f00",n.font='800 25px "Saira Condensed","Arial Narrow",sans-serif',n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(256,r+s/2+1.5);let o=n.measureText(e).width;n.scale(Math.min(1.75,480/o),1),n.fillText(e,0,0),n.restore(),this.nameT.needsUpdate=!0}logo(t,e){let n=this.nameC.getContext("2d"),s=24,r=0;n.save(),n.beginPath(),n.rect(t*256,r,256,96),n.clip(),n.fillStyle="#000",n.fillRect(t*256,r,256,96),n.globalCompositeOperation="lighter",n.font='900 italic 92px "Saira Condensed","Arial Narrow",sans-serif',n.textAlign="center",n.textBaseline="middle",n.translate(t*256+128,r+52);let o=n.measureText(e).width;n.scale(Math.min(2.2,190/o),.92),n.strokeStyle="#0f0",n.lineWidth=12,n.lineJoin="round",n.strokeText(e,0,0),n.fillStyle="#f00",n.fillText(e,0,0),n.restore(),this.nameT.needsUpdate=!0}};function h_(){let i=document.createElement("canvas");i.width=1280,i.height=192;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1280,192),t.globalCompositeOperation="lighter",t.lineJoin="miter",t.miterLimit=2.2;let e=18,n=110,s=20,r=172,o=96,l=30,c=16,u={a:[[e,s],[n,s]],g:[[e,o],[n,o]],d:[[e,r],[n,r]],f:[[e,s],[e,o]],b:[[n,s],[n,o]],e:[[e,o],[e,r]],c:[[n,o],[n,r]]},h=[[[e,s,n,s,n,r,e,r,e,s]],[[44,s+4,68,s,68,r],[40,r,96,r]],[[e,s+30,e,s,n,s,n,o-4,e,r-26,e,r,n+2,r]],[[e,s+26,e,s,n,s,n,r,e,r,e,r-26],[40,o,n,o]],[[84,r,84,s,e,o+30,n+8,o+30]],[[n,s,e,s,e,o-6,n,o-6,n,r,e,r,e,r-26]],[[n,s+26,n,s,e,s,e,r,n,r,n,o,e,o]],[[e,s+24,e,s,n,s,n,s+30,58,r]],[[e,s,n,s,n,r,e,r,e,s],[e,o,n,o]],[[e,r-26,e,r,n,r,n,s,e,s,e,o,n,o]]];for(let d=0;d<10;d++){t.save(),t.beginPath(),t.rect(d*128,0,128,192),t.clip(),t.translate(d*128,0);let p=(g,_)=>{t.strokeStyle=_,t.lineWidth=g;for(let m of h[d]){t.beginPath();for(let x=0;x<m.length;x+=2)x?t.lineTo(m[x],m[x+1]):t.moveTo(m[x],m[x+1]);t.stroke()}};t.translate(64,96),t.scale(.84,.86),t.translate(-64,-96),p(l+14,"#0f0"),p(l,"#f00"),t.restore()}let f=new ni(i);return f.anisotropy=8,f.generateMipmaps=!0,f}var Ad=["pel","neck","head","shL","shR","elL","elR","haL","haR","hiL","hiR","knL","knR","foL","foR","toL","toR"],Ee={};Ad.forEach((i,t)=>Ee[i]=t);var Ea=[.15,.15,.15,.13,.13,.07,.07,.05,.05,.13,.13,.085,.085,.055,.055,.03,.03],Ra=[3,2.4,1.1,1.6,1.6,.55,.55,.35,.35,2.2,2.2,1.1,1.1,.55,.55,.3,.3],u_=["hips","neck","head","uaL","uaR","faL","faR","handL","handR","thighL","thighR","shinL","shinR","footL","footR","toeL","toeR"],Kl=class{constructor(t,e,n){this.b=t;let s=K.ix;this.ji=u_.map(l=>s[l]),this.p=this.ji.map((l,c)=>{let u=t.P[l].slice();if(c===2){let h=Xt(t.W[s.head],[0,.11*t.size,.02]);return Dt(u,h)}return u}),this.v=this.p.map((l,c)=>n?n(c,Ad[c],l):e.slice()),this.o=this.p.map(l=>l.slice()),this.W0=t.W.map(l=>l.slice()),this.P0=this.p.map(l=>l.slice()),this.c=[];let r=(l,c,u=1,h=1,f=1)=>{let d=We(It(this.p[Ee[l]],this.p[Ee[c]]));this.c.push([Ee[l],Ee[c],d*h,d*f,u])},o=(l,c)=>{let u=this.ji[Ee[l]],h=this.ji[Ee[c]];return We(It(t.J[u],t.J[h]))*t.size};for(let[l,c]of[["pel","neck"],["pel","hiL"],["pel","hiR"],["hiL","hiR"],["neck","shL"],["neck","shR"],["shL","shR"],["hiL","neck"],["hiR","neck"],["pel","shL"],["pel","shR"],["hiL","shL"],["hiR","shR"],["hiL","shR"],["hiR","shL"]])r(l,c,l==="pel"||l==="hiL"?1:.9,.97,1.03);r("neck","head",1);for(let l of["shL","shR"])r("head",l,.6,.82,1.12);r("head","pel",.5,.88,1.06);for(let l of"LR"){for(let[f,d]of[["sh","el"],["el","ha"],["hi","kn"],["kn","fo"]]){let p=o(f+l,d+l);this.c.push([Ee[f+l],Ee[d+l],p,p,1])}r("fo"+l,"to"+l);let c=o("sh"+l,"el"+l)+o("el"+l,"ha"+l),u=o("hi"+l,"kn"+l)+o("kn"+l,"fo"+l);this.c.push([Ee["sh"+l],Ee["ha"+l],c*.34,c*.985,.8],[Ee["hi"+l],Ee["fo"+l],u*.36,u*.985,.8]);let h=o("kn"+l,"fo"+l);this.c.push([Ee["kn"+l],Ee["to"+l],h*.92,h*1.32,.5]),this.c.push([Ee["kn"+l],Ee.neck,o("hi"+l,"kn"+l)*.75,9,.4],[Ee["el"+l],Ee.pel,.16,9,.3])}this.c.push([Ee.knL,Ee.knR,.15,1,.4],[Ee.foL,Ee.foR,.12,1.3,.3]),this.hin={};for(let l of"LR")this.hin["a"+l]=this.hinge("sh"+l,"el"+l,"ha"+l)||[0,1,0],this.hin["l"+l]=this.hinge("hi"+l,"kn"+l,"fo"+l)||[1,0,0];this.t=0,this.glue=[],this.grab=[],this.rest=0,this.hit=0}hinge(t,e,n){let s=this.p,r=He(It(s[Ee[e]],s[Ee[t]]),It(s[Ee[n]],s[Ee[e]]));return We(r)>.004?Ot(r):null}step(t,e){t=Math.min(t,.034),this.t+=t;let n=Math.max(1,Math.ceil(t/.0085)),s=t/n,r=this.p,o=this.v,l=0;for(let c=0;c<n;c++){for(let u=0;u<r.length;u++){this.o[u]=r[u].slice(),o[u][1]-=9.81*s;let h=1-.25*s;o[u][0]*=h,o[u][2]*=h;for(let f=0;f<3;f++)r[u][f]+=o[u][f]*s}for(let u=0;u<9;u++){for(let[h,f,d,p,g]of this.c){let _=r[h],m=r[f],x=m[0]-_[0],y=m[1]-_[1],b=m[2]-_[2],M=Math.sqrt(x*x+y*y+b*b)||1e-6,w=M<d?d:M>p?p:M;if(w===M)continue;let S=(M-w)/M*g,v=1/Ra[h],T=1/Ra[f],I=v+T,R=S*v/I,D=S*T/I;_[0]+=x*R,_[1]+=y*R,_[2]+=b*R,m[0]-=x*D,m[1]-=y*D,m[2]-=b*D}for(let h of this.grab){if(this.t>h.t)continue;let f=r[h.i],d=h.o.p[h.j],p=It(d,f),g=We(p)||1e-6;if(g>h.l){let _=(g-h.l)/g*.5,m=1/Ra[h.i],x=1/Ra[h.j],y=m+x;for(let b=0;b<3;b++)f[b]+=p[b]*_*m/y*1.6,d[b]-=p[b]*_*x/y*1.2}}if(u%3===0)for(let h of e)h!==this&&this.coll(h);for(let h=0;h<r.length;h++)r[h][1]<Ea[h]&&(r[h][1]=Ea[h])}for(let u=0;u<r.length;u++){let h=r[u],f=this.o[u],d=h[1]<=Ea[u]+.004;for(let g=0;g<3;g++)o[u][g]=(h[g]-f[g])/s;if(d){let g=Math.exp(-(u<3||u===9||u===10?5.2:7.5)*s),_=o[u][1];_>0&&(o[u][1]=_*.35),o[u][0]*=g,o[u][2]*=g,_<-1.5&&(this.hit=Math.max(this.hit,-_*Ra[u]))}let p=We(o[u]);p>14&&(o[u]=Lt(o[u],14/p)),u<3&&(l=Math.max(l,p))}}this.sp=l,l<.25?this.rest+=t:this.rest=0,this.pose()}coll(t){let e=this.p,n=t.p;for(let s of[0,1,2,3,4,9,10,11,12,5,6])for(let r of[0,1,2,3,4,9,10,11,12]){let o=n[r][0]-e[s][0],l=n[r][1]-e[s][1],c=n[r][2]-e[s][2],u=Ea[s]+Ea[r],h=o*o+l*l+c*c;if(h<u*u&&h>1e-8){let f=Math.sqrt(h),d=(u-f)/f*.32;e[s][0]-=o*d,e[s][1]-=l*d,e[s][2]-=c*d,n[r][0]+=o*d,n[r][1]+=l*d,n[r][2]+=c*d}}}pose(){let t=this.b,e=this.p,n=t.W,s=t.P,r=K.ix,o=y=>e[Ee[y]],l=t.J,c=(y,b,M,w)=>qe(Ot(It(l[r[y]],l[r[b]])),Ot(It(l[r[w]],l[r[M]]))),u=se(qe(It(o("hiL"),o("hiR")),It(o("neck"),o("pel"))),ke(c("thighL","thighR","hips","neck"))),h=se(qe(It(o("shL"),o("shR")),It(o("neck"),o("pel"))),ke(c("uaL","uaR","hips","neck")));n[0]=u,s[0]=e[0].slice();let f=Wn(e[0],e[0],0),d=(y,b)=>{let M=r[y],w=K.par[M];n[M]=b,s[M]=Ce(s[w],Xt(n[w],It(l[M],l[w])),t.size)};d("spine1",Qe(u,h,.25)),d("spine2",Qe(u,h,.6)),d("chest",h),d("neck",h);let p=Ot(It(o("head"),o("neck"))),g=Xt(h,[0,1,0]),_=Xt(h,[0,0,1]),m=se(qe(p,_),ke(qe(Ot(Dt(It(l[r.head],l[r.neck]),[0,.11,.02])),[0,0,1])));n[r.neck]=Qe(h,m,.5),d("head",Qe(h,m,.9));for(let y of"LR"){d("clav"+y,h);let b=o("sh"+y),M=o("el"+y),w=o("ha"+y),S=this.hinge("sh"+y,"el"+y,"ha"+y);S&&(Nn(S,this.hin["a"+y])<0&&(S=Lt(S,-1)),this.hin["a"+y]=Ot(Wn(this.hin["a"+y],S,.5))),S=this.hin["a"+y];let v=r["ua"+y];s[v]=Ce(s[r["clav"+y]],Xt(h,It(l[v],l[r["clav"+y]])),t.size);let T=r["fa"+y],I=r["hand"+y],R=se(ke(this.W0[T]),this.W0[I]);n[v]=se(qe(It(M,b),S),ke(K["uaF"+y])),n[T]=se(qe(It(w,M),S),ke(K["faF"+y])),n[I]=se(n[T],R),t.arm(y);let D=o("hi"+y),O=o("kn"+y),F=o("fo"+y),V=this.hinge("hi"+y,"kn"+y,"fo"+y),Z=Xt(u,[1,0,0]);(!V||Nn(V,Z)<0&&Nn(V,this.hin["l"+y])<0)&&(V=this.hin["l"+y]),this.hin["l"+y]=Ot(Wn(this.hin["l"+y],V,.5)),V=this.hin["l"+y];let j=r["thigh"+y],X=r["shin"+y],it=r["foot"+y],J=r["toe"+y];s[j]=Ce(s[0],Xt(u,It(l[j],l[0])),t.size),n[j]=se(qe(It(O,D),V),ke(K["thF"+y])),n[X]=se(qe(It(F,O),V),ke(K["shF"+y])),n[it]=se(qe(It(o("to"+y),F),V),ke(qe(K["ftD"+y],[1,0,0]))),n[J]=n[it],t.leg(y)}let x=9;for(let y of["hips","chest","head","handL","handR","footL","footR","shinL","shinR","faL","faR"])x=Math.min(x,s[r[y]][1]-(y==="hips"?.1:y==="chest"?.12:y==="head"?.06:.035));if(x<0)for(let y of s)y[1]-=x}},Un=Ee;var Ed,Rd,f_,d_,p_,m_,ci,Ca,g_;function Cd(){ci=Lr(),Ca=Lr(),g_=Lr();let i=e=>/^(clav|ua|fa|hand)/.test(e),t=e=>/^(thigh|shin|foot|toe)/.test(e);Ed=ks(e=>!t(e)&&e!=="hips"),Rd=ks(e=>t(e)||e==="hips"),f_=ks(i),p_=ks(e=>i(e)&&e.endsWith("L")),m_=ks(e=>i(e)&&e.endsWith("R")),d_=ks(()=>!0)}var Vs=[["walk",1.52,1.7],["jog",3.45,2.76],["run",4.32,3.17],["sprint",8.38,3.14]],x_=(i,t)=>Math.sin(i*1.3+t*17)*.5+Math.sin(i*2.9+t*31)*.3+Math.sin(i*5.7+t*7)*.2,Ur=class{constructor(t,e,n,s){this.role=t,this.row=e,this.seed=n,this.shape=s||null,this.b=new Xl(1,s?s.size:1,s&&s.sk),this.k=1,this.ph=n*32,this.t=n*40,this.P=Lr(),this.prev=Lr(),this.xf=0,this.x=this.z=0,this.vx=this.vz=0,this.yaw=0,this.sp=0,this.lean=[0,0],this.hipY=0,this.act=null,this.rag=null,this.plant={L:null,R:null},this.w={},this.ik={L:0,R:0},this.iT={L:null,R:null},this.look=[0,0],this.state="",this.gt=0,this.stW=0,this.hx=0,this.dead=!1}reset(t,e,n){this.x=t,this.z=e,this.vx=this.vz=0,this.yaw=n,this.rag=null,this.act=null,this.getup=null,this.snap=!0,this.plant.L=this.plant.R=null,this.ik.L=this.ik.R=0,this.w={},this.lean=[0,0],this.stW=0,this.xf=0,this.gone=0}play(t,e={}){this.act={name:t,f:e.from||0,to:e.to??K.M[t].n-1,sp:e.sp||1,w:0,in:e.in??12,out:e.out??8,mask:e.mask,root:e.root??!0,hold:e.hold,yaw:e.yaw||0,k:e.k}}fade(t){xd(this.prev,this.P),this.xf=t,this.xfT=t}startRag(t,e){return this.b.finish(1),this.rag=new Kl(this.b,t,e),this.act=null,this.getup=null,this.rag}unrag(){let t=this.b,e=Me([0,1,0],0),n=t.W[0],s=Xt(n,[0,1,0]),r=Xt(n,[0,0,1]),o=s[1]<.5;this.face=r[1]<0?"F":"B";let l=o?this.face==="F"?s:Lt(s,-1):r;this.yaw=Math.atan2(l[0],l[2]);let c=ke(Me([0,1,0],this.yaw)),u=this.b.lg/K.leg[1]*t.size;Hh(this.P,0,se(c,n));for(let h=1;h<K.NC;h++)Hh(this.P,h,se(ke(t.W[K.cb[K.cp[h]]]),t.W[K.cb[h]]));this.P.r=[0,t.P[0][1]/u,0],this.x=t.P[0][0],this.z=t.P[0][2],this.rag=null,this.vx=this.vz=0,this.plant.L=this.plant.R=null,this.fade(.7),this.lean=[0,0]}loco(t,e,n,s,r){let o=Vs;if(s){ms(t,"back",-0+this.ph);let p=Tt((n-1)/3,0,1);p>0&&(ms(Ca,"jog",32-this.ph),gs(t,Ca,p*.6,Rd));return}let l=0;for(;l<2&&n>o[l+1][1];)l++;let[c,u]=o[l],[h,f]=o[l+1],d=Tt((n-u)/(f-u),0,1);ms(t,c,this.ph),d>0&&(ms(Ca,h,this.ph),gs(t,Ca,d))}stride(t){let e=0;for(;e<2&&t>Vs[e+1][1];)e++;return Ct(Vs[e][2],Vs[e+1][2],Tt((t-Vs[e][1])/(Vs[e+1][1]-Vs[e][1]),0,1))*(t<1.5?Ct(.5,1,t/1.5):1)*this.b.size}update(t,e){this.t+=t;let n=this.b,s=this.P,r=e.x-this.x,o=e.z-this.z;if(Math.hypot(r,o)>2.2)this.vx=this.vz=0,this.plant.L=this.plant.R=null;else if(t>1e-5){let S=pe(14,t),v=this.vx,T=this.vz;this.vx+=(r/t-this.vx)*S,this.vz+=(o/t-this.vz)*S;let I=(this.vx-v)/t,R=(this.vz-T)/t;this.ax=Ct(this.ax||0,I,pe(9,t)),this.az=Ct(this.az||0,R,pe(9,t))}this.x=e.x,this.z=e.z;let c=this.sp=Math.hypot(this.vx,this.vz);if(this.rag){this.rag.step(t,e.rags||[]),this.fingers(e,t),n.finish(t);return}if(e.yaw!=null){let S=un(this.yaw,e.yaw);this.yaw+=this.snap?S:S*pe(e.yk||9,t)}let u=c>.35?Math.atan2(this.vx,this.vz):this.yaw,h=un(this.yaw,u),f=Math.abs(h)>1.95&&c>.35,d=c>.35?f?un(Gt,h):h:0;d=Tt(d,-1.25,1.25)*Tt(c/1.2,0,1),this.hy=Ct(this.hy||0,d,pe(10,t)),this.ph+=(e.marchSp?t*e.marchSp*32:0)+1*c*t/this.stride(c)*32;let p=Tt((c-.25)/.7,0,1);this.mw=Ct(this.mw??p,p,pe(12,t));let g=e.base||"idle";ms(s,g,this.t*K.M[g].fps*(e.idleSp||1)+this.seed*60),s.r[0]*=.3,s.r[2]*=.3,this.mw>.01&&(this.loco(ci,t,Math.max(c,.6),f),gs(s,ci,this.mw)),e.set>0?this.setW=Ct(this.setW||0,e.set,pe(9,t)):this.setW=Ct(this.setW||0,0,pe(7,t)),this.setW>.01&&(ms(ci,"set",8+3*Math.sin(this.t*2+this.seed*9)),ci.r[0]=ci.r[2]=0,this.mw>.05?gs(s,ci,this.setW*Ct(1,.75,this.mw),Ed):gs(s,ci,this.setW),this.mw>.05&&(s.r[1]=Ct(s.r[1],s.r[1]-.1,this.setW)));let _=this.act;if(_){let S=K.M[_.name];_.stop||(_.f+=t*S.fps*_.sp);let v=_.f>=_.to&&!_.hold;_.w=Ct(_.w,v||_.rel?0:1,pe(v||_.rel?_.out:_.in,t)),_.f>_.to&&(_.f=_.to),ms(ci,_.name,_.f),ci.r[0]=ci.r[2]=0,gs(s,ci,_.w,_.mask,_.root),(v||_.rel)&&_.w<.03&&(this.act=null)}this.xf>0&&(this.xf-=t,gs(s,this.prev,hn(0,1,Tt(this.xf/this.xfT,0,1))));let m=e.low||0,x=0;this.low=Ct(this.low||0,m,pe(8,t)),e.air&&(x=e.air),n.fk(s,e.x,x,e.z,this.yaw);let y=this.hy;this.act&&this.act.root&&(y*=1-this.act.w),Math.abs(y)>.01&&this.twist(y);let b=Tt((this.ax||0)*.055,-.42,.42),M=Tt((this.az||0)*.055,-.42,.42),w=pe(7,t);this.lean[0]=Ct(this.lean[0],(e.noLean?0:b)+(e.leanX||0),w),this.lean[1]=Ct(this.lean[1],(e.noLean?0:M)+(e.leanZ||0),w),this.tilt(this.lean[0],this.lean[1],e.x,e.z),(e.pitch||this.pt)&&(this.pt=Ct(this.pt||0,e.pitch||0,pe(8,t)),Math.abs(this.pt)>.004&&this.bend(this.pt)),this.feet(t,e,c),e.stance?(this.stO=e.stance,this.stW=1,this.stance(e.stance,t)):this.stW>.01&&this.stO&&(this.stW-=t*4.2,this.stance(this.stO,t,hn(0,1,Math.max(0,this.stW)))),e.head&&this.headTo(e.head,e.headW??.8,t),this.arms(e,t),this.fingers(e,t),n.finish(this.snap?9:t),this.snap=!1}sub(t,e){let n=K.ix;for(let s=1;s<K.NC;s++){let r=K.cb[s];e(r)}}twist(t){let e=this.b,n=Me([0,1,0],t),s=e.P[0],r=K.ix,o=["L","R"];e.W[0]=se(n,e.W[0]);for(let h of o)for(let f of["thigh","shin","foot","toe"]){let d=r[f+h];e.W[d]=se(n,e.W[d]),e.P[d]=Dt(s,Xt(n,It(e.P[d],s)))}let l=r.spine1,c=Dt(s,Xt(n,It(e.P[l],s))),u=It(c,e.P[l]);e.W[l]=se(Me([0,1,0],t*.6),e.W[l]),e.W[r.spine2]=se(Me([0,1,0],t*.3),e.W[r.spine2]);for(let h=1;h<K.NC;h++){let f=K.CB[h];/^(thigh|shin|foot|toe)/.test(f)||(e.P[K.cb[h]]=Dt(e.P[K.cb[h]],u))}}tilt(t,e,n,s){let r=Math.hypot(t,e);if(r<.004)return;let o=Me(Ot([e,0,-t]),r),l=this.b,c=[n,0,s];for(let u=0;u<K.NC;u++){let h=K.cb[u];l.W[h]=se(o,l.W[h]),l.P[h]=Dt(c,Xt(o,It(l.P[h],c)))}}bend(t){let e=this.b,n=K.ix,s=Xt(Me([0,1,0],this.yaw),[1,0,0]),r=(o,l)=>{let c=Me(s,t*l),u=e.P[n[o]].slice(),h=o==="spine1"?1:o==="spine2"?2:3;for(let f=1;f<K.NC;f++){let d=K.CB[f];if(/^(thigh|shin|foot|toe)/.test(d)||(d==="spine1"?1:d==="spine2"?2:3)<h)continue;let g=K.cb[f];e.W[g]=se(c,e.W[g]),e.P[g]=Dt(u,Xt(c,It(e.P[g],u)))}};r("spine1",.45),r("spine2",.55)}feet(t,e,n){let s=this.b,r=K.ix,o=Xt(s.W[0],[1,0,0]),l=this.low||0;if(l>.002){let c=s.P[0];for(let u of K.cb)u&&(s.P[u][1]-=l);c[1]-=l}for(let c of"LR"){let u=r["foot"+c],h=s.P[u],f=.088*s.size,d=s.P[r["toe"+c]],p=h.slice(),g=Math.min(h[1]-f,d[1]-.028*s.size),_=g<0?-g:0;l>.002&&(p[1]+=l);let m=this.plant[c],x=g<(l>.002?-l+.045:.045)&&!e.air&&!(this.act&&this.act.w>.4&&this.act.name==="hurdle");if(p[1]=Math.max(p[1],p[1]+_),x){if(!m)this.plant[c]={x:h[0],z:h[2],w:0};else{m.w=Math.min(1,m.w+t*14);let S=h[0]-m.x,v=h[2]-m.z,T=Math.hypot(S,v),I=n>1?.1+n*.035:.16;if(T>I){let R=(T-I)/T;m.x+=S*R,m.z+=v*R}p[0]=Ct(h[0],m.x,m.w*.9),p[2]=Ct(h[2],m.z,m.w*.9)}!m&&n>1.6&&(this.step=c)}else m&&(m.w-=t*10,m.w<=0?this.plant[c]=null:(p[0]=Ct(h[0],m.x,m.w*.9),p[2]=Ct(h[2],m.z,m.w*.9)));if(e.feet&&e.feet[c]){let S=e.feet[c];p=[S[0],f+(S[1]||0),S[2]]}let y=n<.3&&!e.air&&!this.act&&!e.stance&&g<.12;this.fl=Ct(this.fl??(y?1:0),y?1:0,pe(8,t)),this.fl>.01&&(p[1]=Ct(p[1],f,this.fl)),p[1]=Math.max(p[1],f);let b=s.W[u];if(this.fl>.01){let S=Xt(b,[0,0,1]);b=Qe(b,Me([0,1,0],Math.atan2(S[0],S[2])),this.fl*.85)}s.ik("leg",c,p,1,o);let M=s.P[r["toe"+c]][1]-.028*s.size;s.W[u]=b,s.leg(c);let w=s.P[r["toe"+c]][1]-.028*s.size;if(w<0){let S=Ot([o[0],0,o[2]]),v=.17*s.size;s.W[u]=se(Me(S,-Math.asin(Tt(-w/v,0,.9))),s.W[u]),s.leg(c)}s.W[r["toe"+c]]=s.W[u]}}headTo(t,e,n){let s=this.b,r=K.ix,o=r.head,l=r.neck,c=Ot(It(t,Dt(s.P[o],[0,.1,0]))),u=Xt(Me([0,1,0],this.yaw),[0,0,1]),h=un(Math.atan2(u[0],u[2]),Math.atan2(c[0],c[2])),f=-Math.asin(Tt(c[1],-1,1));h=Tt(h,-1.25,1.25),f=Tt(f,-.8,.75),this.look[0]=Ct(this.look[0],h,pe(7,n)),this.look[1]=Ct(this.look[1],f,pe(7,n));let d=se(Me([0,1,0],this.yaw+this.look[0]),Me([1,0,0],this.look[1])),p=Qe(s.W[l],d,e*.45),g=It(s.P[o],s.P[l]);s.P[o]=Dt(s.P[l],Xt(se(p,ke(s.W[l])),g)),s.W[l]=p,s.W[o]=Qe(s.W[o],d,e)}local(t){return Dt([this.x,0,this.z],Xt(Me([0,1,0],this.yaw),t))}dir(t){return Xt(Me([0,1,0],this.yaw),t)}arms(t,e){let n=this.b,s=K.ix;for(let r of"LR"){let o=t.hands&&t.hands[r],l=pe(o?o.k||13:10,e);if(this.ik[r]=Ct(this.ik[r],o?o.w??1:0,this.snap?1:l),o){let c=this.iT[r];this.iT[r]=c&&!this.snap?{p:Wn(c.p,o.p,pe(o.f||22,e)),pole:o.pole,q:o.q?c.q?Qe(c.q,o.q,pe(18,e)):o.q:null}:{p:o.p,pole:o.pole,q:o.q}}if(this.ik[r]>.01&&this.iT[r]){let c=this.iT[r],u=r==="L"?1:-1,h=c.pole||this.dir([.35*u,-0,0].map((f,d)=>f+[0,-u*0,0][d]));n.ik("arm",r,c.p,this.ik[r],this.elbow(r,c.p,c.pole),c.q)}}}elbow(t,e,n){let s=this.b,r=s.P[K.ix["ua"+t]],o=Ot(It(e,r)),l=t==="L"?1:-1,c=n||Dt(this.dir([.55*l,-.8,-.25]),[0,0,0]);return c=Ce(c,o,-Nn(c,o)),Ot(He(c,o).map(u=>u))}fingers(t,e){let n=this.b,s=t.grip||{};for(let r of"LR"){let o=s[r];o==null?n.grip(r,this.sp>2?.62:.38,this.sp>2?.45:.25):Array.isArray(o)?n.grip(r,o[0],o[1],o[2]||0):n.grip(r,o,o)}}mine(t){let e=this.own_||(this.own_=new Map),n=e.get(t);if(n)return n;let s=this.shape&&this.shape.w||{},r=(l,c)=>Math.sin((this.seed*97+l*13.7)*7.1)*c;n={...t,feet:{},hands:t.hands&&{}},n.h=t.h+r(1,.025),n.p=t.p+r(2,.07),n.hz=(t.hz||0)+r(3,.02),n.hp=(t.hp??-.05)+r(9,.08);let o=1+Tt(s.belly||0,0,1.2)*.12+r(4,.06);for(let l of"LR"){let c=t.feet[l];n.feet[l]=[c[0]*o,c[1]+r(l==="L"?5:6,.05),c[2]||0,(c[3]??.32)+r(l==="L"?7:8,.12)];let u=t.hands&&t.hands[l];u&&(n.hands[l]=u[3]==="k"?[u[0]*o,...u.slice(1)]:u)}return e.set(t,n),n}stance(t,e,n=1){t=this.mine(t);let s=this.b,r=K.ix,o={};for(let g of"LR")o["f"+g]=s.P[r["foot"+g]].slice(),o["fq"+g]=s.W[r["foot"+g]],o["h"+g]=s.P[r["hand"+g]].slice();let l=s.size,c=Math.sin(this.t*1.7+this.seed*9)*.006,u=this.local([0,(t.h+c)*l,t.hz||0]);(!t.hands||!["L","R"].some(g=>t.hands[g]&&t.hands[g][3]==="g"))&&(this.stP=0);let h=se(Me([0,1,0],this.yaw),Me([1,0,0],(t.p+(this.stP||0)*.8)*.72));s.P[0]=Wn(s.P[0],u,n),s.W[0]=Qe(s.W[0],h,n);let f=t.p+(this.stP||0),d=["spine1","spine2","chest","neck","head"],p=[f*.9,f,f*1.04,t.p*.35,t.hp??-.05];d.forEach((g,_)=>{let m=r[g],x=K.par[m];s.W[m]=Qe(s.W[m],se(Me([0,1,0],this.yaw+(_>2?x_(this.t*.35,this.seed)*.12:0)),Me([1,0,0],p[_])),n),s.P[m]=Ce(s.P[x],Xt(s.W[x],It(s.J[m],s.J[x])),l)});for(let g of"LR"){let _=g==="L"?1:-1;for(let w of["clav","ua","fa","hand"]){let S=r[w+g],v=K.par[S];w==="clav"&&(s.W[S]=Qe(s.W[S],s.W[r.chest],n)),s.P[S]=Ce(s.P[v],Xt(s.W[v],It(s.J[S],s.J[v])),l)}for(let w of["thigh"]){let S=r[w+g];s.P[S]=Ce(s.P[0],Xt(s.W[0],It(s.J[S],s.J[0])),l)}let m=t.feet[g],x=this.local([m[0],0,m[1]]);if(x[1]=(.088+(m[2]||0))*l,n<1)for(let w=0;w<3;w++)x[w]=Ct(o["f"+g][w],x[w],n);let y=this.dir([Math.cos(.35)*1,0,-_*0-_*(t.kn??.28)]);s.ik("leg",g,x,1,y);let b=se(Me([0,1,0],this.yaw+_*(m[3]??.18)),Me([1,0,0],(m[2]||0)*4.6));s.W[r["foot"+g]]=Qe(o["fq"+g],b,n),s.W[r["toe"+g]]=se(Me([0,1,0],this.yaw+_*.18),[0,0,0,1]),s.leg(g);let M=t.hands&&t.hands[g];if(M){let w=n<1?Wn(o["h"+g],this.local([M[0]*l,M[1]*l,M[2]*l]),n):this.local([M[0]*l,M[1]*l,M[2]*l]),S=null;if(M[3]==="g"?S=s.handQ(g,this.dir([0,-.9,.45]),this.dir([0,-.4,-.9])):M[3]==="k"&&(S=s.handQ(g,this.dir([-.35*_,-.75,.45]),this.dir([-.1*_,-.5,-.75]))),s.ik("arm",g,w,1,this.elbow(g,w,this.dir(M[4]||[.9*_,-.2,-.2])),S),M[3]==="g"&&n>=1){let v=s.P[r["hand"+g]][1]-w[1];this.stP=Tt((this.stP||0)+v*1.6,-.1,.55)}}}this.plant.L=this.plant.R=null}},Ji={ol2:{h:.68,hz:-.18,p:.8,hp:-.05,feet:{L:[.4,.12],R:[-.42,-.06,.02]},hands:{L:[.31,.6,.2,"k"],R:[-.31,.58,.17,"k"]}},ol3:{h:.68,hz:-.22,p:1.18,hp:-.22,feet:{L:[.3,.06],R:[-.33,-.2,.06]},hands:{L:[.28,.55,.12,"k"],R:[-.1,.09,.62,"g"]}},dl3:{h:.69,hz:-.2,p:1.32,hp:-.35,feet:{L:[.25,.04],R:[-.27,-.38,.09]},hands:{L:[.32,.52,.1,"k"],R:[-.1,.085,.7,"g"]}},c:{h:.68,hz:-.2,p:1.2,hp:-.15,feet:{L:[.33,-.02],R:[-.33,-.02]},hands:{L:[.28,.56,.14,"k"],R:[-.02,.16,.6,"g"]}},wr:{h:.86,hz:.02,p:.42,hp:.02,feet:{L:[.1,.3],R:[-.1,-.38,.1]},kn:.05},rb:{h:.76,hz:-.1,p:.66,hp:-.02,feet:{L:[.24,.05],R:[-.24,.05]},hands:{L:[.24,.6,.18,"k"],R:[-.24,.6,.18,"k"]}},db:{h:.8,hz:-.06,p:.55,hp:0,feet:{L:[.2,.12],R:[-.2,-.14,.05]}},te:{h:.68,hz:-.22,p:1.18,hp:-.22,feet:{L:[.24,.1],R:[-.26,-.26,.08]},hands:{L:[.3,.52,.12,"k"],R:[-.08,.09,.62,"g"]}}};function $i(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},l=i[0].morphTargetsRelative,c=new $e;c.morphTargetsRelative=l;let u=0;for(let h=0;h<i.length;++h){let f=i[h],d=0,p=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!n.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(l!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==i[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),p++}if(p!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(u,g,h),u+=g}}if(e){let h=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let g=0;g<p.count;++g)f.push(p.getX(g)+h);h+=i[d].attributes.position.count}c.setIndex(f)}for(let h in r){let f=Pd(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){let p=[];for(let _=0;_<o[h].length;++_)p.push(o[h][_][d]);let g=Pd(p);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}}return c}function Pd(i){let t,e,n,s=-1,r=0;for(let u=0;u<i.length;++u){let h=i[u];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let f=h.isInterleavedBufferAttribute?Ke:h.gpuType;if(s===-1&&(s=f),s!==f)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),l=new ze(o,e,n),c=0;for(let u=0;u<i.length;++u){let h=i[u];if(h.isInterleavedBufferAttribute){let f=c/e;for(let d=0,p=h.count;d<p;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);l.setComponent(d+f,g,_)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(l.gpuType=s),l}var v_=new Float64Array(1),US=new Int32Array(v_.buffer);var Si={fu:{uCD:{value:1},uT:{value:0},uCheer:{value:.2},uWet:{value:0},uPaint:{value:null},uC1:{value:new Ht},uC2:{value:new Ht},uC3:{value:new Ht},uC4:{value:new Ht},uCam:{value:new U},uR:{value:7},uWear:{value:null},uFog:{value:new Ht},uAmb:{value:1},tTurf:{value:null},tTurfN:{value:null},tDig:{value:null}}},Id={day:{az:214.2,el:47.9,sun:9.6,col:16770240,env:.8,exp:1.2,fog:12175059,fd:.0024,wet:0,stand:1},gold:{az:216.1,el:19.1,sun:7.2,col:16761994,env:1,exp:1.22,fog:13220258,fd:.0013,wet:0,stand:1},rain:{az:168,el:52,sun:1.1,col:14673646,env:1.75,exp:1.15,fog:9146774,fd:.0042,wet:1,stand:0},night:{az:200,el:62,sun:4.6,col:16054271,env:.42,exp:1.25,fog:2239031,fd:.0021,wet:0,stand:0,night:1}},Ld=`
uniform sampler2D uPaint,tTurf,tTurfN,tDig,uWear; uniform vec3 uC1,uC2,uC3; uniform float uWet;
float ln(float d,float w,float a){return 1.-smoothstep(w-a,w+a,abs(d));}
float digA(float n,vec2 q,vec2 dx,vec2 dy){if(q.x<0.||q.x>1.||q.y<0.||q.y>1.)return 0.;return textureGrad(tDig,vec2((n+.03+q.x*.94)/10.,q.y),dx*vec2(.094,1.),dy*vec2(.094,1.)).r;}
// q is in yards: x 0..120, y 0..53.33. returns rgb paint, a = coverage
vec4 fieldPaint(vec2 q,float fw){
  float a=max(fw*.75,.012); vec4 c=vec4(.80,.80,.78,0.); float x=q.x,y=q.y; float inB=step(0.,x)*step(x,120.)*step(0.,y)*step(y,53.333);
  // end zones and midfield art
  vec4 p=texture2D(uPaint,vec2(x/120.,1.-y/53.333)); if(inB>.5&&p.a>.02)c=vec4(p.rgb,p.a*.93);
  float L=0.; float w=.055;
  if(inB>.5){ if(x>9.5&&x<110.5){float d=abs(mod(x-10.+2.5,5.)-2.5); float g=(x<11.||x>109.)?.11:w; L=max(L,ln(d,g,a));}
    // inch marks along the hashes and sidelines
    if(x>10.&&x<110.){float d=abs(mod(x+.5,1.)-.5); float h=max(max(ln(y-23.58,.34,a),ln(y-29.75,.34,a)),max(ln(y-.55,.34,a),ln(y-52.78,.34,a))); L=max(L,ln(d,w,a)*h);} 
    if(abs(x-12.)<.2||abs(x-108.)<.2)L=max(L,ln(min(abs(x-12.),abs(x-108.)),w,a)*ln(y-26.667,.5,a)); }
  // sideline border, two yards of solid white
  float ox=max(-x,x-120.),oy=max(-y,y-53.333),o=max(ox,oy); L=max(L,smoothstep(-a,a,o)*(1.-smoothstep(2.-a,2.+a,o)));
  L=max(L,max(ln(o-3.6,.07,a),0.)*step(2.,o)*step(.5,fract(max(ox,oy)>ox+.001?x*.5:y*.5)));
  c=mix(c,vec4(.66,.67,.64,1.),L*.88);
  // numbers
  if(inB>.5&&x>15.&&x<105.){float t=floor((x-10.+5.)/10.),cx=10.+t*10.,num=t<=5.?t:10.-t; vec2 s=vec2(1.55,2.); 
    for(int k=0;k<2;k++){ float yc=k==0?8.:45.33; float up=k==0?-1.:1.; vec2 e=vec2((x-cx)*up,(y-yc)*up); // digits read from the near sideline
      vec2 r=vec2(e.x,-e.y); vec2 q1=vec2((r.x+1.95)/s.x,(r.y+1.)/s.y),q2=vec2((r.x-.40)/s.x,q1.y); vec2 dx=vec2(fw/s.x,0.),dy=vec2(0.,fw/s.y);
      float n=max(digA(num,q1,dx,dy),digA(0.,q2,dx,dy)); c=mix(c,vec4(.66,.67,.64,1.),smoothstep(.3,.7,n)*.88); }
    float g=abs(x-cx); // small arrows toward the nearer goal
  }
  return c;}
vec3 turfBase(vec2 m,out float hgt){vec3 a=texture2D(tTurf,m*.52).rgb,b=texture2D(tTurf,mat2(.8,-.6,.6,.8)*m*.147).rgb;vec3 c=pow(a,vec3(2.2))*(.55+1.9*b.g);hgt=a.g;
  c*=vec3(.80,.72,.80); return c;}
`;function Dd(){let i=new xn({roughness:.95,metalness:0,envMapIntensity:.8});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,Si.fu),t.vertexShader=`varying vec3 vWP;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=Dr+`varying vec3 vWP; vec3 fN; float fRo,fAO;
`+Ld+t.fragmentShader,Nr(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      vec2 m=vWP.xz,q=m/${de}; float fw=length(vec2(length(dFdx(q)),length(dFdy(q))))*.6; float dist=length(vViewPosition); float hg; vec3 c=turfBase(m,hg);
      vec2 tn=texture2D(tTurfN,m*.52).rg*2.-1.; float tao=texture2D(tTurfN,m*.52).b; float near=1.-smoothstep(4.,26.,dist);
      float str=step(.5,fract(q.x/10.)); vec3 V=normalize(cameraPosition-vWP); float dirV=V.x*(str*2.-1.); c*=1.+.15*dirV+(str-.5)*.10;
      float lo=texture2D(tTurf,m*.013).g; c*=.80+.62*lo; vec4 wr=texture2D(uWear,vec2(q.x/120.,1.-q.y/53.333)); 
      float hash=exp(-pow((q.y-26.67)/7.5,2.))*step(10.,q.x)*step(q.x,110.); float tear=clamp(wr.r*1.1+hash*.10,0.,1.); float tn2=texture2D(tTurf,m*1.7).g; c=mix(c,vec3(.075,.052,.028)*(.6+tn2),smoothstep(.55,1.1,tear+tn2*.55)*.75); c*=1.-.10*hash;
      vec4 p=fieldPaint(q,fw); float rag=mix(p.a,smoothstep(.12,.72,p.a*(.62+hg*1.15)),near*.9); c=mix(c,p.rgb*(.70+.42*hg)*mix(1.,.80+.2*tao,near),rag*(.95-.25*tear));
      c*=mix(1.,.55+.45*tao,near); float wet=uWet; c*=1.-.32*wet; 
      diffuseColor.rgb=c; vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),X=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),Z=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz); fN=normalize(up+(X*tn.x-Z*tn.y)*(.75*near+.12)); fRo=mix(.93,.42,wet*.8); fAO=mix(1.,tao,near*.6);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=fRo;").replace("#include <normal_fragment_begin>","vec3 normal=fN; vec3 nonPerturbedNormal=fN; float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse*=fAO; reflectedLight.indirectSpecular*=mix(.25,1.,uWet); reflectedLight.directSpecular*=mix(.35,1.,uWet);`)},i}function Nd(i){let t=new ri,e=7,n=[],s=[],r=[];Ir(11);for(let u=0;u<e;u++){let h=jt()*6.283,f=.012+jt()*.03,d=Math.cos(h)*f,p=Math.sin(h)*f,g=jt()*6.283,_=.0021+jt()*.0016,m=.022+jt()*.02,x=(jt()-.5)*.026,y=(jt()-.5)*.026,b=Math.cos(g)*_,M=Math.sin(g)*_,w=n.length/3;n.push(d-b,0,p-M,d+b,0,p+M,d+x*.4-b*.7,m*.6,p+y*.4-M*.7,d+x*.4+b*.7,m*.6,p+y*.4+M*.7,d+x,m,p+y);let S=jt();for(let v=0;v<5;v++)r.push(S,[0,0,.6,.6,1][v]);s.push(w,w+1,w+2,w+1,w+3,w+2,w+2,w+3,w+4)}t.setAttribute("position",new Qt(n,3)),t.setAttribute("normal",new Qt(n.map((u,h)=>h%3===1?1:0),3)),t.setAttribute("bv",new Qt(r,2)),t.setIndex(s);let o=new Float32Array(i*3);for(let u=0;u<i;u++)o[u*3]=jt(),o[u*3+1]=jt(),o[u*3+2]=jt();t.setAttribute("off",new Tn(o,3)),t.instanceCount=i;let l=new xn({roughness:.62,side:nn,envMapIntensity:.8});l.onBeforeCompile=u=>{Object.assign(u.uniforms,Si.fu),u.vertexShader=`attribute vec3 off; attribute vec2 bv; uniform vec3 uCam; uniform float uR,uT; varying vec3 vWP; varying vec3 vCl; varying float vH;
`+Ld.replace(/dFdx|dFdy/g,"")+u.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3((bv.x-.5)*.9,1.,(fract(bv.x*7.)-.5)*.9));").replace("#include <begin_vertex>",`vec2 S=vec2(uR*2.),c=uCam.xz; vec2 w=c+(fract(off.xy-c/S)-.5)*S; float d=length(w-c)/uR; float fade=1.-smoothstep(.62,1.,d); float ro=off.z*6.283; vec3 q0=vec3(position.x*cos(ro)-position.z*sin(ro),position.y,position.x*sin(ro)+position.z*cos(ro));
        vec2 yd=w/${de}; vec4 wr=textureLod(uWear,vec2(yd.x/120.,1.-yd.y/53.333),0.); q0.y*=fade*(.65+.6*fract(off.z*31.))*(1.-.75*wr.r); q0.xz*=1.+d*1.6; vec3 transformed=vec3(w.x,0.,w.y)+q0; vWP=transformed; vH=bv.y;
        float hg; vec3 c0=pow(textureLod(tTurf,w*.52,2.).rgb,vec3(2.2))*(.55+1.9*textureLod(tTurf,mat2(.8,-.6,.6,.8)*w*.147,3.).g)*vec3(1.02,.94,.98); float str=step(.5,fract(yd.x/10.)); c0*=1.+(str-.5)*.10; c0*=.80+.62*textureLod(tTurf,w*.013,2.).g; vec4 p=fieldPaint(yd,.02); c0=mix(c0*(.95+.9*bv.y)*mix(vec3(1.),vec3(1.25,1.12,.7),step(.86,bv.x)),p.rgb*(.75+.2*bv.y),p.a*step(.16,fract(bv.x*13.7))*.94); vCl=c0*(1.-.3*uWet);`),u.fragmentShader=Dr+`varying vec3 vWP; varying vec3 vCl; varying float vH; uniform float uWet;
`+u.fragmentShader,Nr(u),u.fragmentShader=u.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb=vCl;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse*=.45+.55*vH; reflectedLight.directDiffuse*=.5+.6*vH; reflectedLight.directSpecular*=vH*.22; reflectedLight.indirectSpecular*=vH*.15;`)};let c=new ie(t,l);return c.frustumCulled=!1,c.receiveShadow=!0,c}function Ki(i,t=""){let e=new xn(i);return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Si.fu),n.vertexShader=`varying vec3 vWP; varying vec3 vWN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz; vWN=mat3(modelMatrix)*normal;`),n.fragmentShader=Dr+`varying vec3 vWP; varying vec3 vWN; uniform float uT,uCheer,uWet; uniform vec3 uC1,uC2,uC3;
`+n.fragmentShader,Nr(n),t&&(n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+t))},e.customProgramCacheKey=()=>"sol"+t,e}var In=54.864,Xe=24.384,xs=66,Fr=39,Fn=20;function Ud(i,t){let e=xs-Fn,n=Fr-Fn,s=Fn+t,r=[2*e,Gt/2*Fn,2*n,Gt/2*Fn,2*e,Gt/2*Fn,2*n,Gt/2*Fn],o=r.reduce((h,f)=>h+f,0),l=(i%1+1)%1*o,c=0;for(;l>r[c];)l-=r[c],c++;let u=l/r[c];switch(c){case 0:return[-e+u*2*e,-n-s,0,-1];case 1:{let h=-Gt/2+u*Gt/2;return[e+Math.cos(h)*s,-n+Math.sin(h)*s,Math.cos(h),Math.sin(h)]}case 2:return[e+s,-n+u*2*n,1,0];case 3:{let h=u*Gt/2;return[e+Math.cos(h)*s,n+Math.sin(h)*s,Math.cos(h),Math.sin(h)]}case 4:return[e-u*2*e,n+s,0,1];case 5:{let h=Gt/2+u*Gt/2;return[-e+Math.cos(h)*s,n+Math.sin(h)*s,Math.cos(h),Math.sin(h)]}case 6:return[-e-s,n-u*2*n,-1,0];default:{let h=Gt+u*Gt/2;return[-e+Math.cos(h)*s,-n+Math.sin(h)*s,Math.cos(h),Math.sin(h)]}}}function Ql(i,t,e,n){let s=[],r=[],o=[],l=i.length;for(let h=0;h<=n;h++){let f=t+(e-t)*h/n;for(let d=0;d<l;d++){let[p,g]=Ud(f,i[d][0]);s.push(In+p,i[d][1],Xe+g),o.push(f*420,i[d][2]??d)}}for(let h=0;h<n;h++)for(let f=0;f<l-1;f++){let d=h*l+f,p=d+l;r.push(d,d+1,p,p,d+1,p+1)}let c=new $e;c.setAttribute("position",new Qt(s,3)),c.setAttribute("uv",new Qt(o,2)),c.setIndex(r);let u=c.toNonIndexed();return u.computeVertexNormals(),u}var Qi=(i,t,e,n,s,r)=>{let o=new yi(n,s,r);return o.translate(i,t,e),o.toNonIndexed()},Xh=(i,t,e,n,s,r,o=10)=>{let l=new gr(s,n,r,o);return l.translate(i,t+r/2,e),l.toNonIndexed()};function Fd(i,t,e,n,s){let r=new jn;i.add(r);let o=26,l=.82,c=.42,u=1.55,h=[],f=[[0,0],[0,u]];for(let Q=0;Q<o;Q++)f.push([.9+Q*l,u+Q*c]),f.push([.9+Q*l,u+(Q+1)*c]);f.push([1.2+o*l,u+o*c]),f.push([1.2+o*l,u+o*c+1.1]),f.push([4+o*l,u+o*c+1.1]),f.push([4+o*l,0]);let d=Ki({color:9277326,roughness:.92},"float rs=smoothstep(.2,.7,abs(vWN.y)); diffuseColor.rgb*=mix(.62,1.,rs)*(.86+.14*sin(vWP.x*3.1+vWP.z*2.7)); float ais=smoothstep(.55,.45,abs(fract((abs(vWN.z)>.4||abs(vWN.x)<.4?vWP.x:vWP.z)/11.)-.5)*11.); if(vWP.y>1.6)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55),ais*.0);");r.add(new ie(Ql(f,0,1,s?220:150),d));for(let Q=0;Q<o;Q++)h.push([.9+Q*l+.45,u+(Q+1)*c,0,1]);let p=u+o*c,g=13,_=20,m=.56,x=[[g,p+3.2],[g,p+4.4]];for(let Q=0;Q<_;Q++)x.push([g+.8+Q*.8,p+4+Q*m]),x.push([g+.8+Q*.8,p+4+(Q+1)*m]);x.push([g+1.4+_*.8,p+4+_*m+1.2]),x.push([g+1.5+_*.8,p]),x.push([g,p+3.2]);let y=(()=>{let Q=xs-Fn,at=Fr-Fn;return 4*Q+4*at+2*Gt*Fn})(),b=2*(xs-Fn)/y,M=(2*(xs-Fn)+Gt*Fn+2*(Fr-Fn))/y,w=[[-.012,b+.012],[M-.012,M+b+.012]];for(let[Q,at]of w){r.add(new ie(Ql(x,Q,at,60),d));for(let Nt=0;Nt<_;Nt++)h.push([g+.8+Nt*.8+.42,p+4+(Nt+1)*m,Q,at])}Zi.stand.value.set(Fr-Xe+Xe+g+1.4+_*.8,p+4+_*m+1,7,xs+o*l);let S=Ki({color:16777215,roughness:.55},"vec3 w=vec3(.30,.31,.32); float u=(abs(vWN.x)>.7?vWP.z:vWP.x)/9.; float cell=floor(u); float pad=step(vWP.y,1.42); vec3 a=mix(uC1,mix(uC2,vec3(.55),.3),step(.5,fract(cell*.5))); vec2 q=vec2(fract(u),(vWP.y-.25)/1.05); diffuseColor.rgb=mix(w,a*.8,pad); diffuseColor.rgb*=.9+.1*smoothstep(.0,.02,abs(q.x-.5)-.48+.02);"),v=new ie(Ql([[-.06,0],[-.06,1.5],[.02,1.55]],0,1,s?220:140),S);v.receiveShadow=!0,r.add(v);let T=new Ii({color:16777215,toneMapped:!1});T.onBeforeCompile=Q=>{Object.assign(Q.uniforms,Si.fu,{tR:{value:n.ribbon}}),Q.vertexShader=`varying vec2 vR;
`+Q.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=vec2(uv.x,uv.y);`),Q.fragmentShader=`varying vec2 vR; uniform sampler2D tR; uniform float uT;
`+Q.fragmentShader.replace("#include <map_fragment>","vec3 c=texture2D(tR,vec2(vR.x/42.+uT*.02,vR.y)).rgb; diffuseColor.rgb=pow(c,vec3(2.2))*1.15;")};for(let[Q,at]of w)r.add(new ie(Ql([[g-.08,p+3.25,0],[g-.08,p+4.35,1]],Q,at,60),T));let I=Xe-(Fr+g+1.5+_*.8)-3,R=p+4+_*m,D=Ki({color:12172480,roughness:.6,metalness:.2}),O=Ki({color:1779507,roughness:.08,metalness:0,envMapIntensity:1.6},"float mu=smoothstep(.05,.0,abs(fract(vWP.x/2.4)-.5)-.45); diffuseColor.rgb=mix(vec3(.45),diffuseColor.rgb,1.-mu*0.); float w=step(.955,fract(vWP.x/2.4)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5),w);");r.add(new ie($i([Qi(In,R+.6,I,62,1.2,8),Qi(In,R+4.1,I,62,.6,8),Qi(In,R+7.6,I,64,.7,9.5),Qi(In,R+4,I-3,61,8,2)]),D)),r.add(new ie($i([Qi(In,R+2.5,I+.6,61,2.8,6),Qi(In,R+5.9,I+.6,61,3,6)]),O));let F=new Ii({map:n.board,toneMapped:!1}),V=(Q,at)=>{let Nt=p+11.5,fe=new ie(new yi(1.6,13.5,32),D);fe.position.set(Q,Nt,Xe),r.add(fe);let zt=new ie(new si(30,11.8),F);zt.position.set(Q+(at>0?.86:-.86),Nt,Xe),zt.rotation.y=at>0?Gt/2:-Gt/2,r.add(zt),r.add(new ie($i([Xh(Q,0,Xe-9,.7,.7,p+6),Xh(Q,0,Xe+9,.7,.7,p+6)]),D))};V(In-xs-o*l-9,1),V(In+xs+o*l+9,-1);let Z=[],j=[];for(let Q of[-1,1])for(let at of[-1,1])for(let Nt of[.36,.92]){let fe=In+Q*xs*Nt,zt=Xe+at*(Fr+g+_*.8+6),te=44;j.push(Xh(fe,0,zt,.55,.3,te,8),Qi(fe,te,zt,7.4,4.4,.5));for(let he=0;he<4;he++)for(let Wt=0;Wt<7;Wt++)Z.push([fe-3+Wt,te-1.5+he,zt-at*.3])}r.add(new ie($i(j),D));let X=new ls(new mr(.42,10),new Ii({color:e.night?new Ht(14,14.5,15.5):new Ht(.62,.64,.68),side:nn,toneMapped:!1}),Z.length),it=new xe;Z.forEach((Q,at)=>{it.makeTranslation(...Q),X.setMatrixAt(at,it)}),r.add(X),Si.lamps=Z;let J=Ki({color:15251468,roughness:.38}),rt=[];for(let Q of[-1,1]){let at=In+Q*54.864,Nt=at+Q*1.9,fe=(te,he,Wt)=>{let be=new U(...he).sub(new U(...te)),Ae=be.length(),fn=new gr(Wt,Wt,Ae,12);fn.translate(0,Ae/2,0),fn.applyQuaternion(new Ve().setFromUnitVectors(new U(0,1,0),be.normalize())),fn.translate(...te),rt.push(fn.toNonIndexed())};fe([Nt,0,Xe],[Nt,2.2,Xe],.085);let zt=[Nt,2.2,Xe];for(let te=1;te<=6;te++){let he=te/6*Gt/2,Wt=[Nt-Q*1.9*Math.sin(he)*1,2.2+.85*(1-Math.cos(he)),Xe];fe(zt,Wt,.085),zt=Wt}fe([at,3.05,Xe-2.82],[at,3.05,Xe+2.82],.07);for(let te of[-2.82,2.82])fe([at,3.05,Xe+te],[at,13.7,Xe+te],.05)}let St=new ie($i(rt),J);St.castShadow=!0,r.add(St);let Pt=[];for(let Q of[-1,1])Pt.push(Qi(In+Q*56.76,.95,Xe,.55,1.9,.55));r.add(new ie($i(Pt),Ki({color:16777215,roughness:.5},"diffuseColor.rgb=uC1*.8;")));let ht=[];for(let Q of[0,10,110,120])for(let at of[0,53.333])ht.push(Qi(Q*de,.23,(at<1?-.06:53.39)*de,.11,.46,.11));r.add(new ie($i(ht),Ki({color:16734736,roughness:.6})));let q=[];Ir(77);let ut=[];for(let Q=0;Q<150;Q++){let at=Q/150*2*Gt+jt()*.05,Nt=1.06+jt()*.25,fe=In+Math.cos(at)*175*Nt,zt=Xe+Math.sin(at)*145*Nt,te=13+jt()*12,he=new aa(1,2),Wt=he.attributes.position;for(let be=0;be<Wt.count;be++){let Ae=.78+.32*Math.sin(Wt.getX(be)*5.1+Q)*Math.sin(Wt.getY(be)*4.3+Q*2)*Math.sin(Wt.getZ(be)*4.7);Wt.setXYZ(be,Wt.getX(be)*Ae,Wt.getY(be)*Ae,Wt.getZ(be)*Ae)}he.scale(6+jt()*4,te*.55,6+jt()*4),he.translate(fe,te*.62,zt),he.computeVertexNormals(),q.push(he)}r.add(new ie($i(q),Ki({color:2241818,roughness:1},"float n=fract(sin(dot(floor(vWP*1.9),vec3(12.9,78.2,37.7)))*43758.5); float n2=fract(sin(dot(floor(vWP*.7),vec3(2.9,8.2,3.7)))*4758.5); diffuseColor.rgb*=.45+.75*n*n2+.3*n2;")));let dt=new ie(new mr(420,48),Ki({color:3817523,roughness:1}));return dt.rotation.x=-Gt/2,dt.position.set(In,-.05,Xe),r.add(dt),__(r,h,y,n,s),r}function __(i,t,e,n,s){let r=[],o=[];Ir(31);let l=s>1?.52:s?.6:.82,c=s?1:2;t.forEach(([g,_,m,x],y)=>{if(y%c&&!s)return;let b=Math.floor(e*(x-m)/l*(1+g/60));for(let M=0;M<b;M++){let w=m+(x-m)*(M+.5+(jt()-.5)*.25)/b;if(w*e/11%1<.09||jt()<.045)continue;let[v,T,I,R]=Ud(w,g),D=jt(),O=w>.36&&w<.42?.92:.03,F=jt()>O,V=jt(),Z=F?V<.93?1:V<.95?2:V<.97?3:0:V<.8?4:0;r.push(In+v,_,Xe+T,Math.floor(jt()*16)+jt()*.99),o.push(Z,jt(),.93+jt()*.14,Math.atan2(I,R))}});let u=new ri,h=.6,f=1.225;u.setAttribute("position",new Qt([-h,0,0,h,0,0,h,f*2,0,-h,f*2,0],3)),u.setAttribute("uv",new Qt([0,0,1,0,1,1,0,1],2)),u.setAttribute("normal",new Qt([0,0,1,0,0,1,0,0,1,0,0,1],3)),u.setIndex([0,1,2,0,2,3]),u.setAttribute("ip",new Tn(new Float32Array(r),4)),u.setAttribute("ic",new Tn(new Float32Array(o),4)),u.instanceCount=r.length/4;let d=Yh(n.crowd,!1),p=new ie(u,d);p.frustumCulled=!1,i.add(p),Si.fans=u.instanceCount}function Yh(i,t){let e=new xn({roughness:.9,side:nn,alphaToCoverage:!0});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,Si.fu,{tC:{value:i}}),n.vertexShader=`attribute vec4 ip,ic; uniform float uT,uCheer; varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh;uniform vec3 uC1,uC2,uC3,uC4;
`+n.vertexShader.replace("#include <beginnormal_vertex>","vec3 fc=normalize(vec3(cameraPosition.x-ip.x,0.,cameraPosition.z-ip.z)); vec3 objectNormal=normalize(fc+vec3(0.,.55,0.));").replace("#include <begin_vertex>",t?"vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w); vec3 transformed=ip.xyz+rt*position.x+vec3(0.,position.y,0.); transformed.y+=sin(uT*1.4+ic.y*20.)*.004; vWP=transformed; float ps=step(.55,ic.y); vQ=vec2((id+uv.x)/8.,.5-(ps+1.)*.25+uv.y*.25); vDy=ic.x<1.5?uC1:vec3(.55); if(ic.x>2.5)vDy=uC4; vSh=1.; if(uv.y<.5)vSh=1.;":`vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w),r=ic.y; float up=smoothstep(r*.92,r*.92+.10,uCheer*1.1+.10*sin(uT*.21+ip.x*.05)); float hop=up*step(.35,fract(r*7.3))*abs(sin(uT*(5.5+r*2.)+r*30.))*.13*uCheer; float sit=(1.-up)*.44; 
        float ph=floor(uT*(1.2+r)+r*9.); float ps=up<.5?(r>.72?1.:0.):(fract(sin(ph*12.9+r*78.)*437.)<.62?2.:fract(r*17.)<.5?3.:1.); vec3 transformed=ip.xyz+rt*position.x*ic.z+vec3(0.,position.y*ic.z-.08-sit+hop,0.); transformed.x+=sin(uT*1.1+r*40.)*.02; vWP=transformed; vQ=vec2((id+mix(.02,.98,uv.x))/16.,1.-(ps+1.)*.125+uv.y*.125);
        vec3 wh=vec3(.66),bk=vec3(.05); vDy=ic.x<.5?mix(bk,wh,step(.5,fract(r*5.))):ic.x<1.5?uC1:ic.x<2.5?uC2:ic.x<3.5?wh:uC4; vDy*=.55+.55*fract(r*91.); vSh=.42+.58*smoothstep(.10,.75,uv.y);`),n.fragmentShader=Dr+`varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh; uniform sampler2D tC; uniform float uCD;
`+n.fragmentShader,Nr(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","vec4 t=texture2D(tC,vQ); float al=smoothstep(.22,.5,t.a); if(al<.4)discard; vec3 c=pow(t.rgb,vec3(2.2))*1.25; float sm_=smoothstep(.84,.95,t.a); float l=dot(c,vec3(.3333)); c=mix(c,vDy*(.30+l*2.1),sm_); diffuseColor=vec4(c*vSh*uCD,al);")},e.customProgramCacheKey=()=>"crowd"+(t?1:0),e}var y_="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",jl=class{constructor(){this.sc=new rs,this.cam=new Is(-1,1,1,-1,0,1),this.q=new ie(new si(2,2)),this.q.frustumCulled=!1,this.sc.add(this.q);let t=(e,n)=>new Pn({vertexShader:y_,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1});this.bright=t("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 c=min(texture2D(t,vUv+o).rgb,vec3(24.));float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(1.3,3.2,l);}gl_FragColor=vec4(s*.25,1.);}",{t:{value:null},px:{value:new Rt}}),this.blur=t("varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new Rt}}),this.comp=t(`varying vec2 vUv;uniform sampler2D t,b1,b2;uniform vec2 uR,uMv;uniform float uT,uExp,uHit,uSp,uFade,uWet,uFp,uDead,uSat;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      // ACES style filmic curve (Stephen Hill fit)
      vec3 film(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
      vec2 drop(vec2 uv,float s,float t){vec2 g=uv*vec2(s*uR.x/uR.y,s),i=floor(g),f=fract(g)-.5;float n=h(i),k=fract(t*.12*(.6+n)+n*7.);vec2 c=(vec2(h(i+3.),h(i+9.))-.5)*.6;c.y-=k*.25*step(.7,n);float r=length((f-c)*vec2(1.,.85));float a=smoothstep(.13*(.5+n),.0,r)*step(.62,n)*smoothstep(0.,.05,k)*smoothstep(1.,.7,k);return (f-c)*a;}
      void main(){vec2 uv=vUv,c=uv-.5; if(uWet>.01){uv-=(drop(uv,7.,uT)+drop(uv+.37,13.,uT))*.42*uWet;}
        float r2=dot(c,c); vec3 col; float sb=uSp*.020+uHit*.055; vec2 mv=uMv*.5; 
        if(sb+length(mv)>.0015){col=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<7;i++){float k=(float(i)+j)/7.-.5;vec2 u=uv+c*k*sb*smoothstep(.02,.32,r2)*2.+mv*k*smoothstep(.0,.5,.35+r2);col+=texture2D(t,u).rgb;}col/=7.;}
        else col=texture2D(t,uv).rgb;
        float ca=.0007+uHit*.0025; col.r=mix(col.r,texture2D(t,uv+c*ca*2.).r,.7);col.b=mix(col.b,texture2D(t,uv-c*ca*2.).b,.7);
        col+=texture2D(b1,uv).rgb*.16+texture2D(b2,uv).rgb*.13;
        col*=uExp; col=film(col*1.02); float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,uSat*(1.-uDead*.55)); col=mix(col,col*col*(3.-2.*col),.10);
        col*=vec3(1.012,1.,.985); col*=1.-r2*(.34+.25*uFp+uHit*.8); col*=1.-uFade; col=pow(max(col,0.),vec3(1./2.2)); col+=(h(gl_FragCoord.xy*.7+fract(uT)*91.)-.5)*.020; gl_FragColor=vec4(col,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},uR:{value:new Rt},uMv:{value:new Rt},uT:{value:0},uExp:{value:1},uHit:{value:0},uSp:{value:0},uFade:{value:0},uWet:{value:0},uFp:{value:1},uDead:{value:0},uSat:{value:.84}})}size(t,e,n){let s={type:Dn,format:cn,depthBuffer:!1};for(let l of["main","a","b","c","d"])this[l]&&this[l].dispose();this.main=new en(t,e,{type:Dn,samples:n,depthBuffer:!0,resolveDepthBuffer:!1});let r=t>>2,o=e>>2;this.a=new en(r,o,s),this.b=new en(r,o,s),this.c=new en(r>>2,o>>2,s),this.d=new en(r>>2,o>>2,s),this.W=t,this.H=e}pass(t,e,n){this.q.material=e,t.setRenderTarget(n),t.render(this.sc,this.cam)}run(t){let e=this.blur.uniforms,n=this.comp.uniforms;this.bright.uniforms.t.value=this.main.texture,this.bright.uniforms.px.value.set(1/this.W,1/this.H),this.pass(t,this.bright,this.a);let s=(r,o)=>{e.t.value=r.texture,e.d.value.set(1/r.width,0),this.pass(t,this.blur,o),e.t.value=o.texture,e.d.value.set(0,1/r.height),this.pass(t,this.blur,r)};s(this.a,this.b),e.t.value=this.a.texture,e.d.value.set(1/this.a.width,0),this.pass(t,this.blur,this.c),s(this.c,this.d),n.t.value=this.main.texture,n.b1.value=this.a.texture,n.b2.value=this.c.texture,n.uR.value.set(this.W,this.H),this.pass(t,this.comp,null)}};var $h={};hp($h,{AU:()=>ve,at:()=>_s,frame:()=>Jh,listen:()=>M_,me:()=>Bi,off:()=>tc,smp:()=>vs,spot:()=>Zh});var ve={c:null,L:{},n:0,step:{}},Bd={},Pa=()=>typeof AC<"u"&&AC&&typeof BUS<"u"&&BUS&&AC.state==="running"&&AUD.sfx>0&&(ve.c===AC||(zd(AC),!0));function zd(i){if(ve.c===i)return;ve.c=i,ve.L={},ve.n=0;let t=ve.lp=i.createBiquadFilter();t.type="lowpass",t.frequency.value=16e3,t.Q.value=.5;let e=ve.cg=i.createGain();try{BUS.crowd.disconnect()}catch{}BUS.crowd.connect(t),t.connect(e),e.connect(BUS.m);let n=ve.hel=i.createBiquadFilter();n.type="lowpass",n.frequency.value=7600;let s=i.createBiquadFilter();s.type="peaking",s.frequency.value=420,s.Q.value=.8,s.gain.value=3.5,n.connect(s),s.connect(BUS.sfx);let r=i.createDelay(.05);r.delayTime.value=.011;let o=i.createGain();o.gain.value=.22,s.connect(r),r.connect(o),o.connect(BUS.sfx);let l=ve.body=i.createGain(),c=i.createBiquadFilter();c.type="lowshelf",c.frequency.value=180,c.gain.value=5,l.connect(c),c.connect(BUS.sfx)}function vs(i,t,e,n=1,s=0){if(Pa())try{let r=SFXB.buf.get(i);if(!r||!r.length||e<.004)return;let o=Math.random()*r.length|0;r.length>1&&o===Bd[i]&&(o=(o+1)%r.length),Bd[i]=o;let l=AC.createBufferSource(),c=AC.createGain();l.buffer=r[o],l.playbackRate.value=n*(.95+Math.random()*.1),c.gain.value=e,l.connect(c),c.connect(t||ve.body),l.start(AC.currentTime+s)}catch{}}function Zh(i,t,e,n=.8){if(!Pa()||ve.n>=20)return null;let s=AC.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=1.5,s.rolloffFactor=1.3,s.maxDistance=60,s.positionX?(s.positionX.value=i,s.positionY.value=t,s.positionZ.value=e):s.setPosition(i,t,e),s.connect(ve.hel),ve.n++,setTimeout(()=>{ve.n--;try{s.disconnect()}catch{}},n*1e3+150),s}var _s=(i,t,e,n=1,s=0)=>{let r=Zh(t[0],t[1]??1.2,t[2]);r&&vs(i,r,e,n,s)},Bi=(i,t,e=1,n=0)=>{Pa()&&vs(i,ve.body,t,e,n)};function Od(i,t,e,n=.15){let s=ve.L[i];if(!s){let r=SFXB.buf.get(i);if(!r||!r.length||t<.004)return;let o=AC.createBufferSource(),l=AC.createGain();o.buffer=r[0],o.loop=!0,o.loopStart=r[0].ls||0,o.loopEnd=r[0].le||r[0].duration,l.gain.value=0,o.connect(l),l.connect(e),o.start(0,o.loopStart+Math.random()*2),s=ve.L[i]={g:l,s:o}}s.g.gain.setTargetAtTime(t,AC.currentTime,n)}function tc(){if(!(!ve.c||!AC)){for(let i in ve.L)ve.L[i].g.gain.setTargetAtTime(0,AC.currentTime,.1);ve.lp&&ve.lp.frequency.setTargetAtTime(16e3,AC.currentTime,.1)}}function Jh(i,t){if(!Pa())return;zd(AC);let e=AC.listener,n=AC.currentTime,s=(r,o)=>r.setTargetAtTime(o,n,.012);e.positionX?(s(e.positionX,t.p.x),s(e.positionY,t.p.y),s(e.positionZ,t.p.z),s(e.forwardX,t.f.x),s(e.forwardY,t.f.y),s(e.forwardZ,t.f.z),s(e.upX,t.u.x),s(e.upY,t.u.y),s(e.upZ,t.u.z)):(e.setPosition(t.p.x,t.p.y,t.p.z),e.setOrientation(t.f.x,t.f.y,t.f.z,t.u.x,t.u.y,t.u.z)),ve.lp.frequency.setTargetAtTime(t.fp?Ct(5200,2200,t.stress):15e3,n,.25),ve.cg.gain.setTargetAtTime(t.fp?Ct(.86,.62,t.stress):1,n,.3),Od("lp_cloth",t.fp?Tt(t.sp/8,0,1)*.55:0,ve.body),Od("lp_rain",t.rain?.55:0,ve.hel),t.fp&&t.stress>.55&&(ve.hb=(ve.hb||0)-i,ve.hb<=0&&(ve.hb=Ct(.72,.46,t.stress),vs("gm_heart",ve.body,.5*t.stress)));for(let r of t.acts){if(!r.step)continue;let o=r.step;if(r.step=null,r.rag)continue;if(r.own){vs(t.rain?"gm_stepw":"gm_step",ve.body,.8*Tt(r.sp/7,.4,1.1),.92),Math.random()<.5&&vs("gm_pads",ve.body,.1,1.1,.02);continue}let l=Math.hypot(r.x-t.p.x,r.z-t.p.z);if(l>13||r.sp<1.5)continue;let c=Zh(r.x,.1,r.z,.45);c&&(vs(t.rain?"gm_stepw":"gm_step",c,1.35*Tt(r.sp/7,.35,1.1),r.k===3?.82:.97),l<7&&Math.random()<.5&&vs("gm_pads",c,.17,1,.03))}}function M_(){return Pa()}var S_=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},Kh={QB:"QB",RB:"RB",WR1:"WR",WR2:"WR",WR3:"WR",TE:"TE",LT:"OT",RT:"OT",LG:"OG",RG:"OG",C:"C",DE1:"DE",DE2:"DE",DT1:"DT",DT2:"DT",LB1:"LB",LB2:"LB",LB3:"LB",CB1:"CB",CB2:"CB",S1:"S",S2:"S"},kd=["#0d0a09","#120d0b","#1b120d","#33211a","#5a3b22","#8a6236","#6e3018"],b_=(i,t)=>{let e=Math.imul(i^t*2654435761,2246822507);return e^=e>>>13,e=Math.imul(e,3266489909),e^=e>>>16,(e>>>0)/4294967296};function Qh({name:i="",num:t=0,pos:e="WR",ht:n,wt:s,tone:r}){let o=S_(i+"|"+t),l=S=>b_(o,S),c=(S,v=1)=>(l(S)+l(S+40)+l(S+80)-1.5)/1.5*v,u=Wh[e]||Wh.WR,h=/^(OT|OG|C|DT)$/.test(e),f=h||e==="DE",d=n||Math.round(u.ht+c(1,2.6)),p=s||Math.round(u.wt*Math.pow(d/u.ht,2.1)*(1+c(2,h?.075:.055))),g=r??Tt(.62+c(3,.55),0,1),_={ht:d,wt:p,fat:Tt(u.fat+c(4,h?.22:.14),.02,1),belly:Tt(u.belly+c(5,h?.55:.1),-.05,1.35),frame:u.frame+c(6,.55),arms:u.arms+c(7,.5),legs:u.legs+c(8,.55),glute:u.glute+c(9,.5),neck:u.neck+c(10,.5),legL:c(11,.9),armL:c(12,.8)+(h?.25:0),face:(g-.5)*1.3+c(13,.35),jaw:c(14,.8)+(h?.35:0),asym:c(15,1),padS:Tt((f?.75:e==="LB"||e==="TE"||e==="RB"?.35:-.35)+c(16,.35),-.75,1.2),padL:Tt((f?.55:.45)+c(17,.6),0,1.1),loose:Tt((f?.12:.22)+c(18,.35),0,1),hem:Tt((h?.2:.65)+c(19,.5),0,1.05),plate:l(20)<(e==="RB"||e==="QB"||e==="WR"?.45:.12)?1:0},m=0,x=(S,v)=>l(S)<v?1:0;/^(OT|OG|C)$/.test(e)?x(21,.9)?m|=Ge.braceL|Ge.braceR:x(22,.4)&&(m|=l(23)<.5?Ge.braceL:Ge.braceR):f||e==="LB"||e==="TE"?x(22,.16)&&(m|=l(23)<.5?Ge.braceL:Ge.braceR):x(22,.04)&&(m|=Ge.braceL),x(24,h?.45:.22)&&(m|=Ge.elbowL),x(25,h?.45:.22)&&(m|=Ge.elbowR),(h&&x(26,.12)||e==="RB"&&x(26,.2))&&(m|=Ge.forearm),x(27,.28)&&(m|=Ge.wrist),e==="QB"&&(m|=Ge.coach,m&=~(Ge.elbowL|Ge.elbowR|Ge.forearm)),(e==="QB"||e==="C"||x(28,.38))&&(m|=x(29,.6)||e==="C"?Ge.towelB:Ge.towelF),x(30,h?.75:.34)&&(m|=Ge.spat),(e==="LB"||e==="DT"||e==="C")&&x(31,.08)&&(m|=Ge.roll),!h&&e!=="QB"&&x(32,.24)&&(m|=Ge.visor);let y=S=>h?S<.42?0:S<.62?3:S<.8?2:S<.94?1:4:S<.42?0:S<.62?1:S<.76?3:S<.9?2:4,b=y(l(33)),M=l(34)<.55?b:y(l(35)),w=g>.45?l(36)<(h?.12:.34):l(36)<.1;return{name:i,num:t,pos:e,tone:g,shape:_,gear:m,sleeveL:b,sleeveR:M,glove:e==="QB"?0:l(37)<(h?.72:.93)?1+Math.floor(l(38)*3):0,mask:h||e==="DE"?2:(e==="QB"||/^(WR|CB|S)$/.test(e))&&l(39)<.5?1:0,shoe:Math.floor(l(40)*3),sock:l(41)<.5?0:l(42)<.6?1:2,sockD:c(43,.1),locs:w?g>.45&&l(44)<.9?1:2:0,locLen:Ct(0,1,l(45)),hair:g>.45?[0,1,2,2,3,3,4][Math.floor(l(46)*7)]:[1,2,4,5,5,4,6][Math.floor(l(46)*7)],hairCol:g>.45?kd[Math.floor(l(47)*3)]:kd[2+Math.floor(l(47)*5)],beard:l(48)<.22?0:l(48)<.5?.35:Ct(.6,1,l(49)),tattoo:l(50)<.38?Math.ceil(l(51)*3):0,dirt:0,sweat:.25,seed:l(52),sleeveTone:0}}var w_=i=>{let t=parseInt(i.slice(1),16),e=n=>(n/=255,n<=.04045?n/12.92:Math.pow((n+.055)/1.055,2.4));return[e(t>>16&255),e(t>>8&255),e(t&255)]};function jh(i,t={}){let e=w_(i.hairCol||"#120d0b");return[t.team||0,i.num,1-Tt(i.tone,0,1),i.seed,i.gear&Ge.visor?1:0,i.sleeveL,i.sleeveR,i.glove,i.sock,i.shoe,i.dirt||0,i.sweat??.3,t.own?1:0,0,t.row||0,i.seed,i.gear,i.mask,t.helmet===!1?0:1,t.slot||0,i.locs,i.locLen,i.hair,i.beard,e[0],e[1],e[2],i.sockD||0,i.tattoo||0,i.sleeveTone||0,0,0]}var Se=window.M3D=window.M3D||{},bi=54.864,_n=24.384,Ye=null,qn=null,En=null,$d=null,an=null,Fa=null,re=null,Br=null,Pe=null,oc=null,lc=!1,Ms=null,Kd=!1,yt={lvl:1,scale:1,acc:0,n:0,hold:0,floor:0};try{let i=localStorage.getItem("gridiron_3dq");i!=null&&i!==""&&(yt.lvl=Tt(+i||0,0,2))}catch{}var L={},k={mode:"",who:"",yaw:0,pitch:0,ly:0,lp:0,fade:0,eye:[0,1.7,0],roll:0,sh:0,hit:0,lb:0,pos:new U},Xn=i=>document.getElementById(i),ic=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0};var Hs="?v="+(window.M3V_||"1");Se.on=!0;Se.lvl=()=>yt.lvl;Se.quality=i=>{yt.lvl=i,yt.scale=1,yt.floor=0,oc=null,L.sz=""};Se.progress=0;Se.assets=(async()=>{let i=d=>fetch(d+Hs).then(p=>{if(!p.ok)throw Error(d);return p.json()}),t=d=>fetch(d+Hs).then(p=>{if(!p.ok)throw Error(d);return p.arrayBuffer()}),e=new Mr,n={},s=0,r=["skin","skin_n","hand","hand_n","cloth_n","helm_n","weave_n","pebble_n","turf","turf_n"],o=r.length+6,l=d=>(Se.progress=++s/o,d),[c,u,h,f]=await Promise.all([i("r/body.json").then(l),t("r/body.bin").then(l),i("r/move.json").then(l),t("r/move.bin").then(l),e.loadAsync("r/hair.webp"+Hs).then(d=>{n.hair=d,d.premultiplyAlpha=!1,d.colorSpace=oi,l()}),e.loadAsync("r/crowd.webp"+Hs).then(d=>{n.crowd=d,d.premultiplyAlpha=!1,d.colorSpace=oi,l()}),...r.map(d=>e.loadAsync("r/"+d+".jpg"+Hs).then(p=>{p.wrapS=p.wrapT=qi,n[d]=l(p)}))]);return yd(c,u),gd(c,h,f),Cd(),Ms={H:c,B:u,tx:n},!0})();Se.assets.catch(i=>{console.error(i)});function T_(){qn=document.createElement("canvas"),qn.id="m3d",En=document.createElement("canvas"),En.id="m3h",Xn("cv").after(qn),qn.after(En),$d=En.getContext("2d"),Ye=new Vl({canvas:qn,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1}),Ye.setPixelRatio(1),Ye.outputColorSpace=Ps,Ye.toneMapping=ai,Ye.shadowMap.enabled=!0,Ye.shadowMap.type=Ds,Ye.info.autoReset=!1,Ye.autoClear=!1,qn.addEventListener("webglcontextlost",e=>{e.preventDefault(),L.lost=1,setTimeout(()=>{L.lost&&(lc=!0,Se.fail&&Se.fail("The phone ran out of graphics memory. Close other apps and reopen the game."))},9e3)}),qn.addEventListener("webglcontextrestored",()=>{L.lost=0,oc=null,L.sz=""}),re=new Cn(56,2,.06,700),Br=new jl;let t=Ye.capabilities.getMaxAnisotropy();for(let e in Ms.tx)Ms.tx[e].anisotropy=/turf/.test(e)?t:/skin|cloth/.test(e)?Math.min(8,t):4;$_(),Kd=!0}var on=i=>{let t=new Ht(i);return .3*t.r+.59*t.g+.11*t.b};function Gd(i,t){let e=ic(i.abbr+i.name),n=i.c1,s=on(i.c2)>.97?"#e9e7e2":i.c2,r="#e4e2dd",o=on(n)<.02,l=(e>>>5)%3===0&&on(s)>.12,c=l?s:n,u=l?n:on(s)>.03?s:"#9aa0a8",h=t?n:r,f=t?on(n)<.35?r:s:n,d=t?on(f)>.5?on(s)<.6?s:"#17181b":r:Math.abs(on(s)-on(n))>.12?s:"#8a8d92",p=t?Math.abs(on(s)-on(n))>.08?s:r:n,g=t?(e>>>8)%2&&on(s)>.25?s:r:(e>>>9)%2&&on(s)>.2?s:n,_=t&&(e>>>3)%2?n:r;return{cols:[h,p,f,d,g,c,_,(e>>>4)%2?"#0b0b0c":n],mask:u}}var Qd=[.92,.62,.3,.1,0],jd=["QB","RB","WR1","WR2","WR3","TE"];function Vd(i,t,e,n,s){let r=Qh({name:t.name||i,num:t.num||0,pos:Kh[i]||"LB",ht:t.name?phys(t,t.pos).ht:0,tone:t.skin!=null?1-(Qd[t.skin]??.2):void 0}),o=Sd({...r.shape,locS:1-r.locLen});return o.sk=bd(o.w),Pe.shape(s,o.w,s<jd.length&&!t.bench?["hero","l0","l1","l2"]:["l0","l1","l2"]),r.sleeveTone=r.seed<.6?0:1,{shape:o,o:jh(r,{team:e,row:n,slot:s})}}function A_(i,t){return new Promise(e=>{let n=new Image;n.onload=()=>{let s=document.createElement("canvas");s.width=256,s.height=128;let r=s.getContext("2d");r.drawImage(n,0,0);let o=r.getImageData(0,0,256,128).data,l=new Float32Array(256*128*4),c=[.075,.1,.045];for(let h=0;h<128;h++)for(let f=0;f<256;f++){let d=(h*256+f)*4,p=((127-h)*256+f)*4;for(let g=0;g<3;g++){let _=Math.pow(o[d+g]/255,2)*8;h>=62?_=Ct(_,c[g]*(t.night?.35:1),hn(62,68,h)):h>54&&(_*=.75),l[p+g]=_}l[p+3]=1}let u=new ei(l,256,128,cn,Ke);u.mapping=Fs,u.minFilter=u.magFilter=gn,u.wrapS=qi,u.needsUpdate=!0,e(u)},n.onerror=()=>e(null),n.src="r/env_"+i+".png"+Hs})}function La(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}var hi='"Saira Condensed","Arial Narrow",sans-serif';function E_(i){let t=La(2048,910,(n,s,r)=>{let o=s/120,l=i.c1,c=i.c2;n.clearRect(0,0,s,r);let u=(p,g)=>{n.save(),n.fillStyle=l,n.fillRect(p,0,10*o,r),n.translate(p+5*o,r/2),n.rotate(g),n.textAlign="center",n.textBaseline="middle";let _=String(i.name).toUpperCase();n.font="900 150px "+hi;let m=n.measureText(_).width;n.scale(Math.min(2.1,r*.8/m),1);let x=on(l)>.35?"#141414":"#e9e7e1";n.lineJoin="round",n.lineWidth=14,n.strokeStyle=Math.abs(on(c)-on(l))>.1?c:"#111",n.strokeText(_,0,8),n.fillStyle=x,n.fillText(_,0,8),n.restore()};u(0,-Gt/2),u(110*o,Gt/2),n.save(),n.translate(s/2,r/2);let h=8.2*o;n.beginPath(),n.arc(0,0,h,0,7),n.fillStyle=l,n.fill(),n.lineWidth=.55*o,n.strokeStyle=on(c)>.5?c:"#e9e7e1",n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font="italic 900 "+9*o+"px "+hi;let f=String(i.abbr),d=n.measureText(f).width;n.scale(Math.min(1.5,12.4*o/d),1),n.lineWidth=.8*o,n.lineJoin="round",n.strokeStyle=on(l)<.4?c:"#111",n.strokeText(f,0,.6*o),n.fillStyle=on(l)>.35?"#141414":"#efede8",n.fillText(f,0,.6*o),n.restore()}),e=new ni(t);return e.colorSpace=pn,e.anisotropy=16,e}function tp(){let i=L.bdC.getContext("2d"),t=1024,e=400,n=G.userHome?G.userT:G.oppT,s=G.userHome?G.oppT:G.userT,r=G.userHome?G.su:G.so,o=G.userHome?G.so:G.su,l=i.createLinearGradient(0,0,t,e);l.addColorStop(0,"#0a0d14"),l.addColorStop(1,"#151b28"),i.fillStyle=l,i.fillRect(0,0,t,e),i.textBaseline="middle";let c=(u,h,f,d)=>{i.fillStyle=u.c1,i.fillRect(f,0,320,e),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(f,e-90,320,90),i.textAlign="center",i.fillStyle="#fff",i.font="900 190px "+hi,i.fillText(h,f+160,e*.44),i.font="800 64px "+hi,i.fillText(u.abbr,f+160,e-42)};c(s,o,0),c(n,r,t-320),i.textAlign="center",i.fillStyle="#ffd75a",i.font="800 128px "+hi,i.fillText(Xn("cc")?Xn("cc").textContent:"",t/2,e*.36),i.fillStyle="#fff",i.font="700 60px "+hi,i.fillText(Xn("qq")?Xn("qq").textContent:"",t/2,e*.62),i.font="700 44px "+hi,i.fillStyle="#c9d2e4",i.fillText((Xn("dd")?Xn("dd").textContent:"").split("\xB7")[0],t/2,e*.82),L.bdT.needsUpdate=!0}async function R_(){oc=G;let i=L.tk=(L.tk||0)+1,t=an,e=G.userHome?G.userT:G.oppT,n=G.userHome?G.oppT:G.userT,s=ic((e.name||"")+(n.name||"")+(G.label||"")+(G.m?JSON.stringify([G.m.h,G.m.a]):""))%12,r=L.Dn=Se.tod||(s<6?"day":s<9?"gold":s<11?"night":"rain"),o=L.D=Id[r];an=new rs,an.fog=new Qr(new Ht(o.fog),o.fd),an.background=new Ht(o.fog),Fa=new rs;let l=r==="gold"?-2.15:r==="day"?-2.25:-2,c=(o.az/360-.5)*2*Gt,u=l-c,h=(r==="day"?23:r==="gold"?21:o.el)*Gt/180,f=new U(Math.cos(l)*Math.cos(h),Math.sin(h),Math.sin(l)*Math.cos(h));L.sd=f,Zi.sun.value.set(f.x,f.y,f.z,o.stand);let d=new Mr().load("r/sky_"+r+".jpg"+Hs);d.colorSpace=pn,d.wrapS=qi;let p=new Pn({side:vn,depthWrite:!1,fog:!1,uniforms:{t:{value:d},uR:{value:u},uK:{value:o.night?.3:r==="gold"?1.15:1.3},uG:{value:new Ht(o.fog)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform sampler2D t;uniform float uR,uK;uniform vec3 uG;void main(){vec3 n=normalize(d);float a=atan(n.z,n.x)-uR;vec2 u=vec2(a/6.28318+.5,clamp(n.y,0.,1.));u.y=asin(u.y)/1.5708;vec4 c=textureGrad(t,vec2(u.x,max(u.y,.004)),vec2(.0004,0.),vec2(0.,.0012));vec3 k=c.rgb*uK;k=k/(1.06-min(k,vec3(.94)))*.62;k=mix(k,mix(vec3(.60,.70,.80),vec3(.16,.33,.62),pow(clamp(n.y*1.25,0.,1.),.6)),.82);k=mix(uG,k,smoothstep(-.02,.05,n.y));gl_FragColor=vec4(k,1.);}"}),g=new ie(new vr(560,48,24),p);g.position.set(bi,-4,_n),g.renderOrder=-10,an.add(g),L.dome=g;let _=L.sun=new Ls(o.col,o.sun);_.castShadow=!0;let m=yt.lvl>1?2048:yt.lvl?1536:1024;_.shadow.mapSize.set(m,m);let x=_.shadow.camera;L.shR=yt.lvl>1?17:15,x.left=x.bottom=-L.shR,x.right=x.top=L.shR,x.near=5,x.far=95,_.shadow.bias=-4e-4,_.shadow.normalBias=.022,_.shadow.radius=r==="rain"?5:1.6,an.add(_,_.target);let y=L.vsun=new Ls(o.col,o.sun);if(Fa.add(y,y.target),o.night)for(let[ht,q,ut]of[[-.6,.75,1.1],[.7,.7,.9],[-.8,-.5,.7]]){let dt=new Ls(15331327,ut);dt.position.set(bi+ht*60,46,_n+q*60),dt.target.position.set(bi,0,_n),an.add(dt,dt.target)}A_(r,o).then(ht=>{if(i!==L.tk||!ht)return;let q=new Rr(Ye),ut=q.fromEquirectangular(ht).texture;for(let dt of[an,Fa])dt.environment=ut,dt.environmentIntensity=o.env*(o.night?.9:1),dt.environmentRotation.set(0,-u,0);ht.dispose(),q.dispose()});let b=Ms.tx,M=Si.fu;M.tTurf.value=b.turf,M.tTurfN.value=b.turf_n,M.uPaint.value=E_(e),M.uC1.value.set(e.c1),M.uC2.value.set(e.c2),M.uC4.value.set(n.c1),M.uWet.value=o.wet,M.uCD.value=o.night?.5:1,L.wc=La(240,107,(ht,q,ut)=>{ht.fillStyle="#000",ht.fillRect(0,0,q,ut)}),M.uWear.value=L.wt=new ni(L.wc),Pe=new $l(an,Ms.H,Ms.B,b,ht=>ht==="hero"?6:30),M.tDig.value=Pe.U.tDig.value;let w=Gd(e,!0),S=Gd(n,!1);Pe.setTeam(0,w.cols),Pe.setTeam(1,S.cols),Pe.setTeam(2,["#ffffff","#101010","#101010","#ffffff","#0b0b0c","#0c0c0d","#0b0b0c","#0b0b0c"]),Pe.logo(0,e.abbr.slice(0,e.abbr.length>3?1:3)),Pe.logo(1,n.abbr.slice(0,3)),L.kits=[w,S],Pe.team[7].set(w.cols[7]);let v=new ie(new si(136,80),Dd());v.rotation.x=-Gt/2,v.position.set(bi,0,_n),v.receiveShadow=!0,an.add(v);let T=yt.lvl>1?26e3:yt.lvl?13e3:0;L.gr=null,T&&(M.uR.value=yt.lvl>1?6.5:5,L.gr=Nd(T),an.add(L.gr)),L.bdC=La(1024,400,()=>{}),L.bdT=new ni(L.bdC);let I=La(2048,64,(ht,q,ut)=>{let dt=[e.city+" "+e.name,"DEFENSE","MAKE SOME NOISE",e.abbr+" FOOTBALL"];for(let Q=0;Q<4;Q++)ht.fillStyle=Q%2?"#0d1017":e.c1,ht.fillRect(Q*512,0,512,64),ht.fillStyle="#fff",ht.font="800 46px "+hi,ht.textAlign="center",ht.textBaseline="middle",ht.fillText(dt[Q].toUpperCase(),Q*512+256,35,480)}),R=new ni(I);R.wrapS=qi,R.anisotropy=8,L.bdT.colorSpace=pn,tp(),Fd(an,e,o,{crowd:b.crowd,board:L.bdT,ribbon:R},yt.lvl),L.act={};let D=0,O=[...OFFK,...DEFK];Ir(5);let F=6;for(let ht of O){let q=OFFK.includes(ht),ut=q?G.userT:G.oppT,dt=q===!!G.userHome,Q=Object.assign({pos:ht},ut.roster[ht]);fi=jd.indexOf(ht),mn=Vd(ht,Q,dt?0:1,D,fi>=0?fi:F++),a=L.act[ht]=new Ur(ht,D++,jt(),mn.shape),a.team=dt?0:1,a.o=mn.o,Pe.setAct(a.row,a.o),Pe.name(a.row,lastNameOf(Q.name)),a.vis=!1}L.bench=[];let V=yt.lvl>1?17:yt.lvl?11:6,Z=["WR1","LB1","LT","CB1","DT1","TE","S1","RB"],j=Z.map((ht,q)=>Vd(ht,{name:"bench "+ht+e.name,num:q+1,bench:1},0,0,22+q));for(let ht of[0,1])for(let q=0;q<V;q++){let ut=Math.floor(jt()*8),dt=Z[ut],Q=new Ur(dt,D++,jt(),j[ut].shape),at=ic(ht+"b"+q+e.name);Q.team=ht,Q.o=jh(Qh({name:"x"+at,num:at%98+1,pos:Kh[dt]}),{team:ht,row:Q.row,slot:22+ut}),Q.o[20]=0,Pe.setAct(Q.row,Q.o),Pe.name(Q.row,"");let Nt=(37+jt()*46)*de,fe=ht?(53.333+2.7+jt()*1.7)*de:(-2.7-jt()*1.7)*de;Q.bx=Nt,Q.bz=fe,Q.by=(ht?Gt:0)+(jt()-.5)*1.1,Q.reset(Nt,fe,Q.by),L.bench.push(Q)}L.refs=[],yt.lvl&&[["ref",-13,9],["ump",13.5,-3.5],["line",0,-25.6],["side",19,25.8],["back",26,3]].forEach(([ht,q,ut],dt)=>{let Q=new Ur("LB1",D++,jt());Q.team=2,Q.o=[2,0,Qd[(ic(ht+e.name)>>>3)%5],.5,0,0,0,0,0,1,0,.2,0,0,Q.row,jt()],Pe.setAct(Q.row,Q.o),Pe.name(Q.row,""),Q.dx=q,Q.dz=ut,Q.rx=null,L.refs.push(Q)});let X=[],it=[];for(let ht of[0,1])for(let q=0;q<(yt.lvl?15:7);q++){let ut=(30+jt()*60)*de,dt=ht?(53.333+4.9+jt()*2.2)*de:(-4.9-jt()*2.2)*de;X.push(ut,0,dt,Math.floor(jt()*8)),it.push(ht?4:jt()<.75?1:2,jt(),1,0)}for(let ht=0;ht<18;ht++){let q=ht%2;X.push((q?123.5+jt()*3:-3.5-jt()*3)*de,0,(8+jt()*37)*de,Math.floor(jt()*8)),it.push(2,jt()*.5,1,0)}let J=new ri;J.setAttribute("position",new Qt([-.6125,0,0,.6125,0,0,.6125,2.45,0,-.6125,2.45,0],3)),J.setAttribute("uv",new Qt([0,0,1,0,1,1,0,1],2)),J.setAttribute("normal",new Qt([0,0,1,0,0,1,0,0,1,0,0,1],3)),J.setIndex([0,1,2,0,2,3]),J.setAttribute("ip",new Tn(new Float32Array(X),4)),J.setAttribute("ic",new Tn(new Float32Array(it),4)),J.instanceCount=X.length/4;let rt=new ie(J,Yh(b.crowd,!0));rt.frustumCulled=!1,an.add(rt);let St=new Ii({transparent:!0,depthWrite:!1,toneMapped:!1,map:new ni(La(64,64,ht=>{let q=ht.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,"rgba(0,0,0,.62)"),q.addColorStop(.5,"rgba(0,0,0,.26)"),q.addColorStop(1,"rgba(0,0,0,0)"),ht.fillStyle=q,ht.fillRect(0,0,64,64)}))}),Pt=new si(1,1);Pt.rotateX(-Gt/2),L.blob=new ls(Pt,St,160),L.blob.frustumCulled=!1,L.blob.renderOrder=2,an.add(L.blob),C_(),P_(),I_(),D_(),k.mode="",L.play=null,t&&setTimeout(()=>t.traverse(ht=>{ht.geometry&&ht.geometry.dispose();let q=ht.material;q&&q.dispose&&(q.map&&q.map.isCanvasTexture&&q.map.dispose(),q.dispose())}),50)}function C_(){let t=[];for(let h=0;h<=26;h++){let f=-1+2*h/26;t.push(new Rt(Math.max(1e-4,.0855*Math.pow(1-Math.pow(Math.abs(f),2),.78)),f*.141))}let s=new oa(t,30),r=L.ballM=new xn({color:7024406,roughness:.52});r.onBeforeCompile=h=>{h.uniforms.tP={value:Ms.tx.pebble_n},h.vertexShader=`varying vec2 vB;varying vec3 vL;
`+h.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vB=uv;vL=position;`),h.fragmentShader=`varying vec2 vB;varying vec3 vL;uniform sampler2D tP;
`+h.fragmentShader.replace("#include <map_fragment>","vec4 pb=texture2D(tP,vB*vec2(9.,5.)); diffuseColor.rgb*=.62+.5*pb.b; float seam=min(abs(fract(vB.x*4.+.5)-.5)*.13,1.); diffuseColor.rgb*=mix(.35,1.,smoothstep(.001,.005,seam)); float st=smoothstep(.0,.002,abs(abs(vL.y)-.094)-.0085); float half_=step(.5,fract(vB.x+.125+.5)); diffuseColor.rgb=mix(vec3(.72),diffuseColor.rgb,mix(st,1.,half_));").replace("#include <normal_fragment_maps>","{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vB*vec2(9.,5.)),s1=dFdy(vB*vec2(9.,5.));vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 T_=a*s0.x+b*s1.x,B_=a*s0.y+b*s1.y;float d=max(dot(T_,T_),dot(B_,B_));vec2 n2=pb.rg*2.-1.;if(d>1e-18)normal=normalize((T_*n2.x+B_*n2.y)*inversesqrt(d)*.8+normal);}")};let o=L.ball=new jn,l=new ie(s,r);l.castShadow=l.receiveShadow=!0,o.add(l);let c=new xn({color:15131612,roughness:.75}),u=new ie(new yi(.006,.108,.005),c);u.position.z=.0855+5e-4,o.add(u);for(let h=0;h<8;h++){let f=new ie(new pr(.0026,.026,3,6),c);f.rotation.z=Gt/2;let d=-.046+h*.0132;f.position.set(0,d,.0855*Math.pow(1-(d/.141)**2,.78)+.0022),f.castShadow=!0,o.add(f)}an.add(o),L.bp=[bi,.1,_n],L.bq=[0,0,0,1]}function P_(){let i=L.hel=new jn,t=L.kits[G.userHome?0:1],e=(c,u,h,f=48)=>{let d=new xr(c.map(g=>new U(...g))),p=new ie(new ca(d,f,u,18,!1),h);return i.add(p),p},n=new ha({color:new Ht(t.mask).multiplyScalar(.34),roughness:.38,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.95}),s=new xn({color:12171185,roughness:.88}),r=new xn({color:723724,roughness:.95,envMapIntensity:.3}),o=(c,u,h,f,d,p=9)=>{let g=[];for(let _=0;_<p;_++){let m=Ct(-d,d,_/(p-1));g.push([Math.sin(m)*h,c+u*(1-Math.cos(m)),f-Math.cos(m)*h*.86])}return g};e(o(.052,-.036,.165,.012,1.45),.005,n),e(o(-.07,.03,.165,.012,1.45),.006,n),e([[0,.052,-.13],[0,.068,-.128],[0,.095,-.112]],.0042,n,12);for(let c of[-1,1])e([[c*.15,.046,-.05],[c*.156,0,-.048],[c*.15,-.066,-.05]],.0062,n,20);e(o(.0705,-.02,.15,.01,1.5),.007,s);let l=new ie(new vr(.16,40,16,0,2*Gt,0,1.04),r);l.material.side=nn,l.scale.set(1,1,1),l.position.set(0,-.006,.012),i.add(l);for(let c of[-1,1]){let u=new ie(new pr(.024,.05,6,14),s);u.position.set(c*.15,-.08,.004),u.rotation.set(.25,0,c*.25),i.add(u)}Fa.add(i),i.matrixAutoUpdate=!1}function I_(){let t=new ri,e=new la(.012,0);t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal);let n=new ls(e,new xn({roughness:1}),420);n.frustumCulled=!1,n.castShadow=!1,an.add(n),L.pt={m:n,L:[],i:0,N:420};let s=new xe().makeScale(0,0,0);for(let r=0;r<420;r++)n.setMatrixAt(r,s),n.setColorAt(r,new Ht(3096342))}var L_=["#24330f","#31431a","#1d2a0d","#3a2c18","#2b2011"].map(i=>new Ht(i));function Hd(i,t,e,n=[0,0],s=1){let r=L.pt;if(r){for(let o=0;o<e;o++){let l=r.i=(r.i+1)%r.N,c=Math.random()*2*Gt,u=Math.random()*1.5*s;r.L[l]={p:[i+Math.cos(c)*.08,.02,t+Math.sin(c)*.08],v:[Math.cos(c)*u+n[0]*.25,1.1+Math.random()*2.1*s,Math.sin(c)*u+n[1]*.25],r:Math.random()*6,s:.45+Math.random()*1.35,t:0},r.m.setColorAt(l,L_[Math.random()*5|0])}r.m.instanceColor.needsUpdate=!0}}function Wd(i,t,e,n){let s=L.wc.getContext("2d"),r=i/de*2,o=t/de*2,l=s.createRadialGradient(r,o,0,r,o,e*2);l.addColorStop(0,`rgba(255,0,0,${n})`),l.addColorStop(1,"rgba(255,0,0,0)"),s.globalCompositeOperation="lighter",s.fillStyle=l,s.fillRect(r-e*2,o-e*2,e*4,e*4),L.wd=1}function D_(){if(L.rn=null,!L.D.wet)return;let i=3200,t=new ri;t.setAttribute("position",new Qt([-.0016,0,0,.0016,0,0,0,.42,0],3)),t.setIndex([0,1,2]);let e=new Float32Array(i*3);for(let s=0;s<i*3;s++)e[s]=Math.random();t.setAttribute("o",new Tn(e,3)),t.instanceCount=i;let n=new Pn({transparent:!0,depthWrite:!1,side:nn,uniforms:Si.fu,vertexShader:"attribute vec3 o;uniform float uT;uniform vec3 uCam;varying float a;void main(){vec3 S=vec3(22.,12.,22.);vec3 c=uCam;vec3 b=vec3(o.x,o.y-uT*(.78+o.z*.3),o.z);vec3 w=c+(fract(b-c/S)-.5)*S;vec3 r=normalize(cross(vec3(.08,1.,.03),w-c));vec3 p=w+r*position.x*(1.+length(w-c)*.28)+vec3(.08,1.,.03)*position.y;a=smoothstep(11.,3.,length(w-c))*.30;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(vec3(.62,.66,.70),a);}"});L.rn=new ie(t,n),L.rn.frustumCulled=!1,an.add(L.rn)}function N_(){let i=qn.parentElement,t=i.clientWidth,e=i.clientHeight;if(!t||!e)return!1;let n=Math.min(devicePixelRatio||1,yt.lvl>1?2.2:yt.lvl?1.75:1.3)*yt.scale,s=t+"x"+e+"x"+n.toFixed(3)+yt.lvl;if(s!==L.sz){L.sz=s,L.w=t,L.h=e,L.hd=Math.min(devicePixelRatio||1,2);{let l=getComputedStyle(document.documentElement);L.il=parseFloat(l.getPropertyValue("--sl"))||0,L.ir=parseFloat(l.getPropertyValue("--sr"))||0}En.width=t*L.hd,En.height=e*L.hd;let r=Math.round(t*n),o=Math.round(e*n);Ye.setSize(r,o,!1),re.aspect=t/e,Br.size(r,o,yt.lvl?4:2)}return!0}function U_(i){if(Se.noAdapt)return;if(yt.slow=i>.07?(yt.slow||0)+1:Math.max(0,(yt.slow||0)-.5),yt.slow>=8){yt.slow=0,yt.acc=yt.n=0,yt.up=1,yt.scale>.56?(yt.scale=Math.max(.5,yt.scale*.7),yt.floor=yt.scale):yt.lvl>0&&(yt.lvl--,yt.scale=yt.floor=.6,L.sz="",L.gr&&(L.gr.geometry.instanceCount=yt.lvl?Math.min(L.gr.geometry.instanceCount,9e3):0));return}if(yt.acc+=i,++yt.n<45)return;let t=yt.acc/yt.n;if(yt.acc=yt.n=0,!(yt.hold-- >0))if(yt.cap&&t<.026&&(yt.cap=0),t>(yt.cap?.0385:.0205)){if(!yt.cap&&Math.abs(t-.0333)<.0018){if((yt.same=(yt.same||0)+1)>3){yt.cap=1,yt.same=0,yt.scale=.9,yt.floor=0,yt.hold=2;return}}else yt.same=0;yt.scale>.56?(yt.scale=Math.max(.55,yt.scale-.1),yt.hold=1):L.gr&&L.gr.geometry.instanceCount>5e3&&(L.gr.geometry.instanceCount=L.gr.geometry.instanceCount*.6|0,yt.hold=1),yt.floor=yt.scale}else t<.0172&&yt.scale<1&&yt.scale<=yt.floor+.11&&!yt.up&&(yt.scale=Math.min(1,yt.scale+.05),yt.hold=6,yt.scale>yt.floor+.1&&(yt.up=1))}Se.wants=()=>!!(!lc&&Ms&&G&&!G.demo);var qd=0;Se.render=function(i){if(!Se.wants())return qn&&qn.style.display!=="none"&&(qn.style.display=En.style.display="none",document.body.classList.remove("m3live"),tc()),!1;try{if(Kd||T_(),L.lost||!N_())return!0;oc!==G&&R_(),qn.style.display!=="block"&&(qn.style.display=En.style.display="block"),document.body.classList.add("m3live");let t=performance.now();return U_(Math.min(.2,(t-qd)/1e3)),qd=t,ip(i),L.err=0,!0}catch(t){return console.error(t),(L.err=(L.err||0)+1)>20&&(lc=!0,Se.fail&&Se.fail("The 3D view hit a problem on this device.")),!0}};Se.audioOff=tc;Se.look=(i,t)=>{i!=null?k.lbId=i:t===k.lbId&&(k.lbId=null)};var Bn=i=>i.x*de,On=i=>i.y*de,Da=i=>Gt/2-i,Na=(i,t,e)=>Da(Math.atan2(e-i.y,t-i.x)),Or=(i,t,e,n)=>Dt(i.b.P[K.ix.chest],Xt(i.b.W[K.ix.chest],[t*i.b.size,e*i.b.size,n*i.b.size])),Xd=["LT","LG","RG","RT"];function F_(i,t,e){let n=G.phase,s=G.qb,r=G.carrier,o=i.side==="O",l=n==="pre"||n==="set",c=o?Gt/2:-Gt/2,u=i===r&&(n==="run"||n==="tackle"||n==="dead"),h={x:Bn(i),z:On(i),yaw:c,rags:L.rags,base:"idle",grip:{}};t.off=t.off||[0,0];let f=Math.exp(-6*e);t.off[0]*=f,t.off[1]*=f,h.x+=t.off[0],h.z+=t.off[1];let d=t.sp,p=d>.6?Math.atan2(t.vx,t.vz):t.yaw;if(l){h.yaw=c,h.noLean=1;let m=i.role;return o?Xd.includes(m)?h.stance=G.play&&G.play.kind==="run"?Ji.ol3:Ji.ol2:m==="C"?h.stance=Ji.c:m==="TE"?h.stance=Ji.te:m==="RB"?h.stance=Ji.rb:m[0]==="W"?h.stance=Ji.wr:(h.base="ready",h.idleSp=.7,h.hands=nc(t,"gun"),h.grip={L:[.35,.2,.03],R:[.35,.2,.03]},h.low=-.1):m[0]==="D"?h.stance=Ji.dl3:m[0]==="L"?(h.base="ready",h.head=ys(s)):m[0]==="C"?(h.stance=Ji.db,h.head=ys(s)):(h.base="ready",h.low=-.05,h.head=ys(s)),h}if(!!t.rag)return h;let _=i.eng;if(_&&_.o&&_.d&&n!=="dead"&&n!=="wait"){let m=o?_.d:_.o,x=L.act[m.role],y=Ot([Bn(m)-h.x,0,On(m)-h.z]),b=_.dbl===i;h.yaw=Math.atan2(y[0],y[2]),h.yk=11;let M=.155;h.x-=y[0]*M,h.z-=y[2]*M;let w=t.t*(1+t.seed*.3),S=Math.sin(w*3.1+t.seed*9)*.5+Math.sin(w*5.3+t.seed*4)*.3;if(h.x+=y[0]*S*.035,h.z+=y[2]*S*.035,h.base="ready",h.set=o&&_.pass?.65:.15,h.low=o?.1+.03*S:.13-.03*S,h.pitch=(o?_.pass?.06:.28:.24)+S*.05,h.noLean=1,h.marchSp=_.pass?1.15+.3*t.seed:1.7,x&&!x.rag){let v=(T,I)=>{let R=B_(w,T+t.seed*7),D=Math.max(0,Math.sin(w*2.3+t.seed*20+T*2.1)-.86)*7;return{p:Or(x,(T?-1:1)*(o?.135:.155)*1,(o?-.06:.03)+R*.05+D*.12,.205+D*.1),w:.97,k:20,f:26,q:t.b.handQ(T?"L":"R",Ot(Dt([0,.85,0],Lt(y,.5))),y)}};h.hands={R:v(0),L:v(1)},h.grip={L:[.45,.4],R:[.45,.4]},h.head=Dt(x.b.P[K.ix.head],[0,.02,0]),h.headW=.6}return h}if(i===s&&s.hasBall&&n==="live"){let m=G.play&&G.play.kind==="run";h.base="ready",h.low=-.09,h.idleSp=1.5;let x=G.aim&&G.aimP||G.chg&&G.chg.r,y=0;return G.aim&&G.aimP?y=Math.atan2(G.aimP.y-s.y,G.aimP.x-s.x):G.chg?y=Math.atan2(G.chg.r.y-s.y,G.chg.r.x-s.x):y=(k.who==="QB"?k.ly:0)*.5,h.yaw=Da(Tt(y,-1.5,1.5)),h.yk=7,h.noLean=d<1.5,m?(h.yaw=Da(.5),h.hands=nc(t,"give"),h.grip={L:.5,R:.5},h):(G.t<.26?(h.hands=nc(t,"gun"),h.grip={L:[.3,.2],R:[.3,.2]}):x?((!t.act||t.act.name!=="throw")&&t.play("throw",{from:36,in:16,hold:1}),t.act.stop=t.act.f>=43,t.act.sp=1.5,h.yaw+=0,h.grip={R:[.55,.5,.08]}):(t.act&&t.act.name==="throw"&&(t.act.rel=1),h.hands=nc(t,"hold"),h.grip={L:[.42,.35,.05],R:[.52,.45,.07]}),h.head=[h.x+Math.cos(k.who==="QB"?k.yaw:0)*20,1.6,h.z+Math.sin(k.who==="QB"?k.yaw:0)*20],h)}if(i===s&&n==="air"){let m=G.ball;return(!t.thr||t.thr!==m)&&(t.thr=m,(!t.act||t.act.name!=="throw")&&t.play("throw",{from:44,in:40}),t.act.stop=!1,t.act.hold=0,t.act.sp=1.55,t.act.out=5,t.act.rel=0,t.act.f=Math.max(t.act.f,45)),h.base="ready",h.low=-.08,h.yaw=Da(Math.atan2(m.y1-m.y0,m.x1-m.x0)),h.noLean=1,h.grip={R:t.act&&t.act.f<64?[.55,.5,.08]:[.12,.1,.1]},h.head=L.bp,h}if(d>.7?h.yaw=p:h.yaw=t.yaw,u&&n!=="dead")return Yd(i,t,h,e),h;if(n==="live"){if(o)Xd.includes(i.role)||i.role==="C"?(h.yaw=G.play.kind==="pass"?Gt/2:d>1?p:Gt/2,h.base="ready",h.set=G.play.kind==="pass"?.8:0,h.noLean=1):i.role==="RB"&&G.play.kind==="run"?(h.hands=O_(t),h.grip={L:[.2,.1],R:[.2,.1]}):i.wps&&d<.8&&G.t>.6?(h.yaw=Na(i,s.x,s.y),h.head=ys(s),h.base="ready",h.low=-.06):i.wps&&G.t>1.1&&i.open&&(h.head=ys(s));else{let m=Da(Math.atan2(s.y-i.y,s.x-i.x));h.head=ys(s),!i.rush&&d<6&&(h.yaw=Math.abs(un(m,p))>2?Ct(m,m,1):m+Tt(un(m,p),-.9,.9)*Tt(d/5,0,1)),i.rush&&(h.yaw=d>1?p:m,h.pitch=.16,Math.hypot(i.x-s.x,i.y-s.y)<2.4&&(h.hands=ec(t,L.act.QB,.9))),h.base="ready"}return h}if(n==="air"){let m=G.ball,x=ballCT(m)-m.t,y=Math.hypot(i.x-m.x1,i.y-m.y1);if(i===m.rec||!o&&!i.rush&&y<2.4){if(h.head=L.bp,h.headW=.85,x<.5){let b=hn(.5,.16,x),M=L.bp,w=Ot(It(M,Dt([h.x,0,h.z],[0,1.4,0]))),S=M[1]>1.25,v=Ot(He([0,1,0],w)),T=(I,R)=>({p:Ce(Ce(M,v,I*.085),w,-.05),w:b,k:22,f:40,q:t.b.handQ(R,Ot(Dt(S?[0,1,0]:[0,-1,0],Lt(w,.35))),Lt(w,1))});(i===m.rec||x<.3)&&(h.hands={L:T(1,"L"),R:T(-1,"R")}),h.grip={L:[.18,.1,.1],R:[.18,.1,.1]},i!==m.rec&&h.hands&&delete h.hands.L}}else o||(h.head=L.bp);return h}if(n==="run"||n==="tackle"){if(r&&r!==i){h.head=ys(r);let m=L.act[r.role],x=Math.hypot(i.x-r.x,i.y-r.y);if(o)x<9&&d<1.2&&(h.yaw=Na(i,r.x,r.y));else if(h.base="ready",d<4&&!i.dive&&(h.yaw=Na(i,r.x,r.y)),i.wind>0)h.low=.13,h.pitch=.34,h.hands=ec(t,m,.75),h.grip={L:[.15,.1,.08],R:[.15,.1,.08]};else if(i.dive>0){let y=Tt((i.lgT||0)/.36,0,1);h.low=(i.low?.42:.2)*hn(0,.6,y),h.pitch=i.low?1:.62,h.hands=ec(t,m,1),h.grip={L:[.1,.1,.1],R:[.1,.1,.1]}}else x<2.6&&d>3&&(h.pitch=.22,h.hands=ec(t,m,hn(2.6,1.2,x)*.8))}return i===s&&o&&r!==i&&G.runT<.5&&(h.hands=null),h}if(h.base="idle",n==="dead"&&r&&i!==r&&(h.head=ys(r)),G.celeb&&(u||o&&r&&Math.hypot(i.x-r.x,i.y-r.y)<11)){let m=G.celeb.t+t.seed*.4;if(h.yaw=u?G.celeb.t>.75?np(i):t.yaw:Na(i,r.x,r.y),m>.7){let x=hn(.7,1.05,m),y=Math.sin(t.t*6+t.seed*8)*.05;h.hands={L:{p:t.local([.3,2.02+y,.12]),w:x},R:{p:t.local([-.3,2.02-y,.12]),w:x}},h.grip={L:[.95,.7],R:[.95,.7]},u&&(h.hands.R=null,h.ballUp=1,h.hands.L={p:t.local([.4,1.62+y,.44]),w:x})}}return u&&!h.hands&&Yd(i,t,h,e),h}var B_=(i,t)=>Math.sin(i*4.1+t*13)*.6+Math.sin(i*7.7+t*5)*.4,ys=i=>{let t=L.act[i.role];return t?Dt(t.b.P[K.ix.head],[0,.05,0]):[Bn(i),1.6,On(i)]};function ec(i,t,e){if(!t)return null;let n=Ot(It(t.b.P[0],i.b.P[0])),s=Ot(He([0,1,0],n)),r=t.b.P[0],o=i.b.P[K.ix.chest][1]>1.1?.22:.02,l=(c,u)=>({p:[r[0]+s[0]*c*.24-n[0]*.02,r[1]+o,r[2]+s[2]*c*.24-n[2]*.02],w:e,k:14,f:20,q:i.b.handQ(u,Ot(Dt(Lt(n,.8),Lt(s,-c*.55))),Ot(Dt(Lt(s,-c),Lt(n,.2))))});return{L:l(1,"L"),R:l(-1,"R")}}var ep={tuckR:[[-.185,-.235,.165],[-.12,.32,.94],[-.9,.3,.1]],tuckL:[[.185,-.235,.165],[.12,.32,.94],[.9,.3,.1]],hold:[[-.075,-.055,.32],[.72,.6,.18],[0,.2,-1]],gun:[[0,-.2,.42],[.9,.2,0],[0,0,-1]],give:[[.16,-.34,.36],[.8,.1,.5],[0,1,0]]};function sc(i,t){let e=ep[t],n=i.b.W[K.ix.chest];return{p:Or(i,...e[0]),ax:Ot(Xt(n,e[1])),lc:Xt(n,e[2])}}function nc(i,t){let e=sc(i,t==="gun"?"gun":t),n=i.b.W[K.ix.chest],s=Xt(n,[0,0,1]),r=Xt(n,[0,1,0]),o=Xt(n,[1,0,0]);return t==="hold"?{R:{p:Dt(e.p,Dt(Lt(e.ax,-.045),Dt(Lt(o,-.085),Lt(r,-.03)))),w:1,k:18,f:40,q:i.b.handQ("R",Ot(Dt(Lt(r,.85),Dt(Lt(s,.35),Lt(o,.25)))),Ot(Dt(Lt(o,.9),Lt(s,.1))))},L:{p:Dt(e.p,Dt(Lt(e.ax,.02),Dt(Lt(o,.095),Lt(r,-.075)))),w:1,k:18,f:40,q:i.b.handQ("L",Ot(Dt(Lt(r,.75),Dt(Lt(s,.5),Lt(o,-.3)))),Ot(Dt(Lt(o,-.85),Lt(r,.25))))}}:t==="give"?{R:{p:Dt(e.p,Lt(o,-.09)),w:1,q:i.b.handQ("R",s,Ot(Dt(o,Lt(r,.4))))},L:{p:Dt(e.p,Dt(Lt(o,.09),Lt(r,-.03))),w:1,q:i.b.handQ("L",s,Ot(Dt(Lt(o,-1),Lt(r,.4))))}}:{R:{p:Dt(e.p,Dt(Lt(o,-.12),Lt(r,-.02))),w:1,q:i.b.handQ("R",Ot(Dt(Lt(s,.7),Lt(r,.6))),Ot(Dt(Lt(o,.8),Lt(s,.35))))},L:{p:Dt(e.p,Dt(Lt(o,.12),Lt(r,-.02))),w:1,q:i.b.handQ("L",Ot(Dt(Lt(s,.7),Lt(r,.6))),Ot(Dt(Lt(o,-.8),Lt(s,.35))))}}}function O_(i){return{R:{p:Or(i,-.1,-.12,.27),w:.9},L:{p:Or(i,.06,-.36,.29),w:.9}}}function Yd(i,t,e,n){let s=t.tuck||(t.tuck="R"),r=sc(t,"tuck"+s),o=t.b.W[K.ix.chest],l=s==="R"?-1:1,c=Xt(o,[0,1,0]),u=Xt(o,[0,0,1]),h=Xt(o,[1,0,0]);e.hands={[s]:{p:Dt(r.p,Dt(Lt(r.ax,.115),Dt(Lt(c,-.035),Lt(h,l*.035)))),w:.97,k:16,f:60,q:t.b.handQ(s,Ot(Dt(Lt(c,.75),Dt(Lt(u,.25),Lt(h,-l*.45)))),Ot(Dt(Lt(u,-.85),Lt(h,-l*.35))))}},e.grip={[s]:[.55,.4,.08]};let f=G.mv,d=f&&G.phase==="run"&&G.runT-f.t0<=MV[f.type]+.25,p=d?Tt((G.runT-f.t0)/MV[f.type],0,1.6):0;if(d&&t.mvd!==f&&(t.mvd=f,f.type==="hurdle"&&t.play("hurdle",{from:7,to:30,sp:1.15/.74*.74,in:22,out:10}),f.type==="spin"&&(t.spin0=t.yaw,t.play(f.dir>0?"spinB":"spinA",{from:6,to:34,sp:1.9,in:18,out:12,mask:null})),Bi("gm_cut",.9),Bi("gm_effort",.45)),d&&f.type==="juke"){let g=f.dir>0?1:-1,_=[Math.cos(0),0];e.leanZ=(p<.42?-.3:.34)*g,e.low=.12*Math.sin(Tt(p,0,1)*Gt)}if(d&&f.type==="stiff"){let g=G.threat&&G.threat.d||G.tokD,_=s==="R"?"L":"R",m=g&&L.act[g.role];m&&Math.hypot(g.x-i.x,g.y-i.y)<2.8?e.hands[_]={p:Dt(m.b.P[K.ix.chest],[0,.12,0]),w:hn(0,.2,p),k:26,f:40,q:null}:e.hands[_]={p:t.local([_==="L"?.42:-.42,1.36,.55]),w:.9},e.grip[_]=[.05,.05,.12]}i.z>0&&d&&f.type==="hurdle"&&(e.air=.001),G.phase==="run"&&(e.head=[e.x+Math.sin(t.yaw)*8,1.35,e.z+Math.cos(t.yaw)*8],e.headW=.7)}function Ia(i,t,e,n){i.off=[0,0];let s=[i.vx,0,i.vz],r=i.startRag(s,e);return L.rags.push(r),r.a=i,i.wasRag=1,r}function z_(i){let t=G.phase;if(L.rags=L.rags.filter(e=>e.a.rag===e),G.tk&&L.tkS!==G.tk&&t==="tackle"){let e=L.tkS=G.tk,n=L.act[e.c.role],s=L.act[e.d.role],r=e.type==="bighit",o=["shoestring","ankle","undercut"].includes(e.type)||e.d.low,l=[e.vx*de*.8,0,e.vy*de*.8],c=Ot([Bn(e.c)-Bn(e.d)||.01,0,On(e.c)-On(e.d)]),u=[s.vx,0,s.vz],h=r?4.2:e.type==="drive"?1.6:2.4;if(!n.rag){let d=o?.42:1.06,p=Ia(n,e.c,(g,_,m)=>{let x=Math.exp(-(((m[1]-d)/.28)**2));return[l[0]*(o?.96:.72)+(c[0]*h+u[0]*.25)*x,(r?.9:.25)*x,l[2]*(o?.96:.72)+(c[2]*h+u[2]*.25)*x]});if(!s.rag){let g=Ia(s,e.d,(m,x,y)=>[u[0]*.7+c[0]*1.6,y[1]>1?-.4:.3,u[2]*.7+c[2]*1.6]),_=o?[Un.knL,Un.knR]:[Un.hiL,Un.hiR];g.grab.push({i:Un.haL,j:_[0],o:p,l:.15,t:.85},{i:Un.haR,j:_[1],o:p,l:.15,t:.85},{i:Un.neck,j:Un.pel,o:p,l:.52,t:.6})}}let f=[Bn(e.c),1.1,On(e.c)];_s(r?"gm_bighit":"gm_tackle",f,r?1.6:1.25),_s("gm_grunt",f,.9,1,.05),k.who===e.c.role&&(Bi(r?"gm_bighit":"gm_tackle",r?.95:.7,.9),Bi("gm_hurt",.55,1,.12),k.hit=r?1:.6),L.gh=0}if(G.result&&G.result.kind==="sack"&&L.skS!==G.result){L.skS=G.result;let e=L.act.QB,n=G.ents.filter(r=>r.side==="D").sort((r,o)=>Math.hypot(r.x-G.qb.x,r.y-G.qb.y)-Math.hypot(o.x-G.qb.x,o.y-G.qb.y))[0],s=L.act[n.role];if(!e.rag){let r=Ot([Bn(G.qb)-Bn(n),0,On(G.qb)-On(n)]),o=Ia(e,G.qb,(c,u,h)=>{let f=Math.exp(-(((h[1]-1.1)/.3)**2));return[r[0]*(1.2+3*f),.2*f,r[2]*(1.2+3*f)]});Ia(s,n,(c,u,h)=>[r[0]*3.2,0,r[2]*3.2]).grab.push({i:Un.haL,j:Un.hiL,o,l:.16,t:.8},{i:Un.haR,j:Un.hiR,o,l:.16,t:.8}),_s("gm_bighit",[Bn(G.qb),1.1,On(G.qb)],1.4),k.who==="QB"&&(Bi("gm_bighit",.9,.9),Bi("gm_hurt",.6,1,.1),k.hit=1)}}for(let e of G.ents){let n=L.act[e.role];if(n){if(e.down>0&&!n.rag&&!(n.up>0)&&(t==="run"||t==="live"||t==="air")&&e!==G.carrier){let s=G.mv,r=G.carrier,o=r?Ot([Bn(e)-Bn(r),0,On(e)-On(r)]):[0,0,0],l=s&&s.type==="stiff"?3:.6;Ia(n,e,(c,u,h)=>[n.vx*(h[1]>.7?1.15:.55)+o[0]*l*(h[1]>1?1:.2),n.dvd?0:-.2,n.vz*(h[1]>.7?1.15:.55)+o[2]*l*(h[1]>1?1:.2)]),_s("gm_ground",[n.x,.2,n.z],.8)}if(n.rag&&t!=="tackle"&&t!=="dead"&&t!=="wait"&&t!=="pre"&&e.down<=.05&&n.rag.t>.5){n.unrag(),n.off=[n.x-Bn(e),n.z-On(e)],n.up=.6;let s=n.face==="B";n.play(s?"getB":"getF",{from:s?34:26,to:s?60:52,sp:4.2,in:9,out:7})}if(n.up>0&&(n.up-=i),n.rag&&n.rag.hit>2.2&&!n.rag.th){n.rag.th=1;let s=n.b.P[0];_s("gm_ground",[s[0],.1,s[2]],1.1),n.role===k.who&&(Bi("gm_ground",.8,.9),k.hit=Math.max(k.hit,.7)),Hd(s[0],s[2],16,[n.rag.v[0][0],n.rag.v[0][2]]),Wd(s[0],s[2],1,.32),n.o[10]=Math.min(1,n.o[10]+.13+Math.random()*.16),Pe.setAct(n.row,n.o)}if(n.step&&n.sp>4.5&&!n.rag){let s=Math.hypot(n.ax||0,n.az||0)>9;Hd(n.x,n.z,s?7:Math.random()<.35?2:0,[-n.vx,-n.vz],s?1:.5),s&&Wd(n.x,n.z,.4,.14)}}}if((t==="pre"||t==="set")&&L.ents!==G.ents){L.ents=G.ents,L.rags=[];for(let e of G.ents){let n=L.act[e.role];n.reset(Bn(e),On(e),e.side==="O"?Gt/2:-Gt/2),n.off=[0,0],n.tuck=null,n.up=0,n.thr=null,n.vis=!0,n.o[11]=Tt(.15+(G.c.q-1)*.2,0,1),Pe.setAct(n.row,n.o)}}}function k_(){let i=G.phase;if(!G.ents.length)return"";let t=G.play&&G.play.kind==="run"&&G.play.run!=="sneak";if(i==="pre"||i==="set"||i==="live")return t?"RB":"QB";if(i==="air"){let e=G.ball,n=ballCT(e),s=n-e.t;return k.who==="QB"&&e.t<Math.max(n*.34,Math.min(.42,n*.5))&&s>.5?"QB":e.rec.role}return(i==="run"||i==="tackle")&&G.carrier&&G.carrier.side==="O"?G.carrier.role:k.who||"QB"}function np(i){let t=(G.celeb&&G.celeb.mates||[]).filter(s=>s.down<=0);if(!t.length)return Gt*1.5;let e=0,n=0;for(let s of t)e+=s.x,n+=s.y;return Na(i,e/t.length,n/t.length)}function G_(i){let t=G.phase,e=k_();k.fade=Math.max(0,k.fade-i*5.5),k.hit=Math.max(0,k.hit-i*2.3);let n=57,s=null;if(L.intro){V_(i);return}if(Se.dbg&&L.act[Se.dbg.r]){let R=L.act[Se.dbg.r],D=R.b.P[0],O=Se.dbg.a+(Se.dbg.rel?Gt/2-R.yaw:0),F=Se.dbg.d||3;k.mode="dbg",k.who=e,iu(),rc([D[0]+Math.cos(O)*F,Se.dbg.h||1.5,D[2]+Math.sin(O)*F],[D[0],Se.dbg.y||1,D[2]],Se.dbg.f||42,i);return}if(!e){Zd(i);return}if(k.mode!=="fp"||e!==k.who){let R=k.mode==="fp"&&k.who;k.mode="fp",k.fade=R?.85:.5,k.who=e,k.ly=0,k.lp=0,k.snap=1}let r=L.act[e],o=r&&G.R[e];if(!r||!o){Zd(i);return}for(let R in L.act){let D=L.act[R].o,O=R===e?1:0;D[12]!==O&&(D[12]=O,Pe.setAct(L.act[R].row,D)),L.act[R].own=!!O}let l=K.ix.head,c=r.b.P[l],u=r.b.W[l],h=r.b.size,f=!!r.rag,d=Dt(c,Xt(u,[0,.085*h,.118*h]));k.lb=Ct(k.lb,k.lbId!=null&&t==="run"?1:0,pe(11,i));let p=0,g=-.04;if(t==="pre"||t==="set")p=k.ly,g=-.075+k.lp,n=56;else if(t==="live"){let R=G.play.kind==="run",D=k.ly;R?p=(L.lastYaw??0)+un(L.lastYaw??0,r.sp>1?Math.atan2(r.vz,r.vx)*.5:0):(G.chg&&(D=k.ly+un(k.ly,Math.atan2(G.chg.r.y-o.y,G.chg.r.x-o.x))*.55),p=D),g=-.05+k.lp,n=58}else if(t==="air")if(e==="QB"){p=Math.atan2(L.bp[2]-c[2],L.bp[0]-c[0]),p=Ct(k.yaw,k.yaw+un(k.yaw,p),1);let R=Math.hypot(L.bp[0]-c[0],L.bp[2]-c[2]);g=Tt(Math.atan2(L.bp[1]-c[1],R)*.75,-.2,.5)}else{let R=Math.hypot(L.bp[0]-c[0],L.bp[2]-c[2]);p=Math.atan2(L.bp[2]-c[2],L.bp[0]-c[0]),g=Tt(Math.atan2(L.bp[1]-c[1],Math.max(R,.8)),-.5,.8),n=60}else if(t==="run"||t==="tackle"||t==="dead"||t==="wait"){let R=r.sp>1.2?Math.atan2(r.vz,r.vx):Gt/2-r.yaw;k.hd=k.hd==null||k.snap?R:k.hd+un(k.hd,R)*pe(5.2,i),p=k.hd+k.ly*0;let D=G.threat&&G.threat.d;if(D&&t==="run"){let O=Math.atan2(D.y-o.y,D.x-o.x),F=un(p,O);Math.abs(F)<1&&(p+=F*.22)}g=-.085,n=60+Tt(r.sp/9,0,1)*5,G.celeb&&G.celeb.t>.75&&!f&&(t==="dead"||t==="wait")&&(p=k.yaw+un(k.yaw,Gt/2-np(o))*pe(4,i)*.6,g=.02,n=60),k.lb>.01&&(p+=k.lb*2.55*(k.lbS||(k.lbS=1)))}let _=k.snap?1:pe(t==="air"?e==="QB"?6:9:t==="run"?10+k.lb*6:14,i),m=k.yaw;k.yaw+=un(k.yaw,p)*_,k.pitch+=(g-k.pitch)*_,L.lastYaw=k.yaw;let x=[r.x+Math.sin(r.yaw)*.1,0,r.z+Math.cos(r.yaw)*.1],y=f?0:.45,b=[Ct(d[0],x[0],y*.5),0,Ct(d[2],x[2],y*.5)];if(k.eh=k.eh==null||k.snap||f?d[1]:Ct(k.eh,d[1],pe(9,i)),b[1]=f?d[1]:Ct(k.eh,d[1],.42),k.snap)k.eye=b;else{let R=f?pe(45,i):pe(30,i),D=f?[0,0]:[r.vx*i*0,r.vz*i*0];k.eye=Wn(k.eye,b,R),!f&&r.sp>.5&&(k.eye[0]=Ct(k.eye[0],b[0],.55),k.eye[2]=Ct(k.eye[2],b[2],.55))}let M=[Math.cos(k.yaw)*Math.cos(k.pitch),Math.sin(k.pitch),Math.sin(k.yaw)*Math.cos(k.pitch)],w=new Ve,S=new xe().lookAt(new U(0,0,0),new U(...M),new U(0,1,0));w.setFromRotationMatrix(S);let v=-Math.sin(k.yaw)*(r.ax||0)+Math.cos(k.yaw)*(r.az||0);if(k.roll=Ct(k.roll,f?0:Tt(-v*.012,-.11,.11)+(r.sp>2?Math.sin(r.ph/32*2*Gt)*.011*Tt(r.sp/7,0,1):0),pe(8,i)),w.multiply(new Ve().setFromAxisAngle(new U(0,0,1),k.roll)),r.sp>2&&!f){let R=Math.sin(r.ph/32*4*Gt)*.0075*Tt(r.sp/7,0,1);w.multiply(new Ve().setFromAxisAngle(new U(1,0,0),R))}if(k.rg=Ct(k.rg||0,f?1:0,f?pe(16,i):pe(5,i)),k.rg>.01&&f){let R=se(u,Me([0,1,0],Gt)),D=new Ve(...R);w.slerp(D,k.rg*.92)}if(k.hit>.01){let R=k.hit*k.hit*.05,D=performance.now()*.045;w.multiply(new Ve().setFromEuler(new ti(Math.sin(D*1.7)*R,Math.sin(D*2.3)*R,Math.cos(D*1.9)*R*1.4)))}k.eye[1]<.17&&(k.eye[1]=.17),k.prevQ=k.prevQ||new Ve;let T=k.prevQ.clone().invert().multiply(w);k.mv=k.snap?[0,0]:[Tt(T.y*2,-.2,.2),Tt(-T.x*2,-.2,.2)],k.prevQ.copy(w),re.position.set(...k.eye),re.quaternion.copy(w),n=re.aspect<1.5?n+10:n,k.fov=k.snap?n:Ct(k.fov||n,n,pe(5,i)),re.fov=k.fov,re.near=.05,re.updateProjectionMatrix(),re.updateMatrixWorld(),k.snap=0}function rc(i,t,e,n){re.position.set(...i),re.up.set(0,1,0),re.lookAt(...t),re.fov=e,re.near=.08,re.updateProjectionMatrix(),re.updateMatrixWorld(),k.prevQ=null,k.mv=[0,0],k.hd=null,k.eh=null}function iu(){for(let i in L.act){let t=L.act[i];t.o[12]&&(t.o[12]=0,Pe.setAct(t.row,t.o)),t.own=!1}}function Zd(i){k.mode!=="side"&&(k.mode="side",k.who="",k.fade=.9,iu());let t=L.tm*.12,e=G.userHome?-1:1,n=e<0?-1.5*de:54.8*de;rc([(56+Math.sin(t)*2.2)*de,1.74+Math.sin(L.tm*1.1)*.008,n],[(62+Math.sin(t*.8)*9)*de,2.6,_n],50,i)}function V_(i){let t=L.intro,e=t.t;if(k.mode!=="intro"&&(k.mode="intro",k.who="",iu()),e<3.4){let n=hn(0,3.4,e);rc([bi+Ct(-86,-40,n),Ct(46,17,n),_n+Ct(58,20,n)],[bi+Ct(6,18,n),Ct(4,3,n),_n],48,i),k.fade=Math.max(1-e*1.6,e>3.2?(e-3.2)*5:0)}else{let n=(e-3.4)/3.2;rc([bi-6.4+n*1,1.05+n*.25,_n-7.5+n*12],[bi+1.5,1.15,_n-3+n*7],42,i),k.fade=Math.max(1-(e-3.4)*4,e>6.3?(e-6.3)*4:0)}}var ji=new xe,mb=new Ve,Oi=new U,su=new U;L.rags=[];function ip(i){L.tm=(L.tm||0)+i,Ye.info.reset();let t=Math.min(i,.05);if(L.intro&&(L.intro.t+=i,L.intro.t>=6.6&&L.intro.end()),G.ents.length&&L.act){z_(t);let b=[];for(let M of G.ents){let w=L.act[M.role];w&&(w.e=M,b.push([w,F_(M,w,t)]))}for(let[M,w]of b)M.update(t,w),M.s=w,M.rag&&(M.x=M.b.P[0][0],M.z=M.b.P[0][2],M.sp=0)}X_(t),G_(t),W_(t);let e=re.position,n=new U(0,0,-1).applyQuaternion(re.quaternion),s=Math.hypot(n.x,n.z)||1,r=k.mode==="fp"?Math.min(L.shR*.62,10):k.mode==="side"?12:9,o=e.x+n.x/s*r,l=e.z+n.z/s*r;k.mode==="intro"&&(o=bi,l=_n);let c=2*L.shR/L.sun.shadow.mapSize.x;o=Math.round(o/c/4)*c*4,l=Math.round(l/c/4)*c*4,L.sun.target.position.set(o,0,l),L.sun.position.set(o+L.sd.x*50,L.sd.y*50,l+L.sd.z*50),L.vsun.position.copy(L.sd),L.vsun.target.position.set(0,0,0);let u=Zi.sun.value.w<.5?1:H_(e.x,e.y,e.z);L.occ=Ct(L.occ??1,u,.12),L.vsun.intensity=L.D.sun*L.occ;let h=Si.fu;h.uT.value=L.tm,h.uCam.value.copy(e);let f=h.uCam.value;f.x+=n.x/s*h.uR.value*.55,f.z+=n.z/s*h.uR.value*.55,L.gr&&(L.gr.visible=e.y<4),L.rn&&(h.uCam.value.y=e.y);let d=Tt(.1+(G.cheer||0)*.34+(G.phase==="run"&&G.carrier&&G.carrier.x-G.los>12?.45:0)+(L.intro?.55:0)+(G.down===3&&!G.userHome&&G.phase==="set"?.3:0),0,1);h.uCheer.value+=(d-h.uCheer.value)*pe(2.2,t),L.wd&&(L.wd=0,L.wt.needsUpdate=!0);let p=G.su+"|"+G.so+"|"+(Xn("cc")?Xn("cc").textContent:"")+(Xn("dd")?Xn("dd").textContent:"");p!==L.jk&&(L.jn=(L.jn||0)+1)%15===0&&(L.jk=p,tp()),q_(t),L.hel.visible=k.mode==="fp",L.hel.matrix.copy(re.matrixWorld);{let b=1-0*k.rg;L.hel.matrix.scale(su.set(re.aspect>1.9?re.aspect/2.05:1,Math.tan(re.fov*Gt/360)/.533,1))}let g=Br.comp.uniforms;if(g.uT.value=L.tm%60,g.uExp.value=L.D.exp*(k.mode==="fp"?Ct(1.22,1,L.occ):1),g.uHit.value=k.hit*.6,g.uSp.value=k.mode==="fp"&&k.who&&L.act[k.who]?hn(5,9.5,L.act[k.who].sp)*.5:0,g.uFade.value=Tt(k.fade,0,1),g.uWet.value=L.D.wet&&k.mode==="fp"?.55:0,g.uFp.value=k.mode==="fp"?1:0,g.uMv.value.set(...(k.mv||[0,0]).map(b=>b*.6)),Se.nodraw)return;if(Ye.setRenderTarget(Br.main),Ye.clear(),Ye.render(an,re),k.mode==="fp"){Ye.clearDepth();let b=re.near;re.near=.01,re.updateProjectionMatrix(),Ye.shadowMap.autoUpdate=!1,Ye.render(Fa,re),Ye.shadowMap.autoUpdate=!0,re.near=b,re.updateProjectionMatrix()}Br.run(Ye),Y_(i);let _=new U(0,1,0).applyQuaternion(re.quaternion),m=L.act[k.who],x=9;if(m&&m.e)for(let b of G.ents)b.side==="D"&&b.down<=0&&!b.eng&&(x=Math.min(x,Math.hypot(b.x-m.e.x,b.y-m.e.y)));let y=G.phase==="live"||G.phase==="run"?hn(6,1.5,x):0;L.str=Ct(L.str||0,y,pe(y>(L.str||0)?4:.6,t)),Jh(t,{p:e,f:n,u:_,fp:k.mode==="fp",stress:L.str,sp:m?m.sp:0,rain:!!L.D.wet,acts:Object.values(L.act)})}function H_(i,t,e){let n=Zi.sun.value,s=Zi.stand.value,r=Math.sign(n.z),o=(_n+r*s.x-e)/n.z,l=i+n.x*o,c=t+n.y*o,u=Math.abs(l-bi),h=s.y*(1-hn(62,96,u)*.55)+(u<31?s.z:0);return hn(-.35,.35,c-h)}function W_(i){Pe.begin();let t=0,e=re.position,n=57/re.fov,s=(yt.lvl>1?13:yt.lvl?9:6)*n,r=(yt.lvl>1?36:yt.lvl?26:18)*n,o=(c,u,h,f,d)=>{t<160&&(ji.makeRotationY(d),ji.scale(su.set(h,1,f)),ji.setPosition(c,.014,u),L.blob.setMatrixAt(t++,ji))},l=(c,u)=>{if(!u&&k.mode==="fp"){let p=c.b.P[K.ix.head],g=c.b.P[0],_=(p[0]+g[0])/2,m=(p[1]+g[1])/2,x=(p[2]+g[2])/2,y=c.e&&c.e.side==="O"?.5:.36;if(Math.min(Math.hypot(p[0]-e.x,p[1]-e.y,p[2]-e.z),Math.hypot(_-e.x,(m-e.y)*.6,x-e.z))<y)return}let h=c.b.P[0],f=Math.hypot(h[0]-e.x,h[1]-e.y,h[2]-e.z);if(Pe.setBones(c.row,c.b.m),Pe.put(u?-1:f<s?0:f<r?1:2,c.row),h[1]<.55)o(h[0],h[2],1.5,1.5,0);else{o(h[0],h[2],.95,.95,0);for(let p of[K.ix.footL,K.ix.footR]){let g=c.b.P[p];g[1]<.3&&o(g[0]+Math.sin(c.yaw)*.05,g[2]+Math.cos(c.yaw)*.05,.26,.42,c.yaw)}}};if(G.ents.length)for(let c of G.ents){let u=L.act[c.role];u&&u.b.m[0]!==0&&l(u,k.mode==="fp"&&c.role===k.who)}if(L.bi=((L.bi||0)+1)%3,L.bench.forEach((c,u)=>{if(u%3===L.bi||!c.b.m[0]){let h=G.carrier||G.ball||G.qb,f=h&&G.ents.length?[h.x*de,1.2,h.y*de]:null;c.update(i*3,{x:c.bx,z:c.bz,yaw:c.by+(f?Tt(un(c.by,Math.atan2(f[0]-c.bx,f[2]-c.bz)),-.8,.8)*.6:0),yk:2,base:"idle",idleSp:.7,head:f,noLean:1})}l(c)}),G.ents.length)for(let c of L.refs){let u=(G.los||60)*de,h=G.phase==="run"||G.phase==="tackle"?G.carrier:G.phase==="air"?G.ball:null,f=u+c.dx,d=_n+c.dz;h&&G.phase!=="pre"&&(f=Math.max(f,h.x*de+c.dx*.75),Math.abs(c.dz)<20&&(d=_n+c.dz+(h.y*de-_n)*.35)),(c.rx==null||Math.hypot(f-c.rx,d-c.rz)>30||G.phase==="pre")&&(c.rx==null||G.phase==="pre")&&(c.rx=f,c.rz=d,c.reset(f,d,Math.atan2(u-f,_n-d)));let p=Math.hypot(f-c.rx,d-c.rz);c.rv=Ct(c.rv||0,Math.min(6.2,p*1.4),pe(4,i)),p>.25&&(c.rx+=(f-c.rx)/p*c.rv*i,c.rz+=(d-c.rz)/p*c.rv*i);let g=h?[h.x*de,1.2,h.y*de]:[u,1.1,_n];c.update(i,{x:c.rx,z:c.rz,yaw:Math.atan2(g[0]-c.rx,g[2]-c.rz),yk:5,base:Math.abs(c.dz)<10&&G.phase!=="dead"?"ready":"idle",low:Math.abs(c.dz)<10?-.08:0,head:g});let _=c.b.P[0],m=Math.hypot(_[0]-e.x,_[2]-e.z);Pe.setBones(c.row,c.b.m),Pe.put(m<s*1.4?3:4,c.row),o(_[0],_[2],.95,.95,0)}Pe.U.uNear.value=1,Pe.end(),L.blob.count=t,L.blob.instanceMatrix.needsUpdate=!0}function q_(i){let t=L.pt,e=t.L,n=0;for(let s=0;s<t.N;s++){let r=e[s];if(r){if(n=1,r.t+=i,r.t>1.6)e[s]=null,ji.makeScale(0,0,0);else{if(r.p[1]>.01||r.v[1]>0){r.v[1]-=9.8*i;for(let l=0;l<3;l++)r.p[l]+=r.v[l]*i;r.p[1]<.008?(r.p[1]=.008,r.v=[0,0,0]):r.r+=i*9}ji.makeRotationFromEuler(new ti(r.r,r.r*1.3,r.r*.7));let o=r.s*Tt((1.6-r.t)*3,0,1);ji.scale(su.set(o*1.5,o,o)),ji.setPosition(...r.p)}t.m.setMatrixAt(s,ji)}}n&&(t.m.instanceMatrix.needsUpdate=!0)}function X_(i){let t=L.ball;if(!G.ents.length){t.visible=!1;return}t.visible=!0;let e=G.phase,n=G.qb,s=L.act.QB,r=L.act.C,o,l,c,u=26,h=!1,f=(b,M)=>{let w=sc(b,M);o=w.p,l=w.ax,c=w.lc},d=(b,M)=>{let w=K.ix["hand"+M],S=K.ix["middle2"+M],v=b.b.W[w],T=Xt(v,K["palm"+M]),I=Xt(v,K["mid"+M]);o=Dt(Dt(b.b.P[w],Lt(I,.085)),Lt(T,.078)),l=Ot(Dt(He(T,I),Lt(I,.25))),c=Lt(T,-1)};if(e==="pre"||e==="set")o=Dt(r.b.P[K.ix.handR],[.06,0,0]),o[1]=.088,l=[1,0,0],c=[0,1,0],u=60;else if(e==="live"&&n.hasBall){let b=G.t;if(b<.3&&!(G.play.kind==="run"&&G.play.run==="sneak")){let M=b/.3,w=[Bn(G.R.C)-.15,.35,On(G.R.C)],S=sc(s,"gun").p;o=Wn(w,S,M),o[1]+=.12*Math.sin(M*Gt);let v=L.tm*28;l=[Math.cos(v),Math.sin(v),.1],c=[0,0,1],u=200}else G.play.kind==="run"?f(s,"give"):s.act&&s.act.name==="throw"&&s.act.w>.5?d(s,"R"):f(s,"hold")}else if(e==="air"){let b=G.ball,M=b.T,w=Tt(b.t/M,0,1);if(s.act&&s.act.name==="throw"&&s.act.f<63&&!L.rel)d(s,"R"),u=80,L.relF=null;else{if(L.relB!==b){L.relB=b,L.rel=1;let D=tu(b,w);L.ro=It(L.bp,D),_s("gm_throw",L.bp,.9),k.who==="QB"&&Bi("gm_effort",.3)}let S=tu(b,Math.min(1,w+.02)),v=tu(b,w);L.ro=Lt(L.ro,Math.exp(-7*i)),o=Dt(v,L.ro);{let D=b.rec&&L.act[b.rec.role],O=hn(.34,.03,ballCT(b)-b.t);if(D&&O>0&&!D.rag){let F=[D.vx*0,0,D.vz*0];o=Wn(o,Dt(Or(D,0,.1,.4),F),O)}}l=Ot(It(S,v));let T=L.tm*52,I=Ot(He(l,[0,1,0])),R=He(I,l);c=Dt(Lt(I,Math.cos(T)),Lt(R,Math.sin(T))),l=Ot(Dt(l,Lt(c,.05))),h=!0}}else if(G.celeb&&G.carrier){let b=L.act[G.carrier.role];b.ik&&G.celeb.t>.8&&!b.rag?(d(b,"R"),o=b.local([-.36,1.98,.4]),l=[0,1,0],c=[1,0,0],u=12):f(b,"tuck"+(b.tuck||"R"))}else if(G.result&&["inc","int","fumlost"].includes(G.result.kind)&&(e==="dead"||e==="wait")){L.lv=L.lv||[(Math.random()-.5)*2+1,-1,(Math.random()-.5)*2.4],L.lv[1]-=9.8*i,o=Dt(L.bp,Lt(L.lv,i)),o[1]<.09&&(o[1]=.09,L.lv[1]=Math.abs(L.lv[1])*.42+.4*Math.random()*(Math.abs(L.lv[1])>.8),L.lv[0]*=.72,L.lv[2]*=.72,L.lv[0]+=(Math.random()-.5)*.8*(Math.abs(L.lv[1])>.6));let b=L.tm*7*Math.min(1,Math.hypot(L.lv[0],L.lv[2]));l=Ot([Math.cos(b),Math.sin(b)*.6*Tt(o[1]*3,0,1),.4]),c=[0,1,0],h=!0}else if(G.carrier){let b=L.act[G.carrier.role];if(!b)return;b.tuck=b.tuck||"R";let M=Or(b,...ep.tuckR[0]);f(b,"tuck"+b.tuck),u=b.sp>1||b.rag?60:26}else f(s,"hold");if(e!=="air"&&(L.rel=0),(e==="live"||e==="pre"||e==="set"||e==="run")&&(L.lv=null),!o)return;let p=We(It(o,L.bp));L.bp=h||p>9?o:Wn(L.bp,o,p>.6?pe(16,i):pe(u,i));let g=Ot(l),_=Ot(Ce(c,g,-Nn(c,g))),m=He(g,_),x=new xe().makeBasis(new U(...m),new U(...g),new U(..._)),y=new Ve().setFromRotationMatrix(x);h?t.quaternion.copy(y):t.quaternion.slerp(y,pe(u,i)),t.position.set(...L.bp)}var tu=(i,t)=>{let e=Tt(t*i.T/ballCT(i),0,1),n=4*i.peak*.62*e*(1-e);return[(i.x0+(i.x1-i.x0)*t)*de,Ct(1.95,1.46,e)+n,(i.y0+(i.y1-i.y0)*t)*de]},ac=[];function Ua(i,t={}){Oi.set(i[0],i[1],i[2]).applyMatrix4(re.matrixWorldInverse);let e=-Oi.z,n=Math.tan(re.fov*Gt/360),s=n*re.aspect,r=Math.max(.12,e);return t.x=(Oi.x/(r*s)*.5+.5)*L.w,t.y=(.5-Oi.y/(r*n)*.5)*L.h,t.beh=e<.12,t.beh&&(t.x=Oi.x>0?L.w*2:-L.w),t.d=e,t}var Jd=["#3fcf6b","#ff5b4c","#4a9dff","#ffc93f","#b685ff"];function eu(i,t,e,n,s,r,o){i.font=`700 ${s}px ${hi}`,i.textAlign="center",i.textBaseline="middle";let l=i.measureText(t).width+s*.9;e=Tt(e,l/2+4,L.w-l/2-4),o&&(i.fillStyle=o,i.beginPath(),i.roundRect(e-l/2,n-s*.66,l,s*1.32,s*.28),i.fill()),i.fillStyle=r,i.fillText(t,e,n+s*.05)}function Y_(i){let t=$d,e=L.w,n=L.h,s=Math.max(.8,Math.min(e/900,n/470));t.setTransform(L.hd,0,0,L.hd,0,0),t.clearRect(0,0,e,n),ac.length=0;let r=G.phase;if(L.intro){let h=L.intro.t,f=hn(1,1.7,h)*(1-hn(6.1,6.5,h)),d=G.userHome?G.oppT:G.userT,p=G.userHome?G.userT:G.oppT;if(f>0){t.globalAlpha=f;let g=n*.74,_=54*s,m=300*s;[[d,-1],[p,1]].forEach(([x,y])=>{let b=e/2+(y<0?-m:0);t.fillStyle=x.c1,t.fillRect(b,g,m,_),t.fillStyle="rgba(0,0,0,.22)",t.fillRect(b,g+_-14*s,m,14*s),t.fillStyle="#fff",t.font=`800 ${30*s}px ${hi}`,t.textBaseline="middle",t.textAlign=y<0?"right":"left",t.fillText(String(x.name).toUpperCase(),e/2+y*30*s,g+_*.42)}),t.fillStyle="#0c0f15",t.fillRect(e/2-19*s,g-5*s,38*s,_+10*s),t.fillStyle="#fff",t.textAlign="center",t.font=`700 ${19*s}px ${hi}`,t.fillText("AT",e/2,g+_/2),t.globalAlpha=1}return}if(!G.ents.length||k.mode!=="fp")return;let o=G.qb,l=G.play&&G.play.kind==="pass",c={};if(l&&(r==="set"||r==="live"&&o.hasBall)){let h=[];RCV.forEach((f,d)=>{let p=G.R[f];if(!p||!p.wps||p.down>0)return;let g=L.act[f],_=g.b.P[K.ix.head];Ua([_[0],_[1]+.62,_[2]],c);let m=30*s+L.il*.8,x=e-30*s-L.ir*.8,y=c.beh||c.x<m||c.x>x,b=Tt(c.x,m,x),M=Tt(c.beh?n*.42:c.y-6*s,n*.15,n*.72),w=(r==="set"?52:42)*s;for(let v=0;v<6;v++){let T=h.find(I=>Math.abs(I[0]-b)<42*s&&Math.abs(I[1]-M)<w-1);if(!T)break;M=T[1]+w}h.push([b,M]);let S=17*s;if(ac.push({x:b,y:M,r:Math.max(36,40*s),e:p}),t.globalAlpha=y?.75:.95,t.fillStyle="rgba(8,10,14,.55)",t.beginPath(),t.arc(b,M+1.5*s,S+1.5*s,0,7),t.fill(),t.fillStyle=Jd[d],t.beginPath(),t.arc(b,M,S,0,7),t.fill(),t.fillStyle="#0a0c10",t.font=`800 ${S*1.35}px ${hi}`,t.textAlign="center",t.textBaseline="middle",t.fillText(String(d+1),b,M+S*.09),t.globalAlpha=1,G.chg&&G.chg.r===p){let v=Tt((performance.now()-G.chg.t0)/1e3/.12,0,1);t.lineWidth=3.5*s,t.strokeStyle="#fff",t.beginPath(),t.arc(b,M,S+5*s,-Gt/2,-Gt/2+v*2*Gt),t.stroke()}if(y){let v=c.x>e/2?1:-1;t.fillStyle=Jd[d],t.beginPath(),t.moveTo(b+v*(S+11*s),M),t.lineTo(b+v*(S+4*s),M-5.5*s),t.lineTo(b+v*(S+4*s),M+5.5*s),t.fill()}r==="set"&&eu(t,lastNameOf(p.p.name),b,M+S+10*s,10.5*s,"#fff","rgba(8,10,14,.5)")})}if(G.aim&&G.aimP&&o.hasBall&&(Ua([G.aimP.x*de,.05,G.aimP.y*de],c),!c.beh)){t.strokeStyle="rgba(255,255,255,.9)",t.lineWidth=2*s;let h=Tt(n*.9/Math.max(3,c.d),5*s,40*s);t.beginPath(),t.ellipse(c.x,c.y,h,h*.4,0,0,7),t.stroke(),eu(t,P.shift||P.lob?"LOB":"BULLET",c.x,c.y+h*.4+12*s,11*s,"#0a0c10","rgba(255,255,255,.85)")}let u=G.meter;if(u&&G.ball&&r==="air"&&k.who!=="QB"||u&&u.lock&&u.shown>0&&G.ball){let h=Tt(G.ball.t/ballCT(G.ball),0,1),f=u.gEnd-u.gW;if(Ua(L.bp,c),!c.beh){let d=Tt(c.x,50*s,e-50*s),p=Tt(c.y,50*s,n-50*s),g=20*s,_=x=>g+(1-x)*105*s,m=h>=f;u.lock||(t.lineWidth=Math.max(2,_(f)-_(u.gEnd)),t.strokeStyle="rgba(255,255,255,.13)",t.beginPath(),t.arc(d,p,(_(f)+_(u.gEnd))/2,0,7),t.stroke(),t.lineWidth=2.6*s,t.strokeStyle=m?"#55e07f":"rgba(255,255,255,.88)",t.beginPath(),t.arc(d,p,_(h),0,7),t.stroke())}}if(r==="run"&&G.carrier){let h=G.tokD;if(h&&(h.wind>0||h.dive>0)&&!G.traffic&&h.tt&&!L.act[h.role].rag){let f=L.act[h.role],d=f.b.P[K.ix.head];if(Ua([d[0],d[1]+.42,d[2]],c),!c.beh){let p=perfWin(G.threat),g=TKT[h.tt],_={juke:h.y>G.carrier.y?"\u2190":"\u2192",spin:"\u2193",hurdle:"\u2191",stiff:h.y>G.carrier.y?"\u2192":"\u2190"}[g.m];eu(t,(TOUCH?_+" ":"")+g.mn,Tt(c.x,50*s,e-50*s),Tt(c.y,n*.17,n*.66),(p?16:13)*s,p?"#07140b":"#fff",p?"#55e07f":"rgba(8,10,14,.62)")}}if(k.lb<.5){let f=0,d=0,p=G.carrier;for(let g of G.ents){if(g.side!=="D"||g.down>0||g.eng)continue;let _=Math.hypot(g.x-p.x,g.y-p.y),m=un(k.yaw,Math.atan2(g.y-p.y,g.x-p.x));if(Math.abs(m)<1.2)continue;let x=Tt((5.5-_)/4.3,0,1);m<0?f=Math.max(f,x):d=Math.max(d,x)}k.dl=Ct(k.dl||0,f,.15),k.dr=Ct(k.dr||0,d,.15);for(let[g,_]of[[k.dl,0],[k.dr,1]])if(g>.04){let m=e*.16,x=_?e:0,y=t.createLinearGradient(x,0,_?e-m:m,0);y.addColorStop(0,`rgba(0,0,0,${g*.62})`),y.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=y,t.fillRect(_?e-m:0,0,m,n)}}}}function Z_(i,t){let e=null,n=1e9;for(let r of ac){let o=Math.hypot(r.x-i,r.y-t);o<r.r&&o<n&&(n=o,e=r.e)}if(e)return e;let s={};for(let r of RCV){let o=G.R[r];if(!o||!o.wps||o.down>0)continue;let l=L.act[r];if(Ua([l.x,1.1,l.z],s),s.beh)continue;let c=Math.max(26,L.h/(s.d*Math.tan(re.fov*Gt/360)*2)*1.1),u=Math.hypot((s.x-i)*1.3,s.y-t);u<c&&u<n&&(n=u,e=o)}return e}function nu(i,t){Oi.set(i/L.w*2-1,1-t/L.h*2,.5).unproject(re).sub(re.position).normalize();let e=G.qb,n=maxThrow(),s=Oi.y<-.004?-re.position.y/Oi.y:999,r=(re.position.x+Oi.x*s)/de-e.x,o=(re.position.z+Oi.z*s)/de-e.y,l=Math.hypot(r,o)||1;return l>n&&(r=r/l*n,o=o/l*n),{x:Tt(e.x+r,e.x-6,119.5),y:Tt(e.y+o,-.3,53.6)}}function J_(i,t){if(Math.abs(t)>Math.abs(i)*1.05){tryMove(t<0?"hurdle":"spin");return}let e=i>0?1:-1,n=G.tokD||G.threat&&G.threat.d,s=G.carrier;n&&s&&Math.hypot(n.x-s.x,n.y-s.y)<3.4&&n.tt==="arm"&&Math.sign(n.y-s.y)===e?tryMove("stiff"):tryMove("juke",e)}function $_(){let i=e=>{let n=En.getBoundingClientRect();return[e.clientX-n.left,e.clientY-n.top]};En.style.touchAction="none",En.addEventListener("contextmenu",e=>e.preventDefault()),En.addEventListener("pointerdown",e=>{if(!G)return;e.preventDefault();let n=TOUCH||e.pointerType==="touch",[s,r]=i(e);if(e.pointerType==="touch"&&setTouch(!0),L.intro){L.intro.end();return}try{En.setPointerCapture(e.pointerId)}catch{}if(G.phase==="run"){n&&(k.sw={id:e.pointerId,x:s,y:r,t:performance.now(),pf:perfWin(G.threat),rt:G.runT});return}if(G.phase==="air"){lockMeter();return}if(canAim()){let o=Z_(s,r);if(o&&chgStart(o,e.pointerId)){k.chg=e.pointerId;return}if(!n){P.shift=e.shiftKey,G.aim=!0,G.aimT=0,G.aimP=nu(s,r),k.aim=e.pointerId;return}}k.dr_||(k.dr_={id:e.pointerId,x:s,y:r,y0:k.ly,p0:k.lp,mv:0,t:performance.now()})}),En.addEventListener("pointermove",e=>{if(!G)return;let[n,s]=i(e);if(G.aim&&k.aim===e.pointerId){if(!canAim()){G.aim=!1;return}P.shift=e.shiftKey,G.aimP=nu(n,s);return}let r=k.sw;if(r&&r.id===e.pointerId){let l=n-r.x,c=s-r.y,u=performance.now();if(Math.hypot(l,c)>(r.done?44:24)){let h=Math.atan2(c,l);!r.done||Math.abs(un(r.an,h))>.9&&u-r.t>180?(r.an=h,r.t=u,r.x=n,r.y=s,G.phase==="run"&&(r.done||(PRESS={pf:r.pf,rt:r.rt}),r.done=1,J_(l,c),PRESS=null)):(r.x=n,r.y=s)}return}let o=k.dr_;if(o&&o.id===e.pointerId){let l=1.9*Math.tan(re.fov*Gt/360)*re.aspect/L.w;o.mv=Math.max(o.mv,Math.hypot(n-o.x,s-o.y)),o.mv>8&&(k.ly=Tt(o.y0-(n-o.x)*l,-1.9,1.9),k.lp=Tt(o.p0+(s-o.y)*l*.6,-.45,.4))}});let t=e=>{if(!G)return;let n=e.type==="pointercancel";if(k.sw&&k.sw.id===e.pointerId){let r=k.sw;k.sw=null,!r.done&&!n&&performance.now()-r.t<350&&G.phase==="run"&&(PRESS={pf:r.pf,rt:r.rt},tryMove("smart"),PRESS=null);return}if(k.chg===e.pointerId){k.chg=null,G.chg&&chgRelease(n);return}if(G.aim&&k.aim===e.pointerId){if(k.aim=null,G.aim=!1,n||!canAim())return;P.shift=e.shiftKey;let r=nu(...i(e)),o=aimRec(r);o.r&&throwBall(r.x,r.y,e.shiftKey||P.lob,o.r),P.shift=!1;return}let s=k.dr_;s&&s.id===e.pointerId&&(k.dr_=null,k.lp=0,!n&&s.mv<9&&performance.now()-s.t<450&&G.phase==="set"&&snap())};En.addEventListener("pointerup",t),En.addEventListener("pointercancel",t),addEventListener("keydown",e=>{(e.key==="q"||e.key==="Q")&&!e.repeat&&G&&G.phase==="run"&&(k.lbId="q"),L.intro&&[" ","Enter","Escape"].includes(e.key)&&(e.preventDefault(),e.stopPropagation(),L.intro.end())},!0),addEventListener("keyup",e=>{(e.key==="q"||e.key==="Q")&&k.lbId==="q"&&(k.lbId=null)}),addEventListener("blur",()=>{k.lbId=null})}Se.intro=function(i){if(!Se.wants()||G.skipIntro)return i();let t=!1;L.intro={t:0,end(){if(t)return;t=!0,L.intro=null,k.fade=1;let n=Xn("bug");n&&n.classList.remove("hl"),L.lined&&(G.ents=[],L.lined=!1),i()}};let e=Xn("bug");e&&e.classList.add("hl");try{let n=G.yard;G.yard=50,setupFormation(),G.yard=n,G.dcall="c3",alignShell(),L.lined=!0}catch(n){console.error(n)}};Se._={S:L,V:k,Q:yt,hits:ac,get CAM(){return re},get RD(){return Ye},get PO(){return Br},get SC(){return an},get PP(){return Pe},R:K,frame:ip,AUDI:$h,get failed(){return lc}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
