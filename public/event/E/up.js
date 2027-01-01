GaonEvent.page("E/up", {
  uses: ["kit/ui"],
  flip: true,
  lang: "",
  htmlClass: "",
  body: {},
  css: `
@font-face{font-family:'GAON Event Sans';font-weight:300;font-display:swap;src:url(@@/kit/hms-light.woff2) format('woff2')}
#bl-ui{--w:#e9edf3;--dim:rgba(233,237,243,.55);--faint:rgba(233,237,243,.22);
 --mono:'JetBrains Mono','GAON Event Sans',ui-monospace,monospace;--serif:'Cormorant Garamond','GAON Event Serif',serif;--zht:'GAON Event Serif',serif;--wk:'GAON Event Serif',serif;
 --fs:11px;--fs2:10px;--edge:38px;
 position:fixed;inset:0;z-index:50;pointer-events:none;color:var(--w);font-family:var(--mono);-webkit-font-smoothing:antialiased}
#bl-ui *{box-sizing:border-box;margin:0;padding:0}
#bl-ui .bl-m{font-family:var(--mono);font-weight:300;text-transform:uppercase;letter-spacing:.15em;font-size:var(--fs)}
#bl-ui.ko .bl-m{letter-spacing:.2em}
#bl-ui button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;text-transform:inherit;letter-spacing:inherit;pointer-events:auto}
#bl-ui .bl-fx{position:absolute;inset:0;overflow:hidden;pointer-events:none}

#bl-ui .bl-glass{position:absolute;inset:0}
#bl-ui .bl-glass i{position:absolute;inset:0;
 -webkit-mask:linear-gradient(90deg,#000,transparent var(--g),transparent calc(100% - var(--g)),#000),linear-gradient(#000,transparent var(--g),transparent calc(100% - var(--g)),#000);
 mask:linear-gradient(90deg,#000,transparent var(--g),transparent calc(100% - var(--g)),#000),linear-gradient(#000,transparent var(--g),transparent calc(100% - var(--g)),#000)}
#bl-ui .bl-glass i:nth-child(1){--g:14px;backdrop-filter:blur(14px) saturate(.8);-webkit-backdrop-filter:blur(14px) saturate(.8);background:rgba(6,8,12,.16)}
#bl-ui .bl-glass i:nth-child(2){--g:24px;backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px)}
#bl-ui .bl-frame{position:absolute;inset:24px;border:1px solid rgba(233,237,243,.09);border-radius:26px}
#bl-ui.noglass .bl-glass{display:none}

#bl-ui .bl-tl,#bl-ui .bl-tr{position:absolute;top:30px;display:flex;align-items:center;gap:24px;padding:9px 14px}
#bl-ui .bl-tl{left:var(--edge)}#bl-ui .bl-tr{right:var(--edge)}
#bl-ui .bl-cv{order:9;color:inherit;text-decoration:none;pointer-events:auto;cursor:pointer;white-space:nowrap}#bl-ui .bl-cv:hover{filter:brightness(1.9) drop-shadow(0 0 5px rgba(255,255,255,.75))}
#bl-ui .bl-cvt{position:absolute;top:76px;left:calc(var(--edge) + 14px);opacity:0;transition:opacity .4s;pointer-events:none;color:var(--dim)}#bl-ui .bl-cvt.on{opacity:1}#bl-ui.ph .bl-cvt{top:56px;left:12px}#bl-ui.ph .bl-tl{gap:12px}
#bl-ui .bl-logo{width:34px;height:auto;opacity:.92;display:block}
#bl-ui .bl-brk{position:relative}
#bl-ui .bl-brk:before,#bl-ui .bl-brk:after{content:"";position:absolute;width:7px;height:7px;border:1px solid var(--faint)}
#bl-ui .bl-brk:before{left:-7px;top:-6px;border-right:0;border-bottom:0;border-top-left-radius:3px}
#bl-ui .bl-brk:after{right:-7px;bottom:-6px;border-left:0;border-top:0;border-bottom-right-radius:3px}
#bl-ui .bl-res,#bl-ui .bl-spec,#bl-ui .bl-ask{display:flex;align-items:center;gap:9px}
#bl-ui .bl-bars{display:flex;gap:2px;align-items:flex-end;height:12px;width:14px}
#bl-ui .bl-bars i{display:block;width:2px;background:var(--w);height:30%}
#bl-ui .bl-res.off .bl-lbl{color:var(--dim)}
#bl-ui .bl-spec .bl-plus{font-size:14px;transform:translateY(-1px)}
#bl-ui .bl-ask span{text-transform:none}
#bl-ui .bl-lang{font-size:var(--fs);letter-spacing:.06em;display:flex;align-items:center;gap:3px;padding:3px 0}
#bl-ui .bl-lang span{color:var(--w);opacity:.85}#bl-ui .bl-lang:hover span{opacity:1}
#bl-ui .bl-lang em{font-style:normal;width:1px;height:.9em;background:var(--faint);transform:rotate(20deg)}

#bl-ui .bl-ruler{position:absolute;left:50%;bottom:32px;transform:translateX(-50%);display:flex;gap:30px;align-items:flex-end;padding-top:12px;opacity:.3;transition:opacity 1s;pointer-events:auto}
#bl-ui .bl-ruler:before{content:"";position:absolute;left:-20px;right:-20px;top:0;height:5px;background:repeating-linear-gradient(90deg,rgba(233,237,243,.35) 0 1px,transparent 1px 7px);-webkit-mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);mask:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
#bl-ui.fresh .bl-ruler,#bl-ui.near .bl-ruler{opacity:1}
#bl-ui .bl-r{position:relative;display:flex;flex-direction:column;align-items:center;color:var(--faint);font-size:var(--fs2);cursor:pointer;transition:color .35s;white-space:nowrap}
#bl-ui .bl-tick{position:absolute;top:-12px;left:50%;width:1px;height:9px;background:currentColor;transition:height .4s}
#bl-ui .bl-r.on{color:var(--w)}#bl-ui .bl-r.on .bl-tick{height:14px;top:-14px;box-shadow:0 0 6px rgba(255,255,255,.7)}
#bl-ui .bl-t{max-width:0;overflow:hidden;opacity:0;transition:max-width .6s,opacity .5s}
#bl-ui .bl-r.on .bl-t,#bl-ui.near .bl-t{max-width:200px;opacity:1}
#bl-ui .bl-dot{width:3px;height:3px;border-radius:50%;background:currentColor;margin-top:2px}
#bl-ui .bl-r.on .bl-dot,#bl-ui.near .bl-dot{display:none}
#bl-ui .bl-r:hover{color:#fff}

#bl-ui .bl-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 16px;transition:opacity 1.2s}
#bl-ui .bl-act{color:var(--dim);margin-bottom:18px}
#bl-ui .bl-title{font-weight:300;line-height:1;white-space:nowrap}
#bl-ui .bl-title.cold{font-family:'Antonio',sans-serif;font-weight:200;font-size:clamp(46px,7.4vw,110px);letter-spacing:.32em;margin-right:-.32em;color:#f2f6fa;text-shadow:0 0 18px rgba(143,219,232,.55),0 0 2px #fff}
#bl-ui .bl-title.gold{font-family:'Cinzel','GAON Event Serif',serif;font-size:clamp(36px,5vw,78px);letter-spacing:.42em;margin-right:-.42em;color:#f7e6c4;text-shadow:0 0 24px rgba(220,187,126,.6),0 0 60px rgba(220,187,126,.25)}
#bl-ui .bl-title.thin{font-family:'Antonio',sans-serif;font-weight:200;font-size:clamp(34px,4.4vw,64px);letter-spacing:.5em;margin-right:-.5em;color:#eef1f6}
#bl-ui .bl-title.zt{font-family:var(--zht);font-weight:300;font-size:clamp(34px,4.6vw,66px);letter-spacing:.32em;margin-right:-.32em}
#bl-ui .bl-role{margin-top:20px;color:var(--dim)}
#bl-ui .bl-mf{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(760px,88vw);text-align:center;opacity:0;transition:opacity 1.2s}
#bl-ui .bl-mf .en{font-family:var(--serif);font-style:italic;font-weight:300;font-size:clamp(20px,2.3vw,30px);line-height:1.45;color:#f4f1ea}
#bl-ui .bl-mf .ko{font-family:var(--wk);font-weight:300;font-size:clamp(19px,2vw,26px);line-height:2.1;letter-spacing:.22em;color:#f4f1ea}
#bl-ui .bl-mf .en,#bl-ui .bl-mf .ko{text-shadow:0 0 18px rgba(0,0,0,.85),0 0 4px rgba(0,0,0,.6)}
#bl-ui .bl-mf .src{margin-top:22px;color:var(--dim)}
#bl-ui.mf .bl-mf{opacity:1}
#bl-ui.mf .bl-center,#bl-ui.mf .bl-prompt{opacity:0}

#bl-ui .bl-prompt{position:absolute;left:50%;bottom:108px;transform:translateX(-50%);text-align:center;white-space:nowrap;padding:12px 22px 10px;color:#fff;font-weight:400;
 text-shadow:0 0 3px rgba(0,0,0,.95),0 0 10px rgba(0,0,0,.75),0 0 22px rgba(0,0,0,.5);transition:opacity 2.2s}
#bl-ui .bl-prompt:before,#bl-ui .bl-prompt:after{content:"";position:absolute;width:9px;height:9px;border:1px solid rgba(255,255,255,.7);filter:drop-shadow(0 0 2px rgba(0,0,0,.9))}
#bl-ui .bl-prompt:before{left:0;top:0;border-right:0;border-bottom:0;border-top-left-radius:3px}
#bl-ui .bl-prompt:after{right:0;bottom:0;border-left:0;border-top:0;border-bottom-right-radius:3px}
#bl-ui .bl-prompt svg{filter:drop-shadow(0 0 3px rgba(0,0,0,.9))}
#bl-ui .bl-prompt{transition:opacity 1.6s ease}#bl-ui .bl-prompt.pre{opacity:0;pointer-events:none}#bl-ui .bl-prompt{pointer-events:auto;cursor:pointer}#bl-ui .bl-prompt.rest{opacity:.72}
#bl-ui .bl-prompt.pin{opacity:1}
#bl-ui .bl-prompt svg{display:block;margin:10px auto 0;width:60px;height:14px}

#bl-ui .bl-inputs,#bl-ui .bl-probe{position:absolute;bottom:34px;color:var(--dim);font-size:var(--fs2);transition:opacity .6s}
#bl-ui .bl-inputs{left:var(--edge);display:flex;flex-direction:column;gap:7px}
#bl-ui .bl-probe{right:var(--edge);white-space:nowrap}
#bl-ui .bl-inputs b,#bl-ui .bl-probe b{font-weight:400;color:var(--w);transition:color .2s,text-shadow .2s}
#bl-ui .bl-inputs b.hit{text-shadow:0 0 8px #fff}
#bl-ui .bl-probe b{display:inline-block;min-width:5ch;text-align:right}
#bl-ui.near .bl-inputs,#bl-ui.near .bl-probe{opacity:.12}

#bl-ui .bl-menu{position:absolute;inset:0;display:flex;opacity:0;transition:opacity .5s}
#bl-ui.menu .bl-menu{pointer-events:auto;opacity:1}
#bl-ui .bl-menu{visibility:hidden;transition:opacity .5s,visibility 0s .5s}#bl-ui.menu .bl-menu{visibility:visible;transition:opacity .5s}
#bl-ui .bl-veil{position:absolute;inset:0;background:rgba(2,4,8,.94);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px)}
#bl-ui .bl-in{position:relative;margin:auto;width:min(720px,88vw)}
#bl-ui .bl-close{position:absolute;top:-70px;right:0;color:var(--dim);text-transform:none}
#bl-ui .bl-close:hover{color:var(--w)}
#bl-ui .bl-bus{display:grid;grid-template-columns:88px 1fr auto;align-items:center;gap:18px;padding:18px 0;border-top:1px solid rgba(233,237,243,.12);opacity:0;transform:translateY(10px);transition:opacity .45s,transform .45s;cursor:pointer}
#bl-ui.menu .bl-bus{opacity:1;transform:none}
#bl-ui .bl-bus .n{color:var(--dim);font-size:var(--fs2)}
#bl-ui .bl-bus .name{font-size:clamp(20px,2.6vw,30px);letter-spacing:.22em}
#bl-ui.ko .bl-bus .name{letter-spacing:.42em}
#bl-ui .bl-bus canvas{width:120px;height:8px}#bl-ui .bl-bus .name small{display:block;margin-top:8px;font-size:var(--fs2);letter-spacing:.2em;color:var(--dim)}
#bl-ui .bl-bus:hover .name{color:#fff}
#bl-ui .bl-foot{margin-top:40px;color:var(--faint);font-size:9.5px;line-height:1.9;letter-spacing:.1em;text-transform:none}

#bl-ui.ph{--fs:9px;--fs2:8.5px;--edge:16px}
#bl-ui.ph .bl-glass,#bl-ui.ph .bl-frame{display:none}
#bl-ui.ph .bl-tl,#bl-ui.ph .bl-tr{top:14px;gap:16px;padding:8px 6px}
#bl-ui.ph .bl-brk:before,#bl-ui.ph .bl-brk:after{display:none}
#bl-ui.ph .bl-logo{width:22px}
#bl-ui.ph .bl-lbl{display:none}#bl-ui.ph .bl-spec .bl-lbl{display:inline}#bl-ui.ph .bl-spec{gap:6px}

#bl-ui.ph .bl-spec .bl-plus{font-size:13px}
#bl-ui.ph .bl-ruler{bottom:20px;gap:22px}
#bl-ui.ph .bl-r.far{display:none}
#bl-ui.ph .bl-r.nb .bl-t{max-width:200px;opacity:1}#bl-ui.ph .bl-r.nb .bl-dot{display:none}
#bl-ui.ph .bl-inputs{bottom:58px;max-width:calc(100vw - 32px)}
#bl-ui.ph .bl-inputs div{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:calc(100vw - 32px)}
#bl-ui.ph .bl-inputs{height:14px}#bl-ui.ph .bl-inputs div{position:absolute;left:0;bottom:0;opacity:0;transition:opacity 1s}#bl-ui.ph .bl-inputs div.cur{opacity:1}
#bl-ui.ph .bl-probe{display:none}
#bl-ui.ph .bl-prompt{bottom:92px;padding:10px 16px 8px}
#bl-ui.ph .bl-title{white-space:normal}
#bl-ui.ph .bl-title.cold{font-size:40px;letter-spacing:.2em;margin-right:-.2em;line-height:1.15}
#bl-ui.ph .bl-title.gold{font-size:26px;letter-spacing:.2em;margin-right:-.2em;line-height:1.3}
#bl-ui.ph .bl-title.thin{font-size:28px;letter-spacing:.3em;margin-right:-.3em;line-height:1.3}
#bl-ui.ph .bl-title.zt{font-size:26px;letter-spacing:.24em;margin-right:-.24em;line-height:1.5}
#bl-ui.ph .bl-role{max-width:300px;line-height:1.7}
#bl-ui.ph .bl-mf .en{font-size:19px}
#bl-ui.ph .bl-bus{grid-template-columns:60px 1fr 64px;gap:12px;padding:15px 0}#bl-ui.ph .bl-bus canvas{width:64px;height:6px}
#bl-ui.ph .bl-bus .name{font-size:15px;letter-spacing:.12em;white-space:nowrap}#bl-ui.ph.ko .bl-bus .name{font-size:18px;letter-spacing:.3em}
#bl-ui.ph .bl-close{top:-56px}



:root{--bl-safe-x:clamp(64px,6vw,96px)}
.bl-safe{padding-left:var(--bl-safe-x);padding-right:var(--bl-safe-x);box-sizing:border-box}
.bl-count{font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:10px;letter-spacing:.15em;text-transform:uppercase;color:rgba(233,237,243,.55)}
.bl-count b{font-weight:400;color:#e9edf3}
html.bl-ph .bl-count{font-size:9px}
:lang(ko) .bl-count,html.bl-ko .bl-count{font-family:'GAON Event Sans','JetBrains Mono','GAON Event Sans',sans-serif}


:root{--bl-safe-b:170px}html.bl-ph{--bl-safe-b:150px}
.bl-awards{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.bl-awards li{display:grid;grid-template-columns:56px 1fr;align-items:center;gap:16px}
.bl-awards .lg{width:56px;height:40px;display:flex;align-items:center;justify-content:center}
.bl-awards .lg img{max-width:56px;max-height:40px;object-fit:contain;opacity:.9}
.bl-awards .tx{font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:11px;line-height:1.55;letter-spacing:.12em;text-transform:uppercase;color:rgba(233,237,243,.82)}
html.bl-ko .bl-awards .tx{font-family:'GAON Event Sans',sans-serif;letter-spacing:.08em}
html.bl-ph .bl-awards li{grid-template-columns:40px 1fr;gap:12px}html.bl-ph .bl-awards .lg{width:40px;height:30px}html.bl-ph .bl-awards .lg img{max-width:40px;max-height:30px}html.bl-ph .bl-awards .tx{font-size:9.5px}
#bl-ui .bl-view{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .45s,visibility 0s .45s}
#bl-ui.view .bl-view{opacity:1;visibility:visible;transition:opacity .45s;pointer-events:auto}
#bl-ui.view .bl-prompt,#bl-ui.view .bl-ruler,#bl-ui.view .bl-inputs,#bl-ui.view .bl-probe,#bl-ui.view .bl-center{opacity:0!important;pointer-events:none}
#bl-ui .bl-vveil{position:absolute;inset:0;background:rgba(4,5,8,.9);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px)}
#bl-ui .bl-vin{position:absolute;left:0;right:0;padding:0 var(--bl-safe-x);top:96px;bottom:48px;overflow-y:auto;display:flex;flex-direction:column;align-items:center;gap:28px;scrollbar-width:none}
#bl-ui .bl-vin::-webkit-scrollbar{display:none}
#bl-ui .bl-vhd{width:min(960px,100%);display:flex;justify-content:space-between;align-items:center;flex:none}
#bl-ui .bl-vx{font-size:var(--fs);letter-spacing:.15em;color:var(--dim);padding:6px 0}#bl-ui .bl-vx:hover{color:var(--w)}
#bl-ui .bl-vmedia{width:min(960px,100%);aspect-ratio:16/9;flex:none;background:#000;border:1px solid rgba(233,237,243,.12);border-radius:14px;overflow:hidden;position:relative}
#bl-ui .bl-vmedia iframe,#bl-ui .bl-vmedia video{position:absolute;inset:0;width:100%;height:100%;border:0;background:#000}
#bl-ui .bl-vplay{position:absolute;inset:0;width:100%;height:100%;padding:0;background:#000;cursor:pointer}
#bl-ui .bl-vplay img{width:100%;height:100%;object-fit:cover;opacity:.78;transition:opacity .4s}
#bl-ui .bl-vplay:hover img{opacity:.95}
#bl-ui .bl-vplay i{position:absolute;left:50%;top:50%;width:72px;height:72px;margin:-36px 0 0 -36px;border-radius:50%;border:1px solid rgba(255,255,255,.7);background:rgba(0,0,0,.35);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);display:flex;align-items:center;justify-content:center;color:#fff}
#bl-ui .bl-vplay svg{width:26px;height:26px;margin-left:4px}
#bl-ui .bl-vtext{width:min(720px,100%);display:flex;flex-direction:column;align-items:center;text-align:center;gap:16px;flex:none;padding-bottom:24px}
#bl-ui .bl-vrole{color:var(--dim);font-size:var(--fs2)}
#bl-ui .bl-vtitle{margin:0;font-family:Cinzel,'GAON Event Serif',serif;font-weight:400;font-size:clamp(26px,3vw,40px);letter-spacing:.18em;color:#fff}
#bl-ui .bl-vdesc{margin:0;font-family:'Cormorant Garamond','GAON Event Serif',serif;font-style:italic;font-weight:300;font-size:clamp(17px,1.5vw,21px);line-height:1.6;color:rgba(233,237,243,.85)}
#bl-ui.ko .bl-vdesc{font-family:'GAON Event Serif','GAON Event Sans',serif;font-style:normal;font-size:17px}
#bl-ui .bl-vaw{width:100%;text-align:left}#bl-ui .bl-vaw .bl-awards{width:fit-content;margin:0 auto}
#bl-ui .bl-vlink{font-size:var(--fs2);letter-spacing:.18em;color:var(--w);text-decoration:none;padding:10px 16px;border:1px solid rgba(233,237,243,.25);border-radius:999px}
#bl-ui .bl-vlink:hover{border-color:rgba(233,237,243,.6)}
#bl-ui.ph .bl-vin{top:64px;bottom:24px;gap:20px}#bl-ui.ph .bl-vdesc{font-size:16px}#bl-ui.ph.ko .bl-vdesc{font-size:15px}#bl-ui.ph .bl-vmedia{border-radius:10px}#bl-ui.ph .bl-vplay i{width:56px;height:56px;margin:-28px 0 0 -28px}
#bl-ui.ph .bl-prompt{white-space:normal;width:min(330px,86vw);line-height:1.7}


.bl-kicker{font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:rgba(233,237,243,.55)}
html.bl-ko .bl-kicker{font-family:'GAON Event Sans',sans-serif;letter-spacing:.2em}html.bl-ph .bl-kicker{font-size:9px}
html.bl-menu-open .bl-scene-text{opacity:0!important;pointer-events:none!important;transition:opacity .35s}
#bl-ui.menu .bl-center,#bl-ui.menu .bl-prompt,#bl-ui.menu .bl-inputs,#bl-ui.menu .bl-probe,#bl-ui.menu .bl-ruler{opacity:0!important;pointer-events:none}

#bl-ui .bl-mf::before{content:"";position:absolute;z-index:-1;left:-16%;right:-16%;top:-55%;bottom:-55%;background:radial-gradient(closest-side,rgba(2,3,6,.78),rgba(2,3,6,.55) 50%,rgba(2,3,6,.2) 80%,rgba(2,3,6,0));pointer-events:none}
#bl-ui .bl-mf .en,#bl-ui .bl-mf .ko{font-weight:400;color:#fbf8f1;text-shadow:0 0 2px rgba(0,0,0,.9),0 0 10px rgba(0,0,0,.9),0 0 26px rgba(0,0,0,.8)}
#bl-ui .bl-mf .src{color:rgba(233,237,243,.78);text-shadow:0 0 2px #000,0 0 10px rgba(0,0,0,.9)}



#bl-ui.pg .bl-buses{display:none}
#bl-ui .bl-page{display:none}#bl-ui.pg .bl-page{display:block}
#bl-ui .bl-back{font-size:var(--fs2);letter-spacing:.15em;color:var(--dim);margin-bottom:28px;display:block}#bl-ui .bl-back:hover{color:var(--w)}
#bl-ui .bl-hp{border-top:1px solid rgba(233,237,243,.12);padding-top:26px}
#bl-ui .bl-hp .n{color:var(--dim);font-size:var(--fs2);margin-bottom:14px}
#bl-ui .bl-hp h3{font-weight:300;font-size:clamp(22px,2.6vw,30px);letter-spacing:.22em;color:#fff;margin-bottom:22px}
#bl-ui.ko .bl-hp h3{letter-spacing:.42em}
#bl-ui .bl-hp .intro{font-family:var(--serif);font-style:italic;font-weight:400;font-size:clamp(17px,1.5vw,20px);line-height:1.65;color:rgba(244,241,234,.9);margin-bottom:30px;max-width:620px}
#bl-ui.ko .bl-hp .intro{font-family:'GAON Event Sans',sans-serif;font-style:normal;font-weight:300;font-size:15px;line-height:2;letter-spacing:.06em}
#bl-ui .bl-hp dl{display:grid;grid-template-columns:96px 1fr;row-gap:14px;font-size:var(--fs);margin-bottom:30px;pointer-events:auto}
#bl-ui .bl-hp dt{color:var(--dim)}#bl-ui .bl-hp dd{color:var(--w);text-transform:none;letter-spacing:.06em}
#bl-ui .bl-hp a{color:inherit;text-decoration:none;border-bottom:1px solid rgba(233,237,243,.3)}
#bl-ui .bl-hp .noise{font-family:var(--serif);font-style:italic;font-size:15px;color:var(--dim);padding-top:18px;border-top:1px solid rgba(233,237,243,.08)}
#bl-ui.ko .bl-hp .noise{font-family:'GAON Event Sans',sans-serif;font-style:normal;font-size:12px;letter-spacing:.08em}
#bl-ui.ph .bl-hp dl{grid-template-columns:72px 1fr}#bl-ui.ph .bl-hp .intro{font-size:16px}#bl-ui.ph.ko .bl-hp .intro{font-size:13.5px}


#bl-ui .bl-ruler.loop{display:block;width:min(480px,56vw);height:30px;gap:0;opacity:.9!important;-webkit-mask:linear-gradient(90deg,transparent,#000 26%,#000 74%,transparent);mask:linear-gradient(90deg,transparent,#000 26%,#000 74%,transparent)}
#bl-ui .bl-ruler.loop:before{left:0;right:0;background-position:var(--ro,0) 0;-webkit-mask:none;mask:none}
#bl-ui .bl-ruler.loop .bl-r{position:absolute;left:50%;top:12px}
#bl-ui.ph .bl-ruler.loop{width:calc(100vw - 40px)}


#bl-ui.view .bl-prompt,#bl-ui.view .bl-ruler,#bl-ui.view .bl-inputs,#bl-ui.view .bl-probe,body.bl-open #bl-ui .bl-prompt,body.bl-open #bl-ui .bl-ruler,body.bl-open #bl-ui .bl-inputs,body.bl-open #bl-ui .bl-probe{transition:none!important;visibility:hidden!important;opacity:0!important}

#bl-ui.pg .bl-page{max-height:calc(100vh - 190px);max-height:calc(100dvh - 190px);overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;scrollbar-width:thin;scrollbar-color:rgba(233,237,243,.2) transparent;padding-right:8px}
#bl-ui.pg .bl-foot{display:none}
#bl-ui .bl-pg .q{font-family:var(--serif);font-style:italic;font-size:clamp(18px,1.7vw,22px);color:#fff;margin:0 0 14px}
#bl-ui.ko .bl-pg .q{font-family:var(--wk);font-style:normal;letter-spacing:.2em}
#bl-ui .bl-pg .intro a{color:inherit;border-bottom:1px solid rgba(233,237,243,.35);text-decoration:none;pointer-events:auto}
#bl-ui .bl-pg section{border-top:1px solid rgba(233,237,243,.1);padding:22px 0 8px}
#bl-ui .bl-pg h4{font-weight:300;font-size:var(--fs2);letter-spacing:.2em;color:var(--dim);margin:0 0 18px;text-transform:uppercase}
#bl-ui .bl-pg .w{margin:0 0 20px}
#bl-ui .bl-pg .wt{font-family:'Antonio',sans-serif;font-weight:300;font-size:clamp(17px,1.5vw,20px);letter-spacing:.08em;color:#fff;line-height:1.35}
#bl-ui .bl-pg .wr{font-size:10.5px;letter-spacing:.14em;color:rgba(233,237,243,.62);margin:5px 0 4px;text-transform:uppercase}
#bl-ui .bl-pg .wr:empty{display:none}
#bl-ui .bl-pg .wd,#bl-ui .bl-pg li,#bl-ui .bl-pg dd,#bl-ui .bl-pg .pl{font-size:13.5px;line-height:1.75;color:rgba(244,241,234,.82);letter-spacing:.02em}
#bl-ui.ko .bl-pg .wd,#bl-ui.ko .bl-pg li,#bl-ui.ko .bl-pg dd,#bl-ui.ko .bl-pg .pl{font-family:'GAON Event Sans',sans-serif;font-weight:300;letter-spacing:.06em;line-height:1.95}
#bl-ui .bl-pg ul{list-style:none;margin:0 0 10px;padding:0}
#bl-ui .bl-pg li{position:relative;padding-left:18px;margin-bottom:10px}
#bl-ui .bl-pg li::before{content:"";position:absolute;left:0;top:.8em;width:8px;height:1px;background:rgba(233,237,243,.45)}
#bl-ui .bl-pg dl{display:grid;grid-template-columns:minmax(120px,190px) 1fr;column-gap:20px;row-gap:12px;margin:0 0 14px}
#bl-ui .bl-pg dt{font-size:10.5px;letter-spacing:.14em;color:rgba(233,237,243,.6);padding-top:.35em;text-transform:uppercase}
#bl-ui .bl-pg dd{margin:0}
#bl-ui .bl-pg .ghost{color:rgba(233,237,243,.1)}
#bl-ui.ph .bl-pg dl{grid-template-columns:1fr;row-gap:4px}#bl-ui.ph .bl-pg dd{margin-bottom:10px}
#bl-ui.ph.pg .bl-page{max-height:calc(100dvh - 150px)}
#bl-ui .bl-ruler .bl-rcur{position:absolute;top:-16px;width:1px;height:16px;margin-left:-.5px;background:#fff;box-shadow:0 0 6px rgba(255,255,255,.85),0 0 14px rgba(190,225,255,.45);pointer-events:none;transition:opacity .3s}

#bl-ui:not(.menu) .bl-menu,#bl-ui:not(.menu) .bl-menu *{pointer-events:none!important}
#bl-ui .bl-close{display:inline-flex;align-items:center}
#bl-ui .bl-close .bl-x{position:relative;display:inline-block;width:8px;height:8px;margin-left:9px;font-style:normal}
#bl-ui .bl-close .bl-x:before,#bl-ui .bl-close .bl-x:after{content:'';position:absolute;left:50%;top:50%;width:10px;height:1px;margin:-.5px 0 0 -5px;background:currentColor;transform:rotate(45deg)}
#bl-ui .bl-close .bl-x:after{transform:rotate(-45deg)}

#bl-ui.ph .bl-prompt.bx:not(.up) .ar{visibility:hidden!important}

@media (hover:hover) and (pointer:fine){
#bl-ui .bl-logo,#bl-ui .bl-res,#bl-ui .bl-spec,#bl-ui .bl-ask,#bl-ui .bl-lang,#bl-ui .bl-r{transition:filter .4s ease}
#bl-ui .bl-prompt{transition:filter .4s ease,opacity 1.6s ease,background .3s}
#bl-ui .bl-logo:hover,#bl-ui .bl-res:hover,#bl-ui .bl-spec:hover,#bl-ui .bl-ask:hover,#bl-ui .bl-lang:hover,#bl-ui .bl-prompt:hover,#bl-ui .bl-r:hover{filter:brightness(1.9) drop-shadow(0 0 5px rgba(255,255,255,.75));animation:blHum 3.4s ease-in-out infinite}
#bl-ui .bl-calm:hover{filter:none;animation:none}
#bl-ui .bl-flash,#bl-ui .bl-flash:hover{filter:brightness(3) drop-shadow(0 0 12px #fff)!important;animation:none!important;transition:none!important}
@keyframes blHum{0%,100%{translate:0 0;scale:1}17%{translate:.35px -.45px;scale:1.008}33%{translate:-.3px .35px;scale:.996}50%{translate:.4px .3px;scale:1.01}67%{translate:-.35px -.35px;scale:.997}83%{translate:.25px .4px;scale:1.006}}
}

@media (hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference){
#bl-ui .bl-logo:hover,#bl-ui .bl-res:hover,#bl-ui .bl-spec:hover,#bl-ui .bl-ask:hover,#bl-ui .bl-lang:hover,#bl-ui .bl-bus:hover,#bl-ui .bl-r:hover,#bl-ui .bl-prompt:hover,#bl-ui .bl-vlink:hover,#bl-ui .bl-close:hover,#bl-ui .bl-back:hover,#bl-ui .bl-vx:hover,#bl-ui .bl-vplay:hover,#mc .vw:hover,#sc .dv:hover{animation:blBuzz .42s linear 1}
@keyframes blBuzz{0%{translate:0 0}12%{translate:.8px -.4px}24%{translate:-.7px .4px}36%{translate:.55px .3px}48%{translate:-.4px -.25px}60%{translate:.3px .2px}75%{translate:-.15px -.1px}100%{translate:0 0}}
}


@media (min-width:601px){#bl-ui .bl-inputs{-webkit-mask-image:linear-gradient(to right,#000 max(120px,calc(var(--hw,50vw) - 480px)),rgba(0,0,0,.07) max(240px,calc(var(--hw,50vw) - 300px)));mask-image:linear-gradient(to right,#000 max(120px,calc(var(--hw,50vw) - 480px)),rgba(0,0,0,.07) max(240px,calc(var(--hw,50vw) - 300px)))}#bl-ui .bl-probe{-webkit-mask-image:linear-gradient(to left,#000 max(120px,calc(var(--hw,50vw) - 480px)),rgba(0,0,0,.07) max(240px,calc(var(--hw,50vw) - 300px)));mask-image:linear-gradient(to left,#000 max(120px,calc(var(--hw,50vw) - 480px)),rgba(0,0,0,.07) max(240px,calc(var(--hw,50vw) - 300px)))}}
#bl-ui .bl-cr{display:grid;grid-template-columns:64px minmax(0,1fr);gap:16px;align-items:start;max-width:520px;margin:0 0 24px;padding-top:18px;border-top:1px solid rgba(233,237,243,.08);pointer-events:auto}
#bl-ui .bl-cr .ic{width:64px;height:64px;display:block;-webkit-mask-image:radial-gradient(closest-side,#000 62%,transparent 100%);mask-image:radial-gradient(closest-side,#000 62%,transparent 100%)}#bl-ui .bl-cr.on .ic{animation:blCrV .1s steps(2) infinite alternate}@keyframes blCrV{to{transform:translate(.5px,-.4px)}}@media (prefers-reduced-motion:reduce){#bl-ui .bl-cr.on .ic{animation:none}}
#bl-ui .bl-cr .b{min-width:0}
#bl-ui .bl-cr .hd{display:flex;justify-content:space-between;align-items:center;gap:12px}
#bl-ui .bl-cr .t{font-size:var(--fs);color:var(--w);letter-spacing:.14em}
#bl-ui .bl-cr .sw{appearance:none;background:none;border:1px solid rgba(233,237,243,.4);border-radius:3px;color:var(--w);font-size:var(--fs2);line-height:1;letter-spacing:.12em;width:44px;height:24px;padding:0;cursor:pointer;flex:none}
#bl-ui .bl-cr .sw[aria-checked=true]{background:#e8edf6;border-color:#e8edf6;color:#0a0c11}
#bl-ui .bl-cr .h{font-size:12px;line-height:1.5;color:var(--dim);margin:6px 0 8px;text-transform:none;letter-spacing:.03em}
#bl-ui .bl-cr .sl{display:grid;grid-template-columns:minmax(0,1fr) 58px;column-gap:10px;align-items:center}
#bl-ui .bl-cr input{-webkit-appearance:none;appearance:none;width:100%;height:24px;margin:0;background:transparent;cursor:pointer;touch-action:none}
#bl-ui .bl-cr input::-webkit-slider-runnable-track{height:1px;background:rgba(233,237,243,.38)}
#bl-ui .bl-cr input::-moz-range-track{height:1px;background:rgba(233,237,243,.38)}
#bl-ui .bl-cr input::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:10px;height:18px;margin-top:-9px;border:0;background:linear-gradient(#fff,#fff) center/2px 100% no-repeat}
#bl-ui .bl-cr input::-moz-range-thumb{width:10px;height:18px;border:0;border-radius:0;background:linear-gradient(#fff,#fff) center/2px 100% no-repeat}
#bl-ui .bl-cr input:focus-visible{outline:1px solid #fff;outline-offset:2px}
#bl-ui .bl-cr output{font-size:var(--fs2);text-align:right;color:var(--w);font-variant-numeric:tabular-nums;letter-spacing:.02em;white-space:nowrap;text-transform:none}
#bl-ui .bl-cr .tk{position:relative;grid-column:1;height:26px}
#bl-ui .bl-cr .m{position:absolute;top:0;transform:translateX(-50%);appearance:none;background:none;border:0;padding:0 2px 2px;color:var(--dim);font-size:9px;line-height:1.2;letter-spacing:.06em;white-space:nowrap;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
#bl-ui .bl-cr .m i{display:block;width:1px;height:5px;background:rgba(233,237,243,.55)}
#bl-ui .bl-cr .m:hover,#bl-ui .bl-cr .m:focus-visible{color:var(--w);outline:none}
#bl-ui .bl-cr .e{position:absolute;top:7px;font-size:9px;line-height:1.2;color:rgba(214,224,240,.42)}#bl-ui .bl-cr .e.l{left:0}#bl-ui .bl-cr .e.r{right:0}
@media (max-width:600px){#bl-ui .bl-cr .sl{grid-template-columns:minmax(0,1fr)}#bl-ui .bl-cr output{grid-row:1;margin-bottom:-2px}#bl-ui .bl-cr input{grid-row:2}#bl-ui .bl-cr .tk{grid-row:3}}
#bl-ui .bl-hp dl.bl-ct>div{display:contents}
#bl-ui .bl-hp dl.bl-ct{grid-template-columns:max-content minmax(0,1fr);column-gap:32px}#bl-ui.ph .bl-hp dl.bl-ct{column-gap:20px}
#bl-ui .bl-gc{margin:0 0 22px}#bl-ui .bl-gc img{display:block;width:112px;height:157px;object-fit:cover}

#bl-ui .bl-cr input::-webkit-slider-thumb{width:16px!important;height:16px!important;margin-top:-7.5px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 0 8px rgba(200,230,255,.8)!important}
#bl-ui .bl-cr input::-moz-range-thumb{width:16px!important;height:16px!important;border-radius:50%!important;background:#fff!important;box-shadow:0 0 8px rgba(200,230,255,.8)!important}
#bl-ui .bl-cr input{min-height:28px}

@font-face{font-family:BS;src:url(@@/kit/emb/e1ffd66080.woff2)}@font-face{font-family:IN;src:url(@@/kit/emb/260c81a475.woff2)}@font-face{font-family:JB;src:url(@@/kit/emb/b058178d7f.woff2)}
html,body{margin:0;height:100%;background:#000;overflow:hidden}#g,#t{position:fixed;left:0;top:0;display:block}#t{pointer-events:none}body.bl-open .bl-prompt{opacity:0!important;transition:opacity .6s}#pls{position:fixed;right:calc(12px + env(safe-area-inset-right,0px));top:calc(12px + env(safe-area-inset-top,0px));display:flex;gap:6px;z-index:5}#pls a{font:400 10px JB,monospace;letter-spacing:2px;color:#a9b4cc;text-decoration:none;border:1px solid rgba(170,185,215,.3);border-radius:12px;padding:5px 9px;background:rgba(5,7,12,.5)}#pls a.on{color:#fff;border-color:rgba(230,240,255,.8)}`,
  html: `<canvas id="g"></canvas><canvas id="t"></canvas><nav id="pls" style="display:none"></nav>`,
  run(window, document) {
(() => {
  const r = window.requestAnimationFrame.bind(window),
    q = [];
  window.__PAUSE = false;
  window.requestAnimationFrame = cb => {
    if (window.__PAUSE) {
      q.push(cb);
      return 0;
    }
    return r(cb);
  };
  window.__resume = () => {
    if (!window.__PAUSE) return;
    window.__PAUSE = false;
    q.splice(0).forEach(cb => r(cb));
  };
})();
;
const Q = new URLSearchParams(window.location.search),
  STILL = Q.has('still');
const W = window.innerWidth,
  H = window.innerHeight,
  PH = W < H,
  U = Math.min(W, H),
  SCL = 1.3;
let RS = +(Q.get('dpr') || (s => {
  try {
    return window.top.__blCap ? window.top.__blCap(s) : s;
  } catch (e) {
    return s;
  }
})(Math.min(window.devicePixelRatio || 1, 1.5)));
const cv = document.getElementById('g');
cv.style.width = W + 'px';
cv.style.height = H + 'px';
const gl = cv.getContext('webgl', {
  alpha: false,
  antialias: false,
  depth: false,
  stencil: false,
  premultipliedAlpha: true,
  preserveDrawingBuffer: STILL
});
const tc = document.getElementById('t'),
  TD = Math.max(1, (s => {
    try {
      return window.top.__blCap ? window.top.__blCap(s) : s;
    } catch (e) {
      return s;
    }
  })(Math.min(window.devicePixelRatio || 1, 2)));
tc.width = W * TD;
tc.height = H * TD;
tc.style.width = W + 'px';
tc.style.height = H + 'px';
const X = tc.getContext('2d');
X.scale(TD, TD);
let sd = 21;
const R = () => {
  sd |= 0;
  sd = sd + 0x6D2B79F5 | 0;
  let t = Math.imul(sd ^ sd >>> 15, 1 | sd);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
const WK = [{
  id: '01',
  ti: 'SONIC IDENTITY',
  st: 'UNDER NDA · RELEASE Q1 2027',
  c: [110, 235, 215],
  g: [.08, .64, .6]
}, {
  id: '03',
  ti: 'ROBOT HARDWARE',
  st: 'IN PROGRESS',
  c: [255, 95, 105],
  g: [.88, .08, .14]
}, {
  id: '04',
  ti: '',
  st: 'IN PROGRESS',
  c: [255, 192, 115],
  g: [.62, .36, .08]
}, {
  id: '02',
  ti: 'SYNTHETIC ECOLOGY',
  st: 'IN PROGRESS',
  c: [205, 155, 255],
  g: [.4, .15, .78]
}];
const PL = Q.get('pl') || 'a';
const SOL = +(Q.get('sol') || 0);
const LAY = PH ? PL == 'b' ? [[.5, .27], [.5, .65], [.5, .84], [.5, .46]] : PL == 'c' ? [[.27, .25], [.27, .69], [.73, .75], [.73, .31]] : [[.28, .25], [.28, .56], [.72, .68], [.72, .40]] : [[.22, .36], [.75, .29], [.79, .66], [.26, .71]];
const ORO = +(Q.get('orb') || 0);
const ORB = [122, 300, 15, 205].map(a => (a + ORO) * Math.PI / 180),
  ODP = ORB.map(a => .5 + .5 * Math.sin(a));
if (SOL == 2 && !PH) ORB.forEach((a, k) => {
  LAY[k][0] = .5 + Math.cos(a) * .35;
  LAY[k][1] = .54 + Math.sin(a) * .17;
});
const WC = LAY.map(l => [l[0] * W, l[1] * H]);
const NR = (PH ? PL == 'b' ? [.22, .17, .17, .22] : [.28, .21, .21, .28] : [.23, .17, .17, .23]).map(v => v * U);
const OBJ = PH ? PL == 'b' ? [.1, .1, .09, .12] : [.13, .13, .12, .15] : [.1, .11, .1, .13];
const DEP = [1.8, 1.3, 1.3, 1.8];
const EMP = [1.6, .72, .55, 1];
if (SOL == 2 && !PH) for (let k = 0; k < 4; k++) {
  const d = ODP[k];
  NR[k] *= .6 + .6 * d;
  OBJ[k] *= .6 + .6 * d;
  EMP[k] *= .45 + .7 * d;
  DEP[k] = d > .5 ? 1.9 : 1.3;
}
const INFO = {
  0: {
    d: ['UI sound, sonic logo and AI voice for the product line', 'of a world-leading AI imaging company'],
    p: ['UI sound, sonic logo and AI voice for', 'the product line of a world-leading', 'AI imaging company']
  },
  1: {
    d: ['Wow!', '−14 LUFS · RT60 0.4 s · HPF 80/24', '▲3 dB @ 2k · THD+N < 0.1% · Φ 0°'],
    p: ['Wow!', '−14 LUFS · RT60 0.4 s · HPF 80/24', '▲3 dB @ 2k · THD+N < 0.1% · Φ 0°']
  },
  2: {
    d: ['Immersive in-car audio for an automotive partner'],
    p: ['Immersive in-car audio for an', 'automotive partner']
  },
  3: {
    d: ['Web sound design: a living soundscape synthesised in the', 'browser, creatures and weather made of pure code'],
    p: ['Web sound design: a living soundscape', 'synthesised in the browser, creatures', 'and weather made of pure code'],
    bars: 3
  }
};
const BA = [0, PH && PL == 'c' ? .02 : -.02],
  BD = (() => {
    const v = PH ? PL == 'c' ? [1, .14] : PL == 'b' ? [.04, 1] : [.1, 1] : [.24, 1];
    const l = Math.hypot(...v);
    return [v[0] / l, v[1] / l];
  })(),
  BW = PH ? .075 : .12;
function shd(t, s) {
  const x = gl.createShader(t);
  gl.shaderSource(x, s);
  gl.compileShader(x);
  if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(x));
  return x;
}
function prog(vs, fs) {
  const p = gl.createProgram();
  gl.attachShader(p, shd(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, shd(gl.FRAGMENT_SHADER, fs));
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) console.error(gl.getProgramInfoLog(p));
  p.u = {};
  p.U = n => n in p.u ? p.u[n] : p.u[n] = gl.getUniformLocation(p, n);
  return p;
}
function tex(w, h, wrap) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap || gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap || gl.CLAMP_TO_EDGE);
  t.w = w;
  t.h = h;
  return t;
}
function imgTex(im) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
function fbo(t) {
  const f = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, f);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
  f.t = t;
  return f;
}
function target(f) {
  if (f) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, f);
    gl.viewport(0, 0, f.t.w, f.t.h);
  } else {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.viewport(0, 0, cv.width, cv.height);
  }
}
function bindT(p, n, t, u) {
  gl.activeTexture(gl.TEXTURE0 + u);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.uniform1i(p.U(n), u);
}
const QB = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, QB);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
const SB = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, SB);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
function quad(p) {
  const l = gl.getAttribLocation(p, 'a');
  gl.bindBuffer(gl.ARRAY_BUFFER, QB);
  gl.enableVertexAttribArray(l);
  gl.vertexAttribPointer(l, 2, gl.FLOAT, false, 0, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.disableVertexAttribArray(l);
}
const VQ = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const NZ = `
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=0.,w=.5;for(int i=0;i<6;i++){a+=w*n2(p);p=p*2.03+vec2(1.7,9.2);w*=.5;}return a;}
float ridge(vec2 p){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*(1.-abs(n2(p)*2.-1.));p=p*2.07+vec2(3.1,5.7);w*=.5;}return a;}
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}`;
const FS_NOI = `precision highp float;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float hp(vec2 i,float P){return h21(mod(i,P));}
float np(vec2 p,float P){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hp(i,P),hp(i+vec2(1,0),P),f.x),mix(hp(i+vec2(0,1),P),hp(i+vec2(1,1),P),f.x),f.y);}
float fp(vec2 p,float P){float a=0.,w=.5;for(int i=0;i<5;i++){a+=w*np(p,P);p*=2.;P*=2.;w*=.5;}return a;}
void main(){vec2 u=gl_FragCoord.xy/256.;gl_FragColor=vec4(fp(u*4.,4.),fp(u*4.+vec2(17.,5.),4.),fp(u*8.+vec2(3.,9.),8.),fp(u*8.+vec2(11.,2.),8.));}`;
const FS_SKY = `precision highp float;uniform vec2 R,uSz,uOff,uC;uniform float uH,uPX,uPH,uAsp;uniform vec4 uBand;uniform float uBW;` + NZ + `
float sdust(vec2 p,float N,float th,float k){vec2 q=p*N,i=floor(q),f=fract(q);float h=h21(i);if(h<th)return 0.;vec2 c=vec2(h21(i+3.1),h21(i+7.7))*.8+.1;float d=length(f-c)*uPX/N;return pow(h21(i+1.3),k)*exp(-d*d/.6);}
float star(vec2 p,float N,float th,float k){vec2 q=p*N,i=floor(q),f=fract(q);float h=h21(i);if(h<th)return 0.;vec2 c=vec2(h21(i+3.1),h21(i+7.7))*.6+.2;float d=length(f-c)*uPX/N;return pow(h21(i+1.3),k)*(exp(-d*d/1.1)+.2*exp(-d/2.5));}
float farN(vec2 p,vec2 c,float r,float s){vec2 d=(p-c)/r;return exp(-dot(d,d)*1.4)*smoothstep(.42,.8,fbm(p*4.+s)*.75+fbm(p*11.+s)*.25);}
void main(){vec2 uv=gl_FragCoord.xy/R;vec2 s=uv*uSz-uOff;vec2 p=(s-uC)/uH;vec2 P=vec2(p.x,-p.y);
 vec2 q=P-uBand.xy;float S=dot(q,uBand.zw),d=dot(q,vec2(uBand.w,-uBand.z));
 d+=(fbm(vec2(S*2.2,1.))-.5)*.07;
 float w=uBW*(1.+.45*exp(-pow((S+.12)/.3,2.)));
 float band=exp(-d*d/(w*w)),wide=exp(-d*d/(w*w*6.));
 float s1=fbm(vec2(d*5.,S*2.6)+3.),s2=fbm(vec2(d*15.,S*7.)+9.),s3=fbm(vec2(d*44.,S*20.)+1.);
 float cv=s1*.55+s2*.45;
 float cloud=band*smoothstep(.32,.78,cv)*(.55+.9*s3);
 float lnw=fbm(vec2(d*4.,S*1.5)+6.);
 float ln=fbm(vec2(d*14.+(lnw-.5)*2.2,S*1.4)+2.);
 float lane=smoothstep(.52,.6,ln)*exp(-pow(d/(w*.8),2.));
 float rift=exp(-pow((d-.012-.03*sin(S*3.3+1.)-.02*(fbm(vec2(S*6.,2.))-.5))/(w*(.12+.1*fbm(vec2(S*4.,7.)))),2.))*smoothstep(.35,.6,fbm(vec2(d*20.,S*5.)+3.));
 lane=max(lane,rift*.9);
 float fil=smoothstep(.58,.66,fbm(vec2(d*34.+(lnw-.5)*3.,S*6.)+5.))*band;
 float dark=clamp(lane+fil*.5,0.,.95);
 float warmK=exp(-pow((S+.14)/.13,2.));
 float topF=.5+.5*smoothstep(.75,-.2,S);
 vec3 cB=vec3(.17,.21,.33),cP=vec3(.25,.2,.34),cW=vec3(1.,.8,.58);
 vec3 glowC=mix(mix(cB,cP,s1),cW,warmK*.6);
 vec3 col=vec3(.003,.004,.008)+vec3(.012,.017,.034)*wide;
 col+=glowC*(wide*.08+cloud*.42)*(1.-dark)*topF;
 col+=cW*warmK*cloud*.22*(1.-dark);
 float ed=band*exp(-pow((cv-.52)/.05,2.))*(1.-dark);
 col+=iri(s3*2.+d*9.+S*3.)*ed*.06*topF;
 // faint far nebulae of other colours, near the edges, behind everything
 vec3 fn=vec3(.45,.1,.38)*farN(p,vec2(-.02*uAsp,-.36),.16,1.)+vec3(.05,.33,.42)*farN(p,vec2(-.46*uAsp,.04),.17,2.)
  +vec3(.42,.12,.4)*farN(p,vec2(.47*uAsp,-.05),.16,3.)+vec3(.4,.26,.08)*farN(p,vec2(.06*uAsp,.43),.15,4.);
 col+=fn*.16*(1.-dark);
 float vis=1.-dark*.88;
 float dust=sdust(p,700.,.93-cloud*.85-band*.2,2.)*(.3+cloud*1.5)+sdust(p+.2,420.,.9-cloud*.6-band*.15,3.)*(.35+cloud*.9)+sdust(p+.5,260.,.93-cloud*.4,4.)*(.5+cloud*.6);
 float st=star(p+.37,300.,.8-band*.25,6.)*1.1+star(p+.71,140.,.91-band*.1,5.)*1.2+star(p+.13,55.,.966,4.)*1.5;
 vec3 sc=mix(vec3(.8,.87,1.),vec3(1.,.9,.78),h21(floor(p*300.)));
 col+=mix(glowC*1.6+.15,vec3(1.),.45)*dust*vis*.4+sc*st*(1.-dark*.6)*.12;
 gl_FragColor=vec4(pow(max(col,0.),vec3(.95)),1.);}`;
const FS_DEN = `precision highp float;uniform vec2 R,uSz,uOff,uC;uniform float uH,uAsp;` + NZ + `
void main(){vec2 uv=gl_FragCoord.xy/R;vec2 s=uv*uSz-uOff;vec2 p=(s-uC)/uH;
 vec2 w=vec2(fbm(p*1.3+3.),fbm(p*1.3+8.))-.5;
 float m=smoothstep(.47,.76,fbm(p*1.7+w*1.2+11.))*(.55+.6*fbm(p*5.+w*2.));
 float e=length(p*vec2(1./max(uAsp,1.),1./max(1./uAsp,1.)));
 float g=smoothstep(.5,.8,fbm(p*.8+w*.9+21.))*(.3+.7*smoothstep(.18,.5,e));
 float nb=clamp((fbm(p*3.2+w*1.6+31.)*.75+fbm(p*9.+w*3.)*.25-.36)*2.,0.,1.);
 float fl=smoothstep(.76,.95,ridge(p*5.+w*2.));
 gl_FragColor=vec4(m,g,nb,fl);}`;
const SPN = `float spine(float a,float t,float u){a/=u;return u*(.016*sin(a*1.9-t*.05)+.009*sin(a*4.7+t*.037+1.3)+.004*sin(a*11.-t*.09+.4)+.0018*sin(a*27.+t*.16+2.));}
float flow(float a,float t,float u){a/=u;return .5+.45*pow(.5+.5*sin(a*2.6-t*.22),2.)+.55*pow(.5+.5*sin(a*7.3-t*.41+1.),6.)+.35*pow(.5+.5*sin(a*1.1+t*.13+2.),3.);}`;
const FS_COMP = `precision highp float;
uniform sampler2D SKY,DEN,NOI,WKS,FOG;uniform vec2 uRes,uSz,uOff,uFoc,uLC,uLD,uVP;uniform float uLL,uFT;uniform float uRS,uH,uT,uU,uE,uAsp,uBW;uniform vec4 uBand;
uniform vec3 Mf0,Mf1,Mm0,Mm1,Mw0,Mw1,Mn0,Mn1;uniform vec2 uWC[4];uniform float uWR[4],uHV[4],uOP[4],uWF[4],uEM[4];uniform vec4 uPU;uniform vec3 uWG[4];
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
vec2 tr(vec3 a,vec3 b,vec2 s){return vec2(dot(a,vec3(s,1.)),dot(b,vec3(s,1.)));}
${SPN}
vec2 uvS(vec2 s){return (s+uOff)/uSz;}
// a liquid-chrome line (as on the Sea surface): white core, a spectrum on either side
vec3 chrome(float v,float w,float ph){float c=exp(-v*v/(w*w));float sd=exp(-pow(abs(v)-w*1.7,2.)/(w*w*.5));return vec3(.92,.96,1.)*c+iri(ph+sign(v)*.18)*sd*.85;}
void main(){vec2 sc=vec2(gl_FragCoord.x,uRes.y-gl_FragCoord.y)/uRS;
 vec2 nL=vec2(-uLD.y,uLD.x);vec2 d0=sc-uLC;float a0=dot(d0,uLD),p0=dot(d0,nL);float bf=exp(-p0*p0/(uU*uU*.08));
 vec2 scB=sc-nL*(spine(a0,uT,uU)*.85+(texture2D(NOI,vec2(a0/(uU*.45),uT*.012)).r-.5)*uU*.014)*bf;
 vec2 sf=tr(Mf0,Mf1,scB);vec3 col=texture2D(SKY,uvS(sf)).rgb;col*=1.+.4*(flow(a0,uT,uU)-.85)*exp(-p0*p0/(uU*uU*.012));
 if(uE>.01){vec2 o=vec2(.5*uE)/uSz*uSz.y/uH;col=(col+texture2D(SKY,uvS(sf)+o).rgb+texture2D(SKY,uvS(sf)-o).rgb+texture2D(SKY,uvS(sf)+vec2(o.x,-o.y)).rgb)*.25;}
 // light from the band (for the clouds)
 vec2 sm=tr(Mm0,Mm1,sc);vec4 nz=texture2D(NOI,sm/(uU*1.7));
 vec2 P=(sm-vec2(uAsp*uH*.5,uH*.5))/uH;P.y=-P.y;vec2 q=P-uBand.xy;float bd=dot(q,vec2(uBand.w,-uBand.z));
 float lit=.3+.7*exp(-bd*bd/(uBW*uBW*5.));
 // five cloud layers flying toward the camera: each grows out of the vanishing point (scale e^(1.05 ph)),
 // fades in, passes and fades out (sin(pi ph)^1.6); layers are mirrored copies of the two cloud fields, each its own tint
 float LM[5],LF[5];
 for(int i=0;i<5;i++){float fi=float(i);float ph=fract(uT/uFT+fi*.2);float s=1./(1.-.72*ph);
  vec2 d=(sc-uVP)/s;if(mod(fi,2.)>.5)d.x=-d.x;if(fi>1.5&&fi<3.5)d.y=-d.y;
  vec4 dd=texture2D(DEN,uvS(tr(Mm0,Mm1,uVP+d)));LM[i]=mod(fi,2.)<.5?dd.r:dd.g;LF[i]=smoothstep(0.,.3,ph)*(1.-smoothstep(.7,.98,ph));}
 vec3 TC[5];TC[0]=vec3(.1,.11,.14);TC[1]=vec3(.04,.12,.13);TC[2]=vec3(.1,.06,.15);TC[3]=vec3(.12,.08,.05);TC[4]=vec3(.11,.05,.08);
 // the far half of each layer's life is behind the works, the near half in front
 for(int i=0;i<5;i++){float ph=fract(uT/uFT+float(i)*.2);float far=1.-smoothstep(.45,.6,ph);float m=LM[i],f=LF[i]*far;
  col*=1.-smoothstep(0.,.9,m)*.5*f;float ed=exp(-pow((m-.42)/.13,2.));
  vec3 tc=mix(vec3(.05,.07,.12),TC[i],smoothstep(.1,.5,ph))*mix(.55,1.,smoothstep(.0,.4,ph));col+=tc*m*lit*2.*f+iri(m*2.2+nz.b*2.+uT*.015+float(i)*.2)*ed*.09*lit*f+chrome((m-.4-(nz.b-.5)*.12)*3.,.05,nz.a*2.+float(i)*.3)*.1*lit*f;}
 // the works' nebulae: three copies streaming outward from the vanishing point, cross-faded, inside each work's window
 vec2 sw=tr(Mw0,Mw1,sc);vec4 nw=texture2D(NOI,sw/(uU*1.2)+.37);
 float nb=0.,fi=0.,wt=0.;
 for(int j=0;j<3;j++){float ph=fract(uT/(uFT*.8)+float(j)/3.);float s=exp(ph*.55);float w=sin(3.1416*ph);
  vec4 b=texture2D(DEN,uvS(tr(Mw0,Mw1,uVP+(sc-uVP)/s)));nb+=b.b*w;fi+=b.a*w;wt+=w;}
 nb/=wt;fi/=wt;
 vec3 neb=vec3(0.);float veil=0.,ws=0.;
 float nb2;
 vec3 gc=vec3(0.);float wb=0.,core=0.,cg=0.;
 for(int k=0;k<4;k++){vec2 d=(sc-uWC[k])/uWR[k]+(nw.ba-.5)*(k==2?.4:.9);float r2=dot(d,d);
  float lv=(.6+.5*uHV[k])*(1.-uOP[k]*.35)*uWF[k]*uEM[k];
  vec2 db=(sc-uWC[k])/(max(uH*uAsp,uH)*.21)+(nw.ba-.5)*.9;float b=exp(-dot(db,db)*.38)*uWF[k];gc+=uWG[k]*b*(1.+uHV[k]*.5);wb+=b;
  float wk=exp(-r2*1.5)*uWF[k];core+=wk*lv;cg+=exp(-r2*6.)*(.08+.1*uHV[k])*uWF[k];
  veil+=wk*smoothstep(.0,.45,nb)*(1.-uHV[k]*.75)*(1.-uOP[k]);}
 gc/=max(wb,1e-3);
 {float cs=0.;for(int k=0;k<4;k++){vec2 d=(sc-uWC[k])/uWR[k]+(nw.ba-.5)*.5;cs+=exp(-dot(d,d)*(k==2?1.1:1.6))*uWF[k]*(k==2?1.5:1.);}nb=clamp(nb+cs*(.12+.38*nw.b)*(.4+fi+nb),0.,1.);}
 nb2=nb*nb*(3.-2.*nb);
 // one sheet of gas: present wherever any work's broad window reaches, strongest at the works, its colour blending between them
 float env=clamp(wb*.9,0.,1.)*(.38+.75*clamp(core,0.,1.3));ws=env;
 vec3 tint=mix(vec3(1.),gc*1.6,.45);
 neb=gc*(nb2*1.8+fi*.9)*env+gc*cg*2.5+chrome((nb-.33-(nw.a-.5)*.1)*3.2,.045,nb*2.+uT*.01)*tint*env*.38+chrome((nb-.62)*3.,.04,nb*2.+.5)*tint*env*.3;
 float e2=exp(-pow((nb-.5)/.09,2.));
 neb+=iri(nb*2.5+nw.a*2.+uT*.02)*e2*env*.12;
 vec4 wv=texture2D(WKS,gl_FragCoord.xy/uRes);
 col+=wv.rgb*(1.-clamp(veil,0.,.92));
 col=col*(1.-clamp(ws*nb*.4,0.,.4))+neb;
 col+=texture2D(FOG,gl_FragCoord.xy/uRes).rgb;
 // the light line, soft as in lightline.mov: a wavering grainy core a few pixels wide, a cool ghost beside it, wide glow
 vec2 dl=sc-uLC;float al=dot(dl,uLD),pd=dot(dl,vec2(-uLD.y,uLD.x));vec4 nl=texture2D(NOI,vec2(al/(uU*.9),uT*.008));
 pd-=spine(al,uT,uU);pd+=(nl.r-.5)*2.5;float th=1.8+3.*nl.g;float gr=.55+.9*texture2D(NOI,vec2(al/(uU*.07),uT*.03+.5)).a;
 float flick=flow(al,uT,uU);float brth=.75+.3*sin(uT*.31+al/uU*1.7)*sin(uT*.17+.5)+.2*(nl.a-.5);float endF=smoothstep(uLL,uLL*.5,abs(al));
 float wl=exp(-pow((al/uH+.1)/.3,2.));vec3 lc=mix(vec3(.8,.9,1.),vec3(1.,.9,.76),wl*.5);
 col+=(lc*exp(-pd*pd/(th*th))*.44*gr*flick+lc*exp(-pd*pd/(th*th*9.))*.1*flick+(vec3(.42,.58,.95)*exp(-abs(pd)/16.)*.15+vec3(.3,.4,.75)*exp(-abs(pd)/(55.+25.*brth))*.07)*brth*(.6+.4*flick))*endF*(1.-uE*.7);
 {float apd=abs(pd);vec2 fq=vec2(al/(uU*.17)-uT*.08+pd/(uU*.22),apd/(uU*.075)-uT*.045);
  vec2 wq=vec2(texture2D(NOI,fq*.45+vec2(.17,-uT*.02)).r,texture2D(NOI,fq*.45+vec2(.61,-uT*.025)).b)-.5;fq+=wq*1.3;
  float fn=texture2D(NOI,fq).g*.62+texture2D(NOI,fq*2.03+wq+vec2(.4,-uT*.06)).a*.38;
  float fH=uU*.055*(.55+.9*texture2D(NOI,vec2(al/(uU*.6)-uT*.02,.37)).b);
  float fk=.75+.25*sin(uT*.9+al/uU*2.3)*sin(uT*.55+1.);
  float fl=pow(fn,1.7)*exp(-apd/fH)*fk*endF*(1.-uE*.8);
  col+=mix(vec3(1.,.85,.64),vec3(.46,.62,1.),smoothstep(0.,1.,apd/(fH*1.4)))*fl*(uAsp<1.?.2:.6);}
 // the near half of each cloud layer passes in front of everything
 for(int i=0;i<5;i++){float ph=fract(uT/uFT+float(i)*.2);float nr=smoothstep(.45,.6,ph);float m=LM[i],f=LF[i]*nr;
  col*=1.-smoothstep(0.,.9,m)*(.42+.35*smoothstep(.75,.95,ph))*f;float ed=exp(-pow((m-.42)/.13,2.));
  col+=TC[i]*m*1.7*f+iri(m*1.8+nz.r*2.+float(i)*.2)*ed*.07*f;}
 vec2 dF=(sc-uFoc)/uU;col*=mix(1.,.42+.58*exp(-dot(dF,dF)*3.),uE);
 gl_FragColor=vec4(col,1.);}`;
const FS_BRT = `precision mediump float;uniform sampler2D A;uniform vec2 uRes,uSrc;
void main(){vec2 uv=gl_FragCoord.xy/uRes;vec2 o=1./uSrc;vec3 c=texture2D(A,uv+o).rgb+texture2D(A,uv-o).rgb+texture2D(A,uv+vec2(o.x,-o.y)).rgb+texture2D(A,uv-vec2(o.x,-o.y)).rgb;
 c*=.25;c=max(c-.15,0.)*1.3;gl_FragColor=vec4(c,1.);}`;
const FS_BLR = `precision mediump float;uniform sampler2D A;uniform vec2 uRes,uDir;
void main(){vec2 uv=gl_FragCoord.xy/uRes;vec3 c=texture2D(A,uv).rgb*.2;float ws=.2;
 for(int i=1;i<7;i++){float f=float(i);float w=exp(-f*f/14.);c+=(texture2D(A,uv+uDir*f/uRes).rgb+texture2D(A,uv-uDir*f/uRes).rgb)*w;ws+=2.*w;}
 gl_FragColor=vec4(c/ws,1.);}`;
const FS_POST = `precision highp float;uniform sampler2D A,B;uniform vec2 uRes,uFoc;uniform float uBR,uT,uR0,uR1,uGA;uniform vec3 uGB[3];uniform vec4 uLN,uPW;
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
void main(){vec2 fc=gl_FragCoord.xy;float gx=0.;for(int i=0;i<3;i++){vec3 g=uGB[i];if(abs(fc.y-g.x)<g.y)gx+=g.z;}gx*=uGA;
 vec2 d=(fc-uFoc)/uRes.y;float rr=length(d);float rad=uBR*smoothstep(uR0,uR1,rr);vec2 dir=d/(rr+1e-4);
 vec2 wo=vec2(0.);if(uPW.w>0.){vec2 dv=fc-uPW.xy;float dd=length(dv);vec2 dn=dv/(dd+1e-3);
  for(int i=0;i<2;i++){float ph=fract(uT/4.5+float(i)*.5);float r=ph*uPW.z;float w=(10.+ph*30.)*uPW.w;float x=(dd-r)/w;wo+=dn*x*exp(-x*x)*pow(1.-ph,1.3)*smoothstep(0.,.08,ph)*13.*uPW.w;}}
 vec3 acc=vec3(0.),ws=vec3(0.);
 for(int i=0;i<13;i++){float fi=float(i);float an=fi*2.39996;float r=sqrt(fi/12.);vec2 o=vec2(cos(an),sin(an))*r*rad;float tt=dot(o,dir)/(rad+1e-3);
  vec3 w=vec3(.6+.4*tt,1.-.3*abs(tt),.6-.4*tt);acc+=texture2D(A,(fc+o+vec2(gx,0.)+wo)/uRes).rgb*w;ws+=w;}
 vec3 col=acc/ws;
 if(dot(wo,wo)>.01){float g0=texture2D(A,(fc+wo)/uRes).g;col.r+=(texture2D(A,(fc+wo*1.7)/uRes).r-texture2D(A,(fc+wo)/uRes).r)*.25;col.b+=(texture2D(A,(fc+wo*.3)/uRes).b-texture2D(A,(fc+wo)/uRes).b)*.25;col*=1.+length(wo)/max(uPW.w,.5)*.035;}
 if(gx!=0.){col.r=texture2D(A,(fc+vec2(gx*1.6,0.))/uRes).r;col.b=texture2D(A,(fc+vec2(gx*.5,0.))/uRes).b;}
 vec2 uv=fc/uRes;vec2 cd=(uv-.5)*.022;
 col+=vec3(texture2D(B,uv+cd).r,texture2D(B,uv).g,texture2D(B,uv-cd).b)*1.1;
 float vg=length((uv-.5)*vec2(uRes.x/uRes.y,1.)*vec2(.85,1.));
 col*=mix(1.,smoothstep(.95,.18,vg),.82);
 if(uLN.w>0.){vec2 dv=fc-uLN.xy;float dd=length(dv);float ins=smoothstep(uLN.z,uLN.z*.9,dd);vec2 m=uLN.xy+dv*.74;
  vec3 ci=vec3(texture2D(A,(m+dv*.018)/uRes).r,texture2D(A,m/uRes).g,texture2D(A,(m-dv*.018)/uRes).b)*1.45;
  col=mix(col*(1.-.5*uLN.w),ci,ins*uLN.w);float an=atan(dv.y,dv.x)/6.2832;
  col+=(.5+.5*cos(6.2832*(an*2.+uT*.05+vec3(0.,.33,.67))))*exp(-pow((dd-uLN.z)/2.2,2.))*.5*uLN.w;}
 col+=(h21(fc+fract(uT)*91.)-.5)*.012;
 gl_FragColor=vec4(max(col,0.),1.);}`;
const FS_TR = `precision highp float;uniform sampler2D S;uniform vec2 uRes,uC,uC2,uDir,uPt;uniform float uP,uT,uRS,uPH,uSP;
float hh(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
vec3 spc(float t){return clamp(vec3(1.-2.*t,1.-abs(2.*t-1.)*1.5,2.*t-1.)*1.5,0.,1.)+.04;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
void main(){vec2 q=gl_FragCoord.xy;float p=uP;
 // transparent offset glitch around the hard stop: horizontal bands tear sideways, frames jump.
 // only displacement, no colour blocks. strongest at the stop (.64), a few hairlines during the flight.
 float gA=smoothstep(.5,.64,p)*(1.-smoothstep(.64,.76,p))+.18*smoothstep(.25,.5,p)*(1.-smoothstep(.5,.6,p));
 if(gA>.001){float tq=floor(uT*18.);float bh=(4.+40.*hh(vec2(tq,7.)))*uRS;float bi=floor(q.y/bh);
  float g1=hh(vec2(bi,tq));float on=step(1.-.42*gA,g1);
  float big=step(.82,hh(vec2(tq,3.)))*step(abs(q.y/uRes.y-hh(vec2(tq,5.))),.12*gA);
  q.x+=(on*(hh(vec2(bi,tq+1.))-.5)*90.+big*(hh(vec2(tq,9.))-.5)*260.)*gA*uRS;
  q.y+=big*(hh(vec2(tq,11.))-.5)*30.*gA*uRS;}
 // space bends at the hard stop: a point-mass lens on the Coda light, deflection a = rE^2 / r
 vec2 q0=q;float lk=smoothstep(.54,.645,p)*(1.-smoothstep(.645,.78,p));
 if(lk>.001){float Ul=min(uRes.x,uRes.y);float rE=Ul*.13*lk;vec2 dl=q-uPt;float rl=length(dl)+1.;q-=dl/rl*min(rE*rE/rl,Ul*.6);}
 // timeline (p): flight 0-.5, the crack drains into the Coda light .5-.65, hard brake at .64,
 // then the Coda opens up behind this layer (the host page does the dolly-zoom reveal)
 float po=clamp(p/.65,0.,1.);
 float a=smoothstep(0.,.8,po),a2=a*a*(3.-2.*a);float e=smoothstep(.76,1.,po);
 // camera roll: the tilted line turns upright (angle between line and vertical)
 float ang=atan(uDir.x,uDir.y);float r=ang*a2;
 vec2 cs=mix(uC,uC2,a2);               // where the line centre sits on screen
 // dolly zoom: the crack keeps its size, everything around it is pulled outwards (f proportional to d)
 float k=1.+3.2*pow(a,1.4),z=1.+.5*a2;
 vec3 col=vec3(0.);float wsum=0.;
 float ca=.018*a2*length(q-cs)/min(uRes.x,uRes.y);   // edge chroma: red pushed out, blue pulled in
 for(int i=0;i<9;i++){float f=float(i)/8.;float m=z*(1.+(k-1.)*f*f);vec2 sp=uC+rot(r)*(q-cs)/m;
  float w=1.-.55*f;col+=vec3(texture2D(S,(uC+(sp-uC)*(1.-ca))/uRes).r,texture2D(S,sp/uRes).g,texture2D(S,(uC+(sp-uC)*(1.+ca))/uRes).b)*w;wsum+=w;}
 col/=wsum;
 float U=min(uRes.x,uRes.y);
 // line frame on screen: the scene line turned by the roll (upright once the roll is done)
 vec2 sd=rot(-r)*uDir,sn=vec2(sd.y,-sd.x);float cx=mix(cs.x,uPt.x,e);vec2 c0=vec2(cx,cs.y);
 float xx=dot(q0-c0,sn),yy=cs.y+dot(q0-c0,sd);vec2 d=vec2(xx,yy-cs.y);float ad=abs(xx);
 // the sides fall into darkness, the crack stays lit
 col*=mix(1.,.06+.94*exp(-ad/(U*.22)),a2);col*=1.-e;
 // the crack: lightline core + glow, brighter and brighter, slight wobble along its length
 float wob=(2.5*sin(d.y*.02/uRS+uT*1.3)+1.4*sin(d.y*.057/uRS-uT*.8))*uRS*(1.-e);
 float top=mix(uRes.y*1.6,uPt.y,e),bot=mix(-uRes.y*.6,uPt.y,e);
 float along=smoothstep(top+40.*uRS,top-60.*uRS*(1.-e)-1.,yy)*smoothstep(bot-40.*uRS,bot+60.*uRS*(1.-e)+1.,yy);
 float du=abs(xx-wob);
 float w0=(1.4+2.6*a2)*uRS*(1.-.6*e);
 float gain=1.6*a2*(1.-.6*e)+.6*smoothstep(.55,.8,p)*(1.-e);
 float core=exp(-pow(du/w0,2.)),glow=exp(-du/(w0*3.))*.5+exp(-du/(w0*12.))*.22+exp(-du/(U*.18))*.18*a2;
 float fl=.8+.2*sin(yy*.05/uRS-uT*7.)*sin(yy*.011/uRS+uT*2.);
 vec3 lc=vec3(.72,.9,1.)*glow+vec3(1.)*core;
 col+=lc*along*fl*gain;
 // star flight (as Intro -> MOLD): stars stream out of the crack past the camera, stretched by speed,
 // the three colour channels split along the streak (a little rainbow at each end)
 // speed builds through the flight, then a hard stop at .64 with a small rebound (streaks snap back to points)
 float bt=max(0.,p-.64);float brk=p<.64?1.:exp(-bt/.008)*abs(cos(bt*260.));
 float spd=pow(smoothstep(.03,.62,p),1.6)*brk;float vis=smoothstep(.03,.1,p)*(1.-smoothstep(.55,.66,p));
 // anamorphic blue flare through the centre while flying fast
 col+=vec3(.35,.55,1.)*exp(-abs(q.y-cs.y)/(2.5*uRS))*exp(-abs(q.x-cs.x)/(uRes.x*.4))*spd*.45;
 // dense meteor field (copied look of Intro -> MOLD): five depth layers, two meteors per angular cell,
 // near layers big and soft (bokeh), far layers fine; streak length grows with speed, the three colour
 // channels drift apart along the streak so every meteor carries a prism fringe
 if(vis>.001){vec2 rv=q-mix(cs,uPt,e);float rr=length(rv);float an=atan(rv.y,rv.x);
  for(int L=0;L<5;L++){float fL=float(L);float near=fL/4.;float na=640.-fL*110.;float ci=floor((an/6.2832+.5)*na);
   for(int j=0;j<2;j++){float fj=float(j);
   float h=hh(vec2(ci,fL*3.7+fj*11.+1.)),h2=hh(vec2(ci*1.31+fj,fL+.5)),h3=hh(vec2(ci*.7,fL*9.1+fj*5.));
   float ac=((ci+.15+.7*h3)/na-.5)*6.2832;float perp=abs(rr*sin(an-ac));
   float life=fract(h*5.1+fj*.5+uSP*(.5+.9*h2)*(.7+.6*near));float R0=0.,len=0.;
   // relativistic aberration: at speed b the sky crowds forward, tan(th'/2)=tan(th/2)*sqrt((1-b)/(1+b))
   // stars are placed by their angle from the flight direction (up to well behind us); the ones from behind
   // only swing into view once we are fast, so the screen stays full instead of shrinking into a ball
   float bv=.62*spd,fz=U*.55,kz=sqrt((1.-bv)/(1.+bv));
   float th=mix(.015,2.7,life*life),tl=th*(1.-(.006+(.22+.3*near)*spd*life));
   float thp=2.*atan(tan(th*.5)*kz),tht=2.*atan(tan(tl*.5)*kz);
   float onS=1.-smoothstep(1.3,1.5,thp);thp=min(thp,1.5);tht=min(tht,1.5);
   R0=fz*tan(thp);len=R0-fz*tan(tht)+2.*uRS;
   // Doppler: ahead blue and brighter, to the side red and dimmer, D = sqrt(1-b^2)/(1-b cos th')
   float Dp=sqrt(1.-bv*bv)/(1.-bv*cos(thp));float dg=clamp((Dp-1.)*.45,-1.,1.);
   vec3 tint=dg>0.?mix(vec3(1.),vec3(.62,.8,1.35),dg):mix(vec3(1.),vec3(1.35,.78,.55),-dg);tint*=sqrt(clamp(Dp*Dp,.35,2.6));
   float dsp=len*(.12+.16*near)+(1.+3.*near)*uRS*spd;
   float w=(.45+(.7+7.*near*near*near)*life)*uRS;
   float k0=onS*exp(-perp*perp/(w*w))*step(.18,h)*(.2+.8*life)*vis*(.3+.8*spd)*(1.-.62*near);
   // prism: five wavelengths, each drawn a little further along the streak, so the edges split into a rainbow
   vec3 sc=vec3(0.),sw=vec3(0.);
   for(int c=0;c<5;c++){float tc=float(c)/4.;vec3 cc=spc(tc);float x=rr+(tc-.5)*2.*dsp;
    sc+=cc*smoothstep(R0-len,R0,x)*(1.-smoothstep(R0,R0+w*2.,x));sw+=cc;}
   col+=sc/sw*k0*tint*mix(vec3(1.),iri(h2+fL*.3),.1);}}}
 // sparks fly off the crack to both sides (lightline): one per row cell per layer
 for(int L=0;L<3;L++){float fL=float(L);float cz=(5.+fL*4.)*uRS;float row=floor(yy/cz);
  float side=sign(xx+.001);float h=hh(vec2(row,fL*7.1+side*3.3));float h2=hh(vec2(row*1.7,fL+side));
  float span=U*(.12+.35*a2)*(.6+.8*h);float v=(.15+.5*h2)*(1.+3.*a2);
  float o=fract(h*7.3+uT*v*.35);float px=side*o*o*span;float py=(row+.2+.6*h2)*cz;
  vec2 g=vec2((xx-px)/(1.+5.*a2*o),yy-py);float sz=(.6+1.8*o)*uRS;
  float dot1=exp(-dot(g,g)/(sz*sz));float b=(1.-o)*(1.-o)*step(.62,h2)*along*1.6;
  col+=dot1*b*gain*.9*mix(vec3(.8,.95,1.),iri(h+fL*.2),.35);}
 // last moment: the crack's light gathers into the Intro's point light, with its horizontal flare
 vec2 dp=q0-uPt;float pt=exp(-dot(dp,dp)/pow(U*.012,2.))*1.2+exp(-length(dp)/(U*.05))*.5;
 float hz=exp(-abs(dp.y)/(3.*uRS))*exp(-abs(dp.x)/(uRes.x*.35));
 col+=(vec3(1.)*pt+vec3(.6,.75,1.)*hz*.6)*e*(1.-smoothstep(.93,1.,p)*.0);
 gl_FragColor=vec4(col,1.);}`;
const FS_PT = `precision mediump float;varying vec4 vC;void main(){float d=length(gl_PointCoord-.5);float a=vC.a*smoothstep(.5,.1,d);gl_FragColor=vec4(vC.rgb*a,a);}`;
const VS_ST = `attribute vec4 A;uniform vec3 uM0,uM1;uniform vec2 uRes;uniform float uRS,uT,uA;varying vec4 vC;
void main(){vec2 s=vec2(dot(uM0,vec3(A.xy,1.)),dot(uM1,vec3(A.xy,1.)))*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float r=A.z;float k=.5+.5*sin(uT*(.3+r*1.8)+r*40.);float a=(.2+.8*pow(k,3.))*(.35+.65*fract(r*7.3));
 vec3 c=r<.33?vec3(.75,.85,1.):r<.6?vec3(1.,.92,.8):vec3(.88,.92,1.);vC=vec4(c,a*uA);gl_PointSize=A.w*uRS;}`;
const VS_FL = `attribute vec4 A;uniform vec3 uM0,uM1;uniform vec2 uRes;uniform float uRS,uT,uA;varying vec4 vC;varying float vV;
void main(){vec2 s=vec2(dot(uM0,vec3(A.xy,1.)),dot(uM1,vec3(A.xy,1.)))*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float r=A.z;float k=.5+.5*sin(uT*(.07+r*.12)+r*31.);vV=r;float h=fract(r*5.3);
 vec3 c=h<.4?vec3(.85,.9,1.):h<.65?vec3(1.,.88,.74):h<.85?vec3(.75,.85,1.):vec3(1.,.8,.9);vC=vec4(c,(.3+.7*k*k)*uA);gl_PointSize=A.w*uRS*(.85+.15*k);}`;
const FS_FL = `precision mediump float;varying vec4 vC;varying float vV;vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
float sp(vec2 q,float k){return exp(-abs(q.y)*k)*pow(max(0.,1.-abs(q.x)),3.)+exp(-abs(q.x)*k)*pow(max(0.,1.-abs(q.y)),3.);}
float ax(vec2 q,float a,float k,float l){vec2 d=vec2(cos(a),sin(a));float u=dot(q,d),v=dot(q,vec2(-d.y,d.x));return exp(-abs(v)*k)*pow(max(0.,1.-abs(u)/l),3.);}
void main(){vec2 q=(gl_PointCoord-.5)*2.;float r=length(q);vec3 c=vec3(0.);float kind=floor(vV*5.);float sk=(kind<1.5?14.:24.)+fract(vV*37.)*10.;
 if(kind<.5){c.r=sp(q*.84,sk);c.g=sp(q,sk);c.b=sp(q*1.2,sk);c*=1.1;c+=vec3(exp(-r*r*90.)*1.6+exp(-r*7.)*.12);}
 else if(kind<1.5){float s6=ax(q,1.5708,sk,1.)+ax(q,.5236,sk,1.)+ax(q,2.618,sk,1.);float h2=ax(q,0.,sk*1.3,.45)*.55;
  c=vec3(.95,.97,1.)*(s6*1.+h2)+vec3(exp(-r*r*90.)*1.6+exp(-r*8.)*.1);c+=iri(r*1.6+.2)*s6*smoothstep(.2,.9,r)*.25;}
 else if(kind<2.5){c=vec3(exp(-r*r*70.)*1.5+exp(-r*4.5)*.4);c+=iri(r*2.4+.15)*exp(-pow((r-.34)/.04,2.))*.16+vec3(.7,.8,1.)*exp(-pow((r-.6)/.06,2.))*.05;}
 else if(kind<3.5){vec2 o=vec2(.24,-.1);float a1=length(q-o),a2=length(q+o);
  c=vec3(1.,.72,.42)*(exp(-a1*a1*160.)*1.5+exp(-a1*9.)*.14)+vec3(.62,.78,1.)*(exp(-a2*a2*240.)*1.2+exp(-a2*11.)*.1);c+=vec3(sp(q*1.5,sk*1.4))*.12;}
 else{float s4=ax(q,.35,sk*2.,.85)+ax(q,1.92,sk*2.,.85);c=vec3(exp(-r*r*120.)*1.5)+iri(fract(vV*9.)+r*1.3)*exp(-r*6.)*.45+vec3(.9,.95,1.)*s4*.6;}
 c*=smoothstep(1.,.7,r)*1.5;
 gl_FragColor=vec4(c*vC.rgb*vC.a,0.);}`;
const VS_DOME = `attribute vec3 P;attribute vec2 Rn;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS,uYaw,uPit;varying vec4 vC;
void main(){vec3 src=normalize(vec3(-.6,-.5,.62));float ang=acos(clamp(dot(P,src),-1.,1.));float h=.012*sin(ang*16.-uT*2.2)*exp(-ang*1.1);
 vec3 p=P*(1.+h);float cy=cos(uYaw),sy=sin(uYaw);vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);float cp=cos(uPit),sp=sin(uPit);q=vec3(q.x,q.y*cp-q.z*sp,q.y*sp+q.z*cp);
 vec3 L=normalize(vec3(-.75,-.55,.45));float diff=pow(max(dot(q,L),0.),1.5);
 vec3 Sd=normalize(vec3(cos(uT*.13)*.9,sin(uT*.13)*.5-.2,.6));float swp=pow(max(dot(q,Sd),0.),22.);
 float rim=pow(1.-max(q.z,0.),3.);
 float br=.08+diff*1.3*(1.+Rn.x*1.2)+swp*1.4+rim*.25*diff;
 vec3 col=mix(vec3(.2,.7,.66),vec3(.92,.97,1.),smoothstep(.1,.75,diff+swp));
 col=mix(col,vec3(1.,.55,.85),rim*diff*.5);
 float f=1./(1.-q.z*.12);vec2 scr=uO.xy+vec2(q.x,-q.y)*uO.z*f;gl_Position=vec4(scr/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 vC=vec4(col,br*uA*(.35+.65*smoothstep(-.2,.6,q.z)));gl_PointSize=(1.25+swp*1.6+Rn.x*.4)*uRS;}`;
const VS_CUBE = `attribute vec3 P;attribute vec2 D;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS;uniform vec3 uS0,uS1,uS2,uF0,uF1,uF2,uY;uniform vec3 uG;varying vec4 vC;
void main(){float id=D.x;float dat=step(9.5,id);id-=dat*10.;
 vec3 S=id<.5?uS0:id<1.5?uS1:uS2;vec3 F=id<.5?uF0:id<1.5?uF1:uF2;float yw=id<.5?uY.x:id<1.5?uY.y:uY.z;
 vec3 p=P*S+F;p+=dat*.05*vec3(sin(uT*.5+D.y*40.),cos(uT*.4+D.y*31.),sin(uT*.3+D.y*17.));
 float cy=cos(yw),sy=sin(yw);vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);float cp=cos(.3),sp=sin(.3);q=vec3(q.x,q.y*cp-q.z*sp,q.y*sp+q.z*cp);
 float f=1./(1.-q.z*.1);vec2 scr=uO.xy+vec2(q.x,-q.y)*uO.z*f;if(abs(scr.y-uG.x)<uG.y)scr.x+=uG.z;
 gl_Position=vec4(scr/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float run=exp(-pow(fract(D.y-uT*.06+id*.31)-.5,2.)*700.);float pl=exp(-pow((p.y-sin(uT*.3+id)*1.1)*5.,2.));
 vec3 col=mix(vec3(.22,.92,.78),vec3(.92,1.,1.),run);
 float a=mix(.3+.9*run+.45*pl,(.12+.55*pl)*.7,dat);a*=.5+.5*smoothstep(-1.4,1.,q.z);
 vC=vec4(col,a*uA*1.2);gl_PointSize=(1.2+run*1.2)*uRS;}`;
const VS_WEB = `attribute vec4 A;attribute vec4 Cl;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS;varying vec4 vC;
void main(){float u=A.x,v=A.y,k=A.z,rn=A.w;float t=k/10.;
 float y=1.25-t*2.5+.04*sin(uT*.5+k*.7)+.09*sin(u*2.4+v*1.6-uT*.6+k*.55);float wx=1.-t*.6,wz=.9*(1.-t*.45),ox=-.42+t*.62,oz=.1*sin(t*5.);
 u+=.03*sin(uT*.3+v*4.+k);v+=.03*cos(uT*.27+u*4.-k);
 float fall=step(.965,rn);float ph=fract(uT*.05+rn*13.);y-=fall*ph*.7;
 float px=ox+u*wx,pz=oz+v*wz,py=y;float yw=.5+.35*sin(uT*.07);float cy=cos(yw),sy=sin(yw),cp=cos(.2),sp=sin(.2);float a=px*cy+pz*sy,b=-px*sy+pz*cy;float Y=py*cp-b*sp,Z=py*sp+b*cp;float f=1./(1.+Z*.12);
 vec2 scr=uO.xy+vec2(a+.11,-Y+.05)*uO.z*.62*f;gl_Position=vec4(scr/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float wv=.5+.5*sin(u*2.4+v*1.6-uT*.6+k*.55);float tw=.7+.3*sin(uT*1.6+rn*40.);
 vC=vec4(Cl.rgb*(.8+.5*wv),Cl.a*uA*tw*(.75+.5*wv)*(fall>.5?(1.-ph)*.8:1.));gl_PointSize=(1.4+step(.99,rn))*uRS;}`;
const VS_IMG = `attribute vec2 a;uniform vec2 uRes;uniform vec4 uQ;uniform float uSX;varying vec2 vU;
void main(){vU=a*.5+.5;vec2 p=a*vec2(uSX,1.)*uQ.z*.5;float c=cos(uQ.w),s=sin(uQ.w);p=vec2(p.x*c-p.y*s,p.x*s+p.y*c);vec2 S=uQ.xy+p;
 gl_Position=vec4(S/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;}`;
const FS_IMG = `precision mediump float;uniform sampler2D T;uniform float uA,uSw,uT,uMode;uniform vec3 uTint;varying vec2 vU;
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
void main(){vec2 uv=vU;
 if(uMode<.5){vec2 c=vec2(.53,.47);vec2 d=uv-c;float r=length(d);float an=uSw*smoothstep(.2,.03,r);d=mat2(cos(an),-sin(an),sin(an),cos(an))*d;uv=c+d;}
 else{float row=floor(uv.y*46.);float g=step(.92,fract(sin(row*13.1+floor(uT*2.5)*7.)*4375.5));uv.x+=g*.035*sin(row*3.7+uT);}
 vec3 c=texture2D(T,uv).rgb;float l=dot(c,vec3(.3,.5,.2));
 if(uMode>.5)c=uTint*min(l,.7)*.8+iri(l*2.+uT*.07)*l*.18;
 float sw=exp(-pow((vU.x*.8+vU.y*.5-fract(uT*.045)*2.4+.4)/.07,2.));
 c+=c*sw*1.3+iri(vU.x*3.+vU.y)*sw*l*.5;
 float m=smoothstep(.5,.24,length(vU-.5));gl_FragColor=vec4(c*m*uA,0.);}`;
const VS_WARP = `attribute vec4 A;uniform vec2 uRes,uC,uDir;uniform float uRS,uT,uA,uLh,uW,uSp,uSc,uU;varying vec4 vC;varying float vS,vE;varying vec2 vD;
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
${SPN}
void main(){float u=fract(A.z+uT*uSp*(.75+.5*A.w));float z=3.4*(1.-u)+.16;vec2 nrm=vec2(-uDir.y,uDir.x);
 vec2 p=(uC+uDir*A.x*uLh*(1.+.08/z)+nrm*(A.y*uW/z+spine(A.x*uLh,uT,uU)))*uRS;gl_Position=vec4(p/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float sz=clamp(1.4/z,.9,15.)*(.55+.9*A.w)*uSc;vD=vec2(1.,0.);vE=1.;
 float warm=exp(-pow((A.x+.12)/.22,2.));vec3 c=mix(vec3(.72,.83,1.),vec3(1.,.86,.66),warm*.75);c=mix(c,iri(A.w*5.)*.7+.4,step(.88,A.w)*.7);
 float a=smoothstep(0.,.14,u)*(1.-smoothstep(.7,.95,u))*(.3+.7*pow(fract(A.w*13.7),2.))*1.6/(1.+max(sz-3.,0.)*.12)*(step(.75,fract(A.w*31.))*1.6+.9);
 vC=vec4(c,a*uA);vS=sz*uRS;gl_PointSize=sz*uRS;}`;
const FS_BOK = `precision mediump float;varying vec4 vC;varying float vS,vE;varying vec2 vD;
void main(){vec2 q=gl_PointCoord*2.-1.;q=vec2(dot(q,vD),dot(q,vec2(-vD.y,vD.x))*vE);float r=length(q);float bk=smoothstep(3.,12.,vS);float e=clamp(2.5/vS,.05,1.);
 vec3 disc=vec3(smoothstep(1.,1.-e,r*.93),smoothstep(1.,1.-e,r),smoothstep(1.,1.-e,r*1.08))*(.5+.5*smoothstep(.1,1.,r));
 vec3 c=mix(vec3(exp(-r*r*5.)),disc*.7,bk);gl_FragColor=vec4(c*vC.rgb*vC.a,0.);}`;
const VS_ST2 = `attribute vec4 A;uniform vec2 uRes,uC;uniform float uRS,uT,uA,uR;varying vec4 vC;
void main(){float u=fract(A.z+uT*.0045*(.6+.8*A.w));float z=2.4*(1.-u)+.32;vec2 p=(uC+vec2(cos(A.x),sin(A.x))*A.y*uR/z)*uRS;
 gl_Position=vec4(p/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;float k=.6+.4*sin(uT*(.12+A.w*.5)+A.w*60.);
 float a=(.25+.75*pow(k,3.))*(.3+.7*fract(A.w*7.3))*smoothstep(0.,.2,u)*(1.-smoothstep(.85,1.,u));
 vec3 c=A.w<.33?vec3(.75,.85,1.):A.w<.6?vec3(1.,.92,.8):vec3(.88,.92,1.);vC=vec4(c,a*uA);gl_PointSize=(.9+1.5*pow(A.w,4.))*(1.+.35/z)*uRS;}`;
const VS_FOG = `attribute vec4 A;uniform vec2 uRes;uniform vec3 uO,uCol;uniform float uRS,uT,uA,uK,uVx,uSpd;varying vec4 vC;
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
void main(){vec2 p=A.xy;float r=length(p)+.04;float om=(.05+.2*uVx)/pow(r+.18,1.5);float an=uT*uSpd*om+uK*1.7+uVx*log(r+.05)*1.8;
 p=mat2(cos(an),-sin(an),sin(an),cos(an))*p;p.y*=mix(1.,.72,uVx);
 p+=.07*vec2(sin(uT*.17+A.w*30.+A.y*3.),cos(uT*.13+A.w*21.+A.x*3.));
 float fog=step(A.w,.74-.36*uVx);float arm=mix(1.,.15+1.7*smoothstep(.2,1.,.5+.5*cos(2.*atan(A.y,A.x)+log(r+.05)*3.5)),uVx);
 vec2 s=(uO.xy+p*uO.z)*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float tw=.5+.5*sin(uT*(.6+A.w*2.)+A.w*80.);
 vec3 c=mix(uCol*(.75+.5*fract(A.w*9.1))+iri(A.w*3.+uT*.02)*.12,mix(vec3(1.),iri(A.w*7.),.35),1.-fog);
 float a=mix((.5+.6*uVx)*pow(tw,4.-2.*uVx)*(1.+uVx*smoothstep(.8,.0,r)),.075*arm*smoothstep(1.3,.2,r)*(1.+uVx*.6),fog);
 vC=vec4(c,a*uA);gl_PointSize=mix(1.6+uVx*.6,(5.+30.*fract(A.w*17.3))*(1.-.62*uVx)*uO.z/160.,fog)*uRS;}`;
const VS_CAR = `attribute vec4 A;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS;varying vec4 vC;
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
void main(){vec2 p=A.xy;float row=floor((p.y*.5+.5)*46.);float g=step(.9,fract(sin(row*13.1+floor(uT*2.5)*7.)*4375.5));p.x+=g*.07*sin(row*3.7+uT);
 p+=.006*vec2(sin(uT*.7+A.w*40.),cos(uT*.6+A.w*30.));float z=(A.w-.5)*.5;float f=1./(1.-z*.2);
 vec2 s=(uO.xy+p*uO.z*f)*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 vec3 c=mix(vec3(1.,.6,.24),vec3(1.,.93,.82),A.z*A.z);c=mix(c,iri(A.w*4.+uT*.05),.15);float tw=.75+.25*sin(uT*2.+A.w*50.);
 vC=vec4(c,A.z*uA*tw*.7);gl_PointSize=(1.1+A.z*.9)*uRS;}`;
const VS_WAVE = `attribute vec4 A;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS;varying vec4 vC;varying float vS,vK;
void main(){float w=.5+.5*sin(A.x*4.6-uT*1.1)*sin(A.x*1.9+uT*.6+1.);float fl=.5+.5*sin(uT*(.8+A.w*3.5)+A.w*90.);float big=step(.982,A.w);
 vec2 p=vec2(A.x*1.3,A.y*.42+.03*sin(uT*.7+A.x*4.));vec2 s=(uO.xy+p*uO.z)*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float L=min(A.z*uO.z*(.55+.8*w)*(1.+big*.8),220.);float b=(.15+.85*w*w)*(.2+.8*pow(fl,3.))*(1.+big*2.5*pow(fl,6.));
 float h=fract(A.w*7.31);vec3 c=h<.55?vec3(.35,.6,1.):h<.85?vec3(.35,.95,1.):vec3(.45,1.,.6);c=mix(c,vec3(.9,1.,1.),big*.6);
 float edge=1.-smoothstep(.75,1.,abs(A.x));vC=vec4(c,b*uA*edge*.8);vS=L*uRS;vK=big;gl_PointSize=L*uRS;}`;
const FS_VST = `precision mediump float;varying vec4 vC;varying float vS,vK;
void main(){vec2 q=gl_PointCoord*2.-1.;float ac=q.x*vS*.5;float al=pow(max(0.,1.-abs(q.y)),1.6);
 float a=(exp(-ac*ac/(.7+vK*1.5))+exp(-ac*ac/9.)*.18)*al;if(vK>.5)a+=exp(-dot(q,q)*14.)*.6;gl_FragColor=vec4(vC.rgb*vC.a*a,0.);}`;
const VS_NOISE = `attribute vec4 A;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS;varying vec4 vC;varying float vS;
float hh(float x){return fract(sin(x)*43758.5453);}
void main(){float st=floor(uT*10.+A.w*2.);float h=hh(st*12.9+A.w*78.2);float row=floor(A.y*55.);float rj=hh(row*3.7+floor(uT*6.));
 float jx=(hh(st*4.1+A.w*17.)-.5)*.2*step(.8,h)+(rj-.5)*.3*step(.93,rj);
 vec2 p=vec2(A.x*.72+jx,(row+.5)/55.);vec2 s=(uO.xy+p*uO.z)*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float k=fract(A.w*5.3);bool col=fract(A.w*11.7)<.32;vec3 c=k<.2?vec3(1.,.15,.15):k<.4?vec3(.2,1.,.3):k<.6?vec3(.2,.35,1.):k<.8?vec3(.2,.9,1.):vec3(1.,.9,.25);
 if(!col)c=vec3(.55,.58,.62)*(.4+.6*hh(A.w*9.));if(k>.95)c=vec3(1.);
 float edge=(1.-smoothstep(.55,1.,abs(A.x)))*(1.-smoothstep(.75,1.,abs(A.y)));float on=step(.3,h);
 float L=min(A.z*uO.z*(col?.45:.18),200.);vC=vec4(c,on*uA*edge*(col?.9:.3));vS=L*uRS;gl_PointSize=L*uRS;}`;
const FS_HST = `precision mediump float;varying vec4 vC;varying float vS;
void main(){vec2 q=gl_PointCoord*2.-1.;float ac=q.y*vS*.5;float a=exp(-ac*ac/.5)*smoothstep(1.,.75,abs(q.x));gl_FragColor=vec4(vC.rgb*vC.a*a,0.);}`;
const VS_RING = `attribute vec4 A;uniform vec2 uRes;uniform vec3 uO;uniform float uT,uA,uRS;varying vec4 vC;
void main(){float j=A.x;vec3 p;float br;
 if(j>3.5){float a=A.y,r=.1*pow(A.z,1.5)*(1.+.3*sin(uT*2.+a*3.));p=vec3(cos(a)*r,sin(a)*r,0.);br=1.4;}
 else{float dir=mod(j,2.)<.5?1.:-1.;float th=A.y+uT*(.06+.025*j)*dir;float R=j<.5?.36:j<1.5?.62:j<2.5?.82:.92;
  float wob=.07*sin(th*5.+uT*1.1+j*2.)+.045*sin(th*11.-uT*1.7+j)+.03*sin(th*23.+uT*2.6+A.w*6.);
  float r=R*(1.+wob)+(A.z-.5)*(.03+.03*j);p=vec3(cos(th)*r,sin(th)*r,(A.w-.5)*.04);
  float tx=.25+j*.18+.18*sin(uT*.09+j*1.7),ty=(j-1.5)*.32+.4*sin(uT*.06*(j+1.)+j*2.1);
  p=vec3(p.x,p.y*cos(tx)-p.z*sin(tx),p.y*sin(tx)+p.z*cos(tx));p=vec3(p.x*cos(ty)+p.z*sin(ty),p.y,-p.x*sin(ty)+p.z*cos(ty));
  br=(j<.5?1.3:.95)*(.35+.65*pow(.5+.5*sin(th*6.-uT*1.6+j*3.),3.))*(.6+.4*smoothstep(-1.,.6,p.z));}
 float f=1./(1.-p.z*.15);vec2 s=(uO.xy+vec2(p.x,-p.y)*uO.z*f)*uRS;gl_Position=vec4(s/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 vec3 c=mix(vec3(1.,.62,.28),vec3(1.,.93,.82),clamp(br-.4,0.,1.));vC=vec4(c,br*uA*1.05);gl_PointSize=(1.5+br*1.3)*uRS;}`;
let P_RING, B_RG, N_RG, P_BLD, B_BL, N_BL;
const VS_BLD = `attribute vec4 A;uniform vec2 uRes,uC,uDir;uniform float uRS,uT,uA,uLh,uU,uSc;varying vec4 vC;
vec3 iri(float x){return .5+.5*cos(6.2832*(x+vec3(0.,.33,.67)));}
${SPN}
void main(){vec2 nrm=vec2(-uDir.y,uDir.x);float w=A.w;float core=step(w,.35);
 float u=fract(A.z+uT*(.06+.08*fract(w*7.1)));
 float al=A.x*uLh+u*u*uU*.04*(fract(w*3.7)-.5);
 float bulge=1.+1.4*exp(-pow((al/uU+.1)/.35,2.));
 float sd=sign(A.y),mg=abs(A.y);
 float lump=.6+1.6*pow(.5+.5*sin(al/uU*3.3-uT*.15+1.),2.)+.8*pow(.5+.5*sin(al/uU*8.1+uT*.11),4.);
 float off=mix(sd*(1.5+uU*.15*bulge*pow(u,1.3)*mg)+sin(u*7.+w*40.+uT*.3)*u*uU*.018,A.y*(1.6+2.6*fract(w*13.))*lump*(.75+.5*sin(uT*.7+w*50.)),core);
 vec2 p=(uC+uDir*al+nrm*(spine(al,uT,uU)+off))*uRS;gl_Position=vec4(p/uRes*2.-1.,0.,1.);gl_Position.y=-gl_Position.y;
 float fl=flow(al,uT,uU);float endF=smoothstep(uLh,uLh*.5,abs(al));
 float a=mix(pow(1.-u,1.6)*smoothstep(0.,.06,u)*(.3+.7*pow(fract(w*17.3),2.)),.35+.65*pow(.5+.5*sin(uT*(.8+w*2.)+w*90.),2.),core)*fl*endF;
 float wl=exp(-pow((al/uU+.1)/.5,2.));vec3 c=mix(vec3(.72,.86,1.),vec3(1.,.9,.75),wl*.45);c=mix(c,iri(w*5.+u*.6)*.8+.35,step(.9,fract(w*29.))*.6);
 vC=vec4(c,a*uA*mix(1.05,.7,core));gl_PointSize=mix((1.1+2.2*pow(fract(w*11.),3.))*(1.+u*.8),1.1+1.4*fract(w*5.3),core)*uSc*uRS;}`;
let P_WAVE, P_NOISE, B_WV, N_WV, B_NZ, N_NZ;
let P_NOI, P_SKY, P_DEN, P_COMP, P_BRT, P_BLR, P_POST, P_ST, P_FL, P_DOME, P_CUBE, P_WEB, P_IMG, P_WARP, P_ST2, P_FOG, P_CAR;
let T_NOI,
  T_SKY,
  T_DEN,
  F_W,
  F_A,
  F_B1,
  F_B2,
  F_G,
  TX = {},
  CARIMG = null;
const SZ = [W * SCL, H * SCL],
  OFF = [W * (SCL - 1) / 2, H * (SCL - 1) / 2];
let BS = 1;
function bakeCommon(p, w, h) {
  gl.uniform2f(p.U('R'), w, h);
  gl.uniform2f(p.U('uSz'), SZ[0], SZ[1]);
  gl.uniform2f(p.U('uOff'), OFF[0], OFF[1]);
  gl.uniform2f(p.U('uC'), W / 2, H / 2);
  gl.uniform1f(p.U('uH'), H);
  gl.uniform1f(p.U('uAsp'), W / H);
}
function bake() {
  const mx = gl.getParameter(gl.MAX_TEXTURE_SIZE);
  BS = Math.min(RS, Math.min(4096, mx) / SZ[0], Math.min(4096, mx) / SZ[1]);
  gl.disable(gl.BLEND);
  T_NOI = tex(256, 256, gl.REPEAT);
  target(fbo(T_NOI));
  gl.useProgram(P_NOI);
  quad(P_NOI);
  const sw = Math.ceil(SZ[0] * BS),
    sh = Math.ceil(SZ[1] * BS);
  T_SKY = tex(sw, sh);
  target(fbo(T_SKY));
  gl.useProgram(P_SKY);
  bakeCommon(P_SKY, sw, sh);
  gl.uniform1f(P_SKY.U('uPX'), H * BS);
  gl.uniform1f(P_SKY.U('uPH'), PH ? 1 : 0);
  gl.uniform4f(P_SKY.U('uBand'), BA[0], BA[1], BD[0], BD[1]);
  gl.uniform1f(P_SKY.U('uBW'), BW);
  quad(P_SKY);
  const dw = Math.ceil(sw * .75),
    dh = Math.ceil(sh * .75);
  T_DEN = tex(dw, dh);
  target(fbo(T_DEN));
  gl.useProgram(P_DEN);
  bakeCommon(P_DEN, dw, dh);
  quad(P_DEN);
}
function sizeTargets() {
  cv.width = Math.round(W * RS);
  cv.height = Math.round(H * RS);
  const w = cv.width,
    h = cv.height;
  F_W = fbo(tex(w, h));
  F_G = fbo(tex(Math.ceil(w / 2), Math.ceil(h / 2)));
  F_A = fbo(tex(w, h));
  F_P = fbo(tex(w, h));
  const bw = Math.ceil(w / 4),
    bh = Math.ceil(h / 4);
  F_B1 = fbo(tex(bw, bh));
  F_B2 = fbo(tex(bw, bh));
}
let F_P,
  P_TR,
  SPH = 0;
window.TR = 0;
window.PT = [.5, .75];
let G_LC = [0, 0],
  G_LD = [0, 1];
let B_ST, N_ST, B_FL, N_FL, B_DM, N_DM, B_CB, N_CB, B_WA, B_WC, N_WB, B_WP, N_WP, B_S2, N_S2, B_FG, N_FG, B_CR, N_CR;
const toPx = (px, py) => [W / 2 + px * H, H / 2 - py * H];
function buildParticles() {
  {
    sd = 83;
    const a = [];
    for (let j = 0; j < 4; j++) {
      const n = (PH ? 520 : 820) * (j == 0 ? 1.2 : 1);
      for (let i = 0; i < n; i++) a.push(j, R() * 6.2832, R(), R());
    }
    for (let i = 0; i < (PH ? 260 : 420); i++) a.push(4, R() * 6.2832, R(), R());
    B_RG = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_RG);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_RG = a.length / 4;
  }
  {
    sd = 81;
    const a = [];
    const n = PH ? 700 : 1100;
    for (let i = 0; i < n; i++) {
      const x = R() * 2 - 1;
      const y = (R() + R() + R() - 1.5) * .9 * Math.sqrt(1 - x * x * .6);
      a.push(x, y, .12 + Math.pow(R(), 2) * .55, R());
    }
    B_WV = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_WV);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_WV = a.length / 4;
  }
  {
    sd = 82;
    const a = [];
    const n = PH ? 2600 : 4200;
    for (let i = 0; i < n; i++) a.push(R() * 2 - 1, R() * 2 - 1, .03 + Math.pow(R(), 3) * .5, R());
    B_NZ = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_NZ);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_NZ = a.length / 4;
  }
  {
    sd = 77;
    const a = [];
    const n = PH ? 5000 : 9000;
    for (let i = 0; i < n; i++) {
      const g = (R() + R() + R() - 1.5) * .9 * (R() < .2 ? 2.2 : 1);
      a.push(R() * 2 - 1, g, R(), R());
    }
    B_WP = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_WP);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_WP = a.length / 4;
  }
  {
    sd = 79;
    const a = [];
    const n = PH ? 8000 : 14000;
    for (let i = 0; i < n; i++) {
      const w = R();
      const y = w < .35 ? (R() + R() + R() - 1.5) * 1.2 : (R() < .5 ? -1 : 1) * (.15 + .85 * Math.pow(R(), .7));
      a.push(Math.pow(R(), 1) * 2 - 1, y, R(), w);
    }
    B_BL = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_BL);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_BL = a.length / 4;
  }
  {
    sd = 78;
    const a = [];
    const n = PH ? 1300 : 2400;
    for (let i = 0; i < n; i++) a.push(R() * 6.2832, Math.sqrt(R()), R(), R());
    B_S2 = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_S2);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_S2 = a.length / 4;
  }
  {
    sd = 79;
    const a = [];
    const n = PH ? 1100 : 1700;
    for (let i = 0; i < n; i++) {
      const g1 = (R() + R() + R() - 1.5) * .9,
        g2 = (R() + R() + R() - 1.5) * .9;
      a.push(g1, g2, R(), R());
    }
    B_FG = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_FG);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_FG = a.length / 4;
  }
  if (CARIMG) {
    const n = 160,
      c = document.createElement('canvas');
    c.width = c.height = n;
    const x = c.getContext('2d');
    x.drawImage(CARIMG, 0, 0, n, n);
    const d = x.getImageData(0, 0, n, n).data;
    sd = 80;
    const a = [];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const k = (j * n + i) * 4;
      const l = (d[k] * .3 + d[k + 1] * .5 + d[k + 2] * .2) / 255;
      if (l < .06) continue;
      const m = Math.ceil(l * (PH ? 2 : 3));
      for (let q = 0; q < m; q++) a.push((i + R()) / n * 2 - 1, (j + R()) / n * 2 - 1, Math.min(1, l * 1.2), R());
    }
    B_CR = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, B_CR);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
    N_CR = a.length / 4;
  }
  sd = 909;
  let a = [];
  const ns = PH ? 300 : 600;
  for (let i = 0; i < ns; i++) {
    let x, y;
    if (i % 2) {
      const s = (R() - .5) * 1.4,
        d = (R() + R() + R() - 1.5) * BW * 1.3;
      [x, y] = toPx(BA[0] + BD[0] * s + BD[1] * d, BA[1] + BD[1] * s - BD[0] * d);
    } else {
      x = -OFF[0] + R() * SZ[0];
      y = -OFF[1] + R() * SZ[1];
    }
    a.push(x, y, R(), R() < .12 ? 2.4 : 1.3);
  }
  B_ST = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, B_ST);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  N_ST = a.length / 4;
  a = [];
  const nf = PH ? 4 : 6,
    FK = [0, 2, 3, 1, 4, 2];
  for (let i = 0; i < nf; i++) {
    let x, y;
    if (i % 3) {
      const s = (R() - .5) * 1.3,
        d = (R() - .5) * BW * 2.4;
      [x, y] = toPx(BA[0] + BD[0] * s + BD[1] * d, BA[1] + BD[1] * s - BD[0] * d);
    } else {
      x = R() * W;
      y = R() * H;
    }
    const kd = FK[i];
    a.push(x, y, kd / 5 + R() * .19, (kd < 2 ? 62 + R() * 20 : kd == 3 ? 40 + R() * 8 : 34 + R() * 10) * (PH ? .8 : 1));
  }
  B_FL = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, B_FL);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  N_FL = a.length / 4;
  const sp = .09,
    hr = .026;
  const holeD = (x, y) => {
    const r = Math.round(y / (sp * .866));
    let b = 9;
    for (let q = r - 1; q <= r + 1; q++) {
      const o = q & 1 ? .5 : 0;
      const cx = (Math.round(x / sp - o) + o) * sp,
        cy = q * sp * .866;
      b = Math.min(b, Math.hypot(x - cx, y - cy));
    }
    return b;
  };
  sd = 7;
  a = [];
  const nd = PH ? 30000 : 42000;
  for (let i = 0; i < nd; i++) {
    const z = R(),
      ph = R() * 6.2832,
      r = Math.sqrt(1 - z * z),
      x = r * Math.cos(ph),
      y = r * Math.sin(ph);
    const d = holeD(x, y);
    if (d < hr) continue;
    a.push(x, y, z, d < hr * 1.7 ? 1 - (d - hr) / (hr * .7) : 0, R());
  }
  B_DM = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, B_DM);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  N_DM = a.length / 5;
  sd = 11;
  a = [];
  const E = [];
  for (let i = 0; i < 8; i++) E.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
  const ED = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
  for (let c = 0; c < 3; c++) {
    ED.forEach(([i, j], e) => {
      const n = PH ? 110 : 170;
      for (let k = 0; k < n; k++) {
        const t = (k + R() * .6) / n;
        a.push(E[i][0] + (E[j][0] - E[i][0]) * t, E[i][1] + (E[j][1] - E[i][1]) * t, E[i][2] + (E[j][2] - E[i][2]) * t, c, (e + t) / 12);
      }
    });
    for (let k = 0; k < (PH ? 500 : 900); k++) {
      const cx = (R() - .5) * 1.4,
        cy = (R() - .5) * 1.2,
        cz = (R() - .5) * 1.4;
      a.push(cx + (R() - .5) * .25, cy + (R() - .5) * .1, cz + (R() - .5) * .25, c + 10, R());
    }
  }
  B_CB = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, B_CB);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(a), gl.STATIC_DRAW);
  N_CB = a.length / 5;
  const h2 = (x, y) => {
    const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return s - Math.floor(s);
  };
  const n2 = (x, y) => {
    const i = Math.floor(x),
      j = Math.floor(y),
      f = x - i,
      g = y - j,
      u = f * f * (3 - 2 * f),
      v = g * g * (3 - 2 * g);
    return (h2(i, j) * (1 - u) + h2(i + 1, j) * u) * (1 - v) + (h2(i, j + 1) * (1 - u) + h2(i + 1, j + 1) * u) * v;
  };
  const fb = (x, y) => {
    let s = 0,
      w = .5;
    for (let k = 0; k < 5; k++) {
      s += w * n2(x, y);
      x = x * 2.03 + 1.7;
      y = y * 2.03 + 9.2;
      w *= .5;
    }
    return s;
  };
  sd = 17;
  const wa = [],
    wc = [];
  for (let k = 0; k < 11; k++) {
    const t = k / 10;
    const N = Math.round((PH ? 4600 : 7000) * (1 - t * .45));
    for (let i = 0; i < N; i++) {
      const u = R() * 2 - 1,
        v = R() * 2 - 1;
      const e = Math.hypot(u, v * .9);
      const edge = 1 - Math.pow(e, 3) - (fb(u * 2.5 + k, v * 2.5) - .5) * 1.2 * e;
      if (edge < R() * .8) continue;
      const d = fb(u * 2.2 + k * .37, v * 2.2 - k * .21);
      if (d < .25 + R() * .4) continue;
      const ridge = Math.exp(-Math.pow((v + .55 - u * .15) * 7, 2));
      const m = fb(u * 1.4 + 5 + k * .1, v * 1.4 + 2);
      const w = R();
      let col = m > .52 ? [1, .42, .88] : [.55, .47, 1];
      if (w < .12) col = [.92, .9, 1];
      const core = Math.exp(-(u * u * 1.3 + v * v) * 1.6);
      const br = Math.min(1, (.08 + .9 * Math.pow(d, 2.5) * core * 2 + ridge * .4) * (1 - t * .3) * (t < .35 ? 1.3 : 1));
      wa.push(u, v, k, R());
      wc.push(col[0], col[1], col[2], br * .9);
    }
    for (let i = 0; i < 220; i++) {
      const u = R() * 2 - 1;
      wa.push(u, -1 + R() * .04, k, R() * .96);
      wc.push(.8, .8, 1, (1 - Math.abs(u)) * .85 * (1 - t * .4));
    }
  }
  B_WA = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, B_WA);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(wa), gl.STATIC_DRAW);
  B_WC = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, B_WC);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(wc), gl.STATIC_DRAW);
  N_WB = wa.length / 4;
}
function attr(p, n, buf, size, stride, off) {
  const l = gl.getAttribLocation(p, n);
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.enableVertexAttribArray(l);
  gl.vertexAttribPointer(l, size, gl.FLOAT, false, stride, off);
  return l;
}
const rows = m => [[m.a, m.c, m.e], [m.b, m.d, m.f]];
const ptr = {
    x: -1e4,
    y: -1e4,
    on: false,
    sx: .5,
    sy: .5
  },
  ps = {
    x: .5,
    y: .5
  };
