GaonEvent.page("B/sea", {
  uses: [],
  flip: false,
  lang: "ko",
  htmlClass: "",
  body: {},
  css: `
:root{--bg:#02040a;--fg:#e8edf2;--mut:#8a96a3;--pill:rgba(10,18,28,.55);--pillOn:rgba(120,170,230,.22);--line:rgba(160,190,220,.22)}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]){--bg:#02040a;--fg:#e8edf2;--mut:#8a96a3}}
:root[data-theme="dark"]{--bg:#02040a;--fg:#e8edf2;--mut:#8a96a3}
html,body{margin:0;height:100%;overflow:hidden;background:var(--bg);color:var(--fg);font:13px/1.5 -apple-system,"GAON Event Sans",sans-serif}
canvas{position:fixed;inset:0;width:100%;height:100%;display:block;pointer-events:none}
#vig,#grain{inset:0}
#gl{background:#000}
#cW,#cM,#cS,#cN{display:none}
#vig,#grain{position:fixed;inset:0;pointer-events:none;opacity:0;transition:opacity 1.2s}
#vig{background:radial-gradient(ellipse 75% 70% at 50% 47%,rgba(0,0,0,0) 55%,rgba(0,0,0,.28) 80%,rgba(0,0,0,.62) 100%)}
#grain{inset:-64px;mix-blend-mode:overlay;will-change:transform}
body.lite #grain{display:none}

#stage{position:fixed;inset:0;overflow:hidden}
#stage canvas,#stage #vig{position:absolute}
#stage #grain{position:absolute}
body.pv{background:#05080d}
body.pv #stage{inset:auto;left:var(--bx);top:var(--by);width:var(--bw);height:var(--bh);border-radius:38px;box-shadow:0 0 0 1px rgba(160,190,220,.25),0 0 0 9px #0b0f15,0 0 0 10px rgba(160,190,220,.18),0 30px 80px rgba(0,0,0,.6)}
body.cine #vig{opacity:1}
#hint{position:fixed;left:16px;bottom:14px;color:var(--mut);letter-spacing:.04em;transition:opacity 1.5s;pointer-events:none}
#ab{position:fixed;top:14px;right:16px;display:flex;gap:2px;padding:3px;border-radius:999px;background:var(--pill);border:1px solid var(--line);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);z-index:5}
#ab button{appearance:none;border:0;background:transparent;color:var(--mut);font:inherit;letter-spacing:.06em;padding:6px 14px;border-radius:999px;cursor:pointer;min-height:32px}
#ab button.on{background:var(--pillOn);color:var(--fg)}
#ab button:focus-visible{outline:1px solid var(--fg)}
#load{position:fixed;inset:0;display:grid;place-items:center;color:var(--mut);letter-spacing:.2em;transition:opacity 1s;pointer-events:none}
body.emb #ab,body.emb #hint,body.emb #load{display:none!important}
#heatW{position:fixed;inset:0;background:#fffbf7;opacity:0;pointer-events:none;z-index:99}
`,
  html: `<div id="stage">
<canvas id="gl"></canvas>
<canvas id="cF"></canvas>
<canvas id="cW"></canvas>
<canvas id="cM"></canvas>
<canvas id="cS"></canvas>
<canvas id="cN"></canvas>
<canvas id="c3"></canvas>
<canvas id="cT"></canvas>
<div id="vig"></div><div id="grain"></div>
</div>
<div id="ab" role="group" aria-label=""><button id="bA" class="on">A </button><button id="bB">B </button><button id="bP" title=""></button></div>
<div id="hint"></div>
<div id="load">LOADING</div><div id="heatW"></div>
<script id="s14vs" type="x-shader">attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}</script>
<script id="s14A" type="x-shader">#define FOGI 1.0
#define FOGK 0.055
#define KDF 1.6
#define SNR 0.56
#define SNW 0.22
#define SNWV 0.1
#define TIR 0.35
#define SNF 0.38
#define CAMH 1.0
#define CEIL 2.4
#define CSC2 1.4
#define FLD 0.42
#define SND 0.38
#define REFI 1.0
#define SUNK 0.4
#define SPK2 0.6
#define RAYK 2.6
#define ARW 1.5866
#define ARG 0.8
#define ARTH -0.75
#define SNK 1.0
#define CANG 1.25
#define RPF 1.4
#define GLW 0.16
#define GLK 0.9
#define GLP 9.0
#define GLI 0.45
#define GLT 1.6
#define SBST 0.25
#define WOB 0.012
#define SHO 0.12
#define SH0 0.3
#define SH1 2.6
#define EXT2 0.45
#define SHAJ 0.0
#define FGON 0.0
#define GDS 0.012
#define BKC 0.07
#define BKI 0.55
#define TNT 0.6
#define SCHON 0.0
#define WHON 0.0
#define SND3 0.8
#define SNMX 9.0
#define SNB 0.03
#define SNC 0.32
#define SNT 0.6
#define SNI3 1.0
#define FLT 0.9
#define FLI 0.8
#define SFE 9.0
#define SHN 0.35
#define FFE 13.0
#define OBK 1.1
#define OBI 0.4
#define OBF 0.25
#define BSP 0.07
#define BSZ 5.0
#define BBI 0.9
#define BRI 0.5
#define RZ0 2.0
#define RZS 6.0
#define RGAP 4.2
#define RH0 2.2
#define RRIM 1.8
#define RKA 1.0
#define BUBON 0.0
#define RKON 0.0
#define NRON 0.0
#define VLON 1.0
#define VLT 0.5
#define VLM 0.55
#define VLK 1.2
#define VLB0 0.05
#define VLB1 0.45
#define VLT0 0.55
#define VLT1 0.98
#define VLR 0.6
#define VLT2 0.2
#define VLW 1.2
#define GSP 0.5
#define GFS 1.0
#define GFW 0.055
#define GFI 2.6
#define VGF 0.25
#define VGR 0.3
#define VGK 1.0
#define VGS 0.7
#define VLAX 0.75
#define NRZ0 2.5
#define NRZS 3.0
#define NRZQ 0.8
#define NRB 0.02
#define NRA 0.92
#define NRC 0.085
#define NRI 7.0
#define NRG 4.0
#define FGV 0.0
#define RIMK 0.8
#define AOK 0.18
#define RIMC vec3(.55,.95,1.)
#define OBC vec3(.03,.42,.58)
#define ARR vec4(0.00049,0.16455,0.37061,0.39746)
#define VEI 0.55
#define SAT0 0.08
#define SATR 0.3
#define SPC 0.05
#define SPR 0.42
#define SPD 0.3
#define SPP 8.0
#define SPS 0.011
#define SPI 0.75
#define RN1 11.0
#define RP1 4.0
#define RN2 27.0
#define RAY2 0.35
#define RSWY 1.0
#define RPU 1.0
#define RAYJ 1.15
#define WI 2.2
#define WT0 0.3
#define WT1 0.35
#define FOGW 0.07
#define SA0 0.35
#define SA1 0.9
#define SFB 1.0
#define SFK 1.6
#define FLB2 0.12
#define SNI 1.0
#define KF 0.9
#define KC 0.45
#define CRI 1.35
#define BGI 1.0
#define BGF 0.55
#define WCOL vec3(.02,.15,.23)
#define SAND vec3(.78,.67,.5)
#define GN 5
#define GPER 7.0
#define GENV 3.0
#define GY0 0.5
#define GY1 0.92
#define GSZ 0.03
#define GI2 1.0
#define TYD 1.0
#define TYW 0.012
#define TYS 0.025
#define TYL 0.7
#define TYI 0.4
#define TYC 0.55
#define HZI 2.5
#define HZB 0.25
#define HZT 0.3
#define CF0 0.12
#define CF1 0.6
#define FH 0.22
#define BLU 0.0
#define HZC vec3(.02,.042,.06)
#define AQC vec3(.14,1.3,1.5)
#define AQB vec3(.0,.03,.06)
#define PSL 0.5
#define PBZ 0.1
#define PRF 0.5
#define PRK 10.0
#define PRI 2.2
#define PSH 0.15
#define PGD 0.6
#define PGL 0.
#define PSUN 1.2
#define uTs (uTime*PSL)
#define MBK 0.35
#define MGL 1.8
#define ME0 0.55
#define ME1 1.4
#define MFG 0.15
#define MZ0 3.0
#define MPK 0.85
#define MRY 0.95
#define MSC 0.09
#define MST 0.84
#define MSI 0.
#define MSL 0.26
#define TFG 3000.
#define TFS 1.65
#define TFH 1.
#define TFB 1.4
#define FLB 0.15
#define FLK 3.2
#define PLK 0.
#define WRP 1.6
#define DUN 2.2
#define RIP 0.08
#define BLK 0.65
#define DSP 0.085
#define FAN 0.48
#define EXT 0.65
#define RAYI 1.65
#define FLZ 1.15
#define FOC 2.8
#define CSC 1.8
#define CCA 2.2
#define POOL 0.08
#define CAI 3.2
#define FOG 0.06
#define SUNY 0.17
#define FLY 0.52
#define SUNI 1.35
#define EMI 2.0
#define RK 1.6
#define NL 0.18
#define RSW 0.4
#define RL2 0.9
#define RI2 2.2
#define ORL 1.2
#define ORB 0.95
#define HZ 0.9
#define SCL 2.0
#define ZB 0.42
#define ZF2 2.7
#define LB 1.1
#define LC 3.8
#define DG 0.
#define FF1 12.0
#define FF2 2.5
#define GC1 vec3(1.,.82,.75)
#define GC2 vec3(.85,.95,1.)
#define BC1 vec3(.015,.025,.04)
#define BC2 vec3(.03,.055,.08)
#define OC3 vec3(1.)
#define SX 1.7
#define SY 1.6
#define WA 1.85
#define NC 17.
#define KL 18.
#define BODY .12
#define LINE 2.4
#define GD 120.
#define GT .8
#define SPK 1.
#define GK .85
#define CK 16.
#define CA .25
#define FQ 2.3
#define GP 180.
#define GI 2.2
#define RT -.1
#define RD .9
#define RL .32
#define RW .3
#define RS .3
#define RI 2.2
#define RG .3
#define TW .28
#define DE .095
#define DL .14
#define HC .055
#define HT .85
#define HL .12
#define HI 1.
#define YP .35
#define BC .008
#define BP .14
#define BS .42
#define BI 0.
#define BM .9
#define FB 1.8
#define SG .36
#define FZ 45.
#define H1 1.
#define H2 1.75
#define SH .75
#define OI 0.
#define LT vec3(1.,.92,.85)
#define FA .08
#define OD0 0.
#define OD1 0.
#define OB 0.
#define OP 1.35
#define IQ .75
#define IG 2.6
#define IK 1.8
#define IH 3.6
#define IR 2.8
#define PC .38
#define FR .92
#define ST 1.15
#define ZF .65
#define FS 4.5
#define FP 2.4
#define FK 1.25
#define FEw 55.
#define FEI .65
#define GA 1.75
#define GB 1.35
#define GW 22.
#define GL .85
#define VX 34.
#define VY 2.5
#define VP 3.5
#define VK .45
#define RM .65
#define PX 0.
#define PY .055
#define PA .35
#define PB .12
precision highp float;
uniform vec3 uMouse;
uniform float uVgY;uniform vec2 uRes;uniform float uTime,uMono;uniform vec3 uOrbP;uniform sampler2D uVid;uniform float uVA,uLay,uHZ,uTF,uM;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec2 seaVor(vec2 p,float t){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+17.3));
    o=.5+.42*sin(t*(.6+.5*o.yx)+6.2832*o);float dd=length(g+o-f);if(dd<d1){d2=d1;d1=dd;}else if(dd<d2)d2=dd;}
  return vec2(d1,d2);}
float swH1(float x){return fract(sin(x*127.1+.3)*43758.5453);}
float swN2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float swF3(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
float swF5(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
vec3 swFilm(float d,float ci){float ct=sqrt(max(1.-(1.-ci*ci)/1.77,0.));return .5-.5*cos(12.566*1.33*d*ct/vec3(650.,530.,450.));}
float swTF1(float d,float ct,float l){return .5-.5*cos(12.566*1.33*d*ct/l);}
vec3 swThin(float d,float ci){float ct=sqrt(max(1.-(1.-ci*ci)/1.77,0.));
  vec3 c=vec3(swTF1(d,ct,595.)+swTF1(d,ct,625.)+swTF1(d,ct,655.),swTF1(d,ct,505.)+swTF1(d,ct,535.)+swTF1(d,ct,565.),
    swTF1(d,ct,425.)+swTF1(d,ct,455.)+swTF1(d,ct,485.))/3.;
  float m=dot(c,vec3(.333));return clamp(mix(vec3(m),c,TFS),0.,1.2);}
vec3 swHolo(float t){t=fract(t)*6.;
  vec3 c0=vec3(0.,.92,1.),c1=vec3(1.,.88,.05),c2=vec3(1.,.32,.02),c3=vec3(1.,.08,.65),c4=vec3(.45,.1,1.),c5=vec3(.02,.42,1.);
  float f=fract(t);f=f*f*(3.-2.*f);
  return t<1.?mix(c0,c1,f):t<2.?mix(c1,c2,f):t<3.?mix(c2,c3,f):t<4.?mix(c3,c4,f):t<5.?mix(c4,c5,f):mix(c5,c0,f);}
vec3 swOilPal(float t){t=fract(t)*6.;
  vec3 c0=vec3(.05,.45,1.),c1=vec3(.55,.15,1.),c2=vec3(1.,.18,.62),c3=vec3(1.,.45,.08),c4=vec3(1.,.92,.35),c5=vec3(.0,.88,.95);
  float f=fract(t);f=f*f*(3.-2.*f);
  return t<1.?mix(c0,c1,f):t<2.?mix(c1,c2,f):t<3.?mix(c2,c3,f):t<4.?mix(c3,c4,f):t<5.?mix(c4,c5,f):mix(c5,c0,f);}
vec3 swSpec(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}
float swGlit(vec2 q,float dens,float th){vec2 g=q*dens,i=floor(g),f=fract(g)-.5;float h=h21(i);
  vec2 o=f-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.5;float tw=.5+.5*sin(uTime*(1.4+3.5*h21(i+1.9))+h*50.);
  float st=exp(-abs(o.x)*75.)*exp(-abs(o.y)*6.)+exp(-abs(o.y)*75.)*exp(-abs(o.x)*6.);
  return step(th,h)*(exp(-dot(o,o)*160.)*2.8+st*.65)*tw*tw;}
vec3 oSpark(vec2 q,float dens,float m,float sd){
  vec2 g=q*dens,i=floor(g),f=fract(g)-.5;float h=h21(i+sd);
  vec2 o=f-(vec2(h21(i+3.1+sd),h21(i+7.7+sd))-.5)*.6;
  float on=step(1.-clamp(m,0.,1.)*PGD,h21(i+5.5+sd));
  float fl=pow(.5+.5*sin(uTime*(1.2+2.6*h21(i+1.9+sd))+h*60.),12.);
  float st=exp(-abs(o.x)*90.)*exp(-abs(o.y)*9.)+exp(-abs(o.y)*90.)*exp(-abs(o.x)*9.);
  return mix(vec3(1.,.97,.92),vec3(1.,.84,.6),h21(i+9.1+sd))*(exp(-dot(o,o)*90.)*2.5+st*.35)*fl*on;}
vec3 swFold(vec2 P,float k,float ew,out float F){
  vec2 w=vec2(swF3(P*.6+vec2(0.,uTime*.03)),swF3(P*.6+vec2(5.2,-uTime*.025)));
  F=swF3(P*.5+w);
  vec2 cp=P+w*2.2;
  vec2 v1=seaVor(cp+vec2(ew,0.),uTime*.25),v2=seaVor(cp,uTime*.25),v3=seaVor(cp-vec2(ew,0.),uTime*.25);
  return vec3(exp(-(v1.y-v1.x)*k),exp(-(v2.y-v2.x)*k),exp(-(v3.y-v3.x)*k));}
vec3 swOil(vec2 P,float ci,float cov){
  float pt=smoothstep(cov,cov+.12,swF3(P*.5+vec2(9.,uTime*.01)));
  return swFilm(320.+520.*swF3(P*1.3+vec2(uTime*.02,0.)),ci)*pt;}
vec3 swBokeh(vec2 q,float cell,float pr,float sz){
  vec2 g=q/cell,i=floor(g),f=fract(g);float h=h21(i+.3);
  float on=step(1.-pr,h);
  vec2 o=f-.5-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.5;float rr=length(o);
  float R=min(sz*(.35+.45*h21(i+5.5)),.14);
  float tw=.25+.75*pow(.5+.5*sin(uTime*(2.2+5.*h21(i+1.9))+h*70.),4.);
  float st=exp(-abs(o.x)*42.)*exp(-abs(o.y)*5.)+exp(-abs(o.y)*42.)*exp(-abs(o.x)*5.);
  float disc=exp(-rr*rr/(R*R*.05))*2.4+exp(-rr/(R*.45))*.25+st*.55;
  vec3 col=mix(GC1,swOilPal(h*3.+uTime*.08),.45);
  return col*disc*tw*on*smoothstep(.5,.38,max(abs(f.x-.5),abs(f.y-.5)));}
vec2 swFacet(vec2 p){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;vec2 id=vec2(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+17.3));
    float dd=length(g+o-f);if(dd<d1){d2=d1;d1=dd;id=i+g;}else if(dd<d2)d2=dd;}
  return vec2(h21(id+4.2),d2-d1);}
float swRid(vec2 p){float v=0.,a=.5,w=1.;
  for(int i=0;i<5;i++){float n=1.-abs(swN2(p)*2.-1.);n*=n;v+=a*n*w;w=clamp(n*1.6,0.,1.);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}
  return v;}
vec3 swBokehG(vec2 q,float cell,float pr,float sz,float bl){
  vec2 g=q/cell,i=floor(g),f=fract(g);float h=h21(i+.3);
  float on=step(1.-pr,h);
  vec2 o=f-.5-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.5;float rr=length(o);
  float R=min(sz*(.35+.45*h21(i+5.5)),.15);
  float tw=.25+.75*pow(.5+.5*sin(uTime*(2.2+5.*h21(i+1.9))+h*70.),4.);
  float st=exp(-abs(o.x)*42.)*exp(-abs(o.y)*5.)+exp(-abs(o.y)*42.)*exp(-abs(o.x)*5.);
  float sharp=exp(-rr*rr/(R*R*.05))*2.2+exp(-rr/(R*.45))*.25+st*.5;
  float bokehDisc=smoothstep(R*1.1,R*.5,rr)*.55+smoothstep(R*.65,R*.95,rr)*smoothstep(R*1.1,R*.9,rr)*.35;
  float disc=mix(sharp, bokehDisc, clamp(bl*.8,0.,1.));
  vec3 col=mix(GC1,swOilPal(h*3.+uTime*.08),.55);
  return col*disc*tw*on*smoothstep(.5,.38,max(abs(f.x-.5),abs(f.y-.5)));}
#undef MBK
#define MBK 0.38333
#undef MGL
#define MGL 1.6167
#undef ME0
#define ME0 0.51667
#undef ME1
#define ME1 1.45
#undef MFG
#define MFG 0.16
#undef MZ0
#define MZ0 3.
#undef MPK
#define MPK 0.85
#undef MRY
#define MRY 0.87333
#undef MSC
#define MSC 0.091667
#undef MST
#define MST 0.855
#undef MSL
#define MSL 0.25333
#undef TFG
#define TFG 3000.
#undef TFS
#define TFS 1.65
#undef TFH
#define TFH 1.
#undef TFB
#define TFB 1.35
#undef FLB
#define FLB 0.13333
#undef FLK
#define FLK 2.9333
#undef WRP
#define WRP 1.6
#undef DUN
#define DUN 2.2
#undef RIP
#define RIP 0.08
#undef BLK
#define BLK 0.81667
#undef DSP
#define DSP 0.085
#undef FAN
#define FAN 0.47333
#undef EXT
#define EXT 0.67333
#undef RAYI
#define RAYI 1.4833
#undef FLZ
#define FLZ 1.15
#undef FOC
#define FOC 2.8
#undef CSC
#define CSC 1.8
#undef CCA
#define CCA 2.2
#undef POOL
#define POOL 0.08
#undef CAI
#define CAI 2.85
#undef FOG
#define FOG 0.063333
#undef SUNY
#define SUNY 0.17
#undef FLY
#define FLY 0.52
#undef SUNI
#define SUNI 1.0833
#undef EMI
#define EMI 2.1
#undef RK
#define RK 1.6
#undef NL
#define NL 0.18
#undef RSW
#define RSW 0.4
#undef RL2
#define RL2 0.9
#undef RI2
#define RI2 2.2
#undef ORL
#define ORL 1.2833
#undef ORB
#define ORB 1.04
#undef HZ
#define HZ 0.9
#undef SCL
#define SCL 2.
#undef ZB
#define ZB 0.41333
#undef ZF2
#define ZF2 2.7
#undef LB
#define LB 0.98333
#undef LC
#define LC 3.15
#undef FF1
#define FF1 12.
#undef FF2
#define FF2 2.5
#undef GC1
#define GC1 vec3(1.,0.82,0.75)
#undef GC2
#define GC2 vec3(0.85,0.95,1.)
#undef BC1
#define BC1 vec3(0.014,0.024,0.038667)
#undef BC2
#define BC2 vec3(0.028,0.052667,0.077333)
#undef OC3
#define OC3 vec3(1.)
#undef SX
#define SX 2.4333
#undef SY
#define SY 2.3
#undef WA
#define WA 1.85
#undef NC
#define NC 22.333
#undef KL
#define KL 18.667
#undef BODY
#define BODY 0.11333
#undef LINE
#define LINE 2.15
#undef GD
#define GD 120.
#undef GT
#define GT 0.8
#undef SPK
#define SPK 1.
#undef GK
#define GK 0.85
#undef CK
#define CK 16.667
#undef CA
#define CA 0.23333
#undef FQ
#define FQ 2.9667
#undef GP
#define GP 193.33
#undef GI
#define GI 1.9667
#undef RT
#define RT -0.1
#undef RD
#define RD 0.9
#undef RL
#define RL 0.32
#undef RW
#define RW 0.3
#undef RS
#define RS 0.3
#undef RI
#define RI 2.2
#undef RG
#define RG 0.3
#undef TW
#define TW 0.27333
#undef DE
#define DE 0.095
#undef DL
#define DL 0.14
#undef HC
#define HC 0.055
#undef HT
#define HT 0.85
#undef HL
#define HL 0.12
#undef HI
#define HI 1.
#undef YP
#define YP 0.35
#undef BC
#define BC 0.0081667
#undef BP
#define BP 0.13667
#undef BS
#define BS 0.44
#undef BM
#define BM 0.89333
#undef FB
#define FB 1.9333
#undef SG
#define SG 0.36
#undef FZ
#define FZ 45.
#undef H1
#define H1 1.
#undef H2
#define H2 1.75
#undef SH
#define SH 0.76
#undef OI
#define OI 0.
#undef LT
#define LT vec3(1.,0.92,0.85)
#undef FA
#define FA 0.08
#undef OD0
#define OD0 0.
#undef OD1
#define OD1 0.
#undef OB
#define OB 0.
#undef OP
#define OP 1.35
#undef IQ
#define IQ 0.75
#undef IG
#define IG 2.6
#undef IK
#define IK 1.8
#undef IH
#define IH 3.6
#undef IR
#define IR 2.5667
#undef PC
#define PC 0.38667
#undef FR
#define FR 0.92667
#undef ST
#define ST 1.15
#undef ZF
#define ZF 0.65
#undef FS
#define FS 4.5
#undef FP
#define FP 2.4333
#undef FK
#define FK 1.2167
#undef FEw
#define FEw 56.
#undef FEI
#define FEI 0.60667
#undef GA
#define GA 1.75
#undef GB
#define GB 1.2933
#undef GW
#define GW 25.333
#undef GL
#define GL 0.70667
#undef VX
#define VX 44.333
#undef VY
#define VY 2.5
#undef VP
#define VP 3.5333
#undef VK
#define VK 0.44
#undef RM
#define RM 0.59333
#undef PX
#define PX 0.
#undef PY
#define PY 0.055
#undef PA
#define PA 0.35
#undef PB
#define PB 0.12
#undef PBZ
#define PBZ 0.4
#undef PRI
#define PRI 1.3333
#undef PSH
#define PSH 0.1
#undef PRF
#define PRF 0.4
#define MBL 0.3333
vec3 swSheet(vec2 q,vec2 S,float ys,float sc,float H,float sd0,out float a){
  a=0.;float sy=(q.y-ys)/sc;if(sy<=0.)return vec3(0.);
  float z=H/(sy+.006),fz=clamp(1.5/z,0.,1.);
  float bl=smoothstep(FB*1.6,FB*.55,z)*.82*MBL;
  vec2 Pw=vec2(q.x/sc*z,z);
  vec2 Pf=Pw*vec2(SX,SY/ST)+sd0*17.;
  vec2 w=vec2(swF3(Pf*.28+vec2(uTs*.045,0.)),swF3(Pf*.28+vec2(5.2,-uTs*.038))*ST)*WA;
  vec2 Ps=Pf+w+vec2(uTs*.04,-uTs*.14);
  vec2 w2=vec2(swF3(Ps*.6+vec2(1.3,uTs*.06)),swF3(Ps*.6+vec2(8.1,-uTs*.05))*ST)*1.35;
  vec2 Pm=Ps+w2;
  float F=mix(swF3(Pm*.65),swRid(Pm*.45),0.45),v=F*NC;
  vec2 Pq=Pm*FQ+vec2(uTs*TW,-uTs*TW*.6);
  float FF=swF3(Pq),ee=.016*FQ*(1.+bl*1.2);vec2 gF=vec2(swF3(Pq+vec2(ee,0.))-FF,swF3(Pq+vec2(0.,ee))-FF)/ee*FQ;
  vec3 nS=normalize(vec3(-gF*GK*(1.-.55*bl),1.));vec3 Ld=normalize(vec3(.2,.55,1.)),Dd=vec3(DE,DE*.55,-DE*.3);
  vec3 spc=max(vec3(dot(nS,normalize(Ld+Dd)),dot(nS,Ld),dot(nS,normalize(Ld-Dd))),0.);
  vec3 chromec=pow(spc,vec3(CK*(1.-.45*bl)));float chrome=chromec.g;vec3 glintc=pow(spc,vec3(GP*(1.-.55*bl)));
  float kl=KL*(1.-.5*bl);
  vec3 l1c=pow(1.-abs(sin(v+vec3(DL,0.,-DL)*(1.+1.3*bl))),vec3(kl));
  float l1=l1c.g,l2=pow(1.-abs(sin(v*2.7+1.)),22.*(1.-.5*bl));
  float hi=smoothstep(.34,.74,swF3(Pm*.38+vec2(3.,uTs*.04)));
  vec2 sd=(q-S)/sc;float cen=exp(-dot(sd*vec2(.45,1.1),sd*vec2(.45,1.1))*1.45);
  float sf=swF3(Pm*vec2(.22,.35)+w2*1.1+vec2(uTs*.03,sd0))+.07*(FF-.5)+.04*(l2-.3)+.07*cen;
  float eW=.01+.035*bl,sheet=smoothstep(SG-eW,SG+eW,sf),edge=smoothstep(SG-eW,SG+eW*2.5,sf);
  float rim=exp(-abs(sf-SG-eW*1.2)/(eW*.95));
  float lit=(.12+.9*smoothstep(.35,.70,swF3(Pm*vec2(.18,.32)+vec2(-uTs*.02,2.))))*(LB+LC*cen);
  vec2 fa=swFacet(Pm*vec2(FS,FS/ST)*.55+w2*.35);float face=pow(fa.x,FP);
  float fedge=exp(-fa.y*FEw*(1.-.4*bl));
  vec3 c=mix(BC1,BC2,cen)*BODY*(.05+.35*l2+.35*l1+FK*face)*(.2+.8*lit);
  c+=mix(vec3(.6,.85,1.),swHolo(fa.x*2.+F),0.65)*fedge*face*lit*FEI;
  float fe=smoothstep(.12,.55,l1)-smoothstep(.78,.99,l1);
  vec3 fc=swHolo(F*4.5+FF*1.8+q.x*1.2+uTs*.04);
  vec3 prismEdge=vec3(l1c.r,l1c.g*.85,l1c.b)*fc*2.1 + pow(fc,vec3(1.25))*fe*2.4;
  vec3 lineC=mix(LT*pow(l1c,vec3(1.8))*1.05, prismEdge, FR*smoothstep(.04,.35,fz));
  c+=lineC*(.25+.8*hi)*lit*LINE*(.35+.75*chrome);
  c+=mix(vec3(.8,.94,1.),vec3(1.,.96,.88),.6)*pow(1.-abs(sin(v)),GW)*lit*GL*(.25+.75*hi)*(1.-.65*bl);
  c+=chromec*swHolo(F*3.+spc.r*2.)*lit*CA*(.3+.7*hi)*1.5;
  c+=vec3(.65,.85,1.)*l2*hi*lit*.45;
  vec2 Pi=Pm*IQ+vec2(uTs*TW*1.2,uTs*TW*.4);
  float Fi=swF3(Pi),e2=.018;vec2 gi=vec2(swF3(Pi+vec2(e2,0.))-Fi,swF3(Pi+vec2(0.,e2))-Fi)/e2*IQ;
  vec3 ni=normalize(vec3(-(gi*IG+gF*GK*.6),1.));float si=max(dot(ni,Ld),0.),dev=1.-si;
  float lobe=exp(-dev*IK);
  vec3 iri=mix(vec3(1.),swHolo(dev*IH+Fi*.9+v*.04),smoothstep(.002,.024,dev));
  iri=pow(iri,vec3(OP));
  float zf=swF3(Pm*vec2(ZF,ZF*1.6)+vec2(9.,0.))*.65+swF3(Pm*vec2(ZF,ZF*1.6)*ZF2+vec2(2.,5.))*.35+.4*(l1+l2*.6)-.18;
  float zone=smoothstep(PC,PC+.18,zf*.65+ZB);
  float brk=.15+1.2*smoothstep(.22,.7,l1+l2*.7+chrome+.6*face);
  c+=iri*(lobe*.65+.35)*zone*brk*(1.-.5*smoothstep(.5,1.,lobe))*(.2+lit)*IR*(.12+1.1*fz)*(1.-.4*bl);
  if(uTF>.5){
    float dd=abs(sf-SG);
    float edgeMask=exp(-dd*40.)*smoothstep(.12,.48,l1+chrome+fedge);
    float d=280.+1800.*dd+160.*swF3(Pm*.5+uTs*.04);
    vec3 film=swHolo(2.*1.33*d/550.);
    c+=film*edgeMask*lit*TFB*0.75;
  }
  c+=MGL*GC1*glintc*lit*GI*(.3+2.0*cen)*(1.-.5*bl);
  float bm=clamp(lit*BM*(.3+.7*smoothstep(.2,.58,l1+chrome))*(.6+.6*smoothstep(1.2,4.5,z)),0.,1.);
  float cz=BC*(1.-.25*sd0),zr=clamp(2.8/z,.25,1.25);
  c+=MBK*swBokehG(q,cz,bm*BP,BS*zr*(1.+1.1*bl),bl)*BI+swBokehG(q+.0137,cz*1.7,bm*BP*.5,BS*zr*(1.+1.2*bl),bl)*BI*1.2;
  c*=FA+(1.-FA)*smoothstep(FF1,FF2,z/H);
  float sx=q.x/sc*VX+w.x*.5+F*1.2,sv=sy*VY-uTs*.22;
  float th=swF3(vec2(sx,sv))*.65+swN2(vec2(sx*3.1,sv*.5+3.))*.35;
  float thr=pow(1.-abs(th*2.-1.),VP);
  c*=mix(1.,.45+1.3*thr,VK*smoothstep(.0,.5,fz+cen*.6)*(1.-.45*bl));
  c*=PBZ;c=pow(max(c,0.),vec3(GA))*GB;
  float rv=pow(1.-abs(sin(v*PRF)),PRK);
  float fl=smoothstep(.25,.95,spc.g);
  vec3 sky=mix(vec3(.5,.66,.82),vec3(1.,.86,.66),smoothstep(.2,.9,cen));
  c+=sky*(rv*(.2+.8*fl)*PRI+pow(spc.g,6.)*PSH)*(.25+.75*lit/(LB+LC))*(.35+.65*fz);
  float gx=q.x-S.x,gy=max(q.y-S.y,0.)+max(S.y-q.y,0.)*3.;
  float gp=exp(-gx*gx/(.004+.06*gy))*exp(-gy*2.2);
  c+=oSpark(q,170.,gp*(.4+.6*fl)*1.5,sd0*13.)*PGL;
  float shz=max(sheet,smoothstep(.25,.75,zone));
  c*=shz*(.25+.75*max(smoothstep(0.,.4,edge),zone));
  c+=mix(vec3(.8,.92,1.),swHolo(F*3.+uTs*.05),.5)*rim*lit*RM*(1.-.5*bl)*PBZ;
  c*=mix(1.,exp(-max(z/H-MZ0,0.)*MFG),uM);
  {float lu=dot(c,vec3(.3,.5,.2));float sat=mix(SAT0,1.,smoothstep(.0,SATR,cen));c=mix(vec3(lu)*vec3(.9,.96,1.06),c,sat);}
  a=shz*smoothstep(0.,.018,sy)*(1.-smoothstep(FZ*.6,FZ,z/H));
  return c;}
vec3 swSurfD(vec2 q,vec2 S,float ys,float sc,out float a){
  float a1,a2;vec3 c2=swSheet(q,S,ys,sc,H2,1.,a2);
  vec3 c1=swSheet(q,S,ys,sc,H1,0.,a1);
  vec3 c=c2*a2*(1.-SH*smoothstep(0.,1.,a1));
  c=c*(1.-a1)+c1*a1;
  a=max(a1,a2);
  return c/max(a,1e-3);}
#undef MBK
#define MBK 0.35
#undef MGL
#define MGL 1.8
#undef ME0
#define ME0 0.55
#undef ME1
#define ME1 1.4
#undef MFG
#define MFG 0.15
#undef MZ0
#define MZ0 3.0
#undef MPK
#define MPK 0.85
#undef MRY
#define MRY 0.95
#undef MSC
#define MSC 0.09
#undef MST
#define MST 0.84
#undef MSL
#define MSL 0.26
#undef TFG
#define TFG 3000.
#undef TFS
#define TFS 1.65
#undef TFH
#define TFH 1.
#undef TFB
#define TFB 1.4
#undef FLB
#define FLB 0.15
#undef FLK
#define FLK 3.2
#undef WRP
#define WRP 1.6
#undef DUN
#define DUN 2.2
#undef RIP
#define RIP 0.08
#undef BLK
#define BLK 0.65
#undef DSP
#define DSP 0.085
#undef FAN
#define FAN 0.48
#undef EXT
#define EXT 0.65
#undef RAYI
#define RAYI 1.65
#undef FLZ
#define FLZ 1.15
#undef FOC
#define FOC 2.8
#undef CSC
#define CSC 1.8
#undef CCA
#define CCA 2.2
#undef POOL
#define POOL 0.08
#undef CAI
#define CAI 3.2
#undef FOG
#define FOG 0.06
#undef SUNY
#define SUNY 0.17
#undef FLY
#define FLY 0.52
#undef SUNI
#define SUNI 1.35
#undef EMI
#define EMI 2.0
#undef RK
#define RK 1.6
#undef NL
#define NL 0.18
#undef RSW
#define RSW 0.4
#undef RL2
#define RL2 0.9
#undef RI2
#define RI2 2.2
#undef ORL
#define ORL 1.2
#undef ORB
#define ORB 0.95
#undef HZ
#define HZ 0.9
#undef SCL
#define SCL 2.0
#undef ZB
#define ZB 0.42
#undef ZF2
#define ZF2 2.7
#undef LB
#define LB 1.1
#undef LC
#define LC 3.8
#undef FF1
#define FF1 12.0
#undef FF2
#define FF2 2.5
#undef GC1
#define GC1 vec3(1.,.82,.75)
#undef GC2
#define GC2 vec3(.85,.95,1.)
#undef BC1
#define BC1 vec3(.015,.025,.04)
#undef BC2
#define BC2 vec3(.03,.055,.08)
#undef OC3
#define OC3 vec3(1.)
#undef SX
#define SX 1.7
#undef SY
#define SY 1.6
#undef WA
#define WA 1.85
#undef NC
#define NC 17.
#undef KL
#define KL 18.
#undef BODY
#define BODY .12
#undef LINE
#define LINE 2.4
#undef GD
#define GD 120.
#undef GT
#define GT .8
#undef SPK
#define SPK 1.
#undef GK
#define GK .85
#undef CK
#define CK 16.
#undef CA
#define CA .25
#undef FQ
#define FQ 2.3
#undef GP
#define GP 180.
#undef GI
#define GI 2.2
#undef RT
#define RT -.1
#undef RD
#define RD .9
#undef RL
#define RL .32
#undef RW
#define RW .3
#undef RS
#define RS .3
#undef RI
#define RI 2.2
#undef RG
#define RG .3
#undef TW
#define TW .28
#undef DE
#define DE .095
#undef DL
#define DL .14
#undef HC
#define HC .055
#undef HT
#define HT .85
#undef HL
#define HL .12
#undef HI
#define HI 1.
#undef YP
#define YP .35
#undef BC
#define BC .008
#undef BP
#define BP .14
#undef BS
#define BS .42
#undef BM
#define BM .9
#undef FB
#define FB 1.8
#undef SG
#define SG .36
#undef FZ
#define FZ 45.
#undef H1
#define H1 1.
#undef H2
#define H2 1.75
#undef SH
#define SH .75
#undef OI
#define OI 0.
#undef LT
#define LT vec3(1.,.92,.85)
#undef FA
#define FA .08
#undef OD0
#define OD0 0.
#undef OD1
#define OD1 0.
#undef OB
#define OB 0.
#undef OP
#define OP 1.35
#undef IQ
#define IQ .75
#undef IG
#define IG 2.6
#undef IK
#define IK 1.8
#undef IH
#define IH 3.6
#undef IR
#define IR 2.8
#undef PC
#define PC .38
#undef FR
#define FR .92
#undef ST
#define ST 1.15
#undef ZF
#define ZF .65
#undef FS
#define FS 4.5
#undef FP
#define FP 2.4
#undef FK
#define FK 1.25
#undef FEw
#define FEw 55.
#undef FEI
#define FEI .65
#undef GA
#define GA 1.75
#undef GB
#define GB 1.35
#undef GW
#define GW 22.
#undef GL
#define GL .85
#undef VX
#define VX 34.
#undef VY
#define VY 2.5
#undef VP
#define VP 3.5
#undef VK
#define VK .45
#undef RM
#define RM .65
#undef PX
#define PX 0.
#undef PY
#define PY .055
#undef PA
#define PA .35
#undef PB
#define PB .12
#undef PBZ
#define PBZ 0.1
#undef PRI
#define PRI 2.2
#undef PSH
#define PSH 0.15
#undef PRF
#define PRF 0.5
float swN1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(swH1(i),swH1(i+1.),f);}
vec3 swStars(vec2 q,float cell,float th,vec2 C,vec2 ax,float L){
  vec2 g=q/cell,i0=floor(g);vec3 acc=vec3(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=i0+vec2(float(x),float(y));float h=h21(i+.7);if(h<th)continue;
    vec2 p=(i+.2+.6*vec2(h21(i+3.1),h21(i+5.3)))*cell;vec2 d=(q-p)/cell;
    vec2 e=(p-C)/ax;float w=exp(-dot(e,e));if(w<.02)continue;
    float tw=pow(.5+.5*sin(uTime*(1.4+2.8*h21(i+9.))+h*60.),4.);
    float I=w*tw*(.45+.65*h21(i+2.));
    float r=length(d),ro=h*3.;vec3 st=vec3(0.);
    for(int k=0;k<3;k++){float a=ro+float(k)*1.0472;vec2 u=vec2(cos(a),sin(a));float al=abs(dot(d,u)),pe=abs(dot(d,vec2(-u.y,u.x)));
      float arm=exp(-pe*cell*1100.)*exp(-al/L);st+=mix(vec3(1.),swHolo(al/L*.7+h),smoothstep(.0,L*.7,al))*arm;}
    acc+=I*(vec3(1.,.94,.88)*(exp(-r*r*cell*cell*2.4e5)*3.5+exp(-r*cell*140.)*.4)+st*1.15);}
  return acc;}
float sc_h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float sc_vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(sc_h31(i),sc_h31(i+vec3(1,0,0)),f.x),mix(sc_h31(i+vec3(0,1,0)),sc_h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(sc_h31(i+vec3(0,0,1)),sc_h31(i+vec3(1,0,1)),f.x),mix(sc_h31(i+vec3(0,1,1)),sc_h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sc_caus(vec2 uv,float t){vec2 p=uv*6.2832-250.,i=p;float c=1.,k=.005;
  for(int n=0;n<4;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+tt)/k),p.y/(cos(i.y+tt)/k)));}
  c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
vec3 sc_pal(float t){vec3 c=.5+.5*cos(6.2832*(t+vec3(0.,.2,.45)));return mix(c,vec3(1.,.95,1.),.08);}
float sc_fan(float a,float t){
  return pow(swN1(a*38.+t*.11),5.)+.8*pow(swN1(a*91.-t*.17+3.),9.)+.45*pow(swN1(a*16.+t*.05+9.),3.)+.12*swN1(a*6.+t*.03);}
float mFan(float a,float t,float r){
  float p=RPU*(r*3.-t*.9);
  return pow(swN1(a*RN1+t*.07),RP1)*(.45+.55*swN1(a*RN1*.6+p))
        +RAY2*pow(swN1(a*RN2-t*.13+3.),9.)*(.3+.7*swN1(a*9.+p*1.3+5.));}
uniform vec4 uCam;     
uniform vec4 uCamP;    
uniform vec4 uSunD;    
uniform vec4 uOrbW;    
uniform vec4 uJ0,uJ1,uJ2,uJ3;   
uniform vec4 uWh;      
uniform vec4 uSch;     
uniform vec4 uArch;    
uniform vec4 uFg;      
mat3 gM;vec3 gCP;float gF,gK;vec3 gFO=vec3(0.,1.,0.);vec3 gFP=vec3(0.);
vec3 holoC(float t){return .5+.5*cos(6.2832*(t+vec3(0.,.33,.67)));}
vec3 proj(vec3 P,out float z){vec3 v=P-gCP;vec3 l=vec3(dot(v,gM[0]),dot(v,gM[1]),dot(v,gM[2]));z=l.z;
  vec2 s=gF*l.xy/max(l.z,.01);vec2 s0=s;for(int i=0;i<3;i++)s=s0/(1.+gK*dot(s,s));   
  return vec3(s,gF/max(l.z,.01)/(1.+gK*dot(s,s)));}
vec3 fogCol(vec3 rd){
  float mu=max(dot(rd,uSunD.xyz),0.);
  vec3 c=mix(vec3(.002,.011,.024),vec3(.008,.052,.085),smoothstep(-.35,.32,rd.y));
  c+=vec3(.04,.22,.32)*(pow(mu,7.)*.85+pow(mu,2.)*.24);
  return c*FOGI;}
float fogA(float d){return 1.-exp(-d*FOGK);}
float cocAt(float d){return clamp(abs(1./max(d,.05)-1./uSunD.w)*KDF,0.,1.);}
void over(inout vec3 c,inout float coc,vec4 l,float lc){c=c*(1.-l.a)+l.rgb;coc=mix(coc,lc,l.a);}
vec2 gSp;
vec3 sc_rays(vec2 q,vec2 Sp,float top,out float cone){
  vec2 d=(q-Sp)/top;float r=length(d),a=atan(d.x,-d.y),t=uTime;
  a+=RSWY*.035*(sin(t*.29+a*4.)*.6+sin(t*.47-a*7.)*.4)*(.25+r);
  float dsp=DSP*(.3+r);
  vec3 s=vec3(mFan(a*(1.-dsp),t,r),mFan(a,t,r),mFan(a*(1.+dsp),t,r));
  cone=exp(-a*a/(FAN*FAN));
  float fall=smoothstep(.02,.18,r)*exp(-r*EXT);
  return (s*RAYI*RAYJ+vec3(.012,.025,.035))*cone*fall;}
float F_hash(vec2 p){return swN2(p*.4);}  
float sc_sandH(vec2 p){
  vec2 flowP = vec2(p.x*0.85 - p.y*0.2, p.y*0.55 - uTs*0.18);
  vec2 w = vec2(swF3(flowP*0.5 + uTs*0.04), swF3(flowP*0.5 + 4.2 - uTs*0.03));
  float swell = swF3(flowP*0.45 + w*1.4)*0.65 + swRid(flowP*0.7 + w*0.8)*0.22;
  float rip = sin(dot(p,vec2(.45,.85))*4.5 + swF3(flowP*.9)*5.5 - uTs*.4)*.5+.5;
  return swell*DUN*0.42 + pow(rip, 2.5)*RIP;}
vec3 gSand=vec3(0.);
vec3 sc_floor(vec2 q,float yb,vec2 Pc,out float a,out float tt){
  a=0.;tt=0.;gSand=vec3(0.);float dy=yb-q.y;if(dy<=0.)return vec3(0.);
  vec3 rd=normalize(vec3(q.x,-dy,FLZ));
  float ry = max(-rd.y, 0.028);
  float t=gFO.y/ry;vec3 p=vec3(0.);
  for(int i=0;i<5;i++){p=rd*t+gFO;t+=(p.y-sc_sandH(p.xz))/ry*.75;}
  p=rd*t+gFO;tt=t;gFP=p;
  float e=.018*(1.+t*.08),h=sc_sandH(p.xz);
  vec3 n=normalize(vec3(h-sc_sandH(p.xz+vec2(e,0.)),e,h-sc_sandH(p.xz+vec2(0.,e))));
  vec3 L=normalize(vec3(0.,.65,.76));float dif=max(dot(n,L),0.);
  vec3 R=reflect(rd,n);float fres=0.04+0.96*pow(1.-max(dot(-rd,n),0.),4.);
  float distFade = exp(-t*0.095);
  float blur=clamp(abs(1./t-1./FOC)*BLK, 0., 1.2);
  vec2 cp = vec2(p.x*1.65, p.z*0.52 - uTs*0.14)*CSC + n.xz*1.45;
  vec2 w = vec2(swF3(cp*.32+vec2(uTs*.06,0.)), swF3(cp*.32+vec2(4.1,-uTs*.05)));
  cp += WRP * w;
  float kk=(14.+t*1.2)/(1.+blur*1.2), off=(.048+.02*blur)*CCA;
  vec2 v1=seaVor(cp+vec2(off,off*.4),uTs*.3), v2=seaVor(cp,uTs*.3), v3=seaVor(cp-vec2(off,off*.4),uTs*.3);
  vec3 ca=vec3(exp(-(v1.y-v1.x)*kk), exp(-(v2.y-v2.x)*kk), exp(-(v3.y-v3.x)*kk));
  float foldPhase = (swF3(cp*0.38 + w*0.75) + p.x*0.08)*16.0;
  vec3 dispPhase = foldPhase + vec3(0.26, 0.0, -0.26)*(1.0 + n.x*2.0);
  vec3 rib = pow(1.0 - abs(sin(dispPhase)), vec3(16.0));
  float whiteCore = pow(1.0 - abs(sin(foldPhase)), 42.0);
  vec3 specPal = swHolo(foldPhase*0.18 + p.x*0.15 + uTs*0.04);
  vec3 prismWave = rib * specPal * 2.8 + vec3(1.0, 0.96, 0.9) * whiteCore * 4.2;
  vec3 caPrism = ca * mix(vec3(1.), swHolo(v2.x*2.5 + F_hash(cp) + uTs*.05), 0.78) * 2.2 + vec3(1.,.97,.92)*pow(ca.g, 3.0)*2.5;
  float patchMod = .3 + 1.1*smoothstep(.25,.72,swF3(p.xz*.45+vec2(uTs*.03,1.)));
  float pool = exp(-dot((p.xz-Pc)*vec2(.85,.45),(p.xz-Pc)*vec2(.85,.45))*POOL)*.85+.25;
  vec3 obsidianBase = vec3(.006, .01, .018)*(0.2 + 0.8*fres)*pool;
  vec3 c = obsidianBase + (caPrism*0.85 + prismWave*0.95) * patchMod * (.25 + 1.35*dif) * pool * CAI * distFade;
  float specPeak = pow(max(dot(R, L), 0.), 90.0);
  c += vec3(1., .95, .88) * specPeak * 3.5 * distFade;
  c += mix(vec3(1.,.9,.75), specPal, 0.5) * swGlit(q, 85., .81) * (ca.g*2.5 + whiteCore*3. + .2) * pool * 3.2 * distFade;
  gSand=SAND*(SA0+SA1*dif)*(.8+.2*patchMod)+SAND*vec3(1.,.95,.85)*(ca.g*.35+whiteCore*.3)*pool*distFade;
  c *= exp(-t*FOG);
  a = smoothstep(0.,.02,dy);
  return c;}
vec3 sc_speck(vec2 q,float cell,float dens,float sz,float bl,float lit,float seed){
  vec2 g=q/cell+vec2(uTime*.02,uTime*.035)*(1.+seed),i=floor(g),f=fract(g);float h=h21(i+seed);
  if(h<1.-dens)return vec3(0.);
  vec2 o=f-.5-(vec2(h21(i+3.1+seed),h21(i+7.7+seed))-.5)*.5+.08*vec2(sin(uTime*.7+h*40.),cos(uTime*.5+h*30.));
  float r=length(o)*cell,R=sz*(.5+.5*h21(i+5.5));
  float tw=.3+.7*pow(.5+.5*sin(uTime*(1.5+4.*h21(i+1.9))+h*70.),4.);
  vec3 hue=mix(vec3(1.),swHolo(h*3.+uTime*.1),.65);
  vec3 c;
  if(bl>.5){float Rb=R*bl;
    vec3 rim=vec3(smoothstep(Rb*1.04,Rb*.9,r),smoothstep(Rb,Rb*.86,r),smoothstep(Rb*.96,Rb*.82,r));
    c=hue*(rim*.35+rim*smoothstep(Rb*.7,Rb*.98,r)*.5)*(.5+.5*tw);}
  else{vec2 oo=o*cell;float st=exp(-abs(oo.x)/(R*.14))*exp(-abs(oo.y)/(R*3.2))+exp(-abs(oo.y)/(R*.14))*exp(-abs(oo.x)/(R*3.2));
    c=(vec3(1.)*exp(-r*r/(R*R*.06))*2.2+hue*exp(-r/(R*.55))*.6+hue*st*.85*tw)*tw;}
  return c*lit*smoothstep(.5,.4,max(abs(f.x-.5),abs(f.y-.5)));}
#ifndef SITE
vec4 sc_orb(vec2 q,float R){
  float d=length(q)/R,T=uTime;vec3 LCc=vec3(.85,.9,1.);
  float sl=floor((q.y/R)*13.),tk=floor(T*9.);
  float jag=(swH1(sl+tk*1.37)-.5)*.07*.6+(swH1(sl*3.1+floor(T*3.))-.5)*.035;
  float e=1.+jag+.012*sin(q.y/R*40.+T*3.);
  vec2 vq=q/R;float dd=min(dot(vq,vq),1.);
  vq*=mix(.78,1.,sqrt(1.-dd));
  vq.x+=jag*1.4*step(.6,swH1(sl+tk));
  vec2 fit=vec2(.5*min(1.,1./uVA),.5*min(1.,uVA));
  vec2 uv=.5+vec2(vq.x,-vq.y)*fit*.92;
  vec2 ca=vq*.012*(1.+d*d*2.);
  vec3 v=vec3(texture2D(uVid,clamp(uv+ca,0.,1.)).r,texture2D(uVid,clamp(uv,0.,1.)).g,texture2D(uVid,clamp(uv-ca,0.,1.)).b);
  v=pow(v,vec3(1.05))*1.08;v=v/(1.+v*.35)*1.2;
  v=mix(v,v+sc_pal(d*1.3+q.y/R*.6+T*.12)*.14,smoothstep(.55,1.,d));
  v=mix(v,(.65+LCc*.5),pow(smoothstep(.7,1.,d),4.)*.6);
  float m=smoothstep(e+.015,e-.11,d);
  vec3 ring=vec3(exp(-abs(d-e*1.014)*34.),exp(-abs(d-e)*34.),exp(-abs(d-e*.986)*34.));
  float ou=max(d-e,0.),an=atan(q.y,q.x);
  vec3 halo=mix(vec3(.92,.95,1.),LCc,.6)*(exp(-ou*4.2)*.17+exp(-ou*1.1)*.05)
     +sc_pal(d*2.2-T*.08+an*.16)*exp(-abs(d-1.34)*7.)*.16
     +sc_pal(d*5.-T*.15+.3)*exp(-abs(d-1.13)*24.)*.14
     +sc_pal(an*.5+T*.05)*exp(-abs(d-1.62)*14.)*.05;
  halo*=1.25;
  float bd=smoothstep(.98,1.1,d)*smoothstep(1.85,1.25,d);
  float cs=sc_caus(q/R*1.25+vec2(T*.004,-T*.003),T*.22),br=.55+.45*sin(T*.37+sin(T*.23)*1.4);
  halo+=mix(vec3(.6,.9,1.),vec3(1.,.93,.82),cs)*cs*bd*br*1.1+vec3(.2,.55,.65)*bd*.05;
  float vs=pow(sc_vn(vec3(q.x/R*7.,T*.25,1.)),2.5)*exp(-max(abs(q.y)/R-.75,0.)*1.6)*exp(-max(abs(q.x)/R-.9,0.)*2.2);
  vec3 ext2=mix(vec3(.9,.94,1.),sc_pal(q.x/R*.4+T*.05),.35)*vs*.3*step(.98,d);
  ext2+=vec3(1.)*exp(-abs(q.x/R+e*1.04)*28.)*exp(-pow(q.y/R,2.)*2.2)*.5;
  vec3 glow=ring*mix(vec3(.92,.95,1.),LCc,.35)*1.1+halo+ext2;
  return vec4(v*m+glow,m);}
#endif
vec3 mGlint(vec2 q,vec2 Sp,float top,float hw,float sa){
  vec3 acc=vec3(0.);
  for(int i=0;i<GN;i++){
    float fi=float(i);
    float tt=uTime/(GPER*(.75+.5*swH1(fi*4.7)))+swH1(fi*2.3);
    float cyc=floor(tt),env=pow(sin(3.1416*fract(tt)),GENV);   
    float rx=swH1(fi*13.1+cyc*7.7)*2.-1.,ry=swH1(fi*5.3+cyc*3.1);
    vec2 P=vec2(Sp.x+sign(rx)*pow(abs(rx),1.4)*.75*hw,mix(GY0,GY1,ry)*top);
    P.x+=uTs*.02*(ry-.5);
    vec2 d=q-P;float r=length(d),sz=GSZ*(.6+.8*swH1(fi*9.+cyc));
    float tw=.6+.4*sin(uTime*(9.+5.*swH1(fi))+fi);
    float core=exp(-r*r/(sz*sz*.02));
    float st=exp(-abs(d.x)/(sz*.05))*exp(-abs(d.y)/(sz*1.6))+exp(-abs(d.y)/(sz*.05))*exp(-abs(d.x)/(sz*2.2));
    vec3 halo=swHolo(r/sz*1.5-uTime*.2)*exp(-r/(sz*.35))*.25;
    acc+=(vec3(1.,.98,.95)*(core*3.+st*.9*tw)+halo)*env*GI2*(.4+.6*sa);
    vec2 dir=normalize(vec2((P.x-Sp.x)*.6,-TYD*top));
    float s=dot(d,dir);
    if(s>0.){
      float x=dot(d,vec2(-dir.y,dir.x));
      float wd=TYW*(.15+s/top),sp=TYS*s;   
      vec3 prof=vec3(exp(-pow((x-sp)/wd,2.)),exp(-pow(x/wd,2.)),exp(-pow((x+sp)/wd,2.)));
      float str=.55+.45*swN1(x/wd*3.+fi*7.+uTs*.6)+.3*pow(swN1(x/wd*9.-uTs*.4+fi),3.);
      float fall=exp(-s/(TYL*top))*smoothstep(0.,.03*top,s);
      vec3 hue=mix(vec3(1.),swHolo(x/wd*.35+s/top*.8+fi*.3),TYC);
      acc+=prof*hue*str*fall*env*TYI;}
  }
  return acc;}
float mHazeM(vec2 q,float ys,float yb,float top){
  return smoothstep(yb-HZB*top,yb+.05*top,q.y)*(1.-smoothstep(ys-.05*top,ys+HZT*top,q.y));}
vec3 mHaze(vec2 q,float ys,float yb,float top,float hw){
  float xn=q.x/hw;
  float n=.7+.6*swF3(vec2(q.x*2.2+uTs*.03,q.y*5.-uTs*.02));
  return HZC*mHazeM(q,ys,yb,top)*(.45+.9*exp(-xn*xn*2.2))*n*HZI;}
uniform sampler2D uCre,uBg;
float gCoc=0.;
vec3 mWater(vec2 q,float ys,float top,float hw){
  float xn=q.x/hw;
  float down=smoothstep(ys+WT0*top,ys-WT1*top,q.y);
  float n=.82+.36*swF3(vec2(q.x*2.2+uTs*.03,q.y*5.-uTs*.02));
  return WCOL*down*(.55+.7*exp(-xn*xn*1.6))*n*WI;}
vec3 mSpark(vec2 q,vec2 Sp,float top,float ys){
  vec3 acc=vec3(0.);
  for(int k=0;k<2;k++){
    float fk=float(k),cell=SPC*top*(1.+.37*fk);
    vec2 g=(q-Sp)/cell+vec2(fk*.5,fk*.31),i=floor(g),f=fract(g)-.5;
    vec2 jit=(vec2(h21(i+3.1+fk),h21(i+7.7+fk))-.5)*.6;
    vec2 cp=(i+.5+jit-vec2(fk*.5,fk*.31))*cell;           
    float dr=length(cp*vec2(.55,1.5))/top,m=exp(-dr*dr/(SPR*SPR));
    float h=h21(i+fk*17.),ph=uTime*(.35+.5*h21(i+1.9))+h*20.;
    float fl=pow(max(sin(ph),0.),SPP);
    float on=step(1.-m*SPD,h21(i+5.5+floor(ph/6.2832)*1.3));   
    vec2 o=(f-jit)*cell;float sz=SPS*top*(.45+.55*h21(i+9.9))*(.55+.45*m),r=length(o);
    float core=exp(-r*r/(sz*sz*.04));
    float st=exp(-abs(o.x)/(sz*.04))*exp(-abs(o.y)/(sz*.9))+exp(-abs(o.y)/(sz*.04))*exp(-abs(o.x)/(sz*1.3));
    float dg=exp(-abs(o.x-o.y)/(sz*.05))*exp(-abs(o.x+o.y)/(sz*.45))+exp(-abs(o.x+o.y)/(sz*.05))*exp(-abs(o.x-o.y)/(sz*.45));
    vec3 hue=mix(vec3(1.,.97,.92),swHolo(h*3.+uTime*.05),.35);
    acc+=hue*(core*1.6+st*.7+dg*.22)*fl*on*m;}
  return acc*SPI*smoothstep(ys+.08*top,ys+.25*top,q.y);}
vec3 mSnow(vec2 q,float top,float lit){
  vec3 acc=vec3(0.);
  {vec2 d=q-uMouse.xy;float f=exp(-dot(d,d)/(.03*top*top))*uMouse.z;q+=(vec2(-d.y,d.x)*1.4+d*.5)*f;}
  for(int k=0;k<3;k++){
    float fk=float(k),cell=(.045+.07*fk*fk)*top,sz=(.0025+.006*fk*fk)*top;
    vec2 drift=vec2(sin(uTime*.07+fk)*.15+uTime*.004*(1.+fk),-uTime*(.006+.01*fk))*top;
    vec2 g=(q-drift)/cell+fk*7.3,i=floor(g),f=fract(g);
    float h=h21(i+fk*11.);if(h<.55+.12*fk)continue;
    vec2 c=vec2(h21(i+2.3),h21(i+5.1))*.7+.15+.06*vec2(sin(uTime*.4+h*30.),cos(uTime*.33+h*20.));
    float r=length((f-c)*cell);
    float a=k==2?smoothstep(sz,sz*.8,r)*(.55+.45*smoothstep(sz*.5,sz,r))*.16:exp(-r*r/(sz*sz*.3))*(.6-.2*fk);
    acc+=mix(vec3(.75,.9,1.),vec3(1.),.4)*a*(.35+.65*h21(i+8.8));}
  return acc*SNI*(.4+.6*lit);}
vec4 mCre(vec2 uv,vec4 R,float bias,float lit,float sd){
  if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return vec4(0.);
  vec2 a=mix(R.xy,R.zw,uv),px=vec2(1./2048.)*(2.+bias*2.);
  vec4 s=texture2D(uCre,a,bias);if(s.a<.004)return vec4(0.);
  float hx=texture2D(uCre,a+vec2(px.x,0.),bias).r-texture2D(uCre,a-vec2(px.x,0.),bias).r;
  float hy=texture2D(uCre,a+vec2(0.,px.y),bias).r-texture2D(uCre,a-vec2(0.,px.y),bias).r;
  float mx=texture2D(uCre,a+vec2(px.x*1.5,0.),bias).a-texture2D(uCre,a-vec2(px.x*1.5,0.),bias).a;
  float my=texture2D(uCre,a+vec2(0.,px.y*1.5),bias).a-texture2D(uCre,a-vec2(0.,px.y*1.5),bias).a;
  vec3 n=normalize(vec3(-hx*7.,hy*7.,1.));
  float rim=clamp(length(vec2(mx,my))*1.6,0.,1.)*s.a;
  float ndl=max(dot(n,normalize(vec3(.15,.65,.75))),0.),fres=pow(1.-n.z,1.4);
  vec3 film=swHolo(s.r*2.4+n.x*1.4+n.y*.9+uTime*.025+sd);
  film=pow(film,vec3(1.6))*1.35;   
  vec3 face=mix(vec3(.03,.04,.16),vec3(.22,.3,1.),ndl*ndl)*(.45+.55*lit);
  vec3 iri=film*(.2+.8*fres)*.7;                                   
  vec3 edge=mix(mix(vec3(.35,1.,.45),vec3(1.,.82,.3),s.r),film,.45)*(s.g*1.9+fres*1.7+rim*2.2)*(.5+.5*lit);
  vec3 c=face+iri+edge+vec3(1.,.97,.9)*pow(ndl,30.)*.9*lit;
  return vec4(c*CRI*s.a,s.a);}
vec4 mBgI(vec2 uv,vec4 R){
  if(uv.x<0.||uv.y<0.||uv.x>1.||uv.y>1.)return vec4(0.);
  vec4 s=texture2D(uBg,mix(R.xy,R.zw,uv));return vec4(s.rgb*s.a,s.a);}
void mOver(inout vec3 c,vec4 l,float coc){c=c*(1.-l.a)+l.rgb;gCoc=mix(gCoc,coc,l.a);}
vec3 mVeil(vec2 q,float yb){
  float dy=yb-q.y;if(dy<=0.)return vec3(0.);
  vec3 rd=normalize(vec3(q.x,-dy,FLZ));vec3 acc=vec3(0.);
  for(int i=0;i<3;i++){float fi=float(i);
    float t=(.72-.2*fi)/max(-rd.y,.03);vec3 p=rd*t;
    vec2 cp=vec2(p.x*(1.25+.3*fi),p.z*(.55+.12*fi)-uTs*(.07+.05*fi))*CSC*.75+vec2(fi*3.1,fi*1.7);
    vec2 w=vec2(swF3(cp*.3+vec2(uTs*.05,fi)),swF3(cp*.3+vec2(4.,-uTs*.04)));cp+=w*1.3;
    float off=.045*CCA;
    vec2 v1=seaVor(cp+vec2(off,off*.4),uTs*.25),v2=seaVor(cp,uTs*.25),v3=seaVor(cp-vec2(off,off*.4),uTs*.25);
    float k=10.+t*.5;
    vec3 ca=vec3(exp(-(v1.y-v1.x)*k),exp(-(v2.y-v2.x)*k),exp(-(v3.y-v3.x)*k));
    float sheer=smoothstep(.32,.78,swF3(cp*.16+vec2(uTs*.02,fi*5.)));   
    acc+=ca*mix(vec3(.75,.9,1.),swHolo(fi*.3+v2.x+uTs*.03),.55)*sheer*exp(-t*.16)*smoothstep(0.,.12,dy);}
  return acc*VEI;}
vec3 swScene(vec2 q,vec3 c,float sa,float top,float hw){
  float lay=uLay-3.;
  vec2 Sp=vec2(0.,top-SUNY*2.*top);
  float yb=top-FLY*2.*top;
  vec2 O=uOrbP.xy;float R=uOrbP.z;
  vec2 ds=(q-Sp)/top;float rs=length(ds);
  c*=1.+PSUN*exp(-dot(ds*vec2(.65,1.5),ds*vec2(.65,1.5))*8.);
  float an=atan(ds.y,ds.x),star=pow(abs(cos(an*3.)),70.)*exp(-rs*8.);
  c+=vec3(1.,.97,.92)*(exp(-rs*rs*2000.)*3.5+exp(-rs*30.)*.6+exp(-rs*7.)*.12+star*.95)*SUNI;
  float cone;vec3 L=sc_rays(q,Sp,top,cone);
  vec2 sd=normalize(q-Sp),po=O-Sp;float along=dot(po,sd),side=length(po-sd*along);
  float behind=step(along,length(q-Sp));
  float shadow=1.-behind*smoothstep(R*1.02,R*.7,side)*.85*step(0.,along);
  L*=shadow;
  float fa,ft;vec2 Pc=vec2(0.,mix(4.,6.,lay));
  vec3 F=sc_floor(q,yb,Pc,fa,ft);
  F*=mix(1.,shadow,.65);
  float Lg=dot(L,vec3(.3,.5,.2));
  F*=FLB2+FLK*Lg/(Lg+.2);
  F+=gSand*mix(1.,shadow,.5)*(SFB+SFK*Lg/(Lg+.2));
  float ysH=top-uHZ*2.*top;bool ph=uRes.x<uRes.y;float un=min(hw,top);
  float litW=.35+1.6*cone*exp(-rs*.75);
  vec3 Wq=mWater(q,ysH,top,hw);
  c+=Wq*(1.-.75*sa);
  gCoc=smoothstep(.72*top,top,q.y)*.35;
  {vec3 P=(ph?vec3(-0.420,0.060,0.360):vec3(-0.480,0.140,0.620));vec2 C=vec2(P.x*hw,P.y*top)+vec2(0.);float hh=P.z*un*(1.),ww=hh*2.4096;
    vec2 uv=vec2((q.x-C.x)/ww+.5,(C.y-q.y)/hh+.5);
    vec4 l=mBgI(uv,vec4(0.00049,0.00049,0.39014,0.16162));l.rgb=mix(l.rgb*BGI*0.80,(WCOL*.5+mWater(q,ysH,top,hw)*.75)*l.a,0.72*BGF/.55);mOver(c,l,0.20);}
  {vec3 P=(ph?vec3(0.520,0.050,0.330):vec3(0.500,0.120,0.560));vec2 C=vec2(P.x*hw,P.y*top)+vec2(0.);float hh=P.z*un*(1.),ww=hh*3.0178;
    vec2 uv=vec2((q.x-C.x)/ww+.5,(C.y-q.y)/hh+.5);
    vec4 l=mBgI(uv,vec4(0.39307,0.00049,0.72363,0.10938));l.rgb=mix(l.rgb*BGI*0.80,(WCOL*.5+mWater(q,ysH,top,hw)*.75)*l.a,0.72*BGF/.55);mOver(c,l,0.20);}
  F=mix(Wq+WCOL*.3,F,exp(-ft*FOGW)*smoothstep(0.,FH*top,yb-q.y));
  float fcoc=clamp((1./max(ft,.01)-1./FOC)*KF,0.,1.)+clamp((1./FOC-1./max(ft,.01))*KC,0.,.35);
  c=mix(c,F,fa*(1.-sa));gCoc=mix(gCoc,fcoc,fa*(1.-sa));
  c+=mVeil(q,yb)*(1.-sa)*(.55+.45*litW);
  {vec3 P=(ph?vec3(0.720,-0.200,0.320):vec3(0.640,-0.060,0.500));vec2 C=vec2(P.x*hw,P.y*top)+vec2(0.);float hh=P.z*un*(1.),ww=hh*1.5866;
    vec2 uv=vec2((q.x-C.x)/ww+.5,(C.y-q.y)/hh+.5);
    vec4 l=mBgI(uv,vec4(0.00049,0.16455,0.37061,0.39746));l.rgb=mix(l.rgb*BGI*0.70,(WCOL*.5+mWater(q,ysH,top,hw)*.75)*l.a,0.58*BGF/.55);mOver(c,l,0.20);}
  c+=mSpark(q,Sp,top,ysH);
  c+=mix(1.,MRY,uM)*L*(1.-.82*sa)*(1.-.45*smoothstep(0.,.25*top,yb-q.y));
  float lit=.3+1.8*cone*exp(-rs*.75);
  c+=sc_speck(q,.055,.25,.005,0.,lit*.65,1.)*PLK*.8*mix(1.,MPK,uM);
  c+=sc_speck(q+.31,.10,.22,.008,0.,lit,2.)*PLK*1.1;
  c+=sc_speck(q+.57,.18,.16,.012,0.,lit,3.)*PLK*1.3;
  if(BLU>0.){
    float lu=dot(c,vec3(.3,.5,.2));
    vec3 aq=mix(AQC*lu,vec3(lu)*vec3(.88,1.,1.04),smoothstep(.8,3.,lu));
    c=mix(c,aq,BLU);
    c+=AQB*BLU*2.*(.35+.65*mHazeM(q,ysH,yb,top))*(.5+.5*smoothstep(-top,top,q.y));}
#ifndef SITE
  vec4 ob=sc_orb(q-O,R);
  c=c*(1.-ob.a)+ob.rgb*ORB;gCoc*=smoothstep(R*1.15,R*1.9,length(q-O));
#endif
  vec3 em=vec3(0.);
  for(int i=0;i<22;i++){float fi=float(i),h=swH1(fi*7.3);
    float p=fract(uTime*(.04+.05*swH1(fi*3.1))+h);
    float aa=h*6.2832+.4*sin(uTime*.3+fi);
    vec2 pos=O+vec2(cos(aa),sin(aa))*R*(1.+p*1.8)+vec2(.15*sin(p*6.+fi)*R,p*p*R*1.6);
    float r=length(q-pos),sz=R*(.012+.02*swH1(fi*5.9));
    float b=smoothstep(0.,.12,p)*(1.-p);
    vec3 hu=mix(vec3(1.),swHolo(h*4.+uTime*.15),.65);
    em+=hu*(exp(-r*r/(sz*sz*.25))*1.8+exp(-r/(sz*1.8))*.3)*b;}
  c+=em*EMI;
  c+=mSnow(q,top,litW);
  {vec3 P=(ph?vec3(-0.900,-0.100,4.400):vec3(-0.930,-0.100,2.300));vec2 C=vec2(P.x*hw,P.y*top)+vec2(0.);float hh=P.z*un*(1.),ww=hh*0.3202;
    vec2 uv=vec2((q.x-C.x)/ww+.5,(C.y-q.y)/hh+.5);
    vec4 l=mBgI(uv,vec4(0.37354,0.16455,0.48730,0.52197));l.rgb=mix(l.rgb*BGI*0.55,(WCOL*.5+mWater(q,ysH,top,hw)*.75)*l.a,0.25*BGF/.55);mOver(c,l,0.00);}
  {vec3 P=(ph?vec3(0.900,-0.100,4.400):vec3(0.930,-0.100,2.300));vec2 C=vec2(P.x*hw,P.y*top)+vec2(0.);float hh=P.z*un*(1.),ww=hh*0.2956;
    vec2 uv=vec2((q.x-C.x)/ww+.5,(C.y-q.y)/hh+.5);
    vec4 l=mBgI(uv,vec4(0.49023,0.16455,0.59521,0.52197));l.rgb=mix(l.rgb*BGI*0.55,(WCOL*.5+mWater(q,ysH,top,hw)*.75)*l.a,0.25*BGF/.55);mOver(c,l,0.00);}
  return c;}
vec3 seaDeep(vec2 q){
  float mn2=min(uRes.x,uRes.y),hw=.5*uRes.x/mn2,top=.5*uRes.y/mn2;
  float sc=SCL*top*2.*uHZ/.9;
  vec2 S=vec2(0.,top-.13*sc);
  float ys=top-uHZ*2.*top;
  float sa;vec3 Su=swSurfD(q,S,ys,sc,sa);
  vec3 c=Su*sa*mix(1.,smoothstep(ys+CF0*top,ys+CF1*top,q.y),step(2.5,uLay));
  c+=vec3(.95,.96,1.)*swGlit(q+.37,190.,.84)*DG;
  if(uLay>2.5){c=swScene(q,c,sa*smoothstep(ys+CF0*top,ys+CF1*top,q.y),top,hw);
    if(uM>.5){float xn=q.x/hw;c*=ME0+(1.-ME0)*exp(-xn*xn*ME1);
      c+=swStars(q,MSC,MST,vec2(0.,top-SUNY*2.*top+.03*top),vec2(.65*hw,.22*top),MSL)*MSI*(.35+.65*sa);
      c+=swStars(q+.19,MSC*1.35,MST+.02,vec2(0.,top-FLY*2.*top-.18*top),vec2(.75*hw,.25*top),MSL*.85)*MSI*.75*(1.-sa);}
    c*=1.-.45*smoothstep(.5,1.25,abs(q.x)/hw);return c;}
  return c;}
vec4 jelly(vec2 q,vec4 J,float sd,out float dep){
  vec3 pr=proj(J.xyz,dep);if(dep<.2)return vec4(0.);
  float s=J.w*pr.z;vec2 p=(q-pr.xy)/s;
  if(abs(p.x)>1.7||p.y>1.1||p.y<-5.)return vec4(0.);
  float per=2.8+sd*1.2,cy=fract(uTime/per+sd*3.7),pul=cy<.38?pow(sin(3.1416*cy/.38),2.):0.;
  float W=1.-.14*pul,H=.56+.14*pul;
  vec2 b=vec2(p.x/W,(p.y+.28)/H);float r2=dot(b,b);
  vec2 Ls=normalize(gSp-pr.xy+vec2(0.,.001));
  float side=.5+.5*dot(normalize(b+vec2(0.,.001)),Ls);           
  float skirt=-.28+.045*sin(p.x*17.+uTime*2.+sd*9.)-.07*pul*(1.-abs(p.x));
  float m=smoothstep(1.,.92,r2)*smoothstep(skirt-.03,skirt+.05,p.y);
  float nz=sqrt(max(1.-r2,0.)),fr=1.-nz;
  vec3 col=vec3(.02,.06,.1)*nz*.6;
  col+=RIMC*pow(fr,2.2)*(.15+RIMK*side*side)*1.3;                  
  col+=holoC(fr*1.4+p.y*.3+sd)*pow(fr,3.5)*.22;                     
  float ang=atan(b.x,b.y);
  col+=vec3(.5,.8,1.)*pow(abs(cos(ang*4.)),30.)*nz*.08*(.4+.6*side);
  float gon=exp(-pow(length(vec2(b.x*1.5,b.y-.32))-.28,2.)*120.);
  col+=vec3(.75,.85,1.)*gon*.08;
  col*=.35+.65*side;
  float a=m*clamp(pow(fr,1.4)*.9+.06,0.,1.);
  float tl=0.;
  for(int i=0;i<9;i++){float fi=float(i),x0=(-.85+1.7*fi/8.)*W*.95,L=2.4+1.4*fract(sin(fi*7.1+sd*13.)*91.3);
    float y=p.y-skirt;if(y>0.||y<-L)continue;
    float x=x0+(.1+.06*fi/8.)*(-y)*sin(-y*1.9-uTime*1.2+fi*1.3+sd*5.)+pul*.08*sign(x0)*(-y)*.3;
    float w=.03*(1.+.6*(-y)/L);
    tl+=exp(-pow((p.x-x)/w,2.))*smoothstep(-L,-L*.55,y);}
  float ar=0.;
  for(int i=0;i<4;i++){float fi=float(i),x0=(fi-1.5)*.12,L=1.5+.3*fi;
    float y=p.y+.2;if(y>0.||y<-L)continue;
    float x=x0+.16*(-y)*sin(-y*2.4-uTime*.9+fi*2.1+sd*3.);
    float w=.06*(1.+.45*sin(-y*16.+uTime*2.+fi))*(1.-.5*(-y)/L);
    ar+=smoothstep(w,w*.3,abs(p.x-x))*smoothstep(-L,-L*.6,y);}
  vec3 tc=mix(vec3(.55,.75,.9),RIMC,.5)*(.25+.75*side);
  col+=tc*tl*.9+mix(vec3(.6,.7,1.),holoC(p.y*.3+sd),.25)*ar*.35*(.4+.6*side);
  a=max(a,max(tl*.6,ar*.45));
  return vec4(col,a);}
vec4 whale(vec2 q,vec4 Wh,out float dep){
  vec3 pr=proj(Wh.xyz,dep);if(dep<.5)return vec4(0.);
  float s=Wh.w*.5*pr.z;vec2 p=(q-pr.xy)/s;
  if(abs(p.x)>1.4||abs(p.y)>.7)return vec4(0.);
  float u=-p.x;   
  float v=p.y-.06*sin(uTime*.5-u*2.)*(1.-u)*.5;
  float th=.17*pow(max(1.-u*u,0.),.6)*(1.+.3*u);
  float body=smoothstep(th+.05,th-.02,abs(v+.02*u))*step(-.92,u);
  float fu=clamp((-.88-u)/.12,0.,1.);
  float fluke=smoothstep(.06,.0,abs(abs(v)-.17*fu))*step(u,-.85)*step(-1.05,u)+smoothstep(.04,0.,abs(v))*step(u,-.85)*step(-1.,u);
  float fin=smoothstep(.04,.0,abs(v+.13+(u-.35)*.6))*step(.15,u)*step(u,.42);
  float a=clamp(max(body,max(fluke,fin)),0.,1.);
  float rim=smoothstep(-.02,th,v)*body;
  vec3 col=vec3(.002,.012,.022)+RIMC*.12*rim*smoothstep(-.1,.2,v);
  return vec4(col*a,a*.8);}
vec4 school(vec2 q,vec4 Sc,out float dep){
  vec3 pr=proj(Sc.xyz,dep);if(dep<.5)return vec4(0.);
  float s=Sc.w*pr.z;vec2 p=(q-pr.xy)/s;
  if(dot(p,p)>2.)return vec4(0.);
  float a=0.,fl=0.;
  for(int i=0;i<44;i++){float fi=float(i),h1=fract(sin(fi*12.9)*437.5),h2=fract(sin(fi*7.3)*913.1),h3=fract(sin(fi*3.7)*271.9);
    float an=uTime*(.12+.05*h3)+h1*6.2832;float r=.35+.6*sqrt(h2);
    vec2 c=vec2(cos(an)*r*1.25,sin(an)*r*.45+.12*sin(an*2.+h3*6.));
    vec2 dir=normalize(vec2(-sin(an)*1.25,cos(an)*.45+.24*cos(an*2.+h3*6.)));
    vec2 d=p-c;float al=dot(d,dir),cr=dot(d,vec2(-dir.y,dir.x));
    float f=smoothstep(.035,.0,abs(cr)+max(abs(al)-.055,0.)*.6)*step(abs(al),.075);
    a=max(a,f);fl+=f*pow(max(sin(uTime*1.7+h3*40.),0.),30.);}
  vec3 col=vec3(.006,.03,.05)+vec3(.7,.85,.95)*fl*.6;
  return vec4(col*a,a*.85);}
vec4 archP(vec3 rd,float th,out float dep){
  vec3 Pc=uArch.xyz;float Hh=uArch.w,Ww=Hh*ARW;
  vec3 ax=vec3(cos(th),0.,sin(th)),n=vec3(-sin(th),0.,cos(th));
  float dn=dot(rd,n);if(abs(dn)<1e-3)return vec4(0.);
  float t=dot(Pc-gCP,n)/dn;dep=t;if(t<0.)return vec4(0.);
  vec3 Hp=gCP+rd*t;float u=dot(Hp-Pc,ax)/Ww+.5,v=1.-(Hp.y-Pc.y)/Hh;
  if(u<0.||u>1.||v<0.||v>1.)return vec4(0.);
  vec4 s=texture2D(uBg,mix(ARR.xy,ARR.zw,vec2(u,v)));
  float lit=.35+.65*smoothstep(.0,1.,1.-v)+.4*pow(max(dot(normalize(uSunD.xyz-n*.3),-n),0.),2.);
  vec3 col=s.rgb*ARG*lit;
  col+=RIMC*RIMK*.25*smoothstep(.5,1.,1.-v)*s.a*(1.-s.a*.5);
  return vec4(col*s.a,s.a);}
vec4 fgTent(vec2 q,vec2 c0,float dirx,float top){   
  vec2 p=(q-c0)/top;if(uRes.x<uRes.y)p*=vec2(1.,1.9);float a=0.,rim=0.;
  for(int i=0;i<4;i++){float fi=float(i);
    float x=dirx*(.06+.11*fi)+.07*sin(p.y*2.6+uTime*.35+fi*1.7)+.03*sin(p.y*7.+uTime*.6+fi);
    float L=.9+.35*fi;if(p.y<-L||p.y>.1)continue;
    float w=(.05-.008*fi)*(1.-.5*(-p.y)/L);
    float d=(p.x-x)/w;float m=smoothstep(1.3,.2,abs(d))*smoothstep(-L,-L+.2,p.y);
    a=max(a,m);rim=max(rim,m*smoothstep(-.6,.9,-d*dirx));}
  vec3 col=vec3(.006,.02,.035)+RIMC*rim*.16*RIMK;
  return vec4(col*a,a*.92);}
vec4 fgCoral(vec2 q,vec2 c0,float top){             
  vec2 p=(q-c0)/top;float r=length(p),th=atan(p.y,p.x);
  float e=.42+.07*sin(th*7.+1.3)+.05*sin(th*13.+uTime*.2)+.04*sin(th*23.)+.06*swF3(vec2(th*3.,uTime*.05));
  float br=0.;
  for(int i=0;i<5;i++){float fi=float(i),an=1.+fi*.38+.05*sin(uTime*.3+fi);   
    vec2 dir=vec2(cos(an),sin(an))*sign(-c0.x);
    float al=dot(p,dir),cr=length(p-dir*al);
    br=max(br,smoothstep(.07,.02,cr-.03*sin(al*20.))*step(0.,al)*step(al,.7+.1*fi));}
  float a=max(smoothstep(e+.04,e-.04,r),br);
  float rim=smoothstep(.0,.08,r-e+.08)*a;
  vec3 col=vec3(.004,.012,.022)+RIMC*rim*.06*RIMK;
  return vec4(col*a,a*.95);}
vec3 rdOf(vec2 q){vec2 qd=q*(1.+gK*dot(q,q));return normalize(gM*vec3(qd,gF));}
vec2 cnpW(vec3 rd,out float t){t=(CEIL-gCP.y)/max(rd.y,.02);vec3 P=gCP+rd*t;return P.xz;}   
vec2 ripN(vec2 p){float t=uTime;   
  return vec2(swF3(p*RPF+vec2(t*.23,-t*.15))-.5,swF3(p*RPF+vec2(3.7-t*.19,1.3+t*.21))-.5)
        +.35*vec2(sin(p.y*RPF*2.7+t*1.3+sin(p.x*3.)),sin(p.x*RPF*2.3-t*1.1+sin(p.y*2.)));}
float focW(vec2 p,float k,float ts){return min(sc_caus(p*k+ripN(p)*.25,uTime*ts),3.);}   
vec2 ripNt(vec2 p,float t){
  return vec2(swF3(p*RPF+vec2(t*.23,-t*.15))-.5,swF3(p*RPF+vec2(3.7-t*.19,1.3+t*.21))-.5)
        +.35*vec2(sin(p.y*RPF*2.7+t*1.3+sin(p.x*3.)),sin(p.x*RPF*2.3-t*1.1+sin(p.y*2.)));}
float focWt(vec2 p,float k,float t){return min(sc_caus(p*k+ripNt(p,t)*.25,t),3.);}
vec2 vlS(vec2 su,float fk,float tv){
  float c1=min(sc_caus(su*.42*GLK*.68+fk*1.9*GLK*.68+vec2(swF3(su*.3+tv*.1),swF3(su*.3-tv*.08))*.15,tv*.36),3.);
  float c2=min(sc_caus(su*.88*GLK*.95-fk*1.3*GLK*.95+vec2(swF3(su*.5-tv*.1),swF3(su*.5+tv*.07))*.15,tv*.52),3.);
  return vec2(smoothstep(.16,.82,c1*.7+c2*.45),c1);}
vec3 sunTint(float u){
  vec3 t=mix(vec3(.45,.85,1.),holoC(u*.9+uTime*.05),smoothstep(3.6,1.6,u));
  t=mix(t,vec3(1.,.74,.38),smoothstep(1.4,.6,u));
  return mix(t,vec3(1.,.95,.85),smoothstep(.45,.0,u));}
vec3 gOrbS;float gEd,gTH,gMW;   
vec3 flowAt(vec3 p,float s){float t=uTime;
  return vec3(t*.04,t*.008,-t*.015)*s+.3*vec3(swF3(p.yz*.22+vec2(t*.02,0.))-.5,.5*(swF3(p.xz*.22-vec2(0.,t*.015))-.5),0.);}
vec3 drift(vec3 rd,float tmax,float lit){
  vec3 acc=vec3(0.);if(rd.z<.05)return acc;
  float dz=SND3,z0=(floor(gCP.z/dz)+1.)*dz;
  for(int k=0;k<10;k++){float zk=z0+float(k)*dz,ki=floor(zk/dz+.5);
    float t=(zk-gCP.z)/rd.z;if(t>tmax||t>SNMX)break;
    vec3 p=gCP+rd*t;
    float inW=smoothstep(CEIL-.25,CEIL-1.3,p.y)*smoothstep(-CAMH+.08,-CAMH+.6,p.y);if(inW<.01)continue;
    float cb=cocAt(t)*SNB*t/gF;   
    float fo=1.-fogA(t)*.9;
    {vec3 pp=p-flowAt(p,1.);vec2 g=pp.xy/SNC+ki*7.13,i=floor(g),f=fract(g);float h=h21(i+ki*1.37);
     if(h>SNT){vec2 c=.25+.5*vec2(h21(i+2.3+ki),h21(i+5.1-ki))+.06*vec2(sin(uTime*.5+h*30.),cos(uTime*.41+h*20.));
       float sz=.004+.006*h21(i+8.8),rw=sz+cb,r=length((f-c)*SNC);
       float a=(cb>sz*2.?smoothstep(rw,rw*.8,r)*(.6+.4*smoothstep(rw*.5,rw,r)):exp(-r*r/(rw*rw*.35)))*pow(sz/rw,1.2);
       acc+=mix(vec3(.7,.85,.95),vec3(1.),.3)*a*(.5+.5*h21(i+3.3))*fo*inW*lit*SNI3;}}
    {vec3 pp=p-flowAt(p,.7);vec2 g=pp.xy/(SNC*3.)+ki*3.71,i=floor(g),f=fract(g);float h=h21(i+ki*2.71+9.);
     if(h>FLT){vec2 c=.3+.4*vec2(h21(i+1.7),h21(i+6.2));float an=uTime*(.2+.4*h21(i+4.))+h*20.;
       vec2 d=(f-c)*SNC*3.;d=mat2(cos(an),-sin(an),sin(an),cos(an))*d;
       float L=.03+.03*h21(i+7.7),W=L*(.25+.35*abs(sin(an*.7+h*9.)));   
       float e=length(d/vec2(L+cb,W+cb));
       float a=smoothstep(1.,.75,e)*(.35+.65*smoothstep(.4,1.,e))*pow(L/(L+cb),1.3);
       float gl=pow(max(sin(an*1.3+h*7.),0.),12.);
       acc+=mix(vec3(.55,.75,.85),vec3(1.,.97,.92),gl)*a*(.35+gl*.8)*fo*inW*lit*FLI;}}}
  return acc;}
vec2 bubXZ(int k){vec2 o;
  if(uRes.x<uRes.y)o=k==0?vec2(-2.5,-1.8):k==1?vec2(2.6,-1.2):k==2?vec2(-2.9,1.5):vec2(3.,3.);   
  else o=k==0?vec2(-3.4,1.2):k==1?vec2(4.,.6):k==2?vec2(-2.4,-2.6):vec2(1.6,8.);
  return uOrbW.xz+o;}
vec4 bubbles(vec2 q,vec3 rd,inout float coc){
  vec4 acc=vec4(0.);float Y0=-CAMH-gCP.y*0.,Y1=CEIL-.04;
  for(int k=0;k<4;k++){vec2 xz=bubXZ(k);float z0,z1;
    vec3 b0=proj(vec3(xz.x,Y0,xz.y),z0),b1=proj(vec3(xz.x,Y1,xz.y),z1);if(z0<.3)continue;
    float sc=b0.z;if(abs(q.x-b0.x)>.12*sc*BSZ+.02)continue;
    float fk=float(k),cc=cocAt(z0),fo=1.-fogA(z0)*.85;
    for(int i=0;i<16;i++){float fi=float(i),h=swH1(fi*3.7+fk*11.);
      float ph=fract(uTime*BSP*(.8+.4*h)/(1.+.15*fk)+fi/16.+h*.3);
      float y=mix(Y0,Y1,ph);
      float wx=(.05+.04*ph)*sin(uTime*3.1*(1.+h)+fi*2.3)+.02*sin(uTime*1.3+fi);
      vec2 bp=mix(b0.xy,b1.xy,ph)+vec2(wx*sc,0.);
      float rw=(.012+.02*h)*(.6+.8*ph)*BSZ;   
      vec2 d=(q-bp)/vec2(rw*sc,rw*sc*(.82+.1*sin(uTime*7.+fi)));float r=length(d);if(r>1.6)continue;
      float rim=smoothstep(1.,.86,r)*smoothstep(.55,.95,r),body=smoothstep(1.,.9,r);
      float hl=exp(-dot(d-vec2(-.35,.42),d-vec2(-.35,.42))*28.);
      float born=smoothstep(0.,.04,ph)*smoothstep(1.,.96,ph);
      vec3 col=mix(vec3(.6,.88,1.),holoC(r*1.6+fi*.2+uTime*.1),.35)*rim*.9+vec3(1.)*hl*1.2+OBC*body*.12;
      float a=(rim*.8+body*.12+hl)*born*fo*BBI;
      acc.rgb+=col*born*fo*BBI;acc.a=max(acc.a,clamp(a,0.,1.));}
    if(acc.a>0.)coc=mix(coc,cc,acc.a);}
  return acc;}
float bubRing(vec2 Pxz){float s=0.;
  for(int k=0;k<4;k++){float d=length(Pxz-bubXZ(k));if(d>1.6)continue;
    s+=exp(-d*d/.02)*.6;
    for(int j=0;j<3;j++){float fr=fract(uTime*.35+float(j)/3.+float(k)*.21);
      s+=exp(-pow((d-fr*1.3)/(.025+.03*fr),2.))*(1.-fr)*.7;}}
  return s;}
vec4 rocks(vec3 rd,float tmax,out float rt){
  vec4 o=vec4(0.);rt=1e3;if(rd.z<.05)return o;
  for(int l=2;l>=0;l--){float fl=float(l),Zl=uOrbW.z+RZ0+fl*RZS;float t=(Zl-gCP.z)/rd.z;if(t>tmax)continue;
    vec3 P=gCP+rd*t;float X=P.x-uOrbW.x,ax=abs(X);
    float gp=uRes.x<uRes.y?RGAP*.6:RGAP;
    float m=smoothstep(gp+fl*1.5,gp+fl*1.5+6.,ax);if(m<.01)continue;
    float H=-CAMH+sqrt(m)*(RH0+fl*.4+1.1*swF3(vec2(X*.16+fl*5.3,fl*2.))+2.2*pow(swN1(X*.45+fl*3.1),4.)+1.2*pow(swN1(X*1.3+fl*7.),6.));
    H+=.35*(swF3(vec2(X*.9,P.y*.9+fl))-.5)+.1*(swF3(vec2(X*3.,P.y*2.))-.5);   
    float e=H-P.y,soft=.07+.04*fl,a=smoothstep(-soft,soft,e);if(a<.01)continue;
    float lit=exp(-ax/14.)*(.5+.5*smoothstep(-1.,2.,P.y));
    float brk=.25+.75*smoothstep(.35,.75,swF3(vec2(X*1.2+fl,P.y*1.5)));
    vec3 col=fogCol(rd)*.3
      +OBC*exp(-max(e,0.)/.3)*lit*RRIM*brk                                   
      +OBC*.2*lit*smoothstep(.4,.8,swF3(vec2(X*2.5+fl*4.,P.y*.5)))          
      +vec3(.08,.18,.22)*.35*smoothstep(-.5,2.,P.y)*exp(-max(e,0.)/.6);     
    float vis=a*(1.-fogA(t)*.65)*RKA;
    o.rgb=o.rgb*(1.-vis)+col*vis;o.a=o.a+vis*(1.-o.a);rt=t;}
  return o;}
float nrH(float X,float fl){   
  float sd=mod(fl,2.)<.5?1.:-1.;float xs=X*sd;
  float wall=smoothstep(1.2,9.,xs)*(2.4+.9*swF3(vec2(X*.18+fl*3.,fl)));
  float low=smoothstep(-1.5,-9.,xs)*(.9+.8*swF3(vec2(X*.22+fl*5.,fl+2.)));
  return -CAMH+.25+wall+low+.45*swF3(vec2(X*.3+fl*7.,fl*1.3))+.7*pow(swN1(X*.55+fl*3.1),3.)+.12*(swF3(vec2(X*1.6,fl*4.))-.5)
    +.22*sqrt(abs(sin(X*1.7+swF3(vec2(X*.4,fl))*4.)))+.35*pow(swN1(X*2.3+fl*9.),8.);}
vec4 nightReef(vec3 rd,float tmax,out float rt){
  vec4 o=vec4(0.);rt=1e3;if(rd.z<.05)return o;
  for(int l=3;l>=0;l--){float fl=float(l),Zl=uOrbW.z+NRZ0+fl*NRZS+fl*fl*NRZQ;float t=(Zl-gCP.z)/rd.z;if(t>tmax)continue;
    vec3 P=gCP+rd*t;float X=P.x-uOrbW.x+fl*3.7,y=P.y;
    float e=nrH(X,fl)-y;
    float vis=(1.-fogA(t)*.45)*mix(1.,.55,fl/3.),cb=cocAt(t)*NRB*t/gF;
    float a=smoothstep(-.03-cb,.03+cb,e)*NRA;
    vec2 w=vec2(X,y);
    float coast=(exp(-max(e,0.)/.16)+.35*exp(-max(e,0.)/.6))*step(-.02,e);
    float h2=swF3(w*.5+fl*3.3+vec2(0.,1.));float road=exp(-pow((fract(h2*4.5)-.5)/.05,2.))*.9;
    float town=smoothstep(.52,.85,swF3(w*.75+fl*11.));town*=town;
    float L=(coast*1.1+road+town*1.4)*(.35+.65*exp(-max(e,0.)/1.6))*step(0.,e);
    float fx=smoothstep(.64,.82,swF3(vec2(X*.3-uTime*(.04+.01*fl),y*.55)+fl*5.))*smoothstep(-.05,-.6,e)*smoothstep(CEIL-.2,CEIL-1.,y);
    float cs=NRC*(1.+fl*.35);vec2 g=w/cs+fl*17.1,gi=floor(g),gf=fract(g);
    float r1=h21(gi+fl*3.1),r2=h21(gi+7.7),r3=h21(gi+1.9);
    vec2 cp=.25+.5*vec2(h21(gi+4.4),h21(gi+9.2));
    vec3 col=vec3(0.);
    float pd=clamp(pow(L,1.3)*.8,0.,.92),fd=clamp(fx*.5,0.,.6);
    if(r1<pd||r1>1.-fd){bool fish=r1>1.-fd;
      float rp=cs*(fish?.18:.2)*(.5+.9*r2*r2),rw=rp+cb,d=length((gf-cp)*cs);
      float b=(exp(-d*d/(rw*rw*.5))+.12*exp(-d/(rw*2.5)))*pow(rp/rw,1.5)*(.25+.75*r2*r2);
      if(fish)b*=.6+.4*sin(uTime*(2.+3.*r3)+r1*50.);
      vec3 lc=fish?mix(vec3(1.,.85,.6),vec3(.85,.95,1.),r3):mix(vec3(1.,.42,.08),vec3(1.,.74,.36),r3);
      lc=mix(lc,vec3(1.,.95,.86),smoothstep(.9,1.8,L)*r2);
      col+=lc*b*NRI;}
    float seam=exp(-max(e,0.)/(.035+cb))*step(-.02,e)*(.5+.5*swF3(vec2(X*2.,fl)));
    col+=vec3(1.,.5,.15)*seam*.18*NRG+vec3(1.,.45,.12)*(L*L*.05+town*.12)*NRG+vec3(1.,.9,.75)*pow(town,3.)*.25*NRG+vec3(.9,.7,.4)*fx*.01;
    col*=vis;
    o.rgb=o.rgb*(1.-a)+col;o.a=o.a+a*(1.-o.a);if(a>.01)rt=t;}
  return o;}
vec3 seaCam(vec2 q,out float coc){
  float mn2=min(uRes.x,uRes.y),hw=.5*uRes.x/mn2,top=.5*uRes.y/mn2;
  gF=uCam.y;gK=uCam.z;gCP=uCamP.xyz;
  float cp=cos(uCam.x),sp=sin(uCam.x),cy=cos(uCamP.w),sy=sin(uCamP.w);
  vec3 fw=vec3(sy*cp,sp,cy*cp),rt=normalize(vec3(cy,0.,-sy)),up=cross(fw,rt);gM=mat3(rt,up,fw);
  vec2 qd=q*(1.+gK*dot(q,q));
  vec3 rd=normalize(gM*vec3(qd,gF));
  vec3 sd=normalize(uSunD.xyz);float z0;vec3 sp3=proj(gCP+sd*50.,z0);gSp=sp3.xy;
  vec3 c;coc=0.;gEd=0.;gTH=1e3;
  float horY;{float zz;horY=proj(gCP+vec3(0.,0.,1e3),zz).y;}
  if(rd.y>0.){
    float Hc=CEIL-gCP.y,t=Hc/rd.y;vec3 P=gCP+rd*t;float Z=max(P.z,.05);
    vec2 qs=vec2(P.x/Z,CSC2/Z),S=vec2(sd.x/sd.z,CSC2*sd.y/(CEIL*sd.z));
    float sa;vec3 Su=swSurfD(qs,S,0.,1.,sa);
    float an=acos(clamp(dot(rd,sd),-1.,1.));
    float pa=atan(q.y-gSp.y,q.x-gSp.x);
    float anw=an+SNWV*(swF3(P.xz*.7+vec2(uTime*.11,-uTime*.08))-.5+.6*(swF3(vec2(pa*2.5,uTime*.07))-.5))+SNWV*.35*ripN(P.xz*1.4).x;
    float win=smoothstep(SNR+SNW,SNR-SNW,anw);
    vec3 below=fogCol(vec3(rd.x,-rd.y,rd.z));
    c=Su*sa*mix(TIR,1.,win)*CANG+below*(1.-win)*.9+fogCol(rd)*(1.-sa)*win*.4;
    {vec2 Pw=P.xz;float u=an/GLW,near=exp(-u*u),mid=exp(-u*u/6.),far=exp(-u*u/20.);vec3 tint=sunTint(u);
     c*=1.+SBST*mid*mix(vec3(1.),tint,.6);
     {float lu=dot(c,vec3(.3,.5,.2));c=mix(c,lu*tint*.85,TNT*mid*smoothstep(.15,.6,lu));}   
     if(far>.003){
     vec2 o=normalize(Pw-gCP.xz+vec2(1e-4))*GDS*(1.+u*.6);float tg=uTime*GSP;
     vec3 net=vec3(focWt(Pw+o,GLK,tg*.45),focWt(Pw,GLK,tg*.45),focWt(Pw-o,GLK,tg*.45));
     float fine=focWt(Pw*2.3+3.,GLK,tg*.7),lvl=.35+.9*smoothstep(.2,.8,swN2(Pw*1.1+vec2(tg*.08,-tg*.05)));
     c+=net*tint*(near*1.1+mid*.45+far*.12)*GLI*sa*lvl;
     c+=fine*tint*(near+mid*.2)*GLI*.45*sa*lvl;
     vec2 sl=ripNt(Pw*GFS,tg),s0=vec2(.12*sin(u*2.1+1.),.16);
     float fac=exp(-dot(sl-s0,sl-s0)/(GFW*GFW));
     float on=smoothstep(.25,1.2,net.g+fine*.5);
     float pt=pow(fac,4.)*(.35+.65*on);
     c+=mix(vec3(1.,.97,.92),tint,.25)*(fac*.12+pt*GFI)*(near+mid*.15)*GLT*sa;}}
    {float e=anw-SNR,brk=smoothstep(.3,.75,swF3(vec2(pa*4.,uTime*.12)+P.xz*.5)),brk2=smoothstep(.4,.8,swF3(vec2(pa*7.+3.,-uTime*.09)+P.xz*.8));
     float broad=exp(-e*e/(.09*.09)),crest=exp(-pow((e+.012)/.03,2.))*brk,inner=exp(-pow((e+.07)/.035,2.))*brk2;
     vec3 rim=vec3(.45,.75,.9)*broad*.32+mix(vec3(.85,.95,1.),holoC(an*7.+pa*.3),.35*brk*brk)*crest*1.05+vec3(.5,.8,.95)*inner*.3;
     c+=rim*SNF*(.4+.6*smoothstep(.0,.6,rd.y));}
    if(BUBON>.5)c+=vec3(.75,.92,1.)*bubRing(P.xz)*BRI*(1.-fogA(t)*.7);
    c=mix(c,fogCol(rd),min(1.,fogA(t)*.85+smoothstep(.14,.0,rd.y)*.6));
    {float ed=smoothstep(SFE*1.3,SFE*.75,t);
     float shn=exp(-pow((t-SFE*.95)/(SFE*.14),2.))*(.4+.6*smoothstep(.3,.8,swF3(P.xz*.3+vec2(uTime*.06,-uTime*.03))));
     c=mix(fogCol(rd),c,ed)+vec3(.55,.75,.85)*shn*SHN;gEd=ed;gMW=max(1.-ed,VGS*smoothstep(SFE*.45,SFE*.95,t));}
    coc=cocAt(t)*.45;gTH=t;
  }else{
    float hC=CAMH+gCP.y;gFO=vec3(gCP.x,hC,gCP.z);
    vec2 qf=vec2(FLZ*rd.x/rd.z,FLZ*rd.y/rd.z);
    float fa,ft;vec3 F=sc_floor(qf,0.,uOrbW.xz,fa,ft);
    vec2 Ss=gSp;vec2 O;float Rr;{float zz;vec3 po=proj(uOrbW.xyz,zz);O=po.xy;Rr=uOrbW.w*po.z;}
    float cone;vec3 L=sc_rays(q,Ss,top,cone);float Lg=dot(L,vec3(.3,.5,.2));
    F*=FLD*(FLB2+FLK*Lg/(Lg+.2));
    F+=gSand*(SFB+SFK*Lg/(Lg+.2))*SND;
    float bx=(gFP.x-uOrbW.x)/(uOrbW.w*.85),bz=uOrbW.z-gFP.z;
    float band=exp(-bx*bx)*step(0.,bz)*exp(-bz*.35)*(.6+.4*swF3(vec2(gFP.x*6.,gFP.z*1.5-uTime*.3)));
    F+=vec3(.12,.5,.56)*band*REFI;
    float ao=AOK*exp(-dot((gFP.xz-uOrbW.xz)/vec2(uOrbW.w*1.3,uOrbW.w*.9),(gFP.xz-uOrbW.xz)/vec2(uOrbW.w*1.3,uOrbW.w*.9)));
    if(SHAJ>.5){ao+=AOK*.8*exp(-dot((gFP.xz-uArch.xz)/vec2(uArch.w*.9,uArch.w*.5),(gFP.xz-uArch.xz)/vec2(uArch.w*.9,uArch.w*.5)));
    for(int i=0;i<4;i++){vec4 J=i==0?uJ0:i==1?uJ1:i==2?uJ2:uJ3;float hh=J.y-(-hC+gCP.y);
      ao+=AOK*.5*exp(-dot(gFP.xz-J.xz,gFP.xz-J.xz)/(J.w*J.w*(4.+hh*2.)))/(1.+hh*.6);}}
    F*=1.-clamp(ao,0.,.8);
    F+=OBC*exp(-length(gFP.xz-uOrbW.xz)/(uOrbW.w*1.6))*OBF*(.6+.4*swF3(gFP.xz*2.+vec2(uTime*.1,0.)));
    c=mix(F,fogCol(rd),fogA(ft));
    c=mix(fogCol(rd),c,smoothstep(FFE*1.7,FFE*.6,ft));gMW=smoothstep(FFE*.6,FFE*1.7,ft);
    coc=cocAt(ft);gTH=ft;
  }
  {vec2 O;float R;{float zz;vec3 po=proj(uOrbW.xyz,zz);O=po.xy;R=uOrbW.w*po.z;}
   vec2 v=q-O;float dO=length(v)/R,pa=atan(v.y,v.x);
   float g=exp(-max(dO-1.,0.)*OBK)*smoothstep(.0,1.,dO);
   float sw=swF3(vec2(pa*1.6+uTime*.025+.4*sin(dO*2.-uTime*.2),dO*1.3-uTime*.09))+.5*swF3(vec2(pa*3.2-uTime*.04,dO*2.6-uTime*.15));
   c+=OBC*g*(.2+1.1*smoothstep(.35,1.1,sw))*OBI*(1.-gEd*.8);
   float dv=max(length(v*vec2(VLAX,1.))/R-.9,0.);c*=mix(1.,VGF+(1.-VGF)*exp(-dv*dv*VGR),gMW*VGK);}
  if(NRON>.5){float rt;vec4 nr=nightReef(rd,gTH,rt);c=c*(1.-nr.a)+nr.rgb;if(nr.a>.01)coc=mix(coc,cocAt(rt)*.6,nr.a);}
  if(RKON>.5){float rt;vec4 rk=rocks(rd,gTH,rt);if(rk.a>0.){c=c*(1.-rk.a)+rk.rgb;coc=mix(coc,cocAt(rt),rk.a);}}
  {vec2 qq=q;float brk=1.;
   if(rd.y>0.&&length(q-gSp)<.7*top){float tt;vec2 Pw=cnpW(rd,tt);qq+=ripN(Pw*1.3)*WOB*top;brk=.25+1.4*smoothstep(.15,.7,focW(Pw*1.6+7.,GLK,.6));}
   vec2 ds=(qq-gSp)/top;float rs=length(ds),an=atan(ds.y,ds.x),star=pow(abs(cos(an*3.)),70.)*exp(-rs*8.)*brk;
   if(rd.y>0.&&rs<.75){vec2 g=(q-gSp)/(top*BKC);vec2 gi=floor(g);
     for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 ci=gi+vec2(float(i),float(j));float h=h21(ci+17.3);if(h<.45)continue;
       vec2 cp=(ci+.2+.6*vec2(h21(ci+3.7),h21(ci+8.1)))*BKC;float cr=length(cp);
       float w=exp(-pow((cr-.2)/.14,2.));if(w<.03)continue;
       float rad=BKC*(.12+.22*h21(ci+5.5)),d=length(ds-cp);
       float fl=pow(.5+.5*sin(uTime*(.8+1.6*h21(ci+2.2))+h*40.),3.);
       float disc=smoothstep(rad,rad*.82,d)*(.55+.45*smoothstep(rad*.5,rad*.95,d));
       c+=sunTint(cr*top/(GLW*gF)*1.1)*disc*fl*w*BKI;}}
   c+=vec3(1.,.97,.92)*(exp(-rs*rs*2000.)*3.5+exp(-rs*30.)*.6+exp(-rs*7.)*.12+star*.95)*SUNI*SUNK;
   c+=mSpark(q,gSp,top,horY+.1*top)*SPK2;}
  float dep;vec4 l;
  if(WHON>.5)l=whale(q,uWh,dep);else l=vec4(0.);if(l.a>0.){l.rgb=mix(l.rgb,fogCol(rd)*l.a,fogA(dep)*.4);over(c,coc,l,cocAt(dep));}
  if(SCHON>.5)l=school(q,uSch,dep);else l=vec4(0.);if(l.a>0.){l.rgb=mix(l.rgb,fogCol(rd)*l.a,fogA(dep)*.4);over(c,coc,l,cocAt(dep));}
  float cone;vec3 L=sc_rays(q,gSp,top,cone);
  {vec2 dq=q-gSp;float r=length(dq)/top;vec2 qo=gSp+dq/max(length(dq),1e-4)*SHO*top;vec3 ro=rdOf(qo);
   float f=0.;if(ro.y>.05){float tt;vec2 Pw=cnpW(ro,tt);f=focW(Pw*.55+11.,GLK*.7,.3);}
   f=smoothstep(.0,.45,f);
   L*=SH0+SH1*f;L*=mix(1.,exp(-r*EXT2)/exp(-r*.65),step(.0,r));}
  if(VLON>.5){vec3 volL=vec3(0.);vec3 sdv=normalize(vec3(uSunD.x*.35,1.,uSunD.z*.25));
   float oz;vec3 po=proj(uOrbW.xyz,oz);float dr=max(length((q-po.xy)*vec2(VLAX,1.))-uOrbW.w*po.z*.9,0.)/(uOrbW.w*po.z);
   float wf=exp(-dr*dr*VLW);   
   for(int k=0;k<5;k++){float fk=float(k),dS=2.+fk*1.45;if(dS>gTH)break;vec3 ps=gCP+rd*dS;float hc=CEIL-ps.y;
     if(hc>0.){vec2 su=ps.xz+sdv.xz*(hc/sdv.y);
       vec2 s=vec2(0.);if(wf>.01)s+=vlS(su,fk,uTime*VLT)*wf;if(wf<.99)s+=vlS(su,fk,uTime*VLT2)*(1.-wf);
       float sy=(ps.y+CAMH)/(CEIL+CAMH),va=smoothstep(VLB0,VLB1,sy)*smoothstep(VLT1,VLT0,sy),ra=exp(-length(su-vec2(0.,uOrbW.z*.45))*.15);
       volL+=mix(vec3(.12,.68,.92),vec3(.55,.85,1.),smoothstep(.45,1.35,s.y)*exp(-hc*.35))*s.x*va*ra*.34;}}
   volL*=exp(-dr*dr*VLR);
   L=L*VLM+volL*VLK;}
  vec2 O;float R;{float zz;vec3 po=proj(uOrbW.xyz,zz);O=po.xy;R=uOrbW.w*po.z;}
  {vec2 sdd=normalize(q-gSp),po=O-gSp;float along=dot(po,sdd),side=length(po-sdd*along);
   float shadow=1.-step(along,length(q-gSp))*smoothstep(R*1.02,R*.7,side)*.85*step(0.,along);L*=shadow;}
  c+=L*RAYK*(1.-.4*smoothstep(horY,horY-.3*top,q.y));
  if(SHAJ>.5){l=archP(rd,ARTH,dep);if(l.a>0.){l.rgb=mix(l.rgb,fogCol(rd)*l.a,fogA(dep));over(c,coc,l,cocAt(dep));}}
  vec4 JJ[4];JJ[0]=uJ0;JJ[1]=uJ1;JJ[2]=uJ2;JJ[3]=uJ3;
  float oz;proj(uOrbW.xyz,oz);
  if(SHAJ>.5)for(int i=0;i<4;i++){l=jelly(q,JJ[i],float(i)*.37+.1,dep);
    if(l.a>0.&&dep>oz){l.rgb=mix(l.rgb,fogCol(rd)*l.a,fogA(dep));over(c,coc,l,cocAt(dep));}}
  vec4 ob=sc_orb(q-O,R);
  c=c*(1.-ob.a)+ob.rgb*ORB;coc*=smoothstep(R*1.1,R*1.8,length(q-O));
  vec3 em=vec3(0.);
  for(int i=0;i<22;i++){float fi=float(i),h=swH1(fi*7.3);
    float p=fract(uTime*(.04+.05*swH1(fi*3.1))+h);
    float aa=h*6.2832+.4*sin(uTime*.3+fi);
    vec2 pos=O+vec2(cos(aa),sin(aa))*R*(1.+p*1.8)+vec2(.15*sin(p*6.+fi)*R,p*p*R*1.6);
    float r=length(q-pos),sz=R*(.012+.02*swH1(fi*5.9));
    float b=smoothstep(0.,.12,p)*(1.-p);
    em+=mix(vec3(1.),swHolo(h*4.+uTime*.15),.65)*(exp(-r*r/(sz*sz*.25))*1.8+exp(-r/(sz*1.8))*.3)*b;}
  c+=em*EMI;
  if(SHAJ>.5)for(int i=0;i<4;i++){l=jelly(q,JJ[i],float(i)*.37+.1,dep);
    if(l.a>0.&&dep<=oz){l.rgb=mix(l.rgb,fogCol(rd)*l.a,fogA(dep));over(c,coc,l,cocAt(dep));}}
  if(BUBON>.5){vec4 bb=bubbles(q,rd,coc);c=c*(1.-bb.a*.5)+bb.rgb;}
  {float tm=gTH;vec2 O;float R,oz;{vec3 po=proj(uOrbW.xyz,oz);O=po.xy;R=uOrbW.w*po.z;}
   if(length(q-O)<R)tm=min(tm,oz);
   float og=exp(-max(length(q-O)/R-1.,0.)*OBK*.6);
   float onO=smoothstep(R*1.05,R*.85,length(q-O));   
   c+=drift(rd,tm,min(.45+.8*cone+1.2*og,1.5))*mix(vec3(1.),OBC*1.8+.3,og*.6)*(1.-.8*onO);}
  bool ph=uRes.x<uRes.y;vec2 fo=uFg.xy;
  if(FGON>.5){if(FGV<.5){l=fgTent(q+fo,vec2(-hw*1.02,top*1.05),1.,top);over(c,coc,l,1.);
    l=fgCoral(q+fo,vec2(hw*.98,-top*1.04),top*(ph?.75:1.));over(c,coc,l,1.);}
  else{l=fgCoral(q+fo,vec2(-hw*.98,-top*1.04),top*(ph?.75:1.));over(c,coc,l,1.);
    l=fgTent(q+fo,vec2(hw*1.02,top*1.05),-1.,top);over(c,coc,l,1.);}}
  c*=1.-.5*smoothstep(.55,1.3,length(q/vec2(hw,top)*vec2(1.,uVgY)));   
  coc=max(coc,uCam.w);
  return c;}
uniform vec2 uFR;uniform vec4 uWin;   
void main(){
  vec2 q=uWin.xy+(gl_FragCoord.xy/uFR-.5)*uWin.zw;
  float cc;vec3 c=seaCam(q,cc);gCoc=cc;
  c=pow(max(c,0.),vec3(1.08));
  c=1.-exp(-c*1.45);
  gl_FragColor=vec4(c,gCoc);}
</script>
<script id="s14Br" type="x-shader">precision highp float;varying vec2 vUv;uniform sampler2D uT;uniform vec2 uPx;uniform float uTh;
void main(){vec3 c=(texture2D(uT,vUv+uPx*vec2(-.5,-.5)).rgb+texture2D(uT,vUv+uPx*vec2(.5,-.5)).rgb+texture2D(uT,vUv+uPx*vec2(-.5,.5)).rgb+texture2D(uT,vUv+uPx*vec2(.5,.5)).rgb)*.25;
  float l=dot(c,vec3(.3,.59,.11));gl_FragColor=vec4(c*(uTh<0.?1.:smoothstep(uTh,1.,l)),1.);}</script>
<script id="s14Bl" type="x-shader">precision highp float;varying vec2 vUv;uniform sampler2D uT;uniform vec2 uDir;
void main(){vec3 c=texture2D(uT,vUv).rgb*.2270;
  c+=(texture2D(uT,vUv+uDir*1.385).rgb+texture2D(uT,vUv-uDir*1.385).rgb)*.3162;
  c+=(texture2D(uT,vUv+uDir*3.231).rgb+texture2D(uT,vUv-uDir*3.231).rgb)*.0703;
  gl_FragColor=vec4(c,1.);}</script>
<script id="s14Co" type="x-shader">precision highp float;varying vec2 vUv;uniform sampler2D uS,uB1,uB2,uBr,uE,uF;uniform vec2 uPx1;uniform float uMb,uGT;
void main(){vec3 s=texture2D(uS,vUv).rgb;
#ifdef DOF
  float coc=texture2D(uS,vUv).a;vec3 e1=texture2D(uE,vUv).rgb,e2=texture2D(uF,vUv).rgb;
  s=mix(mix(s,e1,smoothstep(0.,.6,coc)),e2,smoothstep(.6,1.,coc)*.55);
#endif
  vec3 b1=texture2D(uB1,vUv).rgb;
  vec2 cc=vUv-.5;
  vec3 b2=vec3(texture2D(uB2,.5+cc*(1.-KD)).r,texture2D(uB2,vUv).g,texture2D(uB2,.5+cc*(1.+KD)).b);
  vec3 st=vec3(0.);
  for(int k=0;k<4;k++){float a=float(k)*.7854+.3;vec2 d=vec2(cos(a),sin(a))*uPx1*2.2;float w=(k==0||k==2)?1.:.45;
    for(int i=1;i<11;i++){float fi=float(i);vec3 t=texture2D(uBr,vUv+d*fi).rgb+texture2D(uBr,vUv-d*fi).rgb;
      st+=t*exp(-fi*.32)*w*mix(vec3(1.),.6+.4*cos(6.2832*(fi*.07+vec3(0.,.33,.67))),.6);}}
  vec3 bl=(b1*K1+b2*K2+st*K3)*uMb;
  float bm=dot(bl,vec3(.333));bl=max(mix(vec3(bm),bl,KS),0.);
  vec3 c=s+bl;
  float ex=max(max(c.r,c.g),c.b)-1.;c=mix(c,vec3(1.),clamp(ex*.7,0.,1.));
  vec3 an=vec3(0.);for(int i=1;i<25;i++){float fi=float(i);vec2 d=vec2(uPx1.x*3.*fi,0.);an+=(texture2D(uBr,vUv+d).rgb+texture2D(uBr,vUv-d).rgb)*exp(-fi*.11);}
  c+=dot(an,vec3(.3,.5,.2))*vec3(.25,.55,1.)*ANK*uMb;
  c+=b2*vec3(.55,.16,.06)*HALK*uMb;
  vec3 dg=vec3(0.);for(int i=1;i<21;i++){float fi=float(i);vec2 d=vec2(.82,-.57)*uPx1*3.2*fi;dg+=(texture2D(uBr,vUv+d).rgb+texture2D(uBr,vUv-d).rgb)*exp(-fi*.13);}
  c+=dg*vec3(1.,.72,.45)*DGK*uMb;
  c=min(c,1.);float lu=dot(c,vec3(.2126,.7152,.0722));
  c*=mix(vec3(.88,1.,1.08),vec3(1.06,1.,.9),smoothstep(.15,.75,lu));
  c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),GRC);
  float gn=fract(sin(dot(gl_FragCoord.xy+fract(uGT*7.13)*vec2(91.7,57.3),vec2(12.9898,78.233)))*43758.5453)-.5;
  c+=gn*GRN*(1.-.5*lu);
  gl_FragColor=vec4(min(c,1.),1.);}</script>
<script id="common" type="x-shader">
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float n3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=dot(i,vec3(1.,57.,113.));
  return mix(mix(mix(h1(n),h1(n+1.),f.x),mix(h1(n+57.),h1(n+58.),f.x),f.y),mix(mix(h1(n+113.),h1(n+114.),f.x),mix(h1(n+170.),h1(n+171.),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n3(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return v;}
float plv(float i,float sd){float e=mod(i,2.);return e<.5?.72+.28*h1(i*1.37+sd):.48+.2*h1(i*1.37+sd);}
float pl(float x,float sd){float i=floor(x),f=fract(x);return mix(plv(i,sd),plv(i+1.,sd),f);}
float ridgeH(float x,float sd){return .5*pl(x*2.5+sd,sd)+.32*pl(x*11.+sd,sd+5.)+.18*pl(x*37.,sd+9.);}
const float HZ=-.255;
uniform float uCX0,uWFX,uQH,uPS;      
#define CX0 uCX0
#define WFX uWFX
float cliffTop(float x){return HZ+.068+.008*smoothstep(.46,.95,x)+.012*(ridgeH(x*1.2,11.)-.6);}
</script>
<script id="basefs" type="x-shader">
uniform vec2 uRes;uniform sampler2D uBg,uBgT,uDep;uniform float uAsp,uOut;
float dep(vec2 q){return texture2D(uDep,vec2(.5+q.x*uAsp,.5-q.y/uQH)).r;}
float alps(float x){float h=0.,a=1.,f=1.,w=1.;
  for(int i=0;i<6;i++){float r=1.-abs(2.*n3(vec3(x*f,float(i)*7.3,5.))-1.);r*=r;h+=a*r*w;w=clamp(r*1.8,0.,1.);f*=2.2;a*=.5;}
  return h;}
void main(){
  vec2 q=(gl_FragCoord.xy-.5*uRes)/uRes.y*uQH;vec2 uv=gl_FragCoord.xy/uRes;
  vec3 bg=texture2D(uBg,vec2(uv.x,1.-uv.y)).rgb;float K=1.;           
  float x=-q.x,far=smoothstep(.07,.05,dep(q));
  vec3 BL=vec3(.11,.29,.52);
  float top=cliffTop(x),Ht=top-HZ;
  float yy=clamp((q.y-HZ)/Ht,0.,1.);                                    
  float xf=CX0-.022*pow(1.-yy,2.6)+.004*(fbm(vec3(q.y*70.,1.,2.))-.5);
  float endF=smoothstep(xf,xf+.07,x);
  float inside=smoothstep(xf-.0007,xf+.0007,x)*smoothstep(top+.0008,top-.0008,q.y)*smoothstep(HZ-.06,HZ+.01,q.y);
  float gully=.72+.5*pl(x*55.,14.)+.25*(fbm(vec3(x*140.,q.y*6.,4.))-.5);
  vec3 tone=vec3(.035,.075,.10)*gully;
  tone+=BL*.10*smoothstep(.45,1.,yy)*gully*gully;
  float nf=exp(-pow((x-WFX)/.07,2.));
  float rock=.55+.7*fbm(vec3(x*260.,q.y*90.,7.))+.25*pl(q.y*160.+x*20.,21.)-.25;
  tone=mix(tone,vec3(.022,.045,.062)*rock,nf);
  tone+=vec3(.05,.08,.11)*nf*pow(fbm(vec3(x*900.,q.y*40.,9.)),4.)*exp(-pow((x-WFX)/.025,2.))*2.;
  float foot=smoothstep(HZ-.01,top,q.y);
  float xs=.46+(x-(uPS<1.5?.46:.29))*uPS;              
  float A0=alps(xs*8.);
  float pk=HZ+.022+.07*A0+.05*exp(-abs(xs-.665)/.018)*smoothstep(.2,.6,A0);          
  float side=smoothstep(CX0,CX0+.10,x)*far*(1.-inside*endF);
  float inPk=smoothstep(pk+.0009,pk-.0009,q.y),db=max(pk-q.y,0.);
  float e=.002+.9*db,sl=(alps((xs+e)*8.)-alps((xs-e)*8.))/(2.*e)*.07;
  float lit=smoothstep(-.6,.8,sl+.25*(fbm(vec3(xs*40.,q.y*40.,6.))-.5));   
  float hz=smoothstep(HZ+.008,pk,q.y);                                  
  float band=smoothstep(.42,.72,fbm(vec3(xs*12.,q.y*90.,2.)));          
  float sp=HZ+.012+.055*alps(xs*13.+3.1);                               
  float inSp=smoothstep(sp+.0008,sp-.0008,q.y);
  float snow=smoothstep(.55,.8,fbm(vec3(xs*120.+q.y*50.*(lit-.5),q.y*30.,4.))+.3*lit-14.*db)*(1.-.6*inSp);
  bg+=BL*.16*exp(-max(q.y-pk,0.)/.03)*(1.-inPk)*smoothstep(HZ+.05,HZ+.09,pk)*side;
  vec3 ptone=mix(vec3(.05,.10,.14),vec3(.02,.045,.065),pow(hz,.7))*(.7+.6*lit);
  ptone=mix(ptone,ptone*.65,inSp);
  ptone+=BL*.38*snow*hz;
  ptone=mix(ptone,vec3(.07,.13,.18),band*.6*(1.-hz*.5));
  bg=mix(bg,ptone,inPk*side*.62);K*=1.-inPk*side*.62;
  bg+=BL*.32*smoothstep(.0016,0.,abs(q.y-pk))*smoothstep(HZ+.045,HZ+.08,pk)*side*(.35+.65*lit);   
  bg+=BL*.13*smoothstep(.0012,0.,abs(q.y-sp))*inPk*side*hz;
  float ca=inside*endF*far*mix(.5,.85,nf)*mix(.3,1.,foot);bg=mix(bg,tone,ca);K*=1.-ca;
  float env=smoothstep(CX0,CX0+.07,x);
  float above=smoothstep(top-.0015,top+.0015,q.y)*far;
  float up=max(q.y-top,0.);
  bg+=BL*(.58*exp(-pow(up/.034,1.1))+.18*exp(-up/.12))*env*above;
  float catchL=.5+.5*pl(x*70.,3.);
  bg+=BL*1.4*catchL*env*smoothstep(.0013,0.,abs(q.y-top))*far;
  gl_FragColor=uOut>.5?vec4(texture2D(uBgT,vec2(uv.x,1.-uv.y)).rgb*K,1.):vec4(bg,1.);}
</script>
<script id="mainfs" type="x-shader">
uniform vec2 uRes,uCam;uniform vec4 uMap;uniform float uT,uDPR,uB,uZm,uAsp,uHx;
uniform sampler2D uBase,uDep,uHal,uBaseT,uSea;
uniform vec3 uV[3];                
uniform vec3 uBu[15];              
uniform vec4 uWO[2];               
uniform vec3 uSu[12];              
const vec2 ORB=vec2(0.,-.173);
const float PIT=.33,GFY=-.44926;
float dep(vec2 q){return texture2D(uDep,vec2(.5+q.x*uAsp,.5-q.y/uQH)).r;}          
vec3 base(vec2 q){vec2 u=vec2(.5+q.x*uAsp,.5+q.y/uQH);return texture2D(uBase,u).rgb+texture2D(uBaseT,u).r*texture2D(uSea,u).rgb;}
vec2 sh(float d){return -uCam*(d*.5-1./14.);}
float coc(float d){float k=d-2./14.;return min(.016,.045*(k>0.?k:-k*.45));}
vec3 rayDir(vec2 q){vec3 d=normalize(vec3(q,1.));float c=cos(PIT),s=sin(PIT);return vec3(d.x,d.y*c+d.z*s,-d.y*s+d.z*c);}
float caus(vec2 p,float t){vec2 i=p;float c=1.;
  for(int n=0;n<4;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+tt)/.006),p.y/(cos(i.y+tt)/.006)));}
  c/=4.;c=1.17-pow(c,1.4);return clamp(pow(abs(c),7.),0.,2.);}
void main(){
  vec2 fc=gl_FragCoord.xy/uDPR;float H=uRes.y/uDPR;
  float PQ=uMap.w/uQH;vec2 q=vec2((fc.x-uMap.x-uMap.z*.5)/PQ,(uMap.w*.5-((H-fc.y)-uMap.y))/PQ);
  q=ORB+(q-ORB)/uZm;
  float t=uT;
  vec2 qs=q;
  if(uB>.5){qs=q-sh(dep(qs));qs=q-sh(dep(qs));}
  float dc=dep(qs);vec3 col=base(qs);
  if(uB>.5){
    vec2 sc=(fc-.5*vec2(uRes.x/uDPR,H))/(.72*vec2(uRes.x/uDPR,H));float e=length(sc);
    float rpx=5.*smoothstep(.45,.85,e)+10.*smoothstep(.7,1.12,e),r=rpx/PQ/uZm;
    if(rpx>.3){vec3 acc=vec3(0.);float ws=0.;
      float rot=fract(52.9829*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))))*6.2832;   
      for(int i=0;i<16;i++){float fi=float(i);float rr=sqrt((fi+.5)/16.)*r;float a=fi*2.39996+rot;
        vec3 c=base(qs+vec2(cos(a),sin(a))*rr);
        float l=dot(c,vec3(.3,.5,.2)),w=1.+8.*pow(max(l-.4,0.),2.);   
        acc+=c*w;ws+=w;}
      col=acc/ws;}
    vec3 h=texture2D(uHal,vec2(.5+qs.x*uAsp,.5-qs.y/uQH)).rgb;              
    col+=h*vec3(1.,.55,.42)*.30+h*vec3(.45,.75,1.)*.22;}
  float blur=uB;                                                         
  {float al=0.;vec3 pc=vec3(0.);
  for(int i=0;i<3;i++){vec3 v=uV[i];float fi=float(i);
    vec2 qv=q-sh(2./25.);
    float hw=(qv.y-v.y)/v.z;if(hw<-.3||hw>15.)continue;
    float z=max(hw,0.);
    float E=.04,Aw=0.;
    for(int j=0;j<5;j++){vec3 b=uBu[i*5+j];if(b.y<=0.)continue;
      float w=.75+.45*pow(b.y,.333);                                     
      float x=((t-z/w)-b.x)/b.z;if(x<=0.)continue;
      float g=b.y*x*exp(1.-x);E+=g;Aw+=g*b.y;}
    Aw/=max(E,1e-3);
    if(E<.02)continue;
    float b=(.22+.12*z)*(.7+.5*pow(Aw,.333));                            
    float xc=v.x+v.z*(.35*z*sin(z*.35-t*.22+fi*2.)*.25+.012*z*z);
    float u=(qv.x-xc)/(b*v.z);if(abs(u)>3.)continue;
    float rise=t*(.85);
    float n=fbm(vec3(u*1.3,z*.55-rise*.55,fi*7.)),n2=fbm(vec3(u*3.,z*1.4-rise*.9,fi*3.+4.));
    float rho=exp(-u*u*1.3)*(.2+1.6*pow(n*n2*2.,1.5))*exp(-z/7.)*smoothstep(-.3,.3,hw)*min(E,1.6);
    float occ=smoothstep(.1,.08,dep(qs));                                
    vec3 c=mix(vec3(.45,.58,.68),vec3(.78,.88,.95),n2);
    float a=clamp(rho*.6,0.,.7)*occ;pc+=c*a*(1.-al);al+=a*(1.-al);}
  col=col*(1.-al)+pc;}
  {vec2 qw=q-sh(0.);float x=-qw.x,top=cliffTop(WFX)+.001,bot=HZ+.002;
    if(qw.y<top+.1&&qw.y>bot-.04&&abs(x-WFX)<.26){
      float s=clamp((top-qw.y)/(top-bot),0.,1.),phi=sqrt(s);
      float w=.006+.016*pow(s,1.5);float dx=x-WFX-.002*s;                
      float sheet=exp(-pow(abs(dx)/w,2.2));
      float fall=t/9.;                                                   
      float n=fbm(vec3(dx*650.,(phi-fall)*7.,1.)),n2=fbm(vec3(dx*1900.,(phi-fall*1.15)*22.,5.));
      float streak=.4+1.*pow(n,1.6)+.6*pow(n2,3.);                       
      float fade=smoothstep(0.,.035,s)*step(qw.y,top)*(1.-.5*smoothstep(.5,1.,s))*smoothstep(bot-.012,bot+.012,qw.y);
      float a=sheet*streak*fade*.95;
      a+=exp(-pow(dx/.007,2.))*smoothstep(.002,0.,abs(qw.y-top+.001))*.4;  
      float drops=0.;
      for(int k=0;k<2;k++){float fk=float(k);
        vec2 g=vec2(dx*(900.+500.*fk),(phi-fall*(1.+.1*fk))*(46.+20.*fk));vec2 id=floor(g),f=fract(g)-.5;
        float h=h1(id.x*17.31+id.y*131.7+fk*7.);
        float on=step(.78,h)*(.5+.5*sin(t*(2.+3.*h)+h*40.));
        drops+=on*exp(-(f.x*f.x*14.+f.y*f.y*(3.+6.*s))*6.);}
      float spray=exp(-pow(abs(dx)/(w*1.7),3.));
      a+=drops*spray*fade*.8;
      float yb=qw.y-bot,up=max(yb,0.);
      float wid=.05+1.1*up;
      float warp=fbm(vec3(dx*16.,yb*22.-t*.035,3.));
      float big=fbm(vec3(dx*22.+1.6*warp,yb*30.-t*.07+warp,t*.02));
      float bil=fbm(vec3(dx*55.+1.4*warp,yb*70.-t*.16+.8*warp,t*.03));
      float prof=exp(-pow(abs(dx)/wid,1.6))*exp(-pow(up/.06,1.4))*smoothstep(-.035,0.,yb)*smoothstep(.26,.17,abs(dx))*smoothstep(top+.1,top+.05,qw.y);
      float mist=prof*(.25+1.6*pow(big,1.8)+.8*pow(bil,2.5));
      float mg=0.;{vec2 g=vec2(dx*600.,(qw.y-bot)*600.-t*.8);vec2 id=floor(g),f=fract(g)-.5;   
        mg=step(.86,h1(id.x*13.1+id.y*71.3))*exp(-dot(f,f)*30.);}
      float fa=smoothstep(.07,.05,dep(qs));
      float ma=clamp(mist*1.05,0.,.92)*fa;
      col=mix(col,vec3(.46,.6,.72),ma*.7);                             
      col+=vec3(.75,.88,1.)*a*fa+vec3(.5,.68,.85)*(ma*.45+mg*prof*.7*fa);}}
  if(dc>.03){
    float zc=2./dc;vec3 P=rayDir(qs)*zc*length(vec3(qs,1.));
    vec2 ex=vec2(.0035,0.),ey=vec2(0.,.0035);
    vec3 Px=rayDir(qs+ex)*(2./max(dep(qs+ex),.03))*length(vec3(qs+ex,1.)),Py=rayDir(qs+ey)*(2./max(dep(qs+ey),.03))*length(vec3(qs+ey,1.));
    vec3 N=normalize(cross(Py-P,Px-P));if(dot(N,-P)<0.)N=-N;
    float hgt=P.y-GFY;                                                     
    float bed=smoothstep(1.1,.1,hgt)*smoothstep(26.,16.,zc)*smoothstep(2.6,4.2,zc);   
    if(bed>.001){
      vec2 X=P.xz;
      float surf=0.,crestS=0.;vec2 push=vec2(0.);
      for(int s=0;s<2;s++){vec4 o=uWO[s];vec2 dir=o.zw,per=vec2(-dir.y,dir.x);vec2 rel=X-o.xy;
        float al=dot(rel,dir),bl=dot(rel,per);
        float lat=exp(-pow(bl/1.9,2.));if(lat<.01)continue;
        float face=.6+.7*max(dot(N,-vec3(dir.x,0.,dir.y)),0.)+.2*max(N.y,0.);
        for(int k=0;k<6;k++){vec3 su=uSu[s*6+k];if(su.y<=0.)continue;
          float age=t-su.x;if(age<0.||age>16.)continue;
          float f=-3.8+(3.6+1.8*su.y)*(1.-exp(-age/(3.4+1.6*(1.-su.y))));    
          float I=su.y*(1.-exp(-age/.5))*exp(-age/5.5)*exp(-max(hgt,0.)/.8);
          float ae=al+2.2*max(hgt,0.)+1.1*(fbm(vec3(bl*.55,su.z,age*.12))-.5)+.35*(fbm(vec3(bl*1.8,su.z*3.,age*.2))-.5);   
          float behind=f-ae;if(behind<-.6)continue;
          float soft=1.+blur*1.5;
          float crest=exp(-max(behind,0.)/(.09*soft))*smoothstep(-.03*soft,.0,behind);
          float halo=exp(-abs(behind)/.45)*.35;                               
          float foam=pow(fbm(vec3(X.x*2.,X.y*2.-f*1.4,su.z*7.)),2.)*2.4;
          float tail=exp(-max(behind,0.)/1.4)*step(0.,behind)*foam;
          float layer=mix(.3,1.,smoothstep(-3.6,.8,ae));
          float g=I*(crest*(1.7+.6*foam)+tail+halo)*lat*layer*face;
          surf+=g;crestS+=I*crest*lat;push+=dir*I*crest*lat;}}
      vec2 cp=X*1.6+push*.9;
      float ca=min(caus(cp,t*.45),1.);
      float stir=clamp(crestS*1.5,0.,1.5);
      float lum=dot(col,vec3(.3,.5,.2));
      col*=1.+bed*smoothstep(.03,.25,lum)*(1.-smoothstep(.45,.85,lum))*(.4*(ca-.2)+min(stir,.8)*(ca-.1)*.9);
      vec3 fc1=vec3(0.,.38,1.),fc2=vec3(.3,1.,.95);
      float lowL=exp(-max(hgt,0.)/.28);                                      
      float glow=surf*(.75+.7*ca)*bed*lowL;
      col+=mix(fc1,fc2,clamp(crestS*.6,0.,1.))*glow*1.45;
}}
  if(uB>.5){float l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,.9);
    col=col*(1.+col*.08)/(1.+col*.25)*1.12;
    col+=vec3(-.004,.002,.010)*(1.-smoothstep(0.,.2,l));
    col=max(col-.006,0.);
    float gn=fract(sin(dot(floor(fc)+floor(t*24.)*vec2(17.3,41.9),vec2(12.9898,78.233)))*43758.5453)-.5;   
    col+=gn*.05*(1.-.5*l);}
  col*=1.+7.*uHx*uHx;col=mix(col,vec3(1.,.985,.97),smoothstep(.55,1.,uHx));
  gl_FragColor=vec4(col,1.);}
</script>`,
  run(window, document) {
(() => {
  const EMB = /[?&]embed=1/.test(window.location.search);
  if (EMB) document.body.classList.add('emb');
  let BS = [],
    WB = 0,
    D2A = 0,
    FR2 = 0,
    LQ = -1,
    BA = 0,
    BN = 0,
    BD = false,
    QPT = 0;
  let FLIP = false,
    DT2 = 0;
  let SOLO = !EMB,
    FAILQ = -1,
    RUN = !EMB,
    HT = EMB ? 1 : 0,
    HEAT = HT,
    TS = 0,
    WARM = 0,
    HQ = -1,
    FAST = /[?&]fast=1/.test(window.location.search);
  {
    const m = /[?&]hx=([\d.]+)/.exec(window.location.search);
    if (m) {
      HT = HEAT = +m[1];
      RUN = true;
    }
  }
  let PV = false;
  try {
    PV = !EMB && window.localStorage.getItem('seaPhone') === '1';
  } catch (e) {}
  if (/[?&]pv=1/.test(window.location.search)) PV = true;
  if (window.innerWidth / window.innerHeight < .8) PV = false;
  const VW = () => PV ? Math.round(Math.min(window.innerHeight * .88 * 390 / 844, window.innerWidth * .9)) : window.innerWidth,
    VH = () => PV ? Math.round(VW() * 844 / 390) : window.innerHeight;
  const VX = () => PV ? Math.round((window.innerWidth - VW()) / 2) : 0,
    VY = () => PV ? Math.round((window.innerHeight - VH()) / 2) : 0;
  const PORT = VW() / VH() < .8;
  const IW = PORT ? 1084 : 2400,
    IH = PORT ? 2356 : 1462,
    QH = PORT ? 1.54 : 1,
    SX = PORT ? .7 : 1;
  const ORB = {
    x: 0,
    y: -.173,
    r: .196
  };
  const F = 1,
    PIT = .33,
    cP = Math.cos(PIT),
    sP = Math.sin(PIT);
  function rayDir(qx, qy) {
    const l = Math.hypot(qx, qy, F);
    const x = qx / l,
      y = qy / l,
      z = F / l;
    return [x, y * cP + z * sP, -y * sP + z * cP];
  }
  const od = rayDir(0, -.173),
    gO = od.map(v => v * 14),
    gFY = gO[1] - .196 * 14 / F * .97;
  const rnd = (a, b) => a + Math.random() * (b - a),
    TAU = Math.PI * 2;
  const sstep = (a, b, x) => {
    const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  const PXz = (x, z) => x * (1 + (SX - 1) * sstep(4, 10, z));
  let CINE = false;
  try {
    CINE = window.localStorage.getItem('seaAB') === 'B';
  } catch (e) {}
  if (/[?&]v=b/i.test(window.location.search) || EMB) CINE = true;
  if (/[?&]v=a/i.test(window.location.search)) CINE = false;
  const CAM = [0, 0];
  let ZM = 1;
  function camAt(T) {
    if (!CINE) {
      CAM[0] = CAM[1] = 0;
      ZM = 1;
      return;
    }
    CAM[0] = .10 * Math.sin(T * TAU / 41 + .5) + .04 * Math.sin(T * TAU / 17 + 2.1);
    CAM[1] = .045 * Math.sin(T * TAU / 29 + 1.3) + .02 * Math.sin(T * TAU / 11.3);
    ZM = 1 + .006 * Math.sin(T * TAU / 23 + .7) + .003 * Math.sin(T * TAU / 9.7);
  }
  function proj(x, y, z) {
    const dy = y * cP - z * sP,
      dz = y * sP + z * cP;
    return [x / dz * F - CAM[0] * (1 / dz - 1 / 14), dy / dz * F - CAM[1] * (1 / dz - 1 / 14), dz];
  }
  function projC(X, Y, Z) {
    return [X / Z - CAM[0] * (1 / Z - 1 / 14), Y / Z - CAM[1] * (1 / Z - 1 / 14), Z];
  }
  const shq = z => [-CAM[0] * (1 / z - 1 / 14), -CAM[1] * (1 / z - 1 / 14)];
  const VENTS = [[-9.5, 10, 3.6], [-8.3, 12.5, 2.6], [-11, 13.5, 5.2]];
  const ventQ = VENTS.map(([x, z, h]) => {
    const dy = (gFY + h) * cP - (gO[2] + z) * sP,
      dz = (gFY + h) * sP + (gO[2] + z) * cP;
    return [(gO[0] + PXz(x, z)) / dz, dy / dz, F / dz, dz];
  });
  const C = {};
  for (const k of ['cF', 'cW', 'cM', 'cS', 'cN', 'cT']) {
    const c = document.getElementById(k);
    C[k] = {
      c,
      x: c.getContext('2d')
    };
  }
  let W = 0,
    H = 0,
    DPR = 1,
    ox = 0,
    oy = 0,
    dw = 0,
    dh = 0,
    phone = false,
    HW = 1,
    PQ = 1;
  const glc = document.getElementById('gl');
  const LV = [1.5, 1.25, 1, .85, .7, .6],
    RAWDPR = window.devicePixelRatio || 1;
  const SMALL = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0 && /Macintosh/.test(navigator.userAgent);
  const SQH = (() => {
      try {
        return new URLSearchParams(window.top.location.search).get('sq') === 'hi';
      } catch (e) {
        return false;
      }
    })(),
    SSM = SMALL && !SQH ? .5 : .8;
  if (SMALL) document.body.classList.add('lite');
  let QI0 = SMALL ? SQH ? 4 : 5 : RAWDPR >= 1.5 ? 0 : 2,
    QI = QI0;
  try {
    const q = +window.sessionStorage.getItem('blSeaQ');
    if (q > QI0 && q < LV.length) QI = q;
  } catch (e) {}
  if (!SMALL && QI < 2) QI = 2;
  const saveQ = () => {
    try {
      window.sessionStorage.setItem('blSeaQ', QI);
      window.top.__blEv && window.top.__blEv.push((window.performance.now() / 1000).toFixed(1) + 's  ' + QI);
    } catch (e) {}
  };
  function resize() {
    DPR = Math.min(RAWDPR, 2, Math.max(1, LV[QI]));
    W = VW();
    H = VH();
    document.body.classList.toggle('pv', PV);
    const bs = document.body.style;
    bs.setProperty('--bx', VX() + 'px');
    bs.setProperty('--by', VY() + 'px');
    bs.setProperty('--bw', W + 'px');
    bs.setProperty('--bh', H + 'px');
    for (const k in C) {
      C[k].c.width = W * DPR;
      C[k].c.height = H * DPR;
    }
    const s = Math.max(W / IW, H / IH);
    dw = IW * s;
    dh = IH * s;
    ox = (W - dw) / 2;
    oy = (H - dh) / 2;
    phone = PORT;
    PQ = dh / QH;
    HW = W / 2 / PQ;
    const gd = Math.min(RAWDPR, LV[QI]);
    glc.width = Math.round(W * gd);
    glc.height = Math.round(H * gd);
    GD = gd;
    if (typeof R3 !== 'undefined' && R3.cv) {
      R3.cv.width = W * DPR;
      R3.cv.height = H * DPR;
    }
    applyBlur();
  }
  let GD = 1;
  const QX = q => (ox + dw / 2 + (ORB.x + (q - ORB.x) * ZM) * PQ) * DPR,
    QY = q => (oy + dh / 2 - (ORB.y + (q - ORB.y) * ZM) * PQ) * DPR,
    QS = v => v * PQ * DPR * ZM;
  const cocPx = z => 0;
  function applyBlur() {
    document.body.classList.toggle('cine', CINE);
    document.getElementById('bA').classList.toggle('on', !CINE);
    document.getElementById('bB').classList.toggle('on', CINE);
  }
  function setMode(b) {
    CINE = b;
    try {
      window.localStorage.setItem('seaAB', b ? 'B' : 'A');
    } catch (e) {}
    resize();
  }
  document.getElementById('bA').onclick = () => setMode(false);
  {
    const bp = document.getElementById('bP');
    if (window.innerWidth / window.innerHeight < .8 && !PV) bp.style.display = 'none';
    bp.classList.toggle('on', PV);
    bp.onclick = () => {
      const on = !PV;
      let ok = false;
      try {
        window.localStorage.setItem('seaPhone', on ? '1' : '0');
        ok = true;
      } catch (e) {}
      if (ok && !/[?&]pv=1/.test(window.location.search)) window.location.reload();else window.location.search = on ? '?pv=1' : '';
    };
  }
  document.getElementById('bB').onclick = () => setMode(true);
  window.addEventListener('keydown', e => {
    if (e.key === 'a' || e.key === 'A') setMode(false);
    if (e.key === 'b' || e.key === 'B') setMode(true);
  });
  let DM = null,
    DMW = 0,
    DMH = 0;
  function depthAt(qx, qy) {
    if (!DM) return 0;
    const ix = DMW / 2 + qx * DMH / QH | 0,
      iy = DMH * (.5 - qy / QH) | 0;
    if (ix < 0 || iy < 0 || ix >= DMW || iy >= DMH) return 0;
    return DM[(iy * DMW + ix) * 4] / 255;
  }
  const vis = (qx, qy, z) => depthAt(qx, qy) <= 2 / z + .012 ? 1 : 0;
  const sprites = {};
  function sprite(rgb) {
    const k = rgb.join(',');
    if (sprites[k]) return sprites[k];
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
    const core = rgb.map(v => Math.round(v + (255 - v) * .45));
    gr.addColorStop(0, `rgba(${core},1)`);
    gr.addColorStop(.12, `rgba(${rgb},1)`);
    gr.addColorStop(.4, `rgba(${rgb},.35)`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.fillRect(0, 0, 64, 64);
    return sprites[k] = c;
  }
  const bokehs = {};
  function bokeh(rgb) {
    const k = rgb.join(',');
    if (bokehs[k]) return bokehs[k];
    const c = document.createElement('canvas');
    c.width = c.height = 64;
    const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 0, 32, 32, 31);
    gr.addColorStop(0, `rgba(${rgb},.55)`);
    gr.addColorStop(.78, `rgba(${rgb},.7)`);
    gr.addColorStop(.9, `rgba(${rgb},1)`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.beginPath();
    g.arc(32, 32, 31, 0, TAU);
    g.fill();
    return bokehs[k] = c;
  }
  function dot(cx, spr, x, y, r, a) {
    if (a <= .003) return;
    cx.globalAlpha = Math.min(a, 1);
    cx.drawImage(spr, x - r, y - r, 2 * r, 2 * r);
  }
  function point(cx, rgb, x, y, r, a, z) {
    if (a <= .003) return;
    if (CINE) {
      const c = cocPx(z) * .8;
      if (c > r * 1.6) {
        const k = Math.min(1, Math.pow(r * 1.6 / c, 2) * 2.2);
        dot(C.cT.x, bokeh(rgb), x, y, c, a * k);
        return;
      }
    }
    dot(cx, sprite(rgb), x, y, r, a);
  }
  function orbHide(qx, qy) {
    const d = Math.hypot(qx - ORB.x, qy - ORB.y);
    return Math.min(1, Math.max(0, (d - ORB.r * 1.05) / (ORB.r * .35)));
  }
  const P = {
    x: 9,
    y: 9,
    on: false
  };
  function setP(e) {
    const t = e.touches ? e.touches[0] : e;
    if (!t) return;
    const qx = (t.clientX - VX() - ox - dw / 2) / PQ,
      qy = (dh / 2 - (t.clientY - VY() - oy)) / PQ;
    P.x = ORB.x + (qx - ORB.x) / ZM;
    P.y = ORB.y + (qy - ORB.y) / ZM;
    P.on = true;
    document.getElementById('hint').style.opacity = 0;
  }
  window.addEventListener('pointermove', setP);
  window.addEventListener('pointerdown', setP);
  window.addEventListener('touchstart', setP, {
    passive: true
  });
  window.addEventListener('touchmove', setP, {
    passive: true
  });
  window.addEventListener('pointerleave', () => P.on = false);
  window.addEventListener('message', e => {
    if (e.source !== window.parent) return;
    const d = e.data;
    if (!d || d.sea !== 1) return;
    if ('fast' in d) FAST = !!d.fast;
    if ('solo' in d && !!d.solo !== SOLO) {
      SOLO = !!d.solo;
      PERF.start = 0;
      PERF.acc = 0;
      PERF.n = 0;
    }
    if ('run' in d) {
      const r_ = !!d.run;
      if (r_ && !RUN) {
        try {
          const v_ = window.sessionStorage.getItem('blSeaQ'),
            q = +v_;
          if (!SMALL && v_ != null && q !== QI && q < LV.length) {
            QI = q;
            resize();
          }
        } catch (e) {}
      }
      RUN = r_;
    }
    if ('tx' in d) {
      XF.tx = +d.tx;
      XF.s = +d.s;
      XF.w = +d.w;
      XF.cx = +d.cx;
      XF.cy = +d.cy;
      XF.df = +d.df;
      XF.gl = +d.gl;
      XF.rz = 'rz' in d ? +d.rz : .07;
      XF.vg = 'vg' in d ? +d.vg : .6;
      XF.ds = 'ds' in d ? +d.ds : 1;
      XF.tb = 'tb' in d ? +d.tb : 0;
      XF.dk = 'dk' in d ? +d.dk : 0;
      XF.sm = 'sm' in d ? +d.sm : 0;
    }
    if (d.hv) XF.hv = d.hv;
    if (d.bk) XF.bk = d.bk;
    if ('h' in d) HT = +d.h;
    if (d.px != null) setP({
      clientX: d.px,
      clientY: d.py
    });
  });
  window.addEventListener('touchend', () => P.on = false);
  const BURST = [[], [], []];
  function scheduleBursts(T) {
    for (let i = 0; i < 3; i++) {
      const L = BURST[i];
      let last = L.length ? L[L.length - 1][0] : T - rnd(0, 4);
      while (last < T + 2) {
        const gap = Math.random() < .18 ? rnd(8, 16) : rnd(1.2, 7);
        last += gap;
        const a = .15 + 1.25 * Math.pow(Math.random(), 2.2);
        L.push([last, a, rnd(.7, 2.6) * (.7 + .4 * a)]);
      }
      while (L.length > 5 && L[0][0] < T - 30) L.shift();
    }
  }
  function ventE(i, T) {
    let e = 0;
    for (const [st, A, D] of BURST[i]) {
      const x = (T - st) / D;
      if (x > 0) e += A * x * Math.exp(1 - x);
    }
    return e;
  }
  const FORCE = /[?&]surf=1/.test(window.location.search);
  const SURF = [{
    on: FORCE,
    next: rnd(1, 4),
    L: [],
    sp: rnd(0, TAU)
  }, {
    on: FORCE,
    next: rnd(5, 10),
    L: [],
    sp: rnd(0, TAU)
  }];
  function scheduleSurf(T) {
    for (const s of SURF) {
      if (T > s.next && !FORCE) {
        s.on = !s.on;
        s.next = T + (s.on ? rnd(8, 20) : rnd(5, 15));
        if (s.on) s.t = T;
      }
      const set = .5 + .5 * Math.sin(T * TAU / 48 + s.sp);
      if (s.on && (!s.t || T >= s.t)) {
        s.L.push([T, rnd(.35, .8) * (.45 + .55 * set), rnd(0, 50)]);
        s.t = T + rnd(.8, 1.3) * (7 - 4.4 * set);
      }
      while (s.L.length > 6) s.L.shift();
    }
  }
  function floorAt(qx, qy) {
    const d = rayDir(qx, qy);
    const t = gFY / d[1];
    return [d[0] * t, d[2] * t];
  }
  let WO = [];
  function placeSurf() {
    const xL = Math.min(.58, HW * .7);
    const y = PORT ? -.46 : -.43,
      a = floorAt(-xL, y),
      b = floorAt(xL, y);
    const n = v => {
      const l = Math.hypot(v[0], v[1]);
      return [v[0] / l, v[1] / l];
    };
    WO = [[a[0], a[1], ...n([-.75, -.66])], [b[0], b[1], ...n([.75, -.66])]];
  }
  class Jelly {
    constructor(R, rgb, k, n) {
      this.R = R;
      this.rgb = rgb;
      this.spr = sprite(rgb);
      this.sprB = sprite(rgb.map(v => Math.min(255, v + 35)));
      this.sprD = sprite([80, 100, 125]);
      this.ph = rnd(0, TAU);
      this.per = rnd(3., 4.8);
      this.seed = rnd(0, 100);
      const N = phone ? 110 : 170;
      this.dome = [];
      for (let i = 0; i < N; i++) {
        const u = Math.random(),
          th = Math.acos(1 - u * .97) * 1.02,
          ph = rnd(0, TAU);
        this.dome.push([th, ph, rnd(.6, 1)]);
      }
      this.tent = [];
      const nt = phone ? 10 : 14;
      for (let j = 0; j < nt; j++) this.tent.push({
        a: j / nt * TAU + rnd(-.1, .1),
        L: rnd(2.2, 3.8),
        w: rnd(0, TAU)
      });
      this.arms = [0, 1, 2, 3].map(j => ({
        a: j * TAU / 4 + .4,
        L: rnd(1.3, 2.0),
        w: rnd(0, TAU)
      }));
      this.ang = k / n * TAU + rnd(-.2, .2);
      this.rx = (.31 + .13 * (k * .618 % 1)) * (phone ? .8 : 1);
      this.ry = .25 + .1 * ((k * .382 + .3) % 1);
      this.cyO = rnd(.0, .04);
      this.dir = k % 2 ? -1 : 1;
      this.om = rnd(.035, .05);
      this.tilt = rnd(.15, .6);
      this.yaw = rnd(0, TAU);
      this.head = 0;
      this.glow = 1;
      this.go = 1;
      this.away = 9;
    }
    update(t, dt) {
      const p = (t / this.per + this.ph / TAU) % 1,
        push = Math.pow(Math.max(Math.sin(p * TAU), 0), 3);
      this.pulse = push * this.go;
      const hit = P.on && Math.hypot(P.x - this.x, P.y - this.y) < this.R * 2.6;
      this.away = hit ? 0 : this.away + dt;
      const want = this.away > 1.5 ? 1 : 0;
      this.glow += (want - this.glow) * Math.min(1, dt * (want ? .9 : 3.));
      this.go += (want - this.go) * Math.min(1, dt * (want ? .6 : 5.));
      this.ang += this.dir * this.om * (.4 + 1.2 * push) * dt * this.go;
      const ex = Math.cos(this.ang),
        ey = Math.sin(this.ang);
      this.x = ORB.x + this.rx * ex;
      this.y = ORB.y + this.cyO + this.ry * ey + .03 * Math.sin(t * .07 + this.seed);
      this.back = 0;
      const tx = -ey * this.dir,
        ty = ex * this.dir;
      this.head += (Math.max(-.7, Math.min(.7, Math.atan2(tx, Math.abs(ty) + .6))) - this.head) * Math.min(1, dt * .5);
      this.yaw += dt * .05 * this.go;
    }
    draw(t) {
      const cx = C.cS.x;
      const R = this.R,
        cxq = this.x,
        cyq = this.y,
        c = 1 - .13 * this.pulse,
        hgt = .62 * (1 + .1 * this.pulse);
      const lean = -this.head,
        cl = Math.cos(lean),
        sl = Math.sin(lean),
        ct = Math.cos(this.tilt),
        st = Math.sin(this.tilt);
      const cy_ = Math.cos(this.yaw),
        sy_ = Math.sin(this.yaw);
      const A0 = .55 + .45 * Math.min(1, R / .03);
      const g = this.glow,
        A = A0 * g,
        AD = A0 * (1 - g) * .45;
      const px = QS(R) * .06 + .6 * DPR;
      const P3 = (x, y, z) => {
        const x1 = x * cy_ - z * sy_,
          z1 = x * sy_ + z * cy_;
        const y2 = y * ct - z1 * st,
          z2 = y * st + z1 * ct;
        const X = x1 * cl - y2 * sl,
          Y = x1 * sl + y2 * cl;
        return [cxq + X * R, cyq + Y * R, z2];
      };
      const domeAt = (th, ph, k = 1) => {
        const r = Math.sin(th) * c * k;
        return P3(r * Math.cos(ph), Math.cos(th) * hgt * k, r * Math.sin(ph));
      };
      const D = (spr, x, y, r, a) => {
        dot(cx, spr, x, y, r, a * A);
        if (AD > .003) dot(cx, this.sprD, x, y, r, a * AD);
      };
      const [gx, gy] = P3(0, .25, 0);
      dot(cx, this.spr, QX(gx), QY(gy), QS(R) * 2.3, .2 * A);
      dot(cx, this.spr, QX(gx), QY(gy), QS(R) * 1.0, .26 * A);
      for (const [th, ph, b] of this.dome) {
        const [x, y, z] = domeAt(th, ph);
        const edge = Math.pow(Math.sin(th), 5);
        D(this.spr, QX(x), QY(y), px, (.05 + .42 * edge) * b * (z > 0 ? 1 : .7));
      }
      for (let i = 0; i < 40; i++) {
        const ph = i / 40 * TAU;
        const [x, y] = domeAt(1.58, ph);
        const run = .5 + .5 * Math.sin(ph * 6 - t * 1.4);
        D(this.sprB, QX(x), QY(y), px * 1.1, .15 + .35 * run * g);
      }
      for (let k = 0; k < 8; k++) {
        const ph = k / 8 * TAU + .2;
        for (let j = 0; j < 8; j++) {
          const s = (j / 8 + t * .12 * g + k * .13) % 1;
          const [x, y] = domeAt(.1 + s * 1.45, ph, .96);
          D(this.sprB, QX(x), QY(y), px * 1.1, .25 + .6 * Math.sin(s * Math.PI));
        }
      }
      for (let k = 0; k < 4; k++) {
        const a0 = k * TAU / 4 + .4;
        for (let j = 0; j < 12; j++) {
          const s = j / 12,
            ang = a0 + (s - .5) * 1.5;
          const th = Math.asin(.38 + .05 * Math.sin(s * Math.PI * 2 + t));
          const [x, y] = domeAt(th, ang, .9);
          const fl = .5 + .5 * Math.sin(s * TAU * 2 - t * 1.8 + k);
          D(this.sprB, QX(x), QY(y), px * 1.2, .15 + .4 * fl);
        }
      }
      for (const a of this.arms) {
        for (let j = 0; j < 14; j++) {
          const s = j / 14,
            v = s * a.L;
          const sw = .12 * Math.sin(t * .9 + a.w + v * 2.2) * s,
            fr = .06 * Math.sin(v * 14 + t * 2 + a.w);
          const [x, y] = P3(Math.cos(a.a) * .15 * (1 + s) + sw + fr, -.05 - v * c, Math.sin(a.a) * .15);
          D(this.spr, QX(x), QY(y), px * 1.1, .4 * (1 - s));
        }
      }
      const pushBack = this.pulse * .4;
      for (const tt of this.tent) {
        const bx = Math.cos(tt.a) * c,
          bz = Math.sin(tt.a) * c;
        for (let j = 1; j < 20; j++) {
          const s = j / 20,
            v = s * tt.L * (1 + pushBack * .2);
          const sw = .16 * Math.sin(t * .7 + tt.w + v * 1.6) * s;
          const [x, y] = P3(bx * (1 - .3 * s) + sw, -.02 - v, bz * (1 - .3 * s));
          D(this.spr, QX(x), QY(y), px * .75, .36 * (1 - s));
        }
      }
    }
  }
  const FISHC = [[44, 56, 74], [60, 50, 76], [36, 64, 70], [72, 60, 48], [52, 54, 62], [32, 48, 64], [66, 46, 58]];
  const FLUO = [[60, 200, 210], [140, 110, 255], [90, 220, 170], [80, 150, 255], [200, 120, 220]];
  const WATER = [6, 18, 30];
  class School {
    constructor(n, q0, dist, spread, len, path, vmul, layer) {
      if (PORT) {
        q0 = [q0[0] * .55, q0[1]];
        spread = [spread[0] * .6, spread[1], spread[2]];
        path = [path[0] * .6, path[1], path[2], path[3]];
      }
      const d = rayDir(q0[0], q0[1]);
      this.c0 = d.map(v => v * dist);
      this.sp = spread;
      this.len = len;
      this.path = path;
      this.vm = vmul || 1;
      this.layer = layer;
      this.f = [];
      this.seed = rnd(0, 100);
      for (let i = 0; i < n; i++) {
        let ox_, oy_, oz_;
        do {
          ox_ = rnd(-1, 1);
          oy_ = rnd(-1, 1);
          oz_ = rnd(-1, 1);
        } while (ox_ * ox_ + oy_ * oy_ + oz_ * oz_ > 1);
        const c = FISHC[i % FISHC.length],
          k = rnd(.8, 1.15);
        this.f.push({
          o: [ox_ * spread[0], oy_ * spread[1], oz_ * spread[2]],
          p: [this.c0[0] + ox_ * spread[0], this.c0[1] + oy_ * spread[1], this.c0[2] + oz_ * spread[2]],
          v: [0, 0, 0],
          w: rnd(0, TAU),
          s: rnd(.8, 1.2),
          col: c.map(v => v * k),
          fl: FLUO[Math.random() * FLUO.length | 0],
          fb: Math.random() < .85 ? rnd(.5, 1) : 0
        });
      }
    }
    centre(t) {
      const a = this.path,
        s = this.seed;
      return [this.c0[0] + a[0] * Math.sin(t * a[3] + s), this.c0[1] + a[1] * Math.sin(t * a[3] * 1.37 + s * 2), this.c0[2] + a[2] * Math.sin(t * a[3] * .71 + s * 3)];
    }
    update(t, dt) {
      const c = this.centre(t),
        c2 = this.centre(t + .5);
      const vs = [(c2[0] - c[0]) * 2, (c2[1] - c[1]) * 2, (c2[2] - c[2]) * 2];
      const k = Math.min(1, dt * 1.2),
        br = 1 + .15 * Math.sin(t * .13 + this.seed);
      for (const a of this.f) {
        const p = a.p,
          o = a.o;
        const tx = c[0] + o[0] * br,
          ty = c[1] + o[1] * br,
          tz = c[2] + o[2] * br;
        const sx = .11,
          swx = Math.sin(p[1] * sx * 3 + t * .31 + a.w) - Math.sin(p[2] * sx * 2 + t * .23),
          swy = Math.sin(p[2] * sx * 2.6 + t * .27) * .4 - Math.sin(p[0] * sx * 2.2 + t * .19) * .4,
          swz = Math.sin(p[0] * sx * 2.4 + t * .29) - Math.sin(p[1] * sx * 3.1 + t * .33);
        const amp = this.sp[0] * .08;
        let dx = vs[0] + (tx - p[0]) * .35 + swx * amp,
          dy = vs[1] + (ty - p[1]) * .35 + swy * amp,
          dz = vs[2] + (tz - p[2]) * .35 + swz * amp;
        if (P.on) {
          const [qx, qy, dd] = proj(p[0], p[1], p[2]);
          const ex = qx - P.x,
            ey = qy - P.y,
            d = Math.hypot(ex, ey),
            r = .09;
          if (d < r) {
            const f = (1 - d / r) * 4 * dd;
            dx += ex / (d + 1e-4) * f;
            dy += ey / (d + 1e-4) * f * .6;
          }
        }
        a.v[0] += (dx - a.v[0]) * k;
        a.v[1] += (dy - a.v[1]) * k;
        a.v[2] += (dz - a.v[2]) * k;
        p[0] += a.v[0] * dt * this.vm;
        p[1] += a.v[1] * dt * this.vm;
        p[2] += a.v[2] * dt * this.vm;
      }
    }
    draw(t) {
      const cx = C[this.layer].x,
        L0 = this.len;
      const list = this.f.map(a => {
        const q = proj(a.p[0], a.p[1], a.p[2]);
        return [q, a];
      }).filter(e => e[0][2] > 1).sort((A, B) => B[0][2] - A[0][2]);
      cx.globalCompositeOperation = 'source-over';
      for (const [[qx, qy, dz], a] of list) {
        const fog = 1 - Math.exp(-Math.max(dz - 3, 0) * .045);
        const hide = orbHide(qx, qy) * vis(qx, qy, dz);
        if (hide <= 0) continue;
        const L = QS(L0 * a.s / dz),
          Wd = L * .27;
        if (L < .6) continue;
        const v = a.v,
          n = Math.hypot(v[0], v[1], v[2]) + 1e-5;
        const [hx, hy] = proj(a.p[0] + v[0] / n * .3, a.p[1] + v[1] / n * .3, a.p[2] + v[2] / n * .3);
        let ux = QX(hx) - QX(qx),
          uy = QY(hy) - QY(qy);
        const ul = Math.hypot(ux, uy) + 1e-5;
        const fore = Math.min(1, ul / (QS(.3 / dz) + 1e-5));
        const ang = Math.atan2(uy, ux);
        const flash = Math.pow(Math.max(0, Math.sin(ang * 2 + t * .3 + a.w * .2)), 12) * (1 - fog);
        const col = a.col.map((c, i) => (c + 150 * flash) * (1 - fog) + WATER[i] * fog);
        const X = QX(qx),
          Y = QY(qy),
          Ll = L * (.35 + .65 * fore);
        cx.setTransform(1, 0, 0, 1, X, Y);
        cx.rotate(ang);
        cx.globalAlpha = hide * (1 - .55 * fog);
        cx.fillStyle = `rgb(${col[0] | 0},${col[1] | 0},${col[2] | 0})`;
        cx.beginPath();
        cx.ellipse(0, 0, Ll * .5, Wd * .5, 0, 0, TAU);
        cx.fill();
        if (L > 2.5) {
          const tail = Math.sin(t * 9 * a.s + a.w) * .35;
          cx.beginPath();
          cx.moveTo(-Ll * .42, 0);
          cx.lineTo(-Ll * .75, Wd * .55 + tail * Wd);
          cx.lineTo(-Ll * .75, -Wd * .55 + tail * Wd);
          cx.closePath();
          cx.fill();
        }
      }
      cx.globalCompositeOperation = 'lighter';
      for (const [[qx, qy, dz], a] of list) {
        if (!a.fb) continue;
        const fog = 1 - Math.exp(-Math.max(dz - 3, 0) * .045);
        const L = QS(L0 * a.s / dz);
        if (L < 2) continue;
        const al = a.fb * (1 - fog) * .42 * orbHide(qx, qy) * vis(qx, qy, dz);
        if (al < .01) continue;
        const v = a.v,
          n = Math.hypot(v[0], v[1], v[2]) + 1e-5;
        const [hx, hy] = proj(a.p[0] + v[0] / n * .3, a.p[1] + v[1] / n * .3, a.p[2] + v[2] / n * .3);
        const ang = Math.atan2(QY(hy) - QY(qy), QX(hx) - QX(qx));
        cx.setTransform(1, 0, 0, 1, QX(qx), QY(qy));
        cx.rotate(ang);
        cx.globalAlpha = al * (.45 + .55 * Math.pow(.5 + .5 * Math.sin(t * .35 + a.w), 2));
        cx.fillStyle = `rgb(${a.fl[0]},${a.fl[1]},${a.fl[2]})`;
        cx.fillRect(-L * .32, -Math.max(.4, L * .025), L * .62, Math.max(.8, L * .05));
      }
      cx.setTransform(1, 0, 0, 1, 0, 0);
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    }
  }
  const LIQ = (() => {
    const w = 256,
      h = 96,
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    const im = g.createImageData(w, h);
    const hs = (x, y) => {
      const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
      return n - Math.floor(n);
    };
    const vn = (x, y) => {
      const i = Math.floor(x),
        j = Math.floor(y),
        fx = x - i,
        fy = y - j,
        u = fx * fx * (3 - 2 * fx),
        v = fy * fy * (3 - 2 * fy);
      const a = hs(i, j),
        b = hs(i + 1, j),
        c2 = hs(i, j + 1),
        d = hs(i + 1, j + 1);
      return a + (b - a) * u + (c2 - a) * v + (a - b - c2 + d) * u * v;
    };
    const per = (x, y, f) => {
      let s = 0,
        a = .5;
      for (let k = 0; k < 4; k++) {
        s += a * vn(x * f, y * f);
        f *= 2;
        a *= .5;
      }
      return s;
    };
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const X = x / w * 6,
        Y = y / h * 2.25;
      const wx = per(X + 3.1, Y, 1),
        wy = per(X, Y + 7.7, 1);
      const v = per(X + wx * 1.6, Y + wy * 1.6, 1.3);
      const fil = Math.pow(1 - Math.abs(Math.sin(v * 11)), 8);
      const ph = v * 5.5 + X * .25;
      const k = Math.min(1, fil * 1.6) * (.45 + .55 * per(X * 2, Y * 2, 2));
      const o = (y * w + x) * 4;
      for (let ch = 0; ch < 3; ch++) {
        const film = .5 + .5 * Math.cos(TAU * (ph + ch / 3));
        im.data[o + ch] = Math.min(255, 4 + (film * .8 + .35 * Math.pow(fil, 3)) * 255 * k * 1.15);
      }
      im.data[o + 3] = 255;
    }
    g.putImageData(im, 0, 0);
    return c;
  })();
  const SHAPES = {
    barracuda(t, ph) {
      const b = Math.sin(t * 5 + ph);
      const up = [[.5, .004], [.46, .026], [.38, .05], [.25, .068], [.1, .078], [.03, .08], [0, .13], [-.045, .08], [-.18, .07], [-.24, .066], [-.27, .1], [-.31, .058], [-.38, .034], [-.43, .019]];
      const tail = [[-.47 + .01 * b, .072 + .012 * b], [-.535 + .015 * b, .105 + .02 * b], [-.5, .034], [-.505, 0], [-.5, -.034], [-.535 - .015 * b, -.105 + .02 * b], [-.47 - .01 * b, -.072 + .012 * b]];
      const lo = [[-.43, -.019], [-.36, -.034], [-.3, -.055], [-.265, -.09], [-.22, -.06], [-.1, -.068], [.1, -.066], [.3, -.046], [.44, -.02], [.515, -.008]];
      return {
        poly: up.concat(tail, lo),
        lines: []
      };
    },
    angel(t, ph) {
      const s = Math.sin(t * 1.6 + ph),
        f = Math.sin(t * 2.4 + ph * 2);
      return {
        poly: [[.46, 0], [.4, .1], [.3, .22], [.14, .34], [0, .4], [-.14, .56], [-.3 + .03 * s, .84], [-.37 + .03 * s, .86], [-.26, .5], [-.24, .32], [-.3, .13], [-.48 + .025 * f, .26], [-.6 + .025 * f, .16], [-.58, 0], [-.6 - .025 * f, -.16], [-.48 - .025 * f, -.26], [-.3, -.13], [-.22, -.32], [-.24, -.52], [-.34 - .03 * s, -.86], [-.28 - .03 * s, -.88], [-.12, -.56], [0, -.4], [.14, -.34], [.3, -.22], [.4, -.1]],
        lines: [[[.16, -.3], [.06, -.5], [-.06 + .04 * s, -.76], [-.14 + .06 * s, -1.0]], [[.19, -.29], [.1, -.48], [-.01 + .05 * s, -.72], [-.07 + .07 * s, -.94]]]
      };
    },
    ray(t, ph) {
      const fp = t * 1.15 + ph,
        k = .72;
      const v = l => .26 * Math.pow(l, 1.5) * Math.sin(fp - l * 1.2);
      const wing = [[.42, .18], [.3, .4], [.12, .72], [-.02, .98], [-.1, 1.08], [-.13, .95], [-.19, .7], [-.26, .42], [-.32, .2], [-.37, .08]];
      const m = (x, l) => [x, l * k + v(Math.abs(l))];
      const pts = [m(.46, 0), m(.5, .06), m(.57, .11), m(.5, .15)];
      for (const [x, l] of wing) pts.push(m(x, l));
      pts.push(m(-.41, .03), m(-.41, -.03));
      for (let i = wing.length - 1; i >= 0; i--) pts.push(m(wing[i][0], -wing[i][1]));
      pts.push(m(.5, -.15), m(.57, -.11), m(.5, -.06));
      const ts = Math.sin(t * .8 + ph);
      return {
        poly: pts,
        lines: [[[-.41, 0], [-.75, .02 * ts], [-1.2, .05 * ts]]]
      };
    },
    squid(t, ph) {
      const pp = ((t / 2.6 + ph) % 1 + 1) % 1,
        jet = pp < .25 ? Math.sin(pp / .25 * Math.PI) : 0,
        c = 1 - .15 * jet;
      const poly = [[.52, 0], [.42, .15], [.3, .13], [.27, .06 * c], [.05, .075 * c], [-.08, .07 * c], [-.12, .052], [-.17, .06], [-.21, .04], [-.23, 0], [-.21, -.04], [-.17, -.06], [-.12, -.052], [-.08, -.07 * c], [.05, -.075 * c], [.27, -.06 * c], [.3, -.13], [.42, -.15]];
      const lines = [];
      for (let i = 0; i < 10; i++) {
        const y0 = (i / 9 - .5) * .07,
          Lr = i === 2 || i === 7 ? .78 : .42,
          arm = [];
        for (let j = 0; j <= 8; j++) {
          const s = j / 8;
          arm.push([-.22 - s * Lr * (1 + .1 * jet), y0 * (1 - .3 * s) * (1 - .6 * jet) + .03 * Math.sin(s * 6 - t * 3 + i) * s]);
        }
        lines.push(arm);
      }
      return {
        poly,
        lines,
        jet
      };
    }
  };
  function resample(poly, closed, step) {
    const out = [];
    const n = poly.length,
      m = closed ? n : n - 1;
    let carry = 0;
    for (let i = 0; i < m; i++) {
      const a = poly[i],
        b = poly[(i + 1) % n];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
      let s = carry;
      while (s < l) {
        const u = s / l;
        out.push([a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]);
        s += step;
      }
      carry = s - l;
    }
    return out;
  }
  const SPEC = {
    barracuda: {
      len: 1.1,
      speed: 1.0,
      Z: [8, 11],
      y: [-.06, .14]
    },
    angel: {
      len: .5,
      speed: .3,
      Z: [7, 9],
      y: [-.08, .12]
    },
    ray: {
      len: 1.3,
      speed: .5,
      Z: [10, 12],
      y: [.0, .16]
    },
    squid: {
      len: .45,
      speed: .3,
      Z: [6.5, 8],
      y: [-.1, .1]
    }
  };
  class Critter {
    constructor(kind, X, Y, Z, dir, ph) {
      this.k = kind;
      this.X = X;
      this.Y = Y;
      this.Z = Z;
      this.dir = dir;
      this.ph = ph;
      this.sp = SPEC[kind];
      this.Y0 = Y;
      this.wob = rnd(0, TAU);
      this.s = rnd(.88, 1.12);
      this.vx = dir * this.sp.speed;
      this.vy = 0;
      this.burst = 0;
      this.fore = 1;
    }
    update(t, dt) {
      const sp = this.sp;
      let v = sp.speed * this.s;
      if (this.k === 'squid') {
        const pp = ((t / 2.6 + this.ph) % 1 + 1) % 1;
        v *= pp < .25 ? 1 + 2.2 * Math.sin(pp / .25 * Math.PI) : .55;
      }
      if (this.k === 'barracuda') {
        this.burst = Math.max(0, this.burst - dt * .4);
        if (Math.random() < dt * .03) this.burst = 1;
        v *= 1 + 1.6 * this.burst * this.burst;
      }
      let vx = this.dir * v,
        vy = .12 * Math.cos(t * .23 + this.wob) * v + (this.Y0 - this.Y) * .2;
      if (P.on) {
        const [qx, qy] = projC(this.X, this.Y, this.Z);
        const ex = qx - P.x,
          ey = qy - P.y,
          d = Math.hypot(ex, ey),
          r = .1;
        if (d < r) {
          vy += ey / (d + 1e-4) * (1 - d / r) * 3;
          vx += ex / (d + 1e-4) * (1 - d / r) * 1.5;
        }
      }
      this.vx += (vx - this.vx) * Math.min(1, dt * 1.5);
      this.vy += (vy - this.vy) * Math.min(1, dt * 1.5);
      this.X += this.vx * dt;
      this.Y += this.vy * dt;
    }
    out() {
      const qx = this.X / this.Z;
      return this.dir > 0 ? qx > HW + .25 : qx < -HW - .25;
    }
    draw(t) {
      const [qx, qy, Z] = projC(this.X, this.Y, this.Z);
      const hide = orbHide(qx, qy) * .98 + .02;
      if (!vis(qx, qy, Z)) return;
      const fog = 1 - Math.exp(-Math.max(Z - 3, 0) * .045),
        L = QS(this.sp.len * this.s / Z),
        X = QX(qx),
        Y = QY(qy);
      const ang = this.ang !== undefined ? this.ang : Math.atan2(-this.vy, this.vx),
        fl = Math.cos(ang) < 0 ? -1 : 1,
        ca = Math.cos(ang) * this.fore,
        sa = Math.sin(ang) * this.fore;
      const sh = SHAPES[this.k](t, this.ph);
      const cx = C.cN.x;
      const path = () => {
        cx.beginPath();
        sh.poly.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]));
        cx.closePath();
      };
      cx.setTransform(1, 0, 0, 1, X, Y);
      cx.rotate(ang);
      cx.scale(L * this.fore, -L * fl);
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = hide * (1 - .5 * fog);
      path();
      cx.fillStyle = 'rgb(4,6,11)';
      cx.fill();
      cx.lineCap = 'round';
      cx.lineJoin = 'round';
      for (const ln of sh.lines) {
        cx.beginPath();
        ln.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]));
        cx.strokeStyle = 'rgb(4,6,11)';
        cx.lineWidth = this.k === 'squid' ? .022 : .012;
        cx.stroke();
      }
      cx.save();
      path();
      cx.clip();
      cx.globalCompositeOperation = 'lighter';
      cx.globalAlpha = hide * (1 - fog) * .9;
      const sc_ = 1.25 / L,
        pw = LIQ.width * sc_,
        ph_ = LIQ.height * sc_,
        off = ((t * .06 + this.ph * .3) % pw + pw) % pw;
      for (let xx = -1.3 + off - pw; xx < 1.3; xx += pw) for (let yy = -1.2; yy < 1.2; yy += ph_) cx.drawImage(LIQ, xx, yy, pw, ph_);
      const gr = cx.createLinearGradient(0, .12, 0, -.1);
      gr.addColorStop(0, 'rgba(120,150,190,.2)');
      gr.addColorStop(1, 'rgba(0,0,0,0)');
      cx.globalAlpha = hide * (1 - fog);
      cx.fillStyle = gr;
      cx.fillRect(-1.2, -1, 2.4, 2);
      cx.restore();
      cx.globalCompositeOperation = 'lighter';
      cx.globalAlpha = hide * (1 - fog) * .22;
      path();
      cx.strokeStyle = 'rgb(150,190,230)';
      cx.lineWidth = Math.max(.6 * DPR / L, .006);
      cx.stroke();
      cx.setTransform(1, 0, 0, 1, 0, 0);
      const step = Math.max(2.6 * DPR / L, .01),
        pts = resample(sh.poly, true, step);
      for (const ln of sh.lines) pts.push(...resample(ln, false, step * 1.4));
      const r = Math.max(1.15 * DPR, L * .012),
        A = hide * (1 - fog);
      for (let i = 0; i < pts.length; i++) {
        const tw = Math.pow(Math.max(0, Math.sin(t * (1.1 + i * .37 % 1 * 1.6) + this.ph * 5 + i * 1.7)), 8);
        if (tw < .04) continue;
        const [x, y] = pts[i];
        const px = X + L * (x * ca + fl * y * Math.sin(ang)),
          py = Y + L * (x * sa - fl * y * Math.cos(ang));
        if (CINE && tw > .8 && i % 3 === 0) point(cx, [200, 225, 255], px, py, r, tw * A * .5, Z);
        dot(cx, sprite([215, 232, 255]), px, py, r, tw * A);
      }
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    }
  }
  class Swimmer extends Critter {
    constructor(kind, q0, qy, Zc, Az, Aq, per, th, s) {
      super(kind, 0, 0, Zc, 1, rnd(0, 10));
      this.fw = [1, 0, 0];
      this.q0 = q0;
      this.qy = qy;
      this.Zc = Zc;
      this.Az = Az;
      this.Aq = Aq;
      this.om = TAU / per;
      this.th = th;
      this.s = s;
      this.upd(0, 0);
    }
    upd(t, dt) {
      let k = 1;
      if (this.k === 'squid') {
        const pp = ((t / 2.6 + this.ph) % 1 + 1) % 1;
        k = pp < .25 ? .5 + 2.6 * Math.sin(pp / .25 * Math.PI) : .5;
      }
      this.th += this.om * k * dt;
      const Z = this.Zc + this.Az * Math.sin(this.th),
        qx = this.q0 + this.Aq * Math.cos(this.th),
        qy = this.qy + .015 * Math.sin(this.th * 2 + this.ph);
      const X = qx * Z,
        Y = qy * Z;
      if (dt > 0) {
        const vx = (X - this.X) / dt,
          vy = (Y - this.Y) / dt,
          vz = (Z - this.Z) / dt;
        const sx = qx - this.X / this.Z,
          sy = qy - this.Y / this.Z,
          ss = Math.hypot(sx, sy) / dt,
          v3 = Math.hypot(vx, vy, vz) / Z + 1e-6;
        const f = Math.min(1, ss / v3);
        this.fore += (.35 + .65 * f - this.fore) * Math.min(1, dt * 2);
        if (ss > 1e-4) {
          const ta = Math.atan2(-sy, sx);
          let d = ta - (this.ang ?? ta);
          d = Math.atan2(Math.sin(d), Math.cos(d));
          this.ang = (this.ang ?? ta) + d * Math.min(1, dt * 1.5);
        }
        this.vx = vx;
        this.vy = vy;
        const sp = Math.hypot(vx, vy, vz);
        if (sp > 1e-5) {
          let f = [vx / sp, Math.max(-.4, Math.min(.4, vy / sp)), vz / sp];
          const fl = Math.hypot(...f);
          f = f.map(v => v / fl);
          const k = Math.min(1, dt * 1.2);
          this.fw = this.fw.map((v, i) => v + (f[i] - v) * k);
          const l = Math.hypot(...this.fw) || 1;
          this.fw = this.fw.map(v => v / l);
        }
      }
      if (this.k === 'squid') {
        const pp = ((t / 2.6 + this.ph) % 1 + 1) % 1;
        this.jet = pp < .25 ? Math.sin(pp / .25 * Math.PI) : 0;
      }
      this.X = X;
      this.Y = Y;
      this.Z = Z;
    }
    update(t, dt) {
      this.upd(t, dt);
    }
    out() {
      return false;
    }
  }
  class Fauna {
    constructor() {
      const ph = phone;
      const sq = ph ? [-.2, .21, .05] : [-.56, .07, .14],
        an = ph ? [.2, .15, .05] : [.57, .04, .12];
      this.c = [0, 1, 2].map(i => new Swimmer('squid', sq[0] + rnd(-.03, .03), sq[1] + (i - 1) * .035, 9.5 + rnd(-.6, .6), 3.4, sq[2], 34, i * .22, rnd(.9, 1.1)));
      this.c.push(new Swimmer('angel', an[0], an[1], 9.5, 3, an[2], -44, rnd(0, TAU), 1));
      if (/[?&]z3=1/.test(window.location.search)) {
        this.c = [new Swimmer('squid', -.3, .12, 2.2, .2, .05, 34, 0, 1), new Swimmer('squid', -.12, .25, 2.6, .5, .04, 34, 1.6, 1), new Swimmer('angel', .28, .1, 2.1, .2, .05, -44, 0, 1), new Swimmer('angel', .12, .27, 2.6, .5, .04, -44, 1.6, 1)];
      }
    }
    update(t, dt) {
      for (const c of this.c) c.update(t, dt);
    }
    draw(t) {
      R3.draw(this.c, t, WEEDS);
    }
  }
  const R3 = {};
  (() => {
    const cv = document.getElementById('c3');
    const g = cv.getContext('webgl', {
      alpha: true,
      premultipliedAlpha: true,
      antialias: !SMALL,
      depth: true
    });
    R3.cv = cv;
    R3.ok = !!g;
    if (!g) return;
    const VS = `attribute vec3 aP,aN;attribute vec2 aUV;attribute float aM;
  uniform vec4 uView;uniform vec2 uWH,uCam;varying vec3 vP,vN;varying vec2 vUV,vQ;varying float vM;
  void main(){vP=aP;vN=aN;vUV=aUV;vM=aM;
    vec2 q=aP.xy/aP.z-uCam*(1./aP.z-1./14.);vQ=q;
    vec2 qz=vec2(0.,-.173)+(q-vec2(0.,-.173))*uView.w;
    vec2 px=vec2(uView.x+qz.x*uView.z,uView.y-qz.y*uView.z);
    gl_Position=vec4(px.x/uWH.x*2.-1.,1.-px.y/uWH.y*2.,clamp((aP.z-2.)/40.,0.,1.)*2.-1.,1.);}`;
    const FS = `precision highp float;
  uniform sampler2D uDep;uniform float uAsp,uQH,uT,uFin;varying vec3 vP,vN;varying vec2 vUV,vQ;varying float vM;
  float h1(float n){return fract(sin(n*127.1)*43758.5453);}
  vec2 h2(vec2 p){return fract(sin(vec2(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3))))*43758.5453);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float a=h1(dot(i,vec2(1.,57.))),b=h1(dot(i+vec2(1.,0.),vec2(1.,57.))),c=h1(dot(i+vec2(0.,1.),vec2(1.,57.))),d=h1(dot(i+vec2(1.,1.),vec2(1.,57.)));return mix(mix(a,b,f.x),mix(c,d,f.x),f.y);}
  // nearest cell centre: distance, and an id for the cell
  vec2 cell(vec2 p){vec2 i=floor(p),f=fract(p);float md=9.,id=0.;
    for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 gg=vec2(float(x),float(y));vec2 r=gg+h2(i+gg)*.8+.1-f;float d=dot(r,r);if(d<md){md=d;id=dot(i+gg,vec2(1.,57.));}}
    return vec2(sqrt(md),id);}
  void main(){
    float dm=texture2D(uDep,vec2(.5+vQ.x*uAsp,.5-vQ.y/uQH)).r;if(dm>2./vP.z+.012)discard;   // a stone in front
    vec3 n=normalize(vN);vec3 V=normalize(-vP);if(dot(n,V)<0.)n=-n;
    float ndv=max(dot(n,V),0.);float t=uT;vec2 uv=vUV;int m=int(vM+.5);
    vec3 alb;float a=1.,trans=0.,gloss=60.,F0=.04;
    if(m<=1||m==3){                                    // squid: translucent pale skin dotted with chromatophores that open and close
      alb=vec3(.78,.5,.42)*(.85+.3*n2(uv*vec2(30.,12.)));
      vec2 c=cell(uv*(m==3?vec2(70.,6.):vec2(36.,14.)));
      float r0=.16+.2*(.5+.5*sin(t*(1.+1.6*h1(c.y))+h1(c.y*3.)*6.28));
      float sp=smoothstep(r0,r0-.09,c.x);
      vec3 pc=mix(vec3(.38,.08,.05),vec3(.75,.42,.1),step(.72,h1(c.y*7.)));
      alb=mix(alb,pc,sp*.85);
      alb*=mix(1.,.55,smoothstep(-.2,.6,n.y)*0.);
      trans=m==1?.6:.35;a=m==1?.8:.95;gloss=70.;}
    else if(m==2){alb=vec3(.02,.02,.03);gloss=140.;}   // eye
    else{                                              // angelfish: silver, black vertical bands, fine scales; fins see-through
      float u=uv.x,v=uv.y;
      float wob=.025*(n2(vec2(v*9.,u*3.))-.5);
      float bands=max(max(smoothstep(.045,.025,abs(u-.8+wob)),smoothstep(.05,.03,abs(u-.53+wob))),smoothstep(.04,.022,abs(u-.25+wob)));
      alb=vec3(.68,.72,.76);
      vec2 c=cell(vec2(u*64.,v*44.));alb*=.82+.25*smoothstep(.3,.55,c.x);            // scale edges
      alb=mix(alb,vec3(.4,.43,.36),smoothstep(.55,.95,v)*.0);
      alb=mix(alb,vec3(.03,.03,.035),bands*.92);
      if(m==5){alb=mix(vec3(.7,.76,.82),vec3(.03),bands*.85)*(.8+.2*sin(v*120.));a=.72;trans=.6;}
      gloss=90.;F0=m==5?.08:.3;}
    vec3 oc=vec3(.6,.92,1.),sc=vec3(1.,.93,.8);
    vec3 L=normalize(vec3(0.,15.4,60.)-vP);vec3 Lo=vec3(0.,-2.42,14.)-vP;float dO=length(Lo);Lo/=dO;float fO=3./(1.+dO*dO*.01);
    vec3 col=alb*(vec3(.17,.23,.29)*(.4+.6*ndv)+vec3(.08,.11,.13)*max(n.y,0.)+sc*.4*max(dot(n,L),0.)+oc*.8*fO*max(dot(n,Lo),0.)+oc*.5*fO*trans*max(-dot(n,Lo)*.5+.5,0.));
    col+=sc*.5*pow(max(dot(n,normalize(L+V)),0.),gloss)+oc*fO*.9*pow(max(dot(n,normalize(Lo+V)),0.),gloss);
    float k=ndv*1.4+uv.x*.6+t*.03;vec3 film=.5+.5*cos(6.2832*(k+vec3(0.,.33,.67)));film=mix(film,vec3(.5,.72,.95),.4);
    float rim=pow(1.-ndv,3.)*(.3+.7*smoothstep(-.3,.6,dot(n,Lo)))*(fO*.6+.25);
    col+=film*rim*1.4;
    // what the glossy skin mirrors: dark water below, the bright surface above, the orb's glow; Schlick's Fresnel
    vec3 R=reflect(-V,n);
    vec3 env=mix(vec3(.02,.05,.08),vec3(.45,.65,.85),smoothstep(-.1,.9,R.y))+oc*fO*.8*pow(max(dot(R,Lo),0.),6.);
    float Fr=F0+(1.-F0)*pow(1.-ndv,5.);
    col+=env*Fr*mix(vec3(1.),film*1.3,.35);
    if(m==6){                                          // seaweed: the corals' black glass
      float k2=ndv*1.4+uv.x*.9+.5*n2(uv*vec2(6.,2.)+vQ*20.);vec3 fm=.5+.5*cos(6.2832*(k2+vec3(0.,.33,.67)));fm=mix(fm,vec3(.5,.72,.95),.4);
      float rm=pow(1.-ndv,3.)*(.3+.7*smoothstep(-.3,.6,dot(n,Lo)))*(fO*1.5+.25)+pow(1.-ndv,3.)*smoothstep(0.,.8,n.y)*.25;
      float edge=smoothstep(.55,1.,abs(2.*uv.y-1.));
      col=vec3(.002,.004,.008)+fm*(rm+edge*.35+.1*pow(max(dot(n,Lo),0.),2.)*fO)*.85;a=1.;}
    float fog=1.-exp(-max(vP.z-3.,0.)*.045);col=mix(col,vec3(.024,.07,.118),fog);
    a*=1.-.5*fog;
    float od=length(vQ-vec2(0.,-.173));a*=clamp((od-.196*1.05)/(.196*.35),0.,1.)*.98+.02;
    gl_FragColor=vec4(col*a,a);}`;
    const sh = (t, s) => {
      const o = g.createShader(t);
      g.shaderSource(o, s);
      g.compileShader(o);
      if (!g.getShaderParameter(o, g.COMPILE_STATUS)) console.error(g.getShaderInfoLog(o));
      return o;
    };
    const pr = g.createProgram();
    g.attachShader(pr, sh(g.VERTEX_SHADER, VS));
    g.attachShader(pr, sh(g.FRAGMENT_SHADER, FS));
    ['aP', 'aN', 'aUV', 'aM'].forEach((n, i) => g.bindAttribLocation(pr, i, n));
    g.linkProgram(pr);
    g.useProgram(pr);
    const U = {};
    for (const n of ['uView', 'uWH', 'uCam', 'uDep', 'uAsp', 'uQH', 'uT', 'uFin']) U[n] = g.getUniformLocation(pr, n);
    R3.g = g;
    R3.U = U;
    R3.pr = pr;
    R3.u32 = !!g.getExtension('OES_element_index_uint');
    R3.vb = g.createBuffer();
    R3.ib = g.createBuffer();
    R3.setDepth = img => {
      const t = g.createTexture();
      g.bindTexture(g.TEXTURE_2D, t);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, img);
      for (const k of [g.TEXTURE_MIN_FILTER, g.TEXTURE_MAG_FILTER]) g.texParameteri(g.TEXTURE_2D, k, g.NEAREST);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE);
      g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
      R3.dep = t;
    };
  })();
  const smooth01 = x => {
    x = Math.min(1, Math.max(0, x));
    return x * x * (3 - 2 * x);
  };
  function squidParts(t, st) {
    const jet = st.jet,
      P = [];
    const rM = u => .08 * Math.pow(Math.max(1 - u, 0), .55) * (1 + .12 * Math.sin(u * Math.PI)) * (1 - .13 * jet * (1 - u));
    P.push({
      nu: 22,
      nv: 16,
      wrap: 1,
      m: 0,
      f: (u, v) => {
        const r = rM(u),
          a = v * TAU;
        return [-.05 + .55 * u, r * Math.cos(a), r * Math.sin(a) * 1.08];
      }
    });
    for (const sd of [1, -1]) P.push({
      nu: 12,
      nv: 4,
      m: 1,
      f: (u, v) => {
        const x = .22 + .28 * u,
          w = .15 * Math.pow(1 - Math.abs(2 * u - 1), .9);
        const um = (x + .05) / .55;
        return [x - .03 * v, .03 * v * Math.sin(t * 5.2 - u * 6 + sd) * (.4 + .6 * v), sd * (rM(um) * .9 + w * v)];
      }
    });
    P.push({
      nu: 8,
      nv: 14,
      wrap: 1,
      m: 0,
      f: (u, v) => {
        const r = .065 * Math.sin(Math.PI * (.32 + .6 * u)) * (1 - .25 * u),
          a = v * TAU;
        return [-.05 - .13 * u, r * Math.cos(a) + .005, r * Math.sin(a) * 1.15];
      }
    });
    for (const sd of [1, -1]) P.push({
      nu: 7,
      nv: 10,
      wrap: 1,
      m: 2,
      f: (u, v) => {
        const th = u * Math.PI,
          a = v * TAU,
          r = .029;
        return [-.1 + r * Math.cos(th), .012 + r * Math.sin(th) * Math.cos(a), sd * (.056 + r * Math.sin(th) * Math.sin(a) * .6)];
      }
    });
    for (let i = 0; i < 10; i++) {
      const tent = i >= 8,
        a0 = tent ? i === 8 ? 1.2 : -1.2 : i / 8 * TAU + .2,
        L = tent ? .62 : .3;
      P.push({
        nu: 14,
        nv: 6,
        wrap: 1,
        m: 3,
        f: (u, v) => {
          const s = u,
            ring = .036 * (1 - .55 * s) * (1 - .45 * jet);
          const wig = .035 * s * Math.sin(t * 2.3 + i * 1.3 - s * 5) * (1 - .5 * jet);
          const cy = Math.cos(a0) * ring + wig * Math.cos(a0 + 1.6),
            cz = Math.sin(a0) * ring * 1.1 + wig * Math.sin(a0 + 1.6);
          let r = .011 * (1 - .8 * s) + .001;
          if (tent) r = s > .8 ? .004 + .01 * Math.sin((s - .8) / .2 * Math.PI) : .004;
          const b = v * TAU;
          return [-.17 - L * s * (1 + .12 * jet), cy + r * Math.cos(b), cz + r * Math.sin(b)];
        }
      });
    }
    return P;
  }
  function angelParts(t, st) {
    const P = [],
      w = TAU / 1.5;
    const hb = u => .028 + .25 * Math.pow(Math.sin(Math.PI * Math.min(1, u * .97)), .75) * (1 - .3 * u);
    const yc = u => .02 * Math.sin(Math.PI * u);
    const tz = u => .008 + .055 * Math.pow(Math.sin(Math.PI * Math.min(1, u * .96 + .02)), .85);
    const lat = x => {
      const k = Math.max(0, (.32 - x) / .85);
      return .07 * k * k * Math.sin(t * w - 3.5 * k) + .006 * Math.sin(t * w * .5);
    };
    const X = u => -.26 + .58 * u;
    P.push({
      nu: 30,
      nv: 18,
      wrap: 1,
      m: 4,
      f: (u, v) => {
        const a = v * TAU,
          x = X(u);
        return [x, yc(u) + hb(u) * Math.cos(a), lat(x) + tz(u) * Math.sin(a)];
      }
    });
    for (const sd of [1, -1]) {
      const tip = sd > 0 ? [-.38, .82] : [-.36, -.8];
      P.push({
        nu: 14,
        nv: 6,
        m: 5,
        f: (s, v) => {
          const ub = .62 - .44 * s,
            bx = X(ub),
            by = yc(ub) + sd * hb(ub) * .97;
          const e0 = [X(.62), yc(.62) + sd * hb(.62)];
          const ex = e0[0] + (tip[0] - e0[0]) * s,
            ey = e0[1] + (tip[1] - e0[1]) * Math.pow(s, .8);
          const x = bx + (ex - bx) * v,
            y = by + (ey - by) * v;
          return [x, y, lat(x) + .02 * v * Math.sin(t * w * 1.3 - s * 3 + sd)];
        }
      });
    }
    P.push({
      nu: 10,
      nv: 6,
      m: 5,
      f: (s, v) => {
        const a = s * 2 - 1,
          len = .16 + .1 * a * a;
        const x = -.26 - len * v,
          y = a * (.03 + .17 * v);
        return [x, y, lat(x)];
      }
    });
    for (const sd of [1, -1]) P.push({
      nu: 16,
      nv: 3,
      m: 5,
      f: (s, v) => {
        const x0 = X(.7),
          y0 = yc(.7) - hb(.7) * .85,
          L = .62;
        const x = x0 - L * s * .45 + .03 * Math.sin(t * 1.7 + s * 4 + sd),
          y = y0 - L * s * .85;
        return [x + (v - .5) * .012, y, lat(x) + sd * .015 + .04 * s * Math.sin(t * 1.3 - s * 3 + sd)];
      }
    });
    for (const sd of [1, -1]) P.push({
      nu: 7,
      nv: 10,
      wrap: 1,
      m: 2,
      f: (u, v) => {
        const th = u * Math.PI,
          a = v * TAU,
          r = .024,
          x = .21;
        return [x + r * Math.cos(th), .07 + r * Math.sin(th) * Math.cos(a), lat(x) + sd * (tz(.81) * .85 + r * Math.sin(th) * Math.sin(a) * .5)];
      }
    });
    return P;
  }
  function meshInto(parts, place, V, I, base) {
    let o = V.n;
    for (const p of parts) {
      const nu = p.nu,
        nv = p.nv,
        cols = p.wrap ? nv : nv,
        start = V.n;
      const G = [];
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const u = i / (nu - 1),
          v = p.wrap ? j / nv : j / (nv - 1);
        G.push(place(p.f(u, v)));
      }
      const at = (i, j) => {
        i = Math.min(nu - 1, Math.max(0, i));
        j = p.wrap ? (j + nv) % nv : Math.min(nv - 1, Math.max(0, j));
        return G[i * nv + j];
      };
      for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
        const a = at(i + 1, j),
          b = at(i - 1, j),
          c = at(i, j + 1),
          d = at(i, j - 1);
        const du = [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
          dv = [c[0] - d[0], c[1] - d[1], c[2] - d[2]];
        let nx = du[1] * dv[2] - du[2] * dv[1],
          ny = du[2] * dv[0] - du[0] * dv[2],
          nz = du[0] * dv[1] - du[1] * dv[0];
        const l = Math.hypot(nx, ny, nz) || 1;
        const q = G[i * nv + j],
          k = V.n * 9;
        V.a[k] = q[0];
        V.a[k + 1] = q[1];
        V.a[k + 2] = q[2];
        V.a[k + 3] = nx / l;
        V.a[k + 4] = ny / l;
        V.a[k + 5] = nz / l;
        V.a[k + 6] = i / (nu - 1);
        V.a[k + 7] = j / (p.wrap ? nv : nv - 1);
        V.a[k + 8] = p.m;
        V.n++;
      }
      const jm = p.wrap ? nv : nv - 1;
      for (let i = 0; i < nu - 1; i++) for (let j = 0; j < jm; j++) {
        const j2 = (j + 1) % nv,
          A = start + i * nv + j,
          B = start + (i + 1) * nv + j,
          C = start + (i + 1) * nv + j2,
          D = start + i * nv + j2;
        I.push(A, B, C, A, C, D);
      }
    }
  }
  class Weed {
    constructor(b, H, n, fine) {
      this.b = b;
      this.bl = [];
      this.fine = fine;
      const sp = fine ? .3 : .16;
      for (let i = 0; i < n; i++) this.bl.push({
        ox: rnd(-sp, sp) * H,
        oz: rnd(-sp, sp) * H,
        h: H * rnd(fine ? .4 : .5, fine ? 1.15 : 1.05),
        w: H * (fine ? rnd(.009, .016) : rnd(.035, .06)),
        tw: (fine ? rnd(.4, 1.4) : rnd(1.2, 3.5)) * (Math.random() < .5 ? -1 : 1),
        th: rnd(0, TAU),
        lean: rnd(-.25, .25) * (fine ? 1.6 : 1),
        ph: rnd(0, TAU)
      });
    }
    parts(t) {
      const b = this.b;
      return this.bl.map(k => ({
        nu: this.fine ? 11 : 16,
        nv: this.fine ? 2 : 3,
        m: 6,
        f: (s, v) => {
          const sw = k.h * (.22 * Math.sin(t * TAU / 6.5 + k.ph - s * 1.2) + .06 * Math.sin(t * TAU / 2.4 + k.ph * 2 - s * 3)) * s * s;
          const th = k.th + k.tw * s + .3 * Math.sin(t * .7 + k.ph + s * 2);
          const wd = k.w * Math.pow(Math.sin(Math.PI * Math.min(1, .08 + .92 * s)), .6);
          const cx = b[0] + k.ox + k.lean * k.h * s + sw,
            cy = b[1] + k.h * s,
            cz = b[2] + k.oz + .4 * sw,
            o = (v - .5) * wd * 2;
          return [cx + Math.cos(th) * o, cy + .12 * o * Math.sin(th * 1.3), cz + Math.sin(th) * o];
        }
      }));
    }
  }
  const toCam = p => [p[0], p[1] * cP - p[2] * sP, p[1] * sP + p[2] * cP];
  let WEEDS = [];
  R3.V = {
    a: new Float32Array(9 * 40000),
    n: 0
  };
  R3.draw = function (list, T, weeds) {
    if (!R3.ok) return;
    const g = R3.g,
      U = R3.U,
      V = R3.V;
    V.n = 0;
    const I = [];
    for (const c of list) {
      const f = c.fw;
      const up = [0, 1, 0];
      const d = f[1];
      let y = [-f[0] * d, 1 - f[1] * d, -f[2] * d];
      const yl = Math.hypot(...y) || 1;
      y = y.map(v => v / yl);
      const z = [f[1] * y[2] - f[2] * y[1], f[2] * y[0] - f[0] * y[2], f[0] * y[1] - f[1] * y[0]];
      const L = c.sp.len * c.s,
        C = [c.X, c.Y, c.Z];
      const place = p => [C[0] + L * (f[0] * p[0] + y[0] * p[1] + z[0] * p[2]), C[1] + L * (f[1] * p[0] + y[1] * p[1] + z[1] * p[2]), C[2] + L * (f[2] * p[0] + y[2] * p[1] + z[2] * p[2])];
      const st = {
        jet: c.jet || 0
      };
      meshInto(c.k === 'squid' ? squidParts(T + c.ph * 7, st) : angelParts(T + c.ph * 7, st), place, V, I);
    }
    for (const w of weeds || []) meshInto(w.parts(T), toCam, V, I);
    g.viewport(0, 0, R3.cv.width, R3.cv.height);
    g.clearColor(0, 0, 0, 0);
    g.clearDepth(1);
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    if (!R3.dep || !V.n) return;
    g.useProgram(R3.pr);
    g.enable(g.DEPTH_TEST);
    g.depthFunc(g.LEQUAL);
    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
    g.bindBuffer(g.ARRAY_BUFFER, R3.vb);
    g.bufferData(g.ARRAY_BUFFER, V.a.subarray(0, V.n * 9), g.DYNAMIC_DRAW);
    const S = 36;
    g.enableVertexAttribArray(0);
    g.vertexAttribPointer(0, 3, g.FLOAT, false, S, 0);
    g.enableVertexAttribArray(1);
    g.vertexAttribPointer(1, 3, g.FLOAT, false, S, 12);
    g.enableVertexAttribArray(2);
    g.vertexAttribPointer(2, 2, g.FLOAT, false, S, 24);
    g.enableVertexAttribArray(3);
    g.vertexAttribPointer(3, 1, g.FLOAT, false, S, 32);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, R3.ib);
    g.bufferData(g.ELEMENT_ARRAY_BUFFER, new (R3.u32 ? Uint32Array : Uint16Array)(I), g.DYNAMIC_DRAW);
    g.activeTexture(g.TEXTURE0);
    g.bindTexture(g.TEXTURE_2D, R3.dep);
    g.uniform1i(U.uDep, 0);
    g.uniform4f(U.uView, ox + dw / 2, oy + dh / 2, PQ, ZM);
    g.uniform2f(U.uWH, W, H);
    g.uniform2f(U.uCam, CAM[0], CAM[1]);
    g.uniform1f(U.uAsp, IH / (IW * QH));
    g.uniform1f(U.uQH, QH);
    g.uniform1f(U.uT, T);
    g.drawElements(g.TRIANGLES, I.length, R3.u32 ? g.UNSIGNED_INT : g.UNSIGNED_SHORT, 0);
  };
  class Whale {
    constructor() {
      this.on = false;
      this.next = 15;
      if (/[?&]wh=1/.test(window.location.search)) {
        this.on = true;
        this.dir = -1;
        this.Z = 100;
        this.X = .3 * 100;
        this.Y = -.02 * 100;
        this.ph = 0;
      }
    }
    update(t, dt) {
      if (!this.on && t > this.next) {
        this.on = true;
        this.dir = Math.random() < .5 ? 1 : -1;
        this.Z = rnd(95, 110);
        this.X = -this.dir * (HW + .3) * this.Z;
        this.Y = rnd(-.06, .02) * this.Z;
        this.ph = rnd(0, TAU);
      }
      if (this.on) {
        this.X += this.dir * 1.7 * dt;
        this.Y += .03 * Math.sin(t * .05) * dt;
        if (this.dir * this.X / this.Z > HW + .35) {
          this.on = false;
          this.next = t + rnd(70, 130);
        }
      }
    }
    draw(t) {
      const cx = C.cW.x;
      if (!this.on) return;
      const [qx, qy, Z] = projC(this.X, this.Y, this.Z);
      const L = QS(13 / Z),
        fl = this.dir < 0 ? -1 : 1,
        f = .035 * Math.sin(t * TAU / 7 + this.ph),
        p = .05 * Math.sin(t * TAU / 9 + this.ph);
      const body = [[.5, 0], [.48, .03], [.4, .055], [.25, .07], [.05, .075], [-.15, .064], [-.21, .072], [-.25, .06], [-.38, .034], [-.44, .02 + f * .4], [-.47, .016 + f], [-.565, .045 + f * 1.5], [-.52, f], [-.565, -.035 + f * 1.5], [-.47, -.014 + f], [-.44, -.02 + f * .4], [-.3, -.04], [-.1, -.07], [.1, -.074], [.3, -.06], [.42, -.04], [.48, -.02]];
      const fin = [[.22, -.04], [.12, -.09 - p], [-.04, -.2 - p * 2], [-.075, -.19 - p * 2], [.08, -.07]];
      cx.setTransform(1, 0, 0, 1, QX(qx), QY(qy));
      cx.scale(L * fl, -L * 1.7);
      const poly = pts => {
        cx.beginPath();
        pts.forEach((p, i) => i ? cx.lineTo(p[0], p[1]) : cx.moveTo(p[0], p[1]));
        cx.closePath();
      };
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = .88;
      cx.fillStyle = 'rgb(2,5,10)';
      poly(body);
      cx.fill();
      poly(fin);
      cx.fill();
      cx.setTransform(1, 0, 0, 1, 0, 0);
      if (LMASK) {
        cx.globalCompositeOperation = 'destination-out';
        cx.globalAlpha = 1;
        cx.drawImage(LMASK, QX(-IW / IH * QH / 2), QY(QH / 2), QS(IW / IH * QH), QS(QH));
      }
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    }
  }
  let LMASK = null;
  function lightMask(img) {
    const w = 320,
      h = Math.round(320 * IH / IW),
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h),
      a = d.data,
      m = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const l = (a[i * 4] * .3 + a[i * 4 + 1] * .5 + a[i * 4 + 2] * .2) / 255;
      m[i] = sstep(.3, .6, l);
    }
    const o = new Float32Array(w * h);
    const R = 3;
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let s = 0,
        n = 0;
      for (let j = -R; j <= R; j++) for (let k = -R; k <= R; k++) {
        const xx = x + k,
          yy = y + j;
        if (xx < 0 || yy < 0 || xx >= w || yy >= h) continue;
        s += m[yy * w + xx];
        n++;
      }
      o[y * w + x] = s / n;
    }
    const qo = (x, y) => Math.hypot((x / w - .5) * IW / IH * QH, (.5 - y / h) * QH + .173);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      const i = y * w + x;
      const v = Math.max(o[i], sstep(.30, .2, qo(x, y)));
      a[i * 4] = a[i * 4 + 1] = a[i * 4 + 2] = 0;
      a[i * 4 + 3] = Math.min(255, v * 255);
    }
    g.putImageData(d, 0, 0);
    return c;
  }
  function branchPts(out, x, y, z, ang, yaw, len, lev, maxLev, spread, h0) {
    const n = Math.max(3, len * 40 | 0);
    const ex = x + Math.sin(ang) * Math.cos(yaw) * len,
      ey = y + Math.cos(ang) * len,
      ez = z + Math.sin(ang) * Math.sin(yaw) * len;
    for (let i = 0; i < n; i++) {
      const u = i / n;
      out.push([x + (ex - x) * u + rnd(-.006, .006), y + (ey - y) * u, z + (ez - z) * u + rnd(-.006, .006), rnd(.5, 1)]);
    }
    if (lev < maxLev) {
      const k = lev === 0 ? 3 : 2;
      for (let j = 0; j < k; j++) branchPts(out, ex, ey, ez, ang + rnd(-spread, spread), yaw + (spread > .9 ? rnd(-1.5, 1.5) : 0), len * rnd(.6, .78), lev + 1, maxLev, spread, h0);
    } else out.push([ex, ey, ez, 1.4]);
  }
  const PLANT = {
    fan() {
      const o = [];
      branchPts(o, 0, 0, 0, 0, 0, .35, 0, 4, .55);
      return o;
    },
    stag() {
      const o = [];
      for (let i = 0; i < 3; i++) branchPts(o, rnd(-.1, .1), 0, rnd(-.1, .1), rnd(-.4, .4), rnd(0, TAU), .3, 0, 3, 1.0);
      return o;
    },
    pen() {
      const o = [];
      const H = .9;
      for (let i = 0; i < 60; i++) {
        const y = i / 60 * H;
        o.push([0, y, 0, .8]);
        if (i > 12 && i % 2 === 0) {
          const w = .16 * Math.sin(Math.PI * (i - 12) / 48);
          for (let k = 1; k < 6; k++) {
            const u = k / 5;
            o.push([w * u, y - u * .05, 0, .6], [-w * u, y - u * .05, 0, .6]);
          }
        }
      }
      return o;
    },
    tubes() {
      const o = [];
      for (let j = 0; j < 6; j++) {
        const x = rnd(-.15, .15),
          z = rnd(-.15, .15),
          h = rnd(.25, .6),
          r = rnd(.04, .07);
        for (let i = 0; i < 22; i++) {
          const a = i / 22 * TAU;
          o.push([x + Math.cos(a) * r, h, z + Math.sin(a) * r, 1.2]);
        }
        for (let i = 0; i < 34; i++) {
          const a = rnd(0, TAU);
          o.push([x + Math.cos(a) * r, rnd(0, h), z + Math.sin(a) * r, .6]);
        }
      }
      return o;
    },
    barrel() {
      const o = [];
      for (let j = 0; j < 3; j++) {
        const x = j ? rnd(-.22, .22) : 0,
          z = j ? rnd(-.2, .2) : 0,
          h = j ? rnd(.25, .4) : rnd(.45, .6),
          R = j ? rnd(.07, .1) : rnd(.13, .17);
        for (let i = 0; i < 64; i++) {
          const a = i / 64 * TAU;
          o.push([x + Math.cos(a) * R, h, z + Math.sin(a) * R, 1.5], [x + Math.cos(a + .05) * R * .9, h * .985, z + Math.sin(a + .05) * R * .9, .9]);
        }
        for (let i = 0; i < 150; i++) {
          const a = rnd(0, TAU),
            u = Math.sqrt(rnd(0, 1)),
            r = R * (.75 + .35 * Math.sin(Math.PI * u * .9));
          o.push([x + Math.cos(a) * r, u * h, z + Math.sin(a) * r, .6 + .5 * u]);
        }
        for (let i = 0; i < 10; i++) {
          const a = rnd(0, TAU),
            r = rnd(0, R * .8);
          o.push([x + Math.cos(a) * r, h * .9, z + Math.sin(a) * r, .55]);
        }
      }
      return o;
    },
    puff() {
      const o = [];
      for (let i = 0; i < 220; i++) {
        const u = rnd(-1, 1),
          a = rnd(0, TAU),
          s = Math.sqrt(1 - u * u),
          R = .22 * rnd(.9, 1.05);
        o.push([s * Math.cos(a) * R, .26 + u * R * .9, s * Math.sin(a) * R, rnd(.4, 1)]);
      }
      for (let i = 0; i < 14; i++) o.push([0, i / 14 * .1, 0, .5]);
      return o;
    },
    kelp() {
      const o = [];
      for (let j = 0; j < 4; j++) {
        const x = rnd(-.12, .12),
          z = rnd(-.1, .1),
          H = rnd(.8, 1.3),
          tw = rnd(0, TAU);
        for (let i = 0; i < 70; i++) {
          const u = i / 70,
            w = .05 * Math.sin(Math.PI * u) + .01;
          const a = tw + u * 7;
          o.push([x + Math.cos(a) * w, u * H, z + Math.sin(a) * w, .9], [x - Math.cos(a) * w * .6, u * H, z - Math.sin(a) * w * .6, .4]);
        }
      }
      return o;
    },
    whip() {
      const o = [];
      for (let j = 0; j < 9; j++) {
        const a = rnd(0, TAU),
          lean = rnd(.1, .45),
          H = rnd(.5, .95);
        for (let i = 0; i < 40; i++) {
          const u = i / 40;
          o.push([Math.cos(a) * lean * u * u * H, u * H, Math.sin(a) * lean * u * u * H, u > .95 ? 1.4 : .7]);
        }
      }
      return o;
    }
  };
  const PCOL = [[90, 200, 255], [150, 130, 255], [90, 230, 190], [230, 140, 220], [120, 170, 255], [110, 220, 240]];
  class Plant {
    constructor(kind, b, scale, col, near) {
      this.k = kind;
      this.b = b;
      this.sc = scale;
      this.col = col;
      this.near = near;
      this.pts = PLANT[kind]();
      this.yaw = rnd(0, TAU);
      this.per = rnd(7, 16);
      this.ph = rnd(0, TAU);
      this.pp = rnd(9, 20);
      this.glow = 1;
      this.away = 9;
      if (kind === 'barrel' || kind === 'tubes') {
        const tl = rnd(.3, .5),
          c = Math.cos(tl),
          sn = Math.sin(tl);
        this.pts = this.pts.map(([x, y, z, b]) => [x, y * c + z * sn, -y * sn + z * c, b]);
        this.yaw = rnd(-.35, .35);
      }
      this.sway = kind === 'kelp' ? .22 : kind === 'whip' ? .12 : kind === 'pen' ? .06 : .04;
      this.spr = sprite(col);
    }
    update(t, dt) {
      const [qx, qy, dz] = proj(this.b[0], this.b[1] + .4 * this.sc, this.b[2]);
      this.q = [qx, qy, dz];
      const rq = Math.max(.04, .6 * this.sc / dz);
      const hit = P.on && Math.hypot(P.x - qx, P.y - qy) < rq;
      this.away = hit ? 0 : this.away + dt;
      const want = this.away > 1.5 ? 1 : 0;
      this.glow += (want - this.glow) * Math.min(1, dt * (want ? .5 : 3));
    }
    draw(t) {
      const cx = (this.near ? C.cN : C.cF).x;
      cx.globalCompositeOperation = 'lighter';
      const breathe = .12 + .88 * Math.pow(.5 + .5 * Math.sin(t * TAU / this.per + this.ph), 2);
      const pulseH = (t / this.pp + this.ph) % 1 * 1.6 - .2;
      const cy = Math.cos(this.yaw),
        sy = Math.sin(this.yaw),
        s = this.sc,
        A = this.glow * breathe;
      const dz0 = this.q[2],
        fog = 1 - Math.exp(-Math.max(dz0 - 3, 0) * .045);
      if (vis(this.q[0], this.q[1], dz0)) dot(cx, this.spr, QX(this.q[0]), QY(this.q[1]), QS(Math.min(.9 * s, 1.) / dz0), A * .10 * (1 - fog * .6) * (s > 1.1 ? 1.1 / s : 1));
      const r = Math.max(1.3 * DPR, QS(.016 * s / dz0)),
        Hh = 1.2;
      for (const [x, y, z, b] of this.pts) {
        const u = y / Hh;
        const sw = this.sway * s * u * u * Math.sin(t * TAU / 5.5 + this.ph + this.b[0] * .4) + this.sway * .4 * s * u * u * Math.sin(t * TAU / 2.3 + this.ph * 2);
        const wx = this.b[0] + (x * cy - z * sy) * s + sw,
          wy = this.b[1] + y * s,
          wz = this.b[2] + (x * sy + z * cy) * s;
        const [qx, qy, dz] = proj(wx, wy, wz);
        if (!vis(qx, qy, dz)) continue;
        const pu = Math.exp(-Math.pow((u - pulseH) / .08, 2));
        const a = (A * (.3 + .7 * b) + pu * 1.1 * this.glow) * (1 - fog * .7) * (this.near ? .8 : 1.7);
        if (this.near && pu > .5) point(cx, this.col, QX(qx), QY(qy), r, a * .6, dz);else dot(cx, this.spr, QX(qx), QY(qy), r, a);
      }
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    }
  }
  class Dust {
    constructor(n) {
      this.p = [];
      for (let i = 0; i < n; i++) this.p.push(this.make(true));
    }
    make(first) {
      const B = PORT ? -.72 : -.48;
      return {
        x: rnd(-HW - .05, HW + .05),
        y: first ? rnd(B, -.05) : rnd(B, B + .18),
        z: rnd(.35, 1),
        vy: rnd(.002, .006),
        age: first ? rnd(0, 12) : 0,
        life: rnd(8, 16),
        w: rnd(0, TAU)
      };
    }
    gust(t, x) {
      const u = t * .6 - x * 2.5;
      return Math.max(0, .55 * Math.sin(u * .21) + .35 * Math.sin(u * .53 + 1) + .2 * Math.sin(u * 1.1 + 2) - .15);
    }
    update(t, dt) {
      for (let i = 0; i < this.p.length; i++) {
        const d = this.p[i];
        const g = this.gust(t, d.x);
        d.age += dt;
        d.y += d.vy * (.3 + g * 1.4) * dt;
        d.x += (.004 + .03 * g) * d.z * dt + .0015 * Math.sin(t * .4 + d.w) * dt;
        if (d.age > d.life || d.x > HW + .15) this.p[i] = this.make(false);
      }
    }
    draw(t) {
      const cx = C.cS.x,
        s = sprite([170, 200, 215]);
      for (const d of this.p) {
        const g = this.gust(t, d.x);
        const life = Math.sin(Math.PI * Math.min(1, d.age / d.life));
        const z = 14 - 6 * d.z,
          [sx, sy] = shq(z);
        const a = life * Math.min(1, g * 1.6) * .35 * d.z * orbHide(d.x, d.y);
        dot(cx, s, QX(d.x + sx), QY(d.y + sy), QS(.0016 * d.z) + .7 * DPR, a);
      }
    }
  }
  class Bubbles {
    constructor() {
      this.b = [];
    }
    update(t, dt) {
      for (let k = 0; k < 3; k++) {
        const E = ventE(k, t),
          v = ventQ[k];
        if (this.b.length < (phone ? 40 : 90) && Math.random() < dt * (1 + E * 16)) {
          this.b.push({
            k,
            x: v[0] + rnd(-.2, .2) * v[2] * (.6 + .4 * E),
            y: v[1],
            r: rnd(.03, .09) * (.7 + .4 * E),
            vy: rnd(.6, 1.1) * (.8 + .4 * E),
            w: rnd(0, TAU),
            f: rnd(2, 4)
          });
        }
      }
      for (const b of this.b) {
        const s = ventQ[b.k][2];
        b.y += b.vy * s * dt * .6;
        b.r *= 1 + dt * .02;
        b.x += Math.sin(t * b.f + b.w) * s * .25 * dt + .02 * s * dt;
      }
      this.b = this.b.filter(b => (b.y - ventQ[b.k][1]) / ventQ[b.k][2] < 11);
    }
    draw(t) {
      const cx = C.cM.x,
        s = sprite([190, 215, 230]);
      cx.globalCompositeOperation = 'lighter';
      for (const b of this.b) {
        const v = ventQ[b.k],
          h = (b.y - v[1]) / v[2];
        const a = .45 * Math.min(1, h * 2) * Math.max(0, 1 - h / 11);
        const [sx, sy] = shq(v[3]);
        if (!vis(b.x, b.y, v[3])) continue;
        dot(cx, s, QX(b.x + sx), QY(b.y + sy), QS(b.r * v[2]) * 2.6 + .9 * DPR, a);
      }
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    }
  }
  const SUN = [0, .256];
  function beamI(qx, qy) {
    const dx = qx - SUN[0],
      dy = SUN[1] - qy;
    if (dy < 0) return Math.exp(-(dx * dx + dy * dy) / .002);
    const w = .03 + .22 * dy,
      core = Math.exp(-Math.pow(dx / w, 2));
    const a = Math.atan2(dx, dy);
    const rays = .5 + .5 * Math.cos(a * 23 + 1.) * Math.cos(a * 9 - .5);
    return (core * .8 + .6 * rays * Math.exp(-Math.pow(a / .8, 2))) * Math.exp(-dy / .6);
  }
  class Motes {
    constructor(n) {
      this.m = [];
      for (let i = 0; i < n; i++) this.m.push(this.make());
    }
    make() {
      return {
        x: rnd(-HW - .05, HW + .05),
        y: rnd(PORT ? -.5 : -.3, .3),
        Z: Math.exp(rnd(Math.log(4), Math.log(30))),
        w: rnd(0, TAU),
        v: rnd(.004, .012)
      };
    }
    update(t, dt) {
      for (const m of this.m) {
        m.y -= m.v * dt * .3;
        m.x += .004 * Math.sin(t * .3 + m.w) * dt;
        if (m.y < (PORT ? -.55 : -.35)) Object.assign(m, this.make(), {
          y: .3
        });
      }
    }
    draw(t) {
      const cx = C.cT.x;
      cx.globalCompositeOperation = 'lighter';
      for (const m of this.m) {
        const [sx, sy] = shq(m.Z),
          qx = m.x + sx,
          qy = m.y + sy;
        const I = beamI(qx, qy);
        if (I < .03) continue;
        const tw = .6 + .4 * Math.sin(t * 1.7 + m.w * 3);
        point(cx, [220, 235, 255], QX(qx), QY(qy), Math.max(.8 * DPR, QS(.0015 * 14 / m.Z)), I * tw * .7 * Math.min(1, 14 / m.Z), m.Z);
      }
      cx.globalCompositeOperation = 'source-over';
      cx.globalAlpha = 1;
    }
  }
  const gl = glc.getContext('webgl', {
    alpha: false,
    antialias: false
  });
  let progB = null,
    progM = null,
    uL = {},
    texBg,
    texDep,
    texHal,
    fbo,
    texBase,
    texBgT,
    texBaseT,
    fboT,
    glBuf,
    texSea = null;
  function mk(src) {
    const sh = (t, s) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, s);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      return o;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision highp float;\n' + document.getElementById('common').textContent + src));
    gl.bindAttribLocation(p, 0, 'p');
    gl.linkProgram(p);
    return p;
  }
  function tex(src, w, h) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    if (src) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function halation(img) {
    const w = 320,
      h = Math.round(320 * IH / IW),
      c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const g = c.getContext('2d');
    g.drawImage(img, 0, 0, w, h);
    const d = g.getImageData(0, 0, w, h),
      a = d.data;
    const f = new Float32Array(w * h * 3);
    for (let i = 0; i < w * h; i++) {
      const l = (a[i * 4] * .3 + a[i * 4 + 1] * .5 + a[i * 4 + 2] * .2) / 255,
        k = Math.max(0, (l - .5) / .5);
      for (let ch = 0; ch < 3; ch++) f[i * 3 + ch] = a[i * 4 + ch] * k * k;
    }
    const blur = r => {
      const o = new Float32Array(f.length);
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let ch = 0; ch < 3; ch++) {
        let s = 0,
          n = 0;
        for (let k = -r; k <= r; k++) {
          const xx = Math.min(w - 1, Math.max(0, x + k));
          s += f[(y * w + xx) * 3 + ch];
          n++;
        }
        o[(y * w + x) * 3 + ch] = s / n;
      }
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) for (let ch = 0; ch < 3; ch++) {
        let s = 0,
          n = 0;
        for (let k = -r; k <= r; k++) {
          const yy = Math.min(h - 1, Math.max(0, y + k));
          s += o[(yy * w + x) * 3 + ch];
          n++;
        }
        f[(y * w + x) * 3 + ch] = s / n;
      }
    };
    blur(4);
    blur(4);
    blur(3);
    for (let i = 0; i < w * h; i++) {
      for (let ch = 0; ch < 3; ch++) a[i * 4 + ch] = Math.min(255, f[i * 3 + ch] * 1.6);
      a[i * 4 + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    return c;
  }
  const SEA = (() => {
    const VR = [1256, 875],
      FR = 1530 / 1750;
    const BDO = '#define K1 0.35\n#define K2 0.5\n#define K3 0.3\n#define KD 0.06\n#define KS 1.3\n';
    let PA,
      PBr,
      PBl,
      PCO,
      buf,
      vtex,
      dum,
      vid = null,
      vA = 540 / 960,
      vOK = false,
      TG = null,
      ok = false;
    const src = id => document.getElementById(id).textContent;
    function prog(id, defs) {
      const s = (t, x) => {
        const o = gl.createShader(t);
        gl.shaderSource(o, x);
        gl.compileShader(o);
        if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o);
        return o;
      };
      const p = gl.createProgram();
      gl.attachShader(p, s(gl.VERTEX_SHADER, src('s14vs')));
      gl.attachShader(p, s(gl.FRAGMENT_SHADER, (defs || '') + src(id)));
      gl.bindAttribLocation(p, 0, 'p');
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw gl.getProgramInfoLog(p);
      const u = {};
      const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
      for (let i = 0; i < n; i++) {
        const a = gl.getActiveUniform(p, i);
        u[a.name] = gl.getUniformLocation(p, a.name);
      }
      return {
        p,
        u
      };
    }
    function mkT(w, h) {
      const t = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
      const f = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, f);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      return {
        t,
        f,
        w,
        h
      };
    }
    function targets(w, h) {
      if (TG && TG.w === w && TG.h === h) return;
      if (TG) for (const k of 'SABCDEFGO') {
        gl.deleteTexture(TG[k].t);
        gl.deleteFramebuffer(TG[k].f);
      }
      TG = {
        w,
        h,
        S: mkT(w, h),
        A: mkT(w >> 2, h >> 2),
        B: mkT(w >> 2, h >> 2),
        C: mkT(w >> 4, h >> 4),
        D: mkT(w >> 4, h >> 4),
        E: mkT(w >> 2, h >> 2),
        F: mkT(w >> 4, h >> 4),
        G: mkT(w >> 4, h >> 4),
        O: mkT(w, h)
      };
    }
    function init() {
      try {
        PA = prog('s14A');
        PBr = prog('s14Br');
        PBl = prog('s14Bl');
        PCO = prog('s14Co', BDO + '#define DOF\n#define ANK 0.09\n#define HALK 0.35\n#define GRC 0.22\n#define GRN 0.045\n#define DGK 0.05\n');
        buf = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buf);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
        const t1 = () => {
          const t = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, t);
          for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, 1, 1, 0, gl.RGB, gl.UNSIGNED_BYTE, new Uint8Array([0, 20, 30]));
          return t;
        };
        dum = t1();
        vtex = t1();
        const po = new Image();
        po.onload = () => {
          if (vOK) return;
          gl.bindTexture(gl.TEXTURE_2D, vtex);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, po);
          vA = po.width / po.height;
        };
        po.src = window.__u('../A/w02.jpg');
        vid = document.createElement('video');
        vid.muted = true;
        vid.loop = true;
        vid.playsInline = true;
        vid.setAttribute('playsinline', '');
        vid.autoplay = true;
        vid.src = Math.min(window.innerWidth, window.innerHeight) < 700 ? window.__u('../A/w02_m.mp4') : window.__u('../A/w02_d.mp4');
        vid.play().catch(() => {});
        window.addEventListener('pointerdown', () => vid.play().catch(() => {}), {
          once: true
        });
        window.addEventListener('touchstart', () => vid.play().catch(() => {}), {
          once: true,
          passive: true
        });
        ok = true;
      } catch (e) {
        console.error(e);
      }
    }
    function updVid() {
      if (!vid || vid.readyState < 2 || vid.paused) return;
      try {
        gl.bindTexture(gl.TEXTURE_2D, vtex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, vid);
        vOK = true;
        vA = vid.videoWidth / vid.videoHeight;
      } catch (e) {}
    }
    const CAMU = (() => {
      const top = .5,
        vf = 85 * Math.PI / 180,
        p1 = 18 * Math.PI / 180,
        K = .08,
        f1 = top / Math.tan(vf / 2),
        D = 2.2,
        cp1 = Math.cos(p1),
        sp1 = Math.sin(p1);
      const inv = (sx, sy, d) => {
        const lx = sx * d / f1,
          ly = sy * d / f1;
        return [lx, ly * cp1 + d * sp1, D - ly * sp1 + d * cp1];
      };
      const L = {
        orb: {
          y: -.1,
          r: .34,
          d: 7
        },
        sun: .58
      };
      const o = inv(0, L.orb.y * top, L.orb.d),
        orbR = L.orb.r * top * L.orb.d / f1;
      const y = L.sun * top,
        v = [0, y * cp1 + f1 * sp1, -y * sp1 + f1 * cp1],
        l = Math.hypot(...v),
        sd = v.map(x => x / l);
      return {
        cam: [p1, f1, K, 0],
        camP: [0, 0, D, 0],
        sun: [sd[0], sd[1], sd[2], L.orb.d],
        orb: [o[0], o[1], o[2], orbR]
      };
    })();
    function scene(t, w, h, win) {
      const P = PA,
        u = P.u;
      gl.useProgram(P.p);
      gl.uniform2f(u.uRes, VR[0], VR[1]);
      gl.uniform2f(u.uFR, w, h);
      gl.uniform4f(u.uWin, win[0], win[1], win[2], win[3]);
      gl.uniform1f(u.uVgY, PORT ? .6 : 1.);
      gl.uniform1f(u.uTime, t);
      gl.uniform1f(u.uMono, 1);
      gl.uniform1f(u.uLay, 3);
      gl.uniform1f(u.uTF, 1);
      gl.uniform1f(u.uM, 1);
      gl.uniform1f(u.uHZ, .34);
      gl.uniform3f(u.uMouse, 9, 9, 0);
      gl.uniform4f(u.uCam, ...CAMU.cam);
      gl.uniform4f(u.uCamP, ...CAMU.camP);
      gl.uniform4f(u.uSunD, ...CAMU.sun);
      gl.uniform4f(u.uOrbW, ...CAMU.orb);
      for (const n of ['uJ0', 'uJ1', 'uJ2', 'uJ3', 'uWh', 'uSch', 'uArch', 'uFg']) if (u[n]) gl.uniform4f(u[n], 0, 0, 0, 0);
      if (u.uOrbP) gl.uniform3f(u.uOrbP, 0, 0, 0);
      gl.uniform1f(u.uVA, vA);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, vtex);
      gl.uniform1i(u.uVid, 2);
      gl.activeTexture(gl.TEXTURE7);
      gl.bindTexture(gl.TEXTURE_2D, dum);
      if (u.uBg) gl.uniform1i(u.uBg, 7);
      if (u.uCre) gl.uniform1i(u.uCre, 7);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function pass(P, dst, set) {
      gl.useProgram(P.p);
      gl.bindFramebuffer(gl.FRAMEBUFFER, dst.f);
      gl.viewport(0, 0, dst.w, dst.h);
      set(P.u);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function bind(u, name, unit, tex) {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(u[name], unit);
    }
    function render(t, w, h) {
      if (!ok) return null;
      updVid();
      targets(w, h);
      const T = TG,
        ph = PORT,
        TH = .84;
      const win = [0, .5 - FR * .5, IW / IH * QH * FR, QH * FR];
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.bindFramebuffer(gl.FRAMEBUFFER, T.S.f);
      gl.viewport(0, 0, w, h);
      scene(t, w, h, win);
      pass(PBr, T.E, u => {
        bind(u, 'uT', 0, T.S.t);
        gl.uniform2f(u.uPx, 4 / w, 4 / h);
        gl.uniform1f(u.uTh, -1);
      });
      pass(PBl, T.B, u => {
        bind(u, 'uT', 0, T.E.t);
        gl.uniform2f(u.uDir, 4 / w, 0);
      });
      pass(PBl, T.E, u => {
        bind(u, 'uT', 0, T.B.t);
        gl.uniform2f(u.uDir, 0, 4 / h);
      });
      pass(PBr, T.F, u => {
        bind(u, 'uT', 0, T.E.t);
        gl.uniform2f(u.uPx, 16 / w, 16 / h);
        gl.uniform1f(u.uTh, -1);
      });
      pass(PBl, T.G, u => {
        bind(u, 'uT', 0, T.F.t);
        gl.uniform2f(u.uDir, 16 / w, 0);
      });
      pass(PBl, T.F, u => {
        bind(u, 'uT', 0, T.G.t);
        gl.uniform2f(u.uDir, 0, 16 / h);
      });
      pass(PBr, T.A, u => {
        bind(u, 'uT', 0, T.S.t);
        gl.uniform2f(u.uPx, 4 / w, 4 / h);
        gl.uniform1f(u.uTh, TH);
      });
      pass(PBl, T.B, u => {
        bind(u, 'uT', 0, T.A.t);
        gl.uniform2f(u.uDir, 4 / w, 0);
      });
      pass(PBl, T.D, u => {
        bind(u, 'uT', 0, T.B.t);
        gl.uniform2f(u.uDir, 0, 4 / h);
      });
      pass(PBr, T.C, u => {
        bind(u, 'uT', 0, T.D.t);
        gl.uniform2f(u.uPx, 16 / w, 16 / h);
        gl.uniform1f(u.uTh, 0.);
      });
      pass(PBl, T.B, u => {
        bind(u, 'uT', 0, T.C.t);
        gl.uniform2f(u.uDir, 16 / w, 0);
      });
      pass(PBl, T.C, u => {
        bind(u, 'uT', 0, T.B.t);
        gl.uniform2f(u.uDir, 0, 16 / h);
      });
      pass(PCO, T.O, u => {
        bind(u, 'uS', 0, T.S.t);
        bind(u, 'uB1', 1, T.D.t);
        bind(u, 'uB2', 3, T.C.t);
        bind(u, 'uBr', 4, T.A.t);
        bind(u, 'uE', 5, T.E.t);
        bind(u, 'uF', 6, T.F.t);
        gl.uniform2f(u.uPx1, 4 / w, 4 / h);
        gl.uniform1f(u.uMb, 1.);
        gl.uniform1f(u.uGT, t);
      });
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      return T.O.t;
    }
    return {
      init,
      render
    };
  })();
  const setLay = p => {
    gl.uniform1f(gl.getUniformLocation(p, 'uQH'), QH);
    gl.uniform1f(gl.getUniformLocation(p, 'uCX0'), PORT ? .2 : .25);
    gl.uniform1f(gl.getUniformLocation(p, 'uWFX'), PORT ? .335 : .6);
    gl.uniform1f(gl.getUniformLocation(p, 'uPS'), PORT ? 2.2 : 1.);
  };
  function setupGL(img, dimg, timg, simg) {
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    glBuf = b;
    texBg = tex(img);
    texBgT = tex(timg);
    texDep = tex(dimg);
    texHal = tex(halation(simg));
    progB = mk(document.getElementById('basefs').textContent);
    gl.useProgram(progB);
    texBase = tex(null, IW, IH);
    fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texBase, 0);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texBg);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texDep);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, texBgT);
    gl.uniform1i(gl.getUniformLocation(progB, 'uBg'), 0);
    gl.uniform1i(gl.getUniformLocation(progB, 'uDep'), 1);
    gl.uniform1i(gl.getUniformLocation(progB, 'uBgT'), 3);
    gl.uniform2f(gl.getUniformLocation(progB, 'uRes'), IW, IH);
    gl.uniform1f(gl.getUniformLocation(progB, 'uAsp'), IH / (IW * QH));
    setLay(progB);
    gl.uniform1f(gl.getUniformLocation(progB, 'uOut'), 0);
    gl.viewport(0, 0, IW, IH);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    texBaseT = tex(null, IW, IH);
    fboT = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fboT);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, texBaseT, 0);
    gl.activeTexture(gl.TEXTURE3);
    gl.bindTexture(gl.TEXTURE_2D, texBgT);
    gl.uniform1f(gl.getUniformLocation(progB, 'uOut'), 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    SEA.init();
    progM = mk(document.getElementById('mainfs').textContent);
    gl.useProgram(progM);
    for (const n of ['uRes', 'uCam', 'uMap', 'uT', 'uDPR', 'uB', 'uZm', 'uAsp', 'uBase', 'uDep', 'uHal', 'uV', 'uBu', 'uWO', 'uSu', 'uBaseT', 'uSea', 'uHx']) uL[n] = gl.getUniformLocation(progM, n);
    gl.uniform1i(uL.uBase, 0);
    gl.uniform1i(uL.uDep, 1);
    gl.uniform1i(uL.uHal, 2);
    gl.uniform1i(uL.uBaseT, 3);
    gl.uniform1i(uL.uSea, 4);
    gl.uniform1f(uL.uAsp, IH / (IW * QH));
    setLay(progM);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, texBase);
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, texDep);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, texHal);
  }
  const XF = {
    bk: [9, 1],
    hv: [0, 0, 0],
    sm: 0,
    dk: 0,
    tb: 0,
    rz: .07,
    vg: .6,
    ds: 1,
    tx: 0,
    s: 0,
    w: 0,
    cx: .5,
    cy: .25,
    df: 0,
    gl: 0,
    fb: null,
    t: null,
    fw: 0,
    fh: 0,
    p: null,
    u: {},
    fade: -1
  };
  const XFS = `precision highp float;varying vec2 vUv;uniform sampler2D uI;uniform vec2 uC,uRes;uniform float uS,uW,uTx,uDf,uGl,uT,uRz,uVg,uDs,uTb,uDk,uSm;uniform vec3 uHv;uniform vec2 uBk;
vec3 pal(float t){vec3 c=.5+.5*cos(6.2832*(t+vec3(0.,.2,.45)));return mix(c,vec3(1.,.95,1.),.08);}
vec2 rot(vec2 v,float a){float c=cos(a),s=sin(a);return vec2(c*v.x-s*v.y,s*v.x+c*v.y);}
float h1(float n){return fract(sin(n)*43758.5453);}
float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
// smoke of light turning round the sun (Bo's reference video): three layers at different depths, domain-warped noise
// swirled with the same Kepler law; thin bright filaments with red / white / blue edges, a powdery grain on the bright parts
vec3 smoke(vec2 q,float S,float t){vec3 acc=vec3(0.);float r=length(q);
  for(int L=0;L<3;L++){float fl=float(L),sc=1.3+fl*1.25;float k=pow(.3/(r+.3),.8);
    vec2 p=rot(q,S*k*(.1+.05*fl)+fl*2.1)*sc;                     // turns with the vortex, wound much less tightly
    vec2 w=vec2(fb(p+vec2(0.,t*.12)),fb(p+vec2(5.2,1.3)-t*.09));
    float n=fb(p+2.4*w);
    float patchy=smoothstep(.38,.68,fb(p*.45+vec2(fl*3.7,-t*.05)));  // only some regions catch the light: mostly dark, like the reference
    float fil=pow(1.-abs(n*2.-1.),10.-3.*fl)*patchy;              // filaments; the far layer is broader and softer
    float body=smoothstep(.55,.85,n)*.18*patchy;
    float hh=fract(atan(q.y,q.x)/6.283+n*1.4+fl*.31+t*.04)*3.;
    vec3 rwb=hh<1.?mix(vec3(1.,.22,.28),vec3(1.,.97,.94),hh):hh<2.?mix(vec3(1.,.97,.94),vec3(.25,.45,1.),hh-1.):mix(vec3(.25,.45,1.),vec3(1.,.22,.28),hh-2.);
    float depth=L==0?.55:L==1?1.:.6;                              // near layer dimmer and broader, middle sharpest
    acc+=(fil*mix(vec3(1.),rwb,.8)*1.3+body*rwb*.7)*depth;}
  acc*=.8+.4*h2(gl_FragCoord.xy*.73+floor(t*24.));                 // grain
  acc*=smoothstep(.0,.08,r)*.6+.4;
  return acc+vec3(.025,.015,.04);}                                // deep plum ground
void main(){
  vec2 uv0=vUv;
  // thin transparent glitch lines: a few rows slide sideways for a moment
  float row=floor(uv0.y*90.),tk=floor(uT*14.);
  if(h1(row*7.13+tk*3.7)>1.-.2*min(uGl,2.4))uv0.x+=(h1(row+tk)-.5)*.07*uGl;
  float brow=floor(uv0.y*18.);if(h1(brow*3.1+tk*1.9)>1.-.07*uGl)uv0.x+=(h1(brow+tk*.7)-.5)*.05*uGl;   // a few wider bands
  float hv=max(0.,uGl-1.),bk=floor(uv0.y*7.+h1(tk)*3.);if(h1(bk*5.7+tk*2.3)>1.-.33*hv)uv0.x+=(h1(bk+tk*4.1)-.5)*.24*hv;
  float asp=uRes.x/uRes.y;vec2 sc=vec2(asp,1.);
  vec2 q=(uv0-uC)*sc;float r=length(q);
  float k=pow(.1/(r+.1),1.5);                      // Kepler: inner water turns much faster than the outer
  vec3 acc=vec3(0.);vec3 ws=vec3(0.);
  for(int i=0;i<16;i++){float fi=float(i)/15.;
    float a=uS*k-fi*uW*k;                            // trail behind the rotation
    float an0=atan(q.y,q.x);a+=uTb*(.6*sin(r*17.+2.*an0-.3*uS)+.4*sin(r*41.-3.*an0+.21*uS));   // turbulence: not a perfect spiral
    vec2 qq=rot(q,-a)*(1.-fi*uRz*uTx*smoothstep(.0,.4,r));   // radial streak toward the centre (the flight)
    float ga=float(i)*2.39996,gr=sqrt((float(i)+.5)/16.)*uDf*.05*smoothstep(.015,.12,r);
    vec2 off=vec2(cos(ga),sin(ga))*gr-uHv.xy*fi*sc;
    vec3 sp=mix(vec3(1.),pal(fi*.9+.02+uT*.05)*1.25+(i==0?vec3(.6):vec3(0.)),uHv.z);
    float dsp=(.02*k+.004)*uTx*uDs;                      // the three colours turn by slightly different amounts
    vec3 c=vec3(texture2D(uI,uC+(rot(qq,dsp)+off)/sc).r,texture2D(uI,uC+(qq+off)/sc).g,texture2D(uI,uC+(rot(qq,-dsp)+off)/sc).b);
    float l=dot(c,vec3(.3,.5,.2));float w=1.+uDf*10.*l*l*l;   // bright taps weigh more: highlights open into discs
    w*=mix(1.,exp(-fi*.9),uHv.z);acc+=c*sp*w;ws+=sp*w;}
  vec3 c=acc/ws*(1.+.1*uHv.z);
  c*=1.-uTx*uVg*smoothstep(.3,1.1,r);
  if(uBk.x<8.)c*=smoothstep(uBk.x+uBk.y,uBk.x,r);
  float lm=dot(c,vec3(.3,.5,.2));c*=mix(1.,max(exp(-r*r/.003),smoothstep(.45,.95,lm)*.3),uDk);   // all but the sun (and a few highlights) goes dark
  if(uSm>.001)c+=smoke((uv0-uC)*sc,uS,uT)*uSm;   // the smoke tears with the picture              // the edges fall into darkness as in the flight
  gl_FragColor=vec4(c,1.);}`;
  function xfInit() {
    const sh = (t, src) => {
      const o = gl.createShader(t);
      gl.shaderSource(o, src);
      gl.compileShader(o);
      if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o));
      return o;
    };
    const p = gl.createProgram();
    gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 p;varying vec2 vUv;void main(){vUv=p*.5+.5;gl_Position=vec4(p,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, XFS));
    gl.bindAttribLocation(p, 0, 'p');
    gl.linkProgram(p);
    XF.p = p;
    for (const n of ['uI', 'uC', 'uRes', 'uS', 'uW', 'uTx', 'uDf', 'uGl', 'uT', 'uRz', 'uVg', 'uDs', 'uTb', 'uDk', 'uSm', 'uHv', 'uBk']) XF.u[n] = gl.getUniformLocation(p, n);
    XF.t = gl.createTexture();
    XF.fb = gl.createFramebuffer();
  }
  function xfSize(w, h) {
    if (XF.fw === w && XF.fh === h) return;
    XF.fw = w;
    XF.fh = h;
    gl.bindTexture(gl.TEXTURE_2D, XF.t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, XF.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, XF.t, 0);
  }
  function xfFade() {
    const f = Math.max(0, 1 - XF.tx * 3),
      fq = Math.round(f * 50) / 50;
    if (fq === XF.fade) return;
    XF.fade = fq;
    for (const id of ['cF', 'cW', 'cM', 'cS', 'cN', 'c3', 'cT']) {
      const e = document.getElementById(id);
      if (e) e.style.filter = fq >= 1 ? "none" : "opacity(" + fq + ")";
    }
  }
  function drawGL(T) {
    const ss = GD * (!SMALL && QI >= 4 ? .5 : SSM),
      sw = Math.max(64, Math.round(dw * ss)),
      sh = Math.max(64, Math.round(dh * ss));
    texSea = SEA.render(20 + TS, sw, sh) || texSea;
    gl.bindBuffer(gl.ARRAY_BUFFER, glBuf);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const XON = XF.tx > .001 || XF.df > .001 || XF.dk > .001;
    if (XON) {
      if (!XF.p) xfInit();
      xfSize(glc.width, glc.height);
    }
    xfFade();
    gl.useProgram(progM);
    gl.bindFramebuffer(gl.FRAMEBUFFER, XON ? XF.fb : null);
    gl.viewport(0, 0, glc.width, glc.height);
    const bt = (i, t) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, t);
    };
    bt(0, texBase);
    bt(1, texDep);
    bt(2, texHal);
    bt(3, texBaseT);
    bt(4, texSea || texBaseT);
    gl.uniform2f(uL.uRes, glc.width, glc.height);
    gl.uniform4f(uL.uMap, ox, oy, dw, dh);
    gl.uniform1f(uL.uT, T);
    gl.uniform1f(uL.uDPR, GD);
    gl.uniform1f(uL.uB, CINE ? 1 : 0);
    gl.uniform1f(uL.uHx, HEAT);
    gl.uniform1f(uL.uZm, ZM);
    gl.uniform2f(uL.uCam, CAM[0], CAM[1]);
    gl.uniform3fv(uL.uV, new Float32Array(ventQ.map(v => [v[0], v[1], v[2]]).flat()));
    const bu = [];
    for (let i = 0; i < 3; i++) {
      const L = BURST[i].filter(b => b[0] <= T).slice(-5);
      for (let j = 0; j < 5; j++) bu.push(...(L[j] || [0, 0, 1]));
    }
    gl.uniform3fv(uL.uBu, new Float32Array(bu));
    gl.uniform4fv(uL.uWO, new Float32Array(WO.flat()));
    const su = [];
    for (const s of SURF) for (let j = 0; j < 6; j++) su.push(...(s.L[j] || [0, 0, 0]));
    gl.uniform3fv(uL.uSu, new Float32Array(su));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (XON) {
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.useProgram(XF.p);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, XF.t);
      gl.uniform1i(XF.u.uI, 0);
      gl.uniform2f(XF.u.uC, XF.cx, 1 - XF.cy);
      gl.uniform2f(XF.u.uRes, glc.width, glc.height);
      gl.uniform1f(XF.u.uS, XF.s);
      gl.uniform1f(XF.u.uW, XF.w);
      gl.uniform1f(XF.u.uTx, XF.tx);
      gl.uniform1f(XF.u.uDf, XF.df);
      gl.uniform1f(XF.u.uGl, XF.gl);
      gl.uniform1f(XF.u.uT, T);
      gl.uniform1f(XF.u.uRz, XF.rz);
      gl.uniform1f(XF.u.uVg, XF.vg);
      gl.uniform1f(XF.u.uDs, XF.ds);
      gl.uniform1f(XF.u.uTb, XF.tb);
      gl.uniform1f(XF.u.uDk, XF.dk);
      gl.uniform1f(XF.u.uSm, XF.sm);
      gl.uniform3f(XF.u.uHv, XF.hv[0], XF.hv[1], XF.hv[2]);
      gl.uniform2f(XF.u.uBk, XF.bk[0], XF.bk[1]);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texBase);
    }
  }
  (() => {
    const c = document.createElement('canvas');
    c.width = c.height = 192;
    const g = c.getContext('2d');
    const d = g.createImageData(192, 192);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = 128 + (Math.random() + Math.random() + Math.random() - 1.5) * 90;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
    document.getElementById('grain').style.backgroundImage = `url(${c.toDataURL()})`;
  })();
  const grainEl = document.getElementById('grain');
  let gT = 0;
  let jellies = [],
    schools = [],
    dust = null,
    bubbles = null,
    fauna = null,
    whale = null,
    plants = [],
    motes = null;
  function build() {
    const fam = [[70, 175, 255], [90, 165, 255], [60, 195, 250], [80, 185, 255], [100, 170, 250], [65, 200, 240]];
    const sizes = phone ? [.03, .024, .019, .022, .017] : [.034, .027, .021, .025, .019, .016];
    jellies = sizes.map((R, i) => new Jelly(R, fam[i], i, sizes.length));
    const m = (phone ? .35 : 1) * .7;
    schools = [new School(900 * m | 0, [.32, .06], 58, [16, 3.5, 12], .38, [9, 1.5, 6, .02], .7, 'cF'), new School(420 * m | 0, [-.48, .16], 44, [10, 2.6, 9], .36, [7, 1.2, 5, .025], .8, 'cF'), new School(240 * m | 0, [.46, -.03], 27, [5.5, 1.5, 4.5], .30, [5, .8, 3, .035], 1, 'cM'), new School(180 * m | 0, [-.30, .26], 21, [4, 1.2, 3.5], .28, [4, .7, 2.5, .04], 1, 'cM'), new School(170 * m | 0, [.62, .22], 31, [5, 1.4, 4], .32, [4.5, .8, 3, .03], .9, 'cM')];
    fauna = new Fauna();
    whale = new Whale();
    dust = new Dust(phone ? 60 : 130);
    bubbles = new Bubbles();
    motes = new Motes(phone ? 160 : 360);
    const atQ = (qx, qy, z) => {
      const d = rayDir(qx, qy),
        l = Math.hypot(qx, qy, 1);
      return d.map(v => v * z * l);
    };
    const onFloor = (qx, qy) => {
      const d = rayDir(qx, qy),
        t = gFY / d[1];
      return d.map(v => v * t);
    };
    plants = phone ? [new Plant('fan', onFloor(-.15, -.362), 1.1, PCOL[0], false), new Plant('whip', atQ(.29, -.238, 12.9), 1.1, PCOL[1], false), new Plant('tubes', onFloor(.14, -.358), 1.1, PCOL[2], false), new Plant('barrel', onFloor(-.24, -.355), .9, PCOL[2], true)] : [new Plant('fan', atQ(-.74, -.258, 18.2), 1.5, PCOL[0], false), new Plant('whip', atQ(-.48, -.304, 23), 1.7, PCOL[1], false), new Plant('tubes', atQ(-.25, -.336, 27), 2.0, PCOL[2], false), new Plant('stag', onFloor(.25, -.35), 2.2, PCOL[4], false), new Plant('barrel', onFloor(-.30, -.335), 1.1, PCOL[2], true), new Plant('barrel', onFloor(-.27, -.44), 1.0, PCOL[4], true)];
    WEEDS = (PORT ? [[-.12, -.39, .35, 4], [.04, -.355, 1.2, 5], [-.2, -.36, 1.1, 5]] : [[-.13, -.375, .35, 4], [.2, -.385, .4, 4], [-.22, -.356, 1.4, 6], [.33, -.353, 1.5, 6]]).map(([x, y, h, n]) => new Weed(onFloor(x, y), h, n));
    const FINE = PORT ? [[-.28, -.37], [-.06, -.375], [.2, -.37], [0, -.355]] : [[-.66, -.37], [-.44, -.37], [-.30, -.345], [.18, -.36], [.40, -.37], [.60, -.36], [.70, -.39], [-.52, -.40], [.30, -.40]];
    for (const [x, y] of FINE) WEEDS.push(new Weed(onFloor(x, y), rnd(.4, .6), 9 + (Math.random() * 6 | 0), true));
    if (SMALL) WEEDS = [];
    placeSurf();
  }
  let last = window.performance.now() / 1000,
    T = 0,
    ready = false;
  window.__seaT = () => T;
  window.__seaTSv = () => TS;
  window.__seaSet = (v, ts) => {
    T = v;
    if (ts != null) TS = ts;
    last = window.performance.now() / 1000;
    try {
      const v_ = window.sessionStorage.getItem('blSeaQ'),
        q = +v_;
      if (!SMALL && v_ != null && q !== QI && q < LV.length) {
        QI = q;
        resize();
      }
    } catch (e) {}
  };
  {
    const m = /[?&]t0=([\d.]+)/.exec(window.location.search);
    if (m) {
      T = +m[1];
      for (let u = Math.max(0, T - 15); u < T; u += .1) {
        scheduleBursts(u);
        scheduleSurf(u);
      }
    }
  }
  const PERF = {
    t0: 0,
    acc: 0,
    n: 0,
    start: 0,
    last: 0
  };
  let LOWQ = false;
  function lowQ() {
    LOWQ = true;
    for (const s of schools) s.f.length = Math.ceil(s.f.length * .6);
    dust.p.length = Math.ceil(dust.p.length * .6);
    motes.m.length = Math.ceil(motes.m.length * .6);
  }
  function pace(now, raw) {
    if (!SOLO) return;
    if (!PERF.start) {
      PERF.start = PERF.t0 = now;
      return;
    }
    try {
      if (window.top.__blLoadBusy && window.top.__blLoadBusy()) {
        PERF.acc = 0;
        PERF.n = 0;
        PERF.t0 = now;
        return;
      }
    } catch (e) {}
    if (raw < .25) {
      PERF.acc += raw;
      PERF.n++;
    }
    if (now - PERF.t0 < 1.5 || !PERF.n) return;
    const ms = PERF.acc / PERF.n * 1000;
    PERF.acc = 0;
    PERF.n = 0;
    PERF.t0 = now;
    if (now - PERF.start < 4 || !ready) return;
    if (ms > (SMALL ? 60 : QI < 2 ? 21 : 26)) {
      if (QI < LV.length - 1) {
        FAILQ = Math.max(FAILQ, QI);
        QI++;
        saveQ();
        resize();
        PERF.last = now;
      } else if (!LOWQ) lowQ();
    } else if (ms < (SMALL ? 36 : 20) && QI > QI0 && QI - 1 > FAILQ && now - PERF.last > 5) {
      QI--;
      saveQ();
      resize();
      PERF.last = now;
    }
  }
  window.__seaWarm = () => WARM > 40;
  function frame() {
    if (SMALL && window.performance.now() / 1000 - last < .028) {
      window.requestAnimationFrame(frame);
      return;
    }
    try {
      window.top.__blDraw = (window.top.__blDraw || 0) + 1;
    } catch (e) {}
    const now = window.performance.now() / 1000,
      raw = now - last,
      dt = Math.min(.05, raw);
    last = now;
    if (ready) WARM++;
    if (!SMALL && ready && !BD && (window.__seaBench || RUN) && (WB = WB + 1) > 6) {
      if (raw < .25) BS.push(raw);
      if (WB > 40 && BS.length > 5) {
        BD = true;
        let st = null;
        try {
          st = window.sessionStorage.getItem('blSeaQ');
        } catch (e) {}
        if (st == null) {
          const ms = BS.sort((a, b) => a - b)[BS.length >> 1] * 1000;
          QI = ms > 34 ? 4 : ms > 24 ? 3 : ms > 18 ? 2 : 1;
          saveQ();
          resize();
        }
      }
    }
    if (EMB && !RUN && WARM > 40 && (BD || SMALL || !window.__seaBench)) {
      window.requestAnimationFrame(frame);
      return;
    }
    T += dt;
    pace(now, raw);
    const dh = Math.min(raw, .25);
    HEAT = HT > HEAT ? HT : HEAT + (HT - HEAT) * (1 - Math.exp(-dh / (FAST ? .28 : 1.1)));
    TS += Math.min(.09, dt * (1 + 9 * HEAT * HEAT));
    {
      const q = Math.round(HEAT * 200) / 200;
      if (q !== HQ) {
        HQ = q;
        const w = sstep(.62, 1, HEAT),
          a = 1 - sstep(.08, .6, HEAT);
        document.getElementById('heatW').style.opacity = w.toFixed(3);
        for (const k in C) C[k].c.style.opacity = a.toFixed(3);
        if (typeof R3 !== 'undefined' && R3.cv) R3.cv.style.opacity = a.toFixed(3);
      }
    }
    camAt(T);
    scheduleBursts(T);
    scheduleSurf(T);
    if (QI !== LQ) {
      LQ = QI;
      document.body.classList.toggle('lite', SMALL || QI >= 4);
      if (!SMALL && QI >= 5) {
        if (!LOWQ) lowQ();
        if (WEEDS.length > 2) WEEDS.length = 2;
      }
    }
    let d2 = dt;
    if (ready) drawGL(T);
    if (SMALL || QI >= 5) {
      D2A += dt;
      FR2 = (FR2 + 1) % (SOLO || SMALL ? 2 : 3);
      if (FR2) {
        window.requestAnimationFrame(frame);
        return;
      }
      d2 = Math.min(.12, D2A);
      D2A = 0;
    }
    for (const k in C) {
      C[k].x.setTransform(1, 0, 0, 1, 0, 0);
      C[k].x.clearRect(0, 0, C[k].c.width, C[k].c.height);
    }
    for (const s of schools) {
      s.update(T, d2);
      s.draw(T);
    }
    whale.update(T, d2);
    whale.draw(T);
    for (const p of plants) {
      p.update(T, d2);
      p.draw(T);
    }
    bubbles.update(T, d2);
    bubbles.draw(T);
    C.cS.x.globalCompositeOperation = 'lighter';
    dust.update(T, d2);
    dust.draw(T);
    for (const j of jellies) {
      j.update(T, d2);
      j.draw(T);
    }
    C.cS.x.globalCompositeOperation = 'source-over';
    C.cS.x.globalAlpha = 1;
    fauna.update(T, d2);
    fauna.draw(T);
    if (CINE) {
      motes.update(T, d2);
      motes.draw(T);
    }
    {
      const x = C.cF.x;
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.globalAlpha = 1;
      x.globalCompositeOperation = 'source-over';
      x.filter = 'none';
      x.shadowBlur = 0;
      for (const k of ['cW', 'cM', 'cS', 'cN']) x.drawImage(C[k].c, 0, 0);
    }
    window.requestAnimationFrame(frame);
  }
  resize();
  build();
  window.addEventListener('resize', () => {
    if (VW() / VH() < .8 !== PORT) {
      window.location.reload();
      return;
    }
    resize();
    build();
  });
  const img = new Image(),
    dimg = new Image(),
    timg = new Image(),
    simg = new Image();
  let n = 0;
  const go = () => {
    if (++n < 4) return;
    const c = document.createElement('canvas');
    DMW = dimg.width;
    DMH = dimg.height;
    c.width = DMW;
    c.height = DMH;
    const g = c.getContext('2d');
    g.drawImage(dimg, 0, 0);
    DM = g.getImageData(0, 0, DMW, DMH).data;
    if (gl) {
      setupGL(img, dimg, timg, simg);
      ready = true;
    }
    if (R3.ok) R3.setDepth(dimg);
    document.getElementById('load').style.opacity = 0;
  };
  img.onload = go;
  timg.onload = go;
  simg.onload = () => {
    LMASK = lightMask(simg);
    go();
  };
  dimg.onload = go;
  img.src = PORT ? window.__u('bgPC.jpg') : window.__u('bgC.jpg');
  timg.src = PORT ? window.__u('bgPT.png') : window.__u('bgT.png');
  simg.src = PORT ? window.__u('bgPS.jpg') : window.__u('bgS.jpg');
  dimg.src = PORT ? window.__u('depthP.png') : window.__u('depth.png');
  window.requestAnimationFrame(frame);
})();
  },
});
