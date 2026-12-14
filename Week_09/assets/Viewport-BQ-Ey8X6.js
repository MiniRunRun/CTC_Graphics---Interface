import{Jo as e,R as t,Rr as n,Wt as r,X as i,ca as a,cr as o,dn as s,fn as c,fr as l,hs as u,mr as d,ms as f,os as p,s as m,uo as h,vo as g,vs as _,xr as v,ya as y}from"./patterns-C-0QGxXH.js";import{A as b,M as x,N as S,a as C,c as w,n as T,t as E}from"./OrbitControls-CPFn6jqc.js";import{t as D}from"./Effects-BAsqzy26.js";import{r as O}from"./index-DCJcV7EZ.js";import{I as k}from"./hydraMaterial-oJC6RjbF.js";var A={uniforms:{tDiffuse:{value:null},h:{value:1/512}},vertexShader:`
      varying vec2 vUv;

      void main() {

        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

      }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float h;

    varying vec2 vUv;

    void main() {

    	vec4 sum = vec4( 0.0 );

    	sum += texture2D( tDiffuse, vec2( vUv.x - 4.0 * h, vUv.y ) ) * 0.051;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x - 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 1.0 * h, vUv.y ) ) * 0.1531;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 2.0 * h, vUv.y ) ) * 0.12245;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 3.0 * h, vUv.y ) ) * 0.0918;
    	sum += texture2D( tDiffuse, vec2( vUv.x + 4.0 * h, vUv.y ) ) * 0.051;

    	gl_FragColor = sum;

    }
  `},j={uniforms:{tDiffuse:{value:null},v:{value:1/512}},vertexShader:`
    varying vec2 vUv;

    void main() {

      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

    }
  `,fragmentShader:`

  uniform sampler2D tDiffuse;
  uniform float v;

  varying vec2 vUv;

  void main() {

    vec4 sum = vec4( 0.0 );

    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 4.0 * v ) ) * 0.051;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y - 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y ) ) * 0.1633;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 1.0 * v ) ) * 0.1531;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 2.0 * v ) ) * 0.12245;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 3.0 * v ) ) * 0.0918;
    sum += texture2D( tDiffuse, vec2( vUv.x, vUv.y + 4.0 * v ) ) * 0.051;

    gl_FragColor = sum;

  }
  `},M=_(u()),N=M.forwardRef(({scale:e=10,frames:t=1/0,opacity:r=1,width:o=1,height:s=1,blur:c=1,near:u=0,far:f=10,resolution:p=512,smooth:m=!0,color:h=`#000000`,depthWrite:_=!1,renderOrder:v,...y},b)=>{let C=M.useRef(null),w=S(e=>e.scene),E=S(e=>e.gl),D=M.useRef(null);o*=Array.isArray(e)?e[0]:e||1,s*=Array.isArray(e)?e[1]:e||1;let[O,k,N,P,F,I,L]=M.useMemo(()=>{let e=new g(p,p),t=new g(p,p);t.texture.generateMipmaps=e.texture.generateMipmaps=!1;let r=new n(o,s).rotateX(Math.PI/2),c=new l(r),u=new d;u.depthTest=u.depthWrite=!1,u.onBeforeCompile=e=>{e.uniforms={...e.uniforms,ucolor:{value:new i(h)}},e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 ucolor;
           void main() {
          `),e.fragmentShader=e.fragmentShader.replace(`vec4( vec3( 1.0 - fragCoordZ ), opacity );`,`vec4( ucolor * fragCoordZ * 2.0, ( 1.0 - fragCoordZ ) * 1.0 );`)};let f=new a(A),m=new a(j);return m.depthTest=f.depthTest=!1,[e,r,u,c,f,m,t]},[p,o,s,e,h]),R=e=>{P.visible=!0,P.material=F,F.uniforms.tDiffuse.value=O.texture,F.uniforms.h.value=e*1/256,E.setRenderTarget(L),E.render(P,D.current),P.material=I,I.uniforms.tDiffuse.value=L.texture,I.uniforms.v.value=e*1/256,E.setRenderTarget(O),E.render(P,D.current),P.visible=!1},z=0,B,V;return x(()=>{D.current&&(t===1/0||z<t)&&(z++,B=w.background,V=w.overrideMaterial,C.current.visible=!1,w.background=null,w.overrideMaterial=N,E.setRenderTarget(O),E.render(w,D.current),R(c),m&&R(c*.4),E.setRenderTarget(null),C.current.visible=!0,w.overrideMaterial=V,w.background=B)}),M.useImperativeHandle(b,()=>C.current,[]),M.createElement(`group`,T({"rotation-x":Math.PI/2},y,{ref:C}),M.createElement(`mesh`,{renderOrder:v,geometry:k,scale:[1,-1,1],rotation:[-Math.PI/2,0,0]},M.createElement(`meshBasicMaterial`,{transparent:!0,map:O.texture,opacity:r,depthWrite:_})),M.createElement(`orthographicCamera`,{ref:D,args:[-o/2,o/2,s/2,-s/2,u,f]}))});function P(e,t){let n=Math.imul(e|0,374761393)+Math.imul(t|0,668265263);return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function F(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=P(n,r),l=P(n+1,r),u=P(n,r+1),d=P(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function I(e,t){let n=Math.hypot(e,t),r=0,i=1,a=1.3,s=0;for(let n=0;n<4;n++)r+=(F(e*a+17,t*a+5)-.5)*i,s+=i,i*=.5,a*=2.1;r/=s;let c=r*(.02+.06*o.smoothstep(n,.3,4)),l=.009*Math.exp(-((n/.07)**2))+.003*Math.exp(-((n/.16)**2));return c*o.smoothstep(n,.04,.25)+l}function L(e){let n=[0];for(let t=.004;t<e;t*=1.075)n.push(t);n.push(e);let i=[],a=[];for(let e of n)for(let t=0;t<128;t++){let n=t/128*Math.PI*2,r=Math.cos(n)*e,o=Math.sin(n)*e;if(i.push(r,I(r,o),o),a.push(r,o),e===0)break}let o=[];for(let e=0;e<128;e++)o.push(0,1+(e+1)%128,1+e);for(let e=1;e<n.length-1;e++){let t=1+(e-1)*128,n=1+e*128;for(let e=0;e<128;e++){let r=(e+1)%128;o.push(t+e,t+r,n+e,n+e,t+r,n+r)}}let s=new t;return s.setAttribute(`position`,new r(i,3)),s.setAttribute(`uv`,new r(a,2)),s.setIndex(o),s.computeVertexNormals(),s}var R=`
varying vec3 vGrW; // world position
`,z=`
vGrW = (modelMatrix * vec4(transformed, 1.0)).xyz;
`,B=`
varying vec3 vGrW;
float grH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 grH2(vec2 p) { return vec2(grH(p), grH(p + 19.19)); }
float grN(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(grH(i), grH(i + vec2(1, 0)), f.x), mix(grH(i + vec2(0, 1)), grH(i + vec2(1, 1)), f.x), f.y);
}
float grFbm(vec2 p) { return grN(p) * 0.5 + grN(p * 2.07 + 3.1) * 0.3 + grN(p * 4.3 + 7.7) * 0.2; }
// Voronoi: x = distance to the nearest cell center, y = gap to the second (≈ 0 on a crack), z = cell id.
vec3 grCells(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  float d1 = 9.0, d2 = 9.0, id = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 c = vec2(x, y);
    vec2 o = c + grH2(i + c) * 0.85 - f;
    float d = dot(o, o);
    if (d < d1) { d2 = d1; d1 = d; id = grH(i + c + 5.0); } else if (d < d2) d2 = d;
  }
  return vec3(sqrt(d1), sqrt(d2) - sqrt(d1), id);
}
uniform float uGrWhite; // white world: the soil turns white plaster, keeping its relief as soft shading
float grHeight; // soil height detail (m), set in GR_COLOR, read by GR_BUMP
float grDamp;
`,V=`
{
  vec2 p = vGrW.xz;
  float r = length(p);
  float macro = grFbm(p * 2.0);
  float moss = smoothstep(0.58, 0.72, grFbm(p * 1.3 + 11.0)) * smoothstep(0.12, 0.5, r) // not on the fresh mound
             * smoothstep(0.3, 0.6, grN(p * 35.0));  // broken into cushions
  // Damp: watered around the stem, and in hollows of the relief.
  grDamp = clamp(0.85 * (1.0 - smoothstep(0.05, 0.28, r)) + smoothstep(0.004, -0.02, vGrW.y) * 0.5 + (grN(p * 3.0) - 0.5) * 0.3, 0.0, 1.0);
  vec3 dry = vec3(0.32, 0.235, 0.155), humus = vec3(0.12, 0.085, 0.06), mossC = vec3(0.14, 0.2, 0.06);
  vec3 c = mix(humus, dry, smoothstep(0.3, 0.75, macro));
  // Crumbs: loose soil is made of small rounded aggregates (~8 mm, with finer ~3 mm ones between), each its own
  // shade, with dark gaps where they don't touch — not plates with a crack network (that reads as dried mud).
  vec3 c1 = grCells(p * 120.0);
  vec3 c2 = grCells(p * 320.0 + 4.1);
  float n1 = 1.0 - smoothstep(0.15, 0.6, fwidth(p.x * 120.0)); // fade before it flickers
  float n2 = 1.0 - smoothstep(0.15, 0.6, fwidth(p.x * 320.0));
  float k1 = (1.0 - smoothstep(0.32 + 0.25 * c1.z, 0.55 + 0.25 * c1.z, c1.x)) * n1;
  float k2 = (1.0 - smoothstep(0.3, 0.5, c2.x)) * n2;
  float gap = (1.0 - max(k1, k2 * 0.85)) * max(n1, n2 * 0.7);
  float dome = k1 * (1.0 - c1.x * c1.x);
  c *= 1.0 + (c1.z - 0.5) * 0.4 * k1 + (c2.z - 0.5) * 0.25 * k2 * (1.0 - k1); // each crumb its own shade
  c *= mix(1.0, 0.5, gap);                 // shadowed gaps between crumbs
  c *= 0.92 + 0.16 * dome;                 // rounded tops lighter
  // Grains: sand, grit, pale flecks.
  vec2 gp = p * 450.0;
  vec2 gi = floor(gp);
  float g = grH(gi), gd = length(fract(gp) - 0.5 - (grH2(gi) - 0.5) * 0.4);
  float gNear = 1.0 - smoothstep(0.2, 0.7, fwidth(gp.x));
  float grain = (1.0 - smoothstep(0.18, 0.32, gd)) * gNear;
  c = mix(c, vec3(0.55, 0.47, 0.36), grain * step(0.82, g) * 0.8);   // sand
  c = mix(c, vec3(0.05, 0.04, 0.035), grain * step(g, 0.12) * 0.7);  // grit
  c = mix(c, vec3(0.75, 0.72, 0.66), grain * step(0.985, g));        // pale fleck
  c = mix(c, mossC * (0.8 + 0.4 * grN(p * 60.0)), moss * 0.85);
  c *= 1.0 - 0.45 * grDamp;                // wet soil is darker
  c = mix(c, vec3(0.9) * mix(0.84, 1.0, clamp(dot(c, vec3(0.3, 0.59, 0.11)) * 4.5, 0.0, 1.0)), uGrWhite);
  grDamp *= 1.0 - uGrWhite;
  diffuseColor.rgb = c;
  grHeight = dome * 0.0022 + k2 * (1.0 - k1) * (1.0 - c2.x * c2.x) * 0.0009 - gap * 0.0012 + grain * 0.0005 * gNear + moss * grN(p * 90.0) * 0.002;
}
`,H=`
roughnessFactor = mix(0.97, 0.6, grDamp);
`,U=`
{
  vec3 sx = dFdx(-vViewPosition), sy = dFdy(-vViewPosition);
  vec3 r1 = cross(sy, normal), r2 = cross(normal, sx);
  float det = dot(sx, r1) * faceDirection;
  vec3 grad = sign(det) * (dFdx(grHeight) * r1 + dFdy(grHeight) * r2);
  normal = normalize(abs(det) * normal - grad);
}
`;function W(e,t=0){let n={value:t};e.userData.soilWhite=n,k(e,`soil`,e=>{e.uniforms.uGrWhite=n,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>\n${R}`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>\n${z}`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>\n${B}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${V}`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>\n${H}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${U}`)})}function G(e,t){let n=Math.imul(e|0,1597334677)+Math.imul(t|0,3812015801);return n=Math.imul(n^n>>>15,2246822519),((n^n>>>13)>>>0)/4294967295}function K(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=i*i*(3-2*i),s=a*a*(3-2*a),c=G(n,r),l=G(n+1,r),u=G(n,r+1),d=G(n+1,r+1);return c+(l-c)*o+(u-c)*s+(c-l-u+d)*o*s}function q(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}var J=5;function Y(){return{uWdAmt:{value:.3},uWdDir:{value:new h(1,0,0)},uWdTime:{value:0},uGsH:{value:1},uGsW:{value:1},uGsCurl:{value:1},uGsTip:{value:0},uGsBase:{value:new i(`#2c3f1c`)},uGsTipC:{value:new i(`#658e34`)},uGsDry:{value:.12},uGsRough:{value:.63},uGsGlow:{value:.9},uGsWhite:{value:0}}}function X(e,t=9e4){let n=[],i=[];for(let e=0;e<=J;e++){let t=e/J;if(n.push(-.5,t,0,.5,t,0),e<J){let t=e*2;i.push(t,t+1,t+3,t,t+3,t+2)}}let a=new c;a.setAttribute(`position`,new r(n,3)),a.setAttribute(`normal`,new r(Array(n.length).fill(0),3)),a.setIndex(i);let u=new Float32Array(t*3),d=new Float32Array(t*4),f=new Float32Array(t*3),p=q(7),m=0,g=0;for(;m<t&&g++<t*40;){let n=Math.sqrt(.04+p()*(e*e-.04)),r=p()*Math.PI*2,i=Math.cos(r)*n,a=Math.sin(r)*n,s=K(i*1.6+40,a*1.6+9)*.65+K(i*4.1+3,a*4.1+71)*.35,c=o.smoothstep(n,.22,.45),l=o.smoothstep(s,.38,.6)*c;if(p()>l)continue;let h=10+Math.floor(p()*22),g=.015+p()*.035,_=(.07+p()*.13)*(.75+.5*l)*(1+Math.min(n,3)*.06),v=p();for(let n=0;n<h&&m<t;n++){let t=Math.sqrt(p())*g,n=p()*Math.PI*2,r=i+Math.cos(n)*t,o=a+Math.sin(n)*t;if(Math.hypot(r,o)>e)continue;u[m*3]=r,u[m*3+1]=I(r,o)-.002,u[m*3+2]=o;let s=t/g;d[m*4]=n+(p()-.5)*1.2,d[m*4+1]=_*(1.05-.45*s)*(.7+p()*.5),d[m*4+2]=.004+p()*.004,d[m*4+3]=.3+s*.9+p()*.5,f[m*3]=p(),f[m*3+1]=Math.min(1,v+(p()-.5)*.06+(p()<.05?.4:0)),f[m*3+2]=p()*Math.PI*2,m++}}for(let e=m-1;e>0;e--){let t=Math.floor(p()*(e+1));for(let[n,r]of[[u,3],[d,4],[f,3]])for(let i=0;i<r;i++){let a=n[e*r+i];n[e*r+i]=n[t*r+i],n[t*r+i]=a}}a.setAttribute(`gBase`,new s(u,3)),a.setAttribute(`gShape`,new s(d,4)),a.setAttribute(`gLook`,new s(f,3)),a.instanceCount=m,a.boundingSphere=new y(new h,e+.5);let _=Y(),b=new v({roughness:.6,side:2});k(b,`grass-v2`,e=>{Object.assign(e.uniforms,_),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute vec3 gBase;
attribute vec4 gShape;
attribute vec3 gLook;
uniform float uWdAmt, uWdTime;
uniform vec3 uWdDir;
uniform float uGsH, uGsW, uGsCurl, uGsTip;
varying float vGT;
varying vec3 vGLook;
vec3 gP, gN;
void grassBlade() {
  float t = position.y, side = position.x;
  float h = gShape.y * uGsH;
  // Pointed: tapers to a fine point; round: stays wide and closes in a round end.
  float taper = mix(1.0 - t * t * 0.85, sqrt(max(1.0 - pow(t, 6.0), 0.0)), uGsTip);
  float w = gShape.z * uGsW * taper;
  // Wind: the plant's gust wave (anGust) plus a fast per-blade flutter; it adds to the blade's own curl in the
  // wind direction and drags the tip downwind.
  float wave = 0.5 + 0.5 * sin(uWdTime * 1.1 - dot(gBase, uWdDir) * 1.6);
  float gust = (0.3 + 0.7 * wave * wave) * uWdAmt;
  float flut = (sin(uWdTime * 5.3 + gLook.z * 7.0) + 0.5 * sin(uWdTime * 8.9 + gLook.z * 3.0)) * uWdAmt * 0.12;
  // Resting curl as a circular arc of angle A (GrassSystemThreeJS), along the blade's heading.
  float A = gShape.w * uGsCurl;
  float y, z, c, s;
  if (abs(A) > 0.001) { y = h * sin(A * t) / A; z = h * (1.0 - cos(A * t)) / A; c = cos(A * t); s = sin(A * t); }
  else { y = h * t; z = 0.0; c = 1.0; s = 0.0; }
  vec3 p = vec3(side * w, y, z);
  vec3 nrm = vec3(0.0, -s, c);
  float cy = cos(gShape.x), sy = sin(gShape.x);
  p = vec3(p.x * cy + p.z * sy, p.y, -p.x * sy + p.z * cy);
  nrm = vec3(nrm.x * cy + nrm.z * sy, nrm.y, -nrm.x * sy + nrm.z * cy);
  // Lean downwind, more at the tip; keep the length about the same by lowering the tip as it leans.
  float lean = (gust * 0.9 + flut) * t * t;
  p += uWdDir * lean * h;
  p.y -= 0.35 * lean * lean * h;
  gP = gBase + p;
  // Lean the normal up: a tuft shades as one soft mass, not as glittering strips.
  gN = normalize(mix(nrm, vec3(0.0, 1.0, 0.0), 0.3));
  vGT = t;
  vGLook = gLook;
}
`).replace(`#include <beginnormal_vertex>`,`grassBlade();
vec3 objectNormal = gN;`).replace(`#include <begin_vertex>`,`vec3 transformed = gP;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying float vGT;
varying vec3 vGLook;
uniform vec3 uGsBase, uGsTipC;
uniform float uGsDry, uGsRough, uGsGlow, uGsWhite;
float gsDry;
`).replace(`#include <color_fragment>`,`#include <color_fragment>
{
  vec3 dryC = vec3(0.42, 0.36, 0.2);
  vec3 gc = mix(uGsBase, uGsTipC, smoothstep(0.0, 0.9, vGT));
  gc *= (0.65 + 0.7 * vGLook.x) * vec3(1.0 + (vGLook.x - 0.5) * 0.5, 1.0, 1.0); // shade and hue
  gsDry = smoothstep(1.0 - uGsDry, 1.0 - uGsDry + 0.12, vGLook.y) * step(0.001, uGsDry);
  gc = mix(gc, dryC * (0.75 + 0.4 * vGLook.x), gsDry * smoothstep(0.1, 0.8, vGT + 0.3));
  // White world: plain white blades, only a soft shade between blades.
  gc = mix(gc, vec3(0.9) * (0.88 + 0.12 * vGLook.x), uGsWhite);
  gc *= mix(mix(0.35, 0.75, uGsWhite), 1.0, smoothstep(0.0, 0.45, vGT)); // dark in the heart of the tuft
  diffuseColor.rgb = gc;
}
`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = mix(uGsRough, 0.85, gsDry);`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
// Sun through the blade (it is thin): glows when the light is behind it, as seen from the camera.
#if NUM_DIR_LIGHTS > 0
{
  vec3 L = directionalLights[0].direction;
  vec3 V = normalize(-vViewPosition);
  float back = pow(clamp(dot(-V, L), 0.0, 1.0), 3.0);
  reflectedLight.indirectDiffuse += diffuseColor.rgb * directionalLights[0].color * back * uGsGlow * vGT;
}
#endif
`)});let x=new l(a,b);return x.frustumCulled=!1,x.receiveShadow=!0,x.castShadow=!1,{mesh:x,uniforms:_,setDensity(e){a.instanceCount=Math.floor(m*o.clamp(e,0,1))},dispose(){a.dispose(),b.dispose()}}}var Z=f();function Q({growing:e,height:t}){let n=S(e=>e.camera),r=S(e=>e.controls);return(0,M.useEffect)(()=>{if(r){if(e){let e=t*.5,i=Math.max(.35,t*2.1);r.target.set(0,e,0),n.position.set(i*.42,e+i*.18,i*.9)}else r.target.set(0,t*.9,0),n.position.set(.9,1.45,1.6);r.update()}},[e,t,n,r]),null}function $({radius:e,density:t,look:n,white:r}){let i=(0,M.useMemo)(()=>X(Math.min(e,4)),[e]);(0,M.useEffect)(()=>()=>i.dispose(),[i]),(0,M.useEffect)(()=>i.setDensity(t),[i,t]),(0,M.useEffect)(()=>{let e=i.uniforms;e.uGsH.value=n.height,e.uGsW.value=n.width,e.uGsCurl.value=n.curl,e.uGsTip.value=n.tip,e.uGsBase.value.set(n.base),e.uGsTipC.value.set(n.tipColor),e.uGsDry.value=r?0:n.dry,e.uGsRough.value=o.lerp(.85,.3,n.gloss),e.uGsGlow.value=n.glow*1.5*(r?.4:1),e.uGsWhite.value=+!!r},[i,n,r]);let a=m(e=>e.spec.plantAnimation);return x(e=>{let t=a.wind??p.wind,n=o.degToRad(a.windDir??p.windDir),r=i.uniforms;r.uWdAmt.value=t,r.uWdDir.value.set(Math.cos(n),0,Math.sin(n)),r.uWdTime.value=e.clock.elapsedTime*(.4+1.6*(a.windSpeed??p.windSpeed))}),(0,Z.jsx)(`primitive`,{object:i.mesh})}function ee(){let t=m(e=>e.spec.parts.stem.shape.length),n=m(e=>e.spec.scene),r=n.world===`white`,i=n.light===`cinema`,a=r?`#ffffff`:n.background,o=m(e=>e.spec.effect.mode!==`none`),s=m(e=>!o&&e.spec.scene.photo!==!1&&Object.values(e.spec.parts).every(e=>e.material.type===`natural`||e.material.type===`pearl`)),c=m(e=>e.spec.growth.on),l=m(e=>e.spec.growth.on&&e.spec.growth.underground),u=m(e=>!o&&Object.values(e.spec.parts).every(e=>e.material.type===`natural`||e.material.type===`pearl`)),d=(0,M.useMemo)(()=>L(s?14:1.5),[s]),f=(0,M.useMemo)(()=>{let e=new v({roughness:.95,transparent:l,opacity:l?.6:1,depthWrite:!0});return W(e,+!!r),e},[l]);return(0,M.useEffect)(()=>{f.userData.soilWhite.value=+!!r},[f,r]),(0,M.useEffect)(()=>()=>d.dispose(),[d]),(0,M.useEffect)(()=>()=>f.dispose(),[f]),(0,Z.jsxs)(b,{camera:{position:[.9,1.45,1.6],fov:40},shadows:`percentage`,dpr:[1,2],children:[(0,Z.jsx)(`color`,{attach:`background`,args:[a]}),(0,Z.jsx)(C,{white:r,cinema:i,dark:n.lightDark??.7,warm:n.lightWarm??.6,env:n.lightEnv??1}),(0,Z.jsx)(w,{}),n.ground&&u&&(0,Z.jsx)(`mesh`,{geometry:d,material:f,receiveShadow:!0}),n.ground&&u&&n.grassOn!==!1&&(n.grass??.6)>0&&(0,Z.jsx)($,{radius:s?4:1.45,density:n.grass??.6,look:n.grassLook??e,white:r}),n.ground&&!u&&(0,Z.jsxs)(Z.Fragment,{children:[(0,Z.jsx)(N,{position:[0,0,0],opacity:.5,scale:4,blur:2.5,far:2}),(0,Z.jsxs)(`mesh`,{rotation:[-Math.PI/2,0,0],position:[0,-.001,0],children:[(0,Z.jsx)(`circleGeometry`,{args:[1.5,64]}),l?(0,Z.jsx)(`meshStandardMaterial`,{color:r?`#f0f0f0`:`#5a4632`,transparent:!0,opacity:.35,depthWrite:!1}):(0,Z.jsx)(`meshStandardMaterial`,{color:r?`#f2f2f2`:`#2c3a2c`})]})]}),o&&(0,Z.jsx)(D,{}),s&&(0,Z.jsx)(O,{garden:!r&&n.backdrop!==`plain`,background:a,vignette:r?.2:1,cinema:i?n.lightDark??.7:0}),(0,Z.jsx)(Q,{growing:c,height:t}),(0,Z.jsx)(E,{makeDefault:!0,minDistance:c?.02:.25,maxDistance:6,enablePan:!1})]})}export{ee as default};