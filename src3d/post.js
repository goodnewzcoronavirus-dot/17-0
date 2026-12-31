import * as T from 'three';
const VS='varying vec2 vUv; void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{
  constructor(){this.sc=new T.Scene();this.cam=new T.OrthographicCamera(-1,1,1,-1,0,1);this.q=new T.Mesh(new T.PlaneGeometry(2,2));this.q.frustumCulled=false;this.sc.add(this.q);const m=(fs,u)=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false});
    this.bright=m('varying vec2 vUv;uniform sampler2D t;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int i=0;i<4;i++){vec2 o=vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)*px;vec3 c=min(texture2D(t,vUv+o).rgb,vec3(24.));float l=max(c.r,max(c.g,c.b));s+=c*smoothstep(1.3,3.2,l);}gl_FragColor=vec4(s*.25,1.);}',{t:{value:null},px:{value:new T.Vector2()}});
    this.blur=m('varying vec2 vUv;uniform sampler2D t;uniform vec2 d;void main(){vec3 c=texture2D(t,vUv).rgb*.227;c+=(texture2D(t,vUv+d*1.385).rgb+texture2D(t,vUv-d*1.385).rgb)*.316;c+=(texture2D(t,vUv+d*3.231).rgb+texture2D(t,vUv-d*3.231).rgb)*.0703;gl_FragColor=vec4(c,1.);}',{t:{value:null},d:{value:new T.Vector2()}});
    this.comp=m(`varying vec2 vUv;uniform sampler2D t,b1,b2;uniform vec2 uR,uMv;uniform vec3 uFoc;uniform float uT,uExp,uHit,uSp,uFade,uWet,uFp,uDead,uSat;
      float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      // ACES style filmic curve (Stephen Hill fit)
      vec3 film(vec3 c){c=mat3(.59719,.07600,.02840,.35458,.90834,.13383,.04823,.01566,.83777)*c;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*c,0.,1.);}
      vec2 drop(vec2 uv,float s,float t){vec2 g=uv*vec2(s*uR.x/uR.y,s),i=floor(g),f=fract(g)-.5;float n=h(i),k=fract(t*.12*(.6+n)+n*7.);vec2 c=(vec2(h(i+3.),h(i+9.))-.5)*.6;c.y-=k*.25*step(.7,n);float r=length((f-c)*vec2(1.,.85));float a=smoothstep(.13*(.5+n),.0,r)*step(.62,n)*smoothstep(0.,.05,k)*smoothstep(1.,.7,k);return (f-c)*a;}
      void main(){vec2 uv=vUv,c=uv-.5; if(uWet>.01){uv-=(drop(uv,7.,uT)+drop(uv+.37,13.,uT))*.42*uWet;}
        float r2=dot(c,c); vec3 col; float sb=uSp*.020+uHit*.055; vec2 mv=uMv*.5; 
        if(sb+length(mv)>.0015){col=vec3(0.);float j=h(gl_FragCoord.xy+uT);for(int i=0;i<7;i++){float k=(float(i)+j)/7.-.5;vec2 u=uv+c*k*sb*smoothstep(.02,.32,r2)*2.+mv*k*smoothstep(.0,.5,.35+r2);col+=texture2D(t,u).rgb;}col/=7.;}
        else col=texture2D(t,uv).rgb;
        // eyes on one man: the edges of what you see go a touch soft
        if(uFoc.z>.02){float dd=length((uv-uFoc.xy)*vec2(uR.x/uR.y,1.15)),k=smoothstep(.20,.80,dd)*uFoc.z;float li=1.+uFoc.z*(.75*exp(-dd*dd*34.)-.30*smoothstep(.15,.9,dd));col*=li;if(k>.03){vec3 s=vec3(0.);float a0=h(gl_FragCoord.xy)*6.283;for(int i=0;i<7;i++){float a=a0+float(i)*2.399,q=sqrt((float(i)+.5)/7.)*k*.0052;s+=min(texture2D(t,uv+vec2(cos(a)*uR.y/uR.x,sin(a))*q).rgb,vec3(3.));}col=mix(col,s/7.*li,min(1.,k*2.));}}
        float ca=.0007+uHit*.0025; col.r=mix(col.r,texture2D(t,uv+c*ca*2.).r,.7);col.b=mix(col.b,texture2D(t,uv-c*ca*2.).b,.7);
        col+=texture2D(b1,uv).rgb*.16+texture2D(b2,uv).rgb*.13;
        col*=uExp; col=film(col*1.02); float l=dot(col,vec3(.2126,.7152,.0722)); col=mix(vec3(l),col,uSat*(1.-uDead*.55)); col=mix(col,col*col*(3.-2.*col),.10);
        col*=vec3(1.012,1.,.985); col*=1.-r2*(.34+.25*uFp+uHit*.8); col*=1.-uFade; col=pow(max(col,0.),vec3(1./2.2)); col+=(h(gl_FragCoord.xy*.7+fract(uT)*91.)-.5)*.020; gl_FragColor=vec4(col,1.);}`,
      {t:{value:null},b1:{value:null},b2:{value:null},uR:{value:new T.Vector2()},uMv:{value:new T.Vector2()},uFoc:{value:new T.Vector3(.5,.5,0)},uT:{value:0},uExp:{value:1},uHit:{value:0},uSp:{value:0},uFade:{value:0},uWet:{value:0},uFp:{value:1},uDead:{value:0},uSat:{value:.84}})}
  size(w,h,ms){const o={type:T.HalfFloatType,format:T.RGBAFormat,depthBuffer:false};for(const k of['main','a','b','c','d'])if(this[k])this[k].dispose();this.main=new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,samples:ms,depthBuffer:true,resolveDepthBuffer:false});const W=w>>2,H=h>>2;this.a=new T.WebGLRenderTarget(W,H,o);this.b=new T.WebGLRenderTarget(W,H,o);this.c=new T.WebGLRenderTarget(W>>2,H>>2,o);this.d=new T.WebGLRenderTarget(W>>2,H>>2,o);this.W=w;this.H=h}
  pass(r,m,t){this.q.material=m;r.setRenderTarget(t);r.render(this.sc,this.cam)}
  run(r){const B=this.blur.uniforms,C=this.comp.uniforms;this.bright.uniforms.t.value=this.main.texture;this.bright.uniforms.px.value.set(1/this.W,1/this.H);this.pass(r,this.bright,this.a);const bl=(s,t)=>{B.t.value=s.texture;B.d.value.set(1/s.width,0);this.pass(r,this.blur,t);B.t.value=t.texture;B.d.value.set(0,1/s.height);this.pass(r,this.blur,s)};bl(this.a,this.b);B.t.value=this.a.texture;B.d.value.set(1/this.a.width,0);this.pass(r,this.blur,this.c);bl(this.c,this.d);C.t.value=this.main.texture;C.b1.value=this.a.texture;C.b2.value=this.c.texture;C.uR.value.set(this.W,this.H);this.pass(r,this.comp,null)}
}
