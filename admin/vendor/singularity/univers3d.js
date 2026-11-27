import*as t from"three";import{creerMondes as oa}from"./mondes3d.js";const fe=document,R=window,Ge=fe.body,se=fe.documentElement,O=matchMedia("(max-width: 760px), (pointer: coarse)").matches,le=matchMedia("(prefers-reduced-motion: reduce)").matches;(function(){if(!matchMedia("(hover: hover) and (pointer: fine)").matches)return;const a=fe.createElement("div"),n=fe.createElement("div");a.className="u3c-pt",n.className="u3c-an",a.setAttribute("aria-hidden","true"),n.setAttribute("aria-hidden","true"),Ge.append(n,a),se.classList.add("u3c");let o=innerWidth/2,r=innerHeight/2,s=o,d=r,p=!1,m=!1,w=!1,i=0,f=0;const T="a,button,[data-go],[data-cine],.pl,summary,label,input,[role=button]";addEventListener("pointermove",D=>{o=D.clientX,r=D.clientY,p||(p=!0,s=o,d=r,se.classList.add("u3c-on")),m=!!(D.target.closest&&D.target.closest(T))},{passive:!0}),addEventListener("pointerdown",()=>{w=!0}),addEventListener("pointerup",()=>{w=!1}),fe.addEventListener("pointerleave",()=>{p=!1,se.classList.remove("u3c-on")}),addEventListener("blur",()=>{p=!1,se.classList.remove("u3c-on")}),(function D(){const x=s+(o-s)*.16,V=d+(r-d)*.16;i=x-s,f=V-d,s=x,d=V;const F=Math.min(1,Math.hypot(i,f)/40),oe=Math.atan2(f,i)*180/Math.PI,_=(m?1.9:1)*(w?.78:1);a.style.transform=`translate3d(${o}px,${r}px,0) scale(${m?.5:1})`,n.style.transform=`translate3d(${s}px,${d}px,0) rotate(${oe}deg) scale(${(_*(1+F*.35)).toFixed(3)},${(_*(1-F*.2)).toFixed(3)})`,n.classList.toggle("sur",m),requestAnimationFrame(D)})()})(),(function(){if(!fe.querySelector(".intro")||le)return;const n=fe.createElement("canvas");n.id="filantes",n.setAttribute("aria-hidden","true"),Ge.append(n);const o=n.getContext("2d"),r=Math.min(2,R.devicePixelRatio||1);let s=0,d=0;function p(){s=n.width=Math.round(innerWidth*r),d=n.height=Math.round(innerHeight*r)}p(),addEventListener("resize",p);const m=[[255,248,236],[255,226,186],[200,220,255],[255,205,150]],w=O?260:520,i=[],f=_=>({x:Math.random()*2-1,y:Math.random()*2-1,z:_||Math.random()*.95+.05,c:m[Math.floor(Math.random()*4)],px:null,py:null});for(let _=0;_<w;_++)i.push(f());const T=[],D=performance.now();let x=D+200,V=D,F=0;function oe(_){const $=.82*s,W=.08*d,H=Math.atan2(d*.9,-s*.7)+(Math.random()-.5)*.9,k=(900+Math.random()*1300)*r*(_?1.15:1),B=(.04+Math.random()*.45)*s;T.push({x:$+Math.cos(H)*B,y:W+Math.sin(H)*B,vx:Math.cos(H)*k,vy:Math.sin(H)*k,L:(120+Math.random()*300)*r*(_?1.2:1),vie:.55+Math.random()*.8,age:0,e:(_?1:.8)*(.55+Math.random()*.45),ep:(1.1+Math.random()*1.6)*r,c:m[Math.floor(Math.random()*4)],eclat:Math.random()<.3})}(function _($){const W=Math.min(.05,($-V)/1e3);V=$;const H=se.classList.contains("ready");H&&!F&&(F=$);const k=!H,B=H&&$-F<1300,G=scrollY<innerHeight*.8&&!fe.hidden;if($>x&&(k||B||G)&&(oe(k),k&&Math.random()<.35?oe(!0):!k&&Math.random()<.25&&oe(!1),x=$+(k?90+Math.random()*150:1300+Math.random()*2600)),!k&&!B&&!T.length){_.vide||(o.clearRect(0,0,s,d),_.vide=!0),requestAnimationFrame(_);return}if(_.vide=!1,o.clearRect(0,0,s,d),o.globalCompositeOperation="lighter",o.lineCap="round",k||B){const N=B?($-F)/1300:0,M=k?.05:.05+Math.pow(N,1.6)*3.2,ee=B?Math.max(0,1-Math.pow(N,2.2)):Math.min(1,($-D)/600),l=s/2,b=d/2,y=Math.max(s,d)*.5;for(let g=0;g<w;g++){const v=i[g];if(v.z-=M*W,v.z<=.02){i[g]=f(1);continue}const S=l+v.x/v.z*y,E=b+v.y/v.z*y;if(S<-50||S>s+50||E<-50||E>d+50){i[g]=f(1);continue}const Z=Math.min(1,(1-v.z)*1.4)*ee,[te,ie,ve]=v.c;if(B&&v.px!==null)o.strokeStyle=`rgba(${te},${ie},${ve},${(Z*.9).toFixed(3)})`,o.lineWidth=Math.max(.7,(1-v.z)*2.4)*r,o.beginPath(),o.moveTo(v.px,v.py),o.lineTo(S,E),o.stroke();else{const h=.75+.25*Math.sin($*.004+g);o.fillStyle=`rgba(${te},${ie},${ve},${(Z*h).toFixed(3)})`;const q=Math.max(.5,(1-v.z)*1.8)*r;o.fillRect(S-q/2,E-q/2,q,q)}v.px=S,v.py=E}}for(let N=T.length-1;N>=0;N--){const M=T[N];if(M.age+=W,M.age>M.vie){T.splice(N,1);continue}M.x+=M.vx*W,M.y+=M.vy*W;const ee=Math.sin(Math.PI*M.age/M.vie)*M.e,l=Math.hypot(M.vx,M.vy),b=M.L*Math.min(1,M.age/.16),y=M.x-M.vx/l*b,g=M.y-M.vy/l*b,[v,S,E]=M.c,Z=o.createLinearGradient(y,g,M.x,M.y);Z.addColorStop(0,`rgba(${v},${S},${E},0)`),Z.addColorStop(.65,`rgba(${v},${S},${E},${(.3*ee).toFixed(3)})`),Z.addColorStop(1,`rgba(255,252,246,${(.95*ee).toFixed(3)})`),o.strokeStyle=Z,o.lineWidth=M.ep,o.beginPath(),o.moveTo(y,g),o.lineTo(M.x,M.y),o.stroke();const te=(M.eclat?11:6)*r*(M.eclat?1+.6*Math.sin(M.age*30):1),ie=o.createRadialGradient(M.x,M.y,0,M.x,M.y,te);ie.addColorStop(0,`rgba(255,250,240,${(.95*ee).toFixed(3)})`),ie.addColorStop(1,`rgba(${v},${S},${E},0)`),o.fillStyle=ie,o.beginPath(),o.arc(M.x,M.y,te,0,6.2832),o.fill()}o.globalCompositeOperation="source-over",requestAnimationFrame(_)})(D)})();const qe=fe.createElement("canvas");qe.id="u3d",qe.setAttribute("aria-hidden","true"),Ge.prepend(qe);let I;const na=(()=>{try{const e=fe.createElement("canvas").getContext("webgl2");if(e){const a=e.getExtension("WEBGL_lose_context");a&&a.loseContext()}return!!e}catch{return!1}})();try{if(!na)throw new Error("webgl2");I=new t.WebGLRenderer({canvas:qe,antialias:!1,alpha:!1,powerPreference:"high-performance"})}catch{se.classList.add("no-gl"),await new Promise(()=>{})}se.classList.add("gl"),I.debug.checkShaderErrors=/[?&]shaders\b/.test(location.search),I.compileAsync&&(I.compileAsync=function(e,a,n=null){const o=this.compile(e,a,n),r=this.properties;return new Promise(s=>{(function d(){o.forEach(p=>{const m=r.get(p).currentProgram;(!m||!m.program||m.isReady())&&o.delete(p)}),o.size?setTimeout(d,10):s(e)})()})});const ra=O?150:240;let ue=Math.min(R.devicePixelRatio||1,O?1.2:1.5);I.setPixelRatio(ue);const Oe={etoile:new t.Vector3(.18,.14,1).normalize(),nebuleuse:new t.Vector3(1,.22,.35).normalize(),galaxie:new t.Vector3(-1,.3,.45).normalize(),collision:new t.Vector3(-.55,-.28,.8).normalize(),protoetoile:new t.Vector3(.35,.55,-.75).normalize()},Ne=e=>`vec3(${e.x.toFixed(5)},${e.y.toFixed(5)},${e.z.toFixed(5)})`,P={uRes:{value:new t.Vector2(1,1)},uTemps:{value:0},uCiel:{value:.2},uFoc:{value:1.55},uPos:{value:new t.Vector3},uR:{value:new t.Vector3},uH:{value:new t.Vector3},uF:{value:new t.Vector3},uAs:{value:new t.Vector4(0,1,99,0)}},ia=`
precision highp float;
uniform vec2 uRes; uniform float uTemps, uCiel, uFoc;
uniform vec3 uPos, uR, uH, uF; uniform vec4 uAs;
#define PI 3.14159265
#define PAS ${ra}
const vec3 D_ETOILE = ${Ne(Oe.etoile)}, D_NEB = ${Ne(Oe.nebuleuse)}, D_GAL = ${Ne(Oe.galaxie)}, D_COL = ${Ne(Oe.collision)}, D_PROTO = ${Ne(Oe.protoetoile)};
float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float bruit(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++){ s += a * bruit(p); p = p * 2.03 + 7.1; a *= .5; } return s; }
float fbmL(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 3; i++){ s += a * bruit(p); p = p * 2.03 + 7.1; a *= .5; } return s * 1.14; }
float h31(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float bruit3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }
float fbm3(vec3 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++){ s += a * bruit3(p); p = p * 2.07 + 3.3; a *= .5; } return s; }

vec3 etoiles(vec2 uv, float dens){
  vec2 g = uv * dens, id = floor(g), f = fract(g) - .5;
  float h = h21(id); if (h < .978) return vec3(0.);
  vec2 o = (vec2(h21(id + 3.1), h21(id + 7.7)) - .5) * .4;
  vec2 q = f - o; float d = length(q);
  float b = smoothstep(.14, 0., d) * (h - .978) * 60.;
  if (h > .9955){ float a = atan(q.y, q.x), sp = 0.;
    for (int k = 0; k < 3; k++){ float an = float(k) * PI / 3. + PI / 2.; sp += exp(-abs(sin(a - an)) * d * 140.); }
    sp += exp(-abs(q.y) * 220.) * .35;
    b += sp * exp(-d * 13.) * (h - .9955) * 300.; }
  return b * mix(vec3(.7, .82, 1.), vec3(1., .8, .55), h21(id + 1.3));
}

vec3 lointaines(vec2 uv){
  vec2 g = uv * vec2(70., 35.), id = floor(g), f = fract(g) - .5;
  float h = h21(id + 11.); if (h < .9) return vec3(0.);
  vec2 o = (vec2(h21(id + 2.), h21(id + 5.)) - .5) * .5;
  float an = h21(id + 9.) * 6.283; vec2 q = f - o; q = mat2(cos(an), -sin(an), sin(an), cos(an)) * q;
  q.y *= 1.4 + h21(id + 4.) * 1.6;
  float r = length(q) * (16. + h21(id + 6.) * 12.);
  vec3 c = mix(vec3(1., .78, .45), vec3(1., .55, .4), h21(id + 8.));
  return c * (exp(-r * r * 2.) * 1.6 + exp(-r * 1.4) * .25) * (h - .9) * 7.;
}

vec2 plan(vec3 dir, vec3 D){ vec3 r = normalize(cross(D, vec3(0., 1., 0.))), u = cross(r, D); float c = max(dot(dir, D), .05); return vec2(dot(dir, r), dot(dir, u)) / c; }

vec3 spirale(vec2 q, float taille, float incl, float rot, float graine){
  q = mat2(cos(rot), -sin(rot), sin(rot), cos(rot)) * q; q.y /= incl; q /= taille;
  float wr = uTemps * .07 + graine; q = mat2(cos(wr), -sin(wr), sin(wr), cos(wr)) * q;
  float r = length(q); if (r > 1.6) return vec3(0.);
  float th = atan(q.y, q.x);
  float bras = pow(.5 + .5 * cos(2. * th - log(r + .02) * 4.2 - uTemps * .02), 2.);
  float nu = fbmL(q * 7. + graine), nu2 = fbmL(q * 20. + graine * 2.);
  float disque = exp(-r * 2.6);
  vec3 c = vec3(.75, .95, 1.) * exp(-r * r * 70.) * 3. + vec3(1., .85, .6) * exp(-r * 10.) * .7;
  float toile = smoothstep(.42, .8, nu);
  c += vec3(1., .36, .1) * (pow(bras, 1.6) * (.6 + nu) * 2.4 + toile * bras * 1.2) * disque * 1.6;
  c += vec3(1., .5, .72) * bras * disque * smoothstep(.68, .86, nu2) * 2.6;
  c *= 1. - smoothstep(.55, .75, fbmL(q * 12. + graine + 4.)) * .5 * (1. - bras);
  return c * smoothstep(1.6, .9, r);
}

vec3 falaises(vec2 q){
  q *= 1.5;

  vec2 dr = vec2(uTemps * .035, uTemps * .012);
  vec2 w = vec2(fbmL(q * 3. + 1.7 + dr), fbmL(q * 3. + 6.3 - dr)) - .5;
  vec2 g = q + w * .32 + (vec2(fbmL(q * 11. + 3. + dr * 2.), fbmL(q * 11. + 9. - dr * 2.)) - .5) * .06;
  float crete = -.28 + (fbmL(vec2(g.x * 1.6, 1.7)) - .5) * .45;
  crete += exp(-pow((g.x - .22 + g.y * .12) * 9., 2.)) * .36 + exp(-pow((g.x + .32 - g.y * .1) * 12., 2.)) * .22;
  vec3 p = vec3(g * 2.2 + vec2(uTemps * .02, 0.), uTemps * .03);
  float t1 = fbm3(p * 1.3 + 2.), t2 = fbm3(p * 4.5 + 7.), t3 = fbmL(g * 34.);
  float y = g.y - crete;
  vec3 ciel = mix(vec3(.02, .07, .22), vec3(.07, .28, .52), smoothstep(.3, .75, t1));
  ciel += vec3(.45, .68, .82) * smoothstep(.55, .85, t1 * t2 * 1.8) * .4;
  float pou = smoothstep(.02, -.03, y);
  vec3 roche = mix(vec3(.22, .07, .02), vec3(.95, .52, .22), smoothstep(.3, .82, t2)) * (.65 + t3 * .7);
  roche *= .4 + 1.15 * exp(min(y, 0.) * 6.);
  vec3 c = mix(ciel, roche, pou);
  c += vec3(1., .78, .52) * exp(-pow(y * 24., 2.)) * (.45 + t2 * 1.1) * .95;
  c += vec3(1., .55, .25) * exp(-max(y, 0.) * 9.) * .13 * (1. - pou);
  return c * smoothstep(1.3, .45, length(q * vec2(.6, 1.)));
}

vec3 protoetoile(vec2 q){
  q *= 1.7; float ax = abs(q.x), ay = abs(q.y), r = length(q);
  float lobe = exp(-pow(ax / (.04 + ay * .85), 2.)) * smoothstep(.8, .04, ay);
  float fl = sign(q.y) * (ay - uTemps * .07);
  float t = fbm3(vec3(q.x * 6., fl * 6., uTemps * .04)), t2 = fbmL(vec2(q.x * 18., fl * 18.));
  vec3 c = (q.y > 0. ? mix(vec3(1., .42, .1), vec3(1., .78, .45), t) : mix(vec3(.25, .4, .95), vec3(.95, .6, .45), t));
  c *= lobe * (.3 + t * 1.2 + smoothstep(.4, .8, t2) * .9) * 1.4;
  c *= 1. - exp(-pow(q.y * 26., 2.)) * smoothstep(.12, 0., ax) * .97;
  c += vec3(1., .85, .7) * exp(-r * r * 5000.) * 3. * (1. + .3 * sin(uTemps * 2.2));
  return c;
}
vec3 objets(vec3 dir){
  vec3 c = vec3(0.);
  float ce = dot(dir, D_ETOILE);
  if (ce > .9){ vec2 q = plan(dir, D_ETOILE); float r = length(q);
    float a = atan(q.y, q.x), sp = 0.;
    for (int k = 0; k < 3; k++){ float an = float(k) * PI / 3. + PI / 2.; sp += exp(-abs(sin(a - an)) * r * 900.) * exp(-r * 9.); }
    sp += exp(-abs(q.y) * 1400.) * exp(-abs(q.x) * 22.) * .5;
    c += vec3(1., .93, .82) * (exp(-r * r * 9000.) * 6. + exp(-r * 40.) * .5 + sp * 1.4) * (.92 + .08 * sin(uTemps * 1.7)); }
  float cn = dot(dir, D_NEB);
  if (cn > .5){ vec2 q = plan(dir, D_NEB); float m = smoothstep(1.3, .45, length(q * vec2(.7, 1.)));
    c += (falaises(q) + (etoiles(q * 2., 34.) * 1.6 + etoiles(q * 2. + 5., 80.)) * m) * smoothstep(.5, .6, cn); }
  float cp = dot(dir, D_PROTO);
  if (cp > .75){ vec2 q = plan(dir, D_PROTO); c += (protoetoile(q) + etoiles(q * 2. + 9., 50.) * smoothstep(.9, .3, length(q)) * 1.4) * smoothstep(.75, .85, cp); }
  float cg = dot(dir, D_GAL);
  if (cg > .75) c += spirale(plan(dir, D_GAL), .42, .78, .5, 3.) * smoothstep(.75, .85, cg);
  float cc = dot(dir, D_COL);
  if (cc > .8){ vec2 q = plan(dir, D_COL); vec3 k = vec3(0.); float o = uTemps * .035; q = mat2(cos(o), sin(o), -sin(o), cos(o)) * q;
    k += spirale(q - vec2(-.15, .045), .2, .65, 1.1, 5.) * .9 + spirale(q - vec2(.18, -.06), .16, .5, -.7, 9.);
    float queue = exp(-pow((q.y + .02 - .25 * q.x * q.x) * 18., 2.)) * smoothstep(.65, .15, abs(q.x));
    k += vec3(1., .55, .6) * queue * (.25 + fbmL(q * 30.) * .6) * .7;
    c += k * smoothstep(.8, .88, cc); }
  return c;
}
vec3 fond(vec3 dir, vec3 dirE){
  float u = (atan(dir.z, dir.x) + PI) / (2. * PI), v = asin(clamp(dir.y, -1., 1.)) / PI + .5;
  vec3 axe = normalize(vec3(.35, 1., .25));
  float bande = exp(-pow(dot(dir, axe) * 3.2, 2.));
  vec3 dv = vec3(uTemps * .006, 0., uTemps * .004);
  float n = fbm3(dir * 3.2 + dv), m = fbm3(dir * 7. + 9. - dv);
  float nuage = smoothstep(.3, .8, n) * (.45 + bande * 1.3);
  vec3 neb = mix(vec3(.10, .12, .32), vec3(.55, .22, .45), smoothstep(.4, .8, m));
  neb = mix(neb, vec3(.9, .45, .18), smoothstep(.62, .9, n * m * 1.6) * bande);
  float poussiere = smoothstep(.45, .7, fbm3(dir * 11. + 4.)) * bande;
  vec3 c = (neb * nuage * 1.25 * (1. - poussiere * .75) + vec3(.8, .72, .62) * bande * smoothstep(.3, .9, m) * .22) * uCiel;
  float sc = .85 + .15 * sin(uTemps * 2. + n * 40.);
  vec2 ue = vec2((atan(dirE.z, dirE.x) + PI) / (2. * PI), asin(clamp(dirE.y, -1., 1.)) / PI + .5);
  float ve = .1 + uCiel * .9;
  c += etoiles(ue * vec2(2., 1.), 420.) * sc * 1.5 * ve;
  c += etoiles(ue * vec2(2., 1.) + 3.7, 900.) * (.7 + bande * 1.4 * uCiel) * ve;
  c += etoiles(ue * vec2(2., 1.) + 8.1, 1800.) * (.35 + bande * 2. * uCiel) * ve;
  c += lointaines(vec2(u, v) * vec2(2., 1.)) * (.25 + uCiel) * ve;
  c += objets(dir) * smoothstep(0., .04, uCiel);
  return c;
}

vec4 disque(vec3 q, float r, vec3 dir){
  float a = atan(q.z, q.x);
  float aa = a + uTemps * 1.6 / pow(r, 1.5);
  vec2 cs = vec2(cos(aa), sin(aa));
  float sp = aa + log(r) * 1.7; vec2 cs2 = vec2(cos(sp), sin(sp));
  float stries = fbmL(vec2(r * 4.6, 0.) + cs * .9) * .55 + fbmL(vec2(r * 9.5, 5.) + cs * 1.4) * .28
               + fbmL(cs2 * 2.4 + vec2(r * 1.6, r * .9)) * .45;
  float bord = smoothstep(2.7, 3.15, r) * (1. - smoothstep(8., 15.5, r));
  float dens = (.3 + .7 * smoothstep(.35, 1.05, stries)) * bord;
  float t = clamp(pow(3.2 / r, 1.25), 0., 1.);
  vec3 coul = mix(vec3(.55, .05, .01), vec3(1., .33, .05), t);
  coul = mix(coul, vec3(1., .56, .2), smoothstep(.82, 1., t) * .5);
  vec3 vit = normalize(vec3(-q.z, 0., q.x));
  float dop = 1. + dot(vit, -normalize(dir)) * .32 * sqrt(3. / r);
  float lum = pow(max(dop, .1), 2.4) * (.5 + t * 1.5);
  return vec4(coul * dens * lum * 1.15, clamp(dens * 2.5, 0., 1.));
}
void main(){
  vec2 p = (gl_FragCoord.xy - .5 * uRes) / min(uRes.y, uRes.x * 1.25);

  float r0 = length(p);
  if (r0 > uAs.z){ gl_FragColor = vec4(0., 0., 0., 1.); return; }
  if (uAs.x != 0. || uAs.y != 1.){ float an = uAs.x / (1. + r0 * r0 * 9.); p = mat2(cos(an), -sin(an), sin(an), cos(an)) * p * uAs.y; }
  vec3 dir = normalize(uR * p.x + uH * p.y + uF * uFoc), dir0 = dir;
  vec3 pos = uPos;
  float h2 = dot(cross(pos, dir), cross(pos, dir));
  vec3 col = vec3(0.); float al = 0., rmin = 99.; bool trou = false;
  for (int i = 0; i < PAS; i++){
    float r = length(pos); rmin = min(rmin, r);
    float dt = clamp(.07 * r, .012, 2.2);
    vec3 avant = pos;
    dir += -1.5 * h2 * pos / pow(r, 5.) * dt;
    pos += dir * dt;
    if (avant.y * pos.y < 0.){
      float k = avant.y / (avant.y - pos.y); vec3 q = mix(avant, pos, k); float rq = length(q.xz);
      if (rq > 2.6 && rq < 16.){ vec4 c = disque(q, rq, dir); col += c.rgb * (1. - al); al += c.a * (1. - al); }
    }
    if (r < 1.){ trou = true; break; }
    if ((r > 70. && dot(pos, dir) > 0.) || al > .985) break;
  }
  if (!trou){ vec3 df = normalize(dir); col += fond(df, normalize(mix(df, dir0, .7))) * (1. - al); }
  if (!trou) col += vec3(1., .36, .08) * exp(-max(rmin - 1.6, 0.) * 2.4) * .05 * (1. - al);
  if (uAs.z < 5.){ float e = .025 + .09 * uAs.z; col *= smoothstep(uAs.z, uAs.z - e * 1.6, r0) * (1. + 2.2 * exp(-pow((uAs.z - e * .9 - r0) / e, 2.))); }
  col *= 1. - uAs.w;
  col = 1. - exp(-col * 1.15);
  col = pow(col, vec3(.95));
  col *= mix(.6, 1., smoothstep(1.3, .4, length(p)));
  gl_FragColor = vec4(col, 1.);
}`,sa=new t.ShaderMaterial({uniforms:P,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:ia,depthTest:!1,depthWrite:!1}),pt=new t.Scene,xe=new t.OrthographicCamera(-1,1,1,-1,0,1);pt.add(new t.Mesh(new t.PlaneGeometry(2,2),sa));const u={yaw:0,pitch:0,zoom:1,vy:0,vp:0,zc:1,actif:!1,dernier:-1e9,glisse:!1};R.__INT=u;const ge=oa(t,I,O,u),be=ge.M,_e=ge.FAB;qe.addEventListener("webglcontextrestored",()=>{for(const e in be)delete be[e]}),(function(){if(!O||le)return;let a=null,n=null;function o(){addEventListener("deviceorientation",r=>{if(r.gamma==null)return;a===null&&(a=r.gamma,n=r.beta);const s=u.actif?1:0;u.gyroY=(u.gyroY||0)+(-(r.gamma-a)*Math.PI/180*.9*s-(u.gyroY||0))*.15,u.gyroP=(u.gyroP||0)+((r.beta-n)*Math.PI/180*.6*s-(u.gyroP||0))*.15})}addEventListener("o-depart",()=>{const r=R.DeviceOrientationEvent;r&&typeof r.requestPermission=="function"?r.requestPermission().then(s=>{s==="granted"&&o()}).catch(()=>{}):r&&o()})})(),(function(){const a=new Map;let n=0,o=1;const r="a,button,input,summary,label,[data-go],.pl,.orbit,.o-rail,.o-top,.top,.m-menu",s=fe.createElement("div");s.className="u3d-aide",s.setAttribute("aria-hidden","true");const d=(se.getAttribute("lang")||"fr").slice(0,2),p=matchMedia("(hover: hover) and (pointer: fine)").matches;s.textContent=p?{nl:"Sleep om te draaien · knijp of Ctrl + scroll om te zoomen",en:"Drag to rotate · pinch or Ctrl + scroll to zoom"}[d]||"Glissez pour faire tourner · pincez ou Ctrl + molette pour zoomer":{nl:"Sleep om te draaien · knijp om te zoomen",en:"Drag to rotate · pinch to zoom"}[d]||"Glissez pour faire tourner · pincez pour zoomer",Ge.append(s);let m=!1;u.montrerAide=()=>{m||(m=!0,s.classList.add("on"),setTimeout(()=>s.classList.remove("on"),4200))},addEventListener("pointerdown",i=>{if(!(!u.actif||i.target.closest&&i.target.closest(r))&&(a.set(i.pointerId,{x:i.clientX,y:i.clientY,sx:i.clientX,sy:i.clientY}),u.glisse=!0,u.dernier=performance.now(),se.classList.add("u3d-tourne"),s.classList.remove("on"),a.size===2)){const[f,T]=[...a.values()];n=Math.hypot(f.x-T.x,f.y-T.y),o=u.zc}},{passive:!0}),addEventListener("pointermove",i=>{const f=a.get(i.pointerId);if(!f)return;const T=i.clientX-f.x,D=i.clientY-f.y;if(f.x=i.clientX,f.y=i.clientY,u.dernier=performance.now(),a.size===2){const[x,V]=[...a.values()],F=Math.hypot(x.x-V.x,x.y-V.y);n>0&&(u.zc=Math.max(u.zmin||.45,Math.min(u.zmax||1.8,o*n/F)));return}if(!f.go){if(Math.hypot(i.clientX-f.sx,i.clientY-f.sy)<6)return;f.go=!0}if(i.pointerType!=="mouse"&&Math.abs(i.clientY-f.sy)>Math.abs(i.clientX-f.sx)){u.vy=0;return}u.vy=-T*(i.pointerType==="mouse"?.006:.0035),u.yaw+=u.vy,i.pointerType==="mouse"&&(u.vp=D*.004,u.pitch+=u.vp)},{passive:!0});const w=i=>{i.pointerType!=="mouse"&&(u.vy=Math.max(-.025,Math.min(.025,u.vy))),a.delete(i.pointerId),a.size||(u.glisse=!1,se.classList.remove("u3d-tourne"))};addEventListener("pointerup",w),addEventListener("pointercancel",w),addEventListener("wheel",i=>{!u.actif||!i.ctrlKey||(i.preventDefault(),u.zc=Math.max(u.zmin||.45,Math.min(u.zmax||1.8,u.zc*(1+i.deltaY*.01))),u.dernier=performance.now())},{passive:!1});{let i=0;addEventListener("gesturestart",f=>{!u.actif||a.size||(f.preventDefault(),i=u.zc)},{passive:!1}),addEventListener("gesturechange",f=>{!u.actif||a.size||!i||!(f.scale>0)||(f.preventDefault(),u.zc=Math.max(u.zmin||.45,Math.min(u.zmax||1.8,i/f.scale)),u.dernier=performance.now())},{passive:!1}),addEventListener("gestureend",()=>{i=0})}addEventListener("dblclick",i=>{!u.actif||i.target.closest&&i.target.closest(r)||(u.yaw=u.pitch=0,u.zc=1)})})(),I.autoClear=!1,I.setClearColor(0,1);const Ct=new t.MeshBasicMaterial({color:0,transparent:!0,opacity:0,depthTest:!1,depthWrite:!1}),dt=new t.Scene;dt.add(new t.Mesh(new t.PlaneGeometry(2,2),Ct));const pe=e=>!!_e[e.cible],mt={nebuleuse:[1,.62,.32],falaises:[1,.6,.3],montagne:[1,.66,.4],tetecheval:[1,.5,.45],tetard:[1,.6,.35],protoetoile:[1,.7,.45],bouillon:[1,.85,.65],flamme:[1,.5,.4],bulle:[1,.55,.8],wr124:[1,.5,.8],tarentule:[1,.82,.6],supernova:[.6,1,.75],crabe:[1,.7,.45],soleil:[1,.62,.25],jets:[.6,.75,1],galaxie:[.8,.85,1],collision:[1,.7,.85],m82:[1,.55,.4],champ:[1,.7,.35],horizon:[1,.95,.85],amas:[1,.9,.7],etoile:[.9,.8,1]},ht=(()=>{const e=O?360:900,a=new t.BufferGeometry,n=new Float32Array(e*3),o=new Float32Array(e),r=new Float32Array(e);for(let i=0;i<e;i++)n[i*3]=(Math.random()-.5)*64,n[i*3+1]=(Math.random()-.5)*40,n[i*3+2]=-Math.random()*60,o[i]=.5+Math.random()*Math.random()*2.4,r[i]=Math.random();a.setAttribute("position",new t.BufferAttribute(n,3)),a.setAttribute("aSize",new t.BufferAttribute(o,1)),a.setAttribute("aSeed",new t.BufferAttribute(r,1));const s={uT:{value:0},uOp:{value:0},uEch:{value:1},uDecal:{value:0},uTeinte:{value:new t.Color(1,.85,.7)}},d=new t.ShaderMaterial({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:`attribute float aSize; attribute float aSeed; uniform float uT, uOp, uEch, uDecal; varying float vA;
      void main(){ vec3 p = position; p.z = mod(p.z + uDecal + aSeed * 7., 60.) - 60.; p.x += sin(uT * .3 + aSeed * 40.) * .6; p.y += cos(uT * .25 + aSeed * 30.) * .4;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z;
        gl_PointSize = clamp(aSize * uEch / max(d, .5), 1., 34.); vA = uOp * smoothstep(60., 38., d) * smoothstep(.8, 5., d) * (.55 + .45 * sin(uT * 1.4 + aSeed * 31.)); }`,fragmentShader:"uniform vec3 uTeinte; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float d = length(c) * 2.; float v = exp(-d * d * 4.) * (1. - d); if (v * vA < .004) discard; gl_FragColor = vec4(uTeinte * v * vA * .55, 1.); }"}),p=new t.Points(a,d);p.frustumCulled=!1;const m=new t.Scene;m.add(p);const w=new t.PerspectiveCamera(55,1,.1,200);return{u:s,sc:m,ca:w,pts:p}})(),J=(()=>{const e=O?650:1500,a=new Float32Array(e*6),n=new Float32Array(e*2),o=new Float32Array(e*2);for(let c=0;c<e;c++){const A=Math.random()*Math.PI*2,C=1.3+Math.pow(Math.random(),.55)*15,ae=-Math.random()*140,U=Math.random();for(let Y=0;Y<2;Y++){const we=(c*2+Y)*3;a[we]=Math.cos(A)*C,a[we+1]=Math.sin(A)*C,a[we+2]=ae,n[c*2+Y]=Y,o[c*2+Y]=U}}const r=new t.BufferGeometry;r.setAttribute("position",new t.BufferAttribute(a,3)),r.setAttribute("aQueue",new t.BufferAttribute(n,1)),r.setAttribute("aSeed",new t.BufferAttribute(o,1));const s={uDecal:{value:0},uLong:{value:1},uOp:{value:0},uTors:{value:0},uTeinte:{value:new t.Color(.75,.85,1)}},d=new t.ShaderMaterial({uniforms:s,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:`attribute float aQueue; attribute float aSeed; uniform float uDecal, uLong, uOp, uTors; varying float vA; varying float vS;
      void main(){ vec3 p = position; p.z = mod(p.z + uDecal * (.7 + aSeed * .6), 140.) - 140.; p.z -= aQueue * uLong * (.5 + aSeed); float tw = uTors * (-p.z) / 45.; p.xy = mat2(cos(tw), -sin(tw), sin(tw), cos(tw)) * p.xy;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z;
        vA = uOp * smoothstep(140., 70., d) * smoothstep(1., 9., d) * (1. - aQueue) * (.35 + .65 * aSeed); vS = aSeed; }`,fragmentShader:"uniform vec3 uTeinte; varying float vA; varying float vS; void main(){ vec3 c = mix(uTeinte, vec3(1.), .25 + .5 * vS); gl_FragColor = vec4(c * vA, 1.); }"}),p=new t.LineSegments(r,d);p.frustumCulled=!1;const m=new t.Scene;m.add(p);const w=O?160:320,i=new t.BufferGeometry,f=new Float32Array(w*3),T=new Float32Array(w);for(let c=0;c<w;c++){const A=Math.random()*Math.PI*2,C=c%2?14+Math.random()*44:1.5+Math.random()*16;f[c*3]=Math.cos(A)*C,f[c*3+1]=Math.sin(A)*C,f[c*3+2]=-Math.random()*140,T[c]=(.6+Math.random()*1.6)*(c%2?2.4:1)}i.setAttribute("position",new t.BufferAttribute(f,3)),i.setAttribute("aSize",new t.BufferAttribute(T,1));const D={uDecal:s.uDecal,uOp:{value:0},uEch:{value:1},uTeinte:s.uTeinte},x=new t.Points(i,new t.ShaderMaterial({uniforms:D,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:`attribute float aSize; uniform float uDecal, uOp, uEch; varying float vA; void main(){ vec3 p = position; p.z = mod(p.z + uDecal * .55, 140.) - 140.;
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z; gl_PointSize = clamp(aSize * uEch / max(d, .6), 2., 420.);
      vA = uOp * smoothstep(140., 60., d) * smoothstep(1.5, 10., d); }`,fragmentShader:"uniform vec3 uTeinte; varying float vA; void main(){ vec2 c = gl_PointCoord - .5; float r = length(c) * 2.; float v = exp(-r * r * 3.) * (1. - r); if (v * vA < .003) discard; gl_FragColor = vec4(uTeinte * v * vA * .34, 1.); }"}));x.frustumCulled=!1,m.add(x);const V=44,F=56,oe=new Float32Array(V*F*6),_=new Float32Array(V*F*2);for(let c=0;c<V;c++)for(let A=0;A<F;A++)for(let C=0;C<2;C++){const ae=(A+C)/F*Math.PI*2,U=((c*F+A)*2+C)*3;oe[U]=Math.cos(ae)*9.5,oe[U+1]=Math.sin(ae)*9.5,oe[U+2]=-c*(140/V)}const $=new t.BufferGeometry;$.setAttribute("position",new t.BufferAttribute(oe,3));const W={uDecal:s.uDecal,uOp:{value:0},uT:{value:0},uTeinte:s.uTeinte},H=new t.LineSegments($,new t.ShaderMaterial({uniforms:W,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:`uniform float uDecal, uOp, uT; varying float vA; void main(){ vec3 p = position; p.z = mod(p.z + uDecal * .7, 140.) - 140.;
      float k = -p.z; p.xy *= 1. + .25 * sin(k * .09 + uT * 1.3); p.x += sin(k * .045 + uT * .8) * 4.; p.y += cos(k * .038 + uT * .6) * 3.;
      vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z; vA = uOp * smoothstep(140., 50., d) * smoothstep(1., 12., d); }`,fragmentShader:"uniform vec3 uTeinte; varying float vA; void main(){ gl_FragColor = vec4(mix(uTeinte, vec3(1.), .3) * vA * .8, 1.); }"}));H.frustumCulled=!1,m.add(H);const k=O?26:44,B=new t.InstancedBufferGeometry,G=new t.PlaneGeometry(1,1);B.setIndex(G.index),B.setAttribute("position",G.attributes.position);const N=new Float32Array(k*3),M=new Float32Array(k),ee=new Float32Array(k),l=new Float32Array(k);for(let c=0;c<k;c++){const A=Math.random()*Math.PI*2,C=10+Math.random()*24,ae=c%5;N[c*3]=Math.cos(A)*C,N[c*3+1]=Math.sin(A)*C*.8,N[c*3+2]=-(c/k)*260-Math.random()*6,M[c]=[9+Math.random()*12,4+Math.random()*6,14+Math.random()*16,3+Math.random()*3,6+Math.random()*8][ae],ee[c]=ae,l[c]=Math.random()}B.setAttribute("iPos",new t.InstancedBufferAttribute(N,3)),B.setAttribute("iSize",new t.InstancedBufferAttribute(M,1)),B.setAttribute("iType",new t.InstancedBufferAttribute(ee,1)),B.setAttribute("iSeed",new t.InstancedBufferAttribute(l,1)),B.instanceCount=k;const b={uDecal:s.uDecal,uOp:{value:0},uT:{value:0}},y=new t.Mesh(B,new t.ShaderMaterial({uniforms:b,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,vertexShader:`attribute vec3 iPos; attribute float iSize, iType, iSeed; uniform float uDecal, uOp; varying vec2 vU; varying float vT, vG, vA;
      void main(){ vec3 p = iPos; p.z = mod(p.z + uDecal * .42, 260.) - 260.; float d = -p.z;
        vA = uOp * smoothstep(250., 170., d) * smoothstep(3., 16., d);
        vec4 mv = modelViewMatrix * vec4(p, 1.); mv.xy += position.xy * iSize; gl_Position = projectionMatrix * mv;
        vU = position.xy; vT = iType; vG = iSeed; }`,fragmentShader:`uniform float uT; varying vec2 vU; varying float vT, vG, vA;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      float fb(vec2 p){ return n2(p) * .5 + n2(p * 2.1 + 3.) * .3 + n2(p * 4.3 + 7.) * .2; }
      void main(){ vec2 q = vU * 2.; float r = length(q), g = vG; vec3 c = vec3(0.); float al = 0.;
        if (vT < .5){
          float a0 = g * 6.28; q = mat2(cos(a0), -sin(a0), sin(a0), cos(a0)) * q; q.y /= .35 + g * .55; float rr = length(q), th = atan(q.y, q.x) + uT * .15;
          float bras = pow(.5 + .5 * cos(2. * th - log(rr + .03) * 4.5), 3.) * exp(-rr * 2.6);
          c = vec3(1., .86, .62) * exp(-rr * rr * 60.) * 1.6 + mix(vec3(.45, .62, 1.), vec3(1., .5, .65), g) * bras * 1.3 + vec3(.8, .75, .9) * exp(-rr * 3.5) * .25;
          c *= smoothstep(1., .7, rr); }
        else if (vT < 1.5){
          float R = .62; vec3 pal = g < .25 ? vec3(.85, .45, .25) : g < .5 ? vec3(.35, .55, .95) : g < .75 ? vec3(.75, .85, .8) : vec3(.95, .8, .55);
          vec2 qr = vec2(q.x, q.y * 3.4); float ro = length(qr), anneau = smoothstep(.8, .84, ro) * smoothstep(1.12, 1.06, ro) * step(.45, g) * (q.y > 0. || r > R ? 1. : 0.);
          if (r < R){ float z = sqrt(1. - r * r / (R * R)); vec3 nn = vec3(q / R, z), L = normalize(vec3(cos(g * 9.), .45, .65));
            float lam = max(dot(nn, L), 0.), bandes = .75 + .25 * sin(q.y / R * 14. + fb(q * 6. + g * 9.) * 3.);
            c = pal * bandes * (.08 + lam * 1.05) + vec3(.6, .8, 1.) * pow(1. - z, 3.) * .35 * lam; al = 1.; }
          else c = vec3(.45, .65, 1.) * exp(-(r - R) * 18.) * .35;
          c += pal * anneau * .55 * (.6 + .4 * fb(vec2(ro * 30., 0.))); al = max(al, anneau * .8); }
        else if (vT < 2.5){
          float m = fb(q * 2.2 + g * 13.), m2 = fb(q * 4.5 - g * 7.);
          vec3 col = g < .33 ? vec3(1., .35, .55) : g < .66 ? vec3(.3, .75, .9) : vec3(1., .55, .25);
          c = mix(col, vec3(.95, .9, 1.), m2 * .35) * smoothstep(.35, .85, m) * exp(-r * r * 2.2) * .5; }
        else if (vT < 3.5){
          float an = atan(q.y, q.x), sp = 0.;
          for (int k = 0; k < 3; k++){ float a0 = float(k) * 1.0472 + 1.5708; sp += exp(-abs(sin(an - a0)) * r * 60.) * (1. - r); }
          c = mix(vec3(.7, .82, 1.), vec3(1., .85, .6), g) * (exp(-r * r * 90.) * 2.5 + exp(-r * 8.) * .35 + sp * .8); }
        else {
          vec2 cel = floor(q * 9.), f = fract(q * 9.) - .5; float hh = h(cel + g * 17.);
          c = vec3(1., .92, .8) * step(.72, hh) * exp(-dot(f, f) * 60.) * exp(-r * r * 2.5) * 1.6 + vec3(.9, .8, 1.) * exp(-r * r * 6.) * .18; }
        c *= vA; al *= vA; if (dot(c, vec3(1.)) < .003 && al < .003) discard;
        gl_FragColor = vec4(c, al); }`}));y.frustumCulled=!1,m.add(y);const g=O?44:110,v=new t.IcosahedronGeometry(1,O?5:12),S=new t.InstancedBufferGeometry;S.setAttribute("position",v.attributes.position);const E=new Float32Array(g*3),Z=new Float32Array(g*3),te=new Float32Array(g*4),ie=new Float32Array(g);for(let c=0;c<g;c++){const A=Math.random(),C=Math.random()*Math.PI*2,ae=c%2===1,U=(A<.5?.14+Math.random()*.45:A<.88?.6+Math.random()*1.7:A<.97?2.6+Math.random()*3.6:7+Math.random()*7)*(ae?2.2:1),Y=ae?30+Math.random()*85:Math.max(3.2+Math.pow(Math.random(),.8)*28,U*1.7+3.2);E[c*3]=Math.cos(C)*Y,E[c*3+1]=Math.sin(C)*Y,E[c*3+2]=-(c/g)*220-Math.random()*4,Z[c*3]=U*(.85+Math.random()*.6),Z[c*3+1]=U*(.55+Math.random()*.45),Z[c*3+2]=U*(.7+Math.random()*.45),te[c*4]=Math.random()-.5,te[c*4+1]=Math.random()-.5,te[c*4+2]=Math.random()-.5,te[c*4+3]=(.12+Math.random()*1.1)/(1+U*.35),ie[c]=Math.random()}S.setAttribute("iPos",new t.InstancedBufferAttribute(E,3)),S.setAttribute("iEch",new t.InstancedBufferAttribute(Z,3)),S.setAttribute("iRot",new t.InstancedBufferAttribute(te,4)),S.setAttribute("iSeed",new t.InstancedBufferAttribute(ie,1)),S.instanceCount=g;const ve={uDecal:s.uDecal,uOp:{value:0},uT:{value:0},uTeinte:s.uTeinte},h=`
      float h3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
        return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
                   mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      vec3 hv(vec3 p){ return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453); }
      float crat(vec3 p){ vec3 i = floor(p), f = fract(p); float d = 9., rr = .4;
        for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++){ vec3 g = vec3(float(x), float(y), float(z)), o = hv(i + g); float dd = length(g + o - f); if (dd < d){ d = dd; rr = .26 + .3 * o.x; } }
        float t = d / rr; return (smoothstep(0., 1., t) - 1.) * .6 * step(t, 1.3) + .2 * exp(-(t - 1.) * (t - 1.) * 25.); }`,q=new t.Mesh(S,new t.ShaderMaterial({uniforms:ve,transparent:!0,depthWrite:!0,depthTest:!0,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,vertexShader:"attribute vec3 iPos, iEch; attribute vec4 iRot; attribute float iSeed; uniform float uDecal, uOp, uT; varying vec3 vN, vO, vX, vY, vZ; varying float vA, vS;"+h+`
      float relief(vec3 p, float s){ float g = n3(p * 1.15 + s * 31.) * .55 + n3(p * 2.3 + s * 17.) * .28 + n3(p * 4.7 + s * 3.) * .17, r = 1. - abs(n3(p * 2.6 + s * 11.) * 2. - 1.);
        float f = abs(n3(p * 1.9 + s * 23.) - .5) * 2.;
        return (g - .5) * .7 + r * r * .15 - smoothstep(.0, .5, f) * .07 + crat(p * 1.7 + s * 5.) * .11 + crat(p * 3.9 + s * 9.) * .045; }
      vec3 tourne(vec3 v, vec3 k, float a){ return v * cos(a) + cross(k, v) * sin(a) + k * dot(k, v) * (1. - cos(a)); }
      void main(){ vec3 d = normalize(position), t1 = normalize(cross(d, abs(d.y) < .9 ? vec3(0., 1., 0.) : vec3(1., 0., 0.))), t2 = cross(d, t1);
        vec3 d1 = normalize(d + t1 * .03), d2 = normalize(d + t2 * .03);
        vec3 p0 = d * (1. + relief(d, iSeed)), p1 = d1 * (1. + relief(d1, iSeed)), p2 = d2 * (1. + relief(d2, iSeed));
        vec3 n = normalize(cross(p1 - p0, p2 - p0)); if (dot(n, d) < 0.) n = -n;
        vec3 k = normalize(iRot.xyz + vec3(.001)); float a = uT * iRot.w + iSeed * 6.283;
        vec3 lp = tourne(p0 * iEch, k, a), nn = tourne(normalize(n / iEch), k, a);
        vec3 c = iPos; c.z = mod(c.z + uDecal * .45, 220.) - 220.; float dist = -c.z;
        vA = uOp * smoothstep(215., 140., dist) * smoothstep(1.5, 9., dist);
        vec4 mv = modelViewMatrix * vec4(c + lp, 1.); gl_Position = projectionMatrix * mv;
        vN = normalize(normalMatrix * nn); vO = p0; vS = iSeed;
        vX = normalMatrix * tourne(vec3(1., 0., 0.), k, a); vY = normalMatrix * tourne(vec3(0., 1., 0.), k, a); vZ = normalMatrix * tourne(vec3(0., 0., 1.), k, a); }`,fragmentShader:(O?`#define MOB
`:"")+"uniform vec3 uTeinte; varying vec3 vN, vO, vX, vY, vZ; varying float vA, vS;"+h+`

      float haut(vec3 o, float s){ vec3 q = o * 11. + s * 13.; float h = n3(q) * .5 + n3(q * 2.3 + 4.) * .28 + n3(q * 5.1 + 9.) * .16;
        h += smoothstep(.62, .8, n3(o * 26. + s * 3.)) * .5;
        #ifndef MOB
        h += crat(o * 4.3 + s * 9.) * .9;
        #endif
        return h; }
      void main(){ if (vA < .003) discard; vec3 N = normalize(vN);
        float e = .012, h0 = haut(vO, vS);
        vec3 g = vec3(haut(vO + vec3(e, 0., 0.), vS) - h0, haut(vO + vec3(0., e, 0.), vS) - h0, haut(vO + vec3(0., 0., e), vS) - h0) / e;
        float lg = length(g); g = normalize(vX * g.x + vY * g.y + vZ * g.z + vec3(1e-5)) * min(lg * .05, 1.4); N = normalize(N - (g - dot(g, N) * N));
        vec3 L = normalize(vec3(-.62, .5, .6)); float lam = max(dot(N, L), 0.), lam0 = max(dot(normalize(vN), L), 0.);
        vec3 alb = vS < .55 ? vec3(.095, .088, .082) : vS < .85 ? vec3(.21, .18, .15) : vec3(.27, .2, .15);
        alb *= .6 + .8 * (n3(vO * 4. + vS * 7.) * .6 + n3(vO * 19.) * .4);
        alb *= .72 + .5 * smoothstep(.2, .9, h0);
        alb = mix(alb, alb * vec3(1.5, 1.42, 1.3), smoothstep(.7, .9, n3(vO * 2.2 + vS * 40.)) * .6);
        #ifndef MOB
        alb *= 1. + .5 * crat(vO * 1.7 + vS * 5.);
        #endif

        vec3 c = alb * lam * 3.3 * smoothstep(0., .08, lam) * smoothstep(-.02, .12, lam0) + alb * .022 + uTeinte * alb * (.3 * pow(1. - max(N.z, 0.), 3.) + .05 * max(dot(N, vec3(.5, -.6, .4)), 0.));
        gl_FragColor = vec4(c * vA, vA); }`}));q.frustumCulled=!1,q.renderOrder=10,m.add(q);{const c=O?500:1400,A=new t.BufferGeometry,C=new Float32Array(c*3),ae=new Float32Array(c);for(let Y=0;Y<c;Y++){const we=Math.random()*Math.PI*2,Be=2+Math.pow(Math.random(),.7)*70;C[Y*3]=Math.cos(we)*Be,C[Y*3+1]=Math.sin(we)*Be,C[Y*3+2]=-Math.random()*160,ae[Y]=Math.random()}A.setAttribute("position",new t.BufferAttribute(C,3)),A.setAttribute("aSeed",new t.BufferAttribute(ae,1));const U=new t.Points(A,new t.ShaderMaterial({uniforms:ve,transparent:!0,depthWrite:!1,depthTest:!0,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,vertexShader:`attribute float aSeed; uniform float uDecal, uOp; varying float vA, vS; void main(){ vec3 p = position; p.z = mod(p.z + uDecal * (.5 + aSeed * .35), 160.) - 160.;
        vec4 mv = modelViewMatrix * vec4(p, 1.); gl_Position = projectionMatrix * mv; float d = -mv.z; gl_PointSize = clamp((.05 + aSeed * .11) * 900. / max(d, 1.), 1., 7.);
        vA = uOp * smoothstep(150., 70., d) * smoothstep(1., 5., d); vS = aSeed; }`,fragmentShader:`varying float vA, vS; void main(){ vec2 c = gl_PointCoord - .5; float r = length(c) * 2.; if (r > 1. || vA < .003) discard;
        vec3 n = vec3(c.x * 2., -c.y * 2., sqrt(max(1. - r * r, 0.))); float lam = max(dot(n, normalize(vec3(-.62, .5, .6))), 0.);
        vec3 alb = mix(vec3(.12, .11, .1), vec3(.3, .24, .18), fract(vS * 7.3)); float a = vA * smoothstep(1., .7, r); gl_FragColor = vec4(alb * (lam * 2.6 + .03) * a, a); }`}));U.frustumCulled=!1,U.renderOrder=10,q.add(U)}const L=O?9:16,ne=new t.SphereGeometry(1,O?28:44,O?16:26),de=new t.InstancedBufferGeometry;de.setIndex(ne.index),de.setAttribute("position",ne.attributes.position);const ze=new Float32Array(L*3),Se=new Float32Array(L),he=new Float32Array(L*3),Ee=new Float32Array(L),me=14,Me=Array.from({length:me},(c,A)=>A);for(let c=me-1;c>0;c--){const A=Math.floor(Math.random()*(c+1)),C=Me[c];Me[c]=Me[A],Me[A]=C}for(let c=0;c<L;c++){const A=R.__planete!=null?R.__planete:Me[c%me],C=A<=3||A===12,ae=c%2===1,U=Math.random()*Math.PI*2,Y=(C?5.5+Math.random()*5:A===5||A===6||A===11?2.6+Math.random()*2.4:1.4+Math.pow(Math.random(),2)*3.2)*(ae?2:1),we=ae?34+Math.random()*75:Math.max(7+Math.random()*24,Y*1.9+4);ze[c*3]=Math.cos(U)*we,ze[c*3+1]=Math.sin(U)*we,ze[c*3+2]=-(c/L)*260-Math.random()*8,Se[c]=Y,Ee[c]=(A+.1+.8*Math.random())/me;const Be=(A===2?new t.Vector3(1,.12+Math.random()*.2,.3-Math.random()*.6):new t.Vector3(Math.random()-.5,1.2+Math.random(),Math.random()-.5)).normalize();he[c*3]=Be.x,he[c*3+1]=Be.y,he[c*3+2]=Be.z}const Ce=c=>{c.setAttribute("iPos",new t.InstancedBufferAttribute(ze,3)),c.setAttribute("iSize",new t.InstancedBufferAttribute(Se,1)),c.setAttribute("iAxe",new t.InstancedBufferAttribute(he,3)),c.setAttribute("iSeed",new t.InstancedBufferAttribute(Ee,1)),c.instanceCount=L};Ce(de);const ut={uDecal:s.uDecal,uOp:{value:0},uT:{value:0},uTeinte:s.uTeinte},vt=`attribute vec3 iPos, iAxe; attribute float iSize, iSeed; uniform float uDecal, uOp, uT; varying float vA, vG;
      vec3 centre(){ vec3 c = iPos; c.z = mod(c.z + uDecal * .42, 260.) - 260.; return c; }
      float fondu(float d){ return uOp * smoothstep(250., 170., d) * smoothstep(2., 14., d); }`,Ue=new t.Mesh(de,new t.ShaderMaterial({uniforms:ut,transparent:!0,depthWrite:!0,depthTest:!0,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,vertexShader:vt+` varying vec3 vN, vO, vAx;
      void main(){ vec3 c = centre(); vA = fondu(-c.z); vG = iSeed; vO = position; vAx = iAxe;
        vec4 mv = modelViewMatrix * vec4(c + position * iSize, 1.); gl_Position = projectionMatrix * mv; vN = normalize(normalMatrix * position); }`,fragmentShader:`uniform float uT; uniform vec3 uTeinte; varying vec3 vN, vO, vAx; varying float vA, vG;
      float h(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
      float n3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
        return mix(mix(mix(h(i), h(i + vec3(1, 0, 0)), f.x), mix(h(i + vec3(0, 1, 0)), h(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h(i + vec3(0, 0, 1)), h(i + vec3(1, 0, 1)), f.x), mix(h(i + vec3(0, 1, 1)), h(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
      float fb(vec3 p){ return n3(p) * .5 + n3(p * 2.1 + 3.) * .3 + n3(p * 4.3 + 7.) * .2; }
      void main(){ if (vA < .003) discard; vec3 N = normalize(vN), L = normalize(vec3(-.62, .5, .6)), ax = normalize(vAx);
        vec3 e1 = normalize(cross(ax, vec3(.3, .1, 1.))), e2 = cross(ax, e1); float ty = floor(vG * 14.), fr = fract(vG * 14.);
        float ro = uT * .05 + fr * 6., cr = cos(ro), sr = sin(ro), px = dot(vO, e1), pz = dot(vO, e2);
        vec3 p = vec3(px * cr - pz * sr, dot(vO, ax), px * sr + pz * cr), q = p * 2.2 + fr * 31. + ty * 5.;
        vec3 col, atm = vec3(.5, .7, 1.), em = vec3(0.); float ka = 1., t;
        if (ty < .5){
          t = p.y * 11. + fb(p * vec3(2., 6., 2.) + fr * 9.) * 2.6; col = mix(vec3(.9, .8, .64), vec3(.58, .36, .22), .5 + .5 * sin(t)); col = mix(col, vec3(.95, .9, .8), smoothstep(.6, .9, sin(t * .5 + 1.)) * .5);
          col *= .85 + .3 * fb(p * vec3(7., 26., 7.)); col = mix(col, vec3(.78, .3, .16), smoothstep(.26, .1, length((p - normalize(vec3(.6, -.36, .7))) * vec3(1., 2.2, 1.)))); }
        else if (ty < 1.5){
          t = p.y * 14. + fb(p * vec3(1.5, 4., 1.5)) * 1.2; col = mix(vec3(.9, .8, .56), vec3(.76, .64, .42), .5 + .5 * sin(t)) * (.92 + .12 * fb(p * vec3(5., 20., 5.))) * (1. - .25 * smoothstep(.8, .95, p.y)); atm = vec3(.9, .85, .6); }
        else if (ty < 2.5){
          col = mix(vec3(.62, .86, .9), vec3(.48, .76, .86), smoothstep(-.6, .8, p.y)) * (.96 + .06 * fb(p * 3.)); atm = vec3(.6, .9, 1.); }
        else if (ty < 3.5){
          t = p.y * 7. + fb(p * vec3(2., 5., 2.)) * 2.; col = mix(vec3(.16, .3, .78), vec3(.1, .2, .6), .5 + .5 * sin(t));
          col *= 1. - .45 * smoothstep(.3, .14, length((p - normalize(vec3(-.5, -.3, .8))) * vec3(1., 1.9, 1.))); col = mix(col, vec3(.9, .95, 1.), smoothstep(.72, .8, fb(p * vec3(3., 18., 3.) + 4.)) * .6); atm = vec3(.4, .6, 1.); }
        else if (ty < 4.5){
          t = fb(q * 1.3); col = mix(vec3(.72, .36, .2), vec3(.42, .2, .13), smoothstep(.42, .62, t)) * (.85 + .3 * n3(q * 6.));
          col *= 1. - .4 * smoothstep(.035, .0, abs(p.y + .12 + .06 * sin(p.x * 5.))) * smoothstep(-.2, .5, p.z); col = mix(col, vec3(.93, .93, .95), smoothstep(.86, .93, abs(p.y) + .05 * t)); atm = vec3(.9, .6, .4); ka = .3; }
        else if (ty < 5.5){
          t = fb(q * 1.6); col = mix(vec3(.03, .12, .36), mix(vec3(.16, .32, .12), vec3(.5, .42, .26), smoothstep(.6, .75, t)), smoothstep(.52, .56, t));
          col = mix(col, vec3(.93), smoothstep(.8, .9, abs(p.y) + .06 * t)); col = mix(col, vec3(.96), smoothstep(.52, .72, fb(q * 2.6 + uT * .02 + 9.)) * .85); }
        else if (ty < 6.5){
          t = fb(p * vec3(2., 4., 2.) + 3.); col = mix(vec3(.93, .85, .62), vec3(.78, .62, .36), smoothstep(.3, .7, fb(vec3(p.x * 2. + abs(p.y) * 3., p.y * 5., p.z * 2.) + t * 1.5))); atm = vec3(1., .9, .6); ka = 1.2; }
        else if (ty < 7.5){
          t = fb(q * 1.5); float cra = smoothstep(.6, .66, n3(q * 5.)) * .28 + smoothstep(.62, .7, n3(q * 11. + 3.)) * .18;
          col = mix(vec3(.3), vec3(.6, .58, .55), smoothstep(.3, .7, t)) * (1. - cra) * (1. - .35 * smoothstep(.55, .7, fb(q * .8 + 5.))); ka = 0.; }
        else if (ty < 8.5){
          t = fb(q * 1.8); col = mix(vec3(.9, .8, .3), vec3(.86, .52, .16), smoothstep(.4, .6, t)); col = mix(col, vec3(.95, .93, .8), smoothstep(.62, .74, fb(q * 2.5 + 3.)));
          col = mix(col, vec3(.14, .08, .05), smoothstep(.68, .74, n3(q * 4. + 8.))); ka = .05; }
        else if (ty < 9.5){
          t = fb(q * 1.2); col = mix(vec3(.86, .84, .78), vec3(.7, .62, .5), smoothstep(.45, .7, t));
          float l1 = abs(sin(q.x * 3. + q.y * 5. + fb(q * 2.) * 3.)), l2 = abs(sin(q.y * 4. - q.z * 6. + fb(q * 2. + 4.) * 3.)); col = mix(col, vec3(.5, .26, .16), min(1., smoothstep(.06, .0, l1) + smoothstep(.05, .0, l2)) * .7); ka = .05; }
        else if (ty < 10.5){
          t = fb(q * 1.6); col = vec3(.09, .07, .065) * (.6 + .8 * t); em = vec3(1., .35, .05) * smoothstep(.1, .0, abs(n3(q * 3.) - .5)) * (.4 + .6 * smoothstep(.4, .7, fb(q * .9 + 2.))) * 1.4; atm = vec3(1., .4, .15); ka = .4; }
        else if (ty < 11.5){
          col = mix(vec3(.85, .6, .25), vec3(.7, .45, .18), smoothstep(-.3, .6, p.y + .2 * fb(p * 2.))) * (.95 + .08 * fb(p * vec3(2., 8., 2.))); atm = vec3(.95, .65, .3); ka = 1.5; }
        else if (ty < 12.5){
          t = p.y * 8. + fb(p * vec3(2., 5., 2.)) * 3.; col = mix(vec3(.1, .16, .5), vec3(.32, .2, .55), .5 + .5 * sin(t)); col = mix(col, vec3(.7, .8, 1.), smoothstep(.7, .8, fb(p * vec3(4., 16., 4.) + 2.)) * .5); atm = vec3(.5, .5, 1.); }
        else {
          t = fb(q * 1.4); col = mix(vec3(.72, .62, .5), vec3(.42, .26, .18), smoothstep(.5, .7, t)); col = mix(col, vec3(.93, .9, .84), smoothstep(.42, .3, length((p - normalize(vec3(.3, -.1, .9))) * vec3(1., 1.2, 1.)) + .08 * n3(q * 3.))); ka = .15; }
        float lam = max(dot(N, L), 0.), jour = smoothstep(-.05, .25, dot(N, L)), bord = pow(1. - max(N.z, 0.), 3.);
        vec3 c = col * (lam * 1.25 + .012) * jour + mix(atm, uTeinte, .3) * bord * (.1 + .5 * jour) * ka + em * (1. - .55 * jour);
        gl_FragColor = vec4(c * vA, vA); }`}));Ue.frustumCulled=!1,Ue.renderOrder=11,m.add(Ue);const Tt=new t.RingGeometry(1.35,2.35,O?48:96,1),Ye=new t.InstancedBufferGeometry;Ye.setIndex(Tt.index),Ye.setAttribute("position",Tt.attributes.position),Ce(Ye);const Qe=new t.Mesh(Ye,new t.ShaderMaterial({uniforms:ut,transparent:!0,depthWrite:!1,depthTest:!0,side:t.DoubleSide,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,vertexShader:vt+` varying float vR;
      void main(){ vec3 c = centre(), ax = normalize(iAxe), u1 = normalize(cross(ax, vec3(.3, .1, 1.))), u2 = cross(ax, u1); vG = iSeed; vR = length(position.xy);
        float ty = floor(iSeed * 14.); vA = fondu(-c.z) * step(.5, ty) * step(ty, 2.5);
        vec4 mv = modelViewMatrix * vec4(c + (u1 * position.x + u2 * position.y) * iSize, 1.); gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying float vA, vG, vR; float h1(float x){ return fract(sin(x * 91.7) * 43758.5453); }
      void main(){ if (vA < .003) discard; float t = (vR - 1.35), b = .45 + .55 * h1(floor(t * 46.) + vG * 7.), trou = smoothstep(.02, .0, abs(t - .52)) + smoothstep(.015, .0, abs(t - .78));
        float ur = step(2., floor(vG * 14.)), a = b * (1. - trou) * smoothstep(0., .04, t) * smoothstep(1., .93, t) * .62; vec3 c = mix(vec3(.82, .72, .56), vec3(.62, .68, .74), ur) * (.55 + .5 * b);
        a = mix(a, (smoothstep(.02, .0, abs(t - .5)) + smoothstep(.012, .0, abs(t - .64)) * .7 + smoothstep(.008, .0, abs(t - .32)) * .5) * .5, ur);
        gl_FragColor = vec4(c * a * vA, a * vA); }`}));Qe.frustumCulled=!1,Qe.renderOrder=12,m.add(Qe);const Fe=O?14:30,Te=new t.InstancedBufferGeometry,qt=new t.PlaneGeometry(1,1);Te.setIndex(qt.index),Te.setAttribute("position",qt.attributes.position);const Xe=new Float32Array(Fe*3),Pt=new Float32Array(Fe),Ze=new Float32Array(Fe*3),Ft=new Float32Array(Fe);for(let c=0;c<Fe;c++){const A=Math.random()*Math.PI*2,C=c%2===1,ae=(c%6===0?34+Math.random()*26:9+Math.random()*20)*(C?1.7:1),U=C?46+Math.random()*80:14+Math.random()*30;Xe[c*3]=Math.cos(A)*U,Xe[c*3+1]=Math.sin(A)*U,Xe[c*3+2]=-(c/Fe)*260-Math.random()*8,Pt[c]=ae,Ft[c]=Math.random();const Y=new t.Vector3(Math.random()-.5,Math.random()-.5,.25+Math.random()*.9).normalize();Ze[c*3]=Y.x,Ze[c*3+1]=Y.y,Ze[c*3+2]=Y.z}Te.setAttribute("iPos",new t.InstancedBufferAttribute(Xe,3)),Te.setAttribute("iSize",new t.InstancedBufferAttribute(Pt,1)),Te.setAttribute("iAxe",new t.InstancedBufferAttribute(Ze,3)),Te.setAttribute("iSeed",new t.InstancedBufferAttribute(Ft,1)),Te.instanceCount=Fe;const Ot={uDecal:s.uDecal,uOp:{value:0},uT:{value:0}},Ke=new t.Mesh(Te,new t.ShaderMaterial({uniforms:Ot,transparent:!0,depthWrite:!1,depthTest:!1,side:t.DoubleSide,blending:t.AdditiveBlending,vertexShader:vt+` varying vec2 vU;
      void main(){ vec3 c = centre(), ax = normalize(iAxe), u1 = normalize(cross(ax, vec3(0., 1., .2))), u2 = cross(ax, u1); vG = iSeed; vU = position.xy * 2.; vA = fondu(-c.z);
        vec4 mv = modelViewMatrix * vec4(c + (u1 * position.x + u2 * position.y) * iSize, 1.); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uT; varying vec2 vU; varying float vA, vG;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
      void main(){ float r = length(vU); if (r > 1. || vA < .003) discard; float th = atan(vU.y, vU.x) + uT * .03, nb = vG < .5 ? 2. : 3., enr = 3.6 + vG * 2.4;
        float ph = nb * th - log(r + .03) * enr * nb * .5, bras = pow(.5 + .5 * cos(ph), 2.5) * exp(-r * 2.4) * smoothstep(.06, .2, r);
        float pous = n2(vU * 9. + vG * 20.), noeud = smoothstep(.8, .96, n2(vU * 58. + vG * 9.)) * bras * 1.5 * smoothstep(.95, .3, r);
        vec3 c = vec3(1., .84, .58) * (exp(-r * r * 46.) * 1.8 + exp(-r * 7.) * .3)
          + mix(vec3(.42, .6, 1.), vec3(.75, .8, 1.), vG) * bras * (1.25 - .7 * pous) + vec3(1., .4, .62) * noeud + vec3(.8, .78, .95) * exp(-r * 3.4) * .16;
        c *= smoothstep(1., .72, r) * vA; gl_FragColor = vec4(c, 1.); }`}));Ke.frustumCulled=!1,Ke.renderOrder=9,m.add(Ke);const De=[{nom:"lumiere",lig:1,tors:0,nuee:0,ann:0,lueur:.9,lon:46,vit:320}],Jt=["asteroides","planetes","galaxies","nebuleuse"],ea=[De[0],Object.assign({},De[0],{lig:.3,tors:.5,lon:12,vit:160}),Object.assign({},De[0],{lig:.16,tors:0,lon:6,vit:90}),Object.assign({},De[0],{lig:.5,tors:1.6,lon:22,vit:200})],ft=[0,2,3],ta=new t.PerspectiveCamera(70,1,.1,300),_t={uOp:{value:0},uAsp:{value:1},uTeinte:s.uTeinte},aa=new t.Mesh(new t.PlaneGeometry(2,2),new t.ShaderMaterial({uniforms:_t,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:"varying vec2 vU; void main(){ vU = position.xy; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`uniform float uOp, uAsp; uniform vec3 uTeinte; varying vec2 vU; void main(){ vec2 p = vU * vec2(uAsp, 1.); float r = length(p);
      vec3 c = uTeinte * (exp(-r * r * 22.) * .85 + exp(-r * r * 3.) * .12) + vec3(1.) * exp(-r * r * 90.) * .6; gl_FragColor = vec4(c * uOp, 1.); }`})),Et=new t.Scene;Et.add(aa);const ce={t0:-1,D:1,depart:null,p:1,type:0,n:0,ast:0};return addEventListener("o-voyage",c=>{if(le)return;const[A]=Pe(scrollY),C=c.detail||{};if(C.y!=null){const[U]=Pe(C.y);if(U.cible===A.cible)return}ce.t0=performance.now(),ce.D=Math.max(1200,c.detail&&c.detail.D||2600),ce.depart=A.cible,ce.n=(ce.n||0)+1,ce.theme=R.__theme!=null?R.__theme:ft[(ce.n-1)%ft.length],ce.ast=ce.theme===0?1:0;const[ae]=Pe(C.y!=null?C.y:scrollY);ce.type=0,ce.vers=ae.cible,_e[ce.vers]&&yt(ge.obtenir(ce.vers))}),{u:s,sc:m,ca:ta,lignes:p,uL:_t,scL:Et,V:ce,uN:D,uA:W,nuee:x,anneaux:H,TYPES:De,STY:ea,THEMES:Jt,ORDRE_TH:ft,uP:b,passants:y,uR:ve,roches:q,uPl:ut,planetes:Ue,anneauxPl:Qe,uGa:Ot,galaxies3:Ke}})(),z=[].slice.call(fe.querySelectorAll("[data-cam]")).map(e=>{const a=e.getAttribute("data-cam").trim().split(/\s+/);return{el:e,cible:a[0],az:+a[1],el_:+a[2],dist:+a[3],ciel:+a[4],dx:+(a[5]||0),dy:+(a[6]||0),s:0,e:0,ancre:e.getAttribute("data-ancre")?e.querySelector(e.getAttribute("data-ancre")):null}});z.length||z.push({el:Ge,cible:"trou",az:0,el_:.07,dist:26,ciel:.2,dx:0,dy:0,s:0,e:0});const Bt={};z.forEach(e=>{const a=r=>{const s=e.el.getAttribute(r);return s?s.trim().split(/\s+/).map(Number):null},n=a("data-cadre"),o=a("data-cadre-m");(n||o)&&(Bt[e.cible]=[n||[0,0],o||n||[0,0]])});const Lt={},Je=new t.Vector3,je=new t.Vector3,ca=new t.Vector3,Vt=new t.Vector3(0,1,0);z.forEach(e=>{const a=r=>{const s=e.el.getAttribute(r);return s?s.trim().split(/\s+/).map(Number):null},n=a("data-vue"),o=a("data-vue-m");(n||o)&&(Lt[e.cible]=[n,o||n])});function la(e){const a=Lt[e.nom],n=a&&a[innerWidth>=1100?0:1];n&&(Je.set(n[0],n[1],n[2]),je.copy(e.cam.position).sub(Je),n[4]&&je.applyAxisAngle(Vt,n[4]),n[5]&&je.applyAxisAngle(ca.crossVectors(je,Vt).normalize(),n[5]),e.cam.position.copy(Je).addScaledVector(je,n[3]),e.cam.up.set(0,1,0),e.cam.lookAt(Je),n[6]&&e.cam.rotateZ(n[6]));const o=Bt[e.nom],r=o&&o[innerWidth>=1100?0:1];if(r&&(r[0]||r[1])){const s=innerWidth,d=innerHeight;e.cam.setViewOffset(s,d,-r[0]*s,r[1]*d,s,d)}else e.cam.view&&e.cam.view.enabled&&e.cam.clearViewOffset()}function et(){const e=innerHeight;z.forEach(a=>{const n=a.el.getBoundingClientRect(),o=n.top+scrollY;a.s=o-e*.45,a.e=Math.max(a.s,o+n.height-e*.55)}),z.forEach((a,n)=>{const o=z[n+1];if(!o||!a.el.hasAttribute("data-degage"))return;const r=(o.el.querySelector("h2")||o.el).getBoundingClientRect().top+scrollY;o.s=Math.max(a.s+e*.5,Math.min(o.s,r-e*.9)),a.e=Math.max(a.s+e*.2,Math.min(a.e,o.s-e*.25))})}const j=e=>e*e*(3-2*e);let It=null,kt=!1,xt=[],gt=!1;const $e=R.requestIdleCallback||(e=>setTimeout(e,120));function bt(){if(J.V.t0>0||X>.05){setTimeout(()=>$e(bt,{timeout:900}),350);return}const e=xt.shift();e&&!be[e]&&yt(ge.obtenir(e)),xt.length?$e(bt,{timeout:900}):gt=!1}function tt(e,a){const n=[];e.traverse(r=>{r.visible||(n.push(r),r.visible=!0)});let o;try{o=I.compileAsync?I.compileAsync(e,a):Promise.resolve(I.compile(e,a))}catch{o=Promise.resolve()}return n.forEach(r=>{r.visible=!1}),o.catch(()=>{})}function yt(e){if(!(!e||e.__compile)){e.__compile=1;try{e.cam.aspect=innerWidth/innerHeight,e.cam.updateProjectionMatrix(),tt(e.sc,e.cam).then(()=>{e.__pret=!0})}catch{}}}function ua(e,a){if(e===It&&!(J.V.t0<0&&kt))return;kt=J.V.t0>0,It=e;const n=z.indexOf(a),o=new Set;for(let s=Math.max(0,n-1);s<=Math.min(z.length-1,n+2);s++)_e[z[s].cible]&&o.add(z[s].cible);xt=[...o].filter(s=>!be[s]),gt||(gt=!0,$e(bt,{timeout:900}));const r=J.V;if(r.t0>0&&(_e[r.depart]&&o.add(r.depart),_e[r.vers]&&o.add(r.vers)),!(r.t0>0))for(const s in be)!o.has(s)&&!(be[s].__compile&&!be[s].__pret)&&ge.liberer(s)}const at=(e,a)=>e.e>e.s?Math.min(1,Math.max(0,(a-e.s)/(e.e-e.s))):.5;function Pe(e){if(e<=z[0].e)return[z[0],z[0],0,at(z[0],e),at(z[0],e)];for(let n=0;n<z.length-1;n++){const o=z[n],r=z[n+1];if(e<=r.s)return[o,r,j(Math.min(1,Math.max(0,(e-o.e)/Math.max(1,r.s-o.e)))),1,0];if(e<=r.e)return[r,r,0,at(r,e),at(r,e)]}const a=z[z.length-1];return[a,a,0,1,1]}const Le=(()=>{const e={uRes:P.uRes,uT:{value:0},uPh:{value:new t.Vector4},uAn:{value:new t.Vector2},uMasque:P.uAs},a=new t.Mesh(new t.PlaneGeometry(2,2),new t.ShaderMaterial({uniforms:e,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:`precision highp float; uniform vec2 uRes, uAn; uniform float uT; uniform vec4 uPh, uMasque;
      float h1(float x){ return fract(sin(x * 91.37) * 43758.5453); }

    float bh2(vec2 p){ p = fract(p * vec2(.3183099, .3678794) + .1); p *= 17.; return fract(p.x * p.y * (p.x + p.y)); }
    float bn2(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(bh2(i), bh2(i + vec2(1, 0)), f.x), mix(bh2(i + vec2(0, 1)), bh2(i + vec2(1, 1)), f.x), f.y); }
    const mat2 BM2 = mat2(.8, .6, -.6, .8);
      float h2(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
      void main(){ vec2 p = (gl_FragCoord.xy - .5 * uRes) / min(uRes.y, uRes.x * 1.25); float r = length(p), th = atan(p.y, p.x), lr = log(r + .002); vec3 c = vec3(0.);
        if (uPh.x > .002){
          float N = 70., a = (th + lr * 1.9 + uT * .35) * N / 6.2832, id = mod(floor(a), N), x = fract(a) - .5, hh = h1(id);
          float seg = fract(lr * 2.6 + uT * (1.6 + 1.4 * hh) + hh * 9.), trait = smoothstep(.0, .08, seg) * smoothstep(.75, .18, seg);
          float l = exp(-x * x / (.006 + .012 * hh)) * trait * step(.38, hh) * smoothstep(.015, .16, r) * smoothstep(1.4, .5, r);
          c += mix(vec3(1., .42, .1), vec3(.75, .86, 1.), h1(id + 3.)) * l * (.55 + .9 * h1(id + 5.)) * uPh.x * 1.3 * smoothstep(uMasque.z * 1.15 + .04, uMasque.z * .8, r); }
        if (uPh.y > .002){
          float th2 = th + .32 * sin(lr * 2.3 + uT * .8) + uT * .12, N = 96., a = th2 * N / 6.2832, id = mod(floor(a), N), x = fract(a) - .5, hh = h1(id + 17.);
          float seg = fract(lr * 1.1 - uT * (1.1 + 1.3 * hh) + hh * 7.), trait = smoothstep(.0, .5, seg) * smoothstep(1., .9, seg);
          float l = exp(-x * x / (.004 + .01 * hh)) * pow(trait, 2.) * step(.42, hh) * smoothstep(.03, .3, r);
          vec3 tc = hh < .6 ? vec3(1., .55, .2) : hh < .78 ? vec3(1., .78, .6) : hh < .9 ? vec3(.6, .75, 1.) : vec3(1.);
          float bru = n2(vec2(th2 * 3.2 / 3.1416 * 4., lr * 2.2 - uT * .9)) * n2(vec2(th2 * 7. / 3.1416 * 2., lr * 4. - uT * 1.3));
          c += (tc * l * 1.5 + vec3(.5, .14, .06) * bru * .22 * smoothstep(.05, .6, r) + vec3(.55, .65, 1.) * exp(-r * r * 30.) * .12) * uPh.y; }

        c += vec3(1., .88, .72) * uPh.z * (exp(-r * r * 9.) * 1.1 + exp(-r * r * 1.5) * .18);
        c += vec3(1., .72, .45) * exp(-pow((r - uAn.x) / (.03 + .05 * uAn.x), 2.)) * uAn.y;
        gl_FragColor = vec4(c, 1.); }`})),n=new t.Scene;return n.add(a),R.__aspi=(o,r)=>{const[s,d,p]=Pe(o),m=p>.5?d:s,[w]=Pe(r),i=z.indexOf(w);if(!pe(m)||pe(w)||i<1||!pe(z[i-1]))return!1;for(let f=i;f<z.length;f++)if(pe(z[f]))return!1;return!0},addEventListener("o-voyage",o=>{const r=o.detail||{};J.V.aspi=!!r.aspi&&J.V.t0>0&&performance.now()-J.V.t0<100}),{u:e,sc:n,actif:!1}})(),K=e=>Math.min(1,Math.max(0,e)),ot=new t.Vector3,Ve=new t.Vector3,Rt=new t.Vector3;function va(e,a){const n=P.uAs.value,o=Le.u;if(e<0){n.set(0,1,99,0),Le.actif=!1;return}Le.actif=!0,o.uT.value=re;const r=P.uPos.value,s=r.length(),d=Math.atan2(r.x,r.z),p=Math.asin(r.y/s);let m=0,w=P.uFoc.value;if(e<.8){const f=K(e/.45),T=Math.pow(f,1.25),D=120*Math.pow(3.6/120,T)-1.3*j(K((e-.45)/.13)),x=d-2.6*(1-f*f)+1.6*K((e-.45)/.35),V=.2*(1-f)+.09*f;ot.set(Math.cos(V)*Math.sin(x)*D,Math.sin(V)*D,Math.cos(V)*Math.cos(x)*D),Ve.copy(ot).multiplyScalar(-1).normalize(),m=.9*f*f*f+.9*K((e-.45)/.35),w=1.55*(1-.3*j(K((e-.26)/.3))),P.uCiel.value=.45,n.set(3.4*j(K((e-.3)/.28)),1+9*Math.pow(K((e-.36)/.17),1.5),e<.44?99:1.5*Math.pow(1-K((e-.44)/.14),1.4),0)}else{const f=j(K((e-.8)/.2)),T=1-f;ot.copy(r).multiplyScalar(1-.45*T*T),Ve.copy(P.uF.value),m=-.7*T*T,w=P.uFoc.value*(1-.28*T*T),P.uCiel.value=a+(.45-a)*T,n.set(-3.4*Math.pow(T,1.5),1+4*T*T,f>.999?99:1.65*Math.pow(f,.75),0)}Rt.set(0,1,0).applyAxisAngle(Ve,m),P.uPos.value.copy(ot),P.uF.value.copy(Ve),P.uR.value.crossVectors(Ve,Rt).normalize(),P.uH.value.crossVectors(P.uR.value,Ve).normalize(),P.uFoc.value=w;const i=j(K((e-.8)/.2));o.uPh.value.set(.7*j(K((e-.3)/.16))*(1-j(K((e-.5)/.06))),j(K((e-.55)/.06))*(1-j(K((e-.76)/.05))),Math.exp(-Math.pow((e-.8)/.025,2)),0),o.uAn.value.set(i*1.5,e>.8?.9*(1-i)*(1-i):0)}const Mt=1.42,Dt=[[0,0],[.7,1.12],[5,1.27],[7.98,1.4],[8,1.42],[8.8,2.2],[10.4,5],[11.5,7.4],[13,11]],Gt=(()=>{const e=Dt,a=e.length,n=[],o=[],r=[];for(let s=0;s<a-1;s++)n.push(e[s+1][0]-e[s][0]),o.push((e[s+1][1]-e[s][1])/n[s]);r[0]=o[0],r[a-1]=o[a-2];for(let s=1;s<a-1;s++)r[s]=o[s-1]*o[s]<=0?0:(d=>(p=>(d+p)/(d/o[s-1]+p/o[s]))(n[s]+2*n[s-1]))(2*n[s]+n[s-1]);return r})();function We(e){const a=Dt,n=a.length;if(e<=0)return 0;if(e>=a[n-1][0])return a[n-1][1]+(e-a[n-1][0]);let o=0;for(;e>a[o+1][0];)o++;const r=a[o+1][0]-a[o][0],s=(e-a[o][0])/r,d=s*s,p=d*s;return(2*p-3*d+1)*a[o][1]+(p-2*d+s)*r*Gt[o]+(-2*p+3*d)*a[o+1][1]+(p-d)*r*Gt[o+1]}function Nt(e){let a=0;return e<1.12?a=.0024*j(K((e-.2)/.9)):e>=Mt&&(a=.032*Math.exp(-(e-Mt)*3.4)+.0028*(1-j(K((e-3.2)/1.8)))),[a*(Math.sin(e*71)*.6+Math.sin(e*43+1)*.4),a*(Math.sin(e*59+2)*.6+Math.sin(e*37)*.4)]}const ye=(()=>{const e=`
    float bh3(vec3 p){ p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
    float bn3(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f);
      return mix(mix(mix(bh3(i), bh3(i + vec3(1,0,0)), f.x), mix(bh3(i + vec3(0,1,0)), bh3(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(bh3(i + vec3(0,0,1)), bh3(i + vec3(1,0,1)), f.x), mix(bh3(i + vec3(0,1,1)), bh3(i + vec3(1,1,1)), f.x), f.y), f.z); }
    const mat3 BM = mat3(.00, .80, .60, -.80, .36, -.48, -.60, -.48, .64);
    float h1(float x){ return fract(sin(x * 91.37) * 43758.5453); }

    float bh2(vec2 p){ p = fract(p * vec2(.3183099, .3678794) + .1); p *= 17.; return fract(p.x * p.y * (p.x + p.y)); }
    float bn2(vec2 x){ vec2 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(bh2(i), bh2(i + vec2(1, 0)), f.x), mix(bh2(i + vec2(0, 1)), bh2(i + vec2(1, 1)), f.x), f.y); }
    const mat2 BM2 = mat2(.8, .6, -.6, .8);
    float tram(vec2 c){ return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(c, vec2(39.346, 11.135))) * 24634.6345) - 1.; }

    vec3 corps(float t){ t = clamp(t, 0., 1.);
      vec3 c = mix(vec3(2.4, 2.2, 1.85), vec3(2.1, 1.45, .58), smoothstep(.0, .2, t));
      c = mix(c, vec3(1.65, .8, .17), smoothstep(.16, .38, t)); c = mix(c, vec3(1.2, .36, .055), smoothstep(.34, .58, t));
      c = mix(c, vec3(.55, .075, .018), smoothstep(.55, .8, t)); return mix(c, vec3(.1, .012, .004), smoothstep(.78, 1., t)); }`,a=O?4:5,n={uRes:P.uRes,uT:{value:0},uS:{value:0},uFoc:{value:1.4},uSec:{value:new t.Vector2},uVig:{value:0},uTen:{value:0},uPoint:{value:new t.Vector2},uFlash:{value:new t.Vector4},uIris:{value:0},uOnde:{value:new t.Vector4},uFeu:{value:new t.Vector4},uCoeur:{value:0},uArc:{value:0},uCible:{value:new t.Vector4(0,0,0,0)}},o=new t.Mesh(new t.PlaneGeometry(2,2),new t.ShaderMaterial({uniforms:n,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.CustomBlending,blendSrc:t.OneFactor,blendDst:t.OneMinusSrcAlphaFactor,vertexShader:"void main(){ gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"precision highp float; uniform vec2 uRes, uSec, uPoint; uniform float uT, uS, uFoc, uVig, uTen, uIris, uCoeur, uArc; uniform vec4 uFlash, uOnde, uFeu, uCible;"+e+`
      vec3 aces(vec3 x){ return clamp(x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14), 0., 1.); }
      void main(){
        float S = min(uRes.y, uRes.x * 1.25); vec2 p0 = (gl_FragCoord.xy - .5 * uRes) / S + uSec; float r0 = length(p0); vec2 dr = p0 / max(r0, 1e-5);
        vec3 c = vec3(0.); float al = 0.;

        if (uVig > .001){ float Rc = mix(1.55, -.08, uVig); al = max(smoothstep(Rc - .5, Rc + .05, r0), uVig * uVig * uVig); }
        if (uTen > .001){ float a = bn3(vec3(dr * 110., log(r0 + .02) * 11. + uS * 9.)); c += vec3(1., .82, .62) * pow(a, 16.) * .7 * uTen * smoothstep(.04, .45, r0); }

        vec2 p = p0;
        if (uOnde.y > .001){ float w = .03 + .07 * uOnde.x, q = (r0 - uOnde.x) / w; p -= dr * .075 * uOnde.y * q * exp(-q * q); }
        if (uOnde.w > .001){ float w = .05 + .09 * uOnde.z, q = (r0 - uOnde.z) / w; p -= dr * .05 * uOnde.w * q * exp(-q * q); }
        float r = length(p); vec2 di = p / max(r, 1e-5); vec2 pw = p / uFoc;

        if (uFeu.x > .001){
          float bs = fract(uFeu.y), ib = floor(uFeu.y), tr = 1.; vec3 acc = vec3(0.);
          for (int j = ${a-1}; j >= 0; j--){
            float f = (float(j) + bs) / ${a}., dist = exp(mix(3.3, -.15, f)), w = smoothstep(0., .3, f) * smoothstep(1., .74, f), id = float(j) - ib;
            vec3 sd = vec3(fract(id * .618034) * 61., fract(id * .414214) * 47., fract(id * .732051) * 53.);
            vec2 P = pw * dist; float rr = length(P); vec2 dP = P / max(rr, 1e-4);
            vec2 q = P * 1.45 + sd.xy;
            vec2 qw = q + vec2(bn2(q * .32 + sd.z), bn2(q * .32 + sd.z + 7.7) - .5) * 3.4 - vec2(1.7, 0.);
            vec2 pp = BM2 * qw; float n = 0., rd = 0., a = .5;
            for (int i = 0; i < ${O?3:4}; i++){ float v = bn2(pp); n += a * v; float k = 1. - abs(2. * v - 1.); k *= k; rd += a * k * k * (i > 0 ? 1.4 : .6); pp = BM2 * pp * 2.11 + 1.3; a *= .52; }
            n /= ${O?".9":".95"}; rd /= ${O?".9":".95"};
            if (uFeu.w > .01){ float sk = bn3(vec3(dP * 6., rr * .2) + sd * .3);
              n = mix(n, n * .5 + sk * .6, uFeu.w * smoothstep(.04, .4, rr / dist * uFoc)); }
            float th = .38 + .28 * uFeu.z, dens = smoothstep(th, th + .1, n), chaud = smoothstep(th + .05, th + .3 - .1 * uFeu.z, n);
            float tp = clamp(r * 1.25 + (.62 - n) * 1.05 + f * .32 + uFeu.z * .7 - .28, .15, 1.);
            acc += tr * corps(tp) * (chaud * (.07 + 1.5 * rd * rd * rd) + (dens - chaud) * uFeu.z * (.45 + 2.2 * rd * rd)) * w;
            tr *= 1. - dens * w * (.6 - .3 * uFeu.z); }

          vec3 coeur = corps(.1 + r * 1.6) * (exp(-r * r * 34.) * 2.2 + exp(-r * 5.) * .45) * uCoeur;
          float sp = bn3(vec3(di * 42., log(r + .05) * .9 - uFeu.y * 2.2));
          c += (acc + coeur * tr + corps(.25 + r * .6) * pow(sp, 10.) * .9 * uFeu.w * smoothstep(.12, .55, r)) * uFeu.x; }

        if (uArc > .001){ for (int k = 0; k < 3; k++){ float fk = float(k), z = uS * 4.6 + fk * .37, sl = floor(z), ts = fract(z);
          float on = step(.42, h1(sl * 3.1 + fk * 17.)), an = h1(sl * 7.3 + fk) * 6.2832; vec2 ax = vec2(cos(an), sin(an));
          float x = dot(p, ax), y = dot(p, vec2(-ax.y, ax.x)), ra = .06 + .18 * h1(sl + fk * 5.), rb = ra + .25 + .4 * h1(sl * 2. + fk);
          if (on < .5 || x < ra || x > rb || abs(y) > .32) continue;
          float yo = ((bn3(vec3(x * 6., sl, fk * 9.)) - .5) * .08 + (bn3(vec3(x * 22., sl + .5, fk * 9.)) - .5) * .045 + (bn3(vec3(x * 75., sl + .2, fk * 9.)) - .5) * .02 + (bn3(vec3(x * 240., sl + .7, fk)) - .5) * .007) * smoothstep(ra, ra + .12, x);
          float xb = x - (ra + rb) * .5, yb = yo + max(xb, 0.) * (h1(sl + fk * 3.) - .5) * 1.4 + (bn3(vec3(x * 120., sl + 3., fk)) - .5) * .02 * step(0., xb);
          float dd = min(abs(y - yo), abs(y - yb) + (xb < 0. ? 9. : xb * .03)), env = on * smoothstep(0., .06, ts) * exp(-ts * 4.5), m = smoothstep(ra, ra + .04, x) * smoothstep(rb, rb - .2, x);
          c += vec3(.8, .88, 1.35) * (exp(-dd * dd / 2.5e-6) * 2.4 + exp(-dd * 60.) * .3) * env * m * uArc; } }

        if (uPoint.x > .001){ float s = uPoint.y; c += vec3(1., .97, .93) * uPoint.x * (exp(-r0 * r0 / (s * s)) * 40. + exp(-r0 / (s * 3.)) * 1.5 + exp(-r0 * 8.) * .05); }
        if (uFlash.x > .001) c += vec3(1., .94, .84) * (30. * uFlash.x * uFlash.x * exp(-max(r0 - uFlash.y, 0.) * 6.) + 2.5 * uFlash.x * exp(-r0 * 1.2));
        if (uFlash.z > .001){ float an = bn3(vec3(dr * 11., uS * .5)) * .62 + bn3(vec3(dr * 31., 7. + uS * .4)) * .38, ray = pow(smoothstep(.38, .92, an), 3.);
          c += vec3(1., .88, .7) * (ray * 4.5 * exp(-r0 * 1.15) + exp(-r0 * 3.2) * 1.4) * uFlash.z;
          c += vec3(.7, .82, 1.) * exp(-abs(p0.y) * 160.) * exp(-abs(p0.x) * 1.3) * 5. * uFlash.z; }
        if (uFlash.w > .001){ float x = (r0 - uIris) / .1; c += (.5 + .5 * cos(6.2832 * (x * .55 + vec3(0., .33, .67)))) * exp(-x * x * 2.6) * .55 * uFlash.w; }

        if (uOnde.y > .001){ float w = .01 + .025 * uOnde.x; vec3 e = vec3(exp(-pow((r0 - uOnde.x * 1.012) / w, 2.)), exp(-pow((r0 - uOnde.x) / w, 2.)), exp(-pow((r0 - uOnde.x * .988) / w, 2.)));
          c += (e * vec3(1.3, 1.25, 1.5) * 2.4 + vec3(1., .7, .4) * exp(-max(uOnde.x - r0, 0.) * 7.) * step(r0, uOnde.x) * .35) * uOnde.y; }
        if (uOnde.w > .001){ float w = .02 + .04 * uOnde.z; c += vec3(1.2, .85, .55) * exp(-pow((r0 - uOnde.z) / w, 2.)) * 1.5 * uOnde.w; }

        if (uCible.z > .001){ vec2 q = (gl_FragCoord.xy - uCible.xy) / S; float d = length(q), a = atan(q.y, q.x), sp = 0., t = uCible.w;
          for (int k = 0; k < 3; k++){ float an = float(k) * 1.0472 + 1.5708; sp += exp(-abs(sin(a - an)) * d / t * 260.) * exp(-d / t * 2.2); }
          sp += exp(-abs(q.y) / t * 300.) * exp(-abs(q.x) / t * 4.) * .4;
          c += mix(vec3(.85, .8, 1.), vec3(1., .92, .85), .5) * uCible.z * (exp(-d * d / (t * t) * 900.) * 4. + exp(-d / t * 9.) * .5 + sp * .9) * .8; }
        c = aces(c);
        gl_FragColor = vec4(c + tram(gl_FragCoord.xy + fract(uT) * 91.) / 255., al); }`})),r=new t.Scene;r.add(o);const s=O?2400:7e3,d=new Float32Array(s*4),p=new Float32Array(s*4);for(let h=0;h<s;h++)d[h*4]=Math.random()*6.2832,d[h*4+1]=.4+Math.pow(Math.random(),.6)*30,d[h*4+2]=Math.random(),d[h*4+3]=.7+.6*Math.random(),p[h*4]=.9+Math.pow(Math.random(),3)*2.6,p[h*4+1]=Math.random(),p[h*4+2]=Math.random()<.4?6.15+Math.pow(Math.random(),.8)*1.6:-1,p[h*4+3]=.45+Math.random()*.8;const m=new t.PlaneGeometry(1,1),w=new t.InstancedBufferGeometry;w.setIndex(m.index),w.setAttribute("position",m.attributes.position),w.setAttribute("aA",new t.InstancedBufferAttribute(d,4)),w.setAttribute("aB",new t.InstancedBufferAttribute(p,4)),w.instanceCount=s;const i={uS:{value:0},uT:{value:0},uO:{value:0},uL:{value:0},uFroid:{value:0},uOp:{value:0},uRes:{value:new t.Vector2(1,1)},uSec:{value:new t.Vector2}},f=new t.Mesh(w,new t.ShaderMaterial({uniforms:i,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:"attribute vec4 aA, aB; uniform float uS, uT, uO, uL, uFroid, uOp; uniform vec2 uRes, uSec; varying vec3 vQ, vC; varying float vA, vW;"+e+`
      void main(){ float ph = fract(aA.z + uO * aA.w);
        vec3 P = vec3(cos(aA.x) * aA.y, sin(aA.x) * aA.y, -70. + ph * 71.);
        P.xy += vec2(sin(uT * .5 + aB.y * 40.), cos(uT * .43 + aB.y * 31.)) * .4 * uFroid;
        vec4 h = projectionMatrix * modelViewMatrix * vec4(P, 1.), t = projectionMatrix * modelViewMatrix * vec4(P - vec3(0., 0., uL * aA.w * (1. + .6 * ph)), 1.);
        vA = 0.; if (h.w < .3){ gl_Position = vec4(3., 3., 3., 1.); return; }
        vec2 hp = h.xy / h.w * uRes * .5, tp = t.xy / max(t.w, .3) * uRes * .5, dv = hp - tp; float ln = min(length(dv), uRes.y * .7); vec2 ax = ln > .01 ? dv / max(length(dv), .01) : vec2(1., 0.), pe = vec2(-ax.y, ax.x);
        float wd = aB.x * (1. + 2.2 * smoothstep(-9., -1., P.z)) * uRes.y / 1350.;
        wd = max(wd, .8);
        vec2 q = tp - ax * wd * 2. + ax * (position.x + .5) * (ln + wd * 4.) + pe * position.y * wd * 4.;
        vQ = vec3((position.x + .5) * (ln + wd * 4.) - wd * 2., position.y * wd * 4., ln);
        float tpv = clamp(aB.y * .35 + uFroid * .5 + ph * .08 - .06, 0., .68);
        vC = corps(tpv) * mix(.38, .7, uFroid);
        float lum = aB.w * (1. - .1 * uFroid) * (1. + .4 * uFroid * sin(uT * 6. + aB.y * 50.)); wd *= 1. + .5 * uFroid;
        lum *= pow(clamp(wd * 3. / (ln + wd * 3.), .03, 1.), .55);
        float st = aB.z, fe = smoothstep(.1, .5, ph) * smoothstep(-.4, -2.4, P.z);
        if (st > 0.){ float e = uS - st, on = smoothstep(0., .05, e);
          vC = mix(vC, mix(vec3(.62, .76, 1.3), vec3(1.2, 1.15, 1.3), fract(aB.y * 7.)), on); lum = mix(lum, (1.5 + 5. * exp(-max(e, 0.) * 4.)) * aB.w, on); wd = mix(wd, max(1.7, wd * .8), on); }
        else lum *= 1. - smoothstep(6., 7.5, uS);
        vA = lum * fe * uOp; vW = wd;
        gl_Position = vec4(q / (uRes * .5) + uSec, 0., 1.); }`,fragmentShader:`varying vec3 vQ, vC; varying float vA, vW; void main(){ if (vA < .003) discard;
      float x = clamp(vQ.x, 0., vQ.z), d = length(vec2(vQ.x - x, vQ.y)) / vW, g = exp(-d * d * 1.6) + exp(-d * 2.2) * .1;
      float tete = mix(.3, 1., vQ.z > .5 ? x / vQ.z : 1.);
      gl_FragColor = vec4(vC * g * tete * vA, 1.); }`}));f.frustumCulled=!1;const T=new t.Scene;T.add(f);const D=new t.PerspectiveCamera(70,1,.1,200),x=560,V=new t.Vector3(1.2,2.6,-x),F=[V.clone()];for(;F.length<(O?80:110);){const h=new t.Vector3((Math.random()-.5)*170,(Math.random()-.5)*120,-10-Math.random()*(x+40));Math.hypot(h.x,h.y)<9&&h.z>-x+20||F.push(h)}const oe=[];F.forEach((h,q)=>{F.map((L,ne)=>[h.distanceTo(L),ne]).filter(L=>L[1]!==q).sort((L,ne)=>L[0]-ne[0]).slice(0,3).forEach(([L,ne])=>{L<140&&!oe.some(de=>de[0]===ne&&de[1]===q)&&oe.push([q,ne])})});const _=()=>Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.2832*Math.random()),$=O?2e4:62e3,W=O?3e3:8e3,H=$+W,k=new Float32Array(H*3),B=new Float32Array(H*3),G=new Float32Array(H*4);for(let h=0;h<H;h++){const q=h>=$,L=Math.random()<(q?.38:.26);let ne,de,ze;if(L){const Se=F[Math.floor(Math.random()*F.length)],he=q?7:3.2;ne=Se.x+_()*he,de=Se.y+_()*he,ze=Se.z+_()*he}else{const[Se,he]=oe[Math.floor(Math.random()*oe.length)],Ee=Math.random(),me=F[Se],Me=F[he],Ce=(q?3.4:1.3)*(.6+.8*Math.random());ne=me.x+(Me.x-me.x)*Ee+_()*Ce,de=me.y+(Me.y-me.y)*Ee+_()*Ce,ze=me.z+(Me.z-me.z)*Ee+_()*Ce}k[h*3]=ne,k[h*3+1]=de,k[h*3+2]=ze,B[h*3]=_()*26,B[h*3+1]=_()*26,B[h*3+2]=_()*26,G[h*4]=Math.pow(Math.random(),1/2.6)*(L?.7:1),G[h*4+1]=q?1:0,G[h*4+2]=q?4+Math.random()*8:.15+Math.pow(Math.random(),3)*.5,G[h*4+3]=Math.random()}const N=new t.InstancedBufferGeometry;N.setIndex(m.index),N.setAttribute("position",m.attributes.position),N.setAttribute("aP",new t.InstancedBufferAttribute(k,3)),N.setAttribute("aD",new t.InstancedBufferAttribute(B,3)),N.setAttribute("aI",new t.InstancedBufferAttribute(G,4)),N.instanceCount=H;const M={uRas:{value:0},uEt:{value:0},uGaz:{value:0},uOp:{value:0},uExp:{value:1},uH:{value:800},uT:{value:0}},ee=new t.Mesh(N,new t.ShaderMaterial({uniforms:M,transparent:!0,depthWrite:!1,depthTest:!1,blending:t.AdditiveBlending,vertexShader:`attribute vec3 aP, aD; attribute vec4 aI; uniform float uRas, uEt, uGaz, uOp, uExp, uH, uT; varying vec2 vU; varying vec3 vC; varying float vA;
      void main(){ vec3 p = mix(aP + aD, aP, uRas); p.xy *= uExp;
        vec4 mv = modelViewMatrix * vec4(p, 1.); float d = -mv.z, s = aI.z, a;
        if (aI.y > .5){ float k = .5 + .5 * sin(aP.x * .045 + aP.y * .06 + 1.3) * cos(aP.z * .018 + aP.x * .02);
          vec3 c1 = vec3(.3, .36, 1.), c2 = vec3(.9, .28, .8), c3 = vec3(.15, .72, .95), c4 = vec3(1., .42, .22);
          vC = k < .35 ? mix(c3, c1, k / .35) : k < .7 ? mix(c1, c2, (k - .35) / .35) : mix(c2, c4, (k - .7) / .3); vC = mix(vC, c1, .25 * aI.w);
          a = uGaz * (.4 + .6 * uRas) * .2; }
        else { float e = uEt - aI.x; a = smoothstep(0., .02, e) * (1. + 3.5 * exp(-max(e, 0.) * 40.)) * (.9 + 1.3 * aI.w);
          vC = mix(vec3(.66, .78, 1.), vec3(1., .86, .66), smoothstep(.55, .95, aI.w)); }
        float px = s * projectionMatrix[1][1] * uH * .5 / max(d, .1), mini = aI.y > .5 ? 3. : 2.2;
        if (px < mini){ a *= px / mini; s *= mini / max(px, .001); } else if (aI.y < .5 && px > 2.6){ a *= pow(2.6 / px, .5); s *= 2.6 / px; } else if (aI.y > .5 && px > uH * .06){ a *= pow(uH * .06 / px, .5); s *= uH * .06 / px; }
        vA = a * uOp * smoothstep(1.2, 7., d) * smoothstep(${x+260}., ${x+60}., d) * step(.002, a);
        mv.xy += position.xy * s * (aI.y > .5 ? 1. : 3.); vU = position.xy * 2.; gl_Position = projectionMatrix * mv; }`,fragmentShader:`varying vec2 vU; varying vec3 vC; varying float vA; void main(){ float r2 = dot(vU, vU); if (r2 > 1. || vA < .002) discard;
      float v = exp(-r2 * 7.) * (1. - r2) + exp(-r2 * 60.) * .8; gl_FragColor = vec4(vC * v * vA, 1.); }`}));ee.frustumCulled=!1;const l=O?[]:[[-21,9,-140,34],[26,-11,-265,42],[-30,-6,-390,38],[17,15,-470,30]];O&&l.push([-19,8,-150,30],[22,-10,-330,34]);const b=F.length-1+l.length,y=new t.InstancedBufferGeometry;y.setIndex(m.index),y.setAttribute("position",m.attributes.position);const g=new Float32Array(b*3),v=new Float32Array(b*3),S=new Float32Array(b*2);for(let h=0;h<b;h++){const q=h>=F.length-1,L=q?l[h-F.length+1]:F[h+1];g[h*3]=q?L[0]:L.x,g[h*3+1]=q?L[1]:L.y,g[h*3+2]=q?L[2]:L.z;const ne=q?new t.Vector3(-L[0]*.04+(Math.random()-.5)*.5,-L[1]*.04+(Math.random()-.5)*.5,1).normalize():new t.Vector3(Math.random()-.5,Math.random()-.5,.2+Math.random()).normalize();v[h*3]=ne.x,v[h*3+1]=ne.y,v[h*3+2]=ne.z,S[h*2]=q?L[3]:6+Math.random()*11,S[h*2+1]=q?.05+.1*Math.random():Math.random()}y.setAttribute("iPos",new t.InstancedBufferAttribute(g,3)),y.setAttribute("iAxe",new t.InstancedBufferAttribute(v,3)),y.setAttribute("iS",new t.InstancedBufferAttribute(S,2)),y.instanceCount=b;const E={uNai:{value:0},uOp:M.uOp,uExp:M.uExp,uT:M.uT},Z=new t.Mesh(y,new t.ShaderMaterial({uniforms:E,transparent:!0,depthWrite:!1,depthTest:!1,side:t.DoubleSide,blending:t.AdditiveBlending,vertexShader:`attribute vec3 iPos, iAxe; attribute vec2 iS; uniform float uNai, uOp, uExp; varying vec2 vU; varying float vA, vG;
      void main(){ vec3 c = iPos; c.xy *= uExp; vec3 ax = normalize(iAxe), u1 = normalize(cross(ax, vec3(0., 1., .2))), u2 = cross(ax, u1);
        vec4 mv = modelViewMatrix * vec4(c + (u1 * position.x + u2 * position.y) * iS.x, 1.); float d = -mv.z;
        vA = uOp * smoothstep(iS.y * .55, iS.y * .55 + .3, uNai) * smoothstep(2., 14., d) * smoothstep(${x+200}., ${x}., d); vG = iS.y; vU = position.xy * 2.; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform float uT; varying vec2 vU; varying float vA, vG;
      float h(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }

      float amas(vec2 p, float k, float g){ p = mat2(.8, .6, -.6, .8) * p * k; vec2 i = floor(p), c = .3 + .4 * vec2(h(i + g), h(i + g + 7.)); float d = length(fract(p) - c);
        return step(.55, h(i + g + 3.)) * exp(-d * d * 60.) * (.5 + .5 * h(i + g + 5.)); }
      void main(){ float r = length(vU); if (r > 1. || vA < .002) discard; float th = atan(vU.y, vU.x) + uT * .04, lr = log(r + .02) * (4.2 + vG * 2.5);
        float ns = n2(vU * 7. + vG * 20.), ns2 = n2(vU * 21. + vG * 7.);
        float ph = 2. * th - lr + (ns - .5) * 1.1, bras = pow(.5 + .5 * cos(ph), 3.), lane = pow(.5 + .5 * cos(ph + .7), 8.);
        float disque = exp(-r * 3.) * smoothstep(1., .5, r) * smoothstep(.04, .16, r);
        vec3 c = vec3(1., .84, .58) * (exp(-r * r * 90.) * 1.3 + exp(-r * 8.) * .4);
        c += mix(vec3(.5, .66, 1.15), vec3(.9, .9, 1.), smoothstep(.45, .1, r)) * bras * disque * (1.7 - .9 * ns) * 1.5;
        c *= 1. - .8 * lane * smoothstep(.06, .25, r) * smoothstep(.95, .35, r) * (.4 + .6 * ns2);
        c += vec3(1., .38, .6) * amas(vU, 16., vG * 30.) * bras * disque * 3.2;
        c += vec3(.75, .88, 1.2) * amas(vU, 42., vG * 50. + 11.) * bras * disque * 2.;
        c += vec3(.6, .7, 1.) * exp(-r * 2.) * .06;
        gl_FragColor = vec4(c * smoothstep(1., .75, r) * vA, 1.); }`}));Z.frustumCulled=!1;const te=new t.Scene;te.add(ee,Z);const ie=new t.PerspectiveCamera(60,1,.1,1200),ve=new t.Vector3;return R.__bigbang=(h,q)=>{const[L]=Pe(h),[ne]=Pe(q);return z.length>1&&L===z[0]&&ne===z[1]&&!pe(z[0])&&pe(z[1])},addEventListener("o-bb-passe",h=>{const q=J.V,L=(h.detail||{}).saut||0;q.t0>0&&q.bb&&(q.t0-=L)}),addEventListener("o-voyage",h=>{const q=h.detail||{};J.V.bb=!!q.bigbang&&J.V.t0>0&&performance.now()-J.V.t0<100}),R.__bb={u:n,scF:r,uE:i,scE:T,caE:D,uT:M,uG:E,sc3:te,ca:ie,vv:ve,ZT:x,CIBLE:V,actif:!1}})();z.length>1&&!pe(z[0])&&pe(z[1])&&$e(()=>{const e=ye;[[e.scF,xe],[e.scE,e.caE],[e.sc3,e.ca]].forEach(([a,n])=>tt(a,n))},{timeout:1500}),$e(()=>{[[J.sc,J.ca],[J.scL,xe],[Le.sc,xe],[ht.sc,ht.ca],[dt,xe]].forEach(([e,a])=>tt(e,a))},{timeout:2500});function fa(e){const a=ye,n=a.u,o=a.uT,r=a.uE;if(e<0){a.actif&&(a.actif=!1,a.vif=!1,a.ecl=!1,se.classList.remove("o-bb-vif"),se.classList.remove("o-bb-eclair"));return}a.actif=!0;const s=We(J.V.D/1e3),d=We(e*J.V.D/1e3),p=(ie,ve)=>j(K((d-ie)/(ve-ie))),m=Mt;n.uT.value=re,n.uS.value=d,o.uT.value=re,r.uT.value=re,r.uS.value=d;const w=I.domElement.height,i=I.domElement.width,f=Math.min(w,i*1.25),[T,D]=Nt(d);n.uSec.value.set(T,D),r.uSec.value.set(T*f/i*2,D*f/w*2),n.uVig.value=d<1.7?p(.05,1.1):0,n.uTen.value=p(.1,.6)*(1-p(.9,1.1)),n.uPoint.value.set(d<m?2.2*Math.pow(p(1.27,m),2):0,.0011+.0022*p(1.27,m));const x=d-m,V=x<0?0:x<.035?x/.035:x<.1?1:Math.exp(-(x-.1)*16);n.uFlash.value.set(V,x<0?0:x*30,x<0?0:Math.exp(-x*3)*j(K(x/.04)),x<.03?0:Math.exp(-Math.pow((x-.24)/.17,2))),n.uIris.value=.12+Math.max(0,x)*.9,n.uOnde.value.set(Math.max(0,x-.03)*1.95,x<.03?0:1.3*(1-p(m+.45,m+.75)),Math.max(0,x-.2)*.85,x<.2?0:.8*j(K((x-.2)/.1))*(1-p(m+1.2,m+1.7)));const F=Math.max(0,d-m+.02),oe=2.6/.8*(1-Math.exp(-.8*F))+.1*F;n.uFeu.value.set(p(m+.02,m+.2)*(1-.3*p(2.6,4.6))*(1-p(5.4,7.1)),oe,p(3.6,6.4),.7*(1-p(2.2,4.4))),n.uCoeur.value=1.4*(1-.5*p(1.8,3.8))*(1-p(3.8,5.2)),n.uArc.value=p(1.75,2.05)*(1-p(4.1,4.8));const _=d>1.3&&d<7;_!==a.vif&&(a.vif=_,se.classList.toggle("o-bb-vif",_));const $=d>1.3&&d<m+1.1;$!==a.ecl&&(a.ecl=$,se.classList.toggle("o-bb-eclair",$));const W=Math.max(0,d-m),H=2.4/1.05*(1-Math.exp(-1.05*W))+.012*W,k=2.4*Math.exp(-1.05*W)+.012;r.uO.value=H,r.uL.value=k*71*.055,r.uFroid.value=p(3.4,6),r.uOp.value=p(m+.03,m+.2)*(1-p(8.1,9.1)),r.uRes.value.set(i,w);const B=innerWidth/innerHeight;a.caE.aspect=B,a.caE.fov=B<1?82:70,a.caE.updateProjectionMatrix();const G=a.ca;G.aspect=B,G.fov=B<1?72:58,G.updateProjectionMatrix();const N=K((d-6.6)/(s-6.6)),M=30-(a.ZT+24)*(1-Math.pow(1-N,2.2)),ee=p(s-2,s),l=1+.25*N,b=a.CIBLE.x*l,y=a.CIBLE.y*l;G.position.set(b*ee+Math.sin(d*.45)*3*(1-ee),y*ee+Math.cos(d*.36)*2*(1-ee),M),G.up.set(Math.sin(.15*(1-ee)*Math.sin(d*.27)),1,0).normalize(),a.vv.set(b,y,G.position.z-50),G.lookAt(a.vv),o.uRas.value=p(6.6,8.4),o.uEt.value=K((d-7)/2),o.uGaz.value=p(6.6,7.6)*(1-.45*p(9.2,10.2)),o.uExp.value=l,o.uOp.value=p(6.5,7.3)*(1-p(s-1.1,s-.17)),o.uH.value=w,a.uG.uNai.value=K((d-7.2)/1.6),a.vv.copy(a.CIBLE),a.vv.x*=o.uExp.value,a.vv.y*=o.uExp.value;const g=a.vv.distanceTo(G.position);a.vv.project(G);const v=p(7.6,8.6),S=v*Math.min(2.5,140/(g+12))*(1-p(s-.66,s-.05)),E=p(s-1.76,s-.77),Z=B<1?.515:.502,te=B<1?.48:.533;n.uCible.value.set(((a.vv.x*.5+.5)*(1-E)+Z*E)*i,((a.vv.y*.5+.5)*(1-E)+te*E)*w,a.vv.z<1?S:0,.08+.25*Math.min(1,25/(g+2)))}const nt=new t.Vector3,wt=new t.Vector3,jt=new t.Vector3,$t=new t.Vector3(0,1,0);function pa(e,a,n){return nt.set(Math.cos(a)*Math.sin(e)*n,Math.sin(a)*n,Math.cos(a)*Math.cos(e)*n)}const He=[[0,.06,25],[7,.06,25],[14,.55,24],[21,1.42,40],[27,1.42,40],[34,.5,25],[41,-.13,27],[47,-.13,27],[54,.06,25]],At=54;function da(e){e=(e%At+At)%At;for(let a=0;a<He.length-1;a++){const n=He[a],o=He[a+1];if(e<=o[0]){const r=j((e-n[0])/(o[0]-n[0]));return[n[1]+(o[1]-n[1])*r,n[2]+(o[2]-n[2])*r]}}return[He[0][1],He[0][2]]}let zt=0;function Wt(e){if(e.cible!=="orbite")return e;const[a,n]=da(R.__orbite!=null?R.__orbite:zt);return{cible:"trou",az:e.az+zt*.025,el_:a,dist:n,ciel:e.ciel,dx:e.dx,dy:e.dy}}function Ht(e,a){return e.cible==="trou"||!Oe[e.cible]?a.copy(nt).multiplyScalar(-1).normalize():a.copy(Oe[e.cible]),a}const Q={az:0,el:.07,dist:26,ciel:.2,dx:0,dy:0,f:new t.Vector3(0,0,-1)};let Ut=!0,rt=0,it=0,Yt=0;O||addEventListener("pointermove",e=>{rt=e.clientX/innerWidth-.5,it=e.clientY/innerHeight-.5},{passive:!0});let St=0,Ae=0;function st(e){const a=innerWidth;a!==St&&(Ae=0);const n=Math.max(innerHeight,O?Ae:0);!e&&O&&a===St&&Math.abs(innerHeight-Ae)<160&&Ae||(St=a,Ae=O?Math.max(n,innerHeight):innerHeight,I.setSize(a,Ae,!1),qe.style.height=Ae+"px",P.uRes.value.set(qe.width,qe.height),et())}addEventListener("resize",()=>st(!1)),addEventListener("orientationchange",()=>{Ae=0,setTimeout(()=>st(!0),300)}),st(!0),addEventListener("load",et),setTimeout(et,1500);let X=0,Ie=!1;const ma=R.__cale||1;let Qt=performance.now(),ct=0,ke=0,re=0,Re=null,Xt=!1,lt=0,Zt=scrollY;function Kt(e){const a=Math.min(.05,(e-Qt)/1e3);Qt=e,Ie&&(Ie=!1,I.setPixelRatio(ue),st(!0)),le||(re+=a,Yt+=a*.012),le||(zt+=a);let[n,o,r,s,d]=Pe(scrollY);const p=pe(n),m=pe(o);let w=(p?0:1-r)+(m?0:r);const i=J.V;let f=1;i.t0>0&&(f=(performance.now()-i.t0)/i.D,R.__pVfige!=null&&(f=R.__pVfige,i.t0=performance.now()-f*i.D),f>=1&&(i.t0=-1,f=1));const T=i.t0>0&&i.bb?0:i.t0>0?i.aspi?f<.16?Math.pow(Math.sin(Math.PI*f/.16),.75)*.85:0:Math.pow(Math.sin(Math.PI*f),.75):0,D=!le&&!(i.t0>0&&(i.aspi||i.bb))&&n!==o&&(p||m)&&n.cible!==o.cible?Math.sin(Math.PI*r):0;X+=(Math.max(T,D)-X)*Math.min(1,a*9),u.fovPlus=24*X*X,R.__voy=X,R.__voyNom=J.THEMES[R.__theme!=null?R.__theme:J.V.theme||0];const x=[];p&&x.push([ge.obtenir(n.cible),1-r,s]),m&&o!==n?x.push([ge.obtenir(o.cible),r,d]):m&&o===n&&(x[0][1]=1),ua(n,o);let V=-1;if(i.t0>0&&i.depart&&i.vers&&i.depart!==i.vers&&!le){V=i.bb?j(Math.min(1,Math.max(0,(We(f*i.D/1e3)/11-.88)/.11))):i.aspi?j(Math.min(1,f/.12)):j(Math.min(1,Math.max(0,(f-.4)/.2)));const l=!!_e[i.depart],b=!!_e[i.vers],y=new Map(x.map(g=>[g[0],g[2]]));if(x.length=0,l&&V<.999){const g=ge.obtenir(i.depart);x.push([g,1-V,g.__u!=null?g.__u:y.get(g)||0])}if(b&&V>.001){const g=ge.obtenir(i.vers);x.push([g,V,y.get(g)||0])}w=(l?0:1-V)+(b?0:V),i.bb&&(w*=1-j(Math.min(1,f*i.D/1e3/1.05)))}if(p&&!m)n=o,r=0;else if(m&&!p)o=n,r=0;else if(p&&m){const l=z.indexOf(o);let b=null;for(let y=l;y<z.length&&!b;y++)pe(z[y])||(b=z[y]);for(let y=l;y>=0&&!b;y--)pe(z[y])||(b=z[y]);b&&(n=o=b,r=0)}[n,o].forEach(l=>{if(!l.ancre)return;const b=l.ancre.getBoundingClientRect(),y=Math.min(innerHeight,innerWidth*1.25);l.dx=(b.left+b.width/2-innerWidth/2)/y/P.uFoc.value,l.dy=(innerHeight/2-(b.top+b.height/2))/y/P.uFoc.value});const F=(n.ancre?1-r:0)+(o.ancre?r:0);n=Wt(n),o=Wt(o);const oe=n.az+(o.az-n.az)*r+Yt+rt*.06,_=n.el_+(o.el_-n.el_)*r-it*.03,$=n.dist+(o.dist-n.dist)*r,W=Ut?1:.07;Q.az+=(oe-Q.az)*W,Q.el+=(_-Q.el)*W,Q.dist+=($-Q.dist)*W,Q.ciel+=(n.ciel+(o.ciel-n.ciel)*r-Q.ciel)*W;const H=F>.5?Math.max(W,.25):W;Q.dx+=(n.dx+(o.dx-n.dx)*r-Q.dx)*H,Q.dy+=(n.dy+(o.dy-n.dy)*r-Q.dy)*H,pa(Q.az,Q.el,Q.dist),Ht(n,wt),Ht(o,jt),wt.lerp(jt,r).normalize(),Q.f.lerp(wt,W).normalize(),Ut=!1,P.uPos.value.copy(nt);const k=P.uR.value.crossVectors(Q.f,$t).normalize(),B=P.uH.value.crossVectors(k,Q.f).normalize(),G=1-Math.min(1,F),N=Q.dx+(Math.sin(re*.11)*.02+rt*.035)*G,M=Q.dy+(Math.sin(re*.083+1)*.014-it*.025)*G;P.uF.value.copy(Q.f).addScaledVector(k,-N).addScaledVector(B,-M).normalize(),P.uR.value.crossVectors(P.uF.value,$t).normalize(),P.uH.value.crossVectors(P.uR.value,P.uF.value).normalize();const ee=scrollY;if(lt+=(Math.min(6,Math.abs(ee-Zt)/Math.max(a,.001)/innerHeight)-lt)*.08,Zt=ee,P.uFoc.value=1.55*(1+.045*Math.sin(re*.07)*G)*(1-Math.min(.3,lt*.09)*G),P.uTemps.value=re,P.uCiel.value=Q.ciel,va(i.t0>0&&i.aspi&&!le?f:-1,Q.ciel),F>.3){const l=Math.max(3,nt.length()),b=Math.min(.99,2.598/l*Math.sqrt(Math.max(0,1-1/l))),y=P.uFoc.value*b/Math.sqrt(1-b*b)*Math.min(Ae||innerHeight,innerWidth*1.25)*ma;[n,o].forEach(g=>{if(!g.ancre)return;const v=g.ancre.getBoundingClientRect().width;v>4&&g.ancre.style.setProperty("--kea",(y/(v*.15)).toFixed(4))}),se.classList.add("trou-cale")}else se.classList.remove("trou-cale");if(se.classList.toggle("trou-vu",w>.5),i.t0>0&&i.bb&&!le){const[l,b]=Nt(We(f*i.D/1e3));P.uF.value.addScaledVector(P.uR.value,l*.6).addScaledVector(P.uH.value,b*.6).normalize()}if(I.setRenderTarget(null),I.setClearColor(0,1),I.clear(),w>.002&&(I.render(pt,xe),w<.998&&(Ct.opacity=1-w,I.render(dt,xe))),u.actif=w<.5&&x.length>0,u.actif&&u.montrerAide&&u.montrerAide(),u.glisse||(u.yaw+=u.vy,u.pitch+=u.vp,u.vy*=.93,u.vp*=.93,(!u.actif||performance.now()-u.dernier>8e3)&&((u.zmin||.45)<.45&&Math.abs(u.yaw)>Math.PI&&(u.yaw-=2*Math.PI*Math.round(u.yaw/(2*Math.PI))),u.yaw*=.985,u.pitch*=.985,u.zc+=(1-u.zc)*.015)),u.pitch=Math.max(-1.2,Math.min(1.2,u.pitch)),u.zoom+=(u.zc-u.zoom)*.12,x.length){ge.majEchelle();const l=innerWidth/innerHeight;for(const v in be){const S=be[v];x.some(E=>E[0]===S&&E[1]>.05)||(S.arr=null)}let b=0,y=0;const g=[0,0,0];if(x.forEach(([v,S,E])=>{if(S<.002)return;if(!v.__pret){yt(v);const h=performance.now();if(v.__att||(v.__att=h),h-v.__att<2e3)return;v.__pret=!0}v.arr==null&&S>.5&&(v.arr=re),(V<0||v.nom!==i.depart)&&(v.__u=E);const Z=v.arr==null?0:re-v.arr,te=mt[v.nom]||[1,.9,.8];b+=S,y+=S*(1.2+9*Math.exp(-Z*.7)),g[0]+=te[0]*S,g[1]+=te[1]*S,g[2]+=te[2]*S;const ie=v.arr==null?0:re-v.arr,ve=le?E:Math.max(E,j(Math.min(1,ie/12)));u.entree=le?1:1+.75*Math.exp(-ie*.65)-.26*j(Math.min(1,Math.max(0,(ie-3.5)/10))),!le&&i.t0>0&&(v.nom===i.depart&&v.nom!==i.vers?u.entree*=1-.4*j(Math.min(1,f/.6)):v.nom===i.vers&&v.nom!==i.depart&&(u.entree*=i.bb?1+.7*Math.pow(1-j(Math.min(1,Math.max(0,(We(f*i.D/1e3)/11-.86)/.14))),2):1+1.1*(1-j(Math.min(1,Math.max(0,(f-.35)/.65)))))),v.U.uT.value=re,v.U.uOp.value=S*(1-.5*X),v.maj(re,ve,rt,it,l),la(v),I.render(v.sc,v.cam)}),b>.01&&!le){const v=ht;v.u.uT.value=re,v.u.uOp.value=b*(1-w),v.u.uEch.value=I.domElement.height*.05,v.u.uDecal.value+=(y/Math.max(b,.01)+lt*25+X*90)*a,v.u.uTeinte.value.setRGB(g[0]/b,g[1]/b,g[2]/b),v.ca.aspect=l,v.ca.fov=l<1?68:55,v.ca.updateProjectionMatrix(),v.pts.rotation.y=(u.yaw+(u.gyroY||0))*.6,v.pts.rotation.x=(u.pitch+(u.gyroP||0))*.4,I.render(v.sc,v.ca)}}if(X>.01){const l=J,b=innerWidth/innerHeight,y=mt[o&&o.cible||""]||mt[n&&n.cible||""]||[.75,.85,1],g=l.STY[i.t0>0&&!i.aspi&&!i.bb?R.__voyStyle|0:0]||l.TYPES[0],v=i.t0>0&&(i.aspi||i.bb)?-1:R.__theme!=null?R.__theme:i.t0>0?i.theme:[0,3,2,3][Math.max(0,z.indexOf(o))%4],S=Math.min(1,X*1.6);l.u.uTeinte.value.setRGB(.55+.45*y[0],.55+.45*y[1],.55+.45*y[2]),l.u.uDecal.value+=(8+g.vit*X)*a,l.u.uLong.value=1+g.lon*X*X,l.u.uOp.value=Math.min(1,X*1.4)*g.lig,l.u.uTors.value=g.tors*X,l.uN.uOp.value=Math.min(1,X*1.3)*(v===3?1:0),l.uN.uEch.value=I.domElement.height*.9,l.uA.uOp.value=Math.min(1,X*1.3)*g.ann,l.uA.uT.value=re,l.passants.visible=!1,l.uPl.uOp.value=S*(v===1?1:0),l.uPl.uT.value=re,l.planetes.visible=l.anneauxPl.visible=l.uPl.uOp.value>.003,l.uGa.uOp.value=S*(v===2||v===3?v===2?1:.45:0),l.uGa.uT.value=re,l.galaxies3.visible=l.uGa.uOp.value>.003,l.uR.uOp.value=S*(v===0?1:0),l.uR.uT.value=re,l.roches.visible=l.uR.uOp.value>.003,l.roches.rotation.z+=a*.03,l.nuee.visible=v===3,l.anneaux.visible=g.ann>0,l.lignes.visible=g.lig>0,l.ca.aspect=b,l.ca.fov=(b<1?80:68)+26*X,l.ca.updateProjectionMatrix();const E=a*(.04+(.5+g.tors*.5)*X);l.lignes.rotation.z+=E,l.nuee.rotation.z+=E*.5,l.anneaux.rotation.z+=E*.3,[l.lignes,l.nuee,l.anneaux].forEach(Z=>{Z.rotation.y=(u.yaw+(u.gyroY||0))*.15,Z.rotation.x=(u.pitch+(u.gyroP||0))*.1}),(l.roches.visible||l.planetes.visible)&&I.clearDepth(),I.render(l.sc,l.ca),l.uL.uOp.value=X*X*g.lueur*(R.__lueur!=null?R.__lueur:1),l.uL.uAsp.value=b,I.render(l.scL,xe)}if(Le.actif&&I.render(Le.sc,xe),fa(i.t0>0&&i.bb&&!le?f:-1),ye.actif&&(I.render(ye.scF,xe),ye.uE.uOp.value>.002&&I.render(ye.scE,ye.caE),ye.uT.uOp.value>.002&&I.render(ye.sc3,ye.ca)),ct+=a,ke++,ke===40&&(X>.05||J.V.t0>0)&&(ct=0,ke=0),ke===40){const l=ct/ke*1e3,b=O&&x.some(y=>y[0].nom==="falaises"&&y[1]>.3)?.7:.45;Re&&l>Re.moy*.87?(ue=Math.max(b,Re.echelle),Ie=!0,Xt=!0,Re=null):l>24&&ue>b&&!Xt?(Re={moy:l,echelle:ue},ue=Math.max(b,ue*.8),Ie=!0):ue<b?(ue=b,Ie=!0):(Re=null,l<12&&ue<Math.min(R.devicePixelRatio||1,O?1.2:1.5)&&(ue=Math.min(O?1.2:1.5,ue*1.1),Ie=!0)),R.__u3d={ips:Math.round(1e3/l),echelle:ue,enMemoire:Object.keys(be).length,voy:+X.toFixed(2),vue:x.map(y=>y[0].nom+" "+y[1].toFixed(2)).join(" + ")+(w>.002?" + trou "+w.toFixed(2):"")},et(),ct=0,ke=0}requestAnimationFrame(Kt)}{let e=!1;const a=()=>{e||(e=!0,requestAnimationFrame(Kt))};tt(pt,xe).then(a),setTimeout(a,1500)}
