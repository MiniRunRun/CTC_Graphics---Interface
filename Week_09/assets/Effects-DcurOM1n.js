import{Go as e,Ha as t,Vo as n,X as r,aa as i,ca as a,eo as o,es as s,hs as c,lo as l,nn as u,s as d,uo as f,vo as p,vs as m}from"./patterns-C-0QGxXH.js";import{M as h,N as g}from"./OrbitControls-B1_UKRDQ.js";import{F as _,T as v,a as y,i as b,k as x,o as S,w as C}from"./hydraMaterial-oJC6RjbF.js";var w=m(c(),1),T={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},E=class extends S{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof a?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=o.clone(e.uniforms),this.material=new a({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new y(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},D=class extends S{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},O=class extends S{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},k=class{constructor(e,n){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),n===void 0){let t=e.getSize(new l);this._width=t.width,this._height=t.height,n=new p(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:u}),n.texture.name=`EffectComposer.rt1`}else this._width=n.width,this._height=n.height;this.renderTarget1=n,this.renderTarget2=n.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new E(T),this.copyPass.material.blending=0,this.timer=new t}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}D!==void 0&&(r instanceof D?n=!0:r instanceof O&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new l);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},A=class extends S{constructor(e,t,n=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new r}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},j=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,M=new a({uniforms:{tDiffuse:{value:null},dir:{value:new l}},vertexShader:j,fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 dir; varying vec2 vUv;
void main() {
  float w[5] = float[](0.2270, 0.1945, 0.1216, 0.0541, 0.0162);
  vec4 c = texture2D(tDiffuse, vUv) * w[0];
  for (int i = 1; i < 5; i++) {
    c += texture2D(tDiffuse, vUv + dir * float(i)) * w[i];
    c += texture2D(tDiffuse, vUv - dir * float(i)) * w[i];
  }
  gl_FragColor = c;
}`,depthTest:!1,depthWrite:!1}),N=new a({uniforms:{tSharp:{value:null},tMelt:{value:null},tGlow:{value:null},glowRamp:{value:[new f,new f,new f]},bg:{value:new f},pal:{value:Array.from({length:5},()=>new f)},strength:{value:1},levels:{value:4},cut:{value:.45},dark:{value:.3},melt:{value:.5},opacity:{value:.9},flow:{value:0},grain:{value:.25},time:{value:0}},vertexShader:j,fragmentShader:`
uniform sampler2D tSharp, tMelt, tGlow;
uniform vec3 glowRamp[3], bg, pal[5];
uniform float strength, levels, cut, dark, melt, opacity, flow, grain, time;
varying vec2 vUv;
${C}
${v}
${_(`pal`,`4.0`)}

// Perceptual brightness of a color stored with its coverage (alpha): divide the coverage back out first.
float luma(vec4 c) {
  vec3 rgb = c.rgb / max(c.a, 0.001);
  return pow(clamp(dot(rgb, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0), 1.0 / 2.2);
}

void main() {
  vec4 sharp = texture2D(tSharp, vUv);
  vec4 soft = texture2D(tMelt, vUv);
  vec4 glow = texture2D(tGlow, vUv);

  // Layer 1 — glow: mostly how much subject is nearby, a little of how bright it is (pinker where it's lit).
  float g = glow.a * mix(0.8, 1.15, luma(glow)) * strength;
  vec3 col = bg;
  col = mix(col, glowRamp[0], smoothstep(0.0, 0.3, g));
  col = mix(col, glowRamp[1], smoothstep(0.25, 0.65, g));
  col = mix(col, glowRamp[2], smoothstep(0.85, 1.35, g));

  // Layer 2 — patches: the picture (partly melted into blobs), cut into flat levels.
  vec4 src = mix(sharp, soft, melt);
  float inside = smoothstep(0.35, 0.6, src.a);
  float l = luma(src);
  // Local contrast: how much brighter than its surroundings (the glow is the surroundings' average), so patches
  // land on highlights and details, not everywhere a light material is bright.
  float h = clamp((l - luma(glow)) * 2.5 + 0.5, 0.0, 1.0);
  h += flow * (noise3(vec3(vUv * 5.0, time * 0.25)) - 0.5) * 0.35;
  float aa = fwidth(h) + 0.002;
  float bright = smoothstep(1.0 - cut - aa, 1.0 - cut + aa, h);
  float darkStroke = 1.0 - smoothstep(dark * 0.4 - aa, dark * 0.4 + aa, h);
  float q = floor(clamp(l, 0.0, 0.999) * levels) / max(levels - 1.0, 1.0); // flat step of the brightness, 0–1
  vec3 patchCol = rampColor(clamp(q, 1.0 / 3.0, 1.0)); // bright patches use palette 2–4
  col = mix(col, patchCol, bright * inside * opacity);
  col = mix(col, pal[0], darkStroke * inside * opacity * step(0.001, dark));

  vec2 v = vUv - 0.5;
  col *= 1.0 - 0.3 * smoothstep(0.25, 0.9, dot(v, v) * 2.2);
  col += (hash21(vUv * 1000.0 + time) - 0.5) * grain * 0.12;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0); // already sRGB
}`,depthTest:!1,depthWrite:!1}),P=(e,t)=>{let n=new r().setStyle(e,i).getRGB({r:0,g:0,b:0},i);t.set(n.r,n.g,n.b)},F=class extends S{quad=new y;blur=M.clone();paint=N.clone();meltA=new p(1,1,{type:u});meltB=new p(1,1,{type:u});glowA=new p(1,1,{type:u});glowB=new p(1,1,{type:u});w=1;h=1;spec=null;apply(e){this.spec=e;let t=this.paint.uniforms;e.glowRamp.forEach((e,n)=>P(e,t.glowRamp.value[n])),P(e.background,t.bg.value);for(let n=0;n<5;n++)P(e.palette[Math.min(n,e.palette.length-1)],t.pal.value[n]);t.strength.value=e.strength,t.levels.value=e.levels,t.cut.value=e.cut,t.dark.value=e.dark,t.melt.value=e.melt,t.opacity.value=e.opacity,t.flow.value=e.flow,t.grain.value=e.grain}tick(e){this.paint.uniforms.time.value=e%100}setSize(e,t){this.w=e,this.h=t,this.meltA.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.meltB.setSize(Math.max(1,e>>1),Math.max(1,t>>1)),this.glowA.setSize(Math.max(1,e>>2),Math.max(1,t>>2)),this.glowB.setSize(Math.max(1,e>>2),Math.max(1,t>>2))}pass(e,t,n,r,i){this.blur.uniforms.tDiffuse.value=t,this.blur.uniforms.dir.value.set(r,i),this.quad.material=this.blur,e.setRenderTarget(n),this.quad.render(e)}render(e,t,n){let r=this.spec;if(!r)return;let i=.5+r.melt*this.h*.004;this.pass(e,n.texture,this.meltA,i/this.w,0),this.pass(e,this.meltA.texture,this.meltB,0,i/this.h);let a=1+r.glow*this.h*.012,o=this.meltB.texture;for(let t=0;t<3;t++){let n=a*(1+t*.8);this.pass(e,o,this.glowA,n/this.w,0),this.pass(e,this.glowA.texture,this.glowB,0,n/this.h),o=this.glowB.texture}let s=this.paint.uniforms;s.tSharp.value=n.texture,s.tMelt.value=this.meltB.texture,s.tGlow.value=this.glowB.texture,this.quad.material=this.paint,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.blur.dispose(),this.paint.dispose(),this.quad.dispose(),[this.meltA,this.meltB,this.glowA,this.glowB].forEach(e=>e.dispose())}},I=`
varying vec2 vUv;
void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,L={uniforms:{tDiffuse:{value:null},dir:{value:new l}},vertexShader:I,fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 dir; varying vec2 vUv;
void main() {
  float w[5] = float[](0.2270, 0.1945, 0.1216, 0.0541, 0.0162);
  vec4 c = texture2D(tDiffuse, vUv) * w[0];
  for (int i = 1; i < 5; i++) {
    c += texture2D(tDiffuse, vUv + dir * float(i)) * w[i];
    c += texture2D(tDiffuse, vUv - dir * float(i)) * w[i];
  }
  gl_FragColor = c;
}`},R={uniforms:{tDiffuse:{value:null},ramp:{value:Array.from({length:5},()=>new f)},contrast:{value:1},offset:{value:0},repeat:{value:1},aberration:{value:0},grain:{value:0},time:{value:0}},vertexShader:I,fragmentShader:`
uniform sampler2D tDiffuse; uniform vec3 ramp[5];
uniform float contrast, offset, repeat, aberration, grain, time;
varying vec2 vUv;
${C}
${x}
${_(`ramp`,`5.0`)}

// Brightness (perceptual, 0–1) → position on the ramp.
float level(vec2 uv) {
  vec3 c = texture2D(tDiffuse, uv).rgb;
  float l = pow(clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0), 1.0 / 2.2);
  l = clamp((l - 0.5) * contrast + 0.5 + offset, 0.0, 1.0);
  return pingpong(l, repeat); // repeat as 0→1→0… so neighbouring rings blend instead of jumping
}

void main() {
  // Colour fringes: red and blue read the image slightly shifted away from the centre.
  vec2 d = (vUv - 0.5) * aberration * 0.025;
  vec3 col = vec3(rampColor(level(vUv + d)).r, rampColor(level(vUv)).g, rampColor(level(vUv - d)).b);
  col += (hash21(vUv * 1000.0 + time) - 0.5) * grain * 0.15;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0); // already sRGB: the ramp colours are given in sRGB
}`},z={uniforms:{tDiffuse:{value:null},px:{value:new l},contrast:{value:1.5},brightness:{value:0},halation:{value:.6},soft:{value:.3},grain:{value:.35},time:{value:0}},vertexShader:I,fragmentShader:`
uniform sampler2D tDiffuse; uniform vec2 px;
uniform float contrast, brightness, halation, soft, grain, time;
varying vec2 vUv;
${C}
float lum(vec2 uv) {
  vec3 c = texture2D(tDiffuse, uv).rgb;
  float l = pow(clamp(dot(c, vec3(0.2126, 0.7152, 0.0722)), 0.0, 1.0), 1.0 / 2.2);
  return clamp((l - 0.5) * contrast + 0.5 + brightness, 0.0, 1.0);
}
void main() {
  float l = lum(vUv);
  // Lens softness: a small 4-tap blur mixed in.
  float r = 1.5 * soft;
  float b = (lum(vUv + px * vec2(r, r)) + lum(vUv + px * vec2(-r, r)) + lum(vUv + px * vec2(r, -r)) + lum(vUv + px * vec2(-r, -r))) * 0.25;
  l = mix(l, b, soft * 0.8);
  // Halation: light from bright parts nearby (two rings, 12 taps each, rotated per pixel to hide the pattern).
  float h = 0.0;
  float a0 = hash21(vUv * 731.0) * 6.2831853;
  for (int i = 0; i < 12; i++) {
    float a = a0 + float(i) * 0.5235988;
    vec2 d = vec2(cos(a), sin(a));
    h += smoothstep(0.55, 1.0, lum(vUv + d * px * 6.0)) * 0.6;
    h += smoothstep(0.55, 1.0, lum(vUv + d * px * 16.0)) * 0.4;
  }
  l += h / 12.0 * halation * 0.55 * (1.0 - l * 0.5);
  vec2 v = vUv - 0.5;
  l *= 1.0 - 0.35 * smoothstep(0.3, 0.9, dot(v, v) * 2.4);
  l += (hash21(vUv * 1000.0 + time) - 0.5) * grain * 0.16;
  gl_FragColor = vec4(vec3(clamp(l, 0.0, 1.0)), 1.0); // sRGB grey
}`},B=class extends A{cutout=!1;constructor(e,t){super(e,t,void 0,new r(0,0,0),0)}render(...e){let t=this.scene.background;this.cutout&&(this.scene.background=null),this.clearAlpha=+!this.cutout,super.render(...e),this.scene.background=t}};function V({settings:t}={}){let{gl:a,scene:o,camera:c,size:l}=g(),u=d(e=>e.spec.effect),f=t??u,p=(0,w.useMemo)(()=>{let e=new k(a),t=new B(o,c);e.addPass(t);let n=[];for(let t=0;t<6;t++){let t=new E(L);n.push(t),e.addPass(t)}let r=new E(R);e.addPass(r);let i=new E(z);e.addPass(i);let s=new b;e.addPass(s);let l=new F;return e.addPass(l),{composer:e,render:t,blurs:n,ramp:r,mono:i,glitch:s,aura:l}},[a,o,c]);return(0,w.useEffect)(()=>()=>{p.glitch.dispose(),p.aura.dispose(),p.composer.dispose()},[p]),(0,w.useEffect)(()=>{p.composer.setPixelRatio(a.getPixelRatio()),p.composer.setSize(l.width,l.height)},[p,a,l]),(0,w.useEffect)(()=>{let t=f.mode===`mono`,o=f.mode===`glitch`,c=f.mode===`aura`;if(p.ramp.enabled=!t&&!o&&!c,p.mono.enabled=t,p.glitch.enabled=o,p.aura.enabled=c,p.render.cutout=c,c){p.blurs.forEach(e=>e.enabled=!1),p.aura.apply(f.aura??n);return}if(o){p.blurs.forEach(e=>e.enabled=!1),p.glitch.apply(f.glitch??e,a.getPixelRatio());return}if(t){p.blurs.forEach(e=>e.enabled=!1);let e=f.mono??s,t=p.mono.uniforms;t.px.value.set(1/l.width,1/l.height),t.contrast.value=e.contrast,t.brightness.value=e.brightness,t.halation.value=e.halation,t.soft.value=e.soft,t.grain.value=e.grain;return}let u=f.blur*l.height*.012;p.blurs.forEach((e,t)=>{let n=u*(1+Math.floor(t/2)*.5);e.uniforms.dir.value.set(t%2==0?n/l.width:0,t%2==0?0:n/l.height),e.enabled=f.blur>0});let d=p.ramp.uniforms,m=new r;f.ramp.forEach((e,t)=>{m.setStyle(e,i);let n=m.getRGB({r:0,g:0,b:0},i);d.ramp.value[t].set(n.r,n.g,n.b)}),d.contrast.value=f.contrast,d.offset.value=f.offset,d.repeat.value=f.repeat,d.aberration.value=f.aberration,d.grain.value=f.grain},[p,f,l,a]),h(e=>{p.ramp.uniforms.time.value=e.clock.elapsedTime%100,p.mono.uniforms.time.value=e.clock.elapsedTime%100,p.glitch.tick(e.clock.elapsedTime),p.aura.tick(e.clock.elapsedTime),p.composer.render()},1),null}export{V as t};