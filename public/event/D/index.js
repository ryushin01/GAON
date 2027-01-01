GaonEvent.page("D/index", {
  uses: [],
  flip: true,
  lang: "",
  htmlClass: "",
  body: {},
  css: `
:root{--bg:#000;--fg:#e9eef0;--dim:rgba(233,238,240,.5);color-scheme:dark}
html,body{height:100%;margin:0;background:var(--bg);color:var(--fg);overflow:hidden;overscroll-behavior:none;touch-action:none}
#st{position:fixed;inset:0;overflow:hidden;background:var(--bg);isolation:isolate}
#st iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;pointer-events:none}
#up{opacity:0;mix-blend-mode:screen}
#fx{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen}
#hint{position:fixed;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom,0px));text-align:center;font:11px "JetBrains Mono","GAON Event Sans",ui-monospace,monospace;letter-spacing:.3em;color:var(--dim);transition:opacity .8s;pointer-events:none;padding-inline:max(16px,env(safe-area-inset-left,0px))}
#ui{position:fixed;top:calc(12px + env(safe-area-inset-top,0px));right:calc(12px + env(safe-area-inset-right,0px));z-index:5;display:flex;gap:6px}
#ui button{font:11px "JetBrains Mono","GAON Event Sans",ui-monospace,monospace;letter-spacing:.1em;background:rgba(0,0,0,.45);color:#cfd5e2;border:1px solid rgba(255,255,255,.18);padding:6px 10px;border-radius:2px;cursor:pointer}
#ui button:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
#pv{position:fixed;inset:0;z-index:9;background:rgba(0,0,0,.86);display:none;align-items:center;justify-content:center}
#pv.on{display:flex}
#pvf{width:390px;height:844px;border:1px solid #333;flex:none;background:#000;transform-origin:50% 50%}
@media (hover:none){#ui{display:none}}
`,
  html: `<div id="st">
  <v-frame id="fd" src="fourd.html?embed=1" title="4D"></v-frame>
  <v-frame id="up" src="about:blank" title="Coming to Light"></v-frame>
  <canvas id="fx"></canvas>
</div>
<div id="hint">SCROLL</div>
<div id="ui"><button id="pvb" type="button">PHONE</button></div>
<div id="pv"><v-frame id="pvf" title="Phone preview"></v-frame></div>`,
  run(window, document) {
const Q = new URLSearchParams(window.location.search);
const PV = Q.has('pv');
document.getElementById('up').src = 'up.html?embed=1&pl=' + encodeURIComponent(Q.get('pl') || 'b');
const fdF = document.getElementById('fd'),
  upF = document.getElementById('up'),
  cv = document.getElementById('fx'),
  hint = document.getElementById('hint');
const clamp = (x, a, b) => Math.min(b, Math.max(a, x)),
  lerp = (a, b, t) => a + (b - a) * t;
const sm = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const eo = x => 1 - Math.pow(2, -9 * clamp(x, 0, 1));
{
  const b = document.getElementById('pvb'),
    pv = document.getElementById('pv'),
    fr = document.getElementById('pvf');
  if (PV) b.parentNode.remove();else {
    const fit = () => {
      fr.style.transform = 'scale(' + Math.min(1, (window.innerHeight - 40) / 864, (window.innerWidth - 40) / 410) + ')';
    };
    b.onclick = () => {
      const on = !pv.classList.contains('on');
      pv.classList.toggle('on', on);
      b.textContent = on ? 'DESKTOP' : 'PHONE';
      if (on && !fr.src) fr.src = window.location.pathname + '?pv=1';
      fit();
    };
    window.addEventListener('resize', fit);
  }
}
const gl = cv.getContext('webgl', {
  alpha: false,
  antialias: true,
  premultipliedAlpha: false
});
let W = 0,
  H = 0,
  DPR = 1;
function size() {
  W = window.innerWidth;
  H = window.innerHeight;
  DPR = Math.min(window.devicePixelRatio || 1, W < H ? 1.5 : 1.25);
  cv.width = Math.round(W * DPR);
  cv.height = Math.round(H * DPR);
}
const PORT = () => W < H;
function sh(t, s) {
  const x = gl.createShader(t);
  gl.shaderSource(x, s);
  gl.compileShader(x);
  if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
  return x;
}
function prog(v, f, attrs) {
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, v));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
  attrs.forEach((a, i) => gl.bindAttribLocation(p, i, a));
  gl.linkProgram(p);
  const u = {};
  return {
    p,
    u: n => u[n] ?? (u[n] = gl.getUniformLocation(p, n))
  };
}
const PVS = `attribute vec4 aP;attribute vec4 aC;attribute vec4 aD;attribute vec2 aE;   // aE = layer delay, place along the line   // aP = 4D place (px, 0..1 screen), target place; aC = 4D colour + rnd; aD = target colour + end
uniform vec2 uR,uP0,uLC,uLD;uniform vec3 uCh;uniform float uBo,uCv,uF,uB,uBs,uE,uEs,uPh,uMx,uA,uT,uSL;varying vec4 vC;
vec3 rel(vec2 q,float b){vec2 d=q-uP0;float r=length(d)+1e-3;float th=atan(r/uF);float c=cos(th);
 float c2=(c+b)/(1.+b*c);float t2=acos(clamp(c2,-1.,1.));float r2=uF*tan(min(t2,1.5));
 float g=1./sqrt(1.-b*b);float D=1./(g*(1.-b*c2));return vec3(uP0+d/r*r2,D);}
void main(){float tail=aD.w;vec2 q0=aP.xy*uR,q1=aP.zw*uR;vec3 col;vec2 p;
 if(uPh<.5){vec3 h=rel(q0,clamp(mix(uB,uBs,tail)+uBo,0.,.985));p=mix(h.xy,uP0,uCv*(1.-tail*.25));float D=rel(q0,uB).z;
  float tb=clamp((D-1.)/2.5,-1.,1.);vec3 c=aC.rgb;float l=dot(c,vec3(.33));
  c=tb>0.?mix(c,vec3(.6,.8,1.4)*l*1.6,tb):mix(c,vec3(1.4,.7,.5)*l,-tb);
  col=c*pow(clamp(D,0.,2.6),1.5)*uCh;}
 else{// leave the white line (each from its own place on it) and fly out to its place in Coming to Light; layers start one after another
  float er=(uE-aE.x*.12)/.22;float e0=clamp(er,0.,1.),e1=clamp(er-.1,0.,1.);
  float ea=1.-pow(2.,-9.*e0),eb=1.-pow(2.,-9.*e1);float e=mix(ea,eb,tail);
  vec2 st=uLC+uLD*(aE.y-.5)*2.*uSL;p=st+(q1-st)*e;col=aD.rgb*smoothstep(0.,.12,ea)*(1.+2.*(1.-ea))*uCh*(1.-smoothstep(1.,2.6,er));}
 float tw=.65+.35*sin(uT*(3.+aC.w*5.)+aC.w*40.);
 vC=vec4(col*uA*tw*(1.-tail*.85),1.);
 gl_Position=vec4(p/uR*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;}`;
const PFS = `precision mediump float;varying vec4 vC;void main(){gl_FragColor=vec4(vC.rgb,1.);}`;
const FVS = 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const FFS = `precision highp float;uniform vec2 uR,uC,uLC,uLD;uniform float uS,uAmp,uRg,uRr,uSeed,uFl,uSL,uSA,uT,uDpr;uniform vec2 uSP;
// the same gentle bend Coming to Light gives its line, so the two lie exactly on top of each other
float spine(float a,float t,float u){a/=u;return u*(.016*sin(a*1.9-t*.05)+.009*sin(a*4.7+t*.037+1.3)+.004*sin(a*11.-t*.09+.4)+.0018*sin(a*27.+t*.16+2.));}
float h1(float x){return fract(sin(x*127.1+uSeed*311.7)*43758.5453);}
void main(){vec2 fc=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y)/uDpr;vec2 d=fc-uC;float r=length(d)+1e-3;float a=atan(d.y,d.x);
 vec3 col=vec3(0.);
 // the point and its eight prism spikes (each colour a touch longer or shorter)
 for(int i=0;i<3;i++){float k=i==0?1.05:i==1?1.:.95;
  float g=exp(-pow(r/(uS*k),2.))*2.+uS*2./(r+uS*2.)*.35;
  float sp=exp(-r*abs(sin(4.*a))*.25/(.9*k))*exp(-r/(uS*22.*k))*1.1+exp(-r*abs(cos(4.*a))*.25/(.7*k))*exp(-r/(uS*9.*k))*.6;
  col[i]=g+sp;}
 col*=vec3(.9,.95,1.)*uAmp;
 // glitch ring: 48 arcs; each jumps to its own radius, some missing, some doubled; red outside, blue inside
 if(uRg>0.){float n=48.;float u=fract(a/6.28318+.5)*n;float id=floor(u+.6*sin(floor(u)*1.7+uSeed));
  float on=step(h1(id),.8),off=(h1(id+17.)-.5)*.32*uRr,db=step(h1(id+31.),.25),br=.6+.8*h1(id+53.);
  float rad=uRr+off,wd=uRr*.02+1.5;
  vec3 rg;rg.r=exp(-pow((r-rad-uRr*.014)/wd,2.));rg.g=exp(-pow((r-rad)/wd,2.));rg.b=exp(-pow((r-rad+uRr*.014)/wd,2.))*1.1;
  rg+=db*.6*vec3(exp(-pow((r-rad-uRr*.074)/wd,2.)),exp(-pow((r-rad-uRr*.06)/wd,2.)),exp(-pow((r-rad-uRr*.046)/wd,2.)));
  col+=rg*on*br*uRg*1.3;}
 // the white flash at top speed
 col+=vec3(1.)*exp(-pow(r/(max(uR.x,uR.y)/uDpr*.16),2.))*uFl*1.3;
 // the line lights up from the point both ways (blade with a soft glow and a bright tip)
 if(uSA>0.){vec2 dl=fc-uLC;float al=dot(dl,uLD),pd=dot(dl,vec2(-uLD.y,uLD.x));if(uSP.y>0.)pd-=.88*spine(al,uSP.x,uSP.y);float ap=abs(al);float ins=clamp(1.-(ap-uSL)/30.,0.,1.);
  col+=vec3(.9,.95,1.)*(exp(-pow(pd/2.,2.))*1.6+exp(-pow(pd/16.,2.))*.35)*ins*uSA;
  col+=vec3(.65,.82,1.)*exp(-(pow(ap-uSL,2.)+pd*pd)/(2.*14.*14.))*1.2*uSA*step(uSL,2000.);}
 gl_FragColor=vec4(col,1.);}`;
const PP = prog(PVS, PFS, ['aP', 'aC', 'aD', 'aE']),
  PF = prog(FVS, FFS, ['p']);
const QB = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, QB);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
let PB = null,
  NP = 0,
  kind = '';