let hov = -1,
  hv = [0, 0, 0, 0],
  open = -1,
  openP = 0,
  openDir = 0,
  ready = false,
  t0 = window.performance.now(),
  last = t0,
  TT = 0,
  ftA = 16,
  ftN = 0;
let gl0 = -9,
  glN = 4,
  GB = [[0, 0, 0], [0, 0, 0], [0, 0, 0]];
function camM(t, d) {
  const a = Math.sin(t * 2 * Math.PI / 110) * .016 + Math.sin(t * 2 * Math.PI / 47 + 1) * .004;
  const dx = Math.sin(t * 2 * Math.PI / 95) * W * .035 * d - (ps.x - .5) * W * .012 * d,
    dy = Math.cos(t * 2 * Math.PI / 130) * H * .012 * d - (ps.y - .5) * H * .012 * d;
  const z = 1 + .012 * Math.sin(t * 2 * Math.PI / 70) * Math.min(d, 1.5);
  return new DOMMatrix().translateSelf(W / 2 + dx, H / 2 + dy).rotateSelf(a * 57.2958).scaleSelf(z, z).translateSelf(-W / 2, -H / 2);
}
const TGT = () => PH ? [W * .5, H * .33] : [W * .33, H * .5];
function zoomFor(k) {
  const want = (PH ? .36 : .3) * U,
    have = OBJ[k] * U * (k == 0 ? 1.5 : k == 3 ? 1.25 : k == 2 ? 1. : .75);
  return Math.max(1.4, Math.min(2.6, want / have));
}
function layers(t, e) {
  const L = {
    f: camM(t, 1),
    s: camM(t, 1.15),
    l: camM(t, 1.2),
    m: camM(t, 1.35),
    w: camM(t, 1.6),
    n: camM(t, 2.4),
    wn: camM(t, 1.9),
    wf: camM(t, 1.25)
  };
  if (open >= 0) {
    const p = L.w.transformPoint(new window.DOMPoint(...WC[open]));
    const T = TGT();
    const z = 1 + .05 * e;
    const fly = new DOMMatrix().translateSelf((T[0] - p.x) * .12 * e, (T[1] - p.y) * .12 * e).translateSelf(W / 2, H / 2).scaleSelf(z, z).translateSelf(-W / 2, -H / 2);
    for (const k in L) L[k] = fly.multiply(L[k]);
  }
  return L;
}
const sc_ = m => Math.hypot(m.a, m.b);
function workScreen(k, L) {
  const m = DEP[k] > 1.5 ? L.wn : L.wf;
  const p = m.transformPoint(new window.DOMPoint(...WC[k]));
  let x = p.x,
    y = p.y,
    s = sc_(m);
  if (k == open) {
    const e = ease(openP),
      T = TGT();
    x += (T[0] - x) * e;
    y += (T[1] - y) * e;
    s *= 1 + (zoomFor(k) - 1) * e;
  }
  return [x, y, s];
}
let ch = 0;
const ZH = (() => {
  try {
    const q = new URLSearchParams(window.location.search).get('lang');
    if (q) return q === 'ko';
    const m = window.window.GaonEvent.lang;
    if (m === 'ko' || m === 'en') return m === 'ko';
    let w = window;
    while (w.parent && w.parent !== w) {
      w = w.parent;
      const l = new URLSearchParams(w.location.search).get('lang');
      if (l) return l === 'ko';
    }
    return window.window.GaonEvent.lang === 'ko';
  } catch (e) {
    return false;
  }
})();
const FB = ZH ? ',"GAON Event Sans",sans-serif' : '',
  GW = '\u0001';
{
  const c = window.GaonEvent.content.clouds();
  WK.forEach((w, k) => { w.ti = c.ti[k]; w.st = c.st[k]; });
  for (let k = 0; k < 4; k++) { INFO[k].d = c.d[k]; INFO[k].p = c.p[k]; }
}
window.__upState = () => ({
  t: (window.performance.now() - t0) / 1000,
  px: ps.x,
  py: ps.y,
  sx: ptr.sx,
  sy: ptr.sy
});
window.__upSet = o => {
  if (!o) return;
  t0 = window.performance.now() - o.t * 1000;
  ps.x = o.px;
  ps.y = o.py;
  ptr.sx = o.sx;
  ptr.sy = o.sy;
};
function frame(now) {
  const t = (now - t0) / 1000,
    dt = Math.min(.05, Math.max(0, (now - last) / 1000));
  last = now;
  TT = t;
  if (!ready) {
    if (!STILL) window.requestAnimationFrame(frame);
    return;
  }
  ps.x += (ptr.sx - ps.x) * Math.min(1, dt * 1.5);
  ps.y += (ptr.sy - ps.y) * Math.min(1, dt * 1.5);
  if (openDir) {
    openP = Math.max(0, Math.min(1, openP + openDir * dt / 1.5));
    if (openP == 0 && openDir < 0) {
      openDir = 0;
      open = -1;
    }
    if (openP == 1) openDir = 0;
  }
  const e = open >= 0 ? ease(openP) : 0;
  let L = layers(t, e);
  if (open < 0 && !PH && ptr.on) {
    let b = -1,
      bd = 1e9;
    for (let k = 0; k < 4; k++) {
      const [x, y, s] = workScreen(k, L);
      const d = Math.hypot(ptr.x - x, ptr.y - y);
      if (d < NR[k] * .85 * s && d < bd) {
        bd = d;
        b = k;
      }
    }
    hov = b;
  } else if (open < 0) hov = -1;
  if (!STILL) for (let k = 0; k < 4; k++) hv[k] += ((hov == k && open < 0 ? 1 : 0) - hv[k]) * Math.min(1, dt * 3);
  cv.style.cursor = hov >= 0 && open < 0 ? 'pointer' : open >= 0 ? 'zoom-out' : 'default';
  const RW = cv.width,
    RH = cv.height;
  target(F_W);
  gl.clearColor(0, 0, 0, 0);
  gl.clear(gl.COLOR_BUFFER_BIT);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  const fadeO = k => open >= 0 && k != open ? 1 - e * .85 : 1;
  const c0 = L.s.transformPoint(new window.DOMPoint(W / 2, H / 2));
  let p = P_ST2;
  gl.useProgram(p);
  gl.uniform2f(p.U('uRes'), RW, RH);
  gl.uniform2f(p.U('uC'), c0.x, c0.y);
  gl.uniform1f(p.U('uRS'), RS);
  gl.uniform1f(p.U('uT'), t);
  gl.uniform1f(p.U('uA'), 1 - e * .4);
  gl.uniform1f(p.U('uR'), Math.hypot(W, H) * .32);
  let l = attr(p, 'A', B_S2, 4, 0, 0);
  gl.drawArrays(gl.POINTS, 0, N_S2);
  gl.disableVertexAttribArray(l);
  const [ax, ay] = toPx(BA[0], BA[1]),
    [bx, by] = toPx(BA[0] + BD[0] * .5, BA[1] + BD[1] * .5);
  const a0 = L.f.transformPoint(new window.DOMPoint(ax, ay)),
    a1 = L.f.transformPoint(new window.DOMPoint(bx, by));
  const dl = Math.hypot(a1.x - a0.x, a1.y - a0.y),
    LD = [(a1.x - a0.x) / dl, (a1.y - a0.y) / dl],
    LC = [a0.x, a0.y];
  G_LC = LC;
  G_LD = LD;
  p = P_WARP;
  gl.useProgram(p);
  gl.uniform2f(p.U('uRes'), RW, RH);
  gl.uniform2f(p.U('uC'), ...LC);
  gl.uniform2f(p.U('uDir'), ...LD);
  gl.uniform1f(p.U('uRS'), RS);
  gl.uniform1f(p.U('uT'), t);
  gl.uniform1f(p.U('uA'), 1 - e * .6);
  gl.uniform1f(p.U('uLh'), Math.hypot(W, H) * .55);
  gl.uniform1f(p.U('uSc'), PH ? .7 : 1);
  gl.uniform1f(p.U('uW'), BW * H * 2.6);
  gl.uniform1f(p.U('uSp'), 1 / 26);
  gl.uniform1f(p.U('uU'), U);
  l = attr(p, 'A', B_WP, 4, 0, 0);
  gl.drawArrays(gl.POINTS, 0, N_WP);
  gl.disableVertexAttribArray(l);
  p = P_BLD;
  gl.useProgram(p);
  gl.uniform2f(p.U('uRes'), RW, RH);
  gl.uniform2f(p.U('uC'), ...LC);
  gl.uniform2f(p.U('uDir'), ...LD);
  gl.uniform1f(p.U('uRS'), RS);
  gl.uniform1f(p.U('uT'), t);
  gl.uniform1f(p.U('uA'), 1 - e * .6);
  gl.uniform1f(p.U('uLh'), Math.hypot(W, H) * .55);
  gl.uniform1f(p.U('uU'), U);
  gl.uniform1f(p.U('uSc'), PH ? .8 : 1);
  if (PH) gl.uniform1f(p.U('uA'), (1 - e * .6) * .6);
  l = attr(p, 'A', B_BL, 4, 0, 0);
  gl.drawArrays(gl.POINTS, 0, N_BL);
  gl.disableVertexAttribArray(l);
  p = P_FL;
  gl.useProgram(p);
  window.r = rows(L.l);
  gl.uniform3f(p.U('uM0'), ...window.r[0]);
  gl.uniform3f(p.U('uM1'), ...window.r[1]);
  gl.uniform2f(p.U('uRes'), RW, RH);
  gl.uniform1f(p.U('uRS'), RS);
  gl.uniform1f(p.U('uT'), t);
  gl.uniform1f(p.U('uA'), 1.15 * (1 - e * .5));
  l = attr(p, 'A', B_FL, 4, 0, 0);
  gl.drawArrays(gl.POINTS, 0, N_FL);
  gl.disableVertexAttribArray(l);
  const vis = k => (open == k ? .22 + .78 * e : Math.min(1, (.2 + .8 * hv[k]) * EMP[k])) * fadeO(k);
  {
    let over = 0;
    if (open == 0) {
      const [x, y, s] = workScreen(0, L);
      over = PH || ptr.on && Math.hypot(ptr.x - x, ptr.y - y) < OBJ[0] * U * s * 1.6 ? 1 : 0;
    } else over = 0;
    ch += (over * (open == 0 ? e : 0) - ch) * Math.min(1, STILL ? 1 : dt * 3);
  }
  {
    const [x, y, s] = workScreen(0, L);
    const rr = OBJ[0] * U * s * (1 + hv[0] * .06),
      a = vis(0);
    const gOn = t % 4.3 < .16;
    const gy = (y + (Math.floor(t / 4.3) * .37 % 1 - .5) * rr * 1.6) * RS;
    p = P_CUBE;
    gl.useProgram(p);
    gl.uniform2f(p.U('uRes'), RW, RH);
    gl.uniform3f(p.U('uO'), x * RS, y * RS, rr * RS);
    gl.uniform1f(p.U('uT'), t);
    gl.uniform1f(p.U('uA'), 2.2 * ch);
    gl.uniform1f(p.U('uRS'), RS);
    gl.uniform3f(p.U('uS0'), 1.35, 1.05, 1.15);
    gl.uniform3f(p.U('uS1'), 1.1, 1.25, .95);
    gl.uniform3f(p.U('uS2'), .9, .85, 1.3);
    gl.uniform3f(p.U('uF0'), 0, 0, 0);
    gl.uniform3f(p.U('uF1'), .18, -.06, .1);
    gl.uniform3f(p.U('uF2'), -.2, .1, 0);
    gl.uniform3f(p.U('uY'), -.55 + t * .035, -.35 - t * .025, -.7 + t * .018);
    gl.uniform3f(p.U('uG'), gy, gOn ? rr * .06 * RS : 0, (gOn ? (Math.sin(t * 91) > 0 ? 1 : -1) * rr * .12 : 0) * RS);
    let l1 = attr(p, 'P', B_CB, 3, 20, 0),
      l2 = attr(p, 'D', B_CB, 2, 20, 12);
    gl.drawArrays(gl.POINTS, 0, N_CB);
    gl.disableVertexAttribArray(l1);
    gl.disableVertexAttribArray(l2);
    p = P_WAVE;
    gl.useProgram(p);
    gl.uniform2f(p.U('uRes'), RW, RH);
    gl.uniform3f(p.U('uO'), x, y, rr * 1.15);
    gl.uniform1f(p.U('uT'), t);
    gl.uniform1f(p.U('uA'), Math.min(1, a * 1.4));
    gl.uniform1f(p.U('uRS'), RS);
    l1 = attr(p, 'A', B_WV, 4, 0, 0);
    gl.drawArrays(gl.POINTS, 0, N_WV);
    gl.disableVertexAttribArray(l1);
  }
  {
    const [x, y, s] = workScreen(3, L);
    p = P_WEB;
    gl.useProgram(p);
    gl.uniform2f(p.U('uRes'), RW, RH);
    gl.uniform3f(p.U('uO'), x * RS, y * RS, OBJ[3] * U * s * (1 + hv[3] * .06) * RS);
    gl.uniform1f(p.U('uT'), t);
    gl.uniform1f(p.U('uA'), vis(3) * 1.1);
    gl.uniform1f(p.U('uRS'), RS);
    const l1 = attr(p, 'A', B_WA, 4, 0, 0),
      l2 = attr(p, 'Cl', B_WC, 4, 0, 0);
    gl.drawArrays(gl.POINTS, 0, N_WB);
    gl.disableVertexAttribArray(l1);
    gl.disableVertexAttribArray(l2);
  }
  {
    const [x, y, s] = workScreen(2, L);
    p = P_RING;
    gl.useProgram(p);
    gl.uniform2f(p.U('uRes'), RW, RH);
    gl.uniform3f(p.U('uO'), x, y, OBJ[2] * U * s * (1 + hv[2] * .06));
    gl.uniform1f(p.U('uT'), t * .25);
    gl.uniform1f(p.U('uA'), Math.min(1, vis(2) * 1.4));
    gl.uniform1f(p.U('uRS'), RS);
    const l1 = attr(p, 'A', B_RG, 4, 0, 0);
    gl.drawArrays(gl.POINTS, 0, N_RG);
    gl.disableVertexAttribArray(l1);
  }
  target(F_G);
  gl.clear(gl.COLOR_BUFFER_BIT);
  p = P_FOG;
  gl.useProgram(p);
  gl.uniform2f(p.U('uRes'), F_G.t.w, F_G.t.h);
  gl.uniform1f(p.U('uRS'), RS * .5);
  gl.uniform1f(p.U('uT'), t);
  {
    const l1 = attr(p, 'A', B_FG, 4, 0, 0);
    for (let k = 0; k < 4; k++) {
      const [x, y, s] = workScreen(k, L);
      const g = WK[k].g;
      const vx = k == 1 ? 1 : 0;
      const a = (k == 1 ? .55 + .4 * hv[k] + .8 * (open == 1 ? e : 0) : .45 + .45 * hv[k] - (open == k ? .15 * e : 0)) * fadeO(k) * (PH ? .8 : 1) * (open == k ? 1 : EMP[k]) * (k == 2 ? 1.35 : 1);
      gl.uniform3f(p.U('uO'), x, y, NR[k] * s * (k == 1 ? .7 : k == 2 ? .85 : .62) * (1 + hv[k] * .08));
      {
        const m = k == 1 ? 1 : 1.3;
        gl.uniform3f(p.U('uCol'), g[0] * m, g[1] * m + (k == 1 ? .06 : 0), g[2] * m + (k == 1 ? .1 : 0));
      }
      gl.uniform1f(p.U('uA'), a);
      gl.uniform1f(p.U('uK'), k);
      gl.uniform1f(p.U('uVx'), vx);
      gl.uniform1f(p.U('uSpd'), k == 1 || k == 2 ? .25 : 1);
      gl.drawArrays(gl.POINTS, 0, N_FG);
    }
    gl.disableVertexAttribArray(l1);
  }
  gl.disable(gl.BLEND);
  target(F_A);
  p = P_COMP;
  gl.useProgram(p);
  bindT(p, 'SKY', T_SKY, 0);
  bindT(p, 'DEN', T_DEN, 1);
  bindT(p, 'NOI', T_NOI, 2);
  bindT(p, 'WKS', F_W.t, 3);
  bindT(p, 'FOG', F_G.t, 4);
  gl.uniform2f(p.U('uLC'), ...LC);
  gl.uniform2f(p.U('uLD'), ...LD);
  gl.uniform1f(p.U('uLL'), Math.hypot(W, H) * .55);
  gl.uniform2f(p.U('uVP'), c0.x, c0.y);
  gl.uniform1f(p.U('uFT'), 110);
  gl.uniform2f(p.U('uRes'), RW, RH);
  gl.uniform2f(p.U('uSz'), SZ[0], SZ[1]);
  gl.uniform2f(p.U('uOff'), OFF[0], OFF[1]);
  gl.uniform1f(p.U('uRS'), RS);
  gl.uniform1f(p.U('uH'), H);
  gl.uniform1f(p.U('uT'), t);
  gl.uniform1f(p.U('uU'), U);
  gl.uniform1f(p.U('uE'), e);
  gl.uniform1f(p.U('uAsp'), W / H);
  gl.uniform4f(p.U('uBand'), BA[0], BA[1], BD[0], BD[1]);
  gl.uniform1f(p.U('uBW'), BW);
  for (const [nm, m] of [['Mf', L.f], ['Mm', L.m], ['Mw', L.w], ['Mn', L.n]]) {
    const r = rows(m.inverse());
    gl.uniform3f(p.U(nm + '0'), ...r[0]);
    gl.uniform3f(p.U(nm + '1'), ...r[1]);
  }
  const T = TGT();
  const foc = open >= 0 ? [T[0], T[1]] : [W / 2, H * .48];
  gl.uniform2f(p.U('uFoc'), foc[0], foc[1]);
  {
    const ws = [0, 1, 2, 3].map(k => workScreen(k, L));
    gl.uniform2fv(p.U('uWC'), ws.flatMap(w => [w[0], w[1]]));
    gl.uniform1fv(p.U('uWR'), NR.map((v, k) => v * ws[k][2] * (1 + hv[k] * .08)));
  }
  gl.uniform1fv(p.U('uHV'), hv);
  gl.uniform1fv(p.U('uOP'), [0, 1, 2, 3].map(k => k == open ? e : 0));
  gl.uniform1fv(p.U('uEM'), EMP.map((v, k) => k == open ? Math.max(v, 1) : v));
  gl.uniform1fv(p.U('uWF'), [0, 1, 2, 3].map(fadeO));
  gl.uniform3fv(p.U('uWG'), WK.flatMap(w => w.g));
  quad(p);
  target(F_B1);
  p = P_BRT;
  gl.useProgram(p);
  bindT(p, 'A', F_A.t, 0);
  gl.uniform2f(p.U('uRes'), F_B1.t.w, F_B1.t.h);
  gl.uniform2f(p.U('uSrc'), RW, RH);
  quad(p);
  target(F_B2);
  p = P_BLR;
  gl.useProgram(p);
  bindT(p, 'A', F_B1.t, 0);
  gl.uniform2f(p.U('uRes'), F_B2.t.w, F_B2.t.h);
  gl.uniform2f(p.U('uDir'), 2.2, 0);
  quad(p);
  target(F_B1);
  bindT(p, 'A', F_B2.t, 0);
  gl.uniform2f(p.U('uDir'), 0, 1);
  quad(p);
  if (t > gl0 + glN) {
    gl0 = t;
    glN = 4 + Math.random() * 6;
    for (let i = 0; i < 3; i++) GB[i] = [Math.random() * RH, (1 + Math.random() * 3) * RS, (Math.random() - .5) * 44 * RS];
  }
  const TRn = window.TR;
  target(TRn > 0 ? F_P : null);
  p = P_POST;
  gl.useProgram(p);
  bindT(p, 'A', F_A.t, 0);
  bindT(p, 'B', F_B1.t, 1);
  gl.uniform2f(p.U('uRes'), RW, RH);
  gl.uniform2f(p.U('uFoc'), foc[0] * RS, RH - foc[1] * RS);
  gl.uniform1f(p.U('uBR'), (open >= 0 ? 7 + 6 * e : 7) * RS);
  gl.uniform1f(p.U('uR0'), open >= 0 ? .36 - .1 * e : .36);
  gl.uniform1f(p.U('uR1'), open >= 0 ? .9 - .35 * e : .9);
  gl.uniform1f(p.U('uT'), t);
  {
    const [x, y, s] = workScreen(0, L);
    gl.uniform4f(p.U('uPW'), x * RS, RH - y * RS, NR[0] * s * 2.3 * RS, open < 0 ? RS : 0);
  }
  gl.uniform4f(p.U('uLN'), ptr.x * RS, RH - ptr.y * RS, U * .16 * RS, SOL == 3 && ptr.on && open < 0 ? 1 : 0);
  gl.uniform1f(p.U('uGA'), t - gl0 < .16 && !STILL ? 1 : 0);
  gl.uniform3fv(p.U('uGB'), GB.flat());
  quad(p);
  if (TRn > 0) {
    target(null);
    p = P_TR;
    gl.useProgram(p);
    bindT(p, 'S', F_P.t, 0);
    gl.uniform2f(p.U('uRes'), RW, RH);
    let lx = G_LC[0],
      ly = G_LC[1];
    if (Math.abs(G_LD[1]) > .2) {
      const k = (H * .5 - ly) / G_LD[1];
      lx += G_LD[0] * k;
      ly = H * .5;
    } else {
      const k = (W * .5 - lx) / G_LD[0];
      ly += G_LD[1] * k;
      lx = W * .5;
    }
    gl.uniform2f(p.U('uC'), lx * RS, RH - ly * RS);
    gl.uniform2f(p.U('uC2'), window.PT[0] * W * RS, RH - H * .5 * RS);
    let dx = G_LD[0],
      dy = -G_LD[1];
    if (dy < 0) {
      dx = -dx;
      dy = -dy;
    }
    gl.uniform2f(p.U('uDir'), dx, dy);
    gl.uniform2f(p.U('uPt'), window.PT[0] * W * RS, RH - window.PT[1] * H * RS);
    gl.uniform1f(p.U('uP'), TRn);
    gl.uniform1f(p.U('uT'), t);
    gl.uniform1f(p.U('uRS'), RS);
    {
      const bt = Math.max(0, TRn - .64),
        brk = TRn < .64 ? 1 : Math.exp(-bt / .008),
        sp = Math.pow(Math.min(1, Math.max(0, (TRn - .03) / .59)), 1.6) * brk;
      SPH += dt * (.04 + 1.1 * sp);
    }
    gl.uniform1f(p.U('uSP'), SPH);
    quad(p);
  }
  tc.style.opacity = Math.max(0, 1 - TRn * 5);
  overlay(t, L, e);
  if (!STILL) {
    ftA = ftA * .95 + dt * 1000 * .05;
    ftN++;
    if (ftN > 120 && ftA > 30 && RS > .6) {
      RS *= .8;
      sizeTargets();
      ftN = 0;
    }
  }
  if (!STILL) window.requestAnimationFrame(frame);
}
let DARK = 0;
function txt(t, x, y, f, c, a, al = 'left', ls = 0, blur = 0) {
  X.font = f + FB;
  X.textAlign = al;
  X.letterSpacing = ls + 'px';
  if (DARK) {
    X.shadowColor = 'rgba(0,0,8,.9)';
    X.shadowBlur = 8;
  } else if (blur) {
    X.shadowColor = rgba(c, a);
    X.shadowBlur = blur;
  }
  X.fillStyle = rgba(c, a);
  X.fillText(t, x, y);
  X.shadowBlur = 0;
  X.letterSpacing = '0px';
}
function txtT(t, x, y, f, c, a, al, ls, blur) {
  const i = t.indexOf(GW);
  if (i < 0) return txt(t, x, y, f, c, a, al, ls, blur);
  X.font = f + FB;
  X.letterSpacing = ls + 'px';
  const pre = t.slice(0, i),
    post = t.slice(i + GW.length),
    wp = X.measureText(pre).width,
    wm = X.measureText(GW).width,
    wt = X.measureText(t).width;
  X.letterSpacing = '0px';
  const x0 = al == 'left' ? x : al == 'right' ? x - wt : x - wt / 2,
    fs = parseFloat(f.match(/(\d+(\.\d+)?)px/)[1]),
    xm = x0 + wp;
  txt(pre, x0, y, f, c, a, 'left', ls, blur);
  txt(post, xm + wm, y, f, c, a, 'left', ls, blur);
  X.save();
  X.font = f + FB;
  X.letterSpacing = ls + 'px';
  X.textAlign = 'left';
  X.fillStyle = '#000';
  X.shadowColor = rgba(c, a * .55);
  X.shadowBlur = fs * .32 * X.getTransform().a;
  X.shadowOffsetX = 1e4 * X.getTransform().a;
  X.fillText(GW, xm - 1e4, y);
  const sd = Math.floor(TT * 7),
    hh = j => {
      const v = Math.sin(sd * 12.9898 + j * 78.233) * 43758.5453;
      return v - Math.floor(v);
    };
  for (let j = 0; j < 4; j++) {
    const y0 = y - fs * .85 + hh(j) * fs * .9,
      h = fs * (.08 + .16 * hh(j + 9));
    X.save();
    X.beginPath();
    X.rect(xm - fs * .3, y0, wm + fs * .6, h);
    X.clip();
    X.shadowColor = rgba(c, a * .4);
    X.shadowBlur = fs * .06;
    X.fillText(GW, xm - 1e4 + (hh(j + 3) - .5) * fs * .9, y);
    X.restore();
  }
  X.shadowBlur = 0;
  X.shadowOffsetX = 0;
  for (let j = 0; j < 5; j++) {
    X.fillStyle = rgba(j % 2 ? c : [200, 215, 240], a * .12 * hh(j + 20));
    X.fillRect(xm + hh(j + 30) * wm, y - fs * .8 + hh(j + 40) * fs * .8, fs * (.2 + .8 * hh(j + 50)), Math.max(1, fs * .05));
  }
  X.letterSpacing = '0px';
  X.restore();
}
function header(a) {
  return;
  txt('COMING TO LIGHT', W / 2, PH ? H * .05 + 40 : H * .05 + 50, `200 ${PH ? 34 : 48}px BS`, [236, 242, 255], .9 * a, 'center', PH ? 8 : 13, 18);
}
const LBD = [[-.2, -.98, 1.], [.6, -.8, .98], [-.75, -.66, .95], [-.93, -.37, .62]];
const SX = PH ? 24 : Math.min(96, Math.max(64, W * .06));
function bed(cx, cy, w, h) {
  const g = X.createRadialGradient(0, 0, 0, 0, 0, 1);
  g.addColorStop(0, 'rgba(2,3,9,.62)');
  g.addColorStop(.55, 'rgba(2,3,9,.38)');
  g.addColorStop(1, 'rgba(2,3,9,0)');
  X.save();
  X.translate(cx, cy);
  X.scale(w, h);
  X.fillStyle = g;
  X.beginPath();
  X.arc(0, 0, 1, 0, 6.2832);
  X.fill();
  X.restore();
}
function pin(x, y, c, strong) {
  const hs = strong * strong * (3 - 2 * strong),
    M = (p, q) => p + (q - p) * hs;
  X.fillStyle = 'rgba(245,250,255,.95)';
  X.shadowColor = rgba(c, .9);
  X.shadowBlur = 6;
  X.beginPath();
  X.arc(x, y, 2.2, 0, 6.2832);
  X.fill();
  X.shadowBlur = 0;
  X.strokeStyle = 'rgba(235,242,255,' + M(.5, .75) + ')';
  X.lineWidth = .8;
  X.beginPath();
  X.arc(x, y, 6, 0, 6.2832);
  X.stroke();
}
const LITEU = (() => {
  try {
    return new URLSearchParams(window.location.search).has('lite') || window.top.__blTier === 'lite';
  } catch (e) {
    return false;
  }
})();
const LBOX = [];
function nudge(x0, x1, y0, y1, d) {
  let dy = 0;
  for (let n = 0; n < 8; n++) {
    let h = null;
    for (const b of LBOX) if (x0 < b[2] && x1 > b[0] && y0 + dy < b[3] && y1 + dy > b[1]) {
      h = b;
      break;
    }
    if (!h) break;
    dy = d > 0 ? h[3] - y0 + 6 : h[1] - y1 - 6;
  }
  LBOX.push([x0, y0 + dy, x1, y1 + dy]);
  return dy;
}
function label(k, x, y, s, a, strong) {
  const hs = strong * strong * (3 - 2 * strong),
    M = (p, q) => p + (q - p) * hs;
  const w = WK[k];
  const st = k == 0 ? ZH ? "PC 앱" : "DESKTOP APP" : w.st;
  X.save();
  X.globalAlpha = a;
  DARK = 1;
  if (PH && LITEU) {
    const sc = Math.min(W, H) >= 700 ? 1.35 : 1,
      or = OBJ[k] * U * s,
      f1 = Math.round(9 * sc),
      f3 = Math.round(8 * sc);
    let f2 = Math.round(15 * sc);
    X.font = '500 ' + f2 + 'px BS' + FB;
    X.letterSpacing = 2 * sc + 'px';
    let tw = X.measureText(w.ti).width;
    X.font = '400 ' + f3 + 'px JB' + FB;
    tw = Math.max(tw, X.measureText(st).width);
    X.letterSpacing = '0px';
    const maxW = W * .44;
    if (tw > maxW) {
      f2 = Math.max(11, Math.floor(f2 * maxW / tw));
      tw = maxW;
    }
    const r1 = 12 * sc,
      r2 = r1 + (f2 + 3),
      r3 = r2 + 14 * sc,
      gap = 5 * sc,
      ln = 14 * sc;
    const cx0 = Math.max(SX + tw / 2, Math.min(W - SX - tw / 2, x));
    let cx = cx0;
    const place = (d, dx, ex) => {
      const c = Math.max(SX + tw / 2, Math.min(W - SX - tw / 2, cx0 + dx)),
        y0 = d ? y + or + gap : y - or - gap,
        y1 = d ? y0 + ln + ex : y0 - ln - ex,
        yy = d ? y1 + r1 : y1 - r3 - 6 * sc + r1;
      return {
        d,
        c,
        y0,
        y1,
        yy,
        b: [c - tw / 2 - 6, Math.min(y0, yy - r1) - 4, c + tw / 2 + 6, Math.max(y0, yy + r3 - r1) + 6]
      };
    };
    const OWN = [x - or * .85, y - or * .85, x + or * .85, y + or * .85],
      ov = q => [...LBOX, OWN].reduce((m, b) => m + Math.max(0, Math.min(q.b[2], b[2]) - Math.max(q.b[0], b[0])) * Math.max(0, Math.min(q.b[3], b[3]) - Math.max(q.b[1], b[1])), 0),
      fits = q => q.b[1] > 70 && q.b[3] < H - 130 * sc;
    const side = r => {
      const x0 = r ? x + or + gap : x - or - gap,
        x1 = r ? x0 + ln : x0 - ln,
        c = Math.max(SX + tw / 2, Math.min(W - SX - tw / 2, r ? x1 + 6 + tw / 2 : x1 - 6 - tw / 2)),
        yy = y - (r3 - r1) / 2 + r1 * .35;
      return {
        d: true,
        c,
        y0: y,
        y1: y,
        yy,
        sx: [x0, x1],
        b: [c - tw / 2 - 6, yy - r1 - 4, c + tw / 2 + 6, yy + r3 - r1 + 6]
      };
    };
    const sh = tw * .55,
      C = [place(true, 0, 0), place(false, 0, 0), side(true), side(false)];
    for (const ex of [0, 22 * sc, 44 * sc]) for (const dx of [0, -sh, sh]) for (const d of [true, false]) C.push(place(d, dx, ex));
    let P = C.find(q => fits(q) && ov(q) === 0) || C.filter(fits).sort((a, b) => ov(a) - ov(b))[0] || C[0];
    LBOX.push(P.b);
    cx = P.c;
    const {
        y0,
        y1,
        yy
      } = P,
      SL = P.sx;
    bed(cx, yy + (r3 - r1) * .5 - 2 * sc, tw * .6 + 26 * sc, (r3 + 14) * sc * .62);
    pin(x, y, w.c, strong);
    X.strokeStyle = rgba(w.c, .6);
    X.lineWidth = .8;
    X.beginPath();
    if (SL) {
      X.moveTo(SL[0], y);
      X.lineTo(SL[1], y);
    } else {
      X.moveTo(x, y0);
      X.lineTo(Math.abs(cx - x) < tw / 2 ? x : cx, y1);
    }
    X.stroke();
    txt(w.id, cx, yy, '400 ' + f1 + 'px JB', w.c, .8, 'center', 3 * sc);
    txtT(w.ti, cx, yy + (r2 - r1), '500 ' + f2 + 'px BS', [235, 240, 255], .9, 'center', 2 * sc);
    txt(st, cx, yy + (r3 - r1), '400 ' + f3 + 'px JB', k == 0 ? [240, 165, 100] : w.c, .75, 'center', 2 * sc);
  } else if (PH && PL != 'b') {
    const up = k == 3 || y + OBJ[k] * U * s + 50 > H - 170;
    let yy = up ? y - OBJ[k] * U * s - 32 : y + OBJ[k] * U * s + 10;
    let cx = x;
    X.font = '500 15px BS';
    X.letterSpacing = '2px';
    const tw = Math.max(X.measureText(w.ti).width, 140) / 2;
    X.letterSpacing = '0px';
    cx = Math.max(SX + tw, Math.min(W - SX - tw, cx));
    const sa = PL == 'a' ? LAY[k][0] < .5 ? 'left' : 'right' : 'center';
    if (sa != 'center') cx = sa == 'left' ? SX + tw : W - SX - tw;
    const tx = sa == 'left' ? SX : sa == 'right' ? W - SX : cx;
    yy += nudge(cx - tw, cx + tw, yy - 12, yy + 36, up ? -1 : 1);
    bed(cx, yy + 14, tw * 1.15 + 26, 30);
    pin(x, y, w.c, strong);
    X.strokeStyle = rgba(w.c, .45);
    X.lineWidth = .7;
    X.beginPath();
    const lW = () => {
      X.font = '500 15px BS';
      X.letterSpacing = '2px';
      const a = X.measureText(w.ti).width;
      X.font = '400 9px JB';
      X.letterSpacing = '3px';
      const b = X.measureText(w.id).width;
      X.font = '400 8px JB';
      X.letterSpacing = '2px';
      const c = X.measureText(st).width;
      X.letterSpacing = '0px';
      return [a, b, c];
    };
    const [tiW, idW, stW] = lW(),
      L0 = sa == 'left' ? tx : tx - tiW,
      R0 = sa == 'left' ? tx + tiW : tx,
      idE = sa == 'left' ? tx + idW + 5 : tx - idW - 5,
      sL = sa == 'left' ? tx : tx - stW,
      sR = sa == 'left' ? tx + stW : tx;
    X.moveTo(x, up ? y - 7 : y + 7);
    if (!up) {
      if (sa == 'left' ? x > idE : x < idE) {
        X.lineTo(x, yy - 3);
        X.lineTo(idE, yy - 3);
      } else X.lineTo(x, yy - 11);
    } else if (x >= L0 - 3 && x <= R0 + 3) {
      X.lineTo(x, x >= sL - 3 && x <= sR + 3 ? yy + 38 : yy + 24);
    } else {
      X.lineTo(x, yy - 3);
      X.lineTo(idE, yy - 3);
    }
    X.stroke();
    txt(w.id, tx, yy, '400 9px JB', w.c, .75, sa, 3);
    txtT(w.ti, tx, yy + 17, '500 15px BS', [235, 240, 255], .85, sa, 2);
    txt(st, tx, yy + 31, '400 8px JB', k == 0 ? [240, 165, 100] : w.c, .7, sa, 2);
  } else if (!PH && SOL != 2) {
    const [dx, dy, f] = LBD[k];
    const rr = NR[k] * s * f * .78;
    const side = dx < 0 ? -1 : 1;
    let lx = x + dx * rr,
      ly = y + dy * rr,
      tx = lx + side * 22;
    const al = side > 0 ? 'left' : 'right';
    let ox = tx + side * 6;
    const fs = M(15, 20);
    X.font = `500 ${fs}px BS`;
    X.letterSpacing = '2.5px';
    let tw = X.measureText(w.ti).width;
    X.font = '400 9px JB';
    X.letterSpacing = '2px';
    tw = Math.max(tw, X.measureText(st).width);
    X.letterSpacing = '0px';
    if (al == 'left' && ox + tw > W - SX) ox = W - SX - tw;
    if (al == 'right' && ox - tw < SX) ox = SX + tw;
    ly += nudge(al == 'left' ? ox : ox - tw, al == 'left' ? ox + tw : ox, ly - 24, ly + 28, dy < 0 ? -1 : 1);
    bed(ox + side * tw / 2, ly + 4, tw * .72 + 34, 34);
    pin(x, y, w.c, strong);
    X.strokeStyle = rgba(w.c, M(.45, .75));
    X.lineWidth = .75;
    X.beginPath();
    X.moveTo(x + dx * 8, y + dy * 8);
    X.lineTo(lx, ly);
    X.lineTo(tx, ly);
    X.stroke();
    txt(w.id, ox, ly - 12, '400 10px JB', w.c, M(.65, .9), al, 3);
    txtT(w.ti, ox, ly + 6, `500 ${fs}px BS`, [235, 240, 255], M(.85, .97), al, 2.5);
    txt(st, ox, ly + 22, '400 9px JB', k == 0 ? [240, 165, 100] : w.c, M(.65, .85), al, 2);
  } else {
    const side = PH ? k % 2 ? -1 : 1 : LAY[k][0] < .5 ? -1 : 1;
    const rr = NR[k] * s * .28;
    let lx = x + side * rr,
      ly = y - rr * .5,
      tx = lx + side * 20;
    const al = side > 0 ? 'left' : 'right';
    let ox = tx + side * 6;
    const fs = M(15, 20);
    X.font = `500 ${fs}px BS`;
    X.letterSpacing = '2.5px';
    let tw = X.measureText(w.ti).width;
    X.font = '400 9px JB';
    X.letterSpacing = '2px';
    tw = Math.max(tw, X.measureText(st).width);
    X.letterSpacing = '0px';
    if (al == 'left' && ox + tw > W - 16) ox = W - 16 - tw;
    if (al == 'right' && ox - tw < 16) ox = 16 + tw;
    ly += nudge(al == 'left' ? ox : ox - tw, al == 'left' ? ox + tw : ox, ly - 24, ly + 28, ly > H * .5 ? -1 : 1);
    X.strokeStyle = rgba(w.c, M(.32, .7));
    X.lineWidth = .7;
    X.beginPath();
    X.moveTo(x + side * rr * .4, y - rr * .25);
    X.lineTo(lx, ly);
    X.lineTo(tx, ly);
    X.stroke();
    txt(w.id, ox, ly - 12, '400 10px JB', w.c, M(.6, .9), al, 3);
    txtT(w.ti, ox, ly + 6, `500 ${fs}px BS`, [235, 240, 255], M(.75, .95), al, 2.5);
    txt(st, ox, ly + 22, '400 9px JB', k == 0 ? [240, 165, 100] : w.c, M(.6, .85), al, 2);
  }
  DARK = 0;
  X.restore();
}
function constellation(k, x, y, sz, mx, my) {
  const c = WK[k].c;
  sd = 5 + k;
  const pts = [];
  for (let i = 0; i < 7; i++) {
    const a = R() * 6.28,
      r = sz * (.55 + R() * .5);
    pts.push([x + Math.cos(a) * r, y + Math.sin(a) * r * .8]);
  }
  X.save();
  X.globalCompositeOperation = 'lighter';
  X.setLineDash([2, 4]);
  X.lineWidth = .8;
  for (let i = 0; i < pts.length; i++) {
    const p = pts[i],
      q = pts[(i + 2) % pts.length];
    X.strokeStyle = rgba(c, .4);
    X.beginPath();
    X.moveTo(p[0], p[1]);
    X.lineTo(x, y);
    X.stroke();
    X.strokeStyle = rgba(c, .2);
    X.beginPath();
    X.moveTo(p[0], p[1]);
    X.lineTo(q[0], q[1]);
    X.stroke();
  }
  X.setLineDash([]);
  for (const p of pts) {
    X.fillStyle = 'rgba(230,245,255,.9)';
    X.fillRect(p[0] - 1.5, p[1] - 1.5, 3, 3);
    txt((R() * 90 + 10).toFixed(1), p[0] + 6, p[1] - 5, '400 8px JB', c, .55);
  }
  X.strokeStyle = rgba(c, .55);
  X.setLineDash([1, 3]);
  X.beginPath();
  X.moveTo(mx, my);
  X.lineTo(pts[0][0], pts[0][1]);
  X.stroke();
  X.setLineDash([]);
  X.strokeStyle = 'rgba(255,255,255,.8)';
  X.lineWidth = 1;
  X.beginPath();
  X.arc(mx, my, 9, 0, 6.283);
  X.stroke();
  X.fillStyle = '#fff';
  X.fillRect(mx - 1, my - 1, 2, 2);
  X.restore();
}
function hud01(x, y, r, a) {
  const c = [120, 235, 210];
  const L = [[ZH ? "표본 그대로" : "SAMPLE FOR SAMPLE", 1.35, -.95], ['G2 | 20', .95, -1.25], ['B4', -1.3, -1.05], ['F 2.4k · 48k', -1.45, .95], [ZH ? "파일 → 재생기 → 장치" : "FILE → PLAYER → DEVICE", .75, 1.2]];
  X.font = '400 8px JB';
  for (const [s, dx, dy] of L) {
    const w = X.measureText(s).width + s.length * 2;
    let xx = x + dx * r;
    if (dx < 0) xx = Math.max(xx, w + 8);else xx = Math.min(xx, W - w - 8);
    txt(s, xx, y + dy * r, '400 8px JB', c, a * .55, dx < 0 ? 'right' : 'left', 2);
  }
}
function infoPanel(k, x, y, big) {
  const w = WK[k];
  txt(w.id, x, y, '400 12px JB', w.c, .8, 'left', 4);
  txtT(w.ti, x, y + 46, `500 ${big}px BS`, [240, 244, 255], .96, 'left', 4, 16);
  const lines = PH ? INFO[k].p : INFO[k].d;
  const lh = PH ? 20 : 22,
    fs = PH ? 14 : 15,
    dy = (lines.length - 2) * lh;
  lines.forEach((l, i) => txt(l, x, y + 80 + i * lh, `300 ${fs}px IN`, [205, 212, 228], .78, 'left'));
  y += dy;
  if (k == 0) {
    txt(ZH ? "PC 앱에서" : "IN THE DESKTOP APP", x, y + 142, '500 11px JB', [240, 165, 100], .95, 'left', 3);
    txt(ZH ? "설정의 출력에서 켭니다" : "Turn it on under Output in Settings", x, y + 164, '300 14px IN', [220, 226, 240], .8, 'left');
  } else txt(w.st, x, y + 142, '500 11px JB', w.c, .9, 'left', 3);
}
function comet(x, y, len, ang, a, c) {
  X.save();
  X.globalCompositeOperation = 'lighter';
  const dx = Math.cos(ang),
    dy = Math.sin(ang),
    nx = -dy,
    ny = dx;
  for (let f = 0; f < 5; f++) {
    const off = (f - 2) * len * .006,
      spr = (f - 2) * .012;
    const ex = x - dx * len + nx * len * spr,
      ey = y - dy * len + ny * len * spr;
    const g = X.createLinearGradient(x, y, ex, ey);
    const cc = [[255, 140, 200], [255, 220, 140], [230, 240, 255], [140, 230, 255], [170, 150, 255]][f];
    g.addColorStop(0, rgba(cc, a * (f == 2 ? 1 : .55)));
    g.addColorStop(.25, rgba(cc, a * .3));
    g.addColorStop(1, rgba(cc, 0));
    X.strokeStyle = g;
    X.lineWidth = f == 2 ? 1.2 : .6;
    X.beginPath();
    X.moveTo(x + nx * off * .2, y + ny * off * .2);
    X.quadraticCurveTo(x - dx * len * .5 + nx * off, y - dy * len * .5 + ny * off, ex, ey);
    X.stroke();
  }
  const h = X.createRadialGradient(x, y, 0, x, y, 6);
  h.addColorStop(0, rgba([240, 250, 255], a));
  h.addColorStop(1, rgba(c, 0));
  X.fillStyle = h;
  X.fillRect(x - 6, y - 6, 12, 12);
  X.restore();
}
const CMT = [];
let nextC = 2;
function comets(t, a) {
  if (t > nextC && !STILL) {
    const near = false;
    CMT.push({
      t0: t,
      x: W * (.15 + Math.random() * .75),
      y: H * (.06 + Math.random() * .35),
      ang: Math.PI * (.72 + Math.random() * .16),
      len: U * (.025 + Math.random() * .035),
      a: .18,
      dur: 1.3,
      c: [200, 220, 255],
      sp: U * .035
    });
    nextC = t + 1.1 + Math.random() * 2.2;
  }
  for (let i = CMT.length - 1; i >= 0; i--) {
    const c = CMT[i],
      u = (t - c.t0) / c.dur;
    if (u > 1) {
      CMT.splice(i, 1);
      continue;
    }
    const f = Math.sin(Math.PI * u);
    const d = u * c.sp;
    comet(c.x + Math.cos(c.ang) * d, c.y + Math.sin(c.ang) * d, c.len * (.5 + .5 * u), c.ang, c.a * f * a, c.c);
  }
}
function orbitLine(a) {
  X.save();
  X.globalCompositeOperation = 'lighter';
  const cx = W * .5,
    cy = H * .54,
    rx = W * .35,
    ry = H * .17;
  for (let i = 0; i < 240; i++) {
    const t0 = i / 240 * 6.2832,
      t1 = (i + 1) / 240 * 6.2832;
    const d = .5 + .5 * Math.sin(t0);
    X.strokeStyle = `hsla(${(i * 1.5 + TT * 8) % 360},70%,75%,${a * (.05 + .3 * d * d)})`;
    X.lineWidth = .6 + 1.1 * d;
    X.beginPath();
    X.moveTo(cx + Math.cos(t0) * rx, cy + Math.sin(t0) * ry);
    X.lineTo(cx + Math.cos(t1) * rx, cy + Math.sin(t1) * ry);
    X.stroke();
  }
  X.restore();
}
function overlay(t, L, e) {
  X.clearRect(0, 0, W, H);
  document.body.classList.toggle('bl-open', open >= 0);
  const a = 1 - Math.min(1, e * 2.5);
  if (SOL == 2 && !PH && a > 0) orbitLine(a);
  if (a > 0) {
    comets(t, a);
    header(a);
    LBOX.length = 0;
    for (let k = 0; k < 4; k++) {
      const [x, y, s] = workScreen(k, L);
      label(k, x, y, s, a * (.75 + .25 * hv[k]), hv[k]);
    }
  }
  if (open >= 0 && e > .5) {
    const b = Math.min(1, (e - .5) / .4);
    X.save();
    X.globalAlpha = b;
    if (open == 0) {
      const [x, y, s] = workScreen(0, L);
      hud01(x, y, OBJ[0] * U * s, 1);
    }
    if (PH) infoPanel(open, 24, H * .56, 30);else infoPanel(open, W * .57, H * .36, 44);
    txt(ZH ? "← 눌러서 돌아가기" : PH ? '← TAP TO RETURN' : '← CLICK TO RETURN', PH ? 24 : W * .57, PH ? H * .56 - 40 : H * .36 - 46, '400 10px JB', [150, 165, 190], .65, 'left', 4);
    X.restore();
  }
}
function setPtr(ev) {
  ptr.x = ev.clientX;
  ptr.y = ev.clientY;
  ptr.on = true;
  ptr.sx = ptr.x / W;
  ptr.sy = ptr.y / H;
}
cv.addEventListener('pointermove', setPtr);
cv.addEventListener('pointerleave', () => {
  ptr.on = false;
});
cv.addEventListener('pointerdown', ev => {
  setPtr(ev);
  if (open >= 0) {
    if (openP > .6) openDir = -1;
    return;
  }
  const L = layers(TT, 0);
  let b = -1,
    bd = 1e9;
  for (let k = 0; k < 4; k++) {
    const [x, y, s] = workScreen(k, L);
    const d = Math.hypot(ptr.x - x, ptr.y - y);
    if (d < NR[k] * (PH ? 1 : .85) * s && d < bd) {
      bd = d;
      b = k;
    }
  }
  if (b >= 0) {
    open = b;
    openDir = 1;
    openP = 0;
    hov = -1;
  }
});
if (PH) cv.addEventListener('pointerup', () => {
  ptr.on = false;
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape' && open >= 0) openDir = -1;
});
let rz;
window.addEventListener('resize', () => {
  window.clearTimeout(rz);
  rz = window.setTimeout(() => {
    if (Math.abs(window.innerWidth - W) > 40 || Math.abs(window.innerHeight - H) > 120) window.location.reload();
  }, 400);
});
if (PH && Q.get('pls')) {
  const n = document.getElementById('pls');
  for (const k of 'abc') {
    const a = document.createElement('a');
    a.href = '?pl=' + k;
    a.textContent = k.toUpperCase();
    if (k == PL) a.className = 'on';
    n.appendChild(a);
  }
}
const load = n => new Promise(r => {
  const i = new Image();
  i.onload = () => {
    CARIMG = i;
    r();
  };
  i.onerror = r;
  i.src = window.__u('@@/U/' + n + '.png');
});
P_NOI = prog(VQ, FS_NOI);
P_SKY = prog(VQ, FS_SKY);
P_DEN = prog(VQ, FS_DEN);
P_COMP = prog(VQ, FS_COMP);
P_BRT = prog(VQ, FS_BRT);
P_BLR = prog(VQ, FS_BLR);
P_POST = prog(VQ, FS_POST);
P_TR = prog(VQ, FS_TR);
P_ST = prog(VS_ST, FS_PT);
P_WARP = prog(VS_WARP, FS_BOK);
P_ST2 = prog(VS_ST2, FS_PT);
P_FOG = prog(VS_FOG, FS_PT);
P_CAR = prog(VS_CAR, FS_PT);
P_WAVE = prog(VS_WAVE, FS_VST);
P_RING = prog(VS_RING, FS_PT);
P_BLD = prog(VS_BLD, FS_PT);
P_NOISE = prog(VS_NOISE, FS_HST);
P_FL = prog(VS_FL, FS_FL);
P_DOME = prog(VS_DOME, FS_PT);
P_CUBE = prog(VS_CUBE, FS_PT);
P_WEB = prog(VS_WEB, FS_PT);
Promise.all(['w3'].map(load)).then(() => Promise.all(['10px BS', '10px IN', '10px JB'].map(f => document.fonts.load(f)))).then(() => {
  bake();
  sizeTargets();
  buildParticles();
  ready = true;
  document.title = 'done';
  if (window.BoliUI && !Q.has('noui')) {
    window.ui = window.BoliUI.mount({
      act: 5,
      title: '',
      prompt: 'start',
      onPrompt: () => {}
    });
    if (!STILL) window.ui.enter();else window.ui.showPrompt();
  }
  if (STILL) window.__step(Q.has('t') ? +Q.get('t') : 6);
});
if (!STILL) window.requestAnimationFrame(frame);
window.__step = (t, st = {}) => {
  Object.assign(ptr, st.ptr || {});
  if (st.ptr) {
    ps.x = ptr.sx;
    ps.y = ptr.sy;
  }
  if ('open' in st) {
    open = st.open;
    openP = st.openP || 0;
    openDir = 0;
  }
  if (st.hv) hv = st.hv.slice();
  if ('hov' in st) hov = st.hov;
  last = t0 + t * 1000 - 16;
  frame(t0 + t * 1000);
};
window.__def({ shd: () => shd, prog: () => prog, tex: () => tex, imgTex: () => imgTex, fbo: () => fbo, target: () => target, bindT: () => bindT, quad: () => quad, bakeCommon: () => bakeCommon, bake: () => bake, sizeTargets: () => sizeTargets, buildParticles: () => buildParticles, attr: () => attr, camM: () => camM, zoomFor: () => zoomFor, layers: () => layers, workScreen: () => workScreen, frame: () => frame, txt: () => txt, txtT: () => txtT, header: () => header, bed: () => bed, pin: () => pin, nudge: () => nudge, label: () => label, constellation: () => constellation, hud01: () => hud01, infoPanel: () => infoPanel, comet: () => comet, comets: () => comets, orbitLine: () => orbitLine, overlay: () => overlay, setPtr: () => setPtr });
  },
});
