(()=>{var kd=Object.defineProperty;var Gd=(i,t)=>{for(var e in t)kd(i,e,{get:t[e],enumerable:!0})};var Nu=0,Nc=1,Uu=2;var Rs=1,Fu=2,gr=3,os=0,pn=1,mn=2,Cs=0,xr=1,Uc=2,Fc=3,Bc=4,Bu=5;var Ps=100,Ou=101,zu=102,ku=103,Gu=104,Vu=200,Hu=201,Wu=202,qu=203,Oc=204,zc=205,Xu=206,Yu=207,Zu=208,Ju=209,$u=210,Ku=211,Qu=212,ju=213,tf=214,ro=0,ao=1,oo=2,js=3,lo=4,co=5,ho=6,uo=7,kc=0,ef=1,nf=2,ni=0,Gc=1,Vc=2,Hc=3,Wc=4,qc=5,Xc=6,Yc=7;var Zc=300,Gi=301,ls=302,Is=303,aa=304,zi=1e3,Mi=1001,fo=1002,Fe=1003,Wo=1004;var Jc=1005;var fn=1006,sf=1007;var Ls=1008;var Cn=1009,$c=1010,Kc=1011,vr=1012,qo=1013,pi=1014,Ze=1015,Pn=1016,Xo=1017,Yo=1018,Ds=1020,Qc=35902,jc=35899,th=1021,eh=1022,rn=1023,Si=1026,Ei=1027,Zo=1028,Jo=1029,cs=1030,$o=1031;var Ko=1033,oa=33776,la=33777,ca=33778,ha=33779,Qo=35840,jo=35841,tl=35842,el=35843,nl=36196,il=37492,sl=37496,rl=37488,al=37489,ua=37490,ol=37491,ll=37808,cl=37809,hl=37810,ul=37811,fl=37812,dl=37813,pl=37814,ml=37815,gl=37816,xl=37817,vl=37818,_l=37819,yl=37820,Ml=37821,Sl=36492,bl=36494,wl=36495,Tl=36283,Al=36284,fa=36285,El=36286;var Gr=2300,po=2301,no=2302,Ec=2303,Rc=2400,Cc=2401,Pc=2402;var rf=3200,nh=3201;var Rl=0,af=1,mi="",un="srgb",Ts="srgb-linear",Vr="linear",Se="srgb";var io=7680;var of=519,lf=512,cf=513,hf=514,ih=515,uf=516,ff=517,sh=518,rh=519,df=35044,ah=35048;var oh="300 es",Zn=2e3,tr=2001;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Hd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Hd.Float16Array=Float16Array);function Wd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pf(){let i=er("canvas");return i.style.display="block",i}var nu={},nr=null;function lh(...i){let t="THREE."+i.shift();nr?nr("log",t,...i):console.log(t,...i)}function mf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Jt(...i){i=mf(i);let t="THREE."+i.shift();if(nr)nr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Zt(...i){i=mf(i);let t="THREE."+i.shift();if(nr)nr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Jn(...i){let t=i.join(" ");t in nu||(nu[t]=!0,Jt(...i))}function gf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var xf={[ro]:ro,[oo]:ho,[lo]:lo,[js]:co,[ao]:ao,[ho]:oo,[uo]:uo,[co]:js},bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tc=Math.PI/180,mo=180/Math.PI;function da(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[t&255]+_n[t>>8&255]+"-"+_n[t>>16&15|64]+_n[t>>24&255]+"-"+_n[e&63|128]+_n[e>>8&255]+"-"+_n[e>>16&255]+_n[e>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function le(i,t,e){return Math.max(t,Math.min(e,i))}function qd(i,t){return(i%t+t)%t}function ec(i,t,e){return(1-e)*i+e*t}function Cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function ch(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Xd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=ch(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var mh=class mh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};mh.prototype.isVector2=!0;var Tt=mh,ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==f||h!==d||c!==m){let p=l*f+h*d+c*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),M=Math.sin(_);g=Math.sin(g*_)/M,o=Math.sin(o*_)/M,l=l*g+f*o,h=h*g+d*o,c=c*g+m*o,u=u*g+v*o}else{l=l*g+f*o,h=h*g+d*o,c=c*g+m*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=_,h*=_,c*=_,u*=_}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+c*u+l*d-h*f,t[e+1]=l*m+c*f+h*u-o*d,t[e+2]=h*m+c*d+o*f-l*u,t[e+3]=c*m-o*u-l*f-h*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u-f*d*m;break;case"YXZ":this._x=f*c*u+h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u+f*d*m;break;case"ZXY":this._x=f*c*u-h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u-f*d*m;break;case"ZYX":this._x=f*c*u-h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u+f*d*m;break;case"YZX":this._x=f*c*u+h*d*m,this._y=h*d*u+f*c*m,this._z=h*c*m-f*d*u,this._w=h*c*u-f*d*m;break;case"XZY":this._x=f*c*u-h*d*m,this._y=h*d*u-f*c*m,this._z=h*c*m+f*d*u,this._w=h*c*u+f*d*m;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(c-l)*d,this._y=(r-h)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(c-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+h)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-h)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+c)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+h)/d,this._y=(l+c)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(le(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),c=Math.sin(h);l=Math.sin(l*h)/c,e=Math.sin(e*h)/c,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},gh=class gh{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(iu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(iu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return nc.copy(this).projectOnVector(t),this.sub(nc)}reflect(t){return this.sub(nc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(le(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};gh.prototype.isVector3=!0;var N=gh,nc=new N,iu=new ke,xh=class xh{constructor(t,e,n,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],_=s[1],M=s[4],y=s[7],b=s[2],S=s[5],x=s[8];return r[0]=a*v+o*_+l*b,r[3]=a*p+o*M+l*S,r[6]=a*g+o*y+l*x,r[1]=h*v+c*_+u*b,r[4]=h*p+c*M+u*S,r[7]=h*g+c*y+u*x,r[2]=f*v+d*_+m*b,r[5]=f*p+d*M+m*S,r[8]=f*g+d*y+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,d=h*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ic.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ic.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ic.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};xh.prototype.isMatrix3=!0;var te=xh,ic=new te,su=new te().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ru=new te().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zd(){let i={enabled:!0,workingColorSpace:Ts,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Se&&(s.r=Oi(s.r),s.g=Oi(s.g),s.b=Oi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Se&&(s.r=Qs(s.r),s.g=Qs(s.g),s.b=Qs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?Vr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ts]:{primaries:t,whitePoint:n,transfer:Vr,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:t,whitePoint:n,transfer:Se,toXYZ:su,fromXYZ:ru,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var de=Zd();function Oi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,go=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Bs===void 0&&(Bs=er("canvas")),Bs.width=t.width,Bs.height=t.height;let s=Bs.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Bs}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=er("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Oi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Oi(e[n]/255)*255):e[n]=Oi(e[n]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Jd=0,ir=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Jd++}),this.uuid=da(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(sc(s[a].image)):r.push(sc(s[a]))}else r=sc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?go.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var $d=0,rc=new N,Mn=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Mi,s=Mi,r=fn,a=Ls,o=rn,l=Cn,h=i.DEFAULT_ANISOTROPY,c=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=da(),this.name="",this.source=new ir(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Tt(0,0),this.repeat=new Tt(1,1),this.center=new Tt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(rc).x}get height(){return this.source.getSize(rc).y}get depth(){return this.source.getSize(rc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Mi:t.x=t.x<0?0:1;break;case fo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Mi:t.y=t.y<0?0:1;break;case fo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Zc;Mn.DEFAULT_ANISOTROPY=1;var vh=class vh{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=le(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(h+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,y=(d+1)/2,b=(g+1)/2,S=(c+f)/4,x=(u+v)/4,w=(m+p)/4;return M>y&&M>b?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=S/n,r=x/n):y>b?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=w/s):b<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),n=x/r,s=w/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-c)*(f-c));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(f-c)/_,this.w=Math.acos((h+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=le(this.x,t.x,e.x),this.y=le(this.y,t.y,e.y),this.z=le(this.z,t.z,e.z),this.w=le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=le(this.x,t,e),this.y=le(this.y,t,e),this.z=le(this.z,t,e),this.w=le(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(le(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vh.prototype.isVector4=!0;var be=vh,xo=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:fn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new ir(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ho=class Ho{constructor(t,e,n,s,r,a,o,l,h,c,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,f,d,m,v,p)}set(t,e,n,s,r,a,o,l,h,c,u,f,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=c,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ho().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,d=a*u,m=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=d+m*h,e[5]=f-v*h,e[9]=-o*l,e[2]=v-f*h,e[6]=m+d*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,d=l*u,m=h*c,v=h*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,d=l*u,m=h*c,v=h*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*c,e[9]=v-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,d=a*u,m=o*c,v=o*u;e[0]=l*c,e[4]=m*h-d,e[8]=f*h+v,e[1]=l*u,e[5]=v*h+f,e[9]=d*h-m,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*h,m=o*l,v=o*h;e[0]=l*c,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*h,m=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+v,e[5]=a*c,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*c,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Kd,t,Qd)}lookAt(t,e,n){let s=this.elements;return Bn.subVectors(t,e),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Ji.crossVectors(n,Bn),Ji.lengthSq()===0&&(Math.abs(n.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Ji.crossVectors(n,Bn)),Ji.normalize(),Pa.crossVectors(Bn,Ji),s[0]=Ji.x,s[4]=Pa.x,s[8]=Bn.x,s[1]=Ji.y,s[5]=Pa.y,s[9]=Bn.y,s[2]=Ji.z,s[6]=Pa.z,s[10]=Bn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],M=n[7],y=n[11],b=n[15],S=s[0],x=s[4],w=s[8],C=s[12],E=s[1],L=s[5],B=s[9],U=s[13],k=s[2],Y=s[6],Q=s[10],X=s[14],nt=s[3],K=s[7],W=s[11],st=s[15];return r[0]=a*S+o*E+l*k+h*nt,r[4]=a*x+o*L+l*Y+h*K,r[8]=a*w+o*B+l*Q+h*W,r[12]=a*C+o*U+l*X+h*st,r[1]=c*S+u*E+f*k+d*nt,r[5]=c*x+u*L+f*Y+d*K,r[9]=c*w+u*B+f*Q+d*W,r[13]=c*C+u*U+f*X+d*st,r[2]=m*S+v*E+p*k+g*nt,r[6]=m*x+v*L+p*Y+g*K,r[10]=m*w+v*B+p*Q+g*W,r[14]=m*C+v*U+p*X+g*st,r[3]=_*S+M*E+y*k+b*nt,r[7]=_*x+M*L+y*Y+b*K,r[11]=_*w+M*B+y*Q+b*W,r[15]=_*C+M*U+y*X+b*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],_=l*d-h*f,M=o*d-h*u,y=o*f-l*u,b=a*d-h*c,S=a*f-l*c,x=a*u-o*c;return e*(v*_-p*M+g*y)-n*(m*_-p*b+g*S)+s*(m*M-v*b+g*x)-r*(m*y-v*S+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],c=t[10];return e*(a*c-o*h)-n*(r*c-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=e*o-n*a,M=e*l-s*a,y=e*h-r*a,b=n*l-s*o,S=n*h-r*o,x=s*h-r*l,w=c*v-u*m,C=c*p-f*m,E=c*g-d*m,L=u*p-f*v,B=u*g-d*v,U=f*g-d*p,k=_*U-M*B+y*L+b*E-S*C+x*w;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Y=1/k;return t[0]=(o*U-l*B+h*L)*Y,t[1]=(s*B-n*U-r*L)*Y,t[2]=(v*x-p*S+g*b)*Y,t[3]=(f*S-u*x-d*b)*Y,t[4]=(l*E-a*U-h*C)*Y,t[5]=(e*U-s*E+r*C)*Y,t[6]=(p*y-m*x-g*M)*Y,t[7]=(c*x-f*y+d*M)*Y,t[8]=(a*B-o*E+h*w)*Y,t[9]=(n*E-e*B-r*w)*Y,t[10]=(m*S-v*y+g*_)*Y,t[11]=(u*y-c*S-d*_)*Y,t[12]=(o*C-a*L-l*w)*Y,t[13]=(e*L-n*C+s*w)*Y,t[14]=(v*M-m*b-p*_)*Y,t[15]=(c*b-u*M+f*_)*Y,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,d=r*c,m=r*u,v=a*c,p=a*u,g=o*u,_=l*h,M=l*c,y=l*u,b=n.x,S=n.y,x=n.z;return s[0]=(1-(v+g))*b,s[1]=(d+y)*b,s[2]=(m-M)*b,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+g))*S,s[6]=(p+_)*S,s[7]=0,s[8]=(m+M)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();r<0&&(a=-a),li.copy(this);let h=1/a,c=1/o,u=1/l;return li.elements[0]*=h,li.elements[1]*=h,li.elements[2]*=h,li.elements[4]*=c,li.elements[5]*=c,li.elements[6]*=c,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,e.setFromRotationMatrix(li),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Zn,l=!1){let h=this.elements,c=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===Zn)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===tr)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=u,h[9]=d,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Zn,l=!1){let h=this.elements,c=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===Zn)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===tr)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=u,h[9]=0,h[13]=d,h[2]=0,h[6]=0,h[10]=m,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Ho.prototype.isMatrix4=!0;var me=Ho,Os=new N,li=new me,Kd=new N(0,0,0),Qd=new N(1,1,1),Ji=new N,Pa=new N,Bn=new N,au=new me,ou=new ke,Kn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-le(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(le(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-le(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,d),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return au.makeRotationFromQuaternion(t),this.setFromRotationMatrix(au,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ou.setFromEuler(this),this.setFromQuaternion(ou,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Kn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},jd=0,lu=new N,zs=new ke,Di=new me,Ia=new N,Dr=new N,tp=new N,ep=new ke,cu=new N(1,0,0),hu=new N(0,1,0),uu=new N(0,0,1),fu={type:"added"},np={type:"removed"},ks={type:"childadded",child:null},ac={type:"childremoved",child:null},oc=!0,lc=!0,zn=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jd++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new N,e=new Kn,n=new ke,s=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new te}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=oc,this.matrixWorldAutoUpdate=lc,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.multiply(zs),this}rotateOnWorldAxis(t,e){return zs.setFromAxisAngle(t,e),this.quaternion.premultiply(zs),this}rotateX(t){return this.rotateOnAxis(cu,t)}rotateY(t){return this.rotateOnAxis(hu,t)}rotateZ(t){return this.rotateOnAxis(uu,t)}translateOnAxis(t,e){return lu.copy(t).applyQuaternion(this.quaternion),this.position.add(lu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(cu,t)}translateY(t){return this.translateOnAxis(hu,t)}translateZ(t){return this.translateOnAxis(uu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Di.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ia.copy(t):Ia.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Di.lookAt(Dr,Ia,this.up):Di.lookAt(Ia,Dr,this.up),this.quaternion.setFromRotationMatrix(Di),s&&(Di.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Di),this.quaternion.premultiply(zs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),ks.child=t,this.dispatchEvent(ks),ks.child=null):Zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(np),ac.child=t,this.dispatchEvent(ac),ac.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Di.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Di.multiply(t.parent.matrixWorld)),t.applyMatrix4(Di),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),ks.child=t,this.dispatchEvent(ks),ks.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,t,tp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,ep,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),oc=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Jn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),lc=t}};zn.DEFAULT_UP=new N(0,1,0);var $n=class extends zn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ip={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $n,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $n,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $n,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(h,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),d=.02,m=.005;h.inputState.pinching&&f>d+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=d-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ip)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new $n;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},vf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ci={h:0,s:0,l:0},ys={h:0,s:0,l:0};function cc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=un){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=qd(t,1),e=le(e,0,1),n=le(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=cc(a,r,t+1/3),this.g=cc(a,r,t),this.b=cc(a,r,t-1/3)}return de.colorSpaceToWorking(this,s),this}setStyle(t,e=un){function n(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=un){let n=vf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=un){return de.workingToColorSpace(yn.copy(this),t),Math.round(le(yn.r*255,0,255))*65536+Math.round(le(yn.g*255,0,255))*256+Math.round(le(yn.b*255,0,255))}getHexString(t=un){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.workingToColorSpace(yn.copy(this),e);let n=yn.r,s=yn.g,r=yn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=de.workingColorSpace){return de.workingToColorSpace(yn.copy(this),e),t.r=yn.r,t.g=yn.g,t.b=yn.b,t}getStyle(t=un){de.workingToColorSpace(yn.copy(this),t);let e=yn.r,n=yn.g,s=yn.b;return t!==un?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ci),this.setHSL(ci.h+t,ci.s+e,ci.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ci),t.getHSL(ys),ci.s===0&&(ci.h=ys.h),ys.s===0&&(ys.h=ci.h);let n=ec(ci.h,ys.h,e),s=ec(ci.s,ys.s,e),r=ec(ci.l,ys.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Vt;Vt.NAMES=vf;var qr=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Vt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ji=class extends zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Kn,this.environmentIntensity=1,this.environmentRotation=new Kn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hi=new N,Ni=new N,hc=new N,Ui=new N,Gs=new N,Vs=new N,du=new N,uc=new N,fc=new N,dc=new N,pc=new be,mc=new be,gc=new be,Xr=class i{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hi.subVectors(t,e),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hi.subVectors(s,e),Ni.subVectors(n,e),hc.subVectors(t,e);let a=hi.dot(hi),o=hi.dot(Ni),l=hi.dot(hc),h=Ni.dot(Ni),c=Ni.dot(hc),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(h*l-o*c)*f,m=(a*c-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Ui)===null?!1:Ui.x>=0&&Ui.y>=0&&Ui.x+Ui.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ui.x),l.addScaledVector(a,Ui.y),l.addScaledVector(o,Ui.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return pc.setScalar(0),mc.setScalar(0),gc.setScalar(0),pc.fromBufferAttribute(t,e),mc.fromBufferAttribute(t,n),gc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(pc,r.x),a.addScaledVector(mc,r.y),a.addScaledVector(gc,r.z),a}static isFrontFacing(t,e,n,s){return hi.subVectors(n,e),Ni.subVectors(t,e),hi.cross(Ni).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hi.subVectors(this.c,this.b),Ni.subVectors(this.a,this.b),hi.cross(Ni).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Gs.subVectors(s,n),Vs.subVectors(r,n),uc.subVectors(t,n);let l=Gs.dot(uc),h=Vs.dot(uc);if(l<=0&&h<=0)return e.copy(n);fc.subVectors(t,s);let c=Gs.dot(fc),u=Vs.dot(fc);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0&&l-c>0)return a=l/(l-c),e.copy(n).addScaledVector(Gs,a);dc.subVectors(t,r);let d=Gs.dot(dc),m=Vs.dot(dc);if(m>=0&&d<=m)return e.copy(r);let v=d*h-l*m;if(v<=0&&h>=0&&m<=0)return o=h/(h-m),e.copy(n).addScaledVector(Vs,o);let p=c*m-d*u;if(p<=0&&u-c>=0&&d-m>=0)return du.subVectors(r,s),o=(u-c)/(u-c+(d-m)),e.copy(s).addScaledVector(du,o);let g=1/(p+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Gs,a).addScaledVector(Vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},wi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ui.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ui.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ui.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(t.matrixWorld),this.expandByPoint(ui);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),La.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),La.copy(n.boundingBox)),La.applyMatrix4(t.matrixWorld),this.union(La)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ui),ui.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Nr),Da.subVectors(this.max,Nr),Hs.subVectors(t.a,Nr),Ws.subVectors(t.b,Nr),qs.subVectors(t.c,Nr),!xc(sp,Hs,Ws,qs,Da)))return!1;$i.subVectors(Ws,Hs),Ki.subVectors(qs,Ws),Ms.subVectors(Hs,qs);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-Ms.z,Ms.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,Ms.z,0,-Ms.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-Ms.y,Ms.x,0];return xc(e,Hs,Ws,qs,Da)?(Na.crossVectors($i,Ki),e=[Na.x,Na.y,Na.z],xc(e,Hs,Ws,qs,Da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ui).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ui).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Fi=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,La=new wi,Hs=new N,Ws=new N,qs=new N,$i=new N,Ki=new N,Ms=new N,Nr=new N,Da=new N,Na=new N,Ss=new N,sp=[1,0,0,0,1,0,0,0,1];function xc(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ss.fromArray(i,r);let o=s.x*Math.abs(Ss.x)+s.y*Math.abs(Ss.y)+s.z*Math.abs(Ss.z),l=t.dot(Ss),h=e.dot(Ss),c=n.dot(Ss);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Xe=new N,Ua=new Tt,rp=0,ze=class extends bi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:rp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=df,this.updateRanges=[],this.gpuType=Ze,this.version=0,this._normalizationScale=t!==void 0?ch(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ua.fromBufferAttribute(this,e),Ua.applyMatrix3(t),this.setXY(e,Ua.x,Ua.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Xd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.array)}};var rr=class extends ze{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ar=class extends ze{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Kt=class extends ze{constructor(t,e,n){super(new Float32Array(t),e,n)}},ap=new wi,Ur=new N,vc=new N,ts=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ur.subVectors(t,this.center);let e=Ur.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ur,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(vc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ur.copy(t.center).add(vc)),this.expandByPoint(Ur.copy(t.center).sub(vc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},op=0,Yn=new me,_c=new zn,Xs=new N,On=new wi,Fr=new wi,_i=new N,Fa=new N,Ba=new N,Ye=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?ar:rr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,n){return Yn.makeTranslation(t,e,n),this.applyMatrix4(Yn),this}scale(t,e,n){return Yn.makeScale(t,e,n),this.applyMatrix4(Yn),this}lookAt(t){return _c.lookAt(t),_c.updateMatrix(),this.applyMatrix4(_c.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Kt(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];On.setFromBufferAttribute(r),this.morphTargetsRelative?(Fa.addVectors(this.boundingBox.min,On.min),Ba.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Fa),this.boundingBox.expandByPoint(Ba)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let n=this.boundingSphere.center;if(On.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(Fa.addVectors(On.min,Fr.min),Ba.addVectors(On.max,Fr.max),On.expandByPoint(Fa),On.expandByPoint(Ba)):(On.expandByPoint(Fr.min),On.expandByPoint(Fr.max))}On.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)_i.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(_i));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)_i.fromBufferAttribute(o,h),l&&(Xs.fromBufferAttribute(t,h),_i.add(Xs)),s=Math.max(s,n.distanceToSquared(_i))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ze(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new N,l[C]=new N;let c=new N,u=new N,f=new N,d=new Tt,m=new Tt,v=new Tt,p=new N,g=new N;function _(C,E,L){h[C]=h[E]=h[L]=1,c.fromBufferAttribute(n,C),u.fromBufferAttribute(n,E),f.fromBufferAttribute(n,L),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,E),v.fromBufferAttribute(r,L),u.sub(c),f.sub(c),m.sub(d),v.sub(d);let B=1/(m.x*v.y-v.x*m.y);isFinite(B)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(B),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(B),o[C].add(p),o[E].add(p),o[L].add(p),l[C].add(g),l[E].add(g),l[L].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let C=0,E=M.length;C<E;++C){let L=M[C],B=L.start,U=L.count;for(let k=B,Y=Math.min(t.count,B+U);k<Y;k+=3)_(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let y=new N,b=new N,S=new N,x=new N;function w(C){S.fromBufferAttribute(s,C),x.copy(S);let E=o[C];y.copy(E),y.sub(S.multiplyScalar(S.dot(E))).normalize(),y.lengthSq()===0&&(Math.abs(x.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(x,y).normalize()),b.crossVectors(x,E);let B=b.dot(l[C])<0?-1:1;a.setXYZW(C,y.x,y.y,y.z,B)}for(let C=0,E=n.count;C<E;++C)h[C]&&w(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ze(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,h=new N,c=new N,u=new N;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,p),o.add(c),l.add(c),h.add(c),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)_i.fromBufferAttribute(t,e),_i.normalize(),t.setXYZ(e,_i.x,_i.y,_i.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*c;for(let g=0;g<c;g++)f[m++]=h[d++]}return new ze(f,c,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let d=h[u];c.push(d.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,d=u.length;f<d;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var yc=new N,lp=new N,cp=new te,fi=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=yc.subVectors(n,e).cross(lp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(yc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||cp.getNormalMatrix(t),s=this.coplanarPoint(yc).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},hp=0,es=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hp++}),this.uuid=da(),this.name="",this.type="Material",this.blending=xr,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Oc,this.blendDst=zc,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=js,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=io,this.stencilZFail=io,this.stencilZPass=io,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Vt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new fi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Tt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Tt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Bi=new N,Mc=new N,Oa=new N,za=new N,_o=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bi.copy(this.origin).addScaledVector(this.direction,e),Bi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Mc.copy(t).add(e).multiplyScalar(.5),Oa.copy(e).sub(t).normalize(),za.copy(this.origin).sub(Mc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Oa),o=za.dot(this.direction),l=-za.dot(Oa),h=za.lengthSq(),c=Math.abs(1-a*a),u,f,d,m;if(c>0)if(u=a*l-o,f=a*o-l,m=r*c,u>=0)if(f>=-m)if(f<=m){let v=1/c;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Mc).addScaledVector(Oa,f),d}intersectSphere(t,e){if(t.radius<0)return null;Bi.subVectors(t.center,this.origin);let n=Bi.dot(this.direction),s=Bi.dot(Bi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Bi)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,c=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,M=n.z-a.z,y=Math.abs(l),b=Math.abs(h),S=Math.abs(c),x,w,C,E,L,B,U,k,Y,Q,X,nt;if(y>=b&&y>=S?(C=l,B=u,Y=m,nt=g,l>=0?(x=h,w=c,E=f,L=d,U=v,k=p,Q=_,X=M):(x=c,w=h,E=d,L=f,U=p,k=v,Q=M,X=_)):b>=S?(C=h,B=f,Y=v,nt=_,h>=0?(x=c,w=l,E=d,L=u,U=p,k=m,Q=M,X=g):(x=l,w=c,E=u,L=d,U=m,k=p,Q=g,X=M)):(C=c,B=d,Y=p,nt=M,c>=0?(x=l,w=h,E=u,L=f,U=m,k=v,Q=g,X=_):(x=h,w=l,E=f,L=u,U=v,k=m,Q=_,X=g)),C===0)return null;let K=x/C,W=w/C,st=1/C,ut=E-K*B,Rt=L-W*B,Z=U-K*Y,pt=k-W*Y,At=Q-K*nt,rt=X-W*nt,ct=At*pt-rt*Z,Ot=ut*rt-Rt*At,ge=Z*Rt-pt*ut;if(s){if(ct<0||Ot<0||ge<0)return null}else if((ct<0||Ot<0||ge<0)&&(ct>0||Ot>0||ge>0))return null;let Bt=ct+Ot+ge;if(Bt===0)return null;let jt=st*(ct*B+Ot*Y+ge*nt);return(Bt>0?jt<0:jt>0)?null:this.at(jt/Bt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ti=class extends es{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.combine=kc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},pu=new me,bs=new _o,ka=new ts,mu=new N,Ga=new N,Va=new N,Ha=new N,gu=new N,xu=new N,vu=new N,Wa=new Tt,qa=new Tt,Xa=new Tt,Sc=new be,Ya=new be,_u=new N,Za=new N,ne=class extends zn{constructor(t=new Ye,e=new Ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ya.setScalar(0);for(let h=0,c=a.length;h<c;h++){let u=l[h];u!==0&&(Sc.fromBufferAttribute(a[h],e),o?Ya.addScaledVector(Sc,u):Ya.addScaledVector(Sc.sub(n),u))}n.add(Ya)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ka.copy(n.boundingSphere),ka.applyMatrix4(r),bs.copy(t.ray).recast(t.near),!(ka.containsPoint(bs.origin)===!1&&(bs.intersectSphere(ka,mu)===null||bs.origin.distanceToSquared(mu)>(t.far-t.near)**2))&&(pu.copy(r).invert(),bs.copy(t.ray).applyMatrix4(pu),!(n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bs)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,b=M;y<b;y+=3){let S=o.getX(y),x=o.getX(y+1),w=o.getX(y+2);s=Ja(this,g,t,n,h,c,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=o.getX(p),M=o.getX(p+1),y=o.getX(p+2);s=Ja(this,a,t,n,h,c,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=_,b=M;y<b;y+=3){let S=y,x=y+1,w=y+2;s=Ja(this,g,t,n,h,c,u,S,x,w),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=p,M=p+1,y=p+2;s=Ja(this,a,t,n,h,c,u,_,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function up(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===os,o),l===null)return null;Za.copy(o),Za.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Za);return h<e.near||h>e.far?null:{distance:h,point:Za.clone(),object:i}}function Ja(i,t,e,n,s,r,a,o,l,h){i.getVertexAttribute("position",o,Ga),i.getVertexAttribute("position",l,Va),i.getVertexAttribute("position",h,Ha);let c=up(i,t,e,n,Ga,Va,Ha,_u);if(c){let u=new N;Xr.getBarycoord(_u,Ga,Va,Ha,u),s&&(i.getVertexAttribute("uv",o,Wa),i.getVertexAttribute("uv",l,qa),i.getVertexAttribute("uv",h,Xa),c.uv=new Tt().addScaledVector(Wa,u.x).addScaledVector(qa,u.y).addScaledVector(Xa,u.z)),r&&(i.getVertexAttribute("uv1",o,Wa),i.getVertexAttribute("uv1",l,qa),i.getVertexAttribute("uv1",h,Xa),c.uv1=new Tt().addScaledVector(Wa,u.x).addScaledVector(qa,u.y).addScaledVector(Xa,u.z)),a&&(i.getVertexAttribute("normal",o,gu),i.getVertexAttribute("normal",l,xu),i.getVertexAttribute("normal",h,vu),c.normal=new N().addScaledVector(gu,u.x).addScaledVector(xu,u.y).addScaledVector(vu,u.z),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new N,materialIndex:0};Xr.getNormal(Ga,Va,Ha,f.normal),c.face=f,c.barycoord=u}return c}var Ai=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Fe,c=Fe,u,f){super(null,a,o,l,h,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class extends ze{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ys=new me,yu=new me,$a=[],Mu=new wi,fp=new me,Br=new ne,Or=new ts,ns=class extends ne{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Sn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,fp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Mu.copy(t.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Mu)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ys),Or.copy(t.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(Or)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Br.geometry=this.geometry,Br.material=this.material,Br.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Or.copy(this.boundingSphere),Or.applyMatrix4(n),t.ray.intersectsSphere(Or)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ys),yu.multiplyMatrices(n,Ys),Br.matrixWorld=yu,Br.raycast(t,$a);for(let a=0,o=$a.length;a<o;a++){let l=$a[a];l.instanceId=r,l.object=this,e.push(l)}$a.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Sn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ai(new Float32Array(s*this.count),s,this.count,Zo,Ze));let r=this.morphTexture.source.data.data,a=0;for(let h=0;h<n.length;h++)a+=n[h];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ws=new ts,dp=new Tt(.5,.5),Ka=new N,is=class{constructor(t=new fi,e=new fi,n=new fi,s=new fi,r=new fi,a=new fi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Zn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],c=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],M=r[13],y=r[14],b=r[15];if(s[0].setComponents(h-a,d-c,g-m,b-_).normalize(),s[1].setComponents(h+a,d+c,g+m,b+_).normalize(),s[2].setComponents(h+o,d+u,g+v,b+M).normalize(),s[3].setComponents(h-o,d-u,g-v,b-M).normalize(),n)s[4].setComponents(l,f,p,y).normalize(),s[5].setComponents(h-l,d-f,g-p,b-y).normalize();else if(s[4].setComponents(h-l,d-f,g-p,b-y).normalize(),e===Zn)s[5].setComponents(h+l,d+f,g+p,b+y).normalize();else if(e===tr)s[5].setComponents(l,f,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(t){ws.center.set(0,0,0);let e=dp.distanceTo(t.center);return ws.radius=.7071067811865476+e,ws.applyMatrix4(t.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ka.x=s.normal.x>0?t.max.x:t.min.x,Ka.y=s.normal.y>0?t.max.y:t.min.y,Ka.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ka)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Su=new me,yo=class i{constructor(){this.coordinateSystem=Zn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Su.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new is),n[s].setFromProjectionMatrix(Su,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new is),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Yr=class extends Mn{constructor(t=[],e=Gi,n,s,r,a,o,l,h,c){super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qn=class extends Mn{constructor(t,e,n,s,r,a,o,l,h){super(t,e,n,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ki=class extends Mn{constructor(t,e,n=pi,s,r,a,o=Fe,l=Fe,h,c=Si,u=1){if(c!==Si&&c!==Ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ir(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zr=class extends ki{constructor(t,e=pi,n=Gi,s,r,a=Fe,o=Fe,l,h=Si){let c={width:t,height:t,depth:1},u=[c,c,c,c,c,c];super(t,t,e,n,s,r,a,o,l,h),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Jr=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},di=class i extends Ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Kt(h,3)),this.setAttribute("normal",new Kt(c,3)),this.setAttribute("uv",new Kt(u,2));function m(v,p,g,_,M,y,b,S,x,w,C){let E=y/x,L=b/w,B=y/2,U=b/2,k=S/2,Y=x+1,Q=w+1,X=0,nt=0,K=new N;for(let W=0;W<Q;W++){let st=W*L-U;for(let ut=0;ut<Y;ut++){let Rt=ut*E-B;K[v]=Rt*_,K[p]=st*M,K[g]=k,h.push(K.x,K.y,K.z),K[v]=0,K[p]=0,K[g]=S>0?1:-1,c.push(K.x,K.y,K.z),u.push(ut/x),u.push(1-W/w),X+=1}}for(let W=0;W<w;W++)for(let st=0;st<x;st++){let ut=f+st+Y*W,Rt=f+st+Y*(W+1),Z=f+(st+1)+Y*(W+1),pt=f+(st+1)+Y*W;l.push(ut,Rt,pt),l.push(Rt,Z,pt),nt+=6}o.addGroup(d,nt,C),d+=nt,f+=X}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},or=class i extends Ye{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],h=[],c=e/2,u=Math.PI/2*t,f=e,d=2*u+f,m=n*2+r,v=s+1,p=new N,g=new N;for(let _=0;_<=m;_++){let M=0,y=0,b=0,S=0;if(_<=n){let C=_/n,E=C*Math.PI/2;y=-c-t*Math.cos(E),b=t*Math.sin(E),S=-t*Math.cos(E),M=C*u}else if(_<=n+r){let C=(_-n)/r;y=-c+C*e,b=t,S=0,M=u+C*f}else{let C=(_-n-r)/n,E=C*Math.PI/2;y=c+t*Math.sin(E),b=t*Math.cos(E),S=t*Math.sin(E),M=u+f+C*u}let x=Math.max(0,Math.min(1,M/d)),w=0;_===0?w=-.5/s:_===m&&(w=.5/s);for(let C=0;C<=s;C++){let E=C/s,L=E*Math.PI*2,B=Math.sin(L),U=Math.cos(L);g.x=-b*U,g.y=y,g.z=b*B,o.push(g.x,g.y,g.z),p.set(-b*U,S,b*B),p.normalize(),l.push(p.x,p.y,p.z),h.push(E+w,x)}if(_>0){let C=(_-1)*v;for(let E=0;E<s;E++){let L=C+E,B=C+E+1,U=_*v+E,k=_*v+E+1;a.push(L,B,U),a.push(B,k,U)}}}this.setIndex(a),this.setAttribute("position",new Kt(o,3)),this.setAttribute("normal",new Kt(l,3)),this.setAttribute("uv",new Kt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},lr=class i extends Ye{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],h=new N,c=new Tt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=e;u++,f+=3){let d=n+u/e*s;h.x=t*Math.cos(d),h.y=t*Math.sin(d),a.push(h.x,h.y,h.z),o.push(0,0,1),c.x=(a[f]/t+1)/2,c.y=(a[f+1]/t+1)/2,l.push(c.x,c.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("normal",new Kt(o,3)),this.setAttribute("uv",new Kt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},cr=class i extends Ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],d=[],m=0,v=[],p=n/2,g=0;_(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(c),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function _(){let y=new N,b=new N,S=0,x=(e-t)/n;for(let w=0;w<=r;w++){let C=[],E=w/r,L=E*(e-t)+t;for(let B=0;B<=s;B++){let U=B/s,k=U*l+o,Y=Math.sin(k),Q=Math.cos(k);b.x=L*Y,b.y=-E*n+p,b.z=L*Q,u.push(b.x,b.y,b.z),y.set(Y,x,Q).normalize(),f.push(y.x,y.y,y.z),d.push(U,1-E),C.push(m++)}v.push(C)}for(let w=0;w<s;w++)for(let C=0;C<r;C++){let E=v[C][w],L=v[C+1][w],B=v[C+1][w+1],U=v[C][w+1];(t>0||C!==0)&&(c.push(E,L,U),S+=3),(e>0||C!==r-1)&&(c.push(L,B,U),S+=3)}h.addGroup(g,S,0),g+=S}function M(y){let b=m,S=new Tt,x=new N,w=0,C=y===!0?t:e,E=y===!0?1:-1;for(let B=1;B<=s;B++)u.push(0,p*E,0),f.push(0,E,0),d.push(.5,.5),m++;let L=m;for(let B=0;B<=s;B++){let k=B/s*l+o,Y=Math.cos(k),Q=Math.sin(k);x.x=C*Q,x.y=p*E,x.z=C*Y,u.push(x.x,x.y,x.z),f.push(0,E,0),S.x=Y*.5+.5,S.y=Q*.5*E+.5,d.push(S.x,S.y),m++}for(let B=0;B<s;B++){let U=b+B,k=L+B;y===!0?c.push(k,k+1,U):c.push(k+1,k,U),w+=3}h.addGroup(g,w,y===!0?1:2),g+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var $r=class i extends Ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Kt(r,3)),this.setAttribute("normal",new Kt(r.slice(),3)),this.setAttribute("uv",new Kt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let M=new N,y=new N,b=new N;for(let S=0;S<e.length;S+=3)d(e[S+0],M),d(e[S+1],y),d(e[S+2],b),l(M,y,b,_)}function l(_,M,y,b){let S=b+1,x=[];for(let w=0;w<=S;w++){x[w]=[];let C=_.clone().lerp(y,w/S),E=M.clone().lerp(y,w/S),L=S-w;for(let B=0;B<=L;B++)B===0&&w===S?x[w][B]=C:x[w][B]=C.clone().lerp(E,B/L)}for(let w=0;w<S;w++)for(let C=0;C<2*(S-w)-1;C++){let E=Math.floor(C/2);C%2===0?(f(x[w][E+1]),f(x[w+1][E]),f(x[w][E])):(f(x[w][E+1]),f(x[w+1][E+1]),f(x[w+1][E]))}}function h(_){let M=new N;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(_),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function c(){let _=new N;for(let M=0;M<r.length;M+=3){_.x=r[M+0],_.y=r[M+1],_.z=r[M+2];let y=p(_)/2/Math.PI+.5,b=g(_)/Math.PI+.5;a.push(y,1-b)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let M=a[_+0],y=a[_+2],b=a[_+4],S=Math.max(M,y,b),x=Math.min(M,y,b);S>.9&&x<.1&&(M<.2&&(a[_+0]+=1),y<.2&&(a[_+2]+=1),b<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,M){let y=_*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function m(){let _=new N,M=new N,y=new N,b=new N,S=new Tt,x=new Tt,w=new Tt;for(let C=0,E=0;C<r.length;C+=9,E+=6){_.set(r[C+0],r[C+1],r[C+2]),M.set(r[C+3],r[C+4],r[C+5]),y.set(r[C+6],r[C+7],r[C+8]),S.set(a[E+0],a[E+1]),x.set(a[E+2],a[E+3]),w.set(a[E+4],a[E+5]),b.copy(_).add(M).add(y).divideScalar(3);let L=p(b);v(S,E+0,_,L),v(x,E+2,M,L),v(w,E+4,y,L)}}function v(_,M,y,b){b<0&&_.x===1&&(a[M]=_.x-1),y.x===0&&y.z===0&&(a[M]=b/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var jn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,h;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),h=n[s]-a,h<0)o=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let c=n[s],f=n[s+1]-c,d=(a-c)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Tt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new N,s=[],r=[],a=[],o=new N,l=new me;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let h=Number.MAX_VALUE,c=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);c<=h&&(h=c,n.set(1,0,0)),u<=h&&(h=u,n.set(0,1,0)),f<=h&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Kr=class extends jn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Tt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),h=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let c=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=h-this.aY;l=f*c-d*u+this.aX,h=f*u+d*c+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Mo=class extends Kr{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,h){s(a,o,h*(o-r),h*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,h,c,u){let f=(a-r)/h-(o-r)/(h+c)+(o-a)/c,d=(o-a)/c-(l-a)/(c+u)+(l-o)/u;f*=c,d*=c,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var bu=new N,wu=new N,bc=new hh,wc=new hh,Tc=new hh,hr=class extends jn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new N){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let h,c;this.closed||o>0?h=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),h=wu);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?c=s[(o+2)%r]:(bu.subVectors(s[r-1],s[r-2]).add(s[r-1]),c=bu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(h.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(c),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),bc.initNonuniformCatmullRom(h.x,u.x,f.x,c.x,m,v,p),wc.initNonuniformCatmullRom(h.y,u.y,f.y,c.y,m,v,p),Tc.initNonuniformCatmullRom(h.z,u.z,f.z,c.z,m,v,p)}else this.curveType==="catmullrom"&&(bc.initCatmullRom(h.x,u.x,f.x,c.x,this.tension),wc.initCatmullRom(h.y,u.y,f.y,c.y,this.tension),Tc.initCatmullRom(h.z,u.z,f.z,c.z,this.tension));return n.set(bc.calc(l),wc.calc(l),Tc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Tu(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function pp(i,t){let e=1-i;return e*e*t}function mp(i,t){return 2*(1-i)*i*t}function gp(i,t){return i*i*t}function zr(i,t,e,n){return pp(i,t)+mp(i,e)+gp(i,n)}function xp(i,t){let e=1-i;return e*e*e*t}function vp(i,t){let e=1-i;return 3*e*e*i*t}function _p(i,t){return 3*(1-i)*i*i*t}function yp(i,t){return i*i*i*t}function kr(i,t,e,n,s){return xp(i,t)+vp(i,e)+_p(i,n)+yp(i,s)}var So=class extends jn{constructor(t=new Tt,e=new Tt,n=new Tt,s=new Tt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},bo=class extends jn{constructor(t=new N,e=new N,n=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(kr(t,s.x,r.x,a.x,o.x),kr(t,s.y,r.y,a.y,o.y),kr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends jn{constructor(t=new Tt,e=new Tt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Tt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Tt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends jn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends jn{constructor(t=new Tt,e=new Tt,n=new Tt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Tt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qr=class extends jn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(zr(t,s.x,r.x,a.x),zr(t,s.y,r.y,a.y),zr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends jn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Tt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],h=s[a],c=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Tu(o,l.x,h.x,c.x,u.x),Tu(o,l.y,h.y,c.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Tt().fromArray(s))}return this}},Mp=Object.freeze({__proto__:null,ArcCurve:Mo,CatmullRomCurve3:hr,CubicBezierCurve:So,CubicBezierCurve3:bo,EllipseCurve:Kr,LineCurve:wo,LineCurve3:To,QuadraticBezierCurve:Ao,QuadraticBezierCurve3:Qr,SplineCurve:Eo});var jr=class i extends $r{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},ta=class i extends Ye{constructor(t=[new Tt(0,-.5),new Tt(.5,0),new Tt(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=le(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],h=[],c=1/e,u=new N,f=new Tt,d=new N,m=new N,v=new N,p=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,d.x=g*1,d.y=-p,d.z=g*0,m.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(m)}for(let _=0;_<=e;_++){let M=n+_*c*s,y=Math.sin(M),b=Math.cos(M);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*y,u.y=t[S].y,u.z=t[S].x*b,a.push(u.x,u.y,u.z),f.x=_/e,f.y=S/(t.length-1),o.push(f.x,f.y);let x=l[3*S+0]*y,w=l[3*S+1],C=l[3*S+0]*b;h.push(x,w,C)}}for(let _=0;_<e;_++)for(let M=0;M<t.length-1;M++){let y=M+_*t.length,b=y,S=y+t.length,x=y+t.length+1,w=y+1;r.push(b,S,w),r.push(x,w,S)}this.setIndex(r),this.setAttribute("position",new Kt(a,3)),this.setAttribute("uv",new Kt(o,2)),this.setAttribute("normal",new Kt(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var ti=class i extends Ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,f=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<c;g++){let _=g*f-a;for(let M=0;M<h;M++){let y=M*u-r;m.push(y,-_,0),v.push(0,0,1),p.push(M/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let M=_+h*g,y=_+h*(g+1),b=_+1+h*(g+1),S=_+1+h*g;d.push(M,y,S),d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var ur=class i extends Ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new N,f=new N,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let _=[],M=g/n,y=a+M*o,b=t*Math.cos(y),S=Math.sqrt(t*t-b*b),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let C=w/e,E=s+C*r;u.x=-S*Math.cos(E),u.y=b,u.z=S*Math.sin(E),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(C+x,1-M),_.push(h++)}c.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let M=c[g][_+1],y=c[g][_],b=c[g+1][_],S=c[g+1][_+1];(g!==0||a>0)&&d.push(M,y,S),(g!==n-1||l<Math.PI)&&d.push(y,b,S)}this.setIndex(d),this.setAttribute("position",new Kt(m,3)),this.setAttribute("normal",new Kt(v,3)),this.setAttribute("uv",new Kt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},ea=class i extends $r{constructor(t=1,e=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],s=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,s,t,e),this.type="TetrahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var na=class i extends Ye{constructor(t=new Qr(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,h=new Tt,c=new N,u=[],f=[],d=[],m=[];v(),this.setIndex(m),this.setAttribute("position",new Kt(u,3)),this.setAttribute("normal",new Kt(f,3)),this.setAttribute("uv",new Kt(d,2));function v(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),_(),g()}function p(M){c=t.getPointAt(M/e,c);let y=a.normals[M],b=a.binormals[M];for(let S=0;S<=s;S++){let x=S/s*Math.PI*2,w=Math.sin(x),C=-Math.cos(x);l.x=C*y.x+w*b.x,l.y=C*y.y+w*b.y,l.z=C*y.z+w*b.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=c.x+n*l.x,o.y=c.y+n*l.y,o.z=c.z+n*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let b=(s+1)*(M-1)+(y-1),S=(s+1)*M+(y-1),x=(s+1)*M+y,w=(s+1)*(M-1)+y;m.push(b,S,w),m.push(S,x,w)}}function _(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)h.x=M/e,h.y=y/s,d.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Mp[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Ns(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Au(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Au(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function bn(i){let t={};for(let e=0;e<i.length;e++){let n=Ns(i[e]);for(let s in n)t[s]=n[s]}return t}function Au(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Sp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}var _f={clone:Ns,merge:bn},bp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,wp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,En=class extends es{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bp,this.fragmentShader=wp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ns(t.uniforms),this.uniformsGroups=Sp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Vt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Tt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new N().fromArray(s.value);break;case"v4":this.uniforms[n].value=new be().fromArray(s.value);break;case"m3":this.uniforms[n].value=new te().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ro=class extends En{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},dn=class extends es{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Vt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rl,this.normalScale=new Tt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Kn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ia=class extends dn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Tt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Vt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Vt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Vt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return le(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var fr=class extends es{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends es{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Zs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Po=class extends ss{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Rc,endingEnd:Rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:r=t,o=2*e-n;break;case Pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=t,l=2*n-e;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,M=(-1-d)*p+(1.5+d)*v+.5*m,y=d*p-d*v;for(let b=0;b!==o;++b)r[b]=g*a[c+b]+_*a[h+b]+M*a[l+b]+y*a[u+b];return r}},Io=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},Lo=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Do=class extends ss{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this.inTangents,u=this.outTangents;if(!c||!u){let m=(n-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[h+p]*v+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[h+m],p=a[l+m],g=d*f+m*2,_=u[g],M=u[g+1],y=t*f+m*2,b=c[y],S=c[y+1],x=Ap(n,e,_,b,s);r[m]=yf(x,v,M,S,p)}return r}};function yf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Tp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Ap(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=yf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Tp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var kn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Zs(e,this.TimeBufferType),this.values=Zs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Zs(t.times,Array),values:Zs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Qa(t.settings)&&(n.settings={inTangents:Zs(t.settings.inTangents,Array),outTangents:Zs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Io(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Po(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Do(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Gr:e=this.InterpolantFactoryMethodDiscrete;break;case po:e=this.InterpolantFactoryMethodLinear;break;case no:e=this.InterpolantFactoryMethodSmooth;break;case Ec:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Jt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Gr;case this.InterpolantFactoryMethodLinear:return po;case this.InterpolantFactoryMethodSmooth:return no;case this.InterpolantFactoryMethodBezier:return Ec}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Qa(this.settings)&&(Eu(this.settings.inTangents,t),Eu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Qa(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Wd(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){Zt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===no,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Qa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Eu(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}kn.prototype.ValueTypeName="";kn.prototype.TimeBufferType=Float32Array;kn.prototype.ValueBufferType=Float32Array;kn.prototype.DefaultInterpolation=po;var rs=class extends kn{constructor(t,e,n){super(t,e,n)}};rs.prototype.ValueTypeName="bool";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Gr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var No=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};No.prototype.ValueTypeName="color";var Uo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Uo.prototype.ValueTypeName="number";var Fo=class extends ss{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)ke.slerpFlat(r,0,a,h-o,a,h,l);return r}},sa=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Fo(this.times,this.values,this.getValueSize(),t)}};sa.prototype.ValueTypeName="quaternion";sa.prototype.InterpolantFactoryMethodSmooth=void 0;var as=class extends kn{constructor(t,e,n){super(t,e,n)}};as.prototype.ValueTypeName="string";as.prototype.ValueBufferType=Array;as.prototype.DefaultInterpolation=Gr;as.prototype.InterpolantFactoryMethodLinear=void 0;as.prototype.InterpolantFactoryMethodSmooth=void 0;var Bo=class extends kn{constructor(t,e,n,s){super(t,e,n,s)}};Bo.prototype.ValueTypeName="vector";var so={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Cu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Cu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var Oo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let d=h[u],m=h[u+1];if(d.global&&(d.lastIndex=0),d.test(c))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Mf=new Oo,dr=class{constructor(t){this.manager=t!==void 0?t:Mf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};dr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Js=new WeakMap,zo=class extends dr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=so.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Js.get(a);u===void 0&&(u=[],Js.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=er("img");function l(){c(),e&&e(this);let u=Js.get(this)||[];for(let f=0;f<u.length;f++){let d=u[f];d.onLoad&&d.onLoad(this)}Js.delete(this),r.manager.itemEnd(t)}function h(u){c(),s&&s(u),so.remove(`image:${t}`);let f=Js.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onError&&m.onError(u)}Js.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function c(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),so.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var pr=class extends dr{constructor(t){super(t)}load(t,e,n,s){let r=new Mn,a=new zo(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},ko=class extends zn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Ac=new me,Pu=new N,Iu=new N,Go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Tt(512,512),this.mapType=Cn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new is,this._frameExtents=new Tt(1,1),this._viewportCount=1,this._viewports=[new be(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pu),Iu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Iu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Ac.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Ac,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===tr||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+h,0,0,.5,.5,0,0,0,1),e.multiply(Ac)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ja=new N,to=new ke,yi=new N,ra=class extends zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ja,to,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,to,yi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ja,to,yi),yi.x===1&&yi.y===1&&yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,to,yi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Qi=new N,Lu=new Tt,Du=new Tt,An=class extends ra{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=mo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mo*2*Math.atan(Math.tan(tc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Qi.x,Qi.y).multiplyScalar(-t/Qi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var As=class extends ra{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ic=class extends Go{constructor(){super(new As(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Es=class extends ko{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(zn.DEFAULT_UP),this.updateMatrix(),this.target=new zn,this.shadow=new Ic}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ei=class extends Ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var $s=-90,Ks=1,mr=class extends zn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An($s,Ks,t,e);s.layers=this.layers,this.add(s);let r=new An($s,Ks,t,e);r.layers=this.layers,this.add(r);let a=new An($s,Ks,t,e);a.layers=this.layers,this.add(a);let o=new An($s,Ks,t,e);o.layers=this.layers,this.add(o);let l=new An($s,Ks,t,e);l.layers=this.layers,this.add(l);let h=new An($s,Ks,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Vo=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fh="\\[\\]\\.:\\/",Ep=new RegExp("["+fh+"]","g"),dh="[^"+fh+"]",Rp="[^"+fh.replace("\\.","")+"]",Cp=/((?:WC+[\/:])*)/.source.replace("WC",dh),Pp=/(WCOD+)?/.source.replace("WCOD",Rp),Ip=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dh),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dh),Dp=new RegExp("^"+Cp+Pp+Ip+Lp+"$"),Np=["material","materials","bones","map"],eo=["__proto__","constructor","prototype"],Lc=class{constructor(t,e,n){let s=n||Le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Le=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ep,"")}static parseTrackName(t){let e=Dp.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Np.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(eo.includes(n)||eo.includes(e.objectIndex)||eo.includes(s)||eo.includes(r)){Zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){Zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;Zt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Le.Composite=Lc;Le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Le.prototype.GetterByBindingType=[Le.prototype._getValue_direct,Le.prototype._getValue_array,Le.prototype._getValue_arrayElement,Le.prototype._getValue_toArray];Le.prototype.SetterByBindingTypeAndVersioning=[[Le.prototype._setValue_direct,Le.prototype._setValue_direct_setNeedsUpdate,Le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_array,Le.prototype._setValue_array_setNeedsUpdate,Le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_arrayElement,Le.prototype._setValue_arrayElement_setNeedsUpdate,Le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Le.prototype._setValue_fromArray,Le.prototype._setValue_fromArray_setNeedsUpdate,Le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var T_=new Float32Array(1);var _h=class _h{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};_h.prototype.isMatrix2=!0;var Dc=_h;function ph(i,t,e,n){let s=Up(n);switch(e){case th:return i*t;case Zo:return i*t/s.components*s.byteLength;case Jo:return i*t/s.components*s.byteLength;case cs:return i*t*2/s.components*s.byteLength;case $o:return i*t*2/s.components*s.byteLength;case eh:return i*t*3/s.components*s.byteLength;case rn:return i*t*4/s.components*s.byteLength;case Ko:return i*t*4/s.components*s.byteLength;case oa:case la:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ca:case ha:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jo:case el:return Math.max(i,16)*Math.max(t,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(t,8)/2;case nl:case il:case rl:case al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case sl:case ua:case ol:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ll:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case cl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ul:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case dl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case pl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ml:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case gl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case xl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case _l:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ml:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Sl:case bl:case wl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Tl:case Al:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case El:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Up(i){switch(i){case Cn:case $c:return{byteLength:1,components:1};case vr:case Kc:case Pn:return{byteLength:2,components:1};case Xo:case Yo:return{byteLength:2,components:4};case pi:case qo:case Ze:return{byteLength:4,components:1};case Qc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Hf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Hp(i){let t=new WeakMap;function e(l,h){let c=l.array,u=l.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(h,d),i.bufferData(h,c,u),l.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,h,c){let u=h.array,f=h.updateRanges;if(i.bindBuffer(c,l),f.length===0)i.bufferSubData(c,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],p=f[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let p=f[m];i.bufferSubData(c,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,h));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,h),c.version=l.version}}return{get:r,remove:a,update:o}}var Wp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qp=`#ifdef USE_ALPHAHASH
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
#endif`,Xp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$p=`#ifdef USE_AOMAP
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
#endif`,Kp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qp=`#ifdef USE_BATCHING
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
#endif`,jp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,em=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,im=`#ifdef USE_IRIDESCENCE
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
#endif`,sm=`#ifdef USE_BUMPMAP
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
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,dm=`#define PI 3.141592653589793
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
} // validated`,pm=`vec3 transformedNormal = objectNormal;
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
#endif`,mm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_m="gl_FragColor = linearToOutputTexel( gl_FragColor );",ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Mm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,bm=`#ifdef USE_ENVMAP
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
#endif`,wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tm=`#ifdef USE_ENVMAP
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
#endif`,Am=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Em=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Pm=`#ifdef USE_GRADIENTMAP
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
}`,Im=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Dm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Um=`#ifdef USE_ANISOTROPY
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
#endif`,Fm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Om=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,km=`PhysicalMaterial material;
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
#endif`,Gm=`uniform sampler2D dfgLUT;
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
}`,Vm=`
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
#endif`,Hm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Wm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Xm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ym=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Zm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$m=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Km=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,t0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,e0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,n0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,i0=`#if defined( USE_MORPHCOLORS )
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
#endif`,s0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,r0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,c0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,d0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,p0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,m0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,g0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,M0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,S0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,b0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,w0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,E0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,R0=`float getShadowMask() {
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
}`,C0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,P0=`#ifdef USE_SKINNING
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
#endif`,I0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,D0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,U0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,F0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,O0=`#ifdef USE_TRANSMISSION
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
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,H0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,W0=`uniform sampler2D t2D;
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
}`,q0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,X0=`uniform float backgroundBlurriness;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Z0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`#include <common>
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
}`,$0=`#if DEPTH_PACKING == 3200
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
}`,K0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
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
}`,j0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,eg=`uniform float scale;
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
}`,ng=`uniform vec3 diffuse;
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
}`,ig=`#include <common>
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
}`,sg=`uniform vec3 diffuse;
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
}`,rg=`#define LAMBERT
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
}`,ag=`#define LAMBERT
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
}`,og=`#define MATCAP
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
}`,lg=`#define MATCAP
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
}`,cg=`#define NORMAL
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
}`,hg=`#define NORMAL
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
}`,ug=`#define PHONG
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
}`,fg=`#define PHONG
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
}`,dg=`#define STANDARD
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
}`,pg=`#define STANDARD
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
}`,mg=`#define TOON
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
}`,gg=`#define TOON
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
}`,xg=`uniform float size;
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
}`,vg=`uniform vec3 diffuse;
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
}`,_g=`#include <common>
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
}`,yg=`uniform vec3 color;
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
}`,Mg=`uniform float rotation;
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
}`,Sg=`uniform vec3 diffuse;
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
}`,re={alphahash_fragment:Wp,alphahash_pars_fragment:qp,alphamap_fragment:Xp,alphamap_pars_fragment:Yp,alphatest_fragment:Zp,alphatest_pars_fragment:Jp,aomap_fragment:$p,aomap_pars_fragment:Kp,batching_pars_vertex:Qp,batching_vertex:jp,begin_vertex:tm,beginnormal_vertex:em,bsdfs:nm,iridescence_fragment:im,bumpmap_pars_fragment:sm,clipping_planes_fragment:rm,clipping_planes_pars_fragment:am,clipping_planes_pars_vertex:om,clipping_planes_vertex:lm,color_fragment:cm,color_pars_fragment:hm,color_pars_vertex:um,color_vertex:fm,common:dm,defaultnormal_vertex:pm,displacementmap_pars_vertex:mm,displacementmap_vertex:gm,emissivemap_fragment:xm,emissivemap_pars_fragment:vm,colorspace_fragment:_m,colorspace_pars_fragment:ym,envmap_fragment:Mm,envmap_common_pars_fragment:Sm,envmap_pars_fragment:bm,envmap_pars_vertex:wm,envmap_physical_pars_fragment:Um,envmap_vertex:Tm,fog_vertex:Am,fog_pars_vertex:Em,fog_fragment:Rm,fog_pars_fragment:Cm,gradientmap_pars_fragment:Pm,lightmap_pars_fragment:Im,lights_lambert_fragment:Lm,lights_lambert_pars_fragment:Dm,lights_pars_begin:Nm,lights_toon_fragment:Fm,lights_toon_pars_fragment:Bm,lights_phong_fragment:Om,lights_phong_pars_fragment:zm,lights_physical_fragment:km,lights_physical_pars_fragment:Gm,lights_fragment_begin:Vm,lights_fragment_maps:Hm,lights_fragment_end:Wm,lightprobes_pars_fragment:qm,logdepthbuf_fragment:Xm,logdepthbuf_pars_fragment:Ym,logdepthbuf_pars_vertex:Zm,logdepthbuf_vertex:Jm,map_fragment:$m,map_pars_fragment:Km,map_particle_fragment:Qm,map_particle_pars_fragment:jm,metalnessmap_fragment:t0,metalnessmap_pars_fragment:e0,morphinstance_vertex:n0,morphcolor_vertex:i0,morphnormal_vertex:s0,morphtarget_pars_vertex:r0,morphtarget_vertex:a0,normal_fragment_begin:o0,normal_fragment_maps:l0,normal_pars_fragment:c0,normal_pars_vertex:h0,normal_vertex:u0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:d0,clearcoat_normal_fragment_maps:p0,clearcoat_pars_fragment:m0,iridescence_pars_fragment:g0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:_0,project_vertex:y0,dithering_fragment:M0,dithering_pars_fragment:S0,roughnessmap_fragment:b0,roughnessmap_pars_fragment:w0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:E0,shadowmask_pars_fragment:R0,skinbase_vertex:C0,skinning_pars_vertex:P0,skinning_vertex:I0,skinnormal_vertex:L0,specularmap_fragment:D0,specularmap_pars_fragment:N0,tonemapping_fragment:U0,tonemapping_pars_fragment:F0,transmission_fragment:B0,transmission_pars_fragment:O0,uv_pars_fragment:z0,uv_pars_vertex:k0,uv_vertex:G0,worldpos_vertex:V0,background_vert:H0,background_frag:W0,backgroundCube_vert:q0,backgroundCube_frag:X0,cube_vert:Y0,cube_frag:Z0,depth_vert:J0,depth_frag:$0,distance_vert:K0,distance_frag:Q0,equirect_vert:j0,equirect_frag:tg,linedashed_vert:eg,linedashed_frag:ng,meshbasic_vert:ig,meshbasic_frag:sg,meshlambert_vert:rg,meshlambert_frag:ag,meshmatcap_vert:og,meshmatcap_frag:lg,meshnormal_vert:cg,meshnormal_frag:hg,meshphong_vert:ug,meshphong_frag:fg,meshphysical_vert:dg,meshphysical_frag:pg,meshtoon_vert:mg,meshtoon_frag:gg,points_vert:xg,points_frag:vg,shadow_vert:_g,shadow_frag:yg,sprite_vert:Mg,sprite_frag:Sg},ga=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new di(5,5,5),r=new En({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Cs});r.uniforms.tEquirect.value=e;let a=new ne(s,r),o=e.minFilter;return e.minFilter===Ls&&(e.minFilter=fn),new mr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ll=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new mr(1,10,null),this._boxMesh=new ne(new di(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===Gi||t.mapping===ls?(this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Dl(i,t,e){return new ga(i,{minFilter:Ls,generateMipmaps:t,type:Pn,colorSpace:Ts,depthBuffer:e})}function Mr(i,t,e){return new En({name:i,uniforms:t,vertexShader:re.cube_vert,fragmentShader:e,side:pn,blending:Cs,depthTest:!1,depthWrite:!1})}function Sf(i){return Mr(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bf(i){return Mr(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var bg=256,wf=256,wg=512,Sh=class{constructor(t){this._cubeMapGenerator=new Ll(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Cl(6/r),16),bg),o=Math.min(2*a,wf),l=2/o,h=2/a,c=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Dl(a,!1,!1),n.texture.minFilter=fn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Tg());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(c*c),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Gi||t.mapping===ls?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Cl(s),wf),wg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Dl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Tg(){return Mr("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var bt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new Tt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Tt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},Ci={basic:{uniforms:bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.fog]),vertexShader:re.meshbasic_vert,fragmentShader:re.meshbasic_frag},lambert:{uniforms:bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},envMapIntensity:{value:1}}]),vertexShader:re.meshlambert_vert,fragmentShader:re.meshlambert_frag},phong:{uniforms:bn([bt.common,bt.specularmap,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:re.meshphong_vert,fragmentShader:re.meshphong_frag},standard:{uniforms:bn([bt.common,bt.envmap,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.roughnessmap,bt.metalnessmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag},toon:{uniforms:bn([bt.common,bt.aomap,bt.lightmap,bt.emissivemap,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.gradientmap,bt.fog,bt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:re.meshtoon_vert,fragmentShader:re.meshtoon_frag},matcap:{uniforms:bn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,bt.fog,{matcap:{value:null}}]),vertexShader:re.meshmatcap_vert,fragmentShader:re.meshmatcap_frag},points:{uniforms:bn([bt.points,bt.fog]),vertexShader:re.points_vert,fragmentShader:re.points_frag},dashed:{uniforms:bn([bt.common,bt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:re.linedashed_vert,fragmentShader:re.linedashed_frag},depth:{uniforms:bn([bt.common,bt.displacementmap]),vertexShader:re.depth_vert,fragmentShader:re.depth_frag},normal:{uniforms:bn([bt.common,bt.bumpmap,bt.normalmap,bt.displacementmap,{opacity:{value:1}}]),vertexShader:re.meshnormal_vert,fragmentShader:re.meshnormal_frag},sprite:{uniforms:bn([bt.sprite,bt.fog]),vertexShader:re.sprite_vert,fragmentShader:re.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:re.background_vert,fragmentShader:re.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:re.backgroundCube_vert,fragmentShader:re.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:re.cube_vert,fragmentShader:re.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:re.equirect_vert,fragmentShader:re.equirect_frag},distance:{uniforms:bn([bt.common,bt.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:re.distance_vert,fragmentShader:re.distance_frag},shadow:{uniforms:bn([bt.lights,bt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:re.shadow_vert,fragmentShader:re.shadow_frag}};Ci.physical={uniforms:bn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new Tt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new te},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new Tt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new Tt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:re.meshphysical_vert,fragmentShader:re.meshphysical_frag};var Pl={r:0,b:0,g:0},Ag=new me,Wf=new te;Wf.set(-1,0,0,0,1,0,0,0,1);function Eg(i,t,e,n,s,r){let a=new Vt(0),o=s===!0?0:1,l,h,c=null,u=0,f=null,d=new WeakMap,m=null;function v(b){let S=b.isScene===!0?b.background:null;if(S&&S.isTexture){let x=S.mapping;(x===Gi||x===ls||x===Is||x===aa)&&b.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(b):S=t.get(S)}return S}function p(b){let S=b.background,x=d.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(b,x));let w=b.backgroundBlurriness;if(x.texture!==S||x.version!==S.pmremVersion||x.blurriness!==w){let C=S.image;if(!(C&&(S.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Sh(i)),x.renderTarget=m.fromTexture(S,w,x.renderTarget),x.texture!==S&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),S.addEventListener("dispose",x.onTextureDispose),x.texture=S),x.version=S.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function g(b){let S=!1,x=v(b);x===null?M(a,o):x&&x.isColor&&(M(x,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(b,S){let x=v(S);x&&x.isCubeTexture?(h===void 0&&(h=new ne(new di(1,1,1),new En({name:"BackgroundCubeMaterial",uniforms:Ns(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Ag.makeRotationFromEuler(S.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Wf),h.material.toneMapped=de.getTransfer(x.colorSpace)!==Se,(c!==x||u!==x.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,c=x,u=x.version,f=i.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ne(new ti(2,2),new En({name:"BackgroundMaterial",uniforms:Ns(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=de.getTransfer(x.colorSpace)!==Se,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(c!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,c=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function M(b,S){b.getRGB(Pl,uh(i)),e.buffers.color.setClear(Pl.r,Pl.g,Pl.b,S,r)}function y(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(b,S=1){a.set(b),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,M(a,o)},render:g,addToRenderList:_,dispose:y}}function Rg(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(L,B,U,k,Y){let Q=!1,X=u(L,k,U,B);r!==X&&(r=X,h(r.object)),Q=d(L,k,U,Y),Q&&m(L,k,U,Y),Y!==null&&t.update(Y,i.ELEMENT_ARRAY_BUFFER),(Q||a)&&(a=!1,y(L,B,U,k),Y!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Y).buffer))}function l(){return i.createVertexArray()}function h(L){return i.bindVertexArray(L)}function c(L){return i.deleteVertexArray(L)}function u(L,B,U,k){let Y=k.wireframe===!0,Q=n[B.id];Q===void 0&&(Q={},n[B.id]=Q);let X=L.isInstancedMesh===!0?L.id:0,nt=Q[X];nt===void 0&&(nt={},Q[X]=nt);let K=nt[U.id];K===void 0&&(K={},nt[U.id]=K);let W=K[Y];return W===void 0&&(W=f(l()),K[Y]=W),W}function f(L){let B=[],U=[],k=[];for(let Y=0;Y<e;Y++)B[Y]=0,U[Y]=0,k[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:U,attributeDivisors:k,object:L,attributes:{},index:null}}function d(L,B,U,k){let Y=r.attributes,Q=B.attributes,X=0,nt=U.getAttributes();for(let K in nt)if(nt[K].location>=0){let st=Y[K],ut=Q[K];if(ut===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(ut=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(ut=L.instanceColor)),st===void 0||st.attribute!==ut||ut&&st.data!==ut.data)return!0;X++}return r.attributesNum!==X||r.index!==k}function m(L,B,U,k){let Y={},Q=B.attributes,X=0,nt=U.getAttributes();for(let K in nt)if(nt[K].location>=0){let st=Q[K];st===void 0&&(K==="instanceMatrix"&&L.instanceMatrix&&(st=L.instanceMatrix),K==="instanceColor"&&L.instanceColor&&(st=L.instanceColor));let ut={};ut.attribute=st,st&&st.data&&(ut.data=st.data),Y[K]=ut,X++}r.attributes=Y,r.attributesNum=X,r.index=k}function v(){let L=r.newAttributes;for(let B=0,U=L.length;B<U;B++)L[B]=0}function p(L){g(L,0)}function g(L,B){let U=r.newAttributes,k=r.enabledAttributes,Y=r.attributeDivisors;U[L]=1,k[L]===0&&(i.enableVertexAttribArray(L),k[L]=1),Y[L]!==B&&(i.vertexAttribDivisor(L,B),Y[L]=B)}function _(){let L=r.newAttributes,B=r.enabledAttributes;for(let U=0,k=B.length;U<k;U++)B[U]!==L[U]&&(i.disableVertexAttribArray(U),B[U]=0)}function M(L,B,U,k,Y,Q,X){X===!0?i.vertexAttribIPointer(L,B,U,Y,Q):i.vertexAttribPointer(L,B,U,k,Y,Q)}function y(L,B,U,k){v();let Y=k.attributes,Q=U.getAttributes(),X=B.defaultAttributeValues;for(let nt in Q){let K=Q[nt];if(K.location>=0){let W=Y[nt];if(W===void 0&&(nt==="instanceMatrix"&&L.instanceMatrix&&(W=L.instanceMatrix),nt==="instanceColor"&&L.instanceColor&&(W=L.instanceColor)),W!==void 0){let st=W.normalized,ut=W.itemSize,Rt=t.get(W);if(Rt===void 0)continue;let Z=Rt.buffer,pt=Rt.type,At=Rt.bytesPerElement,rt=pt===i.INT||pt===i.UNSIGNED_INT||W.gpuType===qo;if(W.isInterleavedBufferAttribute){let ct=W.data,Ot=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,ge=W.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let Bt=0;Bt<K.locationSize;Bt++)g(K.location+Bt,ct.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Bt=0;Bt<K.locationSize;Bt++)p(K.location+Bt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Bt=0;Bt<K.locationSize;Bt++)M(K.location+Bt,ut/K.locationSize,pt,st,Ot*At,(ge+ut/K.locationSize*Bt)*At,rt)}else{if(W.isInstancedBufferAttribute){for(let ct=0;ct<K.locationSize;ct++)g(K.location+ct,W.meshPerAttribute);L.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=W.meshPerAttribute*W.count)}else for(let ct=0;ct<K.locationSize;ct++)p(K.location+ct);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ct=0;ct<K.locationSize;ct++)M(K.location+ct,ut/K.locationSize,pt,st,ut*At,ut/K.locationSize*ct*At,rt)}}else if(X!==void 0){let st=X[nt];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(K.location,st);break;case 3:i.vertexAttrib3fv(K.location,st);break;case 4:i.vertexAttrib4fv(K.location,st);break;default:i.vertexAttrib1fv(K.location,st)}}}}_()}function b(){C();for(let L in n){let B=n[L];for(let U in B){let k=B[U];for(let Y in k){let Q=k[Y];for(let X in Q)c(Q[X].object),delete Q[X];delete k[Y]}}delete n[L]}}function S(L){if(n[L.id]===void 0)return;let B=n[L.id];for(let U in B){let k=B[U];for(let Y in k){let Q=k[Y];for(let X in Q)c(Q[X].object),delete Q[X];delete k[Y]}}delete n[L.id]}function x(L){for(let B in n){let U=n[B];for(let k in U){let Y=U[k];if(Y[L.id]===void 0)continue;let Q=Y[L.id];for(let X in Q)c(Q[X].object),delete Q[X];delete Y[L.id]}}}function w(L){for(let B in n){let U=n[B],k=L.isInstancedMesh===!0?L.id:0,Y=U[k];if(Y!==void 0){for(let Q in Y){let X=Y[Q];for(let nt in X)c(X[nt].object),delete X[nt];delete Y[Q]}delete U[k],Object.keys(U).length===0&&delete n[B]}}}function C(){E(),a=!0,r!==s&&(r=s,h(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Cg(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,c){c!==0&&(i.drawArraysInstanced(n,l,h,c),e.update(h,n,c))}function o(l,h,c){if(c===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,c);let f=0;for(let d=0;d<c;d++)f+=h[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Pg(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==rn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===Pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Cn&&x!==Ze&&!w&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(Jt("WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),b=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,maxSamples:b,samples:S}}function Ig(i){let t=this,e=null,n=0,s=!1,r=!1,a=new fi,o=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?c(null):h();else{let _=r?0:n,M=_*4,y=g.clippingState||null;l.value=y,y=c(m,f,M,d);for(let b=0;b!==M;++b)y[b]=e[b];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,y=d;M!==v;++M,y+=4)a.copy(u[M]).applyMatrix4(_,o),a.normal.toArray(p,y),p[y+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var Tf=256,Lg=3,Dg=20,qf=256,Xf=16,Ng=3,Ug=new N,Fg=new Vt,yr=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Ll(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Ug}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),c=this._getSourceTarget(!0);e>0&&(c.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(Fg));let p=new mr(n,s,c);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Tf,Cl(t))}_fromTexture(t,e){t.mapping===Gi||t.mapping===ls?this._setSize(t.image.length===0?Tf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Dl(t,!1,!1),n=Math.log2(t)-Lg;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Dl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Bg(),this._integrationMaterial=Og());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Xf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Ng)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=zg());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function Bg(){return Mr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Og(){return Mr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Xf}},`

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
	`)}function zg(){return Mr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Dg}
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
	`)}function kg(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Is||d===aa)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new ga(m.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",h),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Is||d===aa,v=d===Gi||d===ls;if(m||v){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new yr(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new yr(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",c),p.texture):null}}}return f}function o(f,d){return d===Is?f.mapping=Gi:d===aa&&(f.mapping=ls),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Gg(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Jn("WebGLRenderer: "+n+" extension not supported."),s}}}function Vg(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function h(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function c(m){let v=m.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,M=p.count>=65535?ar:rr,y=new M(Math.ceil(_/3)*6,1),b=y.array;if(v!==null){let x=v.array;g=v.version;for(let w=0,C=0;w<_;w+=3){let E=x[w+0],L=x[w+1],B=x[w+2];b[C++]=E,b[C++]=L,b[C++]=L,b[C++]=B,b[C++]=B,b[C++]=E}}else{g=p.version;for(let x=0,w=0;x<_;x+=3){let C=x+0,E=x+1,L=x+2;b[w++]=C,b[w++]=E,b[w++]=E,b[w++]=L,b[w++]=L,b[w++]=C}}y.version=g;let S=r.get(m);S&&t.remove(S),r.set(m,y)}function f(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:h,update:c,getWireframeAttribute:f,dispose:d}}function Hg(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function h(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function c(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c}function Wg(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function qg(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],M=0;d===!0&&(M=1),m===!0&&(M=2),v===!0&&(M=3);let y=o.attributes.position.count*M,b=1;y>t.maxTextureSize&&(b=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*b*4*u),x=new Hr(S,y,b,u);x.type=Ze,x.needsUpdate=!0;let w=M*4;for(let E=0;E<u;E++){let L=p[E],B=g[E],U=_[E],k=y*b*4*E;for(let Y=0;Y<L.count;Y++){let Q=Y*w;d===!0&&(s.fromBufferAttribute(L,Y),S[k+Q+0]=s.x,S[k+Q+1]=s.y,S[k+Q+2]=s.z,S[k+Q+3]=0),m===!0&&(s.fromBufferAttribute(B,Y),S[k+Q+4]=s.x,S[k+Q+5]=s.y,S[k+Q+6]=s.z,S[k+Q+7]=0),v===!0&&(s.fromBufferAttribute(U,Y),S[k+Q+8]=s.x,S[k+Q+9]=s.y,S[k+Q+10]=s.z,S[k+Q+11]=U.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Tt(y,b)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<h.length;v++)d+=h[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function Xg(i,t,e,n,s){let r=new WeakMap;function a(h){let c=s.render.frame,u=h.geometry,f=t.get(h,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==c&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,c))),h.isSkinnedMesh){let d=h.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function l(h){let c=h.target;c.removeEventListener("dispose",l),n.releaseStatesOfObject(c),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}var Yg={[Gc]:"LINEAR_TONE_MAPPING",[Vc]:"REINHARD_TONE_MAPPING",[Hc]:"CINEON_TONE_MAPPING",[Wc]:"ACES_FILMIC_TONE_MAPPING",[Xc]:"AGX_TONE_MAPPING",[Yc]:"NEUTRAL_TONE_MAPPING",[qc]:"CUSTOM_TONE_MAPPING"};function Zg(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,c=new Ye;c.setAttribute("position",new Kt([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new Kt([0,2,0,0,2,0],2));let u=new Ro({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ne(c,u),d=new As(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,M=[],y=!1,b=performance.now();this.setSize=function(S,x){a.setSize(S,x),o!==null&&o.setSize(S,x),l!==null&&l.setSize(S,x);for(let w=0;w<M.length;w++){let C=M[w];C.setSize&&C.setSize(S,x)}},this.setEffects=function(S){M=S,y=M.length>0&&M[0].isRenderPass===!0;let x=a.width,w=a.height;M.length>0&&o===null&&(o=new Ke(x,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(x,w,{type:Pn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&M.some(E=>E.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&h===null&&(h=new ki(x,w),r===!0&&(h.format=Ei,h.type=Ds)),a.dispose(),a.depthTexture=C?h:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let E=0;E<M.length;E++){let L=M[E];L.setSize&&L.setSize(x,w),C&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(S,x){if(p||S.toneMapping===ni&&M.length===0)return!1;if(_=x,x!==null){let w=x.width,C=x.height;(a.width!==w||a.height!==C)&&this.setSize(w,C)}return y===!1&&S.setRenderTarget(a),g=S.toneMapping,S.toneMapping=ni,!0},this.hasRenderPass=function(){return y},this.end=function(S){S.toneMapping=g,p=!0;let x=performance.now(),w=(x-b)/1e3;b=x;let C=a,E=o;for(let L=0;L<M.length;L++){let B=M[L];B.enabled!==!1&&(B.render(S,E,C,w),B.needsSwap!==!1&&(C=E,E=E===o?l:o))}if(m!==S.outputColorSpace||v!==S.toneMapping){m=S.outputColorSpace,v=S.toneMapping,u.defines={},de.getTransfer(m)===Se&&(u.defines.SRGB_TRANSFER="");let L=Yg[v];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,S.setRenderTarget(_),S.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),c.dispose(),u.dispose()}}var Yf=new Mn,Zf=new ki(1,1),Jf=new Zr(1),$f=new Hr,Kf=new vo,Qf=new Yr,Af=[],Ef=[],Rf=new Float32Array(16),Cf=new Float32Array(9),Pf=new Float32Array(4);function Sr(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Af[s];if(r===void 0&&(r=new Float32Array(s),Af[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Qe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function je(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ul(i,t){let e=Ef[t];e===void 0&&(e=new Int32Array(t),Ef[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Jg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function $g(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2fv(this.addr,t),je(e,t)}}function Kg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Qe(e,t))return;i.uniform3fv(this.addr,t),je(e,t)}}function Qg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4fv(this.addr,t),je(e,t)}}function jg(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Pf.set(n),i.uniformMatrix2fv(this.addr,!1,Pf),je(e,n)}}function tx(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Cf.set(n),i.uniformMatrix3fv(this.addr,!1,Cf),je(e,n)}}function ex(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Qe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Qe(e,n))return;Rf.set(n),i.uniformMatrix4fv(this.addr,!1,Rf),je(e,n)}}function nx(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ix(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2iv(this.addr,t),je(e,t)}}function sx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3iv(this.addr,t),je(e,t)}}function rx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4iv(this.addr,t),je(e,t)}}function ax(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ox(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Qe(e,t))return;i.uniform2uiv(this.addr,t),je(e,t)}}function lx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Qe(e,t))return;i.uniform3uiv(this.addr,t),je(e,t)}}function cx(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Qe(e,t))return;i.uniform4uiv(this.addr,t),je(e,t)}}function Fl(i){return i.version===0&&(i.compareFunction=rh,i.needsUpdate=!0),i}function hx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(Zf):r=Yf,e.setTexture2D(t||r,s)}function ux(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Kf,s)}function fx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(Jf):r=Qf,e.setTextureCube(t||r,s)}function dx(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$f,s)}function px(i){switch(i){case 5126:return Jg;case 35664:return $g;case 35665:return Kg;case 35666:return Qg;case 35674:return jg;case 35675:return tx;case 35676:return ex;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ax;case 36294:return ox;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return hx;case 35679:case 36299:case 36307:return ux;case 35680:case 36300:case 36308:case 36293:return fx;case 36289:case 36303:case 36311:case 36292:return dx}}function mx(i,t){i.uniform1fv(this.addr,t)}function gx(i,t){let e=Sr(t,this.size,2);i.uniform2fv(this.addr,e)}function xx(i,t){let e=Sr(t,this.size,3);i.uniform3fv(this.addr,e)}function vx(i,t){let e=Sr(t,this.size,4);i.uniform4fv(this.addr,e)}function _x(i,t){let e=Sr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yx(i,t){let e=Sr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mx(i,t){let e=Sr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sx(i,t){i.uniform1iv(this.addr,t)}function bx(i,t){i.uniform2iv(this.addr,t)}function wx(i,t){i.uniform3iv(this.addr,t)}function Tx(i,t){i.uniform4iv(this.addr,t)}function Ax(i,t){i.uniform1uiv(this.addr,t)}function Ex(i,t){i.uniform2uiv(this.addr,t)}function Rx(i,t){i.uniform3uiv(this.addr,t)}function Cx(i,t){i.uniform4uiv(this.addr,t)}function Px(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Fl(Zf):a=Yf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Ix(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kf,r[a])}function Lx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fl(Jf):a=Qf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Dx(i,t,e){let n=this.cache,s=t.length,r=Ul(e,s);Qe(n,r)||(i.uniform1iv(this.addr,r),je(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||$f,r[a])}function Nx(i){switch(i){case 5126:return mx;case 35664:return gx;case 35665:return xx;case 35666:return vx;case 35674:return _x;case 35675:return yx;case 35676:return Mx;case 5124:case 35670:return Sx;case 35667:case 35671:return bx;case 35668:case 35672:return wx;case 35669:case 35673:return Tx;case 5125:return Ax;case 36294:return Ex;case 36295:return Rx;case 36296:return Cx;case 35678:case 36198:case 36298:case 36306:case 35682:return Px;case 35679:case 36299:case 36307:return Ix;case 35680:case 36300:case 36308:case 36293:return Lx;case 36289:case 36303:case 36311:case 36292:return Dx}}var bh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=px(e.type)}},wh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Nx(e.type)}},Th=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},yh=/(\w+)(\])?(\[|\.)?/g;function If(i,t){i.seq.push(t),i.map[t.id]=t}function Ux(i,t,e){let n=i.name,s=n.length;for(yh.lastIndex=0;;){let r=yh.exec(n),a=yh.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){If(e,h===void 0?new bh(o,i,t):new wh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Th(o),If(e,u)),e=u}}}var _r=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ux(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Lf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Fx=37297,Bx=0;function Ox(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Df=new te;function zx(i){de._getMatrix(Df,de.workingColorSpace,i);let t=`mat3( ${Df.elements.map(e=>e.toFixed(4))} )`;switch(de.getTransfer(i)){case Vr:return[t,"LinearTransferOETF"];case Se:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Nf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ox(i.getShaderSource(t),o)}else return r}function kx(i,t){let e=zx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Gx={[Gc]:"Linear",[Vc]:"Reinhard",[Hc]:"Cineon",[Wc]:"ACESFilmic",[Xc]:"AgX",[Yc]:"Neutral",[qc]:"Custom"};function Vx(i,t){let e=Gx[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Il=new N;function Hx(){de.getLuminanceCoefficients(Il);let i=Il.x.toFixed(4),t=Il.y.toFixed(4),e=Il.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ma).join(`
`)}function qx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ma(i){return i!==""}function Uf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ff(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ah(i){return i.replace(Yx,Zx)}function Zx(i,t){let e=re[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Ah(e)}var Jx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Bf(i){return i.replace(Jx,$x)}function $x(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Of(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var Kx={[Rs]:"SHADOWMAP_TYPE_PCF",[gr]:"SHADOWMAP_TYPE_VSM"};function Qx(i){return Kx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var jx={[ls]:"ENVMAP_MODE_REFRACTION"};function tv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":jx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ev={[kc]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function nv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ev[i.combine]||"ENVMAP_BLENDING_NONE"}function iv(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=tv(e),u=nv(e),f=Wx(e),d=qx(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ma).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(ma).join(`
`),p.length>0&&(p+=`
`)):(v=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ma).join(`
`),p=[Of(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ni?"#define TONE_MAPPING":"",e.toneMapping!==ni?re.tonemapping_pars_fragment:"",e.toneMapping!==ni?Vx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",re.colorspace_pars_fragment,kx("linearToOutputTexel",e.outputColorSpace),Hx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ma).join(`
`)),a=Ah(a),a=Uf(a,e),a=Ff(a,e),o=Ah(o),o=Uf(o,e),o=Ff(o,e),a=Bf(a),o=Bf(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+a,M=g+p+o,y=Lf(s,s.VERTEX_SHADER,_),b=Lf(s,s.FRAGMENT_SHADER,M);s.attachShader(m,y),s.attachShader(m,b),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function S(E){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(m)||"",B=s.getShaderInfoLog(y)||"",U=s.getShaderInfoLog(b)||"",k=L.trim(),Y=B.trim(),Q=U.trim(),X=!0,nt=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,y,b);else{let K=Nf(s,y,"vertex"),W=Nf(s,b,"fragment");Zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+k+`
`+K+`
`+W)}else k!==""?Jt("WebGLProgram: Program Info Log:",k):(Y===""||Q==="")&&(nt=!1);nt&&(E.diagnostics={runnable:X,programLog:k,vertexShader:{log:Y,prefix:v},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(y),s.deleteShader(b),x=new _r(s,m),w=Xx(s,m)}let x;this.getUniforms=function(){return x===void 0&&S(this),x};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,Fx)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Bx++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=y,this.fragmentShader=b,this}var sv=0,Eh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Rh(t),e.set(t,n)),n}},Rh=class{constructor(t){this.id=sv++,this.code=t,this.usedTimes=0}};function rv(i){return i===cs||i===ua||i===fa}function av(i,t,e,n,s,r){let a=new Wr,o=new Eh,l=new Set,h=[],c=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,w,C,E,L,B){let U=E.fog,k=L.geometry,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,Q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,X=t.get(x.envMap||Y,Q),nt=f[x.type],K=n.precision;x.precision!==null&&(K=n.getMaxPrecision(x.precision),K!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",K,"instead."));let W=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,st=W!==void 0?W.length:0,ut=0;k.morphAttributes.position!==void 0&&(ut=1),k.morphAttributes.normal!==void 0&&(ut=2),k.morphAttributes.color!==void 0&&(ut=3);let Rt,Z,pt,At;if(nt){let St=Ci[nt];Rt=St.vertexShader,Z=St.fragmentShader}else{Rt=x.vertexShader,Z=x.fragmentShader;let St=o.getVertexShaderStage(x),oe=o.getFragmentShaderStage(x);o.update(x,St,oe),pt=St.id,At=oe.id}let rt=i.getRenderTarget(),ct=i.state.buffers.depth.getReversed(),Ot=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Bt=!!x.map,jt=!!x.matcap,ce=!!X,Ht=ce&&X.isPMREMTexture===!0,Me=!!x.aoMap,Te=!!x.lightMap,cn=!!x.bumpMap&&x.wireframe===!1,De=!!x.normalMap,ri=!!x.displacementMap,hn=!!x.emissiveMap,Fn=!!x.metalnessMap,Wn=!!x.roughnessMap,qn=x.anisotropy>0,O=x.clearcoat>0,Xn=x.diffuseRoughness>0,Ne=x.dispersion>0,Ue=x.retroreflectivity>0,mt=x.iridescence>0,Je=x.sheen>0,Xt=x.transmission>0,ee=qn&&!!x.anisotropyMap,R=O&&!!x.clearcoatMap,T=O&&!!x.clearcoatNormalMap,V=O&&!!x.clearcoatRoughnessMap,at=Xn&&!!x.diffuseRoughnessMap,it=mt&&!!x.iridescenceMap,ft=mt&&!!x.iridescenceThicknessMap,gt=Je&&!!x.sheenColorMap,tt=Je&&!!x.sheenRoughnessMap,et=!!x.specularMap,dt=!!x.specularColorMap,It=!!x.specularIntensityMap,D=Xt&&!!x.transmissionMap,j=Xt&&!!x.thicknessMap,ot=!!x.gradientMap,ht=!!x.alphaMap,yt=x.alphaTest>0,Mt=!!x.alphaHash,Yt=!!x.extensions,lt=ni;x.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(lt=i.toneMapping);let ae=Ht?X.isCompressedCubeTexture?X.image[0].mipmaps:X.mipmaps:null,Gt={shaderID:nt,shaderType:x.type,shaderName:x.name,vertexShader:Rt,fragmentShader:Z,defines:x.defines,customVertexShaderID:pt,customFragmentShaderID:At,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:K,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:Ot,instancingColor:Ot&&L.instanceColor!==null,instancingMorph:Ot&&L.morphTexture!==null,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:de.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Bt,matcap:jt,envMap:ce,envMapMode:ce&&X.mapping,envMapPMREM:Ht,envMapMaxLod:Ht?ae.length-1:null,envMapSize:Ht?ae[0].width:null,aoMap:Me,lightMap:Te,bumpMap:cn,normalMap:De,displacementMap:ri,emissiveMap:hn,normalMapObjectSpace:De&&x.normalMapType===af,normalMapTangentSpace:De&&x.normalMapType===Rl,packedNormalMap:De&&x.normalMapType===Rl&&rv(x.normalMap.format),metalnessMap:Fn,roughnessMap:Wn,anisotropy:qn,anisotropyMap:ee,clearcoat:O,clearcoatMap:R,clearcoatNormalMap:T,clearcoatRoughnessMap:V,diffuseRoughness:Xn,diffuseRoughnessMap:at,dispersion:Ne,retroreflection:Ue,iridescence:mt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Je,sheenColorMap:gt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:dt,specularIntensityMap:It,transmission:Xt,transmissionMap:D,thicknessMap:j,gradientMap:ot,opaque:x.transparent===!1&&x.blending===xr&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:yt,alphaHash:Mt,combine:x.combine,mapUv:Bt&&d(x.map.channel),aoMapUv:Me&&d(x.aoMap.channel),lightMapUv:Te&&d(x.lightMap.channel),bumpMapUv:cn&&d(x.bumpMap.channel),normalMapUv:De&&d(x.normalMap.channel),displacementMapUv:ri&&d(x.displacementMap.channel),emissiveMapUv:hn&&d(x.emissiveMap.channel),metalnessMapUv:Fn&&d(x.metalnessMap.channel),roughnessMapUv:Wn&&d(x.roughnessMap.channel),anisotropyMapUv:ee&&d(x.anisotropyMap.channel),clearcoatMapUv:R&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:at&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:it&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(x.sheenRoughnessMap.channel),specularMapUv:et&&d(x.specularMap.channel),specularColorMapUv:dt&&d(x.specularColorMap.channel),specularIntensityMapUv:It&&d(x.specularIntensityMap.channel),transmissionMapUv:D&&d(x.transmissionMap.channel),thicknessMapUv:j&&d(x.thicknessMap.channel),alphaMapUv:ht&&d(x.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(De||qn),vertexNormals:!!k.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!k.attributes.uv&&(Bt||ht),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||k.attributes.normal===void 0&&De===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:ut,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:B.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:lt,decodeVideoTexture:Bt&&x.map.isVideoTexture===!0&&de.getTransfer(x.map.colorSpace)===Se,decodeVideoTextureEmissive:hn&&x.emissiveMap.isVideoTexture===!0&&de.getTransfer(x.emissiveMap.colorSpace)===Se,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===mn,flipSided:x.side===pn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Yt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&x.extensions.multiDraw===!0||ge)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Gt.vertexUv1s=l.has(1),Gt.vertexUv2s=l.has(2),Gt.vertexUv3s=l.has(3),l.clear(),Gt}function v(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)w.push(C),w.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(w,x),g(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function g(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let w=f[x.type],C;if(w){let E=Ci[w];C=_f.clone(E.uniforms)}else C=x.uniforms;return C}function M(x,w){let C=c.get(w);return C!==void 0?++C.usedTimes:(C=new iv(i,w,x,s),h.push(C),c.set(w,C)),C}function y(x){if(--x.usedTimes===0){let w=h.indexOf(x);h[w]=h[h.length-1],h.pop(),c.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function S(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:M,releaseProgram:y,releaseShaderCache:b,programs:h,dispose:S}}function ov(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function lv(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function zf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function kf(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,v,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let M=o(f,d,m,v,p,g);m.transmission>0?n.push(M):m.transparent===!0?s.push(M):e.push(M)}function h(f,d,m,v,p,g){let _=o(f,d,m,v,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function c(f,d){e.length>1&&e.sort(f||lv),n.length>1&&n.sort(d||zf),s.length>1&&s.sort(d||zf)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:u,sort:c}}function cv(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new kf,i.set(n,[a])):s>=r.length?(a=new kf,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function hv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new Vt};break;case"SpotLight":e={position:new N,direction:new N,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new N,halfWidth:new N,halfHeight:new N};break}return i[t.id]=e,e}}}function uv(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Tt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var fv=0;function dv(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function pv(i){let t=new hv,e=uv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new me,a=new me;function o(h){let c=0,u=0,f=0,d=0,m=0,v=0,p=0,g=0,_=0,M=0,y=0,b=0,S=0,x=0,w=0,C=0;h.sort(dv);for(let L=0,B=h.length;L<B;L++){let U=h[L],k=U.color,Y=U.intensity,Q=U.distance,X=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===cs?X=U.shadow.map.texture:X=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)c+=k.r*Y,u+=k.g*Y,f+=k.b*Y;else if(U.isSunLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,W=e.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize.copy(K.mapSize).multiply(K.getFrameExtents()),n.sunShadow[m]=W,n.sunShadowMap[m]=X;let st=K.getViewportCount();for(let ut=0;ut<st;ut++)n.sunShadowMatrix[v+ut]=K.getMatrix(ut),n.sunShadowCascade[v+ut]=K._cascadeData[ut];v+=st,m++}n.sun[d]=nt,d++}else if(U.isDirectionalLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let K=U.shadow,W=e.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.directionalShadow[p]=W,n.directionalShadowMap[p]=X,n.directionalShadowMatrix[p]=U.shadow.matrix,b++}n.directional[p]=nt,p++}else if(U.isSpotLight){let nt=t.get(U);nt.position.setFromMatrixPosition(U.matrixWorld),nt.color.copy(k).multiplyScalar(Y),nt.distance=Q,nt.coneCos=Math.cos(U.angle),nt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),nt.decay=U.decay,n.spot[_]=nt;let K=U.shadow;if(U.map&&(n.spotLightMap[w]=U.map,w++,K.updateMatrices(U),U.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,U.castShadow){let W=e.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=X,x++}_++}else if(U.isRectAreaLight){let nt=t.get(U);nt.color.copy(k).multiplyScalar(Y),nt.halfWidth.set(U.width*.5,0,0),nt.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=nt,M++}else if(U.isPointLight){let nt=t.get(U);if(nt.color.copy(U.color).multiplyScalar(U.intensity),nt.distance=U.distance,nt.decay=U.decay,U.castShadow){let K=U.shadow,W=e.get(U);W.shadowIntensity=K.intensity,W.shadowBias=K.bias,W.shadowNormalBias=K.normalBias,W.shadowRadius=K.radius,W.shadowMapSize=K.mapSize,W.shadowCameraNear=K.camera.near,W.shadowCameraFar=K.camera.far,n.pointShadow[g]=W,n.pointShadowMap[g]=X,n.pointShadowMatrix[g]=U.shadow.matrix,S++}n.point[g]=nt,g++}else if(U.isHemisphereLight){let nt=t.get(U);nt.skyColor.copy(U.color).multiplyScalar(Y),nt.groundColor.copy(U.groundColor).multiplyScalar(Y),n.hemi[y]=nt,y++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=bt.LTC_FLOAT_1,n.rectAreaLTC2=bt.LTC_FLOAT_2):(n.rectAreaLTC1=bt.LTC_HALF_1,n.rectAreaLTC2=bt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let E=n.hash;(E.sunLength!==d||E.directionalLength!==p||E.pointLength!==g||E.spotLength!==_||E.rectAreaLength!==M||E.hemiLength!==y||E.numSunShadows!==m||E.numDirectionalShadows!==b||E.numPointShadows!==S||E.numSpotShadows!==x||E.numSpotMaps!==w)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=M,n.point.length=g,n.hemi.length=y,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.directionalShadowMatrix.length=b,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+w-C,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=C,E.sunLength=d,E.directionalLength=p,E.pointLength=g,E.spotLength=_,E.rectAreaLength=M,E.hemiLength=y,E.numSunShadows=m,E.numDirectionalShadows=b,E.numPointShadows=S,E.numSpotShadows=x,E.numSpotMaps=w,n.version=fv++)}function l(h,c){let u=0,f=0,d=0,m=0,v=0,p=0,g=c.matrixWorldInverse;for(let _=0,M=h.length;_<M;_++){let y=h[_];if(y.isSunLight){let b=n.sun[u];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),u++}else if(y.isDirectionalLight){let b=n.directional[f];b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),f++}else if(y.isSpotLight){let b=n.spot[m];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),m++}else if(y.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(y.width*.5,0,0),b.halfHeight.set(0,y.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(y.matrixWorld),b.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){let b=n.hemi[p];b.direction.setFromMatrixPosition(y.matrixWorld),b.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Gf(i){let t=new pv(i),e=[],n=[],s=[];function r(u){c.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function h(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:c,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function mv(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Gf(i),t.set(s,[o])):r>=a.length?(o=new Gf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xv=`uniform sampler2D shadow_pass;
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
}`,vv=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],_v=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Vf=new me,pa=new N,Mh=new N;function yv(i,t,e){let n=new is,s=new Tt,r=new Tt,a=new be,o=new fr,l=new Co,h={},c=e.maxTextureSize,u={[os]:pn,[pn]:os,[mn]:mn},f=new En({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Tt},radius:{value:4}},vertexShader:gv,fragmentShader:xv}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ye;m.setAttribute("position",new ze(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ne(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rs;let g=this.type;this.render=function(S,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Fu&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rs);let C=i.getRenderTarget(),E=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Cs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let U=g!==this.type;U&&x.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(Y=>Y.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,Y=S.length;k<Y;k++){let Q=S[k],X=Q.shadow;if(X===void 0){Jt("WebGLShadowMap:",Q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let nt=X.getFrameExtents();s.multiply(nt),r.copy(X.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/nt.x),s.x=r.x*nt.x,X.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/nt.y),s.y=r.y*nt.y,X.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=K,X.map===null||U===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===gr){if(Q.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new Ke(s.x,s.y,{format:cs,type:Pn,minFilter:fn,magFilter:fn,generateMipmaps:!1}),X.map.texture.name=Q.name+".shadowMap",X.map.depthTexture=new ki(s.x,s.y,Ze),X.map.depthTexture.name=Q.name+".shadowMapDepth",X.map.depthTexture.format=Si,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Fe,X.map.depthTexture.magFilter=Fe}else Q.isPointLight?(X.map=new ga(s.x),X.map.depthTexture=new Zr(s.x,pi)):(X.map=new Ke(s.x,s.y),X.map.depthTexture=new ki(s.x,s.y,pi)),X.map.depthTexture.name=Q.name+".shadowMap",X.map.depthTexture.format=Si,this.type===Rs?(X.map.depthTexture.compareFunction=K?sh:ih,X.map.depthTexture.minFilter=fn,X.map.depthTexture.magFilter=fn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=Fe,X.map.depthTexture.magFilter=Fe);X.camera.updateProjectionMatrix()}X.map.isWebGLCubeRenderTarget!==!0&&(X.map.width!==s.x||X.map.height!==s.y)&&X.map.setSize(s.x,s.y);let W=X.map.isWebGLCubeRenderTarget?6:X.getViewportCount();Q.isPointLight!==!0&&X.updateMatrices(Q,w);let st=(X.camera.layers.mask&4294967294)!==0?X.camera.layers:w.layers;for(let ut=0;ut<W;ut++){let Rt=X.getCamera(ut);if(Q.isPointLight){let Z=X.camera,pt=X.matrix,At=Q.distance||Z.far;At!==Z.far&&(Z.far=At,Z.updateProjectionMatrix()),pa.setFromMatrixPosition(Q.matrixWorld),Z.position.copy(pa),Mh.copy(Z.position),Mh.add(vv[ut]),Z.up.copy(_v[ut]),Z.lookAt(Mh),Z.updateMatrixWorld(),pt.makeTranslation(-pa.x,-pa.y,-pa.z),Vf.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Vf,Z.coordinateSystem,Z.reversedDepth)}if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,ut),i.clear();else{ut===0&&(i.setRenderTarget(X.map),i.clear());let Z=X.getViewport(ut);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),B.viewport(a)}n=X.getFrustum(ut),y(x,w,Rt,Q,st,this.type)}X.isPointLightShadow!==!0&&this.type===gr&&_(X,w),X.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,E,L)};function _(S,x){let w=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null?S.mapPass=new Ke(s.x,s.y,{format:cs,type:Pn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),f.uniforms.shadow_pass.value=S.map.depthTexture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(x,null,w,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(x,null,w,d,v,null)}function M(S,x,w,C){let E=null,L=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(L!==void 0)E=L;else if(E=w.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let B=E.uuid,U=x.uuid,k=h[B];k===void 0&&(k={},h[B]=k);let Y=k[U];Y===void 0&&(Y=E.clone(),k[U]=Y,x.addEventListener("dispose",b)),E=Y}if(E.visible=x.visible,E.wireframe=x.wireframe,C===gr?E.side=x.shadowSide!==null?x.shadowSide:x.side:E.side=x.shadowSide!==null?x.shadowSide:u[x.side],E.alphaMap=x.alphaMap,E.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,E.map=x.map,E.clipShadows=x.clipShadows,E.clippingPlanes=x.clippingPlanes,E.clipIntersection=x.clipIntersection,E.displacementMap=x.displacementMap,E.displacementScale=x.displacementScale,E.displacementBias=x.displacementBias,E.wireframeLinewidth=x.wireframeLinewidth,E.linewidth=x.linewidth,w.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let B=i.properties.get(E);B.light=w}return E}function y(S,x,w,C,E,L){if(S.visible===!1)return;if(S.layers.test(E)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&L===gr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let k=t.update(S),Y=S.material;if(Array.isArray(Y)){let Q=k.groups;for(let X=0,nt=Q.length;X<nt;X++){let K=Q[X],W=Y[K.materialIndex];if(W&&W.visible){let st=M(S,W,C,L);S.onBeforeShadow(i,S,x,w,k,st,K),i.renderBufferDirect(w,null,k,st,S,K),S.onAfterShadow(i,S,x,w,k,st,K)}}}else if(Y.visible){let Q=M(S,Y,C,L);S.onBeforeShadow(i,S,x,w,k,Q,null),i.renderBufferDirect(w,null,k,Q,S,null),S.onAfterShadow(i,S,x,w,k,Q,null)}}let U=S.children;for(let k=0,Y=U.length;k<Y;k++)y(U[k],x,w,C,E,L)}function b(S){S.target.removeEventListener("dispose",b);for(let w in h){let C=h[w],E=S.target.uuid;E in C&&(C[E].dispose(),delete C[E])}}}function Mv(i,t){function e(){let D=!1,j=new be,ot=null,ht=new be(0,0,0,0);return{setMask:function(yt){ot!==yt&&!D&&(i.colorMask(yt,yt,yt,yt),ot=yt)},setLocked:function(yt){D=yt},setClear:function(yt,Mt,Yt,lt,ae){ae===!0&&(yt*=lt,Mt*=lt,Yt*=lt),j.set(yt,Mt,Yt,lt),ht.equals(j)===!1&&(i.clearColor(yt,Mt,Yt,lt),ht.copy(j))},reset:function(){D=!1,ot=null,ht.set(-1,0,0,0)}}}function n(){let D=!1,j=!1,ot=null,ht=null,yt=null;return{setReversed:function(Mt){if(j!==Mt){let Yt=t.get("EXT_clip_control");Mt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT),j=Mt;let lt=yt;yt=null,this.setClear(lt)}},getReversed:function(){return j},setTest:function(Mt){Mt?ct(i.DEPTH_TEST):Ot(i.DEPTH_TEST)},setMask:function(Mt){ot!==Mt&&!D&&(i.depthMask(Mt),ot=Mt)},setFunc:function(Mt){if(j&&(Mt=xf[Mt]),ht!==Mt){switch(Mt){case ro:i.depthFunc(i.NEVER);break;case ao:i.depthFunc(i.ALWAYS);break;case oo:i.depthFunc(i.LESS);break;case js:i.depthFunc(i.LEQUAL);break;case lo:i.depthFunc(i.EQUAL);break;case co:i.depthFunc(i.GEQUAL);break;case ho:i.depthFunc(i.GREATER);break;case uo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ht=Mt}},setLocked:function(Mt){D=Mt},setClear:function(Mt){yt!==Mt&&(yt=Mt,j&&(Mt=1-Mt),i.clearDepth(Mt))},reset:function(){D=!1,ot=null,ht=null,yt=null,j=!1}}}function s(){let D=!1,j=null,ot=null,ht=null,yt=null,Mt=null,Yt=null,lt=null,ae=null;return{setTest:function(Gt){D||(Gt?ct(i.STENCIL_TEST):Ot(i.STENCIL_TEST))},setMask:function(Gt){j!==Gt&&!D&&(i.stencilMask(Gt),j=Gt)},setFunc:function(Gt,St,oe){(ot!==Gt||ht!==St||yt!==oe)&&(i.stencilFunc(Gt,St,oe),ot=Gt,ht=St,yt=oe)},setOp:function(Gt,St,oe){(Mt!==Gt||Yt!==St||lt!==oe)&&(i.stencilOp(Gt,St,oe),Mt=Gt,Yt=St,lt=oe)},setLocked:function(Gt){D=Gt},setClear:function(Gt){ae!==Gt&&(i.clearStencil(Gt),ae=Gt)},reset:function(){D=!1,j=null,ot=null,ht=null,yt=null,Mt=null,Yt=null,lt=null,ae=null}}}let r=new e,a=new n,o=new s,l={},h=new WeakMap,c={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,y=null,b=null,S=null,x=null,w=new Vt(0,0,0),C=0,E=!1,L=null,B=null,U=null,k=null,Y=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,nt=0,K=i.getParameter(i.VERSION);K.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(K)[1]),X=nt>=1):K.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),X=nt>=2);let W=null,st={},ut=i.getParameter(i.SCISSOR_BOX),Rt=i.getParameter(i.VIEWPORT),Z=new be().fromArray(ut),pt=new be().fromArray(Rt);function At(D,j,ot,ht){let yt=new Uint8Array(4),Mt=i.createTexture();i.bindTexture(D,Mt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<ot;Yt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(j,0,i.RGBA,1,1,ht,0,i.RGBA,i.UNSIGNED_BYTE,yt):i.texImage2D(j+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,yt);return Mt}let rt={};rt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),rt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),rt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),rt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(i.DEPTH_TEST),a.setFunc(js),De(!1),ri(Nc),ct(i.CULL_FACE),Te(Cs);function ct(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function Ot(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function ge(D,j){return D===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===j&&f[i.READ_FRAMEBUFFER]===j?!1:(i.bindFramebuffer(i.FRAMEBUFFER,j),f[i.DRAW_FRAMEBUFFER]=j,f[i.READ_FRAMEBUFFER]=j,!0):f[D]===j?!1:(i.bindFramebuffer(D,j),f[D]=j,!0)}function Bt(D){return D===i.FRAMEBUFFER&&(D=i.DRAW_FRAMEBUFFER),f[D]||null}function jt(D,j){let ot=m,ht=!1;if(D){ot=d.get(j),ot===void 0&&(ot=[],d.set(j,ot));let yt=D.textures;if(ot.length!==yt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let Mt=0,Yt=yt.length;Mt<Yt;Mt++)ot[Mt]=i.COLOR_ATTACHMENT0+Mt;ot.length=yt.length,ht=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,ht=!0);ht&&i.drawBuffers(ot)}function ce(D){return v!==D?(i.useProgram(D),v=D,!0):!1}let Ht={[Ps]:i.FUNC_ADD,[Ou]:i.FUNC_SUBTRACT,[zu]:i.FUNC_REVERSE_SUBTRACT};Ht[ku]=i.MIN,Ht[Gu]=i.MAX;let Me={[Vu]:i.ZERO,[Hu]:i.ONE,[Wu]:i.SRC_COLOR,[Oc]:i.SRC_ALPHA,[$u]:i.SRC_ALPHA_SATURATE,[Zu]:i.DST_COLOR,[Xu]:i.DST_ALPHA,[qu]:i.ONE_MINUS_SRC_COLOR,[zc]:i.ONE_MINUS_SRC_ALPHA,[Ju]:i.ONE_MINUS_DST_COLOR,[Yu]:i.ONE_MINUS_DST_ALPHA,[Ku]:i.CONSTANT_COLOR,[Qu]:i.ONE_MINUS_CONSTANT_COLOR,[ju]:i.CONSTANT_ALPHA,[tf]:i.ONE_MINUS_CONSTANT_ALPHA};function Te(D,j,ot,ht,yt,Mt,Yt,lt,ae,Gt){if(D===Cs){p===!0&&(Ot(i.BLEND),p=!1);return}if(p===!1&&(ct(i.BLEND),p=!0),D!==Bu){if(D!==g||Gt!==E){if((_!==Ps||b!==Ps)&&(i.blendEquation(i.FUNC_ADD),_=Ps,b=Ps),Gt)switch(D){case xr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFunc(i.ONE,i.ONE);break;case Fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Zt("WebGLState: Invalid blending: ",D);break}else switch(D){case xr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Uc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Fc:Zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bc:Zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Zt("WebGLState: Invalid blending: ",D);break}M=null,y=null,S=null,x=null,w.set(0,0,0),C=0,g=D,E=Gt}return}yt=yt||j,Mt=Mt||ot,Yt=Yt||ht,(j!==_||yt!==b)&&(i.blendEquationSeparate(Ht[j],Ht[yt]),_=j,b=yt),(ot!==M||ht!==y||Mt!==S||Yt!==x)&&(i.blendFuncSeparate(Me[ot],Me[ht],Me[Mt],Me[Yt]),M=ot,y=ht,S=Mt,x=Yt),(lt.equals(w)===!1||ae!==C)&&(i.blendColor(lt.r,lt.g,lt.b,ae),w.copy(lt),C=ae),g=D,E=!1}function cn(D,j){D.side===mn?Ot(i.CULL_FACE):ct(i.CULL_FACE);let ot=D.side===pn;j&&(ot=!ot),De(ot),D.blending===xr&&D.transparent===!1?Te(Cs):Te(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let ht=D.stencilWrite;o.setTest(ht),ht&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Fn(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ct(i.SAMPLE_ALPHA_TO_COVERAGE):Ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(D){L!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),L=D)}function ri(D){D!==Nu?(ct(i.CULL_FACE),D!==B&&(D===Nc?i.cullFace(i.BACK):D===Uu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ot(i.CULL_FACE),B=D}function hn(D){D!==U&&(X&&i.lineWidth(D),U=D)}function Fn(D,j,ot){D?(ct(i.POLYGON_OFFSET_FILL),(k!==j||Y!==ot)&&(k=j,Y=ot,a.getReversed()&&(j=-j,ot=-ot),i.polygonOffset(j,ot))):Ot(i.POLYGON_OFFSET_FILL)}function Wn(D){D?ct(i.SCISSOR_TEST):Ot(i.SCISSOR_TEST)}function qn(D){D===void 0&&(D=i.TEXTURE0+Q-1),W!==D&&(i.activeTexture(D),W=D)}function O(D,j,ot){ot===void 0&&(W===null?ot=i.TEXTURE0+Q-1:ot=W);let ht=st[ot];ht===void 0&&(ht={type:void 0,texture:void 0},st[ot]=ht),(ht.type!==D||ht.texture!==j)&&(W!==ot&&(i.activeTexture(ot),W=ot),i.bindTexture(D,j||rt[D]),ht.type=D,ht.texture=j)}function Xn(){let D=st[W];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Ne(){try{i.compressedTexImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Ue(){try{i.compressedTexImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function mt(){try{i.texSubImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Je(){try{i.texSubImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function Xt(){try{i.compressedTexSubImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function ee(){try{i.compressedTexSubImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function R(){try{i.texStorage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function T(){try{i.texStorage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function V(){try{i.texImage2D(...arguments)}catch(D){Zt("WebGLState:",D)}}function at(){try{i.texImage3D(...arguments)}catch(D){Zt("WebGLState:",D)}}function it(D){return u[D]!==void 0?u[D]:i.getParameter(D)}function ft(D,j){u[D]!==j&&(i.pixelStorei(D,j),u[D]=j)}function gt(D){Z.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Z.copy(D))}function tt(D){pt.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pt.copy(D))}function et(D,j){let ot=h.get(j);ot===void 0&&(ot=new WeakMap,h.set(j,ot));let ht=ot.get(D);ht===void 0&&(ht=i.getUniformBlockIndex(j,D.name),i.uniformBlockBinding(j,ht,ht),ot.set(D,ht))}function dt(D,j,ot){let yt=h.get(j).get(D);l[yt]!==ot&&(i.bindBufferBase(i.UNIFORM_BUFFER,yt,ot),l[yt]=ot)}function It(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),c={},u={},W=null,st={},f={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,M=null,y=null,b=null,S=null,x=null,w=new Vt(0,0,0),C=0,E=!1,L=null,B=null,U=null,k=null,Y=null,Z.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ot,bindFramebuffer:ge,getBoundFramebuffer:Bt,drawBuffers:jt,useProgram:ce,setBlending:Te,setMaterial:cn,setFlipSided:De,setCullFace:ri,setLineWidth:hn,setPolygonOffset:Fn,setScissorTest:Wn,activeTexture:qn,bindTexture:O,unbindTexture:Xn,compressedTexImage2D:Ne,compressedTexImage3D:Ue,texImage2D:V,texImage3D:at,pixelStorei:ft,getParameter:it,updateUBOMapping:et,uniformBlockBinding:dt,texStorage2D:R,texStorage3D:T,texSubImage2D:mt,texSubImage3D:Je,compressedTexSubImage2D:Xt,compressedTexSubImage3D:ee,scissor:gt,viewport:tt,reset:It}}function Sv(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Tt,c=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(R=>m.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,T){return p?new OffscreenCanvas(R,T):er("canvas")}function _(R,T,V){let at=1,it=ee(R);if((it.width>V||it.height>V)&&(at=V/Math.max(it.width,it.height)),at<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(at*it.width),gt=Math.floor(at*it.height);f===void 0&&(f=g(ft,gt));let tt=T?g(ft,gt):f;return tt.width=ft,tt.height=gt,tt.getContext("2d").drawImage(R,0,0,ft,gt),Jt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+gt+")."),tt}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function M(R){return R.type===Ze&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function y(R){i.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(R,T,V,at,it,ft=!1){if(R!==null){if(i[R]!==void 0)return i[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let gt;at&&(gt=t.get("EXT_texture_norm16"),gt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===i.RED&&(V===i.FLOAT&&(tt=i.R32F),V===i.HALF_FLOAT&&(tt=i.R16F),V===i.UNSIGNED_BYTE&&(tt=i.R8),V===i.UNSIGNED_SHORT&&gt&&(tt=gt.R16_EXT),V===i.SHORT&&gt&&(tt=gt.R16_SNORM_EXT)),T===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.R8UI),V===i.UNSIGNED_SHORT&&(tt=i.R16UI),V===i.UNSIGNED_INT&&(tt=i.R32UI),V===i.BYTE&&(tt=i.R8I),V===i.SHORT&&(tt=i.R16I),V===i.INT&&(tt=i.R32I)),T===i.RG&&(V===i.FLOAT&&(tt=i.RG32F),V===i.HALF_FLOAT&&(tt=i.RG16F),V===i.UNSIGNED_BYTE&&(tt=i.RG8),V===i.UNSIGNED_SHORT&&gt&&(tt=gt.RG16_EXT),V===i.SHORT&&gt&&(tt=gt.RG16_SNORM_EXT)),T===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RG8UI),V===i.UNSIGNED_SHORT&&(tt=i.RG16UI),V===i.UNSIGNED_INT&&(tt=i.RG32UI),V===i.BYTE&&(tt=i.RG8I),V===i.SHORT&&(tt=i.RG16I),V===i.INT&&(tt=i.RG32I)),T===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGB8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGB16UI),V===i.UNSIGNED_INT&&(tt=i.RGB32UI),V===i.BYTE&&(tt=i.RGB8I),V===i.SHORT&&(tt=i.RGB16I),V===i.INT&&(tt=i.RGB32I)),T===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(tt=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(tt=i.RGBA16UI),V===i.UNSIGNED_INT&&(tt=i.RGBA32UI),V===i.BYTE&&(tt=i.RGBA8I),V===i.SHORT&&(tt=i.RGBA16I),V===i.INT&&(tt=i.RGBA32I)),T===i.RGB&&(V===i.UNSIGNED_SHORT&&gt&&(tt=gt.RGB16_EXT),V===i.SHORT&&gt&&(tt=gt.RGB16_SNORM_EXT),V===i.UNSIGNED_INT_5_9_9_9_REV&&(tt=i.RGB9_E5),V===i.UNSIGNED_INT_10F_11F_11F_REV&&(tt=i.R11F_G11F_B10F)),T===i.RGBA){let et=ft?Vr:de.getTransfer(it);V===i.FLOAT&&(tt=i.RGBA32F),V===i.HALF_FLOAT&&(tt=i.RGBA16F),V===i.UNSIGNED_BYTE&&(tt=et===Se?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT&&gt&&(tt=gt.RGBA16_EXT),V===i.SHORT&&gt&&(tt=gt.RGBA16_SNORM_EXT),V===i.UNSIGNED_SHORT_4_4_4_4&&(tt=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(tt=i.RGB5_A1)}return(tt===i.R16F||tt===i.R32F||tt===i.RG16F||tt===i.RG32F||tt===i.RGBA16F||tt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function x(R,T){let V;return R?T===null||T===pi||T===Ds?V=i.DEPTH24_STENCIL8:T===Ze?V=i.DEPTH32F_STENCIL8:T===vr&&(V=i.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===pi||T===Ds?V=i.DEPTH_COMPONENT24:T===Ze?V=i.DEPTH_COMPONENT32F:T===vr&&(V=i.DEPTH_COMPONENT16),V}function w(R,T){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?T.mipmaps.length:1}function C(R){let T=new WeakRef(R);n.get(R).__ref=T,m.add(T),v.register(R,T,T)}function E(R){let T=n.get(R).__ref;T!==void 0&&(m.delete(T),v.unregister(T))}function L(R){U(R.target)}function B(R){k(R.target)}function U(R){R.removeEventListener("dispose",L),E(R),Q(R),R.isVideoTexture&&c.delete(R),R.isHTMLTexture&&u.delete(R)}function k(R){R.removeEventListener("dispose",B),E(R),nt(R)}function Y(){for(let R of m){let T=R.deref();T!==void 0&&(T.isRenderTarget===!0?k(T):U(T))}m.clear(),u.clear()}function Q(R){let T=n.get(R);if(T.__webglInit===void 0)return;let V=R.source,at=d.get(V);if(at){let it=at[T.__cacheKey];it.usedTimes--,it.usedTimes===0&&X(R),Object.keys(at).length===0&&d.delete(V)}n.remove(R)}function X(R){let T=n.get(R);i.deleteTexture(T.__webglTexture);let V=R.source,at=d.get(V);delete at[T.__cacheKey],a.memory.textures--}function nt(R){let T=n.get(R);T.__depthDisposeCallback&&T.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&U(V),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ft=0;ft<T.__webglFramebuffer[it].length;ft++)i.deleteFramebuffer(T.__webglFramebuffer[it][ft]);else i.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)i.deleteFramebuffer(T.__webglFramebuffer[it]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let at=R.textures;for(let it=0,ft=at.length;it<ft;it++){let gt=n.get(at[it]);gt.__webglTexture&&(i.deleteTexture(gt.__webglTexture),a.memory.textures--),n.remove(at[it])}n.remove(R)}let K=0;function W(){K=0}function st(){return K}function ut(R){K=R}function Rt(){let R=K;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),K+=1,R}function Z(R){let T=[];return T.push(R.wrapS),T.push(R.wrapT),T.push(R.wrapR||0),T.push(R.magFilter),T.push(R.minFilter),T.push(R.anisotropy),T.push(R.internalFormat),T.push(R.format),T.push(R.type),T.push(R.generateMipmaps),T.push(R.mipmapsAutoUpdate),T.push(R.premultiplyAlpha),T.push(R.flipY),T.push(R.unpackAlignment),T.push(R.colorSpace),T.join()}function pt(R,T){let V=n.get(R);if(R.isVideoTexture&&Je(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let at=R.image;if(at===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(at.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(V,R,T);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+T)}function At(R,T){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Te(V,R,T);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+T)}function rt(R,T){let V=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Te(V,R,T);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+T)}function ct(R,T){let V=n.get(R);if(R.version>0&&V.__version!==R.version){cn(V,R,T);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+T)}let Ot={[zi]:i.REPEAT,[Mi]:i.CLAMP_TO_EDGE,[fo]:i.MIRRORED_REPEAT},ge={[Fe]:i.NEAREST,[Wo]:i.NEAREST_MIPMAP_NEAREST,[Jc]:i.NEAREST_MIPMAP_LINEAR,[fn]:i.LINEAR,[sf]:i.LINEAR_MIPMAP_NEAREST,[Ls]:i.LINEAR_MIPMAP_LINEAR},Bt={[lf]:i.NEVER,[rh]:i.ALWAYS,[cf]:i.LESS,[ih]:i.LEQUAL,[hf]:i.EQUAL,[sh]:i.GEQUAL,[uf]:i.GREATER,[ff]:i.NOTEQUAL};function jt(R,T){let V=T.magFilter,at=T.minFilter;if(T.type===Ze&&T.format!==Si&&T.format!==Ei&&t.has("OES_texture_float_linear")===!1&&((V!==Fe||at!==Fe&&at!==Wo)&&Jn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),V=Fe,at=at!==Fe&&at!==fn&&T.mipmaps.length>0?Wo:Fe),i.texParameteri(R,i.TEXTURE_WRAP_S,Ot[T.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Ot[T.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Ot[T.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ge[V]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ge[at]),T.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,Bt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Fe||T.minFilter!==Jc&&T.minFilter!==Ls||T.type===Ze&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){let it=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,it.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function ce(R,T){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,T.addEventListener("dispose",L),C(T));let at=T.source,it=d.get(at);it===void 0&&(it={},d.set(at,it));let ft=Z(T);if(ft!==R.__cacheKey){it[ft]===void 0&&(it[ft]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[ft].usedTimes++;let gt=it[R.__cacheKey];gt!==void 0&&(it[R.__cacheKey].usedTimes--,gt.usedTimes===0&&X(T)),R.__cacheKey=ft,R.__webglTexture=it[ft].texture}return V}function Ht(R,T,V){return Math.floor(Math.floor(R/V)/T)}function Me(R,T,V,at){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,V,at,T.data);else{ft.sort((It,D)=>It.start-D.start);let gt=0;for(let It=1;It<ft.length;It++){let D=ft[gt],j=ft[It],ot=D.start+D.count,ht=Ht(j.start,T.width,4),yt=Ht(D.start,T.width,4);j.start<=ot+1&&ht===yt&&Ht(j.start+j.count-1,T.width,4)===ht?D.count=Math.max(D.count,j.start+j.count-D.start):(++gt,ft[gt]=j)}ft.length=gt+1;let tt=e.getParameter(i.UNPACK_ROW_LENGTH),et=e.getParameter(i.UNPACK_SKIP_PIXELS),dt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let It=0,D=ft.length;It<D;It++){let j=ft[It],ot=Math.floor(j.start/4),ht=Math.ceil(j.count/4),yt=ot%T.width,Mt=Math.floor(ot/T.width),Yt=ht,lt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,yt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt),e.texSubImage2D(i.TEXTURE_2D,0,yt,Mt,Yt,lt,V,at,T.data)}R.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,tt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,et),e.pixelStorei(i.UNPACK_SKIP_ROWS,dt)}}function Te(R,T,V){let at=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(at=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(at=i.TEXTURE_3D);let it=ce(R,T),ft=T.source;e.bindTexture(at,R.__webglTexture,i.TEXTURE0+V);let gt=n.get(ft);if(ft.version!==gt.__version||it===!0){if(e.activeTexture(i.TEXTURE0+V),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let lt=de.getPrimaries(de.workingColorSpace),ae=T.colorSpace===mi?null:de.getPrimaries(T.colorSpace),Gt=T.colorSpace===mi||lt===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt)}e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment);let et=_(T.image,!1,s.maxTextureSize);et=Xt(T,et);let dt=r.convert(T.format,T.colorSpace),It=r.convert(T.type),D=S(T.internalFormat,dt,It,T.normalized,T.colorSpace,T.isVideoTexture);jt(at,T);let j,ot=T.mipmaps,ht=T.isVideoTexture!==!0,yt=gt.__version===void 0||it===!0,Mt=ft.dataReady,Yt=w(T,et);if(T.isDepthTexture)D=x(T.format===Ei,T.type),yt&&(ht?e.texStorage2D(i.TEXTURE_2D,1,D,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,dt,It,null));else if(T.isDataTexture)if(ot.length>0){ht&&yt&&e.texStorage2D(i.TEXTURE_2D,Yt,D,ot[0].width,ot[0].height);for(let lt=0,ae=ot.length;lt<ae;lt++)j=ot[lt],ht?Mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,dt,It,j.data):e.texImage2D(i.TEXTURE_2D,lt,D,j.width,j.height,0,dt,It,j.data);T.generateMipmaps=!1}else ht?(yt&&e.texStorage2D(i.TEXTURE_2D,Yt,D,et.width,et.height),Mt&&Me(T,et,dt,It)):e.texImage2D(i.TEXTURE_2D,0,D,et.width,et.height,0,dt,It,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ht&&yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,D,ot[0].width,ot[0].height,et.depth);for(let lt=0,ae=ot.length;lt<ae;lt++)if(j=ot[lt],T.format!==rn)if(dt!==null)if(ht){if(Mt)if(T.layerUpdates.size>0){let Gt=ph(j.width,j.height,T.format,T.type);for(let St of T.layerUpdates){let oe=j.data.subarray(St*Gt/j.data.BYTES_PER_ELEMENT,(St+1)*Gt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,St,j.width,j.height,1,dt,oe)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,et.depth,dt,j.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,lt,D,j.width,j.height,et.depth,0,j.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,lt,0,0,0,j.width,j.height,et.depth,dt,It,j.data):e.texImage3D(i.TEXTURE_2D_ARRAY,lt,D,j.width,j.height,et.depth,0,dt,It,j.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ht&&yt&&e.texStorage2D(i.TEXTURE_2D,Yt,D,ot[0].width,ot[0].height);for(let lt=0,ae=ot.length;lt<ae;lt++)j=ot[lt],T.format!==rn?dt!==null?ht?Mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,dt,j.data):e.compressedTexImage2D(i.TEXTURE_2D,lt,D,j.width,j.height,0,j.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,j.width,j.height,dt,It,j.data):e.texImage2D(i.TEXTURE_2D,lt,D,j.width,j.height,0,dt,It,j.data)}else if(T.isDataArrayTexture)if(ht){if(yt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,D,et.width,et.height,et.depth),Mt)if(T.layerUpdates.size>0){let lt=ph(et.width,et.height,T.format,T.type);for(let ae of T.layerUpdates){let Gt=et.data.subarray(ae*lt/et.data.BYTES_PER_ELEMENT,(ae+1)*lt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ae,et.width,et.height,1,dt,It,Gt)}T.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,dt,It,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,D,et.width,et.height,et.depth,0,dt,It,et.data);else if(T.isData3DTexture)ht?(yt&&e.texStorage3D(i.TEXTURE_3D,Yt,D,et.width,et.height,et.depth),Mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,dt,It,et.data)):e.texImage3D(i.TEXTURE_3D,0,D,et.width,et.height,et.depth,0,dt,It,et.data);else if(T.isFramebufferTexture){if(yt)if(ht)e.texStorage2D(i.TEXTURE_2D,Yt,D,et.width,et.height);else{let lt=et.width,ae=et.height;for(let Gt=0;Gt<Yt;Gt++)e.texImage2D(i.TEXTURE_2D,Gt,D,lt,ae,0,dt,It,null),lt>>=1,ae>>=1}}else if(T.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let lt=i.canvas;if(lt.getAttribute("content")!=="drawable"&&lt.setAttribute("content","drawable"),et.hasAttribute("drawable")||et.setAttribute("drawable",""),et.parentNode!==lt){lt.appendChild(et),u.add(T),lt.onpaint=oe=>{let qe=oe.changedElements;for(let ai of u)qe.includes(ai.image)&&(ai.needsUpdate=!0)},lt.requestPaint();return}let ae;try{ae=lt.getElementImageDefaultSize(et)}catch(oe){if(oe.name!=="InvalidStateError")throw oe;lt.requestPaint();return}let Gt=Math.ceil(ae.width),St=Math.ceil(ae.height);if(Gt===0||St===0)return;(yt||R.__width!==Gt||R.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Gt,St,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=Gt,R.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,et,{width:Gt,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ot.length>0){if(ht&&yt){let lt=ee(ot[0]);e.texStorage2D(i.TEXTURE_2D,Yt,D,lt.width,lt.height)}for(let lt=0,ae=ot.length;lt<ae;lt++)j=ot[lt],ht?Mt&&e.texSubImage2D(i.TEXTURE_2D,lt,0,0,dt,It,j):e.texImage2D(i.TEXTURE_2D,lt,D,dt,It,j);T.generateMipmaps=!1}else if(ht){if(yt){let lt=ee(et);e.texStorage2D(i.TEXTURE_2D,Yt,D,lt.width,lt.height)}Mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,dt,It,et)}else e.texImage2D(i.TEXTURE_2D,0,D,dt,It,et);M(T)&&T.mipmapsAutoUpdate===!0&&y(at),gt.__version=ft.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function cn(R,T,V){if(T.image.length!==6)return;let at=ce(R,T),it=T.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let ft=n.get(it);if(it.version!==ft.__version||at===!0){e.activeTexture(i.TEXTURE0+V);let gt=de.getPrimaries(de.workingColorSpace),tt=T.colorSpace===mi?null:de.getPrimaries(T.colorSpace),et=T.colorSpace===mi||gt===tt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let dt=T.isCompressedTexture||T.image[0].isCompressedTexture,It=T.image[0]&&T.image[0].isDataTexture,D=[];for(let St=0;St<6;St++)!dt&&!It?D[St]=_(T.image[St],!0,s.maxCubemapSize):D[St]=It?T.image[St].image:T.image[St],D[St]=Xt(T,D[St]);let j=D[0],ot=r.convert(T.format,T.colorSpace),ht=r.convert(T.type),yt=S(T.internalFormat,ot,ht,T.normalized,T.colorSpace),Mt=T.isVideoTexture!==!0,Yt=ft.__version===void 0||at===!0,lt=it.dataReady,ae=w(T,j);jt(i.TEXTURE_CUBE_MAP,T);let Gt;if(T.isDepthTexture){if(yt=x(T.format===Ei,T.type),Yt)if(Mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,yt,j.width,j.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,j.width,j.height,0,ot,ht,null)}else if(dt){Mt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,yt,j.width,j.height);for(let St=0;St<6;St++){Gt=D[St].mipmaps;for(let oe=0;oe<Gt.length;oe++){let qe=Gt[oe];T.format!==rn?ot!==null?Mt?lt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,0,0,qe.width,qe.height,ot,qe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,yt,qe.width,qe.height,0,qe.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,0,0,qe.width,qe.height,ot,ht,qe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe,yt,qe.width,qe.height,0,ot,ht,qe.data)}}}else{if(Gt=T.mipmaps,Mt&&Yt){Gt.length>0&&ae++;let St=ee(D[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ae,yt,St.width,St.height)}for(let St=0;St<6;St++)if(It){Mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,D[St].width,D[St].height,ot,ht,D[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,D[St].width,D[St].height,0,ot,ht,D[St].data);for(let oe=0;oe<Gt.length;oe++){let ai=Gt[oe].image[St].image;Mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,0,0,ai.width,ai.height,ot,ht,ai.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,yt,ai.width,ai.height,0,ot,ht,ai.data)}}else{Mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ot,ht,D[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,yt,ot,ht,D[St]);for(let oe=0;oe<Gt.length;oe++){let qe=Gt[oe];Mt?lt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,0,0,ot,ht,qe.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,oe+1,yt,ot,ht,qe.image[St])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(i.TEXTURE_CUBE_MAP),ft.__version=it.version,T.onUpdate&&T.onUpdate(T)}R.__version=T.version}function De(R,T,V,at,it,ft){let gt=r.convert(V.format,V.colorSpace),tt=r.convert(V.type),et=S(V.internalFormat,gt,tt,V.normalized,V.colorSpace),dt=n.get(T),It=n.get(V);if(It.__renderTarget=T,!dt.__hasExternalTextures){let D=Math.max(1,T.width>>ft),j=Math.max(1,T.height>>ft);it===i.TEXTURE_3D||it===i.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,et,D,j,T.depth,0,gt,tt,null):e.texImage2D(it,ft,et,D,j,0,gt,tt,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,at,it,It.__webglTexture,0,Ue(T)):(it===i.TEXTURE_2D||it>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,at,it,It.__webglTexture,ft),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ri(R,T,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),T.depthBuffer){let at=T.depthTexture,it=at&&at.isDepthTexture?at.type:null,ft=x(T.stencilBuffer,it),gt=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(T),ft,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(T),ft,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ft,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,R)}else{let at=T.textures;for(let it=0;it<at.length;it++){let ft=at[it],gt=r.convert(ft.format,ft.colorSpace),tt=r.convert(ft.type),et=S(ft.internalFormat,gt,tt,ft.normalized,ft.colorSpace);mt(T)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ue(T),et,T.width,T.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ue(T),et,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,et,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function hn(R,T,V){let at=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=n.get(T.depthTexture);it.__renderTarget=T;let ft=at?T.depthTexture.image[0]:T.depthTexture.image;(!it.__webglTexture||ft.width!==T.width||ft.height!==T.height)&&(ft.width=T.width,ft.height=T.height,T.depthTexture.needsUpdate=!0),at?ct(T.depthTexture,0):pt(T.depthTexture,0);let gt=it.__webglTexture,tt=Ue(T),et=at?i.TEXTURE_CUBE_MAP_POSITIVE_X+V:i.TEXTURE_2D,dt=T.depthTexture.format===Ei?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(T.depthTexture.format===Si)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,et,gt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,dt,et,gt,0);else if(T.depthTexture.format===Ei)mt(T)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,dt,et,gt,0,tt):i.framebufferTexture2D(i.FRAMEBUFFER,dt,et,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Fn(R){let T=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==R.depthTexture){let at=R.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),at){let it=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,at.removeEventListener("dispose",it)};at.addEventListener("dispose",it),T.__depthDisposeCallback=it}T.__boundDepthTexture=at}if(R.depthTexture&&!T.__autoAllocateDepthBuffer)if(V)for(let at=0;at<6;at++)hn(T.__webglFramebuffer[at],R,at);else R.texture.mipmaps.length>0?hn(T.__webglFramebuffer[0],R,0):hn(T.__webglFramebuffer,R,0);else if(V){T.__webglDepthbuffer=[];for(let at=0;at<6;at++)if(e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[at]),T.__webglDepthbuffer[at]===void 0)T.__webglDepthbuffer[at]=i.createRenderbuffer(),ri(T.__webglDepthbuffer[at],R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer[at];i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),ri(T.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ft),i.framebufferRenderbuffer(i.FRAMEBUFFER,it,i.RENDERBUFFER,ft)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wn(R,T,V){let at=n.get(R);T!==void 0&&De(at.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&Fn(R)}function qn(R){let T=R.texture,V=n.get(R),at=n.get(T);R.addEventListener("dispose",B),C(R);let it=R.textures,ft=R.isWebGLCubeRenderTarget===!0,gt=it.length>1;if(gt||(at.__webglTexture===void 0&&(at.__webglTexture=i.createTexture()),at.__version=T.version,a.memory.textures++),ft){V.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){V.__webglFramebuffer[tt]=[];for(let et=0;et<T.mipmaps.length;et++)V.__webglFramebuffer[tt][et]=i.createFramebuffer()}else V.__webglFramebuffer[tt]=i.createFramebuffer()}else{if(T.mipmaps.length>0){V.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)V.__webglFramebuffer[tt]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(gt)for(let tt=0,et=it.length;tt<et;tt++){let dt=n.get(it[tt]);dt.__webglTexture===void 0&&(dt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&mt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let tt=0;tt<it.length;tt++){let et=it[tt];V.__webglColorRenderbuffer[tt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[tt]);let dt=r.convert(et.format,et.colorSpace),It=r.convert(et.type),D=S(et.internalFormat,dt,It,et.normalized,et.colorSpace,R.isXRRenderTarget===!0),j=Ue(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,j,D,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+tt,i.RENDERBUFFER,V.__webglColorRenderbuffer[tt])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),ri(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ft){e.bindTexture(i.TEXTURE_CUBE_MAP,at.__webglTexture),jt(i.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)De(V.__webglFramebuffer[tt][et],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else De(V.__webglFramebuffer[tt],R,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(T)?y(i.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let tt=0,et=it.length;tt<et;tt++){let dt=it[tt],It=n.get(dt),D=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(D=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(D,It.__webglTexture),jt(D,dt),De(V.__webglFramebuffer,R,dt,i.COLOR_ATTACHMENT0+tt,D,0),M(dt)&&y(D)}e.unbindTexture()}else{let tt=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(tt=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(tt,at.__webglTexture),jt(tt,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)De(V.__webglFramebuffer[et],R,T,i.COLOR_ATTACHMENT0,tt,et);else De(V.__webglFramebuffer,R,T,i.COLOR_ATTACHMENT0,tt,0);M(T)?y(tt):T.mipmaps.length>0&&i.texParameteri(tt,i.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&Fn(R)}function O(R){let T=R.textures;for(let V=0,at=T.length;V<at;V++){let it=T[V];if(M(it)&&it.mipmapsAutoUpdate===!0){let ft=b(R),gt=n.get(it).__webglTexture;e.bindTexture(ft,gt),y(ft),e.unbindTexture()}}}let Xn=[];function Ne(R){if(R.samples>0){if(mt(R)===!1){let T=R.textures,V=R.width,at=R.height,it=i.COLOR_BUFFER_BIT,ft=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,gt=n.get(R),tt=T.length>1;if(tt)for(let dt=0;dt<T.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let dt=0;dt<T.length;dt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=i.STENCIL_BUFFER_BIT)),tt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let It=n.get(T[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,It,0)}i.blitFramebuffer(0,0,V,at,0,0,V,at,it,i.NEAREST),l===!0&&(Xn.length=0,Xn.push(i.COLOR_ATTACHMENT0+dt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Xn.push(ft),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Xn))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),tt)for(let dt=0;dt<T.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,gt.__webglColorRenderbuffer[dt]);let It=n.get(T[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,gt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,It,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let T=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function Ue(R){return Math.min(s.maxSamples,R.samples)}function mt(R){let T=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Je(R){let T=a.render.frame;c.get(R)!==T&&(c.set(R,T),R.update())}function Xt(R,T){let V=R.colorSpace,at=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ts&&V!==mi&&(de.getTransfer(V)===Se?(at!==rn||it!==Cn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Zt("WebGLTextures: Unsupported texture color space:",V)),T}function ee(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Rt,this.resetTextureUnits=W,this.getTextureUnits=st,this.setTextureUnits=ut,this.setTexture2D=pt,this.setTexture2DArray=At,this.setTexture3D=rt,this.setTextureCube=ct,this.rebindTextures=Wn,this.setupRenderTarget=qn,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=Ne,this.setupDepthRenderbuffer=Fn,this.setupFrameBufferTexture=De,this.useMultisampledRTT=mt,this.dispose=Y}function bv(i,t){function e(n,s=mi){let r,a=de.getTransfer(s);if(n===Cn)return i.UNSIGNED_BYTE;if(n===Xo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Yo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Qc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===jc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$c)return i.BYTE;if(n===Kc)return i.SHORT;if(n===vr)return i.UNSIGNED_SHORT;if(n===qo)return i.INT;if(n===pi)return i.UNSIGNED_INT;if(n===Ze)return i.FLOAT;if(n===Pn)return i.HALF_FLOAT;if(n===th)return i.ALPHA;if(n===eh)return i.RGB;if(n===rn)return i.RGBA;if(n===Si)return i.DEPTH_COMPONENT;if(n===Ei)return i.DEPTH_STENCIL;if(n===Zo)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===cs)return i.RG;if(n===$o)return i.RG_INTEGER;if(n===Ko)return i.RGBA_INTEGER;if(n===oa||n===la||n===ca||n===ha)if(a===Se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===oa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===oa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===jo||n===tl||n===el)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Qo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===el)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===il||n===sl||n===rl||n===al||n===ua||n===ol)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===nl||n===il)return a===Se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===sl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return r.COMPRESSED_R11_EAC;if(n===al)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ua)return r.COMPRESSED_RG11_EAC;if(n===ol)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===ll||n===cl||n===hl||n===ul||n===fl||n===dl||n===pl||n===ml||n===gl||n===xl||n===vl||n===_l||n===yl||n===Ml)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ll)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===cl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ul)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===dl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===pl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===gl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===xl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===vl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===_l)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yl)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ml)return a===Se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===bl||n===wl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Sl)return a===Se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===wl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Tl||n===Al||n===fa||n===El)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Al)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===El)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var wv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Tv=`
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

}`,Ch=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Jr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new En({vertexShader:wv,fragmentShader:Tv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ne(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new Ch,g={},_=e.getContextAttributes(),M=null,y=null,b=[],S=[],x=new Tt,w=null,C=null,E=new An;E.viewport=new be;let L=new An;L.viewport=new be;let B=[E,L],U=new Vo,k=null,Y=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let pt=b[Z];return pt===void 0&&(pt=new sr,b[Z]=pt),pt.getTargetRaySpace()},this.getControllerGrip=function(Z){let pt=b[Z];return pt===void 0&&(pt=new sr,b[Z]=pt),pt.getGripSpace()},this.getHand=function(Z){let pt=b[Z];return pt===void 0&&(pt=new sr,b[Z]=pt),pt.getHandSpace()};function Q(Z){let pt=S.indexOf(Z.inputSource);if(pt===-1)return;let At=b[pt];At!==void 0&&(At.update(Z.inputSource,Z.frame,h||a),At.dispatchEvent({type:Z.type,data:Z.inputSource}))}function X(){s.removeEventListener("select",Q),s.removeEventListener("selectstart",Q),s.removeEventListener("selectend",Q),s.removeEventListener("squeeze",Q),s.removeEventListener("squeezestart",Q),s.removeEventListener("squeezeend",Q),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<b.length;Z++){let pt=S[Z];pt!==null&&(S[Z]=null,b[Z].disconnect(pt))}k=null,Y=null,p.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(M),d=null,f=null,u=null,s=null,y=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),C!==null){let Z=C.camera;Z.fov=C.fov,Z.zoom=C.zoom,Z.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Z){h=Z},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",Q),s.addEventListener("selectstart",Q),s.addEventListener("selectend",Q),s.addEventListener("squeeze",Q),s.addEventListener("squeezestart",Q),s.addEventListener("squeezeend",Q),s.addEventListener("end",X),s.addEventListener("inputsourceschange",nt),_.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,rt=null,ct=null;_.depth&&(ct=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=_.stencil?Ei:Si,rt=_.stencil?Ds:pi);let Ot={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Ke(f.textureWidth,f.textureHeight,{format:rn,type:Cn,depthTexture:new ki(f.textureWidth,f.textureHeight,rt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Ke(d.framebufferWidth,d.framebufferHeight,{format:rn,type:Cn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function nt(Z){for(let pt=0;pt<Z.removed.length;pt++){let At=Z.removed[pt],rt=S.indexOf(At);rt>=0&&(S[rt]=null,b[rt].disconnect(At))}for(let pt=0;pt<Z.added.length;pt++){let At=Z.added[pt],rt=S.indexOf(At);if(rt===-1){for(let Ot=0;Ot<b.length;Ot++)if(Ot>=S.length){S.push(At),rt=Ot;break}else if(S[Ot]===null){S[Ot]=At,rt=Ot;break}if(rt===-1)break}let ct=b[rt];ct&&ct.connect(At)}}function K(Z,pt){pt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(pt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let pt=Z.near,At=Z.far;p.texture!==null&&(p.depthNear>0&&(pt=p.depthNear),p.depthFar>0&&(At=p.depthFar)),U.near=L.near=E.near=pt,U.far=L.far=E.far=At,(k!==U.near||Y!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),k=U.near,Y=U.far),U.layers.mask=Z.layers.mask|6,E.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let rt=Z.parent,ct=U.cameras;K(U,rt);for(let Ot=0;Ot<ct.length;Ot++)K(ct[Ot],rt);U.projectionMatrix.copy(E.projectionMatrix),U.projectionMatrixInverse.copy(E.projectionMatrixInverse),C===null&&Z.isPerspectiveCamera&&(C={camera:Z,fov:Z.fov,zoom:Z.zoom}),W(Z,U,rt)};function W(Z,pt,At){At===null?Z.matrix.copy(pt.matrixWorld):(Z.matrix.copy(At.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(pt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(pt.projectionMatrix),Z.projectionMatrixInverse.copy(pt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=mo*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(Z){l=Z,f!==null&&(f.fixedFoveation=Z),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Z){return g[Z]};let st=null;function ut(Z,pt){if(c=pt.getViewerPose(h||a),m=pt,c!==null){let At=c.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let rt=!1;At.length!==U.cameras.length&&(U.cameras.length=0,rt=!0);for(let Bt=0;Bt<At.length;Bt++){let jt=At[Bt],ce=null;if(d!==null)ce=d.getViewport(jt);else{let Me=u.getViewSubImage(f,jt);ce=Me.viewport,Bt===0&&(t.setRenderTargetTextures(y,Me.colorTexture,Me.depthStencilTexture),t.setRenderTarget(y))}let Ht=B[Bt];Ht===void 0&&(Ht=new An,Ht.layers.enable(Bt),Ht.viewport=new be,B[Bt]=Ht),Ht.matrix.fromArray(jt.transform.matrix),Ht.matrix.decompose(Ht.position,Ht.quaternion,Ht.scale),Ht.projectionMatrix.fromArray(jt.projectionMatrix),Ht.projectionMatrixInverse.copy(Ht.projectionMatrix).invert(),Ht.viewport.set(ce.x,ce.y,ce.width,ce.height),Bt===0&&(U.matrix.copy(Ht.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),rt===!0&&U.cameras.push(Ht)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let Bt=u.getDepthInformation(At[0]);Bt&&Bt.isValid&&Bt.texture&&p.init(Bt,s.renderState)}if(ct&&ct.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let Bt=0;Bt<At.length;Bt++){let jt=At[Bt].camera;if(jt){let ce=g[jt];ce||(ce=new Jr,g[jt]=ce);let Ht=u.getCameraImage(jt);ce.sourceTexture=Ht}}}}for(let At=0;At<b.length;At++){let rt=S[At],ct=b[At];rt!==null&&ct!==void 0&&ct.update(rt,pt,h||a)}st&&st(Z,pt),pt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:pt}),m=null}let Rt=new Hf;Rt.setAnimationLoop(ut),this.setAnimationLoop=function(Z){st=Z},this.dispose=function(){}}},Av=new me,jf=new te;jf.set(-1,0,0,0,1,0,0,0,1);function Ev(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,uh(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,M,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),c(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,y)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,M):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===pn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===pn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),M=_.envMap,y=_.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Av.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jf),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===pn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Rv(i,t,e,n){let s={},r={};function a(_,M){let y=M.program;n.uniformBlockBinding(_,y,s[_.id])}function o(_,M){let y=s[_.id];y===void 0&&(m(_),y=l(_),s[_.id]=y,_.addEventListener("dispose",p));let b=M.program;n.updateUBOMapping(_,b);let S=t.render.frame;r[_.id]!==S&&(h(_),r[_.id]=S)}function l(_){let M=i.createBuffer(),y=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(_){let M=s[_.id],y=_.uniforms,b=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let S=0,x=y.length;S<x;S++){let w=y[S];if(Array.isArray(w))for(let C=0,E=w.length;C<E;C++)c(w[C],S,C,b);else c(w,S,0,b)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function c(_,M,y,b){if(f(_,M,y,b)===!0){let S=_.__offset,x=_.value;if(Array.isArray(x)){let w=0;for(let C=0;C<x.length;C++){let E=x[C],L=v(E,!0);u(E,_.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,_.__data)}}function u(_,M,y){typeof _=="number"||typeof _=="boolean"?M[y]=_:_.isMatrix3?(M[y]=_.elements[0],M[y+1]=_.elements[1],M[y+2]=_.elements[2],M[y+3]=0,M[y+4]=_.elements[3],M[y+5]=_.elements[4],M[y+6]=_.elements[5],M[y+7]=0,M[y+8]=_.elements[6],M[y+9]=_.elements[7],M[y+10]=_.elements[8],M[y+11]=0):ArrayBuffer.isView(_)?M.set(_.subarray(0,M.length-y),y):_.toArray(M,y)}function f(_,M,y,b){let S=_.value,x=M+"_"+y;if(Array.isArray(S)){b[x]===void 0&&(b[x]=[]);let w=b[x],C=!1;for(let E=0;E<S.length;E++)d(S[E],w,E)===!0&&(C=!0);return C}return d(S,b,x)}function d(_,M,y){if(M[y]===void 0)return typeof _=="number"||typeof _=="boolean"?M[y]=_:ArrayBuffer.isView(_)?M[y]=_.slice():M[y]=_.clone(),!0;{let b=M[y];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return M[y]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function m(_){let M=_.uniforms,y=0,b=16;for(let x=0,w=M.length;x<w;x++){let C=Array.isArray(M[x])?M[x]:[M[x]];for(let E=0,L=C.length;E<L;E++){let B=C[E],U=Array.isArray(B.value)?B.value:[B.value],k=Array.isArray(M[x])||Array.isArray(B.value),Y=y;for(let X=0,nt=U.length;X<nt;X++){let K=U[X],W=v(K,k),st=y%b,ut=st%W.boundary,Rt=st+ut;y+=ut,Rt!==0&&b-Rt<W.storage&&(y+=b-Rt),X===0&&(Y=y),y+=W.storage}let Q=B.type==="int"?Int32Array:B.type==="uint"?Uint32Array:Float32Array;B.__data=new Q((y-Y)/Float32Array.BYTES_PER_ELEMENT),B.__offset=Y}}let S=y%b;return S>0&&(y+=b-S),_.__size=y,_.__cache={},this}function v(_,M){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=16,y.storage=48):_.isMatrix4?(y.boundary=16,y.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(y.boundary=16,y.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(_){let M=_.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var Cv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ri=null;function Pv(){return Ri===null&&(Ri=new Ai(Cv,16,16,cs,Pn),Ri.name="DFG_LUT",Ri.minFilter=fn,Ri.magFilter=fn,Ri.wrapS=Mi,Ri.wrapT=Mi,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}var Nl=class{constructor(t={}){let{canvas:e=pf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=Cn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,p=new Set([Ko,$o,Jo]),g=new Set([Cn,pi,vr,Ds,Xo,Yo]),_=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,S=null,x=[],w=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,L=!1,B=null,U=null,k=null,Y=null;this._outputColorSpace=un;let Q=0,X=0,nt=null,K=-1,W=null,st=new be,ut=new be,Rt=null,Z=new Vt(0),pt=0,At=e.width,rt=e.height,ct=1,Ot=null,ge=null,Bt=new be(0,0,At,rt),jt=new be(0,0,At,rt),ce=!1,Ht=new is,Me=new yo,Te=!1,cn=!1,De=new me,ri=new N,hn=new be,Fn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Wn=!1;function qn(){return nt===null?ct:1}let O=n;function Xn(A,F){return e.getContext(A,F)}let Ne,Ue,mt,Je,Xt,ee,R,T,V,at,it,ft,gt,tt,et,dt,It,D,j,ot,ht,yt,Mt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",ae,!1),e.addEventListener("webglcontextrestored",Gt,!1),e.addEventListener("webglcontextcreationerror",St,!1),O===null){let F="webgl2";if(O=Xn(F,A),O===null)throw Xn(F)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(A){throw e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),Zt("WebGLRenderer: "+A.message),A}function Yt(){Ne=new Gg(O),Ne.init(),ht=new bv(O,Ne),Ue=new Pg(O,Ne,t,ht),mt=new Mv(O,Ne),Ue.reversedDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),U=O.createFramebuffer(),k=O.createFramebuffer(),Y=O.createFramebuffer(),Je=new Wg(O),Xt=new ov,ee=new Sv(O,Ne,mt,Xt,Ue,ht,Je),R=new kg(E),T=new Hp(O),yt=new Rg(O,T),V=new Vg(O,T,Je,yt),at=new Xg(O,V,T,yt,Je),D=new qg(O,Ue,ee),et=new Ig(Xt),it=new av(E,R,Ne,Ue,yt,et),ft=new Ev(E,Xt),gt=new cv,tt=new mv(Ne),It=new Eg(E,R,mt,at,m,l),dt=new yv(E,at,Ue),Mt=new Rv(O,Je,Ue,mt),j=new Cg(O,Ne,Je),ot=new Hg(O,Ne,Je),Je.programs=it.programs,E.capabilities=Ue,E.extensions=Ne,E.properties=Xt,E.renderLists=gt,E.shadowMap=dt,E.state=mt,E.info=Je}v!==Cn&&(C=new Zg(v,e.width,e.height,o,s,r));let lt=new Ph(E,O);this.xr=lt,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){let A=Ne.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ne.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(A){A===void 0||A===ct||(ct=A,this.setSize(At,rt,!1))},this.getSize=function(A){return A.set(At,rt)},this.setSize=function(A,F,J=!0){if(lt.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,rt=F,e.width=Math.floor(A*ct),e.height=Math.floor(F*ct),J===!0&&(e.style.width=A+"px",e.style.height=F+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(At*ct,rt*ct).floor()},this.setDrawingBufferSize=function(A,F,J){At=A,rt=F,ct=J,e.width=Math.floor(A*J),e.height=Math.floor(F*J),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,F)},this.setEffects=function(A){if(v===Cn){Zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let F=0;F<A.length;F++)if(A[F].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(st)},this.getViewport=function(A){return A.copy(Bt)},this.setViewport=function(A,F,J,H){A.isVector4?Bt.set(A.x,A.y,A.z,A.w):Bt.set(A,F,J,H),mt.viewport(st.copy(Bt).multiplyScalar(qn()).round())},this.getScissor=function(A){return A.copy(jt)},this.setScissor=function(A,F,J,H){A.isVector4?jt.set(A.x,A.y,A.z,A.w):jt.set(A,F,J,H),mt.scissor(ut.copy(jt).multiplyScalar(qn()).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(A){mt.setScissorTest(ce=A)},this.setOpaqueSort=function(A){Ot=A},this.setTransparentSort=function(A){ge=A},this.getClearColor=function(A){return A.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor(...arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha(...arguments)},this.clear=function(A=!0,F=!0,J=!0){let H=0;if(A){let q=!1;if(nt!==null){let xt=nt.texture.format;q=p.has(xt)}if(q){let xt=nt.texture.type,Dt=g.has(xt),vt=It.getClearColor(),wt=It.getClearAlpha(),Wt=vt.r,$t=vt.g,fe=vt.b;Dt?(_[0]=Wt,_[1]=$t,_[2]=fe,_[3]=wt,O.clearBufferuiv(O.COLOR,0,_)):(M[0]=Wt,M[1]=$t,M[2]=fe,M[3]=wt,O.clearBufferiv(O.COLOR,0,M))}else H|=O.COLOR_BUFFER_BIT}F&&(H|=O.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(H|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&O.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){e.removeEventListener("webglcontextlost",ae,!1),e.removeEventListener("webglcontextrestored",Gt,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),It.dispose(),gt.dispose(),tt.dispose(),ee.dispose(),Xt.dispose(),R.dispose(),at.dispose(),V.dispose(),yt.dispose(),Mt.dispose(),it.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Xh),lt.removeEventListener("sessionend",Yh),xs.stop()};function ae(A){A.preventDefault(),lh("WebGLRenderer: Context Lost."),L=!0}function Gt(){lh("WebGLRenderer: Context Restored."),L=!1;let A=Je.autoReset,F=dt.enabled,J=dt.autoUpdate,H=dt.needsUpdate,q=dt.type;Yt(),Je.autoReset=A,dt.enabled=F,dt.autoUpdate=J,dt.needsUpdate=H,dt.type=q}function St(A){Zt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function oe(A){let F=A.target;F.removeEventListener("dispose",oe),qe(F)}function qe(A){ai(A),Xt.remove(A)}function ai(A){let F=Xt.get(A).programs;F!==void 0&&(F.forEach(function(J){it.releaseProgram(J)}),(A.isShaderMaterial||A.isNodeMaterial)&&it.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,J,H,q,xt){F===null&&(F=Fn);let Dt=q.isMesh&&q.matrixWorld.determinantAffine()<0,vt=Bd(A,F,J,H,q);mt.setMaterial(H,Dt);let wt=J.index,Wt=1;if(H.wireframe===!0){if(wt=V.getWireframeAttribute(J),wt===void 0)return;Wt=2}let $t=J.drawRange,fe=J.attributes.position,zt=$t.start*Wt,he=($t.start+$t.count)*Wt;xt!==null&&(zt=Math.max(zt,xt.start*Wt),he=Math.min(he,(xt.start+xt.count)*Wt)),wt!==null?(zt=Math.max(zt,0),he=Math.min(he,wt.count)):fe!=null&&(zt=Math.max(zt,0),he=Math.min(he,fe.count));let Be=he-zt;if(Be<0||Be===1/0)return;yt.setup(q,H,vt,J,wt);let Ce,Ee=j;if(wt!==null&&(Ce=T.get(wt),Ee=ot,Ee.setIndex(Ce)),q.isMesh)H.wireframe===!0?(mt.setLineWidth(H.wireframeLinewidth*qn()),Ee.setMode(O.LINES)):Ee.setMode(O.TRIANGLES);else if(q.isLine){let xn=H.linewidth;xn===void 0&&(xn=1),mt.setLineWidth(xn*qn()),q.isLineSegments?Ee.setMode(O.LINES):q.isLineLoop?Ee.setMode(O.LINE_LOOP):Ee.setMode(O.LINE_STRIP)}else q.isPoints?Ee.setMode(O.POINTS):q.isSprite&&Ee.setMode(O.TRIANGLES);if(q.isBatchedMesh)if(Ne.get("WEBGL_multi_draw"))Ee.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let xn=q._multiDrawStarts,Nt=q._multiDrawCounts,Tn=q._multiDrawCount,_e=wt?T.get(wt).bytesPerElement:1,vs=Xt.get(H).currentProgram.getUniforms();for(let vn=0;vn<Tn;vn++)vs.setValue(O,"_gl_DrawID",vn),Ee.render(xn[vn]/_e,Nt[vn])}else if(q.isInstancedMesh)Ee.renderInstances(zt,Be,q.count);else if(J.isInstancedBufferGeometry){let xn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,xn);Ee.renderInstances(zt,Be,Nt)}else Ee.render(zt,Be)};function qh(A,F,J,H){B!==null&&A.isNodeMaterial&&B.setObject(H,A),Te===!0&&et.setState(A,J,!1),A.transparent===!0&&A.side===mn&&A.forceSinglePass===!1?(A.side=pn,A.needsUpdate=!0,Lr(A,F,H),A.side=os,A.needsUpdate=!0,Lr(A,F,H),A.side=mn):Lr(A,F,H)}this.compile=function(A,F,J=null){J===null&&(J=A),B!==null&&B.renderStart(A,F,J),S=tt.get(J),S.init(F),w.push(S),J.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),A!==J&&A.traverseVisible(function(q){q.isLight&&q.layers.test(F.layers)&&(S.pushLight(q),q.castShadow&&S.pushShadow(q))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),cn=this.localClippingEnabled,Te=et.init(this.clippingPlanes,cn),Te===!0&&et.setGlobalState(this.clippingPlanes,F),B!==null&&dt.render(S.state.shadowsArray,J,F);let H=new Set;return A.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let xt=q.material;if(xt)if(Array.isArray(xt))for(let Dt=0;Dt<xt.length;Dt++){let vt=xt[Dt];qh(vt,J,F,q),H.add(vt)}else qh(xt,J,F,q),H.add(xt)}),S=w.pop(),B!==null&&B.renderEnd(),H},this.compileAsync=function(A,F,J=null){let H=this.compile(A,F,J);return new Promise(q=>{function xt(){if(H.forEach(function(Dt){let wt=Xt.get(Dt).currentProgram;(wt===void 0||wt.isReady())&&H.delete(Dt)}),H.size===0){q(A);return}setTimeout(xt,10)}Ne.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let Ql=null;function Ud(A){Ql&&Ql(A)}function Xh(){xs.stop()}function Yh(){xs.start()}let xs=new Hf;xs.setAnimationLoop(Ud),typeof self<"u"&&xs.setContext(self),this.setAnimationLoop=function(A){Ql=A,lt.setAnimationLoop(A),A===null?xs.stop():xs.start()},lt.addEventListener("sessionstart",Xh),lt.addEventListener("sessionend",Yh),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){Zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;B!==null&&B.renderStart(A,F);let J=lt.enabled===!0&&lt.isPresenting===!0,H=C!==null&&(nt===null||J)&&C.begin(E,nt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(F),F=lt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,F,nt),S=tt.get(A,w.length),S.init(F),S.state.textureUnits=ee.getTextureUnits(),w.push(S),De.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),F.isArrayCamera?Me.setFromArrayCamera(F):Ht.setFromProjectionMatrix(De,Zn,F.reversedDepth),cn=this.localClippingEnabled,Te=et.init(this.clippingPlanes,cn),b=gt.get(A,x.length),b.init(),x.push(b),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let Dt=E.xr.getDepthSensingMesh();Dt!==null&&jl(Dt,F,-1/0,E.sortObjects)}jl(A,F,0,E.sortObjects),b.finish(),B!==null&&B.updateLights(S.state.lightsArray),E.sortObjects===!0&&b.sort(Ot,ge),Wn=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Wn&&It.addToRenderList(b,A),this.info.autoReset===!0&&this.info.reset(),Te===!0&&et.beginShadows();let q=S.state.shadowsArray;if(dt.render(q,A,F),Te===!0&&et.endShadows(),(H&&C.hasRenderPass())===!1){let Dt=b.opaque,vt=b.transmissive;if(S.setupLights(),F.isArrayCamera){let wt=F.cameras;if(vt.length>0)for(let Wt=0,$t=wt.length;Wt<$t;Wt++){let fe=wt[Wt];Jh(Dt,vt,A,fe)}Wn&&It.render(A);for(let Wt=0,$t=wt.length;Wt<$t;Wt++){let fe=wt[Wt];Zh(b,A,fe,fe.viewport)}}else vt.length>0&&Jh(Dt,vt,A,F),Wn&&It.render(A),Zh(b,A,F)}nt!==null&&X===0&&(ee.updateMultisampleRenderTarget(nt),ee.updateRenderTargetMipmap(nt)),H&&C.end(E),A.isScene===!0&&A.onAfterRender(E,A,F),yt.resetDefaultState(),K=-1,W=null,w.pop(),w.length>0?(S=w[w.length-1],ee.setTextureUnits(S.state.textureUnits),Te===!0&&et.setGlobalState(E.clippingPlanes,S.state.camera)):S=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,B!==null&&B.renderEnd()};function jl(A,F,J,H){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let Dt=F.isArrayCamera?Me:Ht;if(!A.frustumCulled||A.intersectsFrustum(Dt)){H&&hn.setFromMatrixPosition(A.matrixWorld).applyMatrix4(De);let vt=at.update(A),wt=A.material;wt.visible&&b.push(A,vt,wt,J,hn.z,null,F)}}else if(A.isMesh||A.isLine||A.isPoints){let Dt=F.isArrayCamera?Me:Ht;if(!A.frustumCulled||A.intersectsFrustum(Dt)){let vt=at.update(A),wt=A.material;if(H&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),hn.copy(A.boundingSphere.center)):(vt.boundingSphere===null&&vt.computeBoundingSphere(),hn.copy(vt.boundingSphere.center)),hn.applyMatrix4(A.matrixWorld).applyMatrix4(De)),Array.isArray(wt)){let Wt=vt.groups;for(let $t=0,fe=Wt.length;$t<fe;$t++){let zt=Wt[$t],he=wt[zt.materialIndex];he&&he.visible&&b.push(A,vt,he,J,hn.z,zt,F)}}else wt.visible&&b.push(A,vt,wt,J,hn.z,null,F)}}}let xt=A.children;for(let Dt=0,vt=xt.length;Dt<vt;Dt++)jl(xt[Dt],F,J,H)}function Zh(A,F,J,H){let{opaque:q,transmissive:xt,transparent:Dt}=A;S.setupLightsView(J),Te===!0&&et.setGlobalState(E.clippingPlanes,J),H&&mt.viewport(st.copy(H)),q.length>0&&Ra(q,F,J),xt.length>0&&Ra(xt,F,J),Dt.length>0&&Ra(Dt,F,J),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function Jh(A,F,J,H){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[H.id]===void 0){let zt=Ne.has("EXT_color_buffer_half_float")||Ne.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[H.id]=new Ke(1,1,{generateMipmaps:!0,type:zt?Pn:Cn,minFilter:Ls,samples:Math.max(4,Ue.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:de.workingColorSpace})}let xt=S.state.transmissionRenderTarget[H.id],Dt=H.viewport||st;xt.setSize(Dt.z*E.transmissionResolutionScale,Dt.w*E.transmissionResolutionScale);let vt=E.getRenderTarget(),wt=E.getActiveCubeFace(),Wt=E.getActiveMipmapLevel();E.setRenderTarget(xt),E.getClearColor(Z),pt=E.getClearAlpha(),pt<1&&E.setClearColor(16777215,.5),E.clear(),Wn&&It.render(J);let $t=E.toneMapping;E.toneMapping=ni;let fe=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),S.setupLightsView(H),Te===!0&&et.setGlobalState(E.clippingPlanes,H),Ra(A,J,H),ee.updateMultisampleRenderTarget(xt),ee.updateRenderTargetMipmap(xt),Ne.has("WEBGL_multisampled_render_to_texture")===!1){let zt=!1;for(let he=0,Be=F.length;he<Be;he++){let Ce=F[he],{object:Ee,geometry:xn,material:Nt,group:Tn}=Ce;if(Nt.side===mn&&Ee.layers.test(H.layers)){let _e=Nt.side;Nt.side=pn,Nt.needsUpdate=!0,$h(Ee,J,H,xn,Nt,Tn),Nt.side=_e,Nt.needsUpdate=!0,zt=!0}}zt===!0&&(ee.updateMultisampleRenderTarget(xt),ee.updateRenderTargetMipmap(xt))}E.setRenderTarget(vt,wt,Wt),E.setClearColor(Z,pt),fe!==void 0&&(H.viewport=fe),E.toneMapping=$t}function Ra(A,F,J){let H=F.isScene===!0?F.overrideMaterial:null;for(let q=0,xt=A.length;q<xt;q++){let Dt=A[q],{object:vt,geometry:wt,group:Wt}=Dt,$t=Dt.material;$t.allowOverride===!0&&H!==null&&($t=H),vt.layers.test(J.layers)&&$h(vt,F,J,wt,$t,Wt)}}function $h(A,F,J,H,q,xt){B!==null&&q.isNodeMaterial&&B.setObject(A,q),A.onBeforeRender(E,F,J,H,q,xt),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(E,F,J,H,A,xt),q.transparent===!0&&q.side===mn&&q.forceSinglePass===!1?(q.side=pn,q.needsUpdate=!0,E.renderBufferDirect(J,F,H,q,A,xt),q.side=os,q.needsUpdate=!0,E.renderBufferDirect(J,F,H,q,A,xt),q.side=mn):E.renderBufferDirect(J,F,H,q,A,xt),A.onAfterRender(E,F,J,H,q,xt)}function Kh(A){let F=0;for(let J of A)J.texture!==null&&F++;return F}function Lr(A,F,J){F.isScene!==!0&&(F=Fn);let H=Xt.get(A),q=S.state.lights,xt=S.state.shadowsArray,Dt=q.state.version,vt=it.getParameters(A,q.state,xt,F,J,S.state.lightProbeGridArray),wt=it.getProgramCacheKey(vt),Wt=H.programs;H.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?F.environment:null,H.fog=F.fog;let $t=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;H.envMap=R.get(A.envMap||H.environment,$t),H.envMapRotation=H.environment!==null&&A.envMap===null?F.environmentRotation:A.envMapRotation,Wt===void 0&&(A.addEventListener("dispose",oe),Wt=new Map,H.programs=Wt,H.programVariants=new Map);let fe=Wt.get(wt);if(fe!==void 0){if(H.currentProgram===fe&&H.lightsStateVersion===Dt)return jh(A,vt),fe}else vt.uniforms=it.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,J,vt),A.onBeforeCompile(vt,E),fe=it.acquireProgram(vt,wt),Wt.set(wt,fe),H.uniforms=vt.uniforms;let zt=H.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(zt.clippingPlanes=et.uniform),jh(A,vt),H.needsLights=zd(A),H.lightsStateVersion=Dt,H.needsLights&&(zt.ambientLightColor.value=q.state.ambient,zt.sunLights.value=q.state.sun,zt.sunLightShadows.value=q.state.sunShadow,zt.directionalLights.value=q.state.directional,zt.directionalLightShadows.value=q.state.directionalShadow,zt.spotLights.value=q.state.spot,zt.spotLightShadows.value=q.state.spotShadow,zt.rectAreaLights.value=q.state.rectArea,zt.ltc_1.value=q.state.rectAreaLTC1,zt.ltc_2.value=q.state.rectAreaLTC2,zt.pointLights.value=q.state.point,zt.pointLightShadows.value=q.state.pointShadow,zt.hemisphereLights.value=q.state.hemi,zt.sunShadowMatrix.value=q.state.sunShadowMatrix,zt.sunShadowCascade.value=q.state.sunShadowCascade,zt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,zt.spotLightMatrix.value=q.state.spotLightMatrix,zt.spotLightMap.value=q.state.spotLightMap,zt.pointShadowMatrix.value=q.state.pointShadowMatrix),H.numLightProbeGrids=Kh(S.state.lightProbeGridArray),H.currentProgram=fe,H.uniformsList=null,fe}function Fd(A,F,J,H,q){let xt=Xt.get(A),Dt=xt.currentProgram.id+","+H+","+q,vt=xt.programVariants.get(Dt);return vt===void 0?(vt=Lr(A,F,J),xt.programVariants.set(Dt,vt)):(xt.currentProgram=vt,xt.uniformsList=null,xt.outputColorSpace=H,xt.toneMapping=q),vt}function Qh(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=_r.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function jh(A,F){let J=Xt.get(A);J.outputColorSpace=F.outputColorSpace,J.batching=F.batching,J.batchingColor=F.batchingColor,J.instancing=F.instancing,J.instancingColor=F.instancingColor,J.instancingMorph=F.instancingMorph,J.skinning=F.skinning,J.morphTargets=F.morphTargets,J.morphNormals=F.morphNormals,J.morphColors=F.morphColors,J.morphTargetsCount=F.morphTargetsCount,J.numClippingPlanes=F.numClippingPlanes,J.numIntersection=F.numClipIntersection,J.vertexAlphas=F.vertexAlphas,J.vertexTangents=F.vertexTangents,J.toneMapping=F.toneMapping}function Bd(A,F,J,H,q){F.isScene!==!0&&(F=Fn),ee.resetTextureUnits();let xt=F.fog,Dt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?F.environment:null,vt=nt===null?E.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:de.workingColorSpace,wt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,Wt=R.get(H.envMap||Dt,wt),$t=H.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,fe=!!J.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),zt=!!J.morphAttributes.position,he=!!J.morphAttributes.normal,Be=!!J.morphAttributes.color,Ce=ni;H.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(Ce=E.toneMapping);let Ee=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,xn=Ee!==void 0?Ee.length:0,Nt=Xt.get(H),Tn=S.state.lights;if(Te===!0&&(cn===!0||A!==W)){let Ie=A===W&&H.id===K;et.setState(H,A,Ie)}let _e=!1,vs=!1;H.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==Tn.state.version||q.isBatchedMesh&&Nt.batching===!1||!q.isBatchedMesh&&Nt.batching===!0||q.isBatchedMesh&&Nt.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&Nt.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&Nt.instancing===!1||!q.isInstancedMesh&&Nt.instancing===!0||q.isSkinnedMesh&&Nt.skinning===!1||!q.isSkinnedMesh&&Nt.skinning===!0||q.isInstancedMesh&&Nt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&Nt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&Nt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&Nt.instancingMorph===!1&&q.morphTexture!==null||Nt.envMap!==Wt||H.fog===!0&&Nt.fog!==xt||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==et.numPlanes||Nt.numIntersection!==et.numIntersection)||Nt.vertexAlphas!==$t||Nt.vertexTangents!==fe||Nt.morphTargets!==zt||Nt.morphNormals!==he||Nt.morphColors!==Be||Nt.morphTargetsCount!==xn||Nt.numLightProbeGrids!==Kh(S.state.lightProbeGridArray)?_e=!0:(Nt.outputColorSpace!==vt||Nt.toneMapping!==Ce)&&(vs=!0):(_e=!0,Nt.__version=H.version);let vn=Nt.currentProgram;(_e===!0||vs===!0)&&(vn=vs===!0?Fd(H,F,q,vt,Ce):Lr(H,F,q),B&&H.isNodeMaterial&&B.onUpdateProgram(H,vn,Nt));let Ca=!1,Zi=!1,_s=!1,ve=vn.getUniforms(),sn=Nt.uniforms;if(mt.useProgram(vn.program)&&(Ca=!0,Zi=!0,_s=!0),H.id!==K&&(K=H.id,Zi=!0),Ca||W!==A){mt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ve.setValue(O,"projectionMatrix",A.projectionMatrix),ve.setValue(O,"viewMatrix",A.matrixWorldInverse);let $e=ve.map.cameraPosition;$e!==void 0&&$e.setValue(O,ri.setFromMatrixPosition(A.matrixWorld)),Ue.logarithmicDepthBuffer&&ve.setValue(O,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ve.setValue(O,"isOrthographic",A.isOrthographicCamera===!0),W!==A&&(W=A,Zi=!0,_s=!0)}if(Nt.needsLights&&(Tn.state.sunShadowMap.length>0&&ve.setValue(O,"sunShadowMap",Tn.state.sunShadowMap,ee),Tn.state.directionalShadowMap.length>0&&ve.setValue(O,"directionalShadowMap",Tn.state.directionalShadowMap,ee),Tn.state.spotShadowMap.length>0&&ve.setValue(O,"spotShadowMap",Tn.state.spotShadowMap,ee),Tn.state.pointShadowMap.length>0&&ve.setValue(O,"pointShadowMap",Tn.state.pointShadowMap,ee)),q.isSkinnedMesh){ve.setOptional(O,q,"bindMatrix"),ve.setOptional(O,q,"bindMatrixInverse");let Ie=q.skeleton;Ie&&(Ie.boneTexture===null&&Ie.computeBoneTexture(),ve.setValue(O,"boneTexture",Ie.boneTexture,ee))}q.isBatchedMesh&&(ve.setOptional(O,q,"batchingTexture"),ve.setValue(O,"batchingTexture",q._matricesTexture,ee),ve.setOptional(O,q,"batchingIdTexture"),ve.setValue(O,"batchingIdTexture",q._indirectTexture,ee),ve.setOptional(O,q,"batchingColorTexture"),q._colorsTexture!==null&&ve.setValue(O,"batchingColorTexture",q._colorsTexture,ee));let oi=J.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&D.update(q,J,vn),(Zi||Nt.receiveShadow!==q.receiveShadow)&&(Nt.receiveShadow=q.receiveShadow,ve.setValue(O,"receiveShadow",q.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&F.environment!==null&&(sn.envMapIntensity.value=F.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=Pv()),Zi){if(ve.setValue(O,"toneMappingExposure",E.toneMappingExposure),Nt.needsLights&&Od(sn,_s),xt&&H.fog===!0&&ft.refreshFogUniforms(sn,xt),ft.refreshMaterialUniforms(sn,H,ct,rt,S.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Ie=y,$e=0;for(let vi of S.state.lightProbeGridArray)vi.texture!==null&&(Ie.textures[$e]=vi.texture,Ie.min[$e]=vi.boundingBox.min,Ie.max[$e]=vi.boundingBox.max,Ie.resolution[$e]=vi.resolution,Ie.intensity[$e]=vi.intensity,$e++);for(let vi in Ie)Ie[vi].length=$e;sn.probesSH.value=Ie.textures,sn.probesMin.value=Ie.min,sn.probesMax.value=Ie.max,sn.probesResolution.value=Ie.resolution,sn.probesIntensity.value=Ie.intensity}_r.upload(O,Qh(Nt),sn,ee)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(_r.upload(O,Qh(Nt),sn,ee),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ve.setValue(O,"center",q.center),ve.setValue(O,"modelViewMatrix",q.modelViewMatrix),ve.setValue(O,"normalMatrix",q.normalMatrix),ve.setValue(O,"modelMatrix",q.matrixWorld),H.uniformsGroups!==void 0){let Ie=H.uniformsGroups;for(let $e=0,vi=Ie.length;$e<vi;$e++){let eu=Ie[$e];Mt.update(eu,vn),Mt.bind(eu,vn)}}return vn}function Od(A,F){A.ambientLightColor.needsUpdate=F,A.sunLights.needsUpdate=F,A.sunLightShadows.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function zd(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Q},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(A,F,J){let H=Xt.get(A);H.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=F,Xt.get(A.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:J,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,F){let J=Xt.get(A);J.__webglFramebuffer=F,J.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,J=0){nt=A,Q=F,X=J;let H=null,q=!1,xt=!1;if(A){let vt=Xt.get(A);if(vt.__useDefaultFramebuffer!==void 0){mt.bindFramebuffer(O.FRAMEBUFFER,vt.__webglFramebuffer),st.copy(A.viewport),ut.copy(A.scissor),Rt=A.scissorTest,mt.viewport(st),mt.scissor(ut),mt.setScissorTest(Rt),K=-1;return}else if(vt.__webglFramebuffer===void 0)ee.setupRenderTarget(A);else if(vt.__hasExternalTextures)ee.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let $t=A.depthTexture;if(vt.__boundDepthTexture!==$t){if($t!==null&&Xt.has($t)&&(A.width!==$t.image.width||A.height!==$t.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(A)}}let wt=A.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(xt=!0);let Wt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Wt[F])?H=Wt[F][J]:H=Wt[F],q=!0):A.samples>0&&ee.useMultisampledRTT(A)===!1?H=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Wt)?H=Wt[J]:H=Wt,st.copy(A.viewport),ut.copy(A.scissor),Rt=A.scissorTest}else st.copy(Bt).multiplyScalar(ct).round(),ut.copy(jt).multiplyScalar(ct).round(),Rt=ce;if(J!==0&&(H=U),mt.bindFramebuffer(O.FRAMEBUFFER,H)&&mt.drawBuffers(A,H),mt.viewport(st),mt.scissor(ut),mt.setScissorTest(Rt),q){let vt=Xt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+F,vt.__webglTexture,J)}else if(xt){let vt=F;for(let wt=0;wt<A.textures.length;wt++){let Wt=Xt.get(A.textures[wt]);O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0+wt,Wt.__webglTexture,J,vt)}}else if(A!==null&&J!==0){let vt=Xt.get(A.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,vt.__webglTexture,J)}K=-1};function tu(A){let F=Xt.get(A);return(F.__readFormat!==A.format||F.__readType!==A.type)&&(F.__readFormat=A.format,F.__readType=A.type,F.__formatReadable=Ue.textureFormatReadable(A.format),F.__typeReadable=Ue.textureTypeReadable(A.type)),F}this.readRenderTargetPixels=function(A,F,J,H,q,xt,Dt,vt=0){if(!(A&&A.isWebGLRenderTarget)){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt]),Array.isArray(wt)&&(wt=wt[0]),wt){let Wt=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,wt);try{let $t=A.textures[vt],fe=$t.format,zt=$t.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let he=tu($t);if(he.__formatReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(he.__typeReadable===!1){Zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-H&&J>=0&&J<=A.height-q&&O.readPixels(F,J,H,q,ht.convert(fe),ht.convert(zt),xt)}finally{mt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt)}}},this.readRenderTargetPixelsAsync=async function(A,F,J,H,q,xt,Dt,vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(wt=wt[Dt]),Array.isArray(wt)&&(wt=wt[0]),wt)if(F>=0&&F<=A.width-H&&J>=0&&J<=A.height-q){let Wt=mt.getBoundFramebuffer(O.READ_FRAMEBUFFER);mt.bindFramebuffer(O.READ_FRAMEBUFFER,wt);let $t=A.textures[vt],fe=$t.format,zt=$t.type;A.textures.length>1&&O.readBuffer(O.COLOR_ATTACHMENT0+vt);let he=tu($t);if(he.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(he.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Be=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.bufferData(O.PIXEL_PACK_BUFFER,xt.byteLength,O.STREAM_READ),O.readPixels(F,J,H,q,ht.convert(fe),ht.convert(zt),0),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),mt.bindFramebuffer(O.READ_FRAMEBUFFER,Wt);let Ce=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await gf(O,Ce,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Be),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,xt),O.bindBuffer(O.PIXEL_PACK_BUFFER,null),O.deleteBuffer(Be),O.deleteSync(Ce),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,F=null,J=0){let H=Math.pow(2,-J),q=Math.floor(A.image.width*H),xt=Math.floor(A.image.height*H),Dt=F!==null?F.x:0,vt=F!==null?F.y:0;ee.setTexture2D(A,0),mt.activeTexture(O.TEXTURE0),O.copyTexSubImage2D(O.TEXTURE_2D,J,0,0,Dt,vt,q,xt),mt.unbindTexture()},this.copyTextureToTexture=function(A,F,J=null,H=null,q=0,xt=0){let Dt,vt,wt,Wt,$t,fe,zt,he,Be,Ce=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(J!==null)Dt=J.max.x-J.min.x,vt=J.max.y-J.min.y,wt=J.isBox3?J.max.z-J.min.z:1,Wt=J.min.x,$t=J.min.y,fe=J.isBox3?J.min.z:0;else{let ve=Math.pow(2,-q);Dt=Math.floor(A.width*ve),vt=Math.floor(A.height*ve),A.isDataArrayTexture?wt=Ce.depth:A.isData3DTexture?wt=Math.floor(Ce.depth*ve):wt=1,Wt=0,$t=0,fe=0}H!==null?(zt=H.x,he=H.y,Be=H.z):(zt=0,he=0,Be=0);let Ee=ht.convert(F.format),xn=ht.convert(F.type),Nt;F.isData3DTexture?(ee.setTexture3D(F,0),Nt=O.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(ee.setTexture2DArray(F,0),Nt=O.TEXTURE_2D_ARRAY):(ee.setTexture2D(F,0),Nt=O.TEXTURE_2D),mt.activeTexture(O.TEXTURE0),mt.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,F.flipY),mt.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),mt.pixelStorei(O.UNPACK_ALIGNMENT,F.unpackAlignment);let Tn=mt.getParameter(O.UNPACK_ROW_LENGTH),_e=mt.getParameter(O.UNPACK_IMAGE_HEIGHT),vs=mt.getParameter(O.UNPACK_SKIP_PIXELS),vn=mt.getParameter(O.UNPACK_SKIP_ROWS),Ca=mt.getParameter(O.UNPACK_SKIP_IMAGES);mt.pixelStorei(O.UNPACK_ROW_LENGTH,Ce.width),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,Ce.height),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,Wt),mt.pixelStorei(O.UNPACK_SKIP_ROWS,$t),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,fe);let Zi=A.isDataArrayTexture||A.isData3DTexture,_s=F.isDataArrayTexture||F.isData3DTexture;if(A.isDepthTexture){let ve=Xt.get(A),sn=Xt.get(F),oi=Xt.get(ve.__renderTarget),Ie=Xt.get(sn.__renderTarget);mt.bindFramebuffer(O.READ_FRAMEBUFFER,oi.__webglFramebuffer),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let $e=0;$e<wt;$e++)Zi&&(O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,q,fe+$e),O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Xt.get(F).__webglTexture,xt,Be+$e)),O.blitFramebuffer(Wt,$t,Wt+Dt,$t+vt,zt,he,zt+Dt,he+vt,O.DEPTH_BUFFER_BIT,O.NEAREST);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else if(q!==0||A.isRenderTargetTexture||Xt.has(A)){let ve=Xt.get(A),sn=Xt.get(F);mt.bindFramebuffer(O.READ_FRAMEBUFFER,k),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,Y);for(let oi=0;oi<wt;oi++)Zi?O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,ve.__webglTexture,q,fe+oi):O.framebufferTexture2D(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,ve.__webglTexture,q),_s?O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,sn.__webglTexture,xt,Be+oi):O.framebufferTexture2D(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_2D,sn.__webglTexture,xt),q!==0?O.blitFramebuffer(Wt,$t,Wt+Dt,$t+vt,zt,he,zt+Dt,he+vt,O.COLOR_BUFFER_BIT,O.NEAREST):_s?O.copyTexSubImage3D(Nt,xt,zt,he,Be+oi,Wt,$t,Dt,vt):O.copyTexSubImage2D(Nt,xt,zt,he,Wt,$t,Dt,vt);mt.bindFramebuffer(O.READ_FRAMEBUFFER,null),mt.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else _s?A.isDataTexture||A.isData3DTexture?O.texSubImage3D(Nt,xt,zt,he,Be,Dt,vt,wt,Ee,xn,Ce.data):F.isCompressedArrayTexture?O.compressedTexSubImage3D(Nt,xt,zt,he,Be,Ce.width,Ce.height,wt,Ee,Ce.data):O.texSubImage3D(Nt,xt,zt,he,Be,Dt,vt,wt,Ee,xn,Ce):A.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,xt,zt,he,Dt,vt,Ee,xn,Ce.data):A.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,xt,zt,he,Ce.width,Ce.height,Ee,Ce.data):O.texSubImage2D(O.TEXTURE_2D,xt,zt,he,Dt,vt,Ee,xn,Ce);mt.pixelStorei(O.UNPACK_ROW_LENGTH,Tn),mt.pixelStorei(O.UNPACK_IMAGE_HEIGHT,_e),mt.pixelStorei(O.UNPACK_SKIP_PIXELS,vs),mt.pixelStorei(O.UNPACK_SKIP_ROWS,vn),mt.pixelStorei(O.UNPACK_SKIP_IMAGES,Ca),xt===0&&F.generateMipmaps===!0&&F.mipmapsAutoUpdate===!0&&O.generateMipmap(Nt),mt.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ee.setTextureCube(A,0):A.isData3DTexture?ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ee.setTexture2DArray(A,0):ee.setTexture2D(A,0),mt.unbindTexture()},this.resetState=function(){Q=0,X=0,nt=null,mt.reset(),yt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=de._getDrawingBufferColorSpace(t),e.unpackColorSpace=de._getUnpackColorSpace()}};var kt=Math.PI,ue=.9144,Ft=(i,t,e)=>i<t?t:i>e?e:i,Lt=(i,t,e)=>i+(t-i)*e,an=(i,t,e)=>(e=Ft((e-i)/(t-i),0,1),e*e*(3-2*e)),pe=(i,t)=>1-Math.exp(-i*t),on=(i,t)=>{let e=(t-i)%(2*kt);return e>kt&&(e-=2*kt),e<-kt&&(e+=2*kt),e};var Ct=(i,t)=>[i[0]-t[0],i[1]-t[1],i[2]-t[2]],Pt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],Et=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Re=(i,t,e)=>[i[0]+t[0]*e,i[1]+t[1]*e,i[2]+t[2]*e],In=(i,t)=>i[0]*t[0]+i[1]*t[1]+i[2]*t[2],Ge=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],ln=i=>Math.hypot(i[0],i[1],i[2]),Ut=i=>{let t=ln(i)||1e-9;return[i[0]/t,i[1]/t,i[2]/t]},Gn=(i,t,e)=>[Lt(i[0],t[0],e),Lt(i[1],t[1],e),Lt(i[2],t[2],e)],ie=(i,t)=>[i[3]*t[0]+i[0]*t[3]+i[1]*t[2]-i[2]*t[1],i[3]*t[1]-i[0]*t[2]+i[1]*t[3]+i[2]*t[0],i[3]*t[2]+i[0]*t[1]-i[1]*t[0]+i[2]*t[3],i[3]*t[3]-i[0]*t[0]-i[1]*t[1]-i[2]*t[2]],Oe=i=>[-i[0],-i[1],-i[2],i[3]],we=(i,t)=>{let e=Math.sin(t/2);return[i[0]*e,i[1]*e,i[2]*e,Math.cos(t/2)]},qt=(i,t)=>{let e=i[0],n=i[1],s=i[2],r=i[3],a=2*(n*t[2]-s*t[1]),o=2*(s*t[0]-e*t[2]),l=2*(e*t[1]-n*t[0]);return[t[0]+r*a+n*l-s*o,t[1]+r*o+s*a-e*l,t[2]+r*l+e*o-n*a]},td=i=>{let t=Math.hypot(i[0],i[1],i[2],i[3])||1;return[i[0]/t,i[1]/t,i[2]/t,i[3]/t]},tn=(i,t,e)=>{let n=i[0]*t[0]+i[1]*t[1]+i[2]*t[2]+i[3]*t[3],s=1;if(n<0&&(n=-n,s=-1),n>.9995)return td([Lt(i[0],t[0]*s,e),Lt(i[1],t[1]*s,e),Lt(i[2],t[2]*s,e),Lt(i[3],t[3]*s,e)]);let r=Math.acos(n),a=1/Math.sin(r),o=Math.sin((1-e)*r)*a,l=Math.sin(e*r)*a*s;return[i[0]*o+t[0]*l,i[1]*o+t[1]*l,i[2]*o+t[2]*l,i[3]*o+t[3]*l]};var Iv=(i,t,e)=>{let n=i[0],s=i[1],r=i[2],a=t[0],o=t[1],l=t[2],h=e[0],c=e[1],u=e[2],f=n+o+u,d;return f>0?(d=.5/Math.sqrt(f+1),[(l-c)*d,(h-r)*d,(s-a)*d,.25/d]):n>o&&n>u?(d=2*Math.sqrt(1+n-o-u),[.25*d,(a+s)/d,(h+r)/d,(l-c)/d]):o>u?(d=2*Math.sqrt(1+o-n-u),[(a+s)/d,.25*d,(c+l)/d,(h-r)/d]):(d=2*Math.sqrt(1+u-n-o),[(h+r)/d,(c+l)/d,.25*d,(s-a)/d])},Ve=(i,t)=>{let e=Ut(i),n=Re(t,e,-In(t,e));return ln(n)<1e-5&&(n=Math.abs(e[1])<.9?Ge(e,[0,1,0]):Ge(e,[1,0,0])),n=Ut(n),Iv(e,n,Ge(e,n))};var Ih=(i,t)=>{let e=In(i,t);return td([t[0]*e,t[1]*e,t[2]*e,i[3]||1e-9])},Ol=7,br=i=>{Ol=i||7},Qt=()=>(Ol=Ol*16807%2147483647,Ol/2147483647);var $={},Lv=["thumb","index","middle","ring","pinky"];function nd(i,t,e){$.H=i,$.NB=i.bones.length,$.name=i.bones,$.par=i.parent,$.ix={},i.bones.forEach((s,r)=>$.ix[s]=r),$.builds=i.builds,$.J=i.builds.map(s=>i.j[s].map(r=>[r[0],r[1]+.82,r[2]])),$.tips=i.builds.map(s=>i.tips[s].map(r=>[r[0],r[1]+.82,r[2]])),$.M=t,$.CB=t._bones,$.cb=$.CB.map(s=>$.ix[s]),$.q16=new Int16Array(e),$.NC=$.CB.length,$.ci={},$.CB.forEach((s,r)=>$.ci[s]=r),$.cp=t._parent.map(s=>s?$.ci[s]:-1);let n=(s,r=1)=>$.J[r][$.ix[s]];$.fing=[];for(let[s,r,a]of[["L",1,0],["R",-1,6]]){let o=Ut(Ct(n("index1"+s),n("pinky1"+s))),l=Ut(Ct(n("middle1"+s),n("hand"+s))),h=Ut(Ge(o,l));r<0&&(h=Et(h,-1));let c=Ct(n("thumb3"+s),n("hand"+s));In(h,c)<0&&(h=Et(h,-1)),$["palm"+s]=h,$["side"+s]=o,$["mid"+s]=l,$["handF"+s]=Ve(l,h),Lv.forEach((v,p)=>{for(let g=1;g<4;g++){let _=$.ix[v+g+s],M=$.J[1][_],y=g<3?$.J[1][$.ix[v+(g+1)+s]]:$.tips[1][a+p],b=Ut(Ct(y,M)),S=p?Ut(Ge(b,h)):Ut(Ge(b,Ut(Pt(Et(h,.75),Et(o,-.75)))));$.fing.push({b:_,ax:S,i:p,k:g,s,spread:h})}});let u=Ct(n("fa"+s),n("ua"+s)),f=Ct(n("hand"+s),n("fa"+s));$["uaF"+s]=Ve(u,Ge(u,f)),$["faF"+s]=Ve(f,Ge(u,f)),$["uaD"+s]=Ut(u),$["faD"+s]=Ut(f);let d=Ct(n("shin"+s),n("thigh"+s)),m=Ct(n("foot"+s),n("shin"+s));$["thF"+s]=Ve(d,[1,0,0]),$["shF"+s]=Ve(m,[1,0,0]),$["ftD"+s]=Ut(Ct(n("toe"+s),n("foot"+s)))}$.hipH=$.J.map(s=>s[0][1]),$.leg=$.J.map(s=>ln(Ct(s[$.ix.shinL],s[$.ix.thighL]))+ln(Ct(s[$.ix.footL],s[$.ix.shinL])))}var wr=()=>({q:new Float32Array($.NC*4),r:[0,.95,0]});function Dh(i,t,e){let n=t*4,s=i.q;s[n]=e[0],s[n+1]=e[1],s[n+2]=e[2],s[n+3]=e[3]}var ed=(i,t)=>{let e=t*4,n=i.q;return[n[e],n[e+1],n[e+2],n[e+3]]};function id(i,t){i.q.set(t.q),i.r[0]=t.r[0],i.r[1]=t.r[1],i.r[2]=t.r[2]}var Lh=1/32767;function hs(i,t,e){let n=$.M[t],s=n.n,r,a,o;if(n.loop&&n.T)e=(e%s+s)%s,r=Math.floor(e),a=(r+1)%s,o=e-r;else if(n.loop){let p=2*(s-1);e=(e%p+p)%p,e>s-1&&(e=p-e),r=Math.min(s-2,Math.floor(e)),a=r+1,o=e-r}else e=Ft(e,0,s-1),r=Math.min(s-2,Math.floor(e)),a=r+1,o=e-r;let l=$.q16,h=$.NC*4,c=n.q/2+r*h,u=n.q/2+a*h,f=i.q,d=1-o;for(let p=0;p<h;p+=4){let _=l[c+p]*l[u+p]+l[c+p+1]*l[u+p+1]+l[c+p+2]*l[u+p+2]+l[c+p+3]*l[u+p+3]<0?-o*Lh:o*Lh,M=d*Lh,y=l[c+p]*M+l[u+p]*_,b=l[c+p+1]*M+l[u+p+1]*_,S=l[c+p+2]*M+l[u+p+2]*_,x=l[c+p+3]*M+l[u+p+3]*_,w=1/Math.hypot(y,b,S,x);f[p]=y*w,f[p+1]=b*w,f[p+2]=S*w,f[p+3]=x*w}let m=n.r/2+r*3,v=n.r/2+a*3;for(let p=0;p<3;p++)i.r[p]=(l[m+p]*d+l[v+p]*o)/4e3;return i}function us(i,t,e,n,s=!0){if(e<=0)return;let r=i.q,a=t.q;for(let o=0,l=0;o<$.NC;o++,l+=4){let h=n?e*n[o]:e;if(h<=0)continue;let u=r[l]*a[l]+r[l+1]*a[l+1]+r[l+2]*a[l+2]+r[l+3]*a[l+3]<0?-h:h,f=1-h,d=r[l]*f+a[l]*u,m=r[l+1]*f+a[l+1]*u,v=r[l+2]*f+a[l+2]*u,p=r[l+3]*f+a[l+3]*u,g=1/(Math.hypot(d,m,v,p)||1);r[l]=d*g,r[l+1]=m*g,r[l+2]=v*g,r[l+3]=p*g}if(s){let o=n?e*n[0]:e;for(let l=0;l<3;l++)i.r[l]=Lt(i.r[l],t.r[l],o)}}var Us=i=>Float32Array.from($.CB,(t,e)=>i(t)?1:0),zl=class{constructor(t=1,e=1){this.k=t,this.size=e,this.W=new Array($.NB),this.P=new Array($.NB),this.J=$.J[t],this.fing=new Float32Array(30),this.fT=new Float32Array(30),this.spread=[0,0],this.m=new Float32Array($.NB*12);for(let n=0;n<$.NB;n++)this.W[n]=[0,0,0,1],this.P[n]=[0,0,0]}fk(t,e,n,s,r){let{W:a,J:o}=this,l=this.size,h=we([0,1,0],r),c=$.leg[this.k]/$.leg[1],u=qt(h,[t.r[0]*c*l,0,t.r[2]*c*l]);this.P[0]=[e+u[0],n+t.r[1]*c*l,s+u[2]],a[0]=ie(h,ed(t,0)),this.kids(t)}kids(t,e=1){let{W:n,J:s,size:r}=this;for(let a=e;a<$.NC;a++){let o=$.cb[a],l=$.cb[$.cp[a]];n[o]=ie(n[l],ed(t,a));let h=qt(n[l],Ct(s[o],s[l]));this.P[o]=Re(this.P[l],h,r)}}arm(t){let e=$.ix,n=this.J,s=this.size,r=e["ua"+t],a=e["fa"+t],o=e["hand"+t];this.P[a]=Re(this.P[r],qt(this.W[r],Ct(n[a],n[r])),s),this.P[o]=Re(this.P[a],qt(this.W[a],Ct(n[o],n[a])),s)}leg(t){let e=$.ix,n=this.J,s=this.size,r=e["thigh"+t],a=e["shin"+t],o=e["foot"+t],l=e["toe"+t];this.P[a]=Re(this.P[r],qt(this.W[r],Ct(n[a],n[r])),s),this.P[o]=Re(this.P[a],qt(this.W[a],Ct(n[o],n[a])),s),this.P[l]=Re(this.P[o],qt(this.W[o],Ct(n[l],n[o])),s)}ik(t,e,n,s,r,a){if(s<=.002)return;let o=$.ix,l=this.J,h=this.size,c=t==="arm"?o["ua"+e]:o["thigh"+e],u=t==="arm"?o["fa"+e]:o["shin"+e],f=t==="arm"?o["hand"+e]:o["foot"+e],d=this.P[c],m=ln(Ct(l[u],l[c]))*h,v=ln(Ct(l[f],l[u]))*h,p=Ct(n,d),g=ln(p),_=(m+v)*.998,M=Math.abs(m-v)+.06;(g>_||g<M)&&(p=Et(Ut(p),Ft(g,M,_)),g=ln(p),n=Pt(d,p));let y=Ut(p),b=r?Re(r,y,-In(r,y)):null;if(!b||ln(b)<.05){let K=Ct(this.P[u],d),W=Ct(this.P[f],this.P[u]);b=Ge(K,W),b=Re(b,y,-In(b,y))}b=Ut(b);let S=Ft((m*m+g*g-v*v)/(2*m*g),-1,1),x=Math.acos(S),w=qt(we(b,-x),y);t!=="arm"&&(w=qt(we(b,-x),y));let C=Re(d,w,m),E=Ct(n,C),L=t==="arm"?$["uaF"+e]:$["thF"+e],B=t==="arm"?$["faF"+e]:$["shF"+e],U=ie(Ve(w,b),Oe(L)),k=ie(Ve(E,b),Oe(B)),Y=this.W[f],Q=tn(this.W[c],U,s),X=tn(this.W[u],k,s),nt=ie(Oe(this.W[u]),Y);this.W[c]=Q,this.W[u]=X,t==="arm"?(this.arm(e),this.W[f]=a?tn(ie(X,nt),a,s):ie(X,nt)):this.leg(e)}handQ(t,e,n){return ie(Ve(e,n),Oe($["handF"+t]))}grip(t,e,n=e,s=0){let r=t==="L"?0:15;for(let a=0;a<5;a++)for(let o=0;o<3;o++)this.fT[r+a*3+o]=a?(Array.isArray(e)?e[a-1]:e)*[1.05,1.15,.8][o]:n*[.45,.5,.6][o];this.spread[r?1:0]=s}finish(t=1){let{W:e,P:n,J:s,size:r,m:a}=this,o=$.ix,l=1-Math.exp(-14*t);for(let h=0;h<30;h++)this.fing[h]+=(this.fT[h]-this.fing[h])*l;for(let h of"LR"){let c=o["ua"+h],u=o["uaT"+h],f=o["fa"+h],d=o["faT"+h],m=o["hand"+h],v=ie(Oe(e[o["clav"+h]]),e[c]),p=Ih(v,$["uaD"+h]);e[u]=e[c],n[u]=Re(n[c],qt(e[c],Ct(s[u],s[c])),r),this["_u"+h]=ie(e[c],tn([0,0,0,1],Oe(p),.55));let g=ie(Oe(e[f]),e[m]),_=Ih(g,$["faD"+h]);e[d]=ie(e[f],tn([0,0,0,1],_,.6)),n[d]=Re(n[f],qt(e[f],Ct(s[d],s[f])),r)}for(let h=0;h<30;h++){let c=$.fing[h],u=c.b,f=$.par[u],d=we(c.ax,this.fing[h]);if(c.k===1&&c.i){let m=this.spread[h<15?0:1];m&&(d=ie(we(c.spread,m*(c.i-2.4)*(h<15?-1:1)),d))}e[u]=ie(e[f],d),n[u]=Re(n[f],qt(e[f],Ct(s[u],s[f])),r)}for(let h=0,c=0;h<$.NB;h++,c+=12){let u=h===o.uaL?this._uL:h===o.uaR?this._uR:e[h],f=n[h],d=s[h],m=u[0],v=u[1],p=u[2],g=u[3],_=(1-2*(v*v+p*p))*r,M=2*(m*v-p*g)*r,y=2*(m*p+v*g)*r,b=2*(m*v+p*g)*r,S=(1-2*(m*m+p*p))*r,x=2*(v*p-m*g)*r,w=2*(m*p-v*g)*r,C=2*(v*p+m*g)*r,E=(1-2*(m*m+v*v))*r;a[c]=_,a[c+1]=M,a[c+2]=y,a[c+3]=f[0]-(_*d[0]+M*d[1]+y*d[2]),a[c+4]=b,a[c+5]=S,a[c+6]=x,a[c+7]=f[1]-(b*d[0]+S*d[1]+x*d[2]),a[c+8]=w,a[c+9]=C,a[c+10]=E,a[c+11]=f[2]-(w*d[0]+C*d[1]+E*d[2])}}};var Pi=112,Vi={sun:{value:new be(.3,.8,.2,1)},stand:{value:new be(0,0,0,0)}},Tr=`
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
`,Nh=`
attribute float iRow; attribute vec4 si; attribute vec4 sw; attribute vec4 pt;
uniform highp sampler2D uBones; uniform highp sampler2D uAct;
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP;
mat4 bM(float b,int r){int x=int(b+.5)*3;vec4 a=texelFetch(uBones,ivec2(x,r),0),c=texelFetch(uBones,ivec2(x+1,r),0),d=texelFetch(uBones,ivec2(x+2,r),0);return mat4(a.x,c.x,d.x,0.,a.y,c.y,d.y,0.,a.z,c.z,d.z,0.,a.w,c.w,d.w,1.);}
mat4 skinM(){int r=int(iRow+.5);return bM(si.x,r)*sw.x+bM(si.y,r)*sw.y+bM(si.z,r)*sw.z+bM(si.w,r)*sw.w;}
`,Dv=`
  { float part=floor(pt.w*255.+.5); int r=int(iRow+.5); vec4 a1=texelFetch(uAct,ivec2(1,r),0),a3=texelFetch(uAct,ivec2(3,r),0);
    bool hide=(part==7.&&a1.x<.5);
    // own body: everything on the head disappears for the man you are
    if(a3.x>.5){float hw=0.; for(int i=0;i<4;i++){float b=i==0?si.x:i==1?si.y:i==2?si.z:si.w,w=i==0?sw.x:i==1?sw.y:i==2?sw.z:sw.w; if(b>=4.&&b<=5.)hw+=w;} if(hw>.35||(part>3.5&&part<7.5)||part==10.)hide=true; if(part==1.&&position.y>.0&&a3.x<1.5){ vec3 q=position*1.6; if(q.y>.80&&length(vec2(q.x,q.z-.02))<.17)hide=true; } }
    if(hide)transformed=vec3(0.,-60.,0.); }
`;function Nv(i,t){let e={},n={int16:Int16Array,int8:Int8Array,uint8:Uint8Array,uint16:Uint16Array,uint32:Uint32Array},s=r=>new n[r[2]](t,r[0],r[1]);for(let r of["hero","l0","l1","l2","r0","r1"]){let a=i[r],o=r[0]==="r",l=new ze(s(a.ix),1),h=new ze(s(a.uv),2,!0),c=new ze(s(a.si),4,!1),u=new ze(s(a.sw),4,!0),f=new ze(s(a.pt),4,!0);e[r]=i.builds.map((d,m)=>{if(o&&m!==1)return null;let v=new ei;return v.setIndex(l),v.setAttribute("position",new ze(s(a["p"+m]),a["p"+m][1]/a.n===4?4:3,!0)),v.setAttribute("normal",new ze(s(a["n"+m]),4,!0)),v.setAttribute("uv",h),v.setAttribute("si",c),v.setAttribute("sw",u),v.setAttribute("pt",f),v.instanceCount=0,v})}return e}var Uv=`
flat varying vec4 vA0; flat varying vec4 vA1; flat varying vec4 vA2; flat varying vec4 vA3;
varying vec3 vRest; varying vec3 vRN; varying vec4 vPt; varying vec2 vU; varying vec3 vWP;
uniform sampler2D tSkin,tSkinN,tCloth,tHelm,tWeave,tDig,tName; uniform vec3 uTeam[32]; uniform float uNear;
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
`,Fv=`
  float part=floor(vPt.w*255.+.5); oPart=part; vec3 N0=normalize(vNormal)*(gl_FrontFacing?1.:-1.); vec3 col=vec3(.5); float ro=.7,me=0.,ao=1.; vec3 P=-vViewPosition; oSSS=vec3(0.); oGloss=0.; float dist=length(vViewPosition); float nearK=1.-smoothstep(5.,13.,dist);
  vec3 rp=vRest;
  if(part<.5||part==10.){
    float tone=vA0.z; vec2 su=vec2(vU.x*.5,vU.y); vec3 cd=texture2D(tSkin,su).rgb, cl=texture2D(tSkin,su+vec2(.5,0.)).rgb; vec2 sn=texture2D(tSkinN,vU).rg*2.-1.;
    #ifdef HERO
      vec2 hu=(vU-vec2(.3516,0.))/vec2(.42,.209); if(hu.x>0.&&hu.x<1.&&hu.y>0.&&hu.y<1.&&vPt.z>.02){vec2 h2=vec2(hu.x,hu.y*.5);cd=texture2D(tHand,h2+vec2(0.,.5)).rgb;cl=texture2D(tHand,h2).rgb;sn=(texture2D(tHandN,hu).rg*2.-1.)*1.2;}
    #endif
    col=mix(cd,cl,tone); col=pow(max(col,0.),vec3(2.2))*mix(vec3(1.02,.98,.95),vec3(.74,.70,.68),tone)*(.86+.28*vA0.w); ro=.58-.16*vA2.w; 
    ro+=.12*(vn(vU*420.)-.5); N0=pert(N0,P,vU,sn,.7*nearK+.15); oSSS=vec3(.20,.06,.035)*(.35+.65*tone); oGloss=vA2.w;
    float arm=vPt.x,leg=vPt.y,hand=vPt.z; float left=step(0.,rp.x);
    float sl=arm>.001?mix(vA1.z,vA1.y,left):0.; // 0 bare, 1 full sleeve, 2 elbow band, 3 wrist tape, 4 half sleeve
    float cov=0.; if(sl>.5&&sl<1.5)cov=step(arm,.955); else if(sl>1.5&&sl<2.5)cov=step(.42,arm)*step(arm,.62); else if(sl>2.5&&sl<3.5)cov=step(.90,arm)*step(arm,.985); else if(sl>3.5)cov=step(arm,.70);
    vec3 sc=sl>2.5&&sl<3.5?vec3(.82):TC(7);
    if(cov>.5&&hand<.5){vec2 w=texture2D(tWeave,vec2(arm*22.,vU.y*60.)).rg*2.-1.;col=sc;ro=.72;N0=pert(normalize(vNormal),P,vU,w,.18*nearK);oSSS=vec3(0.);oGloss=0.;ao=.85+.15*vn(vU*300.);}
    float gl=vA1.w; if(gl>.5&&(hand>.5||arm>.945)&&arm>.001){ // receiver gloves: tacky palm, knit back, cuff
      vec3 gc=gl<1.5?vec3(.86):gl<2.5?vec3(.025):TC(0)*.9; float palm=smoothstep(.2,-.2,dot(normalize(vRN),vec3(0.,.5,.6)*vec3(left*2.-1.,1.,1.))); vec2 w=texture2D(tWeave,vU*vec2(46.)).rg*2.-1.; float seam=smoothstep(.06,.0,abs(fract(vU.x*38.)-.5))*.0;
      col=mix(gc,gl<1.5?vec3(.55):vec3(.10),palm*.55); ro=mix(.62,.38,palm); if(arm<.965&&hand<.5)col=gl<1.5?TC(1)*.8+.03:vec3(.7); N0=pert(normalize(vNormal),P,vU,w,.28*nearK); oSSS=vec3(0.);oGloss=0.;}
    if(leg>.001){float ss=vA2.x; float topS=ss<.5?.46:ss<1.5?.17:.64; if(leg>topS){ // socks
        vec3 kc=TC(6); float band=leg-topS; if(band<.035)kc=mix(TC(1),kc,.15); float rib=abs(sin(vU.x*900.)); col=kc*(.86+.14*rib); ro=.86; ao=1.-.25*smoothstep(.02,.0,band); N0=normalize(vNormal);oSSS=vec3(0.);oGloss=0.;}
      else if(vA3.w>.55&&leg>.10&&leg<.24){col=mix(vec3(.02),TC(1),.0);ro=.6;oSSS=vec3(0.);oGloss=0.;} }
    if(part==10.){vec2 e=vU*2.-1.;float r=length(e);col=mix(vec3(.62,.58,.55),vec3(.055,.025,.012),smoothstep(.46,.42,r));col*=1.-.95*smoothstep(.19,.16,r);ro=.06;oSSS=vec3(0.);N0=normalize(vNormal);oGloss=0.;}
    ao*=1.-.75*smoothstep(1.42,1.60,rp.y+.0)*step(arm,.001)*step(leg,.001);
  }
  else if(part<1.5){ // jersey
    vec4 c=texture2D(tCloth,vec2(vU.x*.5,vU.y)); ao=clamp((c.b-.35)/.65,0.,1.); ao=.45+.55*ao; N0=pert(N0,P,vU,c.rg*2.-1.,1.25);
    vec2 wu=rp.xy*vec2(1.,1.)*17.+vec2(rp.z*9.,0.); vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.22*nearK); 
    col=TC(0); float sx=vPt.x, v=vPt.y*.6+.35; float back=step(vRN.z,0.);
    if(sx>.80&&sx<.965)col=TC(1); if(sx>.86&&sx<.905)col=TC(0);
    float nr=length(vec2(rp.x*1.02,rp.z-.018)); if(v>.76&&nr<.128)col=TC(1);
    float isTV=step(.35,vRN.y);
    vec2 np=vec2((back>.5?-rp.x:rp.x)/ (back>.5?.27:.25)+.5,(v-(back>.5?.525:.535))/(back>.5?.245:.205));
    vec2 ndx=dFdx(np),ndy=dFdy(np); if(abs(ndx.x)+abs(ndy.x)>.4){ndx=vec2(.02);ndy=vec2(.02);} if(abs(vRN.z)>.30&&vA0.x<1.5){vec2 d=dig(vA0.y,np,ndx,ndy); col=mix(col,TC(3),smoothstep(.35,.65,d.g)); col=mix(col,TC(2),smoothstep(.35,.65,d.r)); ro-=.12*d.g;}
    vec2 tv=vec2((rp.z+.055)/.13*(rp.x>0.?1.:-1.)+(rp.x>0.?0.:1.),1.-(abs(rp.x)-.165)/.10); tv.x=1.-tv.x; vec2 tdx=dFdx(tv),tdy=dFdy(tv); if(isTV>.5&&v>.72&&vA0.x<1.5){vec2 d=dig(vA0.y,tv,tdx,tdy);col=mix(col,TC(2),smoothstep(.35,.65,d.r));}
    if(back>.5&&uNear>.5){vec2 nu=vec2(-rp.x/.30+.5,(v-.785)/.05); if(nu.x>0.&&nu.x<1.&&nu.y>0.&&nu.y<1.){float a=texture2D(tName,vec2(nu.x,(vA3.z+nu.y)/${Pi}.)).r;col=mix(col,TC(2),smoothstep(.3,.7,a));}}
    ro=.74+ro*0.; col*=.90+.10*w.b;
    float d=vA2.z; if(d>.01){float n=vn(rp.xy*9.+vA3.w*50.)*.6+vn(rp.zy*31.+vA3.w*20.)*.4; float m=smoothstep(1.-d*.62,1.05-d*.45,n); col=mix(col,mix(vec3(.075,.095,.025),vec3(.10,.065,.035),vn(rp.xy*14.)),m*.62);}
    if(vA0.x>1.5&&vA0.x<2.5){N0=normalize(vNormal);N0=pert(N0,P,wu,w.rg*2.-1.,.2*nearK);ao=1.;float st=step(.5,fract((back>.5?-1.:1.)*rp.x*17.+.25));col=mix(vec3(.02),vec3(.80),st);if(sx>.05)col=mix(vec3(.02),vec3(.80),step(.5,fract(sx*4.5)));if(nr<.115&&v>.76)col=vec3(.02);}
  }
  else if(part<2.5||part==11.){ // pants and belt
    if(part==11.){col=mix(TC(1),vec3(.03),.35);ro=.45;ao=.8;}
    else{vec4 c=texture2D(tCloth,vec2(.5+vU.x*.5,vU.y)); ao=.5+.5*clamp((c.b-.35)/.65,0.,1.); N0=pert(N0,P,vU,c.rg*2.-1.,1.35); vec2 wu=vec2(rp.x+rp.z,rp.y)*26.; vec4 w=texture2D(tWeave,wu); N0=pert(N0,P,wu,w.rg*2.-1.,.10*nearK);
    col=TC(4); float s=vPt.x; if(s<.165)col=TC(0); if(s<.085)col=TC(1); ro=.50;
    float d=vA2.z; if(d>.01){float n=vn(vec2(rp.x*13.+rp.z*8.,rp.y*8.)+vA3.w*30.)*.65+vn(rp.xy*37.)*.35; float kn=smoothstep(.35,.0,vPt.y)*.35; float m=smoothstep(1.02-d*.62-kn*d,1.08-d*.42,n); col=mix(col,mix(vec3(.07,.10,.02),vec3(.11,.07,.035),vn(rp.zy*12.)),m*.72);}
    if(vA0.x>1.5&&vA0.x<2.5){col=vec3(.022);N0=normalize(vNormal);ao=1.;} }
  }
  else if(part<3.5||part==8.||part==9.){ // cleats
    vec3 sc=vA2.y<.5?vec3(.80):vA2.y<1.5?vec3(.022):TC(0); if(part==8.){col=vA2.y<.5?vec3(.62):vec3(.03);ro=.35;}else if(part==9.){col=mix(TC(1),vec3(.7),.3);ro=.8;}else{vec2 wu=rp.zy*34.;vec4 w=texture2D(tWeave,wu);col=sc*(.86+.14*w.b);ro=.48;N0=pert(N0,P,wu,w.rg*2.-1.,.25*nearK); float sw=smoothstep(.0,.012,abs(rp.y+.765-(.5-rp.z)*.10)-.012); if(rp.z>.0&&rp.z<.15)col=mix(TC(1),col,sw); if(rp.z>.19)col*=.92;}
    float d=vA2.z;col=mix(col,vec3(.06,.07,.02),smoothstep(.75-d*.5,.95,vn(rp.xz*40.+vA3.w*9.))*(.25+d*.5));
  }
  else if(part<4.5){ // helmet shell
    vec4 h=texture2D(tHelm,vU); N0=pert(N0,P,vU,h.rg*2.-1.,1.); float dk=h.b; col=TC(5); float ax=abs(rp.x); if(rp.y>1.12-.0){ if(ax<.030)col=TC(1); if(ax<.017)col=TC(0)*.0+mix(TC(0),TC(2),.0); }
    ro=.17; me=0.; float sp=h21(floor(vU*1800.)); col*=.94+.12*sp; ro=mix(.6,ro,dk); col=mix(vec3(.012),col,dk); oGloss=2.*dk;
    vec2 lg=vec2((rp.x>0.?-1.:1.)*(rp.z-.015)/.115+.5,(rp.y-1.075)/.10+.5); if(ax>.06&&lg.x>0.&&lg.x<1.&&lg.y>0.&&lg.y<1.){vec2 L=texture2D(tDig,vec2((vA0.x+lg.x)/2.*.2+.0,0.)).ba*0.; vec4 q=texture2D(tName,vec2((vA0.x*.5+lg.x*.5),(${Pi-4}.+lg.y*3.9)/${Pi}.));col=mix(col,TC(1),smoothstep(.3,.7,q.g));col=mix(col,TC(2),smoothstep(.3,.7,q.r));}
    float sc=vn(vU*vec2(60.,240.)+vA3.w*40.);col=mix(col,vec3(.5),smoothstep(.83,.9,sc)*.16*vA2.z);ro+=smoothstep(.6,.9,sc)*.25*vA2.z;
  }
  else if(part<5.5){col=uTeam[int(vA0.x+.5)*8+7];col=mix(TC(1),TC(5),step(.5,fract(vA0.x*.0+.0)));col=TC(1);ro=.24;oGloss=1.;}
  else if(part<6.5){col=vec3(.62);ro=.55; float ins=smoothstep(.118,.10,length(vec3(rp.x,rp.y-1.076,rp.z-.042))); col=mix(col,vec3(.05),ins);ao=mix(1.,.35,ins);}
  else if(part>11.5){col=vec3(.02);ro=.8;if(vRN.y>-.5&&abs(abs(rp.x)-.045)<.0022&&rp.y>1.11)col=vec3(.7);}
  else {col=vec3(.006);ro=.045;me=.0;oGloss=2.;} 
  if(part>.5&&part<3.)col*=.80; diffuseColor.rgb=col; oN=normalize(N0); float roughnessFactor=clamp(ro,.04,1.); float metalnessFactor=me; float cAO=ao;
`;function Ar(i){i.uniforms.uSunD=Vi.sun,i.uniforms.uStand=Vi.stand,i.fragmentShader=i.fragmentShader.replace("#include <lights_fragment_begin>",()=>re.lights_fragment_begin.replace(/directLight\.color \*= \( directLight\.visible && receiveShadow \) \? getShadow\( directionalShadowMap/,t=>"directLight.color *= stadSun(vWP); "+t))}function sd(i,t,e){let n=new dn({roughness:.7,metalness:0,envMapIntensity:1});return n.defines={...n.defines||{},...e?{HERO:1}:{}},n.onBeforeCompile=s=>{Object.assign(s.uniforms,t,{tSkin:{value:i.skin},tSkinN:{value:i.skin_n},tCloth:{value:i.cloth_n},tHelm:{value:i.helm_n},tWeave:{value:i.weave_n}}),e&&(s.uniforms.tHand={value:i.hand},s.uniforms.tHandN={value:i.hand_n}),s.vertexShader=Nh+s.vertexShader.replace("#include <beginnormal_vertex>","mat4 sM=skinM(); vec3 objectNormal=mat3(sM)*normal.xyz; vRN=normal.xyz;").replace("#include <begin_vertex>","vRest=position*1.6; vec3 transformed=(sM*vec4(vRest+vec3(0.,.82,0.),1.)).xyz; vPt=pt; vU=uv; {int r=int(iRow+.5);vA0=texelFetch(uAct,ivec2(0,r),0);vA1=texelFetch(uAct,ivec2(1,r),0);vA2=texelFetch(uAct,ivec2(2,r),0);vA3=texelFetch(uAct,ivec2(3,r),0);}"+Dv+" vWP=transformed;"),s.fragmentShader=Tr+Uv+s.fragmentShader,Ar(s),s.fragmentShader=s.fragmentShader.replace("#include <map_fragment>",Fv).replace("#include <roughnessmap_fragment>","").replace("#include <metalnessmap_fragment>","").replace("#include <normal_fragment_begin>","vec3 normal=oN; vec3 nonPerturbedNormal=normalize(vNormal); float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
        reflectedLight.indirectDiffuse*=cAO; reflectedLight.indirectSpecular*=cAO*mix(.55,1.,step(.5,oGloss)); reflectedLight.directDiffuse*=mix(1.,cAO,.45);
        #if NUM_DIR_LIGHTS > 0
        { // light bleeding through skin at the edge of the shadow
          float nl=dot(oN,directionalLights[0].direction); float wrap=smoothstep(-.45,.35,nl)-clamp(nl,0.,1.)*.8; reflectedLight.directDiffuse+=oSSS*diffuseColor.rgb*directionalLights[0].color*max(wrap,0.)*.42*stadSun(vWP); }
        #endif`)},n.customProgramCacheKey=()=>"ppl"+(e?1:0),n}function Bv(i){let t=new fr({depthPacking:nh});return t.onBeforeCompile=e=>{e.uniforms.uBones=i.uBones,e.uniforms.uAct=i.uAct,e.vertexShader=`attribute float iRow; attribute vec4 si; attribute vec4 sw; attribute vec4 pt; uniform highp sampler2D uBones,uAct;
`+Nh.slice(Nh.indexOf("mat4 bM"))+e.vertexShader.replace("#include <begin_vertex>","mat4 sM=skinM(); vec3 transformed=(sM*vec4(position*1.6+vec3(0.,.82,0.),1.)).xyz; { float part=floor(pt.w*255.+.5); if(part==7.||part==10.)transformed=vec3(0.,-60.,0.); }")},t.customProgramCacheKey=()=>"pplD",t}var kl=class{constructor(t,e,n,s){this.G=Nv(e,n),this.bones=new Float32Array(168*Pi*4),this.act=new Float32Array(8*Pi*4);let r=this.bt=new Ai(this.bones,168,Pi,rn,Ze);r.needsUpdate=!0;let a=this.at=new Ai(this.act,8,Pi,rn,Ze);a.needsUpdate=!0,this.team=Array.from({length:32},()=>new Vt(1,1,1)),this.nameC=document.createElement("canvas"),this.nameC.width=512,this.nameC.height=Pi*24,this.nameT=new Qn(this.nameC),this.nameT.generateMipmaps=!0,this.nameT.anisotropy=8,this.U={uBones:{value:r},uAct:{value:a},uTeam:{value:this.team},tDig:{value:Ov()},tName:{value:this.nameT},uNear:{value:1}};let o=sd(s,this.U,!1),l=sd(s,this.U,!0),h=Bv(this.U);this.ms=[];for(let c of["hero","l0","l1","l2","r0","r1"])this.G[c].forEach((u,f)=>{if(!u){this.ms.push({l:c,k:f,m:{},a:null,n:0,x:1});return}let d=new Sn(new Float32Array(Pi),1);d.setUsage(ah),u.setAttribute("iRow",d);let m=new ne(u,c==="hero"?l:o);m.customDepthMaterial=h,m.castShadow=!0,m.receiveShadow=!0,m.frustumCulled=!1,m.visible=!1,t.add(m),this.ms.push({l:c,k:f,m,a:d,n:0})})}begin(){for(let t of this.ms)t.n=0}put(t,e,n){let s=this.ms[(t<0?0:t+1)*4+e];s.a.array[s.n++]=n}end(){for(let t of this.ms)t.x||(t.m.visible=t.n>0,t.m.geometry.instanceCount=t.n,t.n&&(t.a.needsUpdate=!0));this.bt.needsUpdate=!0,this.at.needsUpdate=!0}setBones(t,e){this.bones.set(e,t*168*4)}setAct(t,e){this.act.set(e,t*32)}setTeam(t,e){e.forEach((n,s)=>this.team[t*8+s].set(n))}name(t,e){let n=this.nameC.getContext("2d"),s=24,r=(Pi-1-t)*s;n.fillStyle="#000",n.fillRect(0,r,512,s),n.fillStyle="#f00",n.font='800 25px "Saira Condensed","Arial Narrow",sans-serif',n.textAlign="center",n.textBaseline="middle",n.save(),n.translate(256,r+s/2+1.5);let a=n.measureText(e).width;n.scale(Math.min(1.75,480/a),1),n.fillText(e,0,0),n.restore(),this.nameT.needsUpdate=!0}logo(t,e){let n=this.nameC.getContext("2d"),s=24,r=0;n.save(),n.beginPath(),n.rect(t*256,r,256,96),n.clip(),n.fillStyle="#000",n.fillRect(t*256,r,256,96),n.globalCompositeOperation="lighter",n.font='900 italic 92px "Saira Condensed","Arial Narrow",sans-serif',n.textAlign="center",n.textBaseline="middle",n.translate(t*256+128,r+52);let a=n.measureText(e).width;n.scale(Math.min(2.2,190/a),.92),n.strokeStyle="#0f0",n.lineWidth=12,n.lineJoin="round",n.strokeText(e,0,0),n.fillStyle="#f00",n.fillText(e,0,0),n.restore(),this.nameT.needsUpdate=!0}};function Ov(){let i=document.createElement("canvas");i.width=1280,i.height=192;let t=i.getContext("2d");t.fillStyle="#000",t.fillRect(0,0,1280,192),t.globalCompositeOperation="lighter",t.lineJoin="miter",t.miterLimit=2.2;let e=18,n=110,s=20,r=172,a=96,o=30,l=16,h={a:[[e,s],[n,s]],g:[[e,a],[n,a]],d:[[e,r],[n,r]],f:[[e,s],[e,a]],b:[[n,s],[n,a]],e:[[e,a],[e,r]],c:[[n,a],[n,r]]},c=[[[e,s,n,s,n,r,e,r,e,s]],[[44,s+4,68,s,68,r],[40,r,96,r]],[[e,s+30,e,s,n,s,n,a-4,e,r-26,e,r,n+2,r]],[[e,s+26,e,s,n,s,n,r,e,r,e,r-26],[40,a,n,a]],[[84,r,84,s,e,a+30,n+8,a+30]],[[n,s,e,s,e,a-6,n,a-6,n,r,e,r,e,r-26]],[[n,s+26,n,s,e,s,e,r,n,r,n,a,e,a]],[[e,s+24,e,s,n,s,n,s+30,58,r]],[[e,s,n,s,n,r,e,r,e,s],[e,a,n,a]],[[e,r-26,e,r,n,r,n,s,e,s,e,a,n,a]]];for(let f=0;f<10;f++){t.save(),t.beginPath(),t.rect(f*128,0,128,192),t.clip(),t.translate(f*128,0);let d=(m,v)=>{t.strokeStyle=v,t.lineWidth=m;for(let p of c[f]){t.beginPath();for(let g=0;g<p.length;g+=2)g?t.lineTo(p[g],p[g+1]):t.moveTo(p[g],p[g+1]);t.stroke()}};t.translate(64,96),t.scale(.84,.86),t.translate(-64,-96),d(o+14,"#0f0"),d(o,"#f00"),t.restore()}let u=new Qn(i);return u.anisotropy=8,u.generateMipmaps=!0,u}var rd=["pel","neck","head","shL","shR","elL","elR","haL","haR","hiL","hiR","knL","knR","foL","foR","toL","toR"],Ae={};rd.forEach((i,t)=>Ae[i]=t);var xa=[.15,.15,.15,.13,.13,.07,.07,.05,.05,.13,.13,.085,.085,.055,.055,.03,.03],va=[3,2.4,1.1,1.6,1.6,.55,.55,.35,.35,2.2,2.2,1.1,1.1,.55,.55,.3,.3],zv=["hips","neck","head","uaL","uaR","faL","faR","handL","handR","thighL","thighR","shinL","shinR","footL","footR","toeL","toeR"],Gl=class{constructor(t,e,n){this.b=t;let s=$.ix;this.ji=zv.map(o=>s[o]),this.p=this.ji.map((o,l)=>{let h=t.P[o].slice();if(l===2){let c=qt(t.W[s.head],[0,.11*t.size,.02]);return Pt(h,c)}return h}),this.v=this.p.map((o,l)=>n?n(l,rd[l],o):e.slice()),this.o=this.p.map(o=>o.slice()),this.W0=t.W.map(o=>o.slice()),this.P0=this.p.map(o=>o.slice()),this.c=[];let r=(o,l,h=1,c=1,u=1)=>{let f=ln(Ct(this.p[Ae[o]],this.p[Ae[l]]));this.c.push([Ae[o],Ae[l],f*c,f*u,h])},a=(o,l)=>{let h=this.ji[Ae[o]],c=this.ji[Ae[l]];return ln(Ct(t.J[h],t.J[c]))*t.size};for(let[o,l]of[["pel","neck"],["pel","hiL"],["pel","hiR"],["hiL","hiR"],["neck","shL"],["neck","shR"],["shL","shR"],["hiL","neck"],["hiR","neck"],["pel","shL"],["pel","shR"],["hiL","shL"],["hiR","shR"],["hiL","shR"],["hiR","shL"]])r(o,l,o==="pel"||o==="hiL"?1:.9,.97,1.03);r("neck","head",1);for(let o of["shL","shR"])r("head",o,.6,.82,1.12);r("head","pel",.5,.88,1.06);for(let o of"LR"){for(let[u,f]of[["sh","el"],["el","ha"],["hi","kn"],["kn","fo"]]){let d=a(u+o,f+o);this.c.push([Ae[u+o],Ae[f+o],d,d,1])}r("fo"+o,"to"+o);let l=a("sh"+o,"el"+o)+a("el"+o,"ha"+o),h=a("hi"+o,"kn"+o)+a("kn"+o,"fo"+o);this.c.push([Ae["sh"+o],Ae["ha"+o],l*.34,l*.985,.8],[Ae["hi"+o],Ae["fo"+o],h*.36,h*.985,.8]);let c=a("kn"+o,"fo"+o);this.c.push([Ae["kn"+o],Ae["to"+o],c*.92,c*1.32,.5]),this.c.push([Ae["kn"+o],Ae.neck,a("hi"+o,"kn"+o)*.75,9,.4],[Ae["el"+o],Ae.pel,.16,9,.3])}this.c.push([Ae.knL,Ae.knR,.15,1,.4],[Ae.foL,Ae.foR,.12,1.3,.3]),this.hin={};for(let o of"LR")this.hin["a"+o]=this.hinge("sh"+o,"el"+o,"ha"+o)||[0,1,0],this.hin["l"+o]=this.hinge("hi"+o,"kn"+o,"fo"+o)||[1,0,0];this.t=0,this.glue=[],this.grab=[],this.rest=0,this.hit=0}hinge(t,e,n){let s=this.p,r=Ge(Ct(s[Ae[e]],s[Ae[t]]),Ct(s[Ae[n]],s[Ae[e]]));return ln(r)>.004?Ut(r):null}step(t,e){t=Math.min(t,.034),this.t+=t;let n=Math.max(1,Math.ceil(t/.0085)),s=t/n,r=this.p,a=this.v,o=0;for(let l=0;l<n;l++){for(let h=0;h<r.length;h++){this.o[h]=r[h].slice(),a[h][1]-=9.81*s;let c=1-.25*s;a[h][0]*=c,a[h][2]*=c;for(let u=0;u<3;u++)r[h][u]+=a[h][u]*s}for(let h=0;h<9;h++){for(let[c,u,f,d,m]of this.c){let v=r[c],p=r[u],g=p[0]-v[0],_=p[1]-v[1],M=p[2]-v[2],y=Math.sqrt(g*g+_*_+M*M)||1e-6,b=y<f?f:y>d?d:y;if(b===y)continue;let S=(y-b)/y*m,x=1/va[c],w=1/va[u],C=x+w,E=S*x/C,L=S*w/C;v[0]+=g*E,v[1]+=_*E,v[2]+=M*E,p[0]-=g*L,p[1]-=_*L,p[2]-=M*L}for(let c of this.grab){if(this.t>c.t)continue;let u=r[c.i],f=c.o.p[c.j],d=Ct(f,u),m=ln(d)||1e-6;if(m>c.l){let v=(m-c.l)/m*.5,p=1/va[c.i],g=1/va[c.j],_=p+g;for(let M=0;M<3;M++)u[M]+=d[M]*v*p/_*1.6,f[M]-=d[M]*v*g/_*1.2}}if(h%3===0)for(let c of e)c!==this&&this.coll(c);for(let c=0;c<r.length;c++)r[c][1]<xa[c]&&(r[c][1]=xa[c])}for(let h=0;h<r.length;h++){let c=r[h],u=this.o[h],f=c[1]<=xa[h]+.004;for(let m=0;m<3;m++)a[h][m]=(c[m]-u[m])/s;if(f){let m=Math.exp(-(h<3||h===9||h===10?5.2:7.5)*s),v=a[h][1];v>0&&(a[h][1]=v*.35),a[h][0]*=m,a[h][2]*=m,v<-1.5&&(this.hit=Math.max(this.hit,-v*va[h]))}let d=ln(a[h]);d>14&&(a[h]=Et(a[h],14/d)),h<3&&(o=Math.max(o,d))}}this.sp=o,o<.25?this.rest+=t:this.rest=0,this.pose()}coll(t){let e=this.p,n=t.p;for(let s of[0,1,2,3,4,9,10,11,12,5,6])for(let r of[0,1,2,3,4,9,10,11,12]){let a=n[r][0]-e[s][0],o=n[r][1]-e[s][1],l=n[r][2]-e[s][2],h=xa[s]+xa[r],c=a*a+o*o+l*l;if(c<h*h&&c>1e-8){let u=Math.sqrt(c),f=(h-u)/u*.32;e[s][0]-=a*f,e[s][1]-=o*f,e[s][2]-=l*f,n[r][0]+=a*f,n[r][1]+=o*f,n[r][2]+=l*f}}}pose(){let t=this.b,e=this.p,n=t.W,s=t.P,r=$.ix,a=_=>e[Ae[_]],o=t.J,l=(_,M,y,b)=>Ve(Ut(Ct(o[r[_]],o[r[M]])),Ut(Ct(o[r[b]],o[r[y]]))),h=ie(Ve(Ct(a("hiL"),a("hiR")),Ct(a("neck"),a("pel"))),Oe(l("thighL","thighR","hips","neck"))),c=ie(Ve(Ct(a("shL"),a("shR")),Ct(a("neck"),a("pel"))),Oe(l("uaL","uaR","hips","neck")));n[0]=h,s[0]=e[0].slice();let u=Gn(e[0],e[0],0),f=(_,M)=>{let y=r[_],b=$.par[y];n[y]=M,s[y]=Re(s[b],qt(n[b],Ct(o[y],o[b])),t.size)};f("spine1",tn(h,c,.25)),f("spine2",tn(h,c,.6)),f("chest",c),f("neck",c);let d=Ut(Ct(a("head"),a("neck"))),m=qt(c,[0,1,0]),v=qt(c,[0,0,1]),p=ie(Ve(d,v),Oe(Ve(Ut(Pt(Ct(o[r.head],o[r.neck]),[0,.11,.02])),[0,0,1])));n[r.neck]=tn(c,p,.5),f("head",tn(c,p,.9));for(let _ of"LR"){f("clav"+_,c);let M=a("sh"+_),y=a("el"+_),b=a("ha"+_),S=this.hinge("sh"+_,"el"+_,"ha"+_);S&&(In(S,this.hin["a"+_])<0&&(S=Et(S,-1)),this.hin["a"+_]=Ut(Gn(this.hin["a"+_],S,.5))),S=this.hin["a"+_];let x=r["ua"+_];s[x]=Re(s[r["clav"+_]],qt(c,Ct(o[x],o[r["clav"+_]])),t.size);let w=r["fa"+_],C=r["hand"+_],E=ie(Oe(this.W0[w]),this.W0[C]);n[x]=ie(Ve(Ct(y,M),S),Oe($["uaF"+_])),n[w]=ie(Ve(Ct(b,y),S),Oe($["faF"+_])),n[C]=ie(n[w],E),t.arm(_);let L=a("hi"+_),B=a("kn"+_),U=a("fo"+_),k=this.hinge("hi"+_,"kn"+_,"fo"+_),Y=qt(h,[1,0,0]);(!k||In(k,Y)<0&&In(k,this.hin["l"+_])<0)&&(k=this.hin["l"+_]),this.hin["l"+_]=Ut(Gn(this.hin["l"+_],k,.5)),k=this.hin["l"+_];let Q=r["thigh"+_],X=r["shin"+_],nt=r["foot"+_],K=r["toe"+_];s[Q]=Re(s[0],qt(h,Ct(o[Q],o[0])),t.size),n[Q]=ie(Ve(Ct(B,L),k),Oe($["thF"+_])),n[X]=ie(Ve(Ct(U,B),k),Oe($["shF"+_])),n[nt]=ie(Ve(Ct(a("to"+_),U),k),Oe(Ve($["ftD"+_],[1,0,0]))),n[K]=n[nt],t.leg(_)}let g=9;for(let _ of["hips","chest","head","handL","handR","footL","footR","shinL","shinR","faL","faR"])g=Math.min(g,s[r[_]][1]-(_==="hips"?.1:_==="chest"?.12:_==="head"?.06:.035));if(g<0)for(let _ of s)_[1]-=g}},Ln=Ae;var ad,od,kv,Gv,Vv,Hv,ii,_a,Wv;function ld(){ii=wr(),_a=wr(),Wv=wr();let i=e=>/^(clav|ua|fa|hand)/.test(e),t=e=>/^(thigh|shin|foot|toe)/.test(e);ad=Us(e=>!t(e)&&e!=="hips"),od=Us(e=>t(e)||e==="hips"),kv=Us(i),Vv=Us(e=>i(e)&&e.endsWith("L")),Hv=Us(e=>i(e)&&e.endsWith("R")),Gv=Us(()=>!0)}var qv={QB:[1,1],RB:[2,.965],WR1:[0,1.01],WR2:[0,1.02],WR3:[0,.985],TE:[2,1.05],LT:[3,1.035],LG:[3,1.01],C:[3,.995],RG:[3,1.01],RT:[3,1.03],DE1:[2,1.055],DE2:[2,1.05],DT1:[3,1],DT2:[3,.99],LB1:[2,1],LB2:[2,1.01],LB3:[2,.995],CB1:[0,.98],CB2:[0,.97],S1:[1,.985],S2:[1,.99]},Fs=[["walk",1.52,1.7],["jog",3.45,2.76],["run",4.32,3.17],["sprint",8.38,3.14]],Xv=(i,t)=>Math.sin(i*1.3+t*17)*.5+Math.sin(i*2.9+t*31)*.3+Math.sin(i*5.7+t*7)*.2,Er=class{constructor(t,e,n){this.role=t,this.row=e,this.seed=n;let[s,r]=qv[t]||[1,1];this.b=new zl(s,r*(.985+n*.03)),this.k=s,this.ph=n*32,this.t=n*40,this.P=wr(),this.prev=wr(),this.xf=0,this.x=this.z=0,this.vx=this.vz=0,this.yaw=0,this.sp=0,this.lean=[0,0],this.hipY=0,this.act=null,this.rag=null,this.plant={L:null,R:null},this.w={},this.ik={L:0,R:0},this.iT={L:null,R:null},this.look=[0,0],this.state="",this.gt=0,this.stW=0,this.hx=0,this.dead=!1}reset(t,e,n){this.x=t,this.z=e,this.vx=this.vz=0,this.yaw=n,this.rag=null,this.act=null,this.getup=null,this.snap=!0,this.plant.L=this.plant.R=null,this.ik.L=this.ik.R=0,this.w={},this.lean=[0,0],this.stW=0,this.xf=0,this.gone=0}play(t,e={}){this.act={name:t,f:e.from||0,to:e.to??$.M[t].n-1,sp:e.sp||1,w:0,in:e.in??12,out:e.out??8,mask:e.mask,root:e.root??!0,hold:e.hold,yaw:e.yaw||0,k:e.k}}fade(t){id(this.prev,this.P),this.xf=t,this.xfT=t}startRag(t,e){return this.b.finish(1),this.rag=new Gl(this.b,t,e),this.act=null,this.getup=null,this.rag}unrag(){let t=this.b,e=we([0,1,0],0),n=t.W[0],s=qt(n,[0,1,0]),r=qt(n,[0,0,1]),a=s[1]<.5;this.face=r[1]<0?"F":"B";let o=a?this.face==="F"?s:Et(s,-1):r;this.yaw=Math.atan2(o[0],o[2]);let l=Oe(we([0,1,0],this.yaw)),h=$.leg[this.k]/$.leg[1]*t.size;Dh(this.P,0,ie(l,n));for(let c=1;c<$.NC;c++)Dh(this.P,c,ie(Oe(t.W[$.cb[$.cp[c]]]),t.W[$.cb[c]]));this.P.r=[0,t.P[0][1]/h,0],this.x=t.P[0][0],this.z=t.P[0][2],this.rag=null,this.vx=this.vz=0,this.plant.L=this.plant.R=null,this.fade(.7),this.lean=[0,0]}loco(t,e,n,s,r){let a=Fs;if(s){hs(t,"back",-0+this.ph);let d=Ft((n-1)/3,0,1);d>0&&(hs(_a,"jog",32-this.ph),us(t,_a,d*.6,od));return}let o=0;for(;o<2&&n>a[o+1][1];)o++;let[l,h]=a[o],[c,u]=a[o+1],f=Ft((n-h)/(u-h),0,1);hs(t,l,this.ph),f>0&&(hs(_a,c,this.ph),us(t,_a,f))}stride(t){let e=0;for(;e<2&&t>Fs[e+1][1];)e++;return Lt(Fs[e][2],Fs[e+1][2],Ft((t-Fs[e][1])/(Fs[e+1][1]-Fs[e][1]),0,1))*(t<1.5?Lt(.5,1,t/1.5):1)*this.b.size}update(t,e){this.t+=t;let n=this.b,s=this.P,r=e.x-this.x,a=e.z-this.z;if(Math.hypot(r,a)>2.2)this.vx=this.vz=0,this.plant.L=this.plant.R=null;else if(t>1e-5){let S=pe(14,t),x=this.vx,w=this.vz;this.vx+=(r/t-this.vx)*S,this.vz+=(a/t-this.vz)*S;let C=(this.vx-x)/t,E=(this.vz-w)/t;this.ax=Lt(this.ax||0,C,pe(9,t)),this.az=Lt(this.az||0,E,pe(9,t))}this.x=e.x,this.z=e.z;let l=this.sp=Math.hypot(this.vx,this.vz);if(this.rag){this.rag.step(t,e.rags||[]),this.fingers(e,t),n.finish(t);return}if(e.yaw!=null){let S=on(this.yaw,e.yaw);this.yaw+=this.snap?S:S*pe(e.yk||9,t)}let h=l>.35?Math.atan2(this.vx,this.vz):this.yaw,c=on(this.yaw,h),u=Math.abs(c)>1.95&&l>.35,f=l>.35?u?on(kt,c):c:0;f=Ft(f,-1.25,1.25)*Ft(l/1.2,0,1),this.hy=Lt(this.hy||0,f,pe(10,t)),this.ph+=(e.marchSp?t*e.marchSp*32:0)+1*l*t/this.stride(l)*32;let d=Ft((l-.25)/.7,0,1);this.mw=Lt(this.mw??d,d,pe(12,t));let m=e.base||"idle";hs(s,m,this.t*$.M[m].fps*(e.idleSp||1)+this.seed*60),s.r[0]*=.3,s.r[2]*=.3,this.mw>.01&&(this.loco(ii,t,Math.max(l,.6),u),us(s,ii,this.mw)),e.set>0?this.setW=Lt(this.setW||0,e.set,pe(9,t)):this.setW=Lt(this.setW||0,0,pe(7,t)),this.setW>.01&&(hs(ii,"set",8+3*Math.sin(this.t*2+this.seed*9)),ii.r[0]=ii.r[2]=0,this.mw>.05?us(s,ii,this.setW*Lt(1,.75,this.mw),ad):us(s,ii,this.setW),this.mw>.05&&(s.r[1]=Lt(s.r[1],s.r[1]-.1,this.setW)));let v=this.act;if(v){let S=$.M[v.name];v.stop||(v.f+=t*S.fps*v.sp);let x=v.f>=v.to&&!v.hold;v.w=Lt(v.w,x||v.rel?0:1,pe(x||v.rel?v.out:v.in,t)),v.f>v.to&&(v.f=v.to),hs(ii,v.name,v.f),ii.r[0]=ii.r[2]=0,us(s,ii,v.w,v.mask,v.root),(x||v.rel)&&v.w<.03&&(this.act=null)}this.xf>0&&(this.xf-=t,us(s,this.prev,an(0,1,Ft(this.xf/this.xfT,0,1))));let p=e.low||0,g=0;this.low=Lt(this.low||0,p,pe(8,t)),e.air&&(g=e.air),n.fk(s,e.x,g,e.z,this.yaw);let _=this.hy;this.act&&this.act.root&&(_*=1-this.act.w),Math.abs(_)>.01&&this.twist(_);let M=Ft((this.ax||0)*.055,-.42,.42),y=Ft((this.az||0)*.055,-.42,.42),b=pe(7,t);this.lean[0]=Lt(this.lean[0],(e.noLean?0:M)+(e.leanX||0),b),this.lean[1]=Lt(this.lean[1],(e.noLean?0:y)+(e.leanZ||0),b),this.tilt(this.lean[0],this.lean[1],e.x,e.z),(e.pitch||this.pt)&&(this.pt=Lt(this.pt||0,e.pitch||0,pe(8,t)),Math.abs(this.pt)>.004&&this.bend(this.pt)),this.feet(t,e,l),e.stance?(this.stO=e.stance,this.stW=1,this.stance(e.stance,t)):this.stW>.01&&this.stO&&(this.stW-=t*4.2,this.stance(this.stO,t,an(0,1,Math.max(0,this.stW)))),e.head&&this.headTo(e.head,e.headW??.8,t),this.arms(e,t),this.fingers(e,t),n.finish(this.snap?9:t),this.snap=!1}sub(t,e){let n=$.ix;for(let s=1;s<$.NC;s++){let r=$.cb[s];e(r)}}twist(t){let e=this.b,n=we([0,1,0],t),s=e.P[0],r=$.ix,a=["L","R"];e.W[0]=ie(n,e.W[0]);for(let c of a)for(let u of["thigh","shin","foot","toe"]){let f=r[u+c];e.W[f]=ie(n,e.W[f]),e.P[f]=Pt(s,qt(n,Ct(e.P[f],s)))}let o=r.spine1,l=Pt(s,qt(n,Ct(e.P[o],s))),h=Ct(l,e.P[o]);e.W[o]=ie(we([0,1,0],t*.6),e.W[o]),e.W[r.spine2]=ie(we([0,1,0],t*.3),e.W[r.spine2]);for(let c=1;c<$.NC;c++){let u=$.CB[c];/^(thigh|shin|foot|toe)/.test(u)||(e.P[$.cb[c]]=Pt(e.P[$.cb[c]],h))}}tilt(t,e,n,s){let r=Math.hypot(t,e);if(r<.004)return;let a=we(Ut([e,0,-t]),r),o=this.b,l=[n,0,s];for(let h=0;h<$.NC;h++){let c=$.cb[h];o.W[c]=ie(a,o.W[c]),o.P[c]=Pt(l,qt(a,Ct(o.P[c],l)))}}bend(t){let e=this.b,n=$.ix,s=qt(we([0,1,0],this.yaw),[1,0,0]),r=(a,o)=>{let l=we(s,t*o),h=e.P[n[a]].slice(),c=a==="spine1"?1:a==="spine2"?2:3;for(let u=1;u<$.NC;u++){let f=$.CB[u];if(/^(thigh|shin|foot|toe)/.test(f)||(f==="spine1"?1:f==="spine2"?2:3)<c)continue;let m=$.cb[u];e.W[m]=ie(l,e.W[m]),e.P[m]=Pt(h,qt(l,Ct(e.P[m],h)))}};r("spine1",.45),r("spine2",.55)}feet(t,e,n){let s=this.b,r=$.ix,a=qt(s.W[0],[1,0,0]),o=this.low||0;if(o>.002){let l=s.P[0];for(let h of $.cb)h&&(s.P[h][1]-=o);l[1]-=o}for(let l of"LR"){let h=r["foot"+l],c=s.P[h],u=.088*s.size,f=s.P[r["toe"+l]],d=c.slice(),m=Math.min(c[1]-u,f[1]-.028*s.size),v=m<0?-m:0;o>.002&&(d[1]+=o);let p=this.plant[l],g=m<(o>.002?-o+.045:.045)&&!e.air&&!(this.act&&this.act.w>.4&&this.act.name==="hurdle");if(d[1]=Math.max(d[1],d[1]+v),g){if(!p)this.plant[l]={x:c[0],z:c[2],w:0};else{p.w=Math.min(1,p.w+t*14);let b=c[0]-p.x,S=c[2]-p.z,x=Math.hypot(b,S),w=n>1?.1+n*.035:.16;if(x>w){let C=(x-w)/x;p.x+=b*C,p.z+=S*C}d[0]=Lt(c[0],p.x,p.w*.9),d[2]=Lt(c[2],p.z,p.w*.9)}!p&&n>1.6&&(this.step=l)}else p&&(p.w-=t*10,p.w<=0?this.plant[l]=null:(d[0]=Lt(c[0],p.x,p.w*.9),d[2]=Lt(c[2],p.z,p.w*.9)));if(e.feet&&e.feet[l]){let b=e.feet[l];d=[b[0],u+(b[1]||0),b[2]]}d[1]=Math.max(d[1],u);let _=s.W[h];s.ik("leg",l,d,1,a);let M=s.P[r["toe"+l]][1]-.028*s.size;s.W[h]=_,s.leg(l);let y=s.P[r["toe"+l]][1]-.028*s.size;if(y<0){let b=Ut([a[0],0,a[2]]),S=.17*s.size;s.W[h]=ie(we(b,-Math.asin(Ft(-y/S,0,.9))),s.W[h]),s.leg(l)}s.W[r["toe"+l]]=s.W[h]}}headTo(t,e,n){let s=this.b,r=$.ix,a=r.head,o=r.neck,l=Ut(Ct(t,Pt(s.P[a],[0,.1,0]))),h=qt(we([0,1,0],this.yaw),[0,0,1]),c=on(Math.atan2(h[0],h[2]),Math.atan2(l[0],l[2])),u=-Math.asin(Ft(l[1],-1,1));c=Ft(c,-1.25,1.25),u=Ft(u,-.8,.75),this.look[0]=Lt(this.look[0],c,pe(7,n)),this.look[1]=Lt(this.look[1],u,pe(7,n));let f=ie(we([0,1,0],this.yaw+this.look[0]),we([1,0,0],this.look[1])),d=tn(s.W[o],f,e*.45),m=Ct(s.P[a],s.P[o]);s.P[a]=Pt(s.P[o],qt(ie(d,Oe(s.W[o])),m)),s.W[o]=d,s.W[a]=tn(s.W[a],f,e)}local(t){return Pt([this.x,0,this.z],qt(we([0,1,0],this.yaw),t))}dir(t){return qt(we([0,1,0],this.yaw),t)}arms(t,e){let n=this.b,s=$.ix;for(let r of"LR"){let a=t.hands&&t.hands[r],o=pe(a?a.k||13:10,e);if(this.ik[r]=Lt(this.ik[r],a?a.w??1:0,this.snap?1:o),a){let l=this.iT[r];this.iT[r]=l&&!this.snap?{p:Gn(l.p,a.p,pe(a.f||22,e)),pole:a.pole,q:a.q?l.q?tn(l.q,a.q,pe(18,e)):a.q:null}:{p:a.p,pole:a.pole,q:a.q}}if(this.ik[r]>.01&&this.iT[r]){let l=this.iT[r],h=r==="L"?1:-1,c=l.pole||this.dir([.35*h,-0,0].map((u,f)=>u+[0,-h*0,0][f]));n.ik("arm",r,l.p,this.ik[r],this.elbow(r,l.p,l.pole),l.q)}}}elbow(t,e,n){let s=this.b,r=s.P[$.ix["ua"+t]],a=Ut(Ct(e,r)),o=t==="L"?1:-1,l=n||Pt(this.dir([.55*o,-.8,-.25]),[0,0,0]);return l=Re(l,a,-In(l,a)),Ut(Ge(l,a).map(h=>h))}fingers(t,e){let n=this.b,s=t.grip||{};for(let r of"LR"){let a=s[r];a==null?n.grip(r,this.sp>2?.62:.38,this.sp>2?.45:.25):Array.isArray(a)?n.grip(r,a[0],a[1],a[2]||0):n.grip(r,a,a)}}stance(t,e,n=1){let s=this.b,r=$.ix,a={};for(let d of"LR")a["f"+d]=s.P[r["foot"+d]].slice(),a["fq"+d]=s.W[r["foot"+d]],a["h"+d]=s.P[r["hand"+d]].slice();let o=s.size,l=Math.sin(this.t*1.7+this.seed*9)*.006,h=this.local([0,(t.h+l)*o,t.hz||0]),c=ie(we([0,1,0],this.yaw),we([1,0,0],t.p*.72));s.P[0]=Gn(s.P[0],h,n),s.W[0]=tn(s.W[0],c,n);let u=["spine1","spine2","chest","neck","head"],f=[t.p*.9,t.p,t.p*1.04,t.p*.35,t.hp??-.05];u.forEach((d,m)=>{let v=r[d],p=$.par[v];s.W[v]=tn(s.W[v],ie(we([0,1,0],this.yaw+(m>2?Xv(this.t*.35,this.seed)*.12:0)),we([1,0,0],f[m])),n),s.P[v]=Re(s.P[p],qt(s.W[p],Ct(s.J[v],s.J[p])),o)});for(let d of"LR"){let m=d==="L"?1:-1;for(let y of["clav","ua","fa","hand"]){let b=r[y+d],S=$.par[b];y==="clav"&&(s.W[b]=tn(s.W[b],s.W[r.chest],n)),s.P[b]=Re(s.P[S],qt(s.W[S],Ct(s.J[b],s.J[S])),o)}for(let y of["thigh"]){let b=r[y+d];s.P[b]=Re(s.P[0],qt(s.W[0],Ct(s.J[b],s.J[0])),o)}let v=t.feet[d],p=this.local([v[0],0,v[1]]);if(p[1]=(.088+(v[2]||0))*o,n<1)for(let y=0;y<3;y++)p[y]=Lt(a["f"+d][y],p[y],n);let g=this.dir([Math.cos(.35)*1,0,-m*0-m*(t.kn??.28)]);s.ik("leg",d,p,1,g);let _=ie(we([0,1,0],this.yaw+m*(v[3]??.18)),we([1,0,0],(v[2]||0)*4.6));s.W[r["foot"+d]]=tn(a["fq"+d],_,n),s.W[r["toe"+d]]=ie(we([0,1,0],this.yaw+m*.18),[0,0,0,1]),s.leg(d);let M=t.hands&&t.hands[d];if(M){let y=n<1?Gn(a["h"+d],this.local([M[0]*o,M[1]*o,M[2]*o]),n):this.local([M[0]*o,M[1]*o,M[2]*o]),b=null;M[3]==="g"?b=s.handQ(d,this.dir([0,-.9,.45]),this.dir([0,-.4,-.9])):M[3]==="k"&&(b=s.handQ(d,this.dir([-.35*m,-.75,.45]),this.dir([-.1*m,-.5,-.75]))),s.ik("arm",d,y,1,this.elbow(d,y,this.dir(M[4]||[.9*m,-.2,-.2])),b)}}this.plant.L=this.plant.R=null}},Hi={ol2:{h:.7,hz:-.16,p:.72,hp:-.05,feet:{L:[.34,.12],R:[-.36,-.08,.03]},hands:{L:[.27,.62,.22,"k"],R:[-.27,.6,.18,"k"]}},ol3:{h:.68,hz:-.22,p:1.18,hp:-.22,feet:{L:[.3,.06],R:[-.33,-.2,.06]},hands:{L:[.28,.55,.12,"k"],R:[-.1,.09,.62,"g"]}},dl3:{h:.69,hz:-.2,p:1.32,hp:-.35,feet:{L:[.25,.04],R:[-.27,-.38,.09]},hands:{L:[.32,.52,.1,"k"],R:[-.1,.085,.7,"g"]}},c:{h:.68,hz:-.2,p:1.2,hp:-.15,feet:{L:[.33,-.02],R:[-.33,-.02]},hands:{L:[.28,.56,.14,"k"],R:[-.02,.16,.6,"g"]}},wr:{h:.86,hz:.02,p:.42,hp:.02,feet:{L:[.1,.3],R:[-.1,-.38,.1]},kn:.05},rb:{h:.76,hz:-.1,p:.66,hp:-.02,feet:{L:[.24,.05],R:[-.24,.05]},hands:{L:[.24,.6,.18,"k"],R:[-.24,.6,.18,"k"]}},db:{h:.8,hz:-.06,p:.55,hp:0,feet:{L:[.2,.12],R:[-.2,-.14,.05]}},te:{h:.68,hz:-.22,p:1.18,hp:-.22,feet:{L:[.24,.1],R:[-.26,-.26,.08]},hands:{L:[.3,.52,.12,"k"],R:[-.08,.09,.62,"g"]}}};function Wi(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ye;l.morphTargetsRelative=o;let h=0;for(let c=0;c<i.length;++c){let u=i[c],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in u.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(u.attributes[m]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in u.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[m].length!==i[0].morphAttributes[m].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+'. All geometries must have the same number of morph targets for the "'+m+'" morph attribute.'),null;a[m]===void 0&&(a[m]=[]),a[m].push(u.morphAttributes[m]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". Make sure all geometries have the same number of morph attributes."),null;if(t){let m;if(e)m=u.index.count;else if(u.attributes.position!==void 0)m=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+c+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,m,c),h+=m}}if(e){let c=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+c);c+=i[f].attributes.position.count}l.setIndex(u)}for(let c in r){let u=cd(r[c]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" attribute."),null;l.setAttribute(c,u)}for(let c in a){let u=a[c][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[c]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[c].length;++v)d.push(a[c][v][f]);let m=cd(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+c+" morphAttribute."),null;l.morphAttributes[c].push(m)}}}return l}function cd(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let c=i[h];if(t===void 0&&(t=c.array.constructor),t!==c.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=c.itemSize),e!==c.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=c.normalized),n!==c.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=c.isInterleavedBufferAttribute?Ze:c.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=c.count*e}let a=new t(r),o=new ze(a,e,n),l=0;for(let h=0;h<i.length;++h){let c=i[h];if(c.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=c.count;f<d;f++)for(let m=0;m<e;m++){let v=c.getComponent(f,m);o.setComponent(f+u,m,v)}}else a.set(c.array,l);l+=c.count*e}return s!==void 0&&(o.gpuType=s),o}var Yv=new Float64Array(1),iS=new Int32Array(Yv.buffer);var gi={fu:{uCD:{value:1},uT:{value:0},uCheer:{value:.2},uWet:{value:0},uPaint:{value:null},uC1:{value:new Vt},uC2:{value:new Vt},uC3:{value:new Vt},uC4:{value:new Vt},uCam:{value:new N},uR:{value:7},uWear:{value:null},uFog:{value:new Vt},uAmb:{value:1},tTurf:{value:null},tTurfN:{value:null},tDig:{value:null}}},hd={day:{az:214.2,el:47.9,sun:9.6,col:16770240,env:.8,exp:1.2,fog:12175059,fd:.0024,wet:0,stand:1},gold:{az:216.1,el:19.1,sun:7.2,col:16761994,env:1,exp:1.22,fog:13220258,fd:.0013,wet:0,stand:1},rain:{az:168,el:52,sun:1.1,col:14673646,env:1.75,exp:1.15,fog:9146774,fd:.0042,wet:1,stand:0},night:{az:200,el:62,sun:4.6,col:16054271,env:.42,exp:1.25,fog:2239031,fd:.0021,wet:0,stand:0,night:1}},ud=`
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
`;function fd(){let i=new dn({roughness:.95,metalness:0,envMapIntensity:.8});return i.onBeforeCompile=t=>{Object.assign(t.uniforms,gi.fu),t.vertexShader=`varying vec3 vWP;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz;`),t.fragmentShader=Tr+`varying vec3 vWP; vec3 fN; float fRo,fAO;
`+ud+t.fragmentShader,Ar(t),t.fragmentShader=t.fragmentShader.replace("#include <map_fragment>",`
      vec2 m=vWP.xz,q=m/${ue}; float fw=length(vec2(length(dFdx(q)),length(dFdy(q))))*.6; float dist=length(vViewPosition); float hg; vec3 c=turfBase(m,hg);
      vec2 tn=texture2D(tTurfN,m*.52).rg*2.-1.; float tao=texture2D(tTurfN,m*.52).b; float near=1.-smoothstep(4.,26.,dist);
      float str=step(.5,fract(q.x/10.)); vec3 V=normalize(cameraPosition-vWP); float dirV=V.x*(str*2.-1.); c*=1.+.15*dirV+(str-.5)*.10;
      float lo=texture2D(tTurf,m*.013).g; c*=.80+.62*lo; vec4 wr=texture2D(uWear,vec2(q.x/120.,1.-q.y/53.333)); 
      float hash=exp(-pow((q.y-26.67)/7.5,2.))*step(10.,q.x)*step(q.x,110.); float tear=clamp(wr.r*1.1+hash*.10,0.,1.); float tn2=texture2D(tTurf,m*1.7).g; c=mix(c,vec3(.075,.052,.028)*(.6+tn2),smoothstep(.55,1.1,tear+tn2*.55)*.75); c*=1.-.10*hash;
      vec4 p=fieldPaint(q,fw); float rag=mix(p.a,smoothstep(.12,.72,p.a*(.62+hg*1.15)),near*.9); c=mix(c,p.rgb*(.70+.42*hg)*mix(1.,.80+.2*tao,near),rag*(.95-.25*tear));
      c*=mix(1.,.55+.45*tao,near); float wet=uWet; c*=1.-.32*wet; 
      diffuseColor.rgb=c; vec3 up=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),X=normalize((viewMatrix*vec4(1.,0.,0.,0.)).xyz),Z=normalize((viewMatrix*vec4(0.,0.,1.,0.)).xyz); fN=normalize(up+(X*tn.x-Z*tn.y)*(.75*near+.12)); fRo=mix(.93,.42,wet*.8); fAO=mix(1.,tao,near*.6);`).replace("#include <roughnessmap_fragment>","float roughnessFactor=fRo;").replace("#include <normal_fragment_begin>","vec3 normal=fN; vec3 nonPerturbedNormal=fN; float faceDirection=1.;").replace("#include <normal_fragment_maps>","").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse*=fAO; reflectedLight.indirectSpecular*=mix(.25,1.,uWet); reflectedLight.directSpecular*=mix(.35,1.,uWet);`)},i}function dd(i){let t=new ei,e=7,n=[],s=[],r=[];br(11);for(let h=0;h<e;h++){let c=Qt()*6.283,u=.012+Qt()*.03,f=Math.cos(c)*u,d=Math.sin(c)*u,m=Qt()*6.283,v=.0021+Qt()*.0016,p=.022+Qt()*.02,g=(Qt()-.5)*.026,_=(Qt()-.5)*.026,M=Math.cos(m)*v,y=Math.sin(m)*v,b=n.length/3;n.push(f-M,0,d-y,f+M,0,d+y,f+g*.4-M*.7,p*.6,d+_*.4-y*.7,f+g*.4+M*.7,p*.6,d+_*.4+y*.7,f+g,p,d+_);let S=Qt();for(let x=0;x<5;x++)r.push(S,[0,0,.6,.6,1][x]);s.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4)}t.setAttribute("position",new Kt(n,3)),t.setAttribute("normal",new Kt(n.map((h,c)=>c%3===1?1:0),3)),t.setAttribute("bv",new Kt(r,2)),t.setIndex(s);let a=new Float32Array(i*3);for(let h=0;h<i;h++)a[h*3]=Qt(),a[h*3+1]=Qt(),a[h*3+2]=Qt();t.setAttribute("off",new Sn(a,3)),t.instanceCount=i;let o=new dn({roughness:.62,side:mn,envMapIntensity:.8});o.onBeforeCompile=h=>{Object.assign(h.uniforms,gi.fu),h.vertexShader=`attribute vec3 off; attribute vec2 bv; uniform vec3 uCam; uniform float uR,uT; varying vec3 vWP; varying vec3 vCl; varying float vH;
`+ud.replace(/dFdx|dFdy/g,"")+h.vertexShader.replace("#include <beginnormal_vertex>","vec3 objectNormal=normalize(vec3((bv.x-.5)*.9,1.,(fract(bv.x*7.)-.5)*.9));").replace("#include <begin_vertex>",`vec2 S=vec2(uR*2.),c=uCam.xz; vec2 w=c+(fract(off.xy-c/S)-.5)*S; float d=length(w-c)/uR; float fade=1.-smoothstep(.62,1.,d); float ro=off.z*6.283; vec3 q0=vec3(position.x*cos(ro)-position.z*sin(ro),position.y,position.x*sin(ro)+position.z*cos(ro));
        vec2 yd=w/${ue}; vec4 wr=textureLod(uWear,vec2(yd.x/120.,1.-yd.y/53.333),0.); q0.y*=fade*(.65+.6*fract(off.z*31.))*(1.-.75*wr.r); q0.xz*=1.+d*1.6; vec3 transformed=vec3(w.x,0.,w.y)+q0; vWP=transformed; vH=bv.y;
        float hg; vec3 c0=pow(textureLod(tTurf,w*.52,2.).rgb,vec3(2.2))*(.55+1.9*textureLod(tTurf,mat2(.8,-.6,.6,.8)*w*.147,3.).g)*vec3(1.02,.94,.98); float str=step(.5,fract(yd.x/10.)); c0*=1.+(str-.5)*.10; c0*=.80+.62*textureLod(tTurf,w*.013,2.).g; vec4 p=fieldPaint(yd,.02); c0=mix(c0*(.95+.9*bv.y)*mix(vec3(1.),vec3(1.25,1.12,.7),step(.86,bv.x)),p.rgb*(.75+.2*bv.y),p.a*step(.16,fract(bv.x*13.7))*.94); vCl=c0*(1.-.3*uWet);`),h.fragmentShader=Tr+`varying vec3 vWP; varying vec3 vCl; varying float vH; uniform float uWet;
`+h.fragmentShader,Ar(h),h.fragmentShader=h.fragmentShader.replace("#include <map_fragment>","diffuseColor.rgb=vCl;").replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal); vec3 nonPerturbedNormal=normal; float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
 reflectedLight.indirectDiffuse*=.45+.55*vH; reflectedLight.directDiffuse*=.5+.6*vH; reflectedLight.directSpecular*=vH*.22; reflectedLight.indirectSpecular*=vH*.15;`)};let l=new ne(t,o);return l.frustumCulled=!1,l.receiveShadow=!0,l}function qi(i,t=""){let e=new dn(i);return e.onBeforeCompile=n=>{Object.assign(n.uniforms,gi.fu),n.vertexShader=`varying vec3 vWP; varying vec3 vWN;
`+n.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vWP=(modelMatrix*vec4(position,1.)).xyz; vWN=mat3(modelMatrix)*normal;`),n.fragmentShader=Tr+`varying vec3 vWP; varying vec3 vWN; uniform float uT,uCheer,uWet; uniform vec3 uC1,uC2,uC3;
`+n.fragmentShader,Ar(n),t&&(n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
`+t))},e.customProgramCacheKey=()=>"sol"+t,e}var Rn=54.864,He=24.384,fs=66,Rr=39,Dn=20;function pd(i,t){let e=fs-Dn,n=Rr-Dn,s=Dn+t,r=[2*e,kt/2*Dn,2*n,kt/2*Dn,2*e,kt/2*Dn,2*n,kt/2*Dn],a=r.reduce((c,u)=>c+u,0),o=(i%1+1)%1*a,l=0;for(;o>r[l];)o-=r[l],l++;let h=o/r[l];switch(l){case 0:return[-e+h*2*e,-n-s,0,-1];case 1:{let c=-kt/2+h*kt/2;return[e+Math.cos(c)*s,-n+Math.sin(c)*s,Math.cos(c),Math.sin(c)]}case 2:return[e+s,-n+h*2*n,1,0];case 3:{let c=h*kt/2;return[e+Math.cos(c)*s,n+Math.sin(c)*s,Math.cos(c),Math.sin(c)]}case 4:return[e-h*2*e,n+s,0,1];case 5:{let c=kt/2+h*kt/2;return[-e+Math.cos(c)*s,n+Math.sin(c)*s,Math.cos(c),Math.sin(c)]}case 6:return[-e-s,n-h*2*n,-1,0];default:{let c=kt+h*kt/2;return[-e+Math.cos(c)*s,-n+Math.sin(c)*s,Math.cos(c),Math.sin(c)]}}}function Vl(i,t,e,n){let s=[],r=[],a=[],o=i.length;for(let c=0;c<=n;c++){let u=t+(e-t)*c/n;for(let f=0;f<o;f++){let[d,m]=pd(u,i[f][0]);s.push(Rn+d,i[f][1],He+m),a.push(u*420,i[f][2]??f)}}for(let c=0;c<n;c++)for(let u=0;u<o-1;u++){let f=c*o+u,d=f+o;r.push(f,f+1,d,d,f+1,d+1)}let l=new Ye;l.setAttribute("position",new Kt(s,3)),l.setAttribute("uv",new Kt(a,2)),l.setIndex(r);let h=l.toNonIndexed();return h.computeVertexNormals(),h}var Xi=(i,t,e,n,s,r)=>{let a=new di(n,s,r);return a.translate(i,t,e),a.toNonIndexed()},Uh=(i,t,e,n,s,r,a=10)=>{let o=new cr(s,n,r,a);return o.translate(i,t+r/2,e),o.toNonIndexed()};function md(i,t,e,n,s){let r=new $n;i.add(r);let a=26,o=.82,l=.42,h=1.55,c=[],u=[[0,0],[0,h]];for(let rt=0;rt<a;rt++)u.push([.9+rt*o,h+rt*l]),u.push([.9+rt*o,h+(rt+1)*l]);u.push([1.2+a*o,h+a*l]),u.push([1.2+a*o,h+a*l+1.1]),u.push([4+a*o,h+a*l+1.1]),u.push([4+a*o,0]);let f=qi({color:9277326,roughness:.92},"float rs=smoothstep(.2,.7,abs(vWN.y)); diffuseColor.rgb*=mix(.62,1.,rs)*(.86+.14*sin(vWP.x*3.1+vWP.z*2.7)); float ais=smoothstep(.55,.45,abs(fract((abs(vWN.z)>.4||abs(vWN.x)<.4?vWP.x:vWP.z)/11.)-.5)*11.); if(vWP.y>1.6)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55),ais*.0);");r.add(new ne(Vl(u,0,1,s?220:150),f));for(let rt=0;rt<a;rt++)c.push([.9+rt*o+.45,h+(rt+1)*l,0,1]);let d=h+a*l,m=13,v=20,p=.56,g=[[m,d+3.2],[m,d+4.4]];for(let rt=0;rt<v;rt++)g.push([m+.8+rt*.8,d+4+rt*p]),g.push([m+.8+rt*.8,d+4+(rt+1)*p]);g.push([m+1.4+v*.8,d+4+v*p+1.2]),g.push([m+1.5+v*.8,d]),g.push([m,d+3.2]);let _=(()=>{let rt=fs-Dn,ct=Rr-Dn;return 4*rt+4*ct+2*kt*Dn})(),M=2*(fs-Dn)/_,y=(2*(fs-Dn)+kt*Dn+2*(Rr-Dn))/_,b=[[-.012,M+.012],[y-.012,y+M+.012]];for(let[rt,ct]of b){r.add(new ne(Vl(g,rt,ct,60),f));for(let Ot=0;Ot<v;Ot++)c.push([m+.8+Ot*.8+.42,d+4+(Ot+1)*p,rt,ct])}Vi.stand.value.set(Rr-He+He+m+1.4+v*.8,d+4+v*p+1,7,fs+a*o);let S=qi({color:16777215,roughness:.55},"vec3 w=vec3(.30,.31,.32); float u=(abs(vWN.x)>.7?vWP.z:vWP.x)/9.; float cell=floor(u); float pad=step(vWP.y,1.42); vec3 a=mix(uC1,mix(uC2,vec3(.55),.3),step(.5,fract(cell*.5))); vec2 q=vec2(fract(u),(vWP.y-.25)/1.05); diffuseColor.rgb=mix(w,a*.8,pad); diffuseColor.rgb*=.9+.1*smoothstep(.0,.02,abs(q.x-.5)-.48+.02);"),x=new ne(Vl([[-.06,0],[-.06,1.5],[.02,1.55]],0,1,s?220:140),S);x.receiveShadow=!0,r.add(x);let w=new Ti({color:16777215,toneMapped:!1});w.onBeforeCompile=rt=>{Object.assign(rt.uniforms,gi.fu,{tR:{value:n.ribbon}}),rt.vertexShader=`varying vec2 vR;
`+rt.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vR=vec2(uv.x,uv.y);`),rt.fragmentShader=`varying vec2 vR; uniform sampler2D tR; uniform float uT;
`+rt.fragmentShader.replace("#include <map_fragment>","vec3 c=texture2D(tR,vec2(vR.x/42.+uT*.02,vR.y)).rgb; diffuseColor.rgb=pow(c,vec3(2.2))*1.15;")};for(let[rt,ct]of b)r.add(new ne(Vl([[m-.08,d+3.25,0],[m-.08,d+4.35,1]],rt,ct,60),w));let C=He-(Rr+m+1.5+v*.8)-3,E=d+4+v*p,L=qi({color:12172480,roughness:.6,metalness:.2}),B=qi({color:1779507,roughness:.08,metalness:0,envMapIntensity:1.6},"float mu=smoothstep(.05,.0,abs(fract(vWP.x/2.4)-.5)-.45); diffuseColor.rgb=mix(vec3(.45),diffuseColor.rgb,1.-mu*0.); float w=step(.955,fract(vWP.x/2.4)); diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.5),w);");r.add(new ne(Wi([Xi(Rn,E+.6,C,62,1.2,8),Xi(Rn,E+4.1,C,62,.6,8),Xi(Rn,E+7.6,C,64,.7,9.5),Xi(Rn,E+4,C-3,61,8,2)]),L)),r.add(new ne(Wi([Xi(Rn,E+2.5,C+.6,61,2.8,6),Xi(Rn,E+5.9,C+.6,61,3,6)]),B));let U=new Ti({map:n.board,toneMapped:!1}),k=(rt,ct)=>{let Ot=d+11.5,ge=new ne(new di(1.6,13.5,32),L);ge.position.set(rt,Ot,He),r.add(ge);let Bt=new ne(new ti(30,11.8),U);Bt.position.set(rt+(ct>0?.86:-.86),Ot,He),Bt.rotation.y=ct>0?kt/2:-kt/2,r.add(Bt),r.add(new ne(Wi([Uh(rt,0,He-9,.7,.7,d+6),Uh(rt,0,He+9,.7,.7,d+6)]),L))};k(Rn-fs-a*o-9,1),k(Rn+fs+a*o+9,-1);let Y=[],Q=[];for(let rt of[-1,1])for(let ct of[-1,1])for(let Ot of[.36,.92]){let ge=Rn+rt*fs*Ot,Bt=He+ct*(Rr+m+v*.8+6),jt=44;Q.push(Uh(ge,0,Bt,.55,.3,jt,8),Xi(ge,jt,Bt,7.4,4.4,.5));for(let ce=0;ce<4;ce++)for(let Ht=0;Ht<7;Ht++)Y.push([ge-3+Ht,jt-1.5+ce,Bt-ct*.3])}r.add(new ne(Wi(Q),L));let X=new ns(new lr(.42,10),new Ti({color:e.night?new Vt(14,14.5,15.5):new Vt(.62,.64,.68),side:mn,toneMapped:!1}),Y.length),nt=new me;Y.forEach((rt,ct)=>{nt.makeTranslation(...rt),X.setMatrixAt(ct,nt)}),r.add(X),gi.lamps=Y;let K=qi({color:15251468,roughness:.38}),W=[];for(let rt of[-1,1]){let ct=Rn+rt*54.864,Ot=ct+rt*1.9,ge=(jt,ce,Ht)=>{let Me=new N(...ce).sub(new N(...jt)),Te=Me.length(),cn=new cr(Ht,Ht,Te,12);cn.translate(0,Te/2,0),cn.applyQuaternion(new ke().setFromUnitVectors(new N(0,1,0),Me.normalize())),cn.translate(...jt),W.push(cn.toNonIndexed())};ge([Ot,0,He],[Ot,2.2,He],.085);let Bt=[Ot,2.2,He];for(let jt=1;jt<=6;jt++){let ce=jt/6*kt/2,Ht=[Ot-rt*1.9*Math.sin(ce)*1,2.2+.85*(1-Math.cos(ce)),He];ge(Bt,Ht,.085),Bt=Ht}ge([ct,3.05,He-2.82],[ct,3.05,He+2.82],.07);for(let jt of[-2.82,2.82])ge([ct,3.05,He+jt],[ct,13.7,He+jt],.05)}let st=new ne(Wi(W),K);st.castShadow=!0,r.add(st);let ut=[];for(let rt of[-1,1])ut.push(Xi(Rn+rt*56.76,.95,He,.55,1.9,.55));r.add(new ne(Wi(ut),qi({color:16777215,roughness:.5},"diffuseColor.rgb=uC1*.8;")));let Rt=[];for(let rt of[0,10,110,120])for(let ct of[0,53.333])Rt.push(Xi(rt*ue,.23,(ct<1?-.06:53.39)*ue,.11,.46,.11));r.add(new ne(Wi(Rt),qi({color:16734736,roughness:.6})));let Z=[];br(77);let pt=[];for(let rt=0;rt<150;rt++){let ct=rt/150*2*kt+Qt()*.05,Ot=1.06+Qt()*.25,ge=Rn+Math.cos(ct)*175*Ot,Bt=He+Math.sin(ct)*145*Ot,jt=13+Qt()*12,ce=new jr(1,2),Ht=ce.attributes.position;for(let Me=0;Me<Ht.count;Me++){let Te=.78+.32*Math.sin(Ht.getX(Me)*5.1+rt)*Math.sin(Ht.getY(Me)*4.3+rt*2)*Math.sin(Ht.getZ(Me)*4.7);Ht.setXYZ(Me,Ht.getX(Me)*Te,Ht.getY(Me)*Te,Ht.getZ(Me)*Te)}ce.scale(6+Qt()*4,jt*.55,6+Qt()*4),ce.translate(ge,jt*.62,Bt),ce.computeVertexNormals(),Z.push(ce)}r.add(new ne(Wi(Z),qi({color:2241818,roughness:1},"float n=fract(sin(dot(floor(vWP*1.9),vec3(12.9,78.2,37.7)))*43758.5); float n2=fract(sin(dot(floor(vWP*.7),vec3(2.9,8.2,3.7)))*4758.5); diffuseColor.rgb*=.45+.75*n*n2+.3*n2;")));let At=new ne(new lr(420,48),qi({color:3817523,roughness:1}));return At.rotation.x=-kt/2,At.position.set(Rn,-.05,He),r.add(At),Zv(r,c,_,n,s),r}function Zv(i,t,e,n,s){let r=[],a=[];br(31);let o=s>1?.52:s?.6:.82,l=s?1:2;t.forEach(([m,v,p,g],_)=>{if(_%l&&!s)return;let M=Math.floor(e*(g-p)/o*(1+m/60));for(let y=0;y<M;y++){let b=p+(g-p)*(y+.5+(Qt()-.5)*.25)/M;if(b*e/11%1<.09||Qt()<.045)continue;let[x,w,C,E]=pd(b,m),L=Qt(),B=b>.36&&b<.42?.92:.03,U=Qt()>B,k=Qt(),Y=U?k<.93?1:k<.95?2:k<.97?3:0:k<.8?4:0;r.push(Rn+x,v,He+w,Math.floor(Qt()*16)+Qt()*.99),a.push(Y,Qt(),.93+Qt()*.14,Math.atan2(C,E))}});let h=new ei,c=.6,u=1.225;h.setAttribute("position",new Kt([-c,0,0,c,0,0,c,u*2,0,-c,u*2,0],3)),h.setAttribute("uv",new Kt([0,0,1,0,1,1,0,1],2)),h.setAttribute("normal",new Kt([0,0,1,0,0,1,0,0,1,0,0,1],3)),h.setIndex([0,1,2,0,2,3]),h.setAttribute("ip",new Sn(new Float32Array(r),4)),h.setAttribute("ic",new Sn(new Float32Array(a),4)),h.instanceCount=r.length/4;let f=Fh(n.crowd,!1),d=new ne(h,f);d.frustumCulled=!1,i.add(d),gi.fans=h.instanceCount}function Fh(i,t){let e=new dn({roughness:.9,side:mn,alphaToCoverage:!0});return e.onBeforeCompile=n=>{Object.assign(n.uniforms,gi.fu,{tC:{value:i}}),n.vertexShader=`attribute vec4 ip,ic; uniform float uT,uCheer; varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh;uniform vec3 uC1,uC2,uC3,uC4;
`+n.vertexShader.replace("#include <beginnormal_vertex>","vec3 fc=normalize(vec3(cameraPosition.x-ip.x,0.,cameraPosition.z-ip.z)); vec3 objectNormal=normalize(fc+vec3(0.,.55,0.));").replace("#include <begin_vertex>",t?"vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w); vec3 transformed=ip.xyz+rt*position.x+vec3(0.,position.y,0.); transformed.y+=sin(uT*1.4+ic.y*20.)*.004; vWP=transformed; float ps=step(.55,ic.y); vQ=vec2((id+uv.x)/8.,.5-(ps+1.)*.25+uv.y*.25); vDy=ic.x<1.5?uC1:vec3(.55); if(ic.x>2.5)vDy=uC4; vSh=1.; if(uv.y<.5)vSh=1.;":`vec3 rt=normalize(cross(vec3(0.,1.,0.),fc)); float id=floor(ip.w),r=ic.y; float up=smoothstep(r*.92,r*.92+.10,uCheer*1.1+.10*sin(uT*.21+ip.x*.05)); float hop=up*step(.35,fract(r*7.3))*abs(sin(uT*(5.5+r*2.)+r*30.))*.13*uCheer; float sit=(1.-up)*.44; 
        float ph=floor(uT*(1.2+r)+r*9.); float ps=up<.5?(r>.72?1.:0.):(fract(sin(ph*12.9+r*78.)*437.)<.62?2.:fract(r*17.)<.5?3.:1.); vec3 transformed=ip.xyz+rt*position.x*ic.z+vec3(0.,position.y*ic.z-.08-sit+hop,0.); transformed.x+=sin(uT*1.1+r*40.)*.02; vWP=transformed; vQ=vec2((id+mix(.02,.98,uv.x))/16.,1.-(ps+1.)*.125+uv.y*.125);
        vec3 wh=vec3(.66),bk=vec3(.05); vDy=ic.x<.5?mix(bk,wh,step(.5,fract(r*5.))):ic.x<1.5?uC1:ic.x<2.5?uC2:ic.x<3.5?wh:uC4; vDy*=.55+.55*fract(r*91.); vSh=.42+.58*smoothstep(.10,.75,uv.y);`),n.fragmentShader=Tr+`varying vec2 vQ; varying vec3 vWP; varying vec3 vDy; varying float vSh; uniform sampler2D tC; uniform float uCD;
`+n.fragmentShader,Ar(n),n.fragmentShader=n.fragmentShader.replace("#include <map_fragment>","vec4 t=texture2D(tC,vQ); float al=smoothstep(.22,.5,t.a); if(al<.4)discard; vec3 c=pow(t.rgb,vec3(2.2))*1.25; float sm_=smoothstep(.84,.95,t.a); float l=dot(c,vec3(.3333)); c=mix(c,vDy*(.30+l*2.1),sm_); diffuseColor=vec4(c*vSh*uCD,al);")},e.customProgramCacheKey=()=>"crowd"+(t?1:0),e}var Jv="varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}",Hl=class{constructor(){this.sc=new ji,this.cam=new As(-1,1,1,-1,0,1),this.q=new ne(new ti(2,2)),this.q.frustumCulled=!1,this.sc.add(this.q);let t=(e,n)=>new En({vertexShader:Jv,fragmentShader:e,uniforms:n,depthTest:!1,depthWrite:!1});this.bright=t("varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 c=min(texture2D(t,vUv+o).rgb,vec3(24.));float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(1.3,3.2,l);}gl_FragColor=vec4(s*.25,1.);}",{t:{value:null},px:{value:new Tt}}),this.blur=t("varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}",{t:{value:null},d:{value:new Tt}}),this.comp=t(`varying vec2 vUv;uniform sampler2D t,b1,b2;uniform vec2 uR,uMv;uniform float uT,uExp,uHit,uSp,uFade,uWet,uFp,uDead,uSat;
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
        col*=vec3(1.012,1.,.985); col*=1.-r2*(.34+.25*uFp+uHit*.8); col*=1.-uFade; col=pow(max(col,0.),vec3(1./2.2)); col+=(h(gl_FragCoord.xy*.7+fract(uT)*91.)-.5)*.020; gl_FragColor=vec4(col,1.);}`,{t:{value:null},b1:{value:null},b2:{value:null},uR:{value:new Tt},uMv:{value:new Tt},uT:{value:0},uExp:{value:1},uHit:{value:0},uSp:{value:0},uFade:{value:0},uWet:{value:0},uFp:{value:1},uDead:{value:0},uSat:{value:.84}})}size(t,e,n){let s={type:Pn,format:rn,depthBuffer:!1};for(let o of["main","a","b","c","d"])this[o]&&this[o].dispose();this.main=new Ke(t,e,{type:Pn,samples:n,depthBuffer:!0,resolveDepthBuffer:!1});let r=t>>2,a=e>>2;this.a=new Ke(r,a,s),this.b=new Ke(r,a,s),this.c=new Ke(r>>2,a>>2,s),this.d=new Ke(r>>2,a>>2,s),this.W=t,this.H=e}pass(t,e,n){this.q.material=e,t.setRenderTarget(n),t.render(this.sc,this.cam)}run(t){let e=this.blur.uniforms,n=this.comp.uniforms;this.bright.uniforms.t.value=this.main.texture,this.bright.uniforms.px.value.set(1/this.W,1/this.H),this.pass(t,this.bright,this.a);let s=(r,a)=>{e.t.value=r.texture,e.d.value.set(1/r.width,0),this.pass(t,this.blur,a),e.t.value=a.texture,e.d.value.set(0,1/r.height),this.pass(t,this.blur,r)};s(this.a,this.b),e.t.value=this.a.texture,e.d.value.set(1/this.a.width,0),this.pass(t,this.blur,this.c),s(this.c,this.d),n.t.value=this.main.texture,n.b1.value=this.a.texture,n.b2.value=this.c.texture,n.uR.value.set(this.W,this.H),this.pass(t,this.comp,null)}};var zh={};Gd(zh,{AU:()=>xe,at:()=>ps,frame:()=>Oh,listen:()=>$v,me:()=>Ii,off:()=>Wl,smp:()=>ds,spot:()=>Bh});var xe={c:null,L:{},n:0,step:{}},gd={},ya=()=>typeof AC<"u"&&AC&&typeof BUS<"u"&&BUS&&AC.state==="running"&&AUD.sfx>0&&(xe.c===AC||(vd(AC),!0));function vd(i){if(xe.c===i)return;xe.c=i,xe.L={},xe.n=0;let t=xe.lp=i.createBiquadFilter();t.type="lowpass",t.frequency.value=16e3,t.Q.value=.5;let e=xe.cg=i.createGain();try{BUS.crowd.disconnect()}catch{}BUS.crowd.connect(t),t.connect(e),e.connect(BUS.m);let n=xe.hel=i.createBiquadFilter();n.type="lowpass",n.frequency.value=7600;let s=i.createBiquadFilter();s.type="peaking",s.frequency.value=420,s.Q.value=.8,s.gain.value=3.5,n.connect(s),s.connect(BUS.sfx);let r=i.createDelay(.05);r.delayTime.value=.011;let a=i.createGain();a.gain.value=.22,s.connect(r),r.connect(a),a.connect(BUS.sfx);let o=xe.body=i.createGain(),l=i.createBiquadFilter();l.type="lowshelf",l.frequency.value=180,l.gain.value=5,o.connect(l),l.connect(BUS.sfx)}function ds(i,t,e,n=1,s=0){if(ya())try{let r=SFXB.buf.get(i);if(!r||!r.length||e<.004)return;let a=Math.random()*r.length|0;r.length>1&&a===gd[i]&&(a=(a+1)%r.length),gd[i]=a;let o=AC.createBufferSource(),l=AC.createGain();o.buffer=r[a],o.playbackRate.value=n*(.95+Math.random()*.1),l.gain.value=e,o.connect(l),l.connect(t||xe.body),o.start(AC.currentTime+s)}catch{}}function Bh(i,t,e,n=.8){if(!ya()||xe.n>=20)return null;let s=AC.createPanner();return s.panningModel="HRTF",s.distanceModel="inverse",s.refDistance=1.5,s.rolloffFactor=1.3,s.maxDistance=60,s.positionX?(s.positionX.value=i,s.positionY.value=t,s.positionZ.value=e):s.setPosition(i,t,e),s.connect(xe.hel),xe.n++,setTimeout(()=>{xe.n--;try{s.disconnect()}catch{}},n*1e3+150),s}var ps=(i,t,e,n=1,s=0)=>{let r=Bh(t[0],t[1]??1.2,t[2]);r&&ds(i,r,e,n,s)},Ii=(i,t,e=1,n=0)=>{ya()&&ds(i,xe.body,t,e,n)};function xd(i,t,e,n=.15){let s=xe.L[i];if(!s){let r=SFXB.buf.get(i);if(!r||!r.length||t<.004)return;let a=AC.createBufferSource(),o=AC.createGain();a.buffer=r[0],a.loop=!0,a.loopStart=r[0].ls||0,a.loopEnd=r[0].le||r[0].duration,o.gain.value=0,a.connect(o),o.connect(e),a.start(0,a.loopStart+Math.random()*2),s=xe.L[i]={g:o,s:a}}s.g.gain.setTargetAtTime(t,AC.currentTime,n)}function Wl(){if(!(!xe.c||!AC)){for(let i in xe.L)xe.L[i].g.gain.setTargetAtTime(0,AC.currentTime,.1);xe.lp&&xe.lp.frequency.setTargetAtTime(16e3,AC.currentTime,.1)}}function Oh(i,t){if(!ya())return;vd(AC);let e=AC.listener,n=AC.currentTime,s=(r,a)=>r.setTargetAtTime(a,n,.012);e.positionX?(s(e.positionX,t.p.x),s(e.positionY,t.p.y),s(e.positionZ,t.p.z),s(e.forwardX,t.f.x),s(e.forwardY,t.f.y),s(e.forwardZ,t.f.z),s(e.upX,t.u.x),s(e.upY,t.u.y),s(e.upZ,t.u.z)):(e.setPosition(t.p.x,t.p.y,t.p.z),e.setOrientation(t.f.x,t.f.y,t.f.z,t.u.x,t.u.y,t.u.z)),xe.lp.frequency.setTargetAtTime(t.fp?Lt(5200,2200,t.stress):15e3,n,.25),xe.cg.gain.setTargetAtTime(t.fp?Lt(.86,.62,t.stress):1,n,.3),xd("lp_cloth",t.fp?Ft(t.sp/8,0,1)*.55:0,xe.body),xd("lp_rain",t.rain?.55:0,xe.hel),t.fp&&t.stress>.55&&(xe.hb=(xe.hb||0)-i,xe.hb<=0&&(xe.hb=Lt(.72,.46,t.stress),ds("gm_heart",xe.body,.5*t.stress)));for(let r of t.acts){if(!r.step)continue;let a=r.step;if(r.step=null,r.rag)continue;if(r.own){ds(t.rain?"gm_stepw":"gm_step",xe.body,.8*Ft(r.sp/7,.4,1.1),.92),Math.random()<.5&&ds("gm_pads",xe.body,.1,1.1,.02);continue}let o=Math.hypot(r.x-t.p.x,r.z-t.p.z);if(o>13||r.sp<1.5)continue;let l=Bh(r.x,.1,r.z,.45);l&&(ds(t.rain?"gm_stepw":"gm_step",l,1.35*Ft(r.sp/7,.35,1.1),r.k===3?.82:.97),o<7&&Math.random()<.5&&ds("gm_pads",l,.17,1,.03))}}function $v(){return ya()}var ye=window.M3D=window.M3D||{},xi=54.864,gn=24.384,We=null,Vn=null,wn=null,Rd=null,en=null,Aa=null,se=null,Pr=null,Pe=null,$l=null,Kl=!1,gs=null,Cd=!1,_t={lvl:1,scale:1,acc:0,n:0,hold:0,floor:0};try{let i=localStorage.getItem("gridiron_3dq");i!=null&&i!==""&&(_t.lvl=Ft(+i||0,0,2))}catch{}var I={},z={mode:"",who:"",yaw:0,pitch:0,ly:0,lp:0,fade:0,eye:[0,1.7,0],roll:0,sh:0,hit:0,lb:0,pos:new N},Hn=i=>document.getElementById(i),Ea=i=>{let t=2166136261;for(let e=0;e<i.length;e++)t^=i.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},Kv=(i,t)=>(i>>>t*3)%1e3/1e3,Cr="?v="+(window.M3V_||"1");ye.on=!0;ye.lvl=()=>_t.lvl;ye.quality=i=>{_t.lvl=i,_t.scale=1,_t.floor=0,$l=null,I.sz=""};ye.progress=0;ye.assets=(async()=>{let i=f=>fetch(f+Cr).then(d=>{if(!d.ok)throw Error(f);return d.json()}),t=f=>fetch(f+Cr).then(d=>{if(!d.ok)throw Error(f);return d.arrayBuffer()}),e=new pr,n={},s=0,r=["skin","skin_n","hand","hand_n","cloth_n","helm_n","weave_n","pebble_n","turf","turf_n"],a=r.length+5,o=f=>(ye.progress=++s/a,f),[l,h,c,u]=await Promise.all([i("r/body.json").then(o),t("r/body.bin").then(o),i("r/move.json").then(o),t("r/move.bin").then(o),e.loadAsync("r/crowd.webp"+Cr).then(f=>{n.crowd=f,f.premultiplyAlpha=!1,f.colorSpace=mi,o()}),...r.map(f=>e.loadAsync("r/"+f+".jpg"+Cr).then(d=>{d.wrapS=d.wrapT=zi,n[f]=o(d)}))]);return nd(l,c,u),ld(),gs={H:l,B:h,tx:n},!0})();ye.assets.catch(i=>{console.error(i)});function Qv(){Vn=document.createElement("canvas"),Vn.id="m3d",wn=document.createElement("canvas"),wn.id="m3h",Hn("cv").after(Vn),Vn.after(wn),Rd=wn.getContext("2d"),We=new Nl({canvas:Vn,antialias:!1,powerPreference:"high-performance",stencil:!1,alpha:!1}),We.setPixelRatio(1),We.outputColorSpace=Ts,We.toneMapping=ni,We.shadowMap.enabled=!0,We.shadowMap.type=Rs,We.info.autoReset=!1,We.autoClear=!1,Vn.addEventListener("webglcontextlost",e=>{e.preventDefault(),I.lost=1,setTimeout(()=>{I.lost&&(Kl=!0,ye.fail&&ye.fail("The phone ran out of graphics memory. Close other apps and reopen the game."))},9e3)}),Vn.addEventListener("webglcontextrestored",()=>{I.lost=0,$l=null,I.sz=""}),se=new An(56,2,.06,700),Pr=new Hl;let t=We.capabilities.getMaxAnisotropy();for(let e in gs.tx)gs.tx[e].anisotropy=/turf/.test(e)?t:/skin|cloth/.test(e)?Math.min(8,t):4;b_(),Cd=!0}var nn=i=>{let t=new Vt(i);return .3*t.r+.59*t.g+.11*t.b};function _d(i,t){let e=Ea(i.abbr+i.name),n=i.c1,s=nn(i.c2)>.97?"#e9e7e2":i.c2,r="#e4e2dd",a=nn(n)<.02,o=(e>>>5)%3===0&&nn(s)>.12,l=o?s:n,h=o?n:nn(s)>.03?s:"#9aa0a8",c=t?n:r,u=t?nn(n)<.35?r:s:n,f=t?nn(u)>.5?nn(s)<.6?s:"#17181b":r:Math.abs(nn(s)-nn(n))>.12?s:"#8a8d92",d=t?Math.abs(nn(s)-nn(n))>.08?s:r:n,m=t?(e>>>8)%2&&nn(s)>.25?s:r:(e>>>9)%2&&nn(s)>.2?s:n,v=t&&(e>>>3)%2?n:r;return{cols:[c,d,u,f,m,l,v,(e>>>4)%2?"#0b0b0c":n],mask:h}}var Pd=[.92,.62,.3,.1,0];function yd(i,t,e,n){let s=Ea((t.name||"")+(t.num||"")),r=m=>Kv(s,m),a=t.pos||"",o=/^(OL|DL|LT|LG|C|RG|RT|DE|DT)/.test(a),l=/^(WR|CB|S|RB|TE)/.test(a),h=Pd[t.skin??(s>>>7)%5]??.2,c=m=>o?m<.35?0:m<.6?2:m<.85?3:1:m<.4?0:m<.62?1:m<.78?2:m<.92?3:4,u=c(r(1)),f=r(2)<.6?u:c(r(3)),d=a==="QB"?0:r(4)<(o?.55:.9)?1+(s>>>11)%3:0;return[e,t.num||0,Ft(h+(r(5)-.5)*.16,0,1),r(6),l&&r(7)<.22?1:0,u,f,d,Math.floor(r(8)*3),(s>>>6)%5<3?0:(s>>>6)%5===3?1:2,0,.3,n?1:0,0,i,r(9)]}function jv(i,t){return new Promise(e=>{let n=new Image;n.onload=()=>{let s=document.createElement("canvas");s.width=256,s.height=128;let r=s.getContext("2d");r.drawImage(n,0,0);let a=r.getImageData(0,0,256,128).data,o=new Float32Array(256*128*4),l=[.075,.1,.045];for(let c=0;c<128;c++)for(let u=0;u<256;u++){let f=(c*256+u)*4,d=((127-c)*256+u)*4;for(let m=0;m<3;m++){let v=Math.pow(a[f+m]/255,2)*8;c>=62?v=Lt(v,l[m]*(t.night?.35:1),an(62,68,c)):c>54&&(v*=.75),o[d+m]=v}o[d+3]=1}let h=new Ai(o,256,128,rn,Ze);h.mapping=Is,h.minFilter=h.magFilter=fn,h.wrapS=zi,h.needsUpdate=!0,e(h)},n.onerror=()=>e(null),n.src="r/env_"+i+".png"+Cr})}function Sa(i,t,e){let n=document.createElement("canvas");return n.width=i,n.height=t,e(n.getContext("2d"),i,t),n}var si='"Saira Condensed","Arial Narrow",sans-serif';function t_(i){let t=Sa(2048,910,(n,s,r)=>{let a=s/120,o=i.c1,l=i.c2;n.clearRect(0,0,s,r);let h=(d,m)=>{n.save(),n.fillStyle=o,n.fillRect(d,0,10*a,r),n.translate(d+5*a,r/2),n.rotate(m),n.textAlign="center",n.textBaseline="middle";let v=String(i.name).toUpperCase();n.font="900 150px "+si;let p=n.measureText(v).width;n.scale(Math.min(2.1,r*.8/p),1);let g=nn(o)>.35?"#141414":"#e9e7e1";n.lineJoin="round",n.lineWidth=14,n.strokeStyle=Math.abs(nn(l)-nn(o))>.1?l:"#111",n.strokeText(v,0,8),n.fillStyle=g,n.fillText(v,0,8),n.restore()};h(0,-kt/2),h(110*a,kt/2),n.save(),n.translate(s/2,r/2);let c=8.2*a;n.beginPath(),n.arc(0,0,c,0,7),n.fillStyle=o,n.fill(),n.lineWidth=.55*a,n.strokeStyle=nn(l)>.5?l:"#e9e7e1",n.stroke(),n.textAlign="center",n.textBaseline="middle",n.font="italic 900 "+9*a+"px "+si;let u=String(i.abbr),f=n.measureText(u).width;n.scale(Math.min(1.5,12.4*a/f),1),n.lineWidth=.8*a,n.lineJoin="round",n.strokeStyle=nn(o)<.4?l:"#111",n.strokeText(u,0,.6*a),n.fillStyle=nn(o)>.35?"#141414":"#efede8",n.fillText(u,0,.6*a),n.restore()}),e=new Qn(t);return e.colorSpace=un,e.anisotropy=16,e}function Id(){let i=I.bdC.getContext("2d"),t=1024,e=400,n=G.userHome?G.userT:G.oppT,s=G.userHome?G.oppT:G.userT,r=G.userHome?G.su:G.so,a=G.userHome?G.so:G.su,o=i.createLinearGradient(0,0,t,e);o.addColorStop(0,"#0a0d14"),o.addColorStop(1,"#151b28"),i.fillStyle=o,i.fillRect(0,0,t,e),i.textBaseline="middle";let l=(h,c,u,f)=>{i.fillStyle=h.c1,i.fillRect(u,0,320,e),i.fillStyle="rgba(0,0,0,.25)",i.fillRect(u,e-90,320,90),i.textAlign="center",i.fillStyle="#fff",i.font="900 190px "+si,i.fillText(c,u+160,e*.44),i.font="800 64px "+si,i.fillText(h.abbr,u+160,e-42)};l(s,a,0),l(n,r,t-320),i.textAlign="center",i.fillStyle="#ffd75a",i.font="800 128px "+si,i.fillText(Hn("cc")?Hn("cc").textContent:"",t/2,e*.36),i.fillStyle="#fff",i.font="700 60px "+si,i.fillText(Hn("qq")?Hn("qq").textContent:"",t/2,e*.62),i.font="700 44px "+si,i.fillStyle="#c9d2e4",i.fillText((Hn("dd")?Hn("dd").textContent:"").split("\xB7")[0],t/2,e*.82),I.bdT.needsUpdate=!0}async function e_(){$l=G;let i=I.tk=(I.tk||0)+1,t=en,e=G.userHome?G.userT:G.oppT,n=G.userHome?G.oppT:G.userT,s=Ea((e.name||"")+(n.name||"")+(G.label||"")+(G.m?JSON.stringify([G.m.h,G.m.a]):""))%12,r=I.Dn=ye.tod||(s<6?"day":s<9?"gold":s<11?"night":"rain"),a=I.D=hd[r];en=new ji,en.fog=new qr(new Vt(a.fog),a.fd),en.background=new Vt(a.fog),Aa=new ji;let o=r==="gold"?-2.15:r==="day"?-2.25:-2,l=(a.az/360-.5)*2*kt,h=o-l,c=(r==="day"?23:r==="gold"?21:a.el)*kt/180,u=new N(Math.cos(o)*Math.cos(c),Math.sin(c),Math.sin(o)*Math.cos(c));I.sd=u,Vi.sun.value.set(u.x,u.y,u.z,a.stand);let f=new pr().load("r/sky_"+r+".jpg"+Cr);f.colorSpace=un,f.wrapS=zi;let d=new En({side:pn,depthWrite:!1,fog:!1,uniforms:{t:{value:f},uR:{value:h},uK:{value:a.night?.3:r==="gold"?1.15:1.3},uG:{value:new Vt(a.fog)}},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec3 d;uniform sampler2D t;uniform float uR,uK;uniform vec3 uG;void main(){vec3 n=normalize(d);float a=atan(n.z,n.x)-uR;vec2 u=vec2(a/6.28318+.5,clamp(n.y,0.,1.));u.y=asin(u.y)/1.5708;vec4 c=textureGrad(t,vec2(u.x,max(u.y,.004)),vec2(.0004,0.),vec2(0.,.0012));vec3 k=c.rgb*uK;k=k/(1.06-min(k,vec3(.94)))*.62;k=mix(k,mix(vec3(.60,.70,.80),vec3(.16,.33,.62),pow(clamp(n.y*1.25,0.,1.),.6)),.82);k=mix(uG,k,smoothstep(-.02,.05,n.y));gl_FragColor=vec4(k,1.);}"}),m=new ne(new ur(560,48,24),d);m.position.set(xi,-4,gn),m.renderOrder=-10,en.add(m),I.dome=m;let v=I.sun=new Es(a.col,a.sun);v.castShadow=!0;let p=_t.lvl>1?2048:_t.lvl?1536:1024;v.shadow.mapSize.set(p,p);let g=v.shadow.camera;I.shR=_t.lvl>1?17:15,g.left=g.bottom=-I.shR,g.right=g.top=I.shR,g.near=5,g.far=95,v.shadow.bias=-4e-4,v.shadow.normalBias=.022,v.shadow.radius=r==="rain"?5:1.6,en.add(v,v.target);let _=I.vsun=new Es(a.col,a.sun);if(Aa.add(_,_.target),a.night)for(let[W,st,ut]of[[-.6,.75,1.1],[.7,.7,.9],[-.8,-.5,.7]]){let Rt=new Es(15331327,ut);Rt.position.set(xi+W*60,46,gn+st*60),Rt.target.position.set(xi,0,gn),en.add(Rt,Rt.target)}jv(r,a).then(W=>{if(i!==I.tk||!W)return;let st=new yr(We),ut=st.fromEquirectangular(W).texture;for(let Rt of[en,Aa])Rt.environment=ut,Rt.environmentIntensity=a.env*(a.night?.9:1),Rt.environmentRotation.set(0,-h,0);W.dispose(),st.dispose()});let M=gs.tx,y=gi.fu;y.tTurf.value=M.turf,y.tTurfN.value=M.turf_n,y.uPaint.value=t_(e),y.uC1.value.set(e.c1),y.uC2.value.set(e.c2),y.uC4.value.set(n.c1),y.uWet.value=a.wet,y.uCD.value=a.night?.5:1,I.wc=Sa(240,107,(W,st,ut)=>{W.fillStyle="#000",W.fillRect(0,0,st,ut)}),y.uWear.value=I.wt=new Qn(I.wc),Pe=new kl(en,gs.H,gs.B,M),y.tDig.value=Pe.U.tDig.value;let b=_d(e,!0),S=_d(n,!1);Pe.setTeam(0,b.cols),Pe.setTeam(1,S.cols),Pe.setTeam(2,["#ffffff","#101010","#101010","#ffffff","#0b0b0c","#0c0c0d","#0b0b0c","#0b0b0c"]),Pe.logo(0,e.abbr.slice(0,e.abbr.length>3?1:3)),Pe.logo(1,n.abbr.slice(0,3)),I.kits=[b,S],Pe.team[7].set(b.cols[7]);let x=new ne(new ti(136,80),fd());x.rotation.x=-kt/2,x.position.set(xi,0,gn),x.receiveShadow=!0,en.add(x);let w=_t.lvl>1?26e3:_t.lvl?13e3:0;I.gr=null,w&&(y.uR.value=_t.lvl>1?6.5:5,I.gr=dd(w),en.add(I.gr)),I.bdC=Sa(1024,400,()=>{}),I.bdT=new Qn(I.bdC);let C=Sa(2048,64,(W,st,ut)=>{let Rt=[e.city+" "+e.name,"DEFENSE","MAKE SOME NOISE",e.abbr+" FOOTBALL"];for(let Z=0;Z<4;Z++)W.fillStyle=Z%2?"#0d1017":e.c1,W.fillRect(Z*512,0,512,64),W.fillStyle="#fff",W.font="800 46px "+si,W.textAlign="center",W.textBaseline="middle",W.fillText(Rt[Z].toUpperCase(),Z*512+256,35,480)}),E=new Qn(C);E.wrapS=zi,E.anisotropy=8,I.bdT.colorSpace=un,Id(),md(en,e,a,{crowd:M.crowd,board:I.bdT,ribbon:E},_t.lvl),I.act={};let L=0,B=[...OFFK,...DEFK];br(5);for(let W of B){let st=I.act[W]=new Er(W,L++,Qt()),ut=OFFK.includes(W),Rt=ut?G.userT:G.oppT,Z=ut===!!G.userHome,pt=Object.assign({pos:W},Rt.roster[W]);st.team=Z?0:1,st.o=yd(st.row,pt,st.team),Pe.setAct(st.row,st.o),Pe.name(st.row,lastNameOf(pt.name)),st.vis=!1}I.bench=[];let U=_t.lvl>1?17:_t.lvl?11:6;for(let W of[0,1])for(let st=0;st<U;st++){let ut=["WR1","LB1","LT","CB1","DT1","TE","S1","RB"][Math.floor(Qt()*8)],Rt=new Er(ut,L++,Qt()),Z=Ea(W+"b"+st+e.name);Rt.team=W,Rt.o=yd(Rt.row,{name:"x"+Z,num:Z%98+1,pos:ut.replace(/\d/,""),skin:Z%5},W),Pe.setAct(Rt.row,Rt.o),Pe.name(Rt.row,"");let pt=(37+Qt()*46)*ue,At=W?(53.333+2.7+Qt()*1.7)*ue:(-2.7-Qt()*1.7)*ue;Rt.bx=pt,Rt.bz=At,Rt.by=(W?kt:0)+(Qt()-.5)*1.1,Rt.reset(pt,At,Rt.by),I.bench.push(Rt)}I.refs=[],_t.lvl&&[["ref",-13,9],["ump",13.5,-3.5],["line",0,-25.6],["side",19,25.8],["back",26,3]].forEach(([W,st,ut],Rt)=>{let Z=new Er("LB1",L++,Qt());Z.b.k=1,Z.k=1,Z.b.J=$.J[1],Z.team=2,Z.o=[2,0,Pd[(Ea(W+e.name)>>>3)%5],.5,0,0,0,0,0,1,0,.2,0,0,Z.row,Qt()],Pe.setAct(Z.row,Z.o),Pe.name(Z.row,""),Z.dx=st,Z.dz=ut,Z.rx=null,I.refs.push(Z)});let k=[],Y=[];for(let W of[0,1])for(let st=0;st<(_t.lvl?15:7);st++){let ut=(30+Qt()*60)*ue,Rt=W?(53.333+4.9+Qt()*2.2)*ue:(-4.9-Qt()*2.2)*ue;k.push(ut,0,Rt,Math.floor(Qt()*8)),Y.push(W?4:Qt()<.75?1:2,Qt(),1,0)}for(let W=0;W<18;W++){let st=W%2;k.push((st?123.5+Qt()*3:-3.5-Qt()*3)*ue,0,(8+Qt()*37)*ue,Math.floor(Qt()*8)),Y.push(2,Qt()*.5,1,0)}let Q=new ei;Q.setAttribute("position",new Kt([-.6125,0,0,.6125,0,0,.6125,2.45,0,-.6125,2.45,0],3)),Q.setAttribute("uv",new Kt([0,0,1,0,1,1,0,1],2)),Q.setAttribute("normal",new Kt([0,0,1,0,0,1,0,0,1,0,0,1],3)),Q.setIndex([0,1,2,0,2,3]),Q.setAttribute("ip",new Sn(new Float32Array(k),4)),Q.setAttribute("ic",new Sn(new Float32Array(Y),4)),Q.instanceCount=k.length/4;let X=new ne(Q,Fh(M.crowd,!0));X.frustumCulled=!1,en.add(X);let nt=new Ti({transparent:!0,depthWrite:!1,toneMapped:!1,map:new Qn(Sa(64,64,W=>{let st=W.createRadialGradient(32,32,2,32,32,31);st.addColorStop(0,"rgba(0,0,0,.62)"),st.addColorStop(.5,"rgba(0,0,0,.26)"),st.addColorStop(1,"rgba(0,0,0,0)"),W.fillStyle=st,W.fillRect(0,0,64,64)}))}),K=new ti(1,1);K.rotateX(-kt/2),I.blob=new ns(K,nt,160),I.blob.frustumCulled=!1,I.blob.renderOrder=2,en.add(I.blob),n_(),i_(),s_(),a_(),z.mode="",I.play=null,t&&setTimeout(()=>t.traverse(W=>{W.geometry&&W.geometry.dispose();let st=W.material;st&&st.dispose&&(st.map&&st.map.isCanvasTexture&&st.map.dispose(),st.dispose())}),50)}function n_(){let t=[];for(let c=0;c<=26;c++){let u=-1+2*c/26;t.push(new Tt(Math.max(1e-4,.0855*Math.pow(1-Math.pow(Math.abs(u),2),.78)),u*.141))}let s=new ta(t,30),r=I.ballM=new dn({color:7024406,roughness:.52});r.onBeforeCompile=c=>{c.uniforms.tP={value:gs.tx.pebble_n},c.vertexShader=`varying vec2 vB;varying vec3 vL;
`+c.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vB=uv;vL=position;`),c.fragmentShader=`varying vec2 vB;varying vec3 vL;uniform sampler2D tP;
`+c.fragmentShader.replace("#include <map_fragment>","vec4 pb=texture2D(tP,vB*vec2(9.,5.)); diffuseColor.rgb*=.62+.5*pb.b; float seam=min(abs(fract(vB.x*4.+.5)-.5)*.13,1.); diffuseColor.rgb*=mix(.35,1.,smoothstep(.001,.005,seam)); float st=smoothstep(.0,.002,abs(abs(vL.y)-.094)-.0085); float half_=step(.5,fract(vB.x+.125+.5)); diffuseColor.rgb=mix(vec3(.72),diffuseColor.rgb,mix(st,1.,half_));").replace("#include <normal_fragment_maps>","{vec3 q0=dFdx(-vViewPosition),q1=dFdy(-vViewPosition);vec2 s0=dFdx(vB*vec2(9.,5.)),s1=dFdy(vB*vec2(9.,5.));vec3 a=cross(q1,normal),b=cross(normal,q0);vec3 T_=a*s0.x+b*s1.x,B_=a*s0.y+b*s1.y;float d=max(dot(T_,T_),dot(B_,B_));vec2 n2=pb.rg*2.-1.;if(d>1e-18)normal=normalize((T_*n2.x+B_*n2.y)*inversesqrt(d)*.8+normal);}")};let a=I.ball=new $n,o=new ne(s,r);o.castShadow=o.receiveShadow=!0,a.add(o);let l=new dn({color:15131612,roughness:.75}),h=new ne(new di(.006,.108,.005),l);h.position.z=.0855+5e-4,a.add(h);for(let c=0;c<8;c++){let u=new ne(new or(.0026,.026,3,6),l);u.rotation.z=kt/2;let f=-.046+c*.0132;u.position.set(0,f,.0855*Math.pow(1-(f/.141)**2,.78)+.0022),u.castShadow=!0,a.add(u)}en.add(a),I.bp=[xi,.1,gn],I.bq=[0,0,0,1]}function i_(){let i=I.hel=new $n,t=I.kits[G.userHome?0:1],e=(l,h,c,u=48)=>{let f=new hr(l.map(m=>new N(...m))),d=new ne(new na(f,u,h,18,!1),c);return i.add(d),d},n=new ia({color:new Vt(t.mask).multiplyScalar(.34),roughness:.38,clearcoat:1,clearcoatRoughness:.14,envMapIntensity:.95}),s=new dn({color:12171185,roughness:.88}),r=new dn({color:723724,roughness:.95,envMapIntensity:.3}),a=(l,h,c,u,f,d=9)=>{let m=[];for(let v=0;v<d;v++){let p=Lt(-f,f,v/(d-1));m.push([Math.sin(p)*c,l+h*(1-Math.cos(p)),u-Math.cos(p)*c*.86])}return m};e(a(.052,-.036,.165,.012,1.45),.005,n),e(a(-.07,.03,.165,.012,1.45),.006,n),e([[0,.052,-.13],[0,.068,-.128],[0,.095,-.112]],.0042,n,12);for(let l of[-1,1])e([[l*.15,.046,-.05],[l*.156,0,-.048],[l*.15,-.066,-.05]],.0062,n,20);e(a(.0705,-.02,.15,.01,1.5),.007,s);let o=new ne(new ur(.16,40,16,0,2*kt,0,1.04),r);o.material.side=mn,o.scale.set(1,1,1),o.position.set(0,-.006,.012),i.add(o);for(let l of[-1,1]){let h=new ne(new or(.024,.05,6,14),s);h.position.set(l*.15,-.08,.004),h.rotation.set(.25,0,l*.25),i.add(h)}Aa.add(i),i.matrixAutoUpdate=!1}function s_(){let t=new ei,e=new ea(.012,0);t.setAttribute("position",e.attributes.position),t.setAttribute("normal",e.attributes.normal);let n=new ns(e,new dn({roughness:1}),420);n.frustumCulled=!1,n.castShadow=!1,en.add(n),I.pt={m:n,L:[],i:0,N:420};let s=new me().makeScale(0,0,0);for(let r=0;r<420;r++)n.setMatrixAt(r,s),n.setColorAt(r,new Vt(3096342))}var r_=["#24330f","#31431a","#1d2a0d","#3a2c18","#2b2011"].map(i=>new Vt(i));function Md(i,t,e,n=[0,0],s=1){let r=I.pt;if(r){for(let a=0;a<e;a++){let o=r.i=(r.i+1)%r.N,l=Math.random()*2*kt,h=Math.random()*1.5*s;r.L[o]={p:[i+Math.cos(l)*.08,.02,t+Math.sin(l)*.08],v:[Math.cos(l)*h+n[0]*.25,1.1+Math.random()*2.1*s,Math.sin(l)*h+n[1]*.25],r:Math.random()*6,s:.45+Math.random()*1.35,t:0},r.m.setColorAt(o,r_[Math.random()*5|0])}r.m.instanceColor.needsUpdate=!0}}function Sd(i,t,e,n){let s=I.wc.getContext("2d"),r=i/ue*2,a=t/ue*2,o=s.createRadialGradient(r,a,0,r,a,e*2);o.addColorStop(0,`rgba(255,0,0,${n})`),o.addColorStop(1,"rgba(255,0,0,0)"),s.globalCompositeOperation="lighter",s.fillStyle=o,s.fillRect(r-e*2,a-e*2,e*4,e*4),I.wd=1}function a_(){if(I.rn=null,!I.D.wet)return;let i=3200,t=new ei;t.setAttribute("position",new Kt([-.0016,0,0,.0016,0,0,0,.42,0],3)),t.setIndex([0,1,2]);let e=new Float32Array(i*3);for(let s=0;s<i*3;s++)e[s]=Math.random();t.setAttribute("o",new Sn(e,3)),t.instanceCount=i;let n=new En({transparent:!0,depthWrite:!1,side:mn,uniforms:gi.fu,vertexShader:"attribute vec3 o;uniform float uT;uniform vec3 uCam;varying float a;void main(){vec3 S=vec3(22.,12.,22.);vec3 c=uCam;vec3 b=vec3(o.x,o.y-uT*(.78+o.z*.3),o.z);vec3 w=c+(fract(b-c/S)-.5)*S;vec3 r=normalize(cross(vec3(.08,1.,.03),w-c));vec3 p=w+r*position.x*(1.+length(w-c)*.28)+vec3(.08,1.,.03)*position.y;a=smoothstep(11.,3.,length(w-c))*.30;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:"varying float a;void main(){gl_FragColor=vec4(vec3(.62,.66,.70),a);}"});I.rn=new ne(t,n),I.rn.frustumCulled=!1,en.add(I.rn)}function o_(){let i=Vn.parentElement,t=i.clientWidth,e=i.clientHeight;if(!t||!e)return!1;let n=Math.min(devicePixelRatio||1,_t.lvl>1?2.2:_t.lvl?1.75:1.3)*_t.scale,s=t+"x"+e+"x"+n.toFixed(3)+_t.lvl;if(s!==I.sz){I.sz=s,I.w=t,I.h=e,I.hd=Math.min(devicePixelRatio||1,2);{let o=getComputedStyle(document.documentElement);I.il=parseFloat(o.getPropertyValue("--sl"))||0,I.ir=parseFloat(o.getPropertyValue("--sr"))||0}wn.width=t*I.hd,wn.height=e*I.hd;let r=Math.round(t*n),a=Math.round(e*n);We.setSize(r,a,!1),se.aspect=t/e,Pr.size(r,a,_t.lvl?4:2)}return!0}function l_(i){if(ye.noAdapt)return;if(_t.slow=i>.07?(_t.slow||0)+1:Math.max(0,(_t.slow||0)-.5),_t.slow>=8){_t.slow=0,_t.acc=_t.n=0,_t.up=1,_t.scale>.56?(_t.scale=Math.max(.5,_t.scale*.7),_t.floor=_t.scale):_t.lvl>0&&(_t.lvl--,_t.scale=_t.floor=.6,I.sz="",I.gr&&(I.gr.geometry.instanceCount=_t.lvl?Math.min(I.gr.geometry.instanceCount,9e3):0));return}if(_t.acc+=i,++_t.n<45)return;let t=_t.acc/_t.n;if(_t.acc=_t.n=0,!(_t.hold-- >0))if(_t.cap&&t<.026&&(_t.cap=0),t>(_t.cap?.0385:.0205)){if(!_t.cap&&Math.abs(t-.0333)<.0018){if((_t.same=(_t.same||0)+1)>3){_t.cap=1,_t.same=0,_t.scale=.9,_t.floor=0,_t.hold=2;return}}else _t.same=0;_t.scale>.56?(_t.scale=Math.max(.55,_t.scale-.1),_t.hold=1):I.gr&&I.gr.geometry.instanceCount>5e3&&(I.gr.geometry.instanceCount=I.gr.geometry.instanceCount*.6|0,_t.hold=1),_t.floor=_t.scale}else t<.0172&&_t.scale<1&&_t.scale<=_t.floor+.11&&!_t.up&&(_t.scale=Math.min(1,_t.scale+.05),_t.hold=6,_t.scale>_t.floor+.1&&(_t.up=1))}ye.wants=()=>!!(!Kl&&gs&&G&&!G.demo);var bd=0;ye.render=function(i){if(!ye.wants())return Vn&&Vn.style.display!=="none"&&(Vn.style.display=wn.style.display="none",document.body.classList.remove("m3live"),Wl()),!1;try{if(Cd||Qv(),I.lost||!o_())return!0;$l!==G&&e_(),Vn.style.display!=="block"&&(Vn.style.display=wn.style.display="block"),document.body.classList.add("m3live");let t=performance.now();return l_(Math.min(.2,(t-bd)/1e3)),bd=t,Nd(i),I.err=0,!0}catch(t){return console.error(t),(I.err=(I.err||0)+1)>20&&(Kl=!0,ye.fail&&ye.fail("The 3D view hit a problem on this device.")),!0}};ye.audioOff=Wl;ye.look=(i,t)=>{i!=null?z.lbId=i:t===z.lbId&&(z.lbId=null)};var Nn=i=>i.x*ue,Un=i=>i.y*ue,ba=i=>kt/2-i,wa=(i,t,e)=>ba(Math.atan2(e-i.y,t-i.x)),Ir=(i,t,e,n)=>Pt(i.b.P[$.ix.chest],qt(i.b.W[$.ix.chest],[t*i.b.size,e*i.b.size,n*i.b.size])),wd=["LT","LG","RG","RT"];function c_(i,t,e){let n=G.phase,s=G.qb,r=G.carrier,a=i.side==="O",o=n==="pre"||n==="set",l=a?kt/2:-kt/2,h=i===r&&(n==="run"||n==="tackle"||n==="dead"),c={x:Nn(i),z:Un(i),yaw:l,rags:I.rags,base:"idle",grip:{}};t.off=t.off||[0,0];let u=Math.exp(-6*e);t.off[0]*=u,t.off[1]*=u,c.x+=t.off[0],c.z+=t.off[1];let f=t.sp,d=f>.6?Math.atan2(t.vx,t.vz):t.yaw;if(o){c.yaw=l,c.noLean=1;let p=i.role;return a?wd.includes(p)?c.stance=G.play&&G.play.kind==="run"?Hi.ol3:Hi.ol2:p==="C"?c.stance=Hi.c:p==="TE"?c.stance=Hi.te:p==="RB"?c.stance=Hi.rb:p[0]==="W"?c.stance=Hi.wr:(c.base="ready",c.idleSp=.7,c.hands=Xl(t,"gun"),c.grip={L:[.35,.2,.03],R:[.35,.2,.03]},c.low=-.1):p[0]==="D"?c.stance=Hi.dl3:p[0]==="L"?(c.base="ready",c.head=ms(s)):p[0]==="C"?(c.stance=Hi.db,c.head=ms(s)):(c.base="ready",c.low=-.05,c.head=ms(s)),c}if(!!t.rag)return c;let v=i.eng;if(v&&v.o&&v.d&&n!=="dead"&&n!=="wait"){let p=a?v.d:v.o,g=I.act[p.role],_=Ut([Nn(p)-c.x,0,Un(p)-c.z]),M=v.dbl===i;c.yaw=Math.atan2(_[0],_[2]),c.yk=11;let y=.155;c.x-=_[0]*y,c.z-=_[2]*y;let b=t.t*(1+t.seed*.3),S=Math.sin(b*3.1+t.seed*9)*.5+Math.sin(b*5.3+t.seed*4)*.3;if(c.x+=_[0]*S*.035,c.z+=_[2]*S*.035,c.base="ready",c.set=a&&v.pass?.65:.15,c.low=a?.1+.03*S:.13-.03*S,c.pitch=(a?v.pass?.06:.28:.24)+S*.05,c.noLean=1,c.marchSp=v.pass?1.15+.3*t.seed:1.7,g&&!g.rag){let x=(w,C)=>{let E=h_(b,w+t.seed*7),L=Math.max(0,Math.sin(b*2.3+t.seed*20+w*2.1)-.86)*7;return{p:Ir(g,(w?-1:1)*(a?.135:.155)*1,(a?-.06:.03)+E*.05+L*.12,.205+L*.1),w:.97,k:20,f:26,q:t.b.handQ(w?"L":"R",Ut(Pt([0,.85,0],Et(_,.5))),_)}};c.hands={R:x(0),L:x(1)},c.grip={L:[.45,.4],R:[.45,.4]},c.head=Pt(g.b.P[$.ix.head],[0,.02,0]),c.headW=.6}return c}if(i===s&&s.hasBall&&n==="live"){let p=G.play&&G.play.kind==="run";c.base="ready",c.low=-.09,c.idleSp=1.5;let g=G.aim&&G.aimP||G.chg&&G.chg.r,_=0;return G.aim&&G.aimP?_=Math.atan2(G.aimP.y-s.y,G.aimP.x-s.x):G.chg?_=Math.atan2(G.chg.r.y-s.y,G.chg.r.x-s.x):_=(z.who==="QB"?z.ly:0)*.5,c.yaw=ba(Ft(_,-1.5,1.5)),c.yk=7,c.noLean=f<1.5,p?(c.yaw=ba(.5),c.hands=Xl(t,"give"),c.grip={L:.5,R:.5},c):(G.t<.26?(c.hands=Xl(t,"gun"),c.grip={L:[.3,.2],R:[.3,.2]}):g?((!t.act||t.act.name!=="throw")&&t.play("throw",{from:36,in:16,hold:1}),t.act.stop=t.act.f>=43,t.act.sp=1.5,c.yaw+=0,c.grip={R:[.55,.5,.08]}):(t.act&&t.act.name==="throw"&&(t.act.rel=1),c.hands=Xl(t,"hold"),c.grip={L:[.42,.35,.05],R:[.52,.45,.07]}),c.head=[c.x+Math.cos(z.who==="QB"?z.yaw:0)*20,1.6,c.z+Math.sin(z.who==="QB"?z.yaw:0)*20],c)}if(i===s&&n==="air"){let p=G.ball;return(!t.thr||t.thr!==p)&&(t.thr=p,(!t.act||t.act.name!=="throw")&&t.play("throw",{from:44,in:40}),t.act.stop=!1,t.act.hold=0,t.act.sp=1.55,t.act.out=5,t.act.rel=0,t.act.f=Math.max(t.act.f,45)),c.base="ready",c.low=-.08,c.yaw=ba(Math.atan2(p.y1-p.y0,p.x1-p.x0)),c.noLean=1,c.grip={R:t.act&&t.act.f<64?[.55,.5,.08]:[.12,.1,.1]},c.head=I.bp,c}if(f>.7?c.yaw=d:c.yaw=t.yaw,h&&n!=="dead")return Td(i,t,c,e),c;if(n==="live"){if(a)wd.includes(i.role)||i.role==="C"?(c.yaw=G.play.kind==="pass"?kt/2:f>1?d:kt/2,c.base="ready",c.set=G.play.kind==="pass"?.8:0,c.noLean=1):i.role==="RB"&&G.play.kind==="run"?(c.hands=u_(t),c.grip={L:[.2,.1],R:[.2,.1]}):i.wps&&f<.8&&G.t>.6?(c.yaw=wa(i,s.x,s.y),c.head=ms(s),c.base="ready",c.low=-.06):i.wps&&G.t>1.1&&i.open&&(c.head=ms(s));else{let p=ba(Math.atan2(s.y-i.y,s.x-i.x));c.head=ms(s),!i.rush&&f<6&&(c.yaw=Math.abs(on(p,d))>2?Lt(p,p,1):p+Ft(on(p,d),-.9,.9)*Ft(f/5,0,1)),i.rush&&(c.yaw=f>1?d:p,c.pitch=.16,Math.hypot(i.x-s.x,i.y-s.y)<2.4&&(c.hands=ql(t,I.act.QB,.9))),c.base="ready"}return c}if(n==="air"){let p=G.ball,g=ballCT(p)-p.t,_=Math.hypot(i.x-p.x1,i.y-p.y1);if(i===p.rec||!a&&!i.rush&&_<2.4){if(c.head=I.bp,c.headW=.85,g<.5){let M=an(.5,.16,g),y=I.bp,b=Ut(Ct(y,Pt([c.x,0,c.z],[0,1.4,0]))),S=y[1]>1.25,x=Ut(Ge([0,1,0],b)),w=(C,E)=>({p:Re(Re(y,x,C*.085),b,-.05),w:M,k:22,f:40,q:t.b.handQ(E,Ut(Pt(S?[0,1,0]:[0,-1,0],Et(b,.35))),Et(b,1))});(i===p.rec||g<.3)&&(c.hands={L:w(1,"L"),R:w(-1,"R")}),c.grip={L:[.18,.1,.1],R:[.18,.1,.1]},i!==p.rec&&c.hands&&delete c.hands.L}}else a||(c.head=I.bp);return c}if(n==="run"||n==="tackle"){if(r&&r!==i){c.head=ms(r);let p=I.act[r.role],g=Math.hypot(i.x-r.x,i.y-r.y);if(a)g<9&&f<1.2&&(c.yaw=wa(i,r.x,r.y));else if(c.base="ready",f<4&&!i.dive&&(c.yaw=wa(i,r.x,r.y)),i.wind>0)c.low=.13,c.pitch=.34,c.hands=ql(t,p,.75),c.grip={L:[.15,.1,.08],R:[.15,.1,.08]};else if(i.dive>0){let _=Ft((i.lgT||0)/.36,0,1);c.low=(i.low?.42:.2)*an(0,.6,_),c.pitch=i.low?1:.62,c.hands=ql(t,p,1),c.grip={L:[.1,.1,.1],R:[.1,.1,.1]}}else g<2.6&&f>3&&(c.pitch=.22,c.hands=ql(t,p,an(2.6,1.2,g)*.8))}return i===s&&a&&r!==i&&G.runT<.5&&(c.hands=null),c}if(c.base="idle",n==="dead"&&r&&i!==r&&(c.head=ms(r)),G.celeb&&(h||a&&r&&Math.hypot(i.x-r.x,i.y-r.y)<11)){let p=G.celeb.t+t.seed*.4;if(c.yaw=h?G.celeb.t>.75?Dd(i):t.yaw:wa(i,r.x,r.y),p>.7){let g=an(.7,1.05,p),_=Math.sin(t.t*6+t.seed*8)*.05;c.hands={L:{p:t.local([.3,2.02+_,.12]),w:g},R:{p:t.local([-.3,2.02-_,.12]),w:g}},c.grip={L:[.95,.7],R:[.95,.7]},h&&(c.hands.R=null,c.ballUp=1,c.hands.L={p:t.local([.4,1.62+_,.44]),w:g})}}return h&&!c.hands&&Td(i,t,c,e),c}var h_=(i,t)=>Math.sin(i*4.1+t*13)*.6+Math.sin(i*7.7+t*5)*.4,ms=i=>{let t=I.act[i.role];return t?Pt(t.b.P[$.ix.head],[0,.05,0]):[Nn(i),1.6,Un(i)]};function ql(i,t,e){if(!t)return null;let n=Ut(Ct(t.b.P[0],i.b.P[0])),s=Ut(Ge([0,1,0],n)),r=t.b.P[0],a=i.b.P[$.ix.chest][1]>1.1?.22:.02,o=(l,h)=>({p:[r[0]+s[0]*l*.24-n[0]*.02,r[1]+a,r[2]+s[2]*l*.24-n[2]*.02],w:e,k:14,f:20,q:i.b.handQ(h,Ut(Pt(Et(n,.8),Et(s,-l*.55))),Ut(Pt(Et(s,-l),Et(n,.2))))});return{L:o(1,"L"),R:o(-1,"R")}}var Ld={tuckR:[[-.185,-.235,.165],[-.12,.32,.94],[-.9,.3,.1]],tuckL:[[.185,-.235,.165],[.12,.32,.94],[.9,.3,.1]],hold:[[-.075,-.055,.32],[.72,.6,.18],[0,.2,-1]],gun:[[0,-.2,.42],[.9,.2,0],[0,0,-1]],give:[[.16,-.34,.36],[.8,.1,.5],[0,1,0]]};function Yl(i,t){let e=Ld[t],n=i.b.W[$.ix.chest];return{p:Ir(i,...e[0]),ax:Ut(qt(n,e[1])),lc:qt(n,e[2])}}function Xl(i,t){let e=Yl(i,t==="gun"?"gun":t),n=i.b.W[$.ix.chest],s=qt(n,[0,0,1]),r=qt(n,[0,1,0]),a=qt(n,[1,0,0]);return t==="hold"?{R:{p:Pt(e.p,Pt(Et(e.ax,-.045),Pt(Et(a,-.085),Et(r,-.03)))),w:1,k:18,f:40,q:i.b.handQ("R",Ut(Pt(Et(r,.85),Pt(Et(s,.35),Et(a,.25)))),Ut(Pt(Et(a,.9),Et(s,.1))))},L:{p:Pt(e.p,Pt(Et(e.ax,.02),Pt(Et(a,.095),Et(r,-.075)))),w:1,k:18,f:40,q:i.b.handQ("L",Ut(Pt(Et(r,.75),Pt(Et(s,.5),Et(a,-.3)))),Ut(Pt(Et(a,-.85),Et(r,.25))))}}:t==="give"?{R:{p:Pt(e.p,Et(a,-.09)),w:1,q:i.b.handQ("R",s,Ut(Pt(a,Et(r,.4))))},L:{p:Pt(e.p,Pt(Et(a,.09),Et(r,-.03))),w:1,q:i.b.handQ("L",s,Ut(Pt(Et(a,-1),Et(r,.4))))}}:{R:{p:Pt(e.p,Pt(Et(a,-.12),Et(r,-.02))),w:1,q:i.b.handQ("R",Ut(Pt(Et(s,.7),Et(r,.6))),Ut(Pt(Et(a,.8),Et(s,.35))))},L:{p:Pt(e.p,Pt(Et(a,.12),Et(r,-.02))),w:1,q:i.b.handQ("L",Ut(Pt(Et(s,.7),Et(r,.6))),Ut(Pt(Et(a,-.8),Et(s,.35))))}}}function u_(i){return{R:{p:Ir(i,-.1,-.12,.27),w:.9},L:{p:Ir(i,.06,-.36,.29),w:.9}}}function Td(i,t,e,n){let s=t.tuck||(t.tuck="R"),r=Yl(t,"tuck"+s),a=t.b.W[$.ix.chest],o=s==="R"?-1:1,l=qt(a,[0,1,0]),h=qt(a,[0,0,1]),c=qt(a,[1,0,0]);e.hands={[s]:{p:Pt(r.p,Pt(Et(r.ax,.115),Pt(Et(l,-.035),Et(c,o*.035)))),w:.97,k:16,f:60,q:t.b.handQ(s,Ut(Pt(Et(l,.75),Pt(Et(h,.25),Et(c,-o*.45)))),Ut(Pt(Et(h,-.85),Et(c,-o*.35))))}},e.grip={[s]:[.55,.4,.08]};let u=G.mv,f=u&&G.phase==="run"&&G.runT-u.t0<=MV[u.type]+.25,d=f?Ft((G.runT-u.t0)/MV[u.type],0,1.6):0;if(f&&t.mvd!==u&&(t.mvd=u,u.type==="hurdle"&&t.play("hurdle",{from:7,to:30,sp:1.15/.74*.74,in:22,out:10}),u.type==="spin"&&(t.spin0=t.yaw,t.play(u.dir>0?"spinB":"spinA",{from:6,to:34,sp:1.9,in:18,out:12,mask:null})),Ii("gm_cut",.9),Ii("gm_effort",.45)),f&&u.type==="juke"){let m=u.dir>0?1:-1,v=[Math.cos(0),0];e.leanZ=(d<.42?-.3:.34)*m,e.low=.12*Math.sin(Ft(d,0,1)*kt)}if(f&&u.type==="stiff"){let m=G.threat&&G.threat.d||G.tokD,v=s==="R"?"L":"R",p=m&&I.act[m.role];p&&Math.hypot(m.x-i.x,m.y-i.y)<2.8?e.hands[v]={p:Pt(p.b.P[$.ix.chest],[0,.12,0]),w:an(0,.2,d),k:26,f:40,q:null}:e.hands[v]={p:t.local([v==="L"?.42:-.42,1.36,.55]),w:.9},e.grip[v]=[.05,.05,.12]}i.z>0&&f&&u.type==="hurdle"&&(e.air=.001),G.phase==="run"&&(e.head=[e.x+Math.sin(t.yaw)*8,1.35,e.z+Math.cos(t.yaw)*8],e.headW=.7)}function Ma(i,t,e,n){i.off=[0,0];let s=[i.vx,0,i.vz],r=i.startRag(s,e);return I.rags.push(r),r.a=i,i.wasRag=1,r}function f_(i){let t=G.phase;if(I.rags=I.rags.filter(e=>e.a.rag===e),G.tk&&I.tkS!==G.tk&&t==="tackle"){let e=I.tkS=G.tk,n=I.act[e.c.role],s=I.act[e.d.role],r=e.type==="bighit",a=["shoestring","ankle","undercut"].includes(e.type)||e.d.low,o=[e.vx*ue*.8,0,e.vy*ue*.8],l=Ut([Nn(e.c)-Nn(e.d)||.01,0,Un(e.c)-Un(e.d)]),h=[s.vx,0,s.vz],c=r?4.2:e.type==="drive"?1.6:2.4;if(!n.rag){let f=a?.42:1.06,d=Ma(n,e.c,(m,v,p)=>{let g=Math.exp(-(((p[1]-f)/.28)**2));return[o[0]*(a?.96:.72)+(l[0]*c+h[0]*.25)*g,(r?.9:.25)*g,o[2]*(a?.96:.72)+(l[2]*c+h[2]*.25)*g]});if(!s.rag){let m=Ma(s,e.d,(p,g,_)=>[h[0]*.7+l[0]*1.6,_[1]>1?-.4:.3,h[2]*.7+l[2]*1.6]),v=a?[Ln.knL,Ln.knR]:[Ln.hiL,Ln.hiR];m.grab.push({i:Ln.haL,j:v[0],o:d,l:.15,t:.85},{i:Ln.haR,j:v[1],o:d,l:.15,t:.85},{i:Ln.neck,j:Ln.pel,o:d,l:.52,t:.6})}}let u=[Nn(e.c),1.1,Un(e.c)];ps(r?"gm_bighit":"gm_tackle",u,r?1.6:1.25),ps("gm_grunt",u,.9,1,.05),z.who===e.c.role&&(Ii(r?"gm_bighit":"gm_tackle",r?.95:.7,.9),Ii("gm_hurt",.55,1,.12),z.hit=r?1:.6),I.gh=0}if(G.result&&G.result.kind==="sack"&&I.skS!==G.result){I.skS=G.result;let e=I.act.QB,n=G.ents.filter(r=>r.side==="D").sort((r,a)=>Math.hypot(r.x-G.qb.x,r.y-G.qb.y)-Math.hypot(a.x-G.qb.x,a.y-G.qb.y))[0],s=I.act[n.role];if(!e.rag){let r=Ut([Nn(G.qb)-Nn(n),0,Un(G.qb)-Un(n)]),a=Ma(e,G.qb,(l,h,c)=>{let u=Math.exp(-(((c[1]-1.1)/.3)**2));return[r[0]*(1.2+3*u),.2*u,r[2]*(1.2+3*u)]});Ma(s,n,(l,h,c)=>[r[0]*3.2,0,r[2]*3.2]).grab.push({i:Ln.haL,j:Ln.hiL,o:a,l:.16,t:.8},{i:Ln.haR,j:Ln.hiR,o:a,l:.16,t:.8}),ps("gm_bighit",[Nn(G.qb),1.1,Un(G.qb)],1.4),z.who==="QB"&&(Ii("gm_bighit",.9,.9),Ii("gm_hurt",.6,1,.1),z.hit=1)}}for(let e of G.ents){let n=I.act[e.role];if(n){if(e.down>0&&!n.rag&&!(n.up>0)&&(t==="run"||t==="live"||t==="air")&&e!==G.carrier){let s=G.mv,r=G.carrier,a=r?Ut([Nn(e)-Nn(r),0,Un(e)-Un(r)]):[0,0,0],o=s&&s.type==="stiff"?3:.6;Ma(n,e,(l,h,c)=>[n.vx*(c[1]>.7?1.15:.55)+a[0]*o*(c[1]>1?1:.2),n.dvd?0:-.2,n.vz*(c[1]>.7?1.15:.55)+a[2]*o*(c[1]>1?1:.2)]),ps("gm_ground",[n.x,.2,n.z],.8)}if(n.rag&&t!=="tackle"&&t!=="dead"&&t!=="wait"&&t!=="pre"&&e.down<=.05&&n.rag.t>.5){n.unrag(),n.off=[n.x-Nn(e),n.z-Un(e)],n.up=.6;let s=n.face==="B";n.play(s?"getB":"getF",{from:s?34:26,to:s?60:52,sp:4.2,in:9,out:7})}if(n.up>0&&(n.up-=i),n.rag&&n.rag.hit>2.2&&!n.rag.th){n.rag.th=1;let s=n.b.P[0];ps("gm_ground",[s[0],.1,s[2]],1.1),n.role===z.who&&(Ii("gm_ground",.8,.9),z.hit=Math.max(z.hit,.7)),Md(s[0],s[2],16,[n.rag.v[0][0],n.rag.v[0][2]]),Sd(s[0],s[2],1,.32),n.o[10]=Math.min(1,n.o[10]+.13+Math.random()*.16),Pe.setAct(n.row,n.o)}if(n.step&&n.sp>4.5&&!n.rag){let s=Math.hypot(n.ax||0,n.az||0)>9;Md(n.x,n.z,s?7:Math.random()<.35?2:0,[-n.vx,-n.vz],s?1:.5),s&&Sd(n.x,n.z,.4,.14)}}}if((t==="pre"||t==="set")&&I.ents!==G.ents){I.ents=G.ents,I.rags=[];for(let e of G.ents){let n=I.act[e.role];n.reset(Nn(e),Un(e),e.side==="O"?kt/2:-kt/2),n.off=[0,0],n.tuck=null,n.up=0,n.thr=null,n.vis=!0,n.o[11]=Ft(.15+(G.c.q-1)*.2,0,1),Pe.setAct(n.row,n.o)}}}function d_(){let i=G.phase;if(!G.ents.length)return"";let t=G.play&&G.play.kind==="run"&&G.play.run!=="sneak";if(i==="pre"||i==="set"||i==="live")return t?"RB":"QB";if(i==="air"){let e=G.ball,n=ballCT(e),s=n-e.t;return z.who==="QB"&&e.t<Math.max(n*.34,Math.min(.42,n*.5))&&s>.5?"QB":e.rec.role}return(i==="run"||i==="tackle")&&G.carrier&&G.carrier.side==="O"?G.carrier.role:z.who||"QB"}function Dd(i){let t=(G.celeb&&G.celeb.mates||[]).filter(s=>s.down<=0);if(!t.length)return kt*1.5;let e=0,n=0;for(let s of t)e+=s.x,n+=s.y;return wa(i,e/t.length,n/t.length)}function p_(i){let t=G.phase,e=d_();z.fade=Math.max(0,z.fade-i*5.5),z.hit=Math.max(0,z.hit-i*2.3);let n=57,s=null;if(I.intro){m_(i);return}if(ye.dbg&&I.act[ye.dbg.r]){let E=I.act[ye.dbg.r],L=E.b.P[0],B=ye.dbg.a+(ye.dbg.rel?kt/2-E.yaw:0),U=ye.dbg.d||3;z.mode="dbg",z.who=e,Hh(),Zl([L[0]+Math.cos(B)*U,ye.dbg.h||1.5,L[2]+Math.sin(B)*U],[L[0],ye.dbg.y||1,L[2]],ye.dbg.f||42,i);return}if(!e){Ad(i);return}if(z.mode!=="fp"||e!==z.who){let E=z.mode==="fp"&&z.who;z.mode="fp",z.fade=E?.85:.5,z.who=e,z.ly=0,z.lp=0,z.snap=1}let r=I.act[e],a=r&&G.R[e];if(!r||!a){Ad(i);return}for(let E in I.act){let L=I.act[E].o,B=E===e?1:0;L[12]!==B&&(L[12]=B,Pe.setAct(I.act[E].row,L)),I.act[E].own=!!B}let o=$.ix.head,l=r.b.P[o],h=r.b.W[o],c=r.b.size,u=!!r.rag,f=Pt(l,qt(h,[0,.085*c,.118*c]));z.lb=Lt(z.lb,z.lbId!=null&&t==="run"?1:0,pe(11,i));let d=0,m=-.04;if(t==="pre"||t==="set")d=z.ly,m=-.075+z.lp,n=56;else if(t==="live"){let E=G.play.kind==="run",L=z.ly;E?d=(I.lastYaw??0)+on(I.lastYaw??0,r.sp>1?Math.atan2(r.vz,r.vx)*.5:0):(G.chg&&(L=z.ly+on(z.ly,Math.atan2(G.chg.r.y-a.y,G.chg.r.x-a.x))*.55),d=L),m=-.05+z.lp,n=58}else if(t==="air")if(e==="QB"){d=Math.atan2(I.bp[2]-l[2],I.bp[0]-l[0]),d=Lt(z.yaw,z.yaw+on(z.yaw,d),1);let E=Math.hypot(I.bp[0]-l[0],I.bp[2]-l[2]);m=Ft(Math.atan2(I.bp[1]-l[1],E)*.75,-.2,.5)}else{let E=Math.hypot(I.bp[0]-l[0],I.bp[2]-l[2]);d=Math.atan2(I.bp[2]-l[2],I.bp[0]-l[0]),m=Ft(Math.atan2(I.bp[1]-l[1],Math.max(E,.8)),-.5,.8),n=60}else if(t==="run"||t==="tackle"||t==="dead"||t==="wait"){let E=r.sp>1.2?Math.atan2(r.vz,r.vx):kt/2-r.yaw;z.hd=z.hd==null||z.snap?E:z.hd+on(z.hd,E)*pe(5.2,i),d=z.hd+z.ly*0;let L=G.threat&&G.threat.d;if(L&&t==="run"){let B=Math.atan2(L.y-a.y,L.x-a.x),U=on(d,B);Math.abs(U)<1&&(d+=U*.22)}m=-.085,n=60+Ft(r.sp/9,0,1)*5,G.celeb&&G.celeb.t>.75&&!u&&(t==="dead"||t==="wait")&&(d=z.yaw+on(z.yaw,kt/2-Dd(a))*pe(4,i)*.6,m=.02,n=60),z.lb>.01&&(d+=z.lb*2.55*(z.lbS||(z.lbS=1)))}let v=z.snap?1:pe(t==="air"?e==="QB"?6:9:t==="run"?10+z.lb*6:14,i),p=z.yaw;z.yaw+=on(z.yaw,d)*v,z.pitch+=(m-z.pitch)*v,I.lastYaw=z.yaw;let g=[r.x+Math.sin(r.yaw)*.1,0,r.z+Math.cos(r.yaw)*.1],_=u?0:.45,M=[Lt(f[0],g[0],_*.5),0,Lt(f[2],g[2],_*.5)];if(z.eh=z.eh==null||z.snap||u?f[1]:Lt(z.eh,f[1],pe(9,i)),M[1]=u?f[1]:Lt(z.eh,f[1],.42),z.snap)z.eye=M;else{let E=u?pe(45,i):pe(30,i),L=u?[0,0]:[r.vx*i*0,r.vz*i*0];z.eye=Gn(z.eye,M,E),!u&&r.sp>.5&&(z.eye[0]=Lt(z.eye[0],M[0],.55),z.eye[2]=Lt(z.eye[2],M[2],.55))}let y=[Math.cos(z.yaw)*Math.cos(z.pitch),Math.sin(z.pitch),Math.sin(z.yaw)*Math.cos(z.pitch)],b=new ke,S=new me().lookAt(new N(0,0,0),new N(...y),new N(0,1,0));b.setFromRotationMatrix(S);let x=-Math.sin(z.yaw)*(r.ax||0)+Math.cos(z.yaw)*(r.az||0);if(z.roll=Lt(z.roll,u?0:Ft(-x*.012,-.11,.11)+(r.sp>2?Math.sin(r.ph/32*2*kt)*.011*Ft(r.sp/7,0,1):0),pe(8,i)),b.multiply(new ke().setFromAxisAngle(new N(0,0,1),z.roll)),r.sp>2&&!u){let E=Math.sin(r.ph/32*4*kt)*.0075*Ft(r.sp/7,0,1);b.multiply(new ke().setFromAxisAngle(new N(1,0,0),E))}if(z.rg=Lt(z.rg||0,u?1:0,u?pe(16,i):pe(5,i)),z.rg>.01&&u){let E=ie(h,we([0,1,0],kt)),L=new ke(...E);b.slerp(L,z.rg*.92)}if(z.hit>.01){let E=z.hit*z.hit*.05,L=performance.now()*.045;b.multiply(new ke().setFromEuler(new Kn(Math.sin(L*1.7)*E,Math.sin(L*2.3)*E,Math.cos(L*1.9)*E*1.4)))}z.eye[1]<.17&&(z.eye[1]=.17),z.prevQ=z.prevQ||new ke;let w=z.prevQ.clone().invert().multiply(b);z.mv=z.snap?[0,0]:[Ft(w.y*2,-.2,.2),Ft(-w.x*2,-.2,.2)],z.prevQ.copy(b),se.position.set(...z.eye),se.quaternion.copy(b),n=se.aspect<1.5?n+10:n,z.fov=z.snap?n:Lt(z.fov||n,n,pe(5,i)),se.fov=z.fov,se.near=.05,se.updateProjectionMatrix(),se.updateMatrixWorld(),z.snap=0}function Zl(i,t,e,n){se.position.set(...i),se.up.set(0,1,0),se.lookAt(...t),se.fov=e,se.near=.08,se.updateProjectionMatrix(),se.updateMatrixWorld(),z.prevQ=null,z.mv=[0,0],z.hd=null,z.eh=null}function Hh(){for(let i in I.act){let t=I.act[i];t.o[12]&&(t.o[12]=0,Pe.setAct(t.row,t.o)),t.own=!1}}function Ad(i){z.mode!=="side"&&(z.mode="side",z.who="",z.fade=.9,Hh());let t=I.tm*.12,e=G.userHome?-1:1,n=e<0?-1.5*ue:54.8*ue;Zl([(56+Math.sin(t)*2.2)*ue,1.74+Math.sin(I.tm*1.1)*.008,n],[(62+Math.sin(t*.8)*9)*ue,2.6,gn],50,i)}function m_(i){let t=I.intro,e=t.t;if(z.mode!=="intro"&&(z.mode="intro",z.who="",Hh()),e<3.4){let n=an(0,3.4,e);Zl([xi+Lt(-86,-40,n),Lt(46,17,n),gn+Lt(58,20,n)],[xi+Lt(6,18,n),Lt(4,3,n),gn],48,i),z.fade=Math.max(1-e*1.6,e>3.2?(e-3.2)*5:0)}else{let n=(e-3.4)/3.2;Zl([xi-6.4+n*1,1.05+n*.25,gn-7.5+n*12],[xi+1.5,1.15,gn-3+n*7],42,i),z.fade=Math.max(1-(e-3.4)*4,e>6.3?(e-6.3)*4:0)}}var Yi=new me,LS=new ke,Li=new N,Wh=new N;I.rags=[];function Nd(i){I.tm=(I.tm||0)+i,We.info.reset();let t=Math.min(i,.05);if(I.intro&&(I.intro.t+=i,I.intro.t>=6.6&&I.intro.end()),G.ents.length&&I.act){f_(t);let M=[];for(let y of G.ents){let b=I.act[y.role];b&&(b.e=y,M.push([b,c_(y,b,t)]))}for(let[y,b]of M)y.update(t,b),y.s=b,y.rag&&(y.x=y.b.P[0][0],y.z=y.b.P[0][2],y.sp=0)}__(t),p_(t),x_(t);let e=se.position,n=new N(0,0,-1).applyQuaternion(se.quaternion),s=Math.hypot(n.x,n.z)||1,r=z.mode==="fp"?Math.min(I.shR*.62,10):z.mode==="side"?12:9,a=e.x+n.x/s*r,o=e.z+n.z/s*r;z.mode==="intro"&&(a=xi,o=gn);let l=2*I.shR/I.sun.shadow.mapSize.x;a=Math.round(a/l/4)*l*4,o=Math.round(o/l/4)*l*4,I.sun.target.position.set(a,0,o),I.sun.position.set(a+I.sd.x*50,I.sd.y*50,o+I.sd.z*50),I.vsun.position.copy(I.sd),I.vsun.target.position.set(0,0,0);let h=Vi.sun.value.w<.5?1:g_(e.x,e.y,e.z);I.occ=Lt(I.occ??1,h,.12),I.vsun.intensity=I.D.sun*I.occ;let c=gi.fu;c.uT.value=I.tm,c.uCam.value.copy(e);let u=c.uCam.value;u.x+=n.x/s*c.uR.value*.55,u.z+=n.z/s*c.uR.value*.55,I.gr&&(I.gr.visible=e.y<4),I.rn&&(c.uCam.value.y=e.y);let f=Ft(.1+(G.cheer||0)*.34+(G.phase==="run"&&G.carrier&&G.carrier.x-G.los>12?.45:0)+(I.intro?.55:0)+(G.down===3&&!G.userHome&&G.phase==="set"?.3:0),0,1);c.uCheer.value+=(f-c.uCheer.value)*pe(2.2,t),I.wd&&(I.wd=0,I.wt.needsUpdate=!0);let d=G.su+"|"+G.so+"|"+(Hn("cc")?Hn("cc").textContent:"")+(Hn("dd")?Hn("dd").textContent:"");d!==I.jk&&(I.jn=(I.jn||0)+1)%15===0&&(I.jk=d,Id()),v_(t),I.hel.visible=z.mode==="fp",I.hel.matrix.copy(se.matrixWorld);{let M=1-0*z.rg;I.hel.matrix.scale(Wh.set(se.aspect>1.9?se.aspect/2.05:1,Math.tan(se.fov*kt/360)/.533,1))}let m=Pr.comp.uniforms;if(m.uT.value=I.tm%60,m.uExp.value=I.D.exp*(z.mode==="fp"?Lt(1.22,1,I.occ):1),m.uHit.value=z.hit*.6,m.uSp.value=z.mode==="fp"&&z.who&&I.act[z.who]?an(5,9.5,I.act[z.who].sp)*.5:0,m.uFade.value=Ft(z.fade,0,1),m.uWet.value=I.D.wet&&z.mode==="fp"?.55:0,m.uFp.value=z.mode==="fp"?1:0,m.uMv.value.set(...(z.mv||[0,0]).map(M=>M*.6)),ye.nodraw)return;if(We.setRenderTarget(Pr.main),We.clear(),We.render(en,se),z.mode==="fp"){We.clearDepth();let M=se.near;se.near=.01,se.updateProjectionMatrix(),We.shadowMap.autoUpdate=!1,We.render(Aa,se),We.shadowMap.autoUpdate=!0,se.near=M,se.updateProjectionMatrix()}Pr.run(We),y_(i);let v=new N(0,1,0).applyQuaternion(se.quaternion),p=I.act[z.who],g=9;if(p&&p.e)for(let M of G.ents)M.side==="D"&&M.down<=0&&!M.eng&&(g=Math.min(g,Math.hypot(M.x-p.e.x,M.y-p.e.y)));let _=G.phase==="live"||G.phase==="run"?an(6,1.5,g):0;I.str=Lt(I.str||0,_,pe(_>(I.str||0)?4:.6,t)),Oh(t,{p:e,f:n,u:v,fp:z.mode==="fp",stress:I.str,sp:p?p.sp:0,rain:!!I.D.wet,acts:Object.values(I.act)})}function g_(i,t,e){let n=Vi.sun.value,s=Vi.stand.value,r=Math.sign(n.z),a=(gn+r*s.x-e)/n.z,o=i+n.x*a,l=t+n.y*a,h=Math.abs(o-xi),c=s.y*(1-an(62,96,h)*.55)+(h<31?s.z:0);return an(-.35,.35,l-c)}function x_(i){Pe.begin();let t=0,e=se.position,n=57/se.fov,s=(_t.lvl>1?13:_t.lvl?9:6)*n,r=(_t.lvl>1?36:_t.lvl?26:18)*n,a=(l,h,c,u,f)=>{t<160&&(Yi.makeRotationY(f),Yi.scale(Wh.set(c,1,u)),Yi.setPosition(l,.014,h),I.blob.setMatrixAt(t++,Yi))},o=(l,h)=>{if(!h&&z.mode==="fp"){let d=l.b.P[$.ix.head],m=l.b.P[0],v=(d[0]+m[0])/2,p=(d[1]+m[1])/2,g=(d[2]+m[2])/2,_=l.e&&l.e.side==="O"?.5:.36;if(Math.min(Math.hypot(d[0]-e.x,d[1]-e.y,d[2]-e.z),Math.hypot(v-e.x,(p-e.y)*.6,g-e.z))<_)return}let c=l.b.P[0],u=Math.hypot(c[0]-e.x,c[1]-e.y,c[2]-e.z);if(Pe.setBones(l.row,l.b.m),Pe.put(h?-1:u<s?0:u<r?1:2,l.k,l.row),c[1]<.55)a(c[0],c[2],1.5,1.5,0);else{a(c[0],c[2],.95,.95,0);for(let d of[$.ix.footL,$.ix.footR]){let m=l.b.P[d];m[1]<.3&&a(m[0]+Math.sin(l.yaw)*.05,m[2]+Math.cos(l.yaw)*.05,.26,.42,l.yaw)}}};if(G.ents.length)for(let l of G.ents){let h=I.act[l.role];h&&h.b.m[0]!==0&&o(h,z.mode==="fp"&&l.role===z.who)}if(I.bi=((I.bi||0)+1)%3,I.bench.forEach((l,h)=>{if(h%3===I.bi||!l.b.m[0]){let c=G.carrier||G.ball||G.qb,u=c&&G.ents.length?[c.x*ue,1.2,c.y*ue]:null;l.update(i*3,{x:l.bx,z:l.bz,yaw:l.by+(u?Ft(on(l.by,Math.atan2(u[0]-l.bx,u[2]-l.bz)),-.8,.8)*.6:0),yk:2,base:"idle",idleSp:.7,head:u,noLean:1})}o(l)}),G.ents.length)for(let l of I.refs){let h=(G.los||60)*ue,c=G.phase==="run"||G.phase==="tackle"?G.carrier:G.phase==="air"?G.ball:null,u=h+l.dx,f=gn+l.dz;c&&G.phase!=="pre"&&(u=Math.max(u,c.x*ue+l.dx*.75),Math.abs(l.dz)<20&&(f=gn+l.dz+(c.y*ue-gn)*.35)),(l.rx==null||Math.hypot(u-l.rx,f-l.rz)>30||G.phase==="pre")&&(l.rx==null||G.phase==="pre")&&(l.rx=u,l.rz=f,l.reset(u,f,Math.atan2(h-u,gn-f)));let d=Math.hypot(u-l.rx,f-l.rz);l.rv=Lt(l.rv||0,Math.min(6.2,d*1.4),pe(4,i)),d>.25&&(l.rx+=(u-l.rx)/d*l.rv*i,l.rz+=(f-l.rz)/d*l.rv*i);let m=c?[c.x*ue,1.2,c.y*ue]:[h,1.1,gn];l.update(i,{x:l.rx,z:l.rz,yaw:Math.atan2(m[0]-l.rx,m[2]-l.rz),yk:5,base:Math.abs(l.dz)<10&&G.phase!=="dead"?"ready":"idle",low:Math.abs(l.dz)<10?-.08:0,head:m});let v=l.b.P[0],p=Math.hypot(v[0]-e.x,v[2]-e.z);Pe.setBones(l.row,l.b.m),Pe.put(p<s*1.4?3:4,1,l.row),a(v[0],v[2],.95,.95,0)}Pe.U.uNear.value=1,Pe.end(),I.blob.count=t,I.blob.instanceMatrix.needsUpdate=!0}function v_(i){let t=I.pt,e=t.L,n=0;for(let s=0;s<t.N;s++){let r=e[s];if(r){if(n=1,r.t+=i,r.t>1.6)e[s]=null,Yi.makeScale(0,0,0);else{if(r.p[1]>.01||r.v[1]>0){r.v[1]-=9.8*i;for(let o=0;o<3;o++)r.p[o]+=r.v[o]*i;r.p[1]<.008?(r.p[1]=.008,r.v=[0,0,0]):r.r+=i*9}Yi.makeRotationFromEuler(new Kn(r.r,r.r*1.3,r.r*.7));let a=r.s*Ft((1.6-r.t)*3,0,1);Yi.scale(Wh.set(a*1.5,a,a)),Yi.setPosition(...r.p)}t.m.setMatrixAt(s,Yi)}}n&&(t.m.instanceMatrix.needsUpdate=!0)}function __(i){let t=I.ball;if(!G.ents.length){t.visible=!1;return}t.visible=!0;let e=G.phase,n=G.qb,s=I.act.QB,r=I.act.C,a,o,l,h=26,c=!1,u=(M,y)=>{let b=Yl(M,y);a=b.p,o=b.ax,l=b.lc},f=(M,y)=>{let b=$.ix["hand"+y],S=$.ix["middle2"+y],x=M.b.W[b],w=qt(x,$["palm"+y]),C=qt(x,$["mid"+y]);a=Pt(Pt(M.b.P[b],Et(C,.085)),Et(w,.078)),o=Ut(Pt(Ge(w,C),Et(C,.25))),l=Et(w,-1)};if(e==="pre"||e==="set")a=Pt(r.b.P[$.ix.handR],[.06,0,0]),a[1]=.088,o=[1,0,0],l=[0,1,0],h=60;else if(e==="live"&&n.hasBall){let M=G.t;if(M<.3&&!(G.play.kind==="run"&&G.play.run==="sneak")){let y=M/.3,b=[Nn(G.R.C)-.15,.35,Un(G.R.C)],S=Yl(s,"gun").p;a=Gn(b,S,y),a[1]+=.12*Math.sin(y*kt);let x=I.tm*28;o=[Math.cos(x),Math.sin(x),.1],l=[0,0,1],h=200}else G.play.kind==="run"?u(s,"give"):s.act&&s.act.name==="throw"&&s.act.w>.5?f(s,"R"):u(s,"hold")}else if(e==="air"){let M=G.ball,y=M.T,b=Ft(M.t/y,0,1);if(s.act&&s.act.name==="throw"&&s.act.f<63&&!I.rel)f(s,"R"),h=80,I.relF=null;else{if(I.relB!==M){I.relB=M,I.rel=1;let L=kh(M,b);I.ro=Ct(I.bp,L),ps("gm_throw",I.bp,.9),z.who==="QB"&&Ii("gm_effort",.3)}let S=kh(M,Math.min(1,b+.02)),x=kh(M,b);I.ro=Et(I.ro,Math.exp(-7*i)),a=Pt(x,I.ro);{let L=M.rec&&I.act[M.rec.role],B=an(.34,.03,ballCT(M)-M.t);if(L&&B>0&&!L.rag){let U=[L.vx*0,0,L.vz*0];a=Gn(a,Pt(Ir(L,0,.1,.4),U),B)}}o=Ut(Ct(S,x));let w=I.tm*52,C=Ut(Ge(o,[0,1,0])),E=Ge(C,o);l=Pt(Et(C,Math.cos(w)),Et(E,Math.sin(w))),o=Ut(Pt(o,Et(l,.05))),c=!0}}else if(G.celeb&&G.carrier){let M=I.act[G.carrier.role];M.ik&&G.celeb.t>.8&&!M.rag?(f(M,"R"),a=M.local([-.36,1.98,.4]),o=[0,1,0],l=[1,0,0],h=12):u(M,"tuck"+(M.tuck||"R"))}else if(G.result&&["inc","int","fumlost"].includes(G.result.kind)&&(e==="dead"||e==="wait")){I.lv=I.lv||[(Math.random()-.5)*2+1,-1,(Math.random()-.5)*2.4],I.lv[1]-=9.8*i,a=Pt(I.bp,Et(I.lv,i)),a[1]<.09&&(a[1]=.09,I.lv[1]=Math.abs(I.lv[1])*.42+.4*Math.random()*(Math.abs(I.lv[1])>.8),I.lv[0]*=.72,I.lv[2]*=.72,I.lv[0]+=(Math.random()-.5)*.8*(Math.abs(I.lv[1])>.6));let M=I.tm*7*Math.min(1,Math.hypot(I.lv[0],I.lv[2]));o=Ut([Math.cos(M),Math.sin(M)*.6*Ft(a[1]*3,0,1),.4]),l=[0,1,0],c=!0}else if(G.carrier){let M=I.act[G.carrier.role];if(!M)return;M.tuck=M.tuck||"R";let y=Ir(M,...Ld.tuckR[0]);u(M,"tuck"+M.tuck),h=M.sp>1||M.rag?60:26}else u(s,"hold");if(e!=="air"&&(I.rel=0),(e==="live"||e==="pre"||e==="set"||e==="run")&&(I.lv=null),!a)return;let d=ln(Ct(a,I.bp));I.bp=c||d>9?a:Gn(I.bp,a,d>.6?pe(16,i):pe(h,i));let m=Ut(o),v=Ut(Re(l,m,-In(l,m))),p=Ge(m,v),g=new me().makeBasis(new N(...p),new N(...m),new N(...v)),_=new ke().setFromRotationMatrix(g);c?t.quaternion.copy(_):t.quaternion.slerp(_,pe(h,i)),t.position.set(...I.bp)}var kh=(i,t)=>{let e=Ft(t*i.T/ballCT(i),0,1),n=4*i.peak*.62*e*(1-e);return[(i.x0+(i.x1-i.x0)*t)*ue,Lt(1.95,1.46,e)+n,(i.y0+(i.y1-i.y0)*t)*ue]},Jl=[];function Ta(i,t={}){Li.set(i[0],i[1],i[2]).applyMatrix4(se.matrixWorldInverse);let e=-Li.z,n=Math.tan(se.fov*kt/360),s=n*se.aspect,r=Math.max(.12,e);return t.x=(Li.x/(r*s)*.5+.5)*I.w,t.y=(.5-Li.y/(r*n)*.5)*I.h,t.beh=e<.12,t.beh&&(t.x=Li.x>0?I.w*2:-I.w),t.d=e,t}var Ed=["#3fcf6b","#ff5b4c","#4a9dff","#ffc93f","#b685ff"];function Gh(i,t,e,n,s,r,a){i.font=`700 ${s}px ${si}`,i.textAlign="center",i.textBaseline="middle";let o=i.measureText(t).width+s*.9;e=Ft(e,o/2+4,I.w-o/2-4),a&&(i.fillStyle=a,i.beginPath(),i.roundRect(e-o/2,n-s*.66,o,s*1.32,s*.28),i.fill()),i.fillStyle=r,i.fillText(t,e,n+s*.05)}function y_(i){let t=Rd,e=I.w,n=I.h,s=Math.max(.8,Math.min(e/900,n/470));t.setTransform(I.hd,0,0,I.hd,0,0),t.clearRect(0,0,e,n),Jl.length=0;let r=G.phase;if(I.intro){let c=I.intro.t,u=an(1,1.7,c)*(1-an(6.1,6.5,c)),f=G.userHome?G.oppT:G.userT,d=G.userHome?G.userT:G.oppT;if(u>0){t.globalAlpha=u;let m=n*.74,v=54*s,p=300*s;[[f,-1],[d,1]].forEach(([g,_])=>{let M=e/2+(_<0?-p:0);t.fillStyle=g.c1,t.fillRect(M,m,p,v),t.fillStyle="rgba(0,0,0,.22)",t.fillRect(M,m+v-14*s,p,14*s),t.fillStyle="#fff",t.font=`800 ${30*s}px ${si}`,t.textBaseline="middle",t.textAlign=_<0?"right":"left",t.fillText(String(g.name).toUpperCase(),e/2+_*30*s,m+v*.42)}),t.fillStyle="#0c0f15",t.fillRect(e/2-19*s,m-5*s,38*s,v+10*s),t.fillStyle="#fff",t.textAlign="center",t.font=`700 ${19*s}px ${si}`,t.fillText("AT",e/2,m+v/2),t.globalAlpha=1}return}if(!G.ents.length||z.mode!=="fp")return;let a=G.qb,o=G.play&&G.play.kind==="pass",l={};if(o&&(r==="set"||r==="live"&&a.hasBall)){let c=[];RCV.forEach((u,f)=>{let d=G.R[u];if(!d||!d.wps||d.down>0)return;let m=I.act[u],v=m.b.P[$.ix.head];Ta([v[0],v[1]+.62,v[2]],l);let p=30*s+I.il*.8,g=e-30*s-I.ir*.8,_=l.beh||l.x<p||l.x>g,M=Ft(l.x,p,g),y=Ft(l.beh?n*.42:l.y-6*s,n*.15,n*.72),b=(r==="set"?52:42)*s;for(let x=0;x<6;x++){let w=c.find(C=>Math.abs(C[0]-M)<42*s&&Math.abs(C[1]-y)<b-1);if(!w)break;y=w[1]+b}c.push([M,y]);let S=17*s;if(Jl.push({x:M,y,r:Math.max(36,40*s),e:d}),t.globalAlpha=_?.75:.95,t.fillStyle="rgba(8,10,14,.55)",t.beginPath(),t.arc(M,y+1.5*s,S+1.5*s,0,7),t.fill(),t.fillStyle=Ed[f],t.beginPath(),t.arc(M,y,S,0,7),t.fill(),t.fillStyle="#0a0c10",t.font=`800 ${S*1.35}px ${si}`,t.textAlign="center",t.textBaseline="middle",t.fillText(String(f+1),M,y+S*.09),t.globalAlpha=1,G.chg&&G.chg.r===d){let x=Ft((performance.now()-G.chg.t0)/1e3/.12,0,1);t.lineWidth=3.5*s,t.strokeStyle="#fff",t.beginPath(),t.arc(M,y,S+5*s,-kt/2,-kt/2+x*2*kt),t.stroke()}if(_){let x=l.x>e/2?1:-1;t.fillStyle=Ed[f],t.beginPath(),t.moveTo(M+x*(S+11*s),y),t.lineTo(M+x*(S+4*s),y-5.5*s),t.lineTo(M+x*(S+4*s),y+5.5*s),t.fill()}r==="set"&&Gh(t,lastNameOf(d.p.name),M,y+S+10*s,10.5*s,"#fff","rgba(8,10,14,.5)")})}if(G.aim&&G.aimP&&a.hasBall&&(Ta([G.aimP.x*ue,.05,G.aimP.y*ue],l),!l.beh)){t.strokeStyle="rgba(255,255,255,.9)",t.lineWidth=2*s;let c=Ft(n*.9/Math.max(3,l.d),5*s,40*s);t.beginPath(),t.ellipse(l.x,l.y,c,c*.4,0,0,7),t.stroke(),Gh(t,P.shift||P.lob?"LOB":"BULLET",l.x,l.y+c*.4+12*s,11*s,"#0a0c10","rgba(255,255,255,.85)")}let h=G.meter;if(h&&G.ball&&r==="air"&&z.who!=="QB"||h&&h.lock&&h.shown>0&&G.ball){let c=Ft(G.ball.t/ballCT(G.ball),0,1),u=h.gEnd-h.gW;if(Ta(I.bp,l),!l.beh){let f=Ft(l.x,50*s,e-50*s),d=Ft(l.y,50*s,n-50*s),m=20*s,v=g=>m+(1-g)*105*s,p=c>=u;h.lock||(t.lineWidth=Math.max(2,v(u)-v(h.gEnd)),t.strokeStyle="rgba(255,255,255,.13)",t.beginPath(),t.arc(f,d,(v(u)+v(h.gEnd))/2,0,7),t.stroke(),t.lineWidth=2.6*s,t.strokeStyle=p?"#55e07f":"rgba(255,255,255,.88)",t.beginPath(),t.arc(f,d,v(c),0,7),t.stroke())}}if(r==="run"&&G.carrier){let c=G.tokD;if(c&&(c.wind>0||c.dive>0)&&!G.traffic&&c.tt&&!I.act[c.role].rag){let u=I.act[c.role],f=u.b.P[$.ix.head];if(Ta([f[0],f[1]+.42,f[2]],l),!l.beh){let d=perfWin(G.threat),m=TKT[c.tt],v={juke:c.y>G.carrier.y?"\u2190":"\u2192",spin:"\u2193",hurdle:"\u2191",stiff:c.y>G.carrier.y?"\u2192":"\u2190"}[m.m];Gh(t,(TOUCH?v+" ":"")+m.mn,Ft(l.x,50*s,e-50*s),Ft(l.y,n*.17,n*.66),(d?16:13)*s,d?"#07140b":"#fff",d?"#55e07f":"rgba(8,10,14,.62)")}}if(z.lb<.5){let u=0,f=0,d=G.carrier;for(let m of G.ents){if(m.side!=="D"||m.down>0||m.eng)continue;let v=Math.hypot(m.x-d.x,m.y-d.y),p=on(z.yaw,Math.atan2(m.y-d.y,m.x-d.x));if(Math.abs(p)<1.2)continue;let g=Ft((5.5-v)/4.3,0,1);p<0?u=Math.max(u,g):f=Math.max(f,g)}z.dl=Lt(z.dl||0,u,.15),z.dr=Lt(z.dr||0,f,.15);for(let[m,v]of[[z.dl,0],[z.dr,1]])if(m>.04){let p=e*.16,g=v?e:0,_=t.createLinearGradient(g,0,v?e-p:p,0);_.addColorStop(0,`rgba(0,0,0,${m*.62})`),_.addColorStop(1,"rgba(0,0,0,0)"),t.fillStyle=_,t.fillRect(v?e-p:0,0,p,n)}}}}function M_(i,t){let e=null,n=1e9;for(let r of Jl){let a=Math.hypot(r.x-i,r.y-t);a<r.r&&a<n&&(n=a,e=r.e)}if(e)return e;let s={};for(let r of RCV){let a=G.R[r];if(!a||!a.wps||a.down>0)continue;let o=I.act[r];if(Ta([o.x,1.1,o.z],s),s.beh)continue;let l=Math.max(26,I.h/(s.d*Math.tan(se.fov*kt/360)*2)*1.1),h=Math.hypot((s.x-i)*1.3,s.y-t);h<l&&h<n&&(n=h,e=a)}return e}function Vh(i,t){Li.set(i/I.w*2-1,1-t/I.h*2,.5).unproject(se).sub(se.position).normalize();let e=G.qb,n=maxThrow(),s=Li.y<-.004?-se.position.y/Li.y:999,r=(se.position.x+Li.x*s)/ue-e.x,a=(se.position.z+Li.z*s)/ue-e.y,o=Math.hypot(r,a)||1;return o>n&&(r=r/o*n,a=a/o*n),{x:Ft(e.x+r,e.x-6,119.5),y:Ft(e.y+a,-.3,53.6)}}function S_(i,t){if(Math.abs(t)>Math.abs(i)*1.05){tryMove(t<0?"hurdle":"spin");return}let e=i>0?1:-1,n=G.tokD||G.threat&&G.threat.d,s=G.carrier;n&&s&&Math.hypot(n.x-s.x,n.y-s.y)<3.4&&n.tt==="arm"&&Math.sign(n.y-s.y)===e?tryMove("stiff"):tryMove("juke",e)}function b_(){let i=e=>{let n=wn.getBoundingClientRect();return[e.clientX-n.left,e.clientY-n.top]};wn.style.touchAction="none",wn.addEventListener("contextmenu",e=>e.preventDefault()),wn.addEventListener("pointerdown",e=>{if(!G)return;e.preventDefault();let n=TOUCH||e.pointerType==="touch",[s,r]=i(e);if(e.pointerType==="touch"&&setTouch(!0),I.intro){I.intro.end();return}try{wn.setPointerCapture(e.pointerId)}catch{}if(G.phase==="run"){n&&(z.sw={id:e.pointerId,x:s,y:r,t:performance.now(),pf:perfWin(G.threat),rt:G.runT});return}if(G.phase==="air"){lockMeter();return}if(canAim()){let a=M_(s,r);if(a&&chgStart(a,e.pointerId)){z.chg=e.pointerId;return}if(!n){P.shift=e.shiftKey,G.aim=!0,G.aimT=0,G.aimP=Vh(s,r),z.aim=e.pointerId;return}}z.dr_||(z.dr_={id:e.pointerId,x:s,y:r,y0:z.ly,p0:z.lp,mv:0,t:performance.now()})}),wn.addEventListener("pointermove",e=>{if(!G)return;let[n,s]=i(e);if(G.aim&&z.aim===e.pointerId){if(!canAim()){G.aim=!1;return}P.shift=e.shiftKey,G.aimP=Vh(n,s);return}let r=z.sw;if(r&&r.id===e.pointerId){let o=n-r.x,l=s-r.y,h=performance.now();if(Math.hypot(o,l)>(r.done?44:24)){let c=Math.atan2(l,o);!r.done||Math.abs(on(r.an,c))>.9&&h-r.t>180?(r.an=c,r.t=h,r.x=n,r.y=s,G.phase==="run"&&(r.done||(PRESS={pf:r.pf,rt:r.rt}),r.done=1,S_(o,l),PRESS=null)):(r.x=n,r.y=s)}return}let a=z.dr_;if(a&&a.id===e.pointerId){let o=1.9*Math.tan(se.fov*kt/360)*se.aspect/I.w;a.mv=Math.max(a.mv,Math.hypot(n-a.x,s-a.y)),a.mv>8&&(z.ly=Ft(a.y0-(n-a.x)*o,-1.9,1.9),z.lp=Ft(a.p0+(s-a.y)*o*.6,-.45,.4))}});let t=e=>{if(!G)return;let n=e.type==="pointercancel";if(z.sw&&z.sw.id===e.pointerId){let r=z.sw;z.sw=null,!r.done&&!n&&performance.now()-r.t<350&&G.phase==="run"&&(PRESS={pf:r.pf,rt:r.rt},tryMove("smart"),PRESS=null);return}if(z.chg===e.pointerId){z.chg=null,G.chg&&chgRelease(n);return}if(G.aim&&z.aim===e.pointerId){if(z.aim=null,G.aim=!1,n||!canAim())return;P.shift=e.shiftKey;let r=Vh(...i(e)),a=aimRec(r);a.r&&throwBall(r.x,r.y,e.shiftKey||P.lob,a.r),P.shift=!1;return}let s=z.dr_;s&&s.id===e.pointerId&&(z.dr_=null,z.lp=0,!n&&s.mv<9&&performance.now()-s.t<450&&G.phase==="set"&&snap())};wn.addEventListener("pointerup",t),wn.addEventListener("pointercancel",t),addEventListener("keydown",e=>{(e.key==="q"||e.key==="Q")&&!e.repeat&&G&&G.phase==="run"&&(z.lbId="q"),I.intro&&[" ","Enter","Escape"].includes(e.key)&&(e.preventDefault(),e.stopPropagation(),I.intro.end())},!0),addEventListener("keyup",e=>{(e.key==="q"||e.key==="Q")&&z.lbId==="q"&&(z.lbId=null)}),addEventListener("blur",()=>{z.lbId=null})}ye.intro=function(i){if(!ye.wants()||G.skipIntro)return i();let t=!1;I.intro={t:0,end(){if(t)return;t=!0,I.intro=null,z.fade=1;let n=Hn("bug");n&&n.classList.remove("hl"),I.lined&&(G.ents=[],I.lined=!1),i()}};let e=Hn("bug");e&&e.classList.add("hl");try{let n=G.yard;G.yard=50,setupFormation(),G.yard=n,G.dcall="c3",alignShell(),I.lined=!0}catch(n){console.error(n)}};ye._={S:I,V:z,Q:_t,hits:Jl,get CAM(){return se},get RD(){return We},get PO(){return Pr},get SC(){return en},get PP(){return Pe},R:$,frame:Nd,AUDI:zh,get failed(){return Kl}};})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