function loadImg(s) {
  return new Promise(r => {
    const i = new Image();
    i.onload = () => r(i);
    i.onerror = () => r(null);
    i.src = s;
  });
}
function pix(img) {
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const g = c.getContext('2d');
  g.drawImage(img, 0, 0);
  return {
    w: img.width,
    h: img.height,
    d: g.getImageData(0, 0, img.width, img.height).data
  };
}
function sampler(P, gam) {
  const n = P.w * P.h,
    cdf = new Float32Array(n);
  let s = 0;
  for (let i = 0; i < n; i++) {
    const l = (P.d[i * 4] + P.d[i * 4 + 1] + P.d[i * 4 + 2]) / 765;
    s += Math.pow(l, gam);
    cdf[i] = s;
  }
  return () => {
    const t = Math.random() * s;
    let lo = 0,
      hi = n - 1;
    while (lo < hi) {
      const m = lo + hi >> 1;
      if (cdf[m] < t) lo = m + 1;else hi = m;
    }
    const x = lo % P.w,
      y = lo / P.w | 0;
    return [(x + Math.random()) / P.w, (y + Math.random()) / P.h, P.d[lo * 4] / 255, P.d[lo * 4 + 1] / 255, P.d[lo * 4 + 2] / 255];
  };
}
async function build() {
  const k = PORT() ? 'm' : 'd';
  if (k === kind) return;
  kind = k;
  const [a, b] = await Promise.all([loadImg(window.__u('s4_' + k + '.jpg')), loadImg(window.__u('su_' + k + '.jpg'))]);
  if (!a || !b) return;
  const A = pix(a),
    B = pix(b),
    sa = sampler(A, 2),
    sb = sampler(B, 1.6);
  const n0 = Math.round(k === 'm' ? 2200 : 4200),
    n1 = Math.round(n0 * .8);
  NP = n0 + n1;
  const f = new Float32Array(NP * 2 * 14);
  let o = 0;
  for (let i = 0; i < NP; i++) {
    let p;
    if (i < n0) p = sa();else {
      let x, y;
      do {
        x = (Math.random() - .5) * 4 + .5;
        y = (Math.random() - .5) * 4 + .5;
      } while (x > 0 && x < 1 && y > 0 && y < 1);
      const s = sa();
      p = [x, y, s[2], s[3], s[4]];
    }
    const t = sb(),
      bri = (.35 + .65 * Math.pow(Math.random(), 2)) * 1.3,
      rn = Math.random();
    const mx = Math.max(t[2], t[3], t[4]),
      mn = Math.min(t[2], t[3], t[4]),
      lum = (t[2] + t[3] + t[4]) / 3;
    const dly = mx - mn > .22 ? .7 + .3 * Math.random() : lum > .5 ? .2 * Math.random() : .35 + .3 * Math.random(),
      al = Math.random();
    for (let e = 0; e < 2; e++) {
      f.set([p[0], p[1], t[0], t[1], Math.min(1, p[2] * bri), Math.min(1, p[3] * bri), Math.min(1, p[4] * bri), rn, t[2] * 1.3, t[3] * 1.3, t[4] * 1.3, e, dly, al], o);
      o += 14;
    }
  }
  PB = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, PB);
  gl.bufferData(gl.ARRAY_BUFFER, f, gl.STATIC_DRAW);
}
window.addEventListener('resize', () => {
  size();
  build();
});
size();
build();
const post = (f, m) => {
  try {
    f.contentWindow.postMessage(m, '*');
  } catch (e) {}
};
const MK = {
  fd: '',
  up: ''
};
function msg(f, k, m) {
  const s = JSON.stringify(m);
  if (MK[k] === s) return;
  MK[k] = s;
  post(f, Object.assign({
    [k]: 1
  }, m));
}
fdF.addEventListener('load', () => {
  MK.fd = '';
});
let upReady = 0;
upF.addEventListener('load', () => {
  MK.up = '';
  upReady = window.performance.now();
});
function lineC() {
  try {
    const w = upF.contentWindow;
    if (w.__LC) return [w.__LC[0], w.__LC[1]];
  } catch (e) {}
  return PORT() ? [W * .5, H * .486] : [W * .516, H * .55];
}
function lineD() {
  try {
    const w = upF.contentWindow;
    if (w.__LD) return [w.__LD[0], w.__LD[1]];
  } catch (e) {}
  return PORT() ? (Q.get('pl') || 'b') == 'c' ? [.997, -.077] : [.04, .999] : [-.215, .977];
}
const point4D = () => PORT() ? [W * .5, H * .5] : [W * .5, H * .506];
const A1 = .25,
  TF = 3.2,
  TB = 1.8;
let mode = 'fd',
  P = 0,
  Pt = 0,
  U = 0,
  dir = 0;
function startRun(d) {
  mode = 'run';
  dir = d;
  hint.style.opacity = 0;
  upF.style.pointerEvents = 'none';
}
function fwd(dl) {
  if (mode === 'fd') {
    Pt = clamp(Pt + dl, 0, 1);
  } else if (mode === 'up' && dl < -.02) startRun(-1);
}
window.addEventListener('wheel', e => {
  if (document.getElementById('pv').classList.contains('on')) return;
  fwd(e.deltaY * .0011);
}, {
  passive: true
});
let ty = null;
window.addEventListener('touchstart', e => {
  ty = e.touches[0].clientY;
}, {
  passive: true
});
window.addEventListener('touchmove', e => {
  if (ty == null) return;
  const y = e.touches[0].clientY;
  fwd((y - ty) * .0032);
  ty = y;
}, {
  passive: true
});
window.addEventListener('touchend', () => {
  ty = null;
}, {
  passive: true
});
window.addEventListener('keydown', e => {
  if (e.key === 'ArrowDown' || e.key === ' ') fwd(.12);
  if (e.key === 'ArrowUp') fwd(-.12);
});
window.addEventListener('message', e => {
  const m = e.data;
  if (!m || e.source !== upF.contentWindow) return;
  if ('upw' in m) fwd(m.upw * .0011);
  if ('upt' in m) fwd(m.upt * .0032);
  if (m.upk === 'ArrowUp') fwd(-.12);
});
let last = window.performance.now(),
  seed = 0,
  seedT = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  const T = now / 1000;
  if (mode === 'fd') {
    if (window.__back && P < .02) {
      window.__back = 0;
      window.parent.postMessage(Object.assign({
        bl: 1
      }, {
        done: -1
      }), '*');
    }
    P += (Pt - P) * Math.min(1, dt * 6);
    U = A1 * P;
    if (Pt >= 1 && P > .97) startRun(1);
  }
  if (mode === 'run') {
    U += dir * dt * (1 - A1) / (dir > 0 ? TF : TB);
    if (dir > 0 && U >= 1) {
      U = 1;
      window.parent.postMessage(Object.assign({
        bl: 1
      }, {
        done: 1
      }), '*');
      mode = 'up';
      upF.style.pointerEvents = 'auto';
    }
    if (dir < 0 && U <= A1) {
      U = A1;
      mode = 'fd';
      P = .92;
      Pt = 0;
      window.__back = 1;
    }
  }
  const shk = sm(.12, .48, U) * (1 - sm(.52, .57, U));
  const glv = shk * (.45 + .55 * (Math.random() < .25 ? 1 : 0));
  msg(fdF, 'fd', {
    tw: 0,
    sw: 0,
    pz: U > .56,
    pr: +(1.45 * sm(.1, .5, U)).toFixed(3),
    tws: +(1.9 * sm(.2, .55, U)).toFixed(3),
    gl: +glv.toFixed(3)
  });
  {
    const a = Math.max(W, H) * .006 * shk * shk;
    document.getElementById('st').style.transform = a > .05 ? `translate(${((Math.random() - .5) * a).toFixed(2)}px,${((Math.random() - .5) * a).toFixed(2)}px) rotate(${((Math.random() - .5) * .25 * shk).toFixed(3)}deg) scale(${1 + .012 * shk})` : '';
  }
  fdF.style.opacity = U > .56 ? 0 : (1 - .35 * sm(.02, .25, U)) * (1 - sm(.4, .55, U));
  const upLive = U > .5 || mode === 'up' || upReady && now - upReady < 1800;
  msg(upF, 'up', {
    tw: 0,
    sw: 0,
    pz: !upLive,
    tx: +sm(.93, 1, U).toFixed(3)
  });
  upF.style.opacity = sm(.6, .84, U);
  {
    const bl = 16 * (1 - sm(.64, .9, U));
    upF.style.filter = U > .5 && bl > .2 ? `blur(${bl.toFixed(1)}px)` : '';
  }
  const b = U < A1 ? .35 * sm(0, A1, U) : lerp(.35, .97, Math.pow(clamp((U - A1) / (.55 - A1), 0, 1), 1.6));
  const bs = Math.max(0, b - (.15 + .2 * b));
  const ph = U < .57 ? 0 : 1;
  const e = clamp((U - .57) / .43, 0, 1),
    es = e;
  const [px, py] = point4D(),
    [lx, ly] = lineC(),
    [dx, dy] = lineD();
  const mv = sm(.4, .56, U);
  const cx = lerp(px, lx, mv),
    cy = lerp(py, ly, mv);
  if (T - seedT > .07) {
    seedT = T;
    seed = Math.random() * 100;
  }
  const S = Math.max(W, H);
  gl.viewport(0, 0, cv.width, cv.height);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const pa = sm(.03, .25, U) * (ph ? 1 - sm(.9, 1, U) : 1);
  if (PB && pa > .001) {
    gl.useProgram(PP.p);
    const u = PP.u;
    gl.bindBuffer(gl.ARRAY_BUFFER, PB);
    gl.enableVertexAttribArray(0);
    gl.enableVertexAttribArray(1);
    gl.enableVertexAttribArray(2);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 56, 0);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 56, 16);
    gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 56, 32);
    gl.vertexAttribPointer(3, 2, gl.FLOAT, false, 56, 48);
    gl.uniform2f(u('uR'), W, H);
    gl.uniform2f(u('uP0'), cx, cy);
    gl.uniform2f(u('uLD'), dx, dy);
    gl.uniform1f(u('uSL'), Math.min(S * 1.3 * eo((U - .55) / .2), Math.hypot(W, H) * .5));
    gl.uniform2f(u('uLC'), lx, ly);
    gl.uniform1f(u('uF'), Math.min(W, H) * .55);
    gl.uniform1f(u('uB'), b);
    gl.uniform1f(u('uBs'), bs);
    gl.uniform1f(u('uE'), e);
    gl.uniform1f(u('uEs'), es);
    gl.uniform1f(u('uPh'), ph);
    gl.uniform1f(u('uMx'), sm(.58, .8, U));
    gl.uniform1f(u('uA'), pa * (ph ? 1.1 : .75 * (1 - .75 * sm(.46, .56, U))));
    gl.uniform1f(u('uT'), T);
    const dsp = ph ? 0 : .085 * sm(.1, .42, U) * (1 - sm(.5, .56, U));
    [[1, 0, 0, -dsp], [0, 1, 0, 0], [0, 0, 1, dsp]].forEach(c => {
      gl.uniform3f(u('uCh'), c[0], c[1], c[2]);
      gl.uniform1f(u('uBo'), c[3]);
      gl.uniform1f(u('uCv'), Math.pow(sm(.49, .57, U), .7));
      gl.drawArrays(gl.LINES, 0, NP * 2);
    });
    gl.disableVertexAttribArray(1);
    gl.disableVertexAttribArray(2);
    gl.disableVertexAttribArray(3);
  }
  {
    gl.useProgram(PF.p);
    const u = PF.u;
    gl.bindBuffer(gl.ARRAY_BUFFER, QB);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const amp = (.35 + 1.6 * sm(.1, .55, U)) * (1 - .8 * sm(.58, .68, U)) * (1 - sm(.75, .88, U));
    gl.uniform2f(u('uR'), cv.width, cv.height);
    gl.uniform1f(u('uDpr'), DPR);
    gl.uniform2f(u('uC'), cx, cy);
    gl.uniform2f(u('uLC'), lx, ly);
    gl.uniform2f(u('uLD'), dx, dy);
    gl.uniform1f(u('uS'), S * (.0018 + .012 * Math.pow(b, 3)));
    gl.uniform1f(u('uAmp'), amp);
    gl.uniform1f(u('uRg'), 0);
    gl.uniform1f(u('uRr'), S * (.03 + .12 * Math.pow(b, 4)) + S * .08 * sm(.55, .68, U));
    gl.uniform1f(u('uSeed'), seed);
    gl.uniform1f(u('uFl'), 0);
    gl.uniform1f(u('uSL'), S * 1.3 * eo((U - .55) / .2));
    {
      let sp = [0, 0];
      try {
        const w = upF.contentWindow;
        if (w.__SP) sp = w.__SP;
      } catch (e) {}
      gl.uniform2f(u('uSP'), sp[0], sp[1]);
    }
    gl.uniform1f(u('uSA'), sm(.53, .57, U) * (1 - sm(.9, 1, U)));
    gl.uniform1f(u('uT'), T);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  hint.style.opacity = mode === 'fd' && P < .03 ? 1 : 0;
  window.__rp = mode === 'fd' ? .3 * P : mode === 'run' ? .3 + .7 * Math.max(0, Math.min(1, (U - A1) / (1 - A1))) : 1;
  window.requestAnimationFrame(frame);
}
window.__seg = {
  start() {
    mode = 'fd';
    P = Pt = 0;
    U = 0;
    dir = 0;
    window.__back = 0;
    upF.style.pointerEvents = 'none';
  },
  back() {
    U = 1;
    startRun(-1);
  },
  auto() {
    if (mode === 'fd') Pt = 1;
  }
};
if (Q.has('u')) {
  mode = 'freeze';
  U = +Q.get('u');
}
window.requestAnimationFrame(frame);
window.__def({ size: () => size, sh: () => sh, prog: () => prog, loadImg: () => loadImg, pix: () => pix, sampler: () => sampler, build: () => build, msg: () => msg, lineC: () => lineC, lineD: () => lineD, startRun: () => startRun, fwd: () => fwd, frame: () => frame });
  },
});
