GaonEvent.page("shell", {
  uses: ["kit/ui","sound"],
  flip: false,
  lang: "en",
  htmlClass: "m-loading",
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


:root{color-scheme:dark}
html,body{margin:0;height:100%;background:#000;overflow:hidden;overscroll-behavior:none}
#stage{position:fixed;inset:0;background:#000}
#stage iframe{position:absolute;inset:0;width:100%;height:100%;border:0;display:block;background:#000;opacity:0;visibility:hidden;transition:opacity .7s ease}
#stage iframe.on{opacity:1;visibility:visible}
#wideEdge{display:none}
@media (min-aspect-ratio:2/1) and (min-width:1000px){:root{--fl:calc(50vw - 100vh);--hw:100vh}
 #stage iframe{left:var(--fl);right:auto;width:200vh}
 #seaG{left:var(--fl);width:200vh}
 #bl-ui{left:var(--fl);right:auto;width:200vh}
 #wideEdge{display:block;position:fixed;inset:0;z-index:39;pointer-events:none;background:linear-gradient(90deg,#000 var(--fl),transparent calc(var(--fl) + 9vh),transparent calc(100vw - var(--fl) - 9vh),#000 calc(100vw - var(--fl)))}}
#wideEdge{display:none}
@media (min-aspect-ratio:2/1) and (min-width:1000px){:root{--fl:calc(50vw - 100vh);--hw:100vh}
 #stage iframe{left:var(--fl);right:auto;width:200vh}
 #bl-ui{left:var(--fl);right:auto;width:200vh}
 #wideEdge{display:block;position:fixed;inset:0;z-index:39;pointer-events:none;background:linear-gradient(90deg,#000 var(--fl),transparent calc(var(--fl) + 9vh),transparent calc(100vw - var(--fl) - 9vh),#000 calc(100vw - var(--fl)))}}
#veil{position:fixed;inset:0;background:#000;opacity:0;pointer-events:none;transition:opacity .45s ease;z-index:40}
#veil.on{opacity:1}

#bl-ui{transition:opacity 1.4s}
#bl-ui .bl-center,#bl-ui .bl-mf{display:none!important}
#bl-ui .bl-prompt{bottom:64px;padding:9px 18px 7px;font-size:10.5px}
#bl-ui.ph .bl-prompt{bottom:84px;width:auto;white-space:nowrap}
@media (min-width:600px) and (max-width:1120px){#bl-ui .bl-prompt{bottom:112px}#mfl{bottom:176px!important}}
#bl-ui .bl-prompt.pre,#bl-ui .bl-prompt.rest{opacity:1}

#bl-ui .bl-prompt{background:rgba(10,12,16,.34);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border-radius:3px;transition:opacity 1.6s ease,background .3s}
#bl-ui .bl-prompt:hover{background:rgba(40,46,58,.5)}

#bl-ui .bl-prompt.bx{left:50%;right:auto;transform:translateX(-50%);bottom:66px;padding:8px 14px 7px 12px;background:none!important;border:0;border-radius:0;
 -webkit-backdrop-filter:none;backdrop-filter:none;box-shadow:none;width:auto;white-space:nowrap;line-height:1;transition:opacity .8s ease}
#bl-ui .bl-prompt.bx svg{display:none}
#bl-ui .bl-prompt.bx:before,#bl-ui .bl-prompt.bx:after{width:7px;height:7px;border-color:rgba(255,255,255,.55)}
#bl-ui .bl-prompt.bx .bl-pt{display:block}
#bl-ui .bl-prompt.bx .tx{display:inline-grid;grid-auto-rows:auto;gap:5px}

#bl-ui .bl-prompt.bx .c,#bl-ui .bl-prompt.bx .o{display:flex;justify-content:space-between;letter-spacing:0!important}
#bl-ui .bl-prompt.bx .c i,#bl-ui .bl-prompt.bx .o i{font-style:normal}

@keyframes pBr{0%,100%{opacity:.82;filter:drop-shadow(0 0 2px rgba(220,240,255,.35))}50%{opacity:1;filter:drop-shadow(0 0 7px rgba(220,240,255,.9))}}
#bl-ui .bl-prompt.bx .tx{animation:pBr 3.6s ease-in-out infinite}
#bl-ui .bl-prompt.bx.fl .tx{animation:none;opacity:.35;filter:none;transition:none}
#bl-ui .bl-prompt.bx .tx{transition:opacity 1.2s ease}
#bl-ui .bl-prompt.bx .c,#bl-ui .bl-prompt.bx .o{transition:text-shadow 1.6s ease,color 1.6s ease}
#bl-ui .bl-prompt.bx .c{font:400 11px/1 'JetBrains Mono','GAON Event Sans',monospace;letter-spacing:.3em;color:rgba(255,255,255,.88);text-shadow:0 0 6px rgba(0,0,0,.9)}
#bl-ui .bl-prompt.bx .o{font:300 8px/1 'JetBrains Mono','GAON Event Sans',monospace;letter-spacing:.14em;color:rgba(233,237,243,.5);text-transform:none}
#bl-ui.ko .bl-prompt.bx .c{font:400 11px/1 'GAON Event Sans',sans-serif;letter-spacing:.3em}
#bl-ui .bl-prompt.bx:hover .c{color:#fff}

#bl-ui.ph .bl-prompt.bx{left:auto;right:12px;transform:none;bottom:44px;width:auto;padding:7px 12px 6px 10px}
#bl-ui.ph .bl-inputs,#bl-ui.ph .bl-inputs div{max-width:calc(100vw - 150px)!important}

#bl-ui.ph .bl-inputs div{transition:opacity .45s ease!important}
#bl-ui.ph .bl-inputs div.cur{transition:opacity .7s ease .5s!important}
html.m-tr #bl-ui .bl-prompt{opacity:0!important;pointer-events:none!important}

#bl-ui .bl-prompt.bx{bottom:112px}
#bl-ui.ph .bl-prompt.bx{bottom:96px}
#bl-ui .bl-prompt.bx .ar{position:absolute;left:50%;top:calc(100% + 6px);width:10px;height:14px;margin-left:-5px;pointer-events:none;animation:pAd 2.4s ease-in-out infinite}
#bl-ui .bl-prompt.bx .ar{display:block;font-style:normal;filter:drop-shadow(0 0 3px rgba(200,230,255,.7))}
#bl-ui .bl-prompt.bx .ar:before{content:'';position:absolute;left:4.5px;top:0;width:1px;height:13px;background:rgba(235,242,255,.85)}
#bl-ui .bl-prompt.bx .ar:after{content:'';position:absolute;left:1.6px;bottom:1px;width:6px;height:6px;border:solid rgba(235,242,255,.85);border-width:0 1px 1px 0;transform:rotate(45deg)}
#bl-ui .bl-prompt.bx.up .ar:after{bottom:auto;top:1px;transform:rotate(-135deg)}
#bl-ui .bl-prompt.bx.up .ar{top:auto;bottom:calc(100% + 6px);animation-name:pAu}
@keyframes pAd{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(3px);opacity:1}}
@keyframes pAu{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(-3px);opacity:1}}
#bl-ui .bl-prompt.bx.up{top:94px;bottom:auto!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;transition:opacity .8s ease}

#bl-ui.ph .bl-prompt.bx.up{top:50px;padding:8px 18px;width:auto}
#bl-ui.ph .bl-prompt.bx.up .tx,#bl-ui.ph .bl-prompt.bx.up:before,#bl-ui.ph .bl-prompt.bx.up:after{display:none!important}
#bl-ui.ph .bl-prompt.bx.up .ar{position:relative;top:auto;bottom:auto;left:auto;margin:0;width:10px;height:14px}

#bl-ui .bl-ruler.loop{opacity:1!important;--faint:rgba(233,237,243,.62);width:clamp(220px,calc(100vw - 720px),440px)}
#bl-ui .bl-ruler.loop .bl-t{text-shadow:0 0 8px rgba(0,0,0,.9)}
#bl-ui .bl-ruler.loop:before{opacity:1;filter:brightness(1.6)}
#bl-ui .bl-ruler.loop .bl-rcur{box-shadow:0 0 10px rgba(220,240,255,.9),0 0 22px rgba(160,220,255,.5)}
#bl-ui.ph .bl-ruler.loop{width:calc(100vw - 40px)}
#bl-ui .bl-inputs,#bl-ui .bl-probe{opacity:.45}
#bl-ui.ph .bl-inputs{bottom:60px!important}
#mfl{position:fixed;left:50%;bottom:146px;transform:translateX(-50%);width:min(720px,58vw);text-align:center;pointer-events:none;z-index:1000;
 font:italic 300 14px/1.6 "Cormorant Garamond","GAON Event Serif",Georgia,serif;letter-spacing:.04em;color:rgba(236,232,224,.5);text-shadow:0 0 10px #000,0 0 3px #000;opacity:0;transition:opacity 1.2s}
#mfl.on{opacity:1}
#mfl.ko{font:300 13px/1.8 "GAON Event Serif",serif;letter-spacing:.18em;font-style:normal}
html.ph #mfl{bottom:166px;width:calc(100vw - 48px);font-size:12.5px}html.ph #mfl.ko{font-size:12px;letter-spacing:.12em}
html.sF #bl-ui .bl-prompt:not(.bx){bottom:max(64px,calc(34vh - 40px))!important}html.sF #mfl{bottom:calc(max(64px,calc(34vh - 40px)) + 82px)!important}
html.sG #mfl{top:104px;bottom:auto!important}html.ph.sG #mfl{top:88px}
html.m-loading #mfl,html.m-menu #mfl,html.m-view #mfl{opacity:0!important}
html.m-loading #bl-ui{opacity:0!important;pointer-events:none}
html.m-loading #bl-ui *{pointer-events:none!important}

#mfl{display:none!important}
#bl-ui .bl-logo{cursor:pointer;pointer-events:auto;transition:filter 1.2s ease,opacity 1.2s ease}

#bl-ui.sig .bl-logo{animation:lgP 3s ease-in-out both;opacity:1}
@keyframes lgP{0%,33.3%,66.6%,100%{filter:brightness(1) drop-shadow(0 0 0 rgba(200,232,255,0))}
 16.6%,50%,83.3%{filter:brightness(1.9) drop-shadow(0 0 6px rgba(200,232,255,.95)) drop-shadow(0 0 16px rgba(140,222,240,.6))}}
#sig{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .6s ease,visibility 0s .6s}
#sig.on{opacity:1;visibility:visible;transition:opacity .6s ease}
#sig .veil{position:absolute;inset:0;background:rgba(2,4,8,.82);-webkit-backdrop-filter:blur(16px);backdrop-filter:blur(16px)}
#sig .in{position:relative;width:min(640px,calc(100vw - 48px));display:flex;flex-direction:column;align-items:center;gap:18px;text-align:center}
#sig canvas{width:112px;height:112px;display:block}
#sig .k{font:300 10px/1 'JetBrains Mono','GAON Event Sans',ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:rgba(233,237,243,.5)}
#sig .t{font:italic 300 clamp(19px,2.1vw,26px)/1.5 'Cormorant Garamond','GAON Event Serif',Georgia,serif;color:#f1eee7;letter-spacing:.01em;width:100%;text-align:center;text-wrap:balance}
#sig .t.ko{font:300 clamp(17px,1.8vw,22px)/2.1 'GAON Event Serif',serif;letter-spacing:.22em;font-style:normal;padding-left:.22em;box-sizing:border-box}
#sig .t.ko .hp{margin-right:-.68em}
#sig .x{position:fixed;top:calc(30px + env(safe-area-inset-top,0px));right:calc(38px + env(safe-area-inset-right,0px));background:none;border:0;padding:8px 0;cursor:pointer;
 font:300 11px/1 'JetBrains Mono','GAON Event Sans',ui-monospace,monospace;letter-spacing:.15em;color:rgba(233,237,243,.55)}
#sig .x:hover{color:#e9edf3}
html.ph #sig .x{top:calc(18px + env(safe-area-inset-top,0px));right:16px;font-size:9px}
html.ph #sig canvas{width:88px;height:88px}html.ph #sig .t{font-size:17px}html.ph #sig .t.ko{font-size:min(15.5px,4.1vw);letter-spacing:.14em;padding-left:.14em}
html.m-sig #bl-ui .bl-prompt,html.m-sig #bl-ui .bl-ruler,html.m-sig #bl-ui .bl-inputs,html.m-sig #bl-ui .bl-probe{opacity:0!important;pointer-events:none!important}
@media (prefers-reduced-motion:reduce){#sig,#sig.on{transition:none}}

#ask{position:fixed;inset:0;z-index:2000;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:opacity .5s ease,visibility 0s .5s}
#ask.on{opacity:1;visibility:visible;transition:opacity .5s ease}
#ask .veil{position:absolute;inset:0;background:rgba(2,4,8,.94);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px)}
#ask .in{position:relative;width:min(640px,calc(100vw - 40px));height:min(560px,calc(100dvh - 150px));display:flex;flex-direction:column;gap:14px}
#ask .hd{font:300 10px/1 'JetBrains Mono','GAON Event Sans',ui-monospace,monospace;letter-spacing:.24em;text-transform:uppercase;color:rgba(233,237,243,.5)}
#ask .log{flex:1;min-height:0;overflow-y:auto;display:flex;flex-direction:column;gap:14px;padding-right:4px;scrollbar-width:thin}
#ask .m{max-width:88%;font:300 14px/1.75 'Inter','GAON Event Sans',system-ui,sans-serif;color:rgba(244,241,234,.86);letter-spacing:.01em}
#ask .m.q{align-self:flex-end;color:#fff;border:1px solid rgba(233,237,243,.22);border-radius:12px;padding:8px 14px}
#ask .m.a{align-self:flex-start}
#ask .m a{color:#bfe9f2;text-decoration:none;border-bottom:1px solid rgba(191,233,242,.4)}
#ask .m a .xo,#bl-ui .xo{width:.8em;height:.8em;display:inline-block;vertical-align:-.05em}
#ask .m .ct{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}
#ask .m .ct button{font:300 11px/1 'JetBrains Mono','GAON Event Sans',monospace;letter-spacing:.06em;color:#e9edf3;background:rgba(255,255,255,.05);border:1px solid rgba(233,237,243,.3);border-radius:999px;padding:8px 12px;cursor:pointer}
#ask .chips{display:none}
#ask .m .nt{margin-top:6px;font:300 10.5px/1.6 'JetBrains Mono','GAON Event Sans',monospace;letter-spacing:.08em;color:rgba(233,237,243,.45)}
#ask .chips button{font:300 12px/1 'Inter','GAON Event Sans',system-ui,sans-serif;color:rgba(233,237,243,.75);background:none;border:1px solid rgba(233,237,243,.2);border-radius:999px;padding:8px 12px;cursor:pointer}
#ask .chips button:hover,#ask .m .ct button:hover{border-color:rgba(233,237,243,.7);color:#fff}
#ask form{display:flex;gap:10px;border:1px solid rgba(233,237,243,.3);border-radius:14px;padding:6px 6px 6px 16px;background:rgba(255,255,255,.03)}
#ask input{flex:1;min-width:0;background:none;border:0;outline:0;color:#fff;font:300 15px/1.5 'Inter','GAON Event Sans',system-ui,sans-serif}
#ask input::placeholder{color:rgba(233,237,243,.45)}
#ask form button{font:300 11px/1 'JetBrains Mono','GAON Event Sans',monospace;letter-spacing:.14em;color:#0a0c10;background:#e9edf3;border:0;border-radius:10px;padding:0 16px;cursor:pointer}
#ask form:focus-within{border-color:rgba(233,237,243,.7)}
#ask .x{position:fixed;top:calc(30px + env(safe-area-inset-top,0px));right:calc(38px + env(safe-area-inset-right,0px));background:none;border:0;padding:8px 0;cursor:pointer;font:300 11px/1 'JetBrains Mono','GAON Event Sans',ui-monospace,monospace;letter-spacing:.15em;color:rgba(233,237,243,.55)}
#ask .x:hover{color:#e9edf3}
html.ph #ask .x{top:calc(18px + env(safe-area-inset-top,0px));right:16px;font-size:9px}
html.ph #ask .in{height:calc(100dvh - 120px)}html.ph #ask .m{font-size:13.5px}
html.m-ask #bl-ui .bl-prompt,html.m-ask #bl-ui .bl-ruler,html.m-ask #bl-ui .bl-inputs,html.m-ask #bl-ui .bl-probe{opacity:0!important;pointer-events:none!important}

#seaG{position:fixed;left:0;top:0;width:100%;height:100%;z-index:33;pointer-events:none;display:none;overflow:hidden}#seaG canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated}#seaG .f{position:absolute;inset:0;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);opacity:0}#seaG b{position:absolute;display:none}
#gl{position:fixed;left:50%;top:0;bottom:0;width:90px;margin-left:-45px;z-index:30;pointer-events:none;opacity:0;
 -webkit-backdrop-filter:saturate(1.5) brightness(1.15) hue-rotate(14deg);backdrop-filter:saturate(1.5) brightness(1.15) hue-rotate(14deg);
 -webkit-mask:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(90deg,transparent,#000 30%,#000 70%,transparent)}
#gl.h{left:0;right:0;width:auto;margin-left:0;top:50%;bottom:auto;height:90px;margin-top:-45px;-webkit-mask:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent);mask:linear-gradient(180deg,transparent,#000 30%,#000 70%,transparent)}
#gl i{position:absolute;left:0;right:0;height:3%;background:linear-gradient(90deg,transparent,rgba(255,60,110,.22) 30%,rgba(120,240,255,.26) 70%,transparent);mix-blend-mode:screen;opacity:0}
#gl.h i{top:0;bottom:0;height:auto;width:3%;background:linear-gradient(180deg,transparent,rgba(255,60,110,.35) 30%,rgba(120,240,255,.4) 70%,transparent)}
#gl.c{-webkit-backdrop-filter:saturate(1.2) brightness(1.15);backdrop-filter:saturate(1.2) brightness(1.15)}#gl.c i{background:linear-gradient(90deg,transparent,rgba(175,205,255,.22) 30%,rgba(120,240,255,.26) 70%,transparent)}#gl.h.c i{background:linear-gradient(180deg,transparent,rgba(175,205,255,.35) 30%,rgba(120,240,255,.4) 70%,transparent)}
#gl.on{animation:glA .5s steps(1) both}#gl.on i{animation:glB .5s steps(1) both}#gl.on i:nth-child(2){animation-delay:.06s}#gl.on i:nth-child(3){animation-delay:.12s}
@keyframes glA{0%{opacity:1;transform:translateX(0)}12%{transform:translateX(-7px)}24%{transform:translateX(5px);clip-path:inset(20% 0 35% 0)}36%{transform:translateX(-3px);clip-path:inset(55% 0 10% 0)}
 48%{transform:translateX(4px);clip-path:inset(5% 0 70% 0)}60%{transform:none;clip-path:inset(0)}72%{opacity:.6}100%{opacity:0}}
@keyframes glB{0%{opacity:1;top:12%}15%{top:58%}30%{top:31%}45%{top:77%}60%{top:44%}75%{opacity:.5;top:20%}100%{opacity:0}}
#gl.h.on i{animation-name:glC}
@keyframes glC{0%{opacity:1;left:12%}15%{left:58%}30%{left:31%}45%{left:77%}60%{left:44%}75%{opacity:.5;left:20%}100%{opacity:0}}

#bl-ui.xview .bl-prompt,#bl-ui.xview .bl-ruler,#bl-ui.xview .bl-inputs,#bl-ui.xview .bl-probe,#bl-ui.xview .bl-mf{transition:none!important;visibility:hidden!important;opacity:0!important}
#bl-ui .bl-lite{position:absolute;right:14px;top:calc(100% + 4px);display:flex;flex-direction:column;align-items:flex-end;gap:4px;margin:0;padding:0;border:0;background:none;color:#fff;font-size:calc(var(--fs) * 1.08);line-height:1.6;letter-spacing:.08em;text-align:right;text-transform:none;white-space:nowrap;opacity:.92;cursor:pointer;pointer-events:auto;text-shadow:0 0 8px rgba(0,0,0,.85);animation:blLiteIn .9s ease both}
#bl-ui .bl-lite.open{opacity:1}
#bl-ui .bl-lite .s{opacity:.7}
#bl-ui.ph .bl-lite{right:6px}
#bl-ui .bl-litepop{position:absolute;right:14px;top:calc(100% + 30px);width:min(320px,calc(100vw - 32px));box-sizing:border-box;padding:14px 16px;display:grid;gap:6px;border-radius:12px;background:rgba(14,16,22,.5);-webkit-backdrop-filter:blur(16px) saturate(1.2);backdrop-filter:blur(16px) saturate(1.2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 10px 30px rgba(0,0,0,.35);color:#fff;font-size:calc(var(--fs) * 1.08);line-height:1.6;letter-spacing:.06em;text-transform:none;text-align:left;white-space:normal;opacity:0;transform:translateY(-4px);visibility:hidden;pointer-events:none;transition:opacity .35s ease,transform .35s ease,visibility 0s .35s;cursor:pointer}
#bl-ui .bl-litepop.on{opacity:1;transform:none;visibility:visible;pointer-events:auto;transition:opacity .35s ease,transform .35s ease}
#bl-ui .bl-litepop b{font-weight:500}#bl-ui .bl-litepop span{opacity:.82}#bl-ui .bl-litepop .s{opacity:.62}
#bl-ui.ph .bl-litepop{right:6px}
#bl-ui .bl-lite.red1 span,#bl-ui .bl-lite.red2 span{animation:blRed .9s ease-in-out 1}
#bl-ui .bl-lite.red2 span{animation-iteration-count:2}
@keyframes blRed{0%,100%{color:#fff;text-shadow:0 0 8px rgba(0,0,0,.85)}45%{color:#ff4a4a;text-shadow:0 0 10px rgba(255,40,40,.95),0 0 22px rgba(255,40,40,.6)}}
@keyframes blLiteIn{from{opacity:0}}

html.bl-lite #bl-ui .bl-glass i{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}
html.bl-lite #bl-ui .bl-glass i:nth-child(1){background:rgba(6,8,12,.34)}
html.bl-lite #bl-ui .bl-glass i:nth-child(2){background:rgba(6,8,12,.1)}
html.bl-lite #bl-ui .bl-prompt{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(10,12,16,.58)}
.bl-prompt.bx .ar.ars:before,.bl-prompt.bx .ar.ars:after{display:none}#bl-ui .bl-prompt.bx .ar svg{display:block!important;position:absolute;left:0;top:0;width:10px!important;height:14px!important;margin:0!important;overflow:visible;filter:none}.bl-prompt.bx:not(.up) .ar svg{transform:rotate(180deg)}

#blProg{position:fixed;z-index:60;right:max(4px,env(safe-area-inset-right,0px));top:50%;transform:translateY(-50%);height:min(46vh,320px);width:26px;display:flex;flex-direction:column;justify-content:space-between;align-items:center;opacity:0;pointer-events:none;transition:opacity 1.2s ease}
#blProg.on{opacity:1;pointer-events:auto}
@media (min-width:700px){#blProg{right:max(36px,env(safe-area-inset-right,0px))}}
#blProg:before{content:'';position:absolute;left:50%;top:13px;bottom:13px;width:1px;margin-left:-.5px;background:rgba(235,242,255,.16)}
#blProg i{position:absolute;left:50%;top:13px;width:1px;margin-left:-.5px;height:0;background:linear-gradient(rgba(235,242,255,.15),rgba(235,242,255,.6));pointer-events:none}
#blProg button{all:unset;position:relative;width:26px;height:26px;display:grid;place-items:center;cursor:pointer;-webkit-tap-highlight-color:transparent}
#blProg button:after{content:'';width:5px;height:5px;border-radius:50%;background:rgba(235,242,255,.3);transition:transform .5s ease,background .5s ease,box-shadow .5s ease}
#blProg button.done:after{background:rgba(235,242,255,.55)}
#blProg button.cur:after{background:#fff;transform:scale(1.7);box-shadow:0 0 8px rgba(200,230,255,.85)}
#blProg button.nx:after{animation:blNx 3.6s ease-in-out infinite}
#blProg button:hover:after{background:#fff;transform:scale(1.5)}
#blProg button span{position:absolute;right:28px;top:50%;transform:translateY(-50%);white-space:nowrap;font:400 10px/1 "JetBrains Mono","GAON Event Sans",ui-monospace,monospace;letter-spacing:.18em;color:rgba(235,242,255,.85);text-shadow:0 0 6px rgba(0,0,0,.9);opacity:0;transition:opacity .3s;pointer-events:none}
#blProg button:hover span,#blProg button:focus-visible span{opacity:1}
@keyframes blNx{0%,62%,100%{transform:scale(1);background:rgba(235,242,255,.3);box-shadow:none}74%{transform:scale(2);background:rgba(255,255,255,.95);box-shadow:0 0 10px rgba(200,230,255,.9)}86%{transform:scale(1.2)}}
html.m-loading #blProg,html.m-sig #blProg,html.m-ask #blProg{opacity:0!important;pointer-events:none!important}
#bl-ui .bl-prompt.nudge{animation:blNudge 1.3s ease-in-out 1}
@keyframes blNudge{0%,100%{translate:0 0;filter:none}20%{translate:0 -6px;filter:brightness(2.2) drop-shadow(0 0 8px rgba(200,230,255,.9))}40%{translate:0 0}60%{translate:0 -3px;filter:brightness(1.8)}}
@media (max-height:700px) and (max-width:560px){#bl-ui .bl-prompt.bx.up{display:none!important}}
#bl-ui:not(.ph) .bl-prompt.bx:not(.up){left:50%!important;right:auto!important;transform:translateX(-50%)!important}
#bl-ui.ph .bl-prompt.bx:not(.up){left:auto!important;right:max(14px,env(safe-area-inset-right,0px))!important;transform:none!important}
@media (pointer:coarse),(hover:none){#bl-ui .bl-prompt.bx.up{display:none!important}}
@media (prefers-reduced-motion:reduce){#blProg button.nx:after,#bl-ui .bl-prompt.nudge{animation:none}}

#blProg{width:18px}
#blProg button{width:18px;height:22px}
#blProg button span{display:none!important}
#blProg button.cur:after{animation:blCur 3.6s ease-in-out infinite}
#blProg button.cur:before{content:'';position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;box-shadow:0 0 0 1px rgba(220,236,255,.5);opacity:0;animation:blRip 3.6s ease-out infinite;pointer-events:none}
#blProg button.nx:after{animation:blNx2 3.6s ease-in-out infinite}
#blProg .beam{position:absolute;left:50%;width:2px;height:10px;margin-left:-1px;border-radius:1px;background:linear-gradient(rgba(255,255,255,0),#fff);box-shadow:0 0 6px rgba(200,230,255,.9);opacity:0;pointer-events:none;animation:blBeam 3.6s ease-in infinite}
@keyframes blCur{0%,55%,100%{transform:scale(1.7)}64%{transform:scale(2.2);box-shadow:0 0 12px rgba(200,230,255,1)}74%{transform:scale(1.7)}}
@keyframes blRip{0%,58%{opacity:0;transform:scale(1)}62%{opacity:.55}86%,100%{opacity:0;transform:scale(3.4)}}
@keyframes blBeam{0%,62%{opacity:0;transform:translateY(0)}66%{opacity:1}82%{opacity:1;transform:translateY(var(--d,40px))}86%,100%{opacity:0;transform:translateY(var(--d,40px))}}
@keyframes blNx2{0%,80%,100%{transform:scale(1);background:rgba(235,242,255,.3)}86%{transform:scale(1.6);background:rgba(255,255,255,.7);box-shadow:0 0 6px rgba(200,230,255,.6)}94%{transform:scale(1.1)}}
@media (prefers-reduced-motion:reduce){#blProg button.cur:after,#blProg button.cur:before,#blProg .beam,#blProg button.nx:after{animation:none}}

#bl-ui.ph .bl-prompt.bx.up{display:none!important}
@media (pointer:coarse){#blProg{width:34px;right:0}#blProg button{width:34px;height:30px}#blProg:before{top:15px;bottom:15px}#blProg i{top:15px}}

#bl-ui .bl-theme{position:absolute;left:14px;top:calc(100% + 4px);margin:0;font:400 calc(var(--fs) * 1.02)/1.6 "JetBrains Mono","GAON Event Sans",ui-monospace,monospace;letter-spacing:.22em;color:rgba(235,242,255,.78);white-space:nowrap;text-transform:uppercase;text-shadow:0 0 8px rgba(0,0,0,.85);pointer-events:none;transition:opacity .6s ease}
#bl-ui .bl-theme.ko{letter-spacing:.3em;font-family:"GAON Event Sans",system-ui,sans-serif}
#bl-ui.ph .bl-theme{left:6px}
#bl-ui .bl-theme.fit{display:flex;justify-content:space-between;align-items:baseline;box-sizing:border-box}#bl-ui .bl-theme i{font-style:normal}#bl-ui .bl-theme span{padding:0 .6em}
html.m-loading #bl-ui .bl-theme{opacity:0}

#trMood{position:fixed;inset:0;z-index:34;pointer-events:none;opacity:0}
#trMood.flash{background:#fff;animation:trFlash var(--ms,700ms) ease-out 1}
#trMood.halo{background:radial-gradient(circle at 50% 50%,rgba(255,255,255,.95) 0%,rgba(200,220,255,.55) 18%,rgba(120,150,255,.18) 42%,rgba(0,0,0,0) 70%);animation:trHalo var(--ms,1300ms) ease-in-out 1}
@keyframes trFlash{0%{opacity:0}12%{opacity:.85}100%{opacity:0}}
@keyframes trHalo{0%{opacity:0;transform:scale(.2)}45%{opacity:1;transform:scale(1.6)}100%{opacity:0;transform:scale(3)}}
#blProg button.go:after{background:#fff!important;transform:scale(2.2)!important;box-shadow:0 0 14px rgba(200,230,255,1)!important}#blProg button.go:before{content:'';position:absolute;left:50%;top:50%;width:6px;height:6px;margin:-3px 0 0 -3px;border-radius:50%;box-shadow:0 0 0 1px rgba(220,236,255,.8);animation:blGo 1.1s ease-out 1;pointer-events:none}@keyframes blGo{0%{opacity:.9;transform:scale(1)}100%{opacity:0;transform:scale(5)}}

#bl-ui .bl-theme .np{display:inline-flex;align-items:flex-end;justify-content:space-between;width:.8em;height:.62em;margin-right:.75em;vertical-align:baseline;pointer-events:none;color:rgba(235,242,255,.55);-webkit-tap-highlight-color:transparent;position:relative;letter-spacing:0}
#bl-ui .bl-theme .np i{display:block;width:.17em;height:100%;background:currentColor;transform-origin:50% 100%;transform:scaleY(.18);transition:transform .4s ease}
#bl-ui .bl-theme .np.on i{animation:npB 1.1s ease-in-out infinite}#bl-ui .bl-theme .np.on i:nth-child(2){animation-delay:-.45s;animation-duration:.9s}#bl-ui .bl-theme .np.on i:nth-child(3){animation-delay:-.2s;animation-duration:1.3s}
#bl-ui .bl-theme .np.on{color:rgba(235,242,255,.8)}
@keyframes npB{0%,100%{transform:scaleY(.35)}50%{transform:scaleY(1)}}
@media (prefers-reduced-motion:reduce){#bl-ui .bl-theme .np.on i{animation:none;transform:scaleY(.8)}}
#bl-ui .bl-theme .npl{font-style:normal;opacity:.62}
#bl-ui .bl-theme .np{display:none!important}
#bl-ui.ph .bl-theme{letter-spacing:.1em}#bl-ui.ph .bl-theme .npl{font-size:.86em}
`,
  html: `<div id="stage"></div>
<div id="wideEdge"></div><div id="veil"></div>
<div id="mfl"></div>
<div id="gl"><i></i><i></i><i></i></div>
<div id="ask" role="dialog" aria-modal="true" aria-label="물어보기"><div class="veil"></div><div class="in"><div class="hd"></div><div class="log" aria-live="polite"></div><div class="chips"></div><form autocomplete="off"><input id="askq" type="text" maxlength="300"><button type="submit"></button></form></div><button class="x" type="button">−∞ dBFS</button></div>
<div id="sig" role="dialog" aria-modal="true" aria-label="Signal"><div class="veil"></div><div class="in"><canvas width="224" height="224"></canvas><div class="k"></div><div class="t"></div></div><button class="x" type="button">−∞ dBFS</button></div>`,
  run(window, document) {
(() => {
  const Q = new URLSearchParams(window.location.search);
  function gpuBench() {
    try {
      const S = 448,
        c = document.createElement('canvas');
      c.width = c.height = S;
      const g = c.getContext('webgl', {
        antialias: false,
        depth: false,
        powerPreference: 'high-performance'
      });
      if (!g) return -1;
      const sh = (t, s) => {
          const o = g.createShader(t);
          g.shaderSource(o, s);
          g.compileShader(o);
          return o;
        },
        p = g.createProgram();
      g.attachShader(p, sh(g.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
      g.attachShader(p, sh(g.FRAGMENT_SHADER, 'precision highp float;uniform float n;void main(){vec2 u=gl_FragCoord.xy/' + S + '.;float s=0.;for(int i=0;i<600;i++){if(float(i)>=n)break;s+=sin(u.x*float(i)+s)*cos(u.y*float(i)-s*.5);}gl_FragColor=vec4(fract(s),s*.1,.5,1.);}'));
      g.bindAttribLocation(p, 0, 'a');
      g.linkProgram(p);
      if (!g.getProgramParameter(p, g.LINK_STATUS)) return -1;
      g.useProgram(p);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer());
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      g.enableVertexAttribArray(0);
      g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      const un = g.getUniformLocation(p, 'n'),
        px = new Uint8Array(4),
        run = n => {
          const t = window.performance.now();
          g.uniform1f(un, n);
          for (let k = 0; k < 4; k++) g.drawArrays(g.TRIANGLES, 0, 3);
          g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px);
          return window.performance.now() - t;
        };
      run(4);
      if (run(600) > 400) return 999;
      let lo = 1e9,
        hi = 1e9;
      for (let i = 0; i < 3; i++) {
        lo = Math.min(lo, run(1));
        const h = run(600);
        hi = Math.min(hi, h);
        if (h > 150) break;
      }
      try {
        const l = g.getExtension('WEBGL_lose_context');
        l && l.loseContext();
      } catch (e) {}
      return Math.max(0, hi - lo);
    } catch (e) {
      return -1;
    }
  }
  function jsBench() {
    let best = 1e9;
    for (let r = 0; r < 3; r++) {
      const t = window.performance.now();
      let a = 0,
        b = 1.0001;
      const f = new Float64Array(256);
      for (let i = 0; i < 400000; i++) {
        a += Math.sin(i * .001) * b;
        b = b * 1.0000001;
        f[i & 255] = a;
      }
      best = Math.min(best, window.performance.now() - t);
      if (best < 4) break;
    }
    return best;
  }
  function guessTier() {
    const ua = navigator.userAgent,
      ios = /iPhone|iPad|iPod/.test(ua) || /Macintosh/.test(ua) && navigator.maxTouchPoints > 1;
    {
      const js = jsBench();
      window.__blJs = js;
      if (js > 18) return ['lite', 'slow-js ' + js.toFixed(1) + 'ms'];
    }
    if (/Android|CrOS/i.test(ua)) return ['lite', /CrOS/.test(ua) ? 'chromebook' : 'android'];
    let r = '';
    try {
      const c = document.createElement('canvas'),
        g = c.getContext('webgl');
      if (!g) return ['lite', 'no-webgl'];
      const x = g.getExtension('WEBGL_debug_renderer_info');
      r = String(g.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : g.RENDERER) || '');
      const l = g.getExtension('WEBGL_lose_context');
      l && l.loseContext();
    } catch (e) {}
    if (ios) {
      const b = gpuBench();
      window.__blBench = b;
      const lim = /iPhone/.test(ua) && window.devicePixelRatio >= 3 ? 12 : 8;
      return [b > 0 && b < lim ? 'full' : 'lite', 'ios ' + b.toFixed(1) + 'ms'];
    }
    if (/Macintosh/.test(ua)) return [/Intel|AMD|Radeon/i.test(r) ? 'lite' : 'full', 'mac ' + r];
    if (!r || /Intel|Mali|Adreno|freedreno|PowerVR|Imagination|Vivante|Panfrost|V3D|SwiftShader|llvmpipe|Basic Render|Software/i.test(r)) return ['lite', 'gpu ' + r];
    return ['full', 'gpu ' + r];
  }
  const TIER = (() => {
    let t = Q.get('tier'),
      why = 'url';
    if (t !== 'lite' && t !== 'full' && t !== 'auto') {
      try {
        t = window.sessionStorage.getItem('blTier3');
      } catch (e) {
        t = null;
      }
      why = 'visit';
    }
    if (t !== 'lite' && t !== 'full') {
      [t, why] = guessTier();
    }
    try {
      window.sessionStorage.setItem('blTier3', t);
    } catch (e) {}
    window.__blTier = t;
    window.__blTierWhy = why;
    document.documentElement.classList.toggle('bl-lite', t === 'lite');
    return t;
  })();
  const SEG = {
    L: {
      src: 'A/load.html',
      x0: 0,
      x1: 0
    },
    A: {
      src: 'A/index.html',
      x0: 0,
      x1: 2,
      scene: 1
    },
    B: {
      src: 'B/index.html',
      x0: 2,
      x1: 3
    },
    F: {
      src: 'F/index.html?r=1',
      x0: 3,
      x1: 3,
      scene: 1,
      act: 3
    },
    C: {
      src: 'C/index.html',
      x0: 3,
      x1: 4
    },
    G: {
      src: 'G/index.html',
      x0: 4,
      x1: 4,
      scene: 1,
      act: 4,
      free: 1
    },
    D: {
      src: 'D/index.html',
      x0: 4,
      x1: 5
    },
    U: {
      src: 'U/index.html',
      x0: 5,
      x1: 5,
      scene: 1,
      free: 1
    },
    E: {
      src: 'E/index.html',
      x0: 5,
      x1: 6
    }
  };
  if (TIER === 'lite') ['B', 'C', 'D'].forEach(k => SEG[k].src = 'T/index.html?k=' + k);
  window.__blCap = s => TIER === 'lite' ? Math.min(s, Math.sqrt((+Q.get('px') || 600000) / (window.innerWidth * window.innerHeight))) : s;
  const RING = ['A', 'B', 'F', 'C', 'G', 'D', 'U', 'E'].filter(k => TIER !== 'lite' || !['B', 'C', 'D'].includes(k));
  const nextOf = id => RING[(RING.indexOf(id) + 1) % RING.length],
    prevOf = id => RING[(RING.indexOf(id) + RING.length - 1) % RING.length];
  const stage = document.getElementById('stage'),
    veil = document.getElementById('veil');
  const now = () => window.performance.now();
  const ANDROID = TIER === 'lite',
    GL8 = {
      L: 1,
      A: 3,
      B: 4,
      F: 1,
      C: 2,
      G: 1,
      D: 3,
      U: 1,
      E: 2
    };
  function fit(list) {
    if (!ANDROID) return list;
    let n = GL8[cur] || 1;
    const out = [];
    for (const k of list) {
      if (k === cur) continue;
      const c = GL8[k] || 1;
      if (n + c <= 8) {
        n += c;
        out.push(k);
      }
    }
    return out;
  }
  const glLive = () => Object.keys(F).reduce((s, k) => s + (GL8[k] || 1), 0);
  const hasRoom = k => !ANDROID || !!F[k] || glLive() + (GL8[k] || 1) <= 8;
  function makeRoom(id, from) {
    if (!ANDROID) return;
    for (const k of Object.keys(F)) {
      if (glLive() + (F[id] ? 0 : GL8[id] || 1) <= 8) break;
      if (k !== id && k !== from && k !== 'L' && !F[k].showing && !F[k].want) drop(k);
    }
  }
  window.__blHeavyP = 0;
  window.__blHeavyReady = new Promise(res => {
    const t0 = now(),
      coarse = true,
      cap = window.matchMedia('(pointer:coarse)').matches ? 32000 : 48000;
    let hid = 0,
      hT = null;
    const hidIv = window.setInterval(() => {
      if (document.hidden) {
        if (hT == null) hT = now();
      } else if (hT != null) {
        hid += now() - hT;
        hT = null;
      }
    }, 250);
    const pause = ms => new Promise(r => window.setTimeout(r, ms)),
      left = () => cap - (now() - t0 - hid - (hT != null ? now() - hT : 0)),
      gone = () => cur && cur !== 'L';
    const until = async (fn, ms) => {
      const t = now();
      while (now() - t < ms && left() > 0 && !gone()) {
        let ok = false;
        try {
          ok = fn();
        } catch (e) {}
        if (ok) return true;
        await pause(150);
      }
      return false;
    };
    const warm = d => {
      const f = d.querySelector('iframe[src*="sea.html"]');
      return !!(f && f.contentWindow.__seaWarm && f.contentWindow.__seaWarm());
    };
    (async () => {
      await pause(300);
      await until(() => F.A && F.A.loaded && W0('A').__seaPreload, 12000);
      try {
        const w = W0('A');
        if (!w.__seaPre) {
          w.__seaPre = 1;
          w.__seaPreload();
        }
      } catch (e) {}
      await until(() => warm(W0('A').document), coarse ? 14000 : 9000);
      if (!coarse) {
        res();
        return;
      }
      window.__blHeavyP = .25;
      try {
        W0('A').__primeVids && W0('A').__primeVids();
      } catch (e) {}
      window.setTimeout(() => {
        if (cur === 'L') hold('A', true);
      }, 1900);
      const steps = ANDROID ? [['B', 1]] : [['B', 1], ['F', 1]];
      const fr = (w, n) => new Promise(res => {
        let i = 0;
        const t = window.setTimeout(res, 1500);
        const f = () => {
          if (++i >= n) {
            window.clearTimeout(t);
            res();
          } else w.requestAnimationFrame(f);
        };
        try {
          w.requestAnimationFrame(f);
        } catch (e) {
          window.clearTimeout(t);
          res();
        }
      });
      for (let i = 0; i < steps.length; i++) {
        const [k, keep] = steps[i];
        if (left() < 2500 || gone()) break;
        const r = ensure(k);
        await until(() => r.loaded, window.matchMedia('(pointer:coarse)').matches ? 6000 : 9000);
        if (k === 'B' && !ANDROID) await until(() => warm(W0('B').document), 6000);else if (ANDROID) await pause(1300);else {
          try {
            await fr(W0(k), 3);
          } catch (e) {}
        }
        if (gone()) break;
        if (keep) hold(k, true);else if (F[k] && !F[k].showing) drop(k);
        window.__blHeavyP = .25 + .75 * (i + 1) / steps.length;
      }
      window.__blHeavyP = 1;
      try {
        if (!gone() && !window.matchMedia('(pointer:coarse)').matches) {
          const sf = W0('A').document.querySelector('iframe[src*="sea.html"]');
          if (sf) {
            sf.contentWindow.__seaBench = 1;
            hold('A', false);
            await until(() => {
              try {
                return window.sessionStorage.getItem('blSeaQ') != null;
              } catch (e) {
                return true;
              }
            }, 3000);
            if (cur === 'L') hold('A', true);
          }
        }
      } catch (e) {}
      window.clearInterval(hidIv);
      res();
      if (!ANDROID) (async () => {
        while (!window.__blEntered) await pause(400);
        await pause(2500);
        for (const k of ['C', 'G', 'E']) {
          const w0 = now();
          while ((busy || cur === 'L' || now() < idleAfter || moving()) && now() - w0 < 60000) await pause(300);
          if (F[k]) continue;
          const r = ensure(k);
          const t1 = now();
          while (!r.loaded && now() - t1 < 15000) await pause(150);
          try {
            await fr(W0(k), 3);
          } catch (e) {}
          if (F[k] && cur !== k && !F[k].showing && !F[k].want) hold(k, true);
          await pause(600);
        }
      })();
      ['D/index.html', 'D/fourd.html', 'D/up.html', 'U/index.html', 'E/index.html', 'E/intro.html', 'E/up.html'].forEach((u, i) => window.setTimeout(() => {
        window.fetch(u).catch(() => {});
      }, i * 400));
    })();
  });
  const SND = (k, d) => {
    try {
      window.BoliSound && window.BoliSound.event && window.BoliSound.event(k, d || {});
    } catch (e) {
      console.warn(e);
    }
  };
  function sndState(vo) {
    const st = {
      seg: cur,
      x: xr,
      rp: null,
      home: null,
      film: null,
      view: vo,
      menu: ui.el.classList.contains('menu'),
      signal: sigOpen,
      ask: askOpen,
      busy,
      lang: ui.lang,
      phone: window.innerWidth < 600
    };
    try {
      const w = W0(cur);
      if (w && w.__rp != null) st.rp = w.__rp;
      if (cur === 'A') {
        const S = w.__S;
        st.home = S.s;
      }
      if (cur === 'F') {
        const f = w.__film;
        st.film = {
          i: f.cur,
          n: f.n,
          busy: f.busy
        };
      }
    } catch (e) {}
    return st;
  }
  let cur = null,
    zc = 1;
  const F = {};
  const held = {};
  const ui = window.BoliUI.mount({
    act: 0,
    title: '',
    prompt: 'start',
    onAct: a => jumpTo(a),
    onPrompt: () => promptClick(),
    onLang: l => setLang(l)
  });
  const ARU = '<i class="ar ars"><svg viewBox="0 0 10 14" width="10" height="14" aria-hidden="true"><path d="M5 13.2V1.2M1.6 4.6L5 1.2l3.4 3.4" fill="none" stroke="rgba(235,242,255,.9)" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round"/></svg></i>';
  const upb = document.createElement('div');
  upb.className = 'bl-prompt bx up';
  upb.style.opacity = 0;
  let upL = '';
  function upText() {
    const L = ui.lang === 'ko' ? "누르기" : "CLICK";
    if (upL === L) return;
    upL = L;
    upb.innerHTML = ARU + '<span class="tx"><span class="c">' + [...L].map(c => '<i>' + c + '</i>').join('') + '</span><span class="o">' + [...'or scroll'].map(c => '<i>' + (c === ' ' ? '&nbsp;' : c) + '</i>').join('') + '</span></span>';
  }
  window.__ui = ui;
  window.__activeFrame = () => F[cur] && F[cur].el;
  if (TIER === 'lite') {
    const tl = ui.el.querySelector('.bl-tr');
    if (tl) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bl-lite bl-m';
      tl.appendChild(b);
      const TX = window.GaonEvent.content.LITE;
      const pop = document.createElement('div');
      pop.className = 'bl-litepop';
      pop.setAttribute('role', 'status');
      tl.appendChild(pop);
      let open = false,
        L = '',
        tm = 0;
      const put = () => {
        const t = TX[ui.lang === 'ko' ? 'ko' : 'en'];
        b.innerHTML = '<span>' + t[0] + '</span>';
        pop.innerHTML = '<b>' + t[1].split(' · ')[0] + '</b><span>' + t[1].split(' · ').slice(1).join(' · ') + '</span><span class="s">' + t[2] + '</span>';
        pop.classList.toggle('on', open);
        b.classList.toggle('open', open);
      };
      const show = ms => {
        open = true;
        put();
        window.clearTimeout(tm);
        if (ms) tm = window.setTimeout(() => {
          open = false;
          put();
        }, ms);
      };
      const hide = () => {
        if (!open) return;
        window.clearTimeout(tm);
        open = false;
        put();
      };
      b.addEventListener('click', e => {
        e.stopPropagation();
        if (open) hide();else show(0);
      });
      pop.addEventListener('click', e => {
        e.stopPropagation();
        hide();
      });
      window.addEventListener('pointerdown', e => {
        const t = e.target;
        if (!(t && t.nodeType && t.ownerDocument === document) || !b.contains(t) && !pop.contains(t)) hide();
      }, true);
      const FW = new WeakSet();
      window.setInterval(() => {
        if (!open) return;
        document.querySelectorAll('iframe').forEach(f => {
          try {
            const w = f.contentWindow;
            if (w && !FW.has(w)) {
              FW.add(w);
              w.addEventListener('pointerdown', hide, true);
            }
          } catch (e) {}
        });
      }, 300);
      put();
      window.setInterval(() => {
        if (ui.lang !== L) {
          L = ui.lang;
          put();
        }
      }, 500);
      {
        const fl = [0, 0, 0];
        let a0 = -1,
          since = 0;
        window.setInterval(() => {
          if (!window.__blEntered || open) return;
          let a = -1;
          try {
            a = actNow();
          } catch (e) {
            return;
          }
          if (a !== a0) {
            a0 = a;
            since = Date.now();
          }
          if ((a === 1 || a === 2) && !fl[a] && Date.now() - since > 1800) {
            fl[a] = 1;
            b.classList.remove('red1', 'red2');
            void b.offsetWidth;
            b.classList.add(a === 1 ? 'red2' : 'red1');
          }
        }, 300);
      }
      const iv = window.setInterval(() => {
        if (!window.__blEntered) return;
        window.clearInterval(iv);
        window.setTimeout(() => show(2200), 700);
      }, 200);
    }
  }
  const CSS_IN = `#bl-ui .bl-glass,#bl-ui .bl-frame,#bl-ui .bl-fx,#bl-ui .bl-tl,#bl-ui .bl-tr,#bl-ui .bl-ruler,#bl-ui .bl-inputs,#bl-ui .bl-probe,#bl-ui .bl-menu{display:none!important}
#ui,#pvb,#hint,#lang,#pls,#modeT{display:none!important}
#bl-ui .bl-prompt,#bl-ui .bl-mf{display:none!important}
:root{--bl-safe-b:206px!important}html.bl-ph{--bl-safe-b:200px!important}`;
  const blEv = (k, id) => {
    if (window.__blEv) window.__blEv.push((window.performance.now() / 1000).toFixed(1) + 's ' + k + ' ' + id);
  };
  function srcFor(id, extra) {
    const s = SEG[id].src;
    const add = 'lang=' + ui.lang + (extra ? '&' + extra : '');
    return s + (s.includes('?') ? '&' : '?') + add;
  }
  function ensure(id, extra) {
    if (F[id]) return F[id];
    blEv("load", id);
    const el = document.createElement('iframe');
    el.title = id;
    el.setAttribute('allow', 'autoplay; fullscreen; encrypted-media');
    const r = {
      el,
      wins: [],
      loaded: false,
      showing: false
    };
    F[id] = r;
    held[id] = false;
    r.ready = new Promise(res => {
      el.addEventListener('load', () => {
        r.loaded = true;
        r.loadT = now();
        blEv("ready", id);
        instrument(el.contentWindow, id);
        if (id === 'A') {
          try {
            const st = el.contentDocument.createElement('style');
            st.textContent = '#loader{display:none!important}';
            el.contentDocument.head.appendChild(st);
          } catch (e) {}
        }
        if (id === 'A' && cur && cur !== 'L' && cur !== 'A') (async () => {
          await bootA();
          if (cur === 'B' || cur === 'F' || cur === 'C') call('A', '__seg.end');
        })();
        window.setTimeout(() => {
          if (cur !== id && F[id] && !F[id].showing && !F[id].want) hold(id, true);
        }, cur === 'L' ? 45000 : id === 'A' ? 7000 : 2200);
        res();
      }, {
        once: true
      });
    });
    el.src = srcFor(id, extra);
    stage.appendChild(el);
    return r;
  }
  function drop(id) {
    const r = F[id];
    if (!r) return;
    blEv("drop", id);
    if (!ANDROID) {
      try {
        r.wins.forEach(w => {
          try {
            w.document.querySelectorAll('video').forEach(v => {
              v.pause();
              v.removeAttribute('src');
              v.load();
            });
          } catch (e) {}
        });
      } catch (e) {}
    }
    try {
      r.el.contentWindow.__blDead = 1;
    } catch (e) {}
    r.el.remove();
    delete F[id];
    delete held[id];
  }
  function instrument(win, id) {
    if (!win) return;
    let doc;
    try {
      doc = win.document;
    } catch (e) {
      return;
    }
    try {
      doc.addEventListener('webglcontextlost', () => {
        if (!win.__blDead) glLost(id);
      }, true);
    } catch (e) {}
    if (win.__blDoc === doc) return;
    win.__blDoc = doc;
    if (F[id] && !F[id].wins.includes(win)) F[id].wins.push(win);
    if (!win.__blRaf) {
      win.__blRaf = 1;
      const orig = win.requestAnimationFrame.bind(win),
        q = [];
      win.requestAnimationFrame = cb => {
        if (held[id]) {
          q.push(cb);
          return 0;
        }
        return orig(cb);
      };
      win.__blFlush = () => {
        q.splice(0).forEach(cb => orig(cb));
      };
    }
    try {
      const st = doc.createElement('style');
      st.textContent = CSS_IN;
      (doc.head || doc.documentElement).appendChild(st);
    } catch (e) {}
    try {
      win.open = (u, t) => {
        u = String(u || '');
        if (/^https?:/i.test(u)) openOut(u);
        return null;
      };
    } catch (e) {}
    doc.addEventListener('click', e => {
      const a = e.target && e.target.closest && e.target.closest('a[href]');
      if (!a) return;
      const h = a.href;
      if (!/^https?:/i.test(h) || a.origin === window.location.origin) return;
      e.preventDefault();
      openOut(h);
    }, true);
    const fw = e => {
      if (cur !== id) return;
      try {
        window.dispatchEvent(new PointerEvent(e.type, {
          clientX: e.clientX + (F[id] ? F[id].el.offsetLeft : 0),
          clientY: e.clientY,
          pointerType: e.pointerType,
          bubbles: true
        }));
      } catch (_) {}
    };
    const H = win.__blH || {};
    ['pointermove', 'pointerdown', 'wheel', 'touchstart', 'touchmove', 'touchend'].forEach(k => {
      if (H[k]) win.removeEventListener(k, H[k][0], H[k][1]);
    });
    const on = (k, f, o) => {
      H[k] = [f, o];
      win.addEventListener(k, f, o);
    };
    win.__blH = H;
    on('pointermove', fw, {
      passive: true
    });
    on('pointerdown', fw, {
      passive: true
    });
    on('wheel', e => onWheel(e, id), {
      capture: true,
      passive: false
    });
    on('touchstart', e => onTouch(e, id, 0, win), {
      capture: true,
      passive: true
    });
    on('touchmove', e => onTouch(e, id, 1, win), {
      capture: true,
      passive: false
    });
    on('touchend', e => {
      if (id === cur && (workOpen() || tS < gateT || tS < lockUntil || tFired || SEG[id] && !SEG[id].scene && !onCoda())) e.stopImmediatePropagation();
    }, {
      capture: true,
      passive: true
    });
    const hook = f => {
      if (f.__blHook) return;
      f.__blHook = 1;
      f.addEventListener('load', () => instrument(f.contentWindow, id));
      try {
        if (f.contentDocument && f.contentDocument.readyState === 'complete') instrument(f.contentWindow, id);
      } catch (e) {}
    };
    doc.querySelectorAll('iframe').forEach(hook);
    try {
      new MutationObserver(m => m.forEach(r => r.addedNodes.forEach(n => {
        if (n.tagName === 'IFRAME') hook(n);
      }))).observe(doc.documentElement, {
        childList: true,
        subtree: true
      });
    } catch (e) {}
  }
  function hold(id, on) {
    if (!F[id] || held[id] === on) return;
    held[id] = on;
    F[id].wins.forEach(w => {
      try {
        if (!on) w.__blFlush && w.__blFlush();
        w.document.querySelectorAll('video').forEach(v => {
          if (on) {
            if (!v.paused) {
              v.__blWas = 1;
              v.pause();
            }
          } else if (v.__blWas) {
            v.__blWas = 0;
            v.play().catch(() => {});
          }
        });
      } catch (e) {}
    });
  }
  const W0 = id => F[id] && F[id].el.contentWindow;
  let glRecover = false;
  function glLost(id) {
    window.__blLost = (window.__blLost || 0) + 1;
    blEv("lost", id);
    if (ANDROID && id === 'L') return;
    if (id !== cur && F[id] && !F[id].showing && (ANDROID || !F[id].want)) {
      drop(id);
      return;
    }
    window.__blLostHid = document.hidden;
    if (document.hidden) {
      glRecover = id;
      return;
    }
    if (ANDROID && busy) {
      const iv = window.setInterval(() => {
        if (busy) return;
        window.clearInterval(iv);
        if (id === cur) glRebuild(id);else if (F[id] && !F[id].showing) drop(id);
      }, 200);
      return;
    }
    glRebuild(id);
  }
  const glRb = {};
  function glRebuild(id) {
    let c = [];
    try {
      c = JSON.parse(window.sessionStorage.getItem('blGlR') || '[]').filter(t => Date.now() - t < 120000);
    } catch (e) {}
    c.push(Date.now());
    try {
      window.sessionStorage.setItem('blGlR', JSON.stringify(c));
    } catch (e) {}
    if (c.length > 2) {
      window.location.replace('lite/');
      return;
    }
    if (id && id === cur && id !== 'L' && F[id] && !busy) {
      if (glRb[id]) return;
      glRb[id] = 1;
      const a = id === 'A' ? aStation() || 0 : 0;
      busy = true;
      drop(id);
      const r = ensure(id);
      r.want = true;
      r.ready.then(async () => {
        hold(id, false);
        await wait(200);
        if (id === 'A') {
          await bootA();
          if (a) window.setTimeout(() => {
            try {
              if (a === 2) W0('A').__seg.end();else {
                const S = W0('A').__S;
                S.s = a;
                S.goal = null;
                S.vel = 0;
              }
            } catch (e) {}
          }, 300);
        }
        r.el.style.transitionDuration = '0ms';
        r.el.style.zIndex = ++zc;
        r.el.classList.add('on');
        r.showing = true;
        r.want = false;
        glRb[id] = 0;
        busy = false;
        ui.showPrompt();
      });
      return;
    }
    const q = new URLSearchParams(window.location.search);
    q.set('lang', ui.lang);
    if (cur && cur !== 'L') {
      q.set('seg', cur);
      if (cur === 'A') q.set('act', aStation() || 0);
    }
    q.delete('tier');
    try {
      if (!window.__blLostHid) window.sessionStorage.setItem('blTier3', 'lite');
    } catch (e) {}
    window.location.replace(window.location.pathname + '?' + q.toString());
  }
  window.addEventListener('message', e => {
    if (e.origin === window.location.origin && e.data && e.data.blNoGL) window.location.replace('lite/');
  });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && glRecover) {
      const id = glRecover;
      glRecover = false;
      glRebuild(id === true ? cur : id);
    }
  });
  function openOut(u) {
    const a = document.createElement('a');
    a.href = u;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    window.setTimeout(() => a.remove(), 0);
  }
  window.__openOut = openOut;
  const call = (id, fn, ...a) => {
    try {
      const w = W0(id);
      const p = fn.split('.');
      let o = w;
      for (let i = 0; i < p.length - 1; i++) o = o[p[i]];
      return o[p[p.length - 1]](...a);
    } catch (e) {}
  };
  const ED = {
    start: false,
    end: false,
    startT: 0,
    endT: 0
  };
  let swallow = 0,
    swallowCap = 0,
    busy = false,
    gateT = 0;
  function edges() {
    const id = cur,
      w = W0(id);
    let s = false,
      e = false;
    if (!w || busy || !SEG[id] || id === 'L') return {
      s,
      e
    };
    try {
      if (id === 'F') {
        const f = w.__film;
        if (f && !f.busy && !f.modal) {
          s = f.cur === 0;
          e = f.cur === f.n - 1;
        }
      } else if (SEG[id].free) {
        s = e = true;
      } else if (w.__rp != null) {
        s = w.__rp <= .001;
        e = w.__rp >= .999;
      }
      if (viewOpen()) s = e = false;
    } catch (_) {}
    return {
      s,
      e
    };
  }
  function workOpen() {
    const id = cur;
    if (!F[id]) return false;
    return F[id].wins.some(w => {
      try {
        return !!w.document.querySelector('#bl-ui.view,#player.on,#ext.on,#info.on,body.bl-open,body.modal');
      } catch (e) {
        return false;
      }
    });
  }
  function viewOpen() {
    const id = cur;
    if (!F[id]) return false;
    if (id === 'G' && window.innerWidth < 600) {
      try {
        const g = W0('G').__g;
        if (g && (g.ck >= 0 || g.hov >= 0)) return true;
      } catch (e) {}
    }
    return F[id].wins.some(w => {
      try {
        return !!w.document.querySelector('#bl-ui.view,#player.on,#ext.on,#info.on,body.bl-open,body.modal');
      } catch (e) {
        return false;
      }
    });
  }
  let lastWheel = 0,
    gStart = 0,
    acc = 0;
  function onWheel(e, id) {
    if (id !== cur) return;
    if (sigOpen || askOpen) {
      e.preventDefault();
      e.stopImmediatePropagation();
      return;
    }
    if (workOpen()) {
      e.stopImmediatePropagation();
      return;
    }
    const n = now();
    const fresh = n - lastWheel > 220;
    lastWheel = n;
    if (fresh) {
      gStart = n;
      acc = 0;
      gUsed = false;
    }
    const stop = () => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    if (n < swallow || busy) {
      if (!fresh) swallow = Math.min(swallowCap, Math.max(swallow, n + 220));
      stop();
      return;
    }
    if (gStart < gateT || gStart < lockUntil + 1000 || moving() || gUsed || id === 'F' && gStart < filmT + 1500) {
      if (fresh && gStart < lockUntil + 1000 && gStart >= gateT) {
        const pe = ui.el.querySelector('.bl-prompt');
        if (pe) {
          pe.classList.add('fl');
          window.setTimeout(() => pe.classList.remove('fl'), 450);
        }
      }
      stop();
      return;
    }
    if (id === 'A') stop();
    if (id === 'F' && !walking) {
      try {
        W0('F').__fast = 1;
      } catch (_) {}
    }
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    acc = Math.max(-60, Math.min(60, acc + d));
    if (onCoda()) {
      stop();
      if (acc > 30) {
        gUsed = true;
        step(1, true);
      } else if (acc < -30) {
        gUsed = true;
        call('E', '__seg.back');
        lockUntil = now() + 600;
      }
      return;
    }
    if (!SEG[id].scene) {
      stop();
      return;
    }
    {
      const g = aStation(),
        dn = acc > 0 ? 1 : -1;
      if (g != null && (dn > 0 && g < 2 || dn < 0 && g > 0)) {
        stop();
        if (Math.abs(acc) > 30) {
          gUsed = true;
          call('A', '__seg.go', g + dn);
        }
        return;
      }
    }
    if (d > 0 && ED.end && gStart > ED.endT) {
      stop();
      if (acc > 30) {
        gUsed = true;
        step(1, true);
      }
    } else if (d < 0 && ED.start && gStart > ED.startT) {
      stop();
      if (acc < -30) {
        gUsed = true;
        step(-1, true);
      }
    }
  }
  let lockUntil = 0,
    gUsed = false,
    filmT = 0,
    clickQ = false;
  function aStation() {
    if (cur !== 'A') return null;
    try {
      const S = W0('A').__S;
      if (!S || !S.entered) return null;
      return S.goal != null ? Math.round(S.goal) : Math.round(S.s);
    } catch (e) {
      return null;
    }
  }
  function moving() {
    try {
      if (cur === 'A') {
        const S = W0('A').__S;
        return S.goal != null;
      }
      if (cur === 'F') return !!W0('F').__film.busy;
    } catch (e) {}
    return false;
  }
  const gl = document.getElementById('gl');
  function glitch() {
    SND('glitch', {
      seg: cur
    });
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gl.classList.remove('on');
    void gl.offsetWidth;
    gl.classList.toggle('h', window.innerWidth < window.innerHeight);
    gl.classList.add('on');
    window.setTimeout(() => gl.classList.remove('on'), 520);
  }
  const seaGl = (() => {
    const box = document.createElement('div');
    box.id = 'seaG';
    box.setAttribute('aria-hidden', 'true');
    const c = document.createElement('canvas'),
      F_ = document.createElement('i');
    F_.className = 'f';
    box.append(F_);
    const BD = [],
      FX = ['blur(7px) brightness(1.25)', 'blur(3px) saturate(1.8) brightness(1.15)', 'blur(12px)', 'hue-rotate(40deg) saturate(1.5) blur(2px)', 'blur(5px) brightness(.8)', 'hue-rotate(-50deg) brightness(1.2) blur(3px)', 'blur(9px) brightness(1.1)', 'saturate(2) blur(1px)'],
      NB = window.matchMedia('(pointer:coarse)').matches ? 5 : 8;
    const LG = TIER === 'lite';
    if (LG) F_.style.display = 'none';
    for (let i = 0; i < NB; i++) {
      const e = document.createElement('b');
      if (LG) {
        e.style.background = ['rgba(235,245,255,.10)', 'rgba(200,245,240,.09)', 'rgba(255,220,235,.08)', 'rgba(220,210,255,.09)', 'rgba(255,255,255,.06)'][i % 5];
        e.style.mixBlendMode = 'screen';
      } else {
        e.style.webkitBackdropFilter = FX[i];
        e.style.backdropFilter = FX[i];
      }
      box.append(e);
      BD.push(e);
    }
    box.append(c);
    document.body.appendChild(box);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return {
      faint() {},
      start() {},
      peak() {}
    };
    const x = c.getContext('2d'),
      W = 192,
      H = 108,
      P = ['#ffffff', '#eaf6ff', '#c8f5f2', '#ffd9ea', '#ddd0ff', '#fff4d0'];
    c.width = W;
    c.height = H;
    let t0 = -1e9,
      pk = -1e9,
      pkL = 0,
      end = 0,
      run = false,
      lt = 0;
    const env = n => Math.max(Math.max(0, 1 - (n - t0) / 220) * .72, n >= pk ? Math.max(0, n - pk < 160 ? 1 : 1 - (n - pk - 160) / pkL) : 0, n < end ? .14 : 0);
    const draw = n => {
      if (n >= end) {
        run = false;
        box.style.display = 'none';
        F_.style.opacity = 0;
        return;
      }
      window.requestAnimationFrame(draw);
      if (n - lt < 56) return;
      lt = n;
      const e = env(n);
      BD.forEach(b => {
        if (Math.random() > .35 + e * .65) {
          b.style.display = 'none';
          return;
        }
        b.style.display = 'block';
        b.style.top = (Math.random() * 100).toFixed(1) + '%';
        b.style.height = (1 + Math.random() * (e > .55 ? 17 : 5)).toFixed(1) + '%';
        b.style.left = (Math.random() * 65 - 15).toFixed(1) + '%';
        b.style.width = (25 + Math.random() * 80).toFixed(1) + '%';
      });
      F_.style.opacity = e > .5 ? Math.min(1, (e - .5) * 2.4).toFixed(2) : 0;
      x.clearRect(0, 0, W, H);
      const L = 2 + Math.floor(e * 12);
      for (let i = 0; i < L; i++) {
        x.globalAlpha = (.08 + .26 * Math.random()) * Math.min(1, e * 1.4);
        x.fillStyle = P[Math.floor(Math.random() * P.length)];
        x.fillRect(Math.floor(Math.random() * (W + 40)) - 40, Math.floor(Math.random() * H), 16 + Math.floor(Math.random() * 150), 1 + Math.floor(Math.random() * 2));
      }
      x.globalAlpha = .1 * e;
      x.fillStyle = '#000';
      for (let y = 0; y < H; y += 2) x.fillRect(0, y, W, 1);
    };
    const wake = () => {
      if (!run) {
        run = true;
        box.style.display = 'block';
        window.requestAnimationFrame(draw);
      }
    };
    return {
      faint(ms) {
        const n = window.performance.now();
        t0 = n - 170;
        end = Math.max(end, n + ms);
        wake();
      },
      start(ms) {
        const n = window.performance.now();
        t0 = n;
        end = Math.max(end, n + ms);
        wake();
      },
      peak(ms) {
        const n = window.performance.now();
        pk = n;
        pkL = Math.max(120, ms - 160);
        end = Math.max(end, n + ms);
        wake();
      }
    };
  })();
  let sgS = 0;
  const seaSnd = () => {
    const n = now();
    if (n - sgS > 1100) {
      sgS = n;
      SND('seaglitch', {});
    }
  };
  window.__glitch = () => {
    if (cur === 'A' && !busy) {
      glitch();
      seaGl.peak(420);
    }
  };
  let jumpQuiet = 0;
  window.__blNoTr = kk => now() < jumpQuiet || kk >= 0 && TIER === 'lite' && (kk === 2 || kk === 4);
  window.__filmGl = () => {
    if (TIER === 'lite' && cur === 'F' && !busy) seaGl.peak(560);
  };
  let sgZ = null;
  window.setInterval(() => {
    if (cur !== 'A' || busy) {
      sgZ = null;
      return;
    }
    let s;
    try {
      const S = W0('A').__S;
      if (!S || !S.entered) return;
      s = S.s;
    } catch (e) {
      return;
    }
    const z = s < 1.04 ? 't' : s > 1.96 ? 'i' : 'm';
    if ((sgZ === 't' || sgZ === 'i') && z === 'm') {
      seaGl.start(1300);
      seaSnd();
    }
    sgZ = z;
  }, 50);
  function onCodaOf() {
    try {
      return W0('E').__rp > .5;
    } catch (e) {
      return false;
    }
  }
  function onCoda() {
    if (cur !== 'E') return false;
    try {
      return W0('E').__rp > .99;
    } catch (e) {
      return false;
    }
  }
  let ty0 = null,
    tS = 0,
    tFired = false;
  function onTouch(e, id, mv, win) {
    if (id !== cur) return;
    if (sigOpen || askOpen) {
      if (mv) {
        e.preventDefault();
        e.stopImmediatePropagation();
      }
      return;
    }
    if (workOpen()) {
      tFired = true;
      e.stopImmediatePropagation();
      return;
    }
    const n = now(),
      y = e.touches[0] ? e.touches[0].clientY : 0;
    if (!mv) {
      ty0 = y;
      tS = n;
      tFired = false;
      return;
    }
    const stop = () => {
      e.preventDefault();
      e.stopImmediatePropagation();
    };
    if (n < swallow || busy || tS < gateT || tS < lockUntil || moving() || id === 'F' && tS < filmT) {
      stop();
      return;
    }
    if (ty0 == null) return;
    let dy = y - ty0;
    if (win && !win.__blFlip) dy = -dy;
    if (onCoda()) {
      stop();
      if (!tFired && dy > 50) {
        tFired = true;
        step(1, true);
      } else if (!tFired && dy < -50) {
        tFired = true;
        call('E', '__seg.back');
        lockUntil = now() + 600;
      }
      return;
    }
    if (!SEG[id].scene) {
      stop();
      return;
    }
    {
      const g = aStation(),
        dn = dy > 0 ? 1 : -1;
      if (g != null && (dn > 0 && g < 2 || dn < 0 && g > 0)) {
        stop();
        if (Math.abs(dy) > 50 && !tFired) {
          tFired = true;
          call('A', '__seg.go', g + dn);
        }
        return;
      }
    }
    if (dy > 0 && ED.end && tS > ED.endT) {
      stop();
      if (dy > 50 && !tFired) {
        tFired = true;
        step(1, true);
      }
    } else if (dy < 0 && ED.start && tS > ED.startT) {
      stop();
      if (dy < -50 && !tFired) {
        tFired = true;
        step(-1, true);
      }
    }
  }
  window.addEventListener('message', e => {
    const d = e.data;
    if (!d || !d.bl) return;
    let w = e.source,
      top = null;
    try {
      while (w && w.parent && w.parent !== window) w = w.parent;
      top = w;
    } catch (_) {}
    if (!top || !F[cur] || F[cur].el.contentWindow !== top) return;
    if (d.pre) {
      const k = d.pre > 0 ? nextOf(cur) : prevOf(cur);
      if (F[k] && F[k].loaded) {
        hold(k, false);
        if (k === 'A') call('A', '__seg.end');
      }
    }
    if (d.edge) step(d.edge);
    if (d.done) arrive(d.done);
  });
  const trBox = (() => {
    const b = document.createElement('div');
    b.id = 'trMood';
    b.setAttribute('aria-hidden', 'true');
    document.body.appendChild(b);
    return b;
  })();
  function trMood(id, o, r) {
    const dim = id === 'C' || id === 'G',
      cos = false;
    if (dim && id !== 'G' && !o.jump && TIER !== 'lite') seaGl.faint(650);
    if (TIER === 'lite' || o.jump || !(dim || cos) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      seaGl.peak(o.jump ? 680 : 540);
      return;
    }
    const ms = o.jump ? 900 : dim ? 700 : 1300;
    trBox.className = '';
    void trBox.offsetWidth;
    trBox.style.setProperty('--ms', ms + 'ms');
    trBox.className = dim ? 'flash' : 'halo';
    if (dim && r && r.el) {
      const el = r.el;
      el.style.filter = 'blur(16px) brightness(1.5)';
      window.requestAnimationFrame(() => {
        const od = el.style.transitionDuration || '600ms';
        el.style.transition = 'opacity ' + od + ' ease,filter ' + (ms + 150) + 'ms ease-out';
        el.style.filter = '';
        window.setTimeout(() => {
          el.style.transition = '';
        }, ms + 250);
      });
    }
    window.setTimeout(() => {
      trBox.className = '';
    }, ms + 100);
  }
  function step(d, auto) {
    if (busy || cur === 'L') return;
    if (cur === 'E' && d > 0) {
      go('A', 1, {
        how: 'return'
      });
      return;
    }
    if (cur === 'A' && d < 0) {
      go('E', -1, {
        how: 'fade'
      });
      return;
    }
    const to = d > 0 ? nextOf(cur) : prevOf(cur);
    if (TIER === 'lite' && SEG[to].scene && SEG[cur].scene) {
      try {
        seaSnd();
      } catch (e) {}
      go(to, d, {
        how: 'fade',
        jump: true,
        auto
      });
      return;
    }
    go(to, d, {
      how: SEG[to].scene ? 'fade' : 'cut',
      auto
    });
  }
  function arrive(d) {
    if (busy) return;
    const to = d > 0 ? nextOf(cur) : prevOf(cur);
    go(to, d, {
      how: 'settle'
    });
  }
  async function go(id, d, o) {
    if (busy) return;
    busy = true;
    const from = cur;
    if (TIER === 'lite') {
      if (from === 'A' && id === 'B' && d > 0) {
        seaGl.start(1500);
        seaSnd();
      }
      if (from === 'B' && id === 'A') seaSnd();
    }
    if (!SEG[id].scene && o.how !== 'fade') {
      const far = d > 0 ? nextOf(id) : prevOf(id);
      if (far !== from && hasRoom(far)) {
        const fr = ensure(far);
        if (!fr.loaded) await Promise.race([fr.ready, wait(3000)]);
      }
    }
    if (from === 'A' && id === 'B' && d > 0) {
      call('A', '__seg.leave');
      await wait(650);
      o.how = 'fade';
    }
    if (from === 'A' && id === 'E' && d < 0) {
      const er = ensure('E'),
        t0 = now();
      while (now() - t0 < 6000) {
        let ok = false;
        try {
          ok = er.loaded && W0('E').__coReady;
        } catch (e) {}
        if (ok) break;
        await wait(100);
      }
      try {
        const we = W0('E');
        we.__showAt = we.performance.now() + 2300;
        we.document.getElementById('intro').contentDocument.body.classList.remove('show');
      } catch (e) {}
      call('A', '__seg.warpOut');
      await wait(1500);
    }
    makeRoom(id, from);
    const r = ensure(id);
    r.want = true;
    if (!SEG[id].scene && d < 0) {
      const pv = prevOf(id);
      if (pv !== from && hasRoom(pv)) ensure(pv);
    }
    if (d > 0 && !SEG[id].scene) {
      const nx = nextOf(id);
      if (nx !== from && hasRoom(nx)) ensure(nx);
    }
    if (!r.loaded) {
      if (!from || !F[from] || !F[from].showing) veil.classList.add('on');
      await r.ready;
      await wait(900);
    } else {
      const age = now() - r.loadT;
      if (age < 900) await wait(900 - age);
    }
    hold(id, false);
    if (id === 'A') await bootA();
    const upW = k => {
      try {
        if (k === 'U') return W0('U');
        if (k === 'D' || k === 'E') return W0(k).document.getElementById('up').contentWindow;
      } catch (e) {}
      return null;
    };
    const upPair = from === 'D' && id === 'U' || from === 'U' && (id === 'E' || id === 'D') || from === 'E' && id === 'U' && !onCodaOf();
    if (upPair) {
      try {
        upW(id).__upSet(upW(from).__upState());
      } catch (e) {}
    }
    const segW = (k, file) => {
      const r = F[k];
      if (!r) return null;
      return r.wins.find(w => {
        try {
          return w.location.pathname.endsWith(file);
        } catch (e) {
          return false;
        }
      }) || null;
    };
    const seaPair = from === 'A' && id === 'B' || from === 'B' && id === 'A',
      filmPair = from === 'B' && id === 'F' || from === 'F' && id === 'B';
    const drawn = (w, n) => new Promise(res => {
      let i = 0;
      const t = window.setTimeout(res, 800);
      const f = () => {
        if (++i >= n) {
          window.clearTimeout(t);
          res();
        } else w.requestAnimationFrame(f);
      };
      w.requestAnimationFrame(f);
    });
    try {
      if (seaPair) {
        const a = segW(from, 'sea.html'),
          b = segW(id, 'sea.html');
        if (a && b) {
          b.__seaSet(a.__seaT(), a.__seaTSv && a.__seaTSv());
          await drawn(b, 3);
        }
      }
      if (filmPair) {
        const a = from === 'F' ? W0('F') : segW('B', 'film.html'),
          b = id === 'F' ? W0('F') : segW('B', 'film.html');
        if (a && b) {
          b.__fSet(a.__fT());
          await drawn(b, 3);
        }
      }
    } catch (e) {}
    if (id === 'A') {
      if (d > 0) call('A', '__seg.start');else call('A', '__seg.end');
      try {
        await drawn(W0('A'), 3);
      } catch (e) {}
    } else if (id === 'F') {
      try {
        const w = W0('F'),
          f = w.__film;
        f.set(d > 0 ? 0 : f.n - 1);
        if (d < 0) {
          w.__TF = 0;
          w.__tfT = 0;
          window.setTimeout(() => {
            w.__tfT = 1;
          }, 1100);
        }
      } catch (e) {}
    } else if (id === 'E' && o.how === 'fade' && d < 0) {
      try {
        W0('E').__go(1);
      } catch (e) {}
    } else if (!SEG[id].scene) {
      if (d > 0) call(id, '__seg.start');else call(id, '__seg.back');
      if (d > 0) window.setTimeout(() => {
        if (cur === id) call(id, '__seg.auto');
      }, 350);
    }
    {
      const t0 = now();
      while (now() - t0 < 2500) {
        let ok = true;
        try {
          if (W0(id).__visReady === false) ok = false;
        } catch (e) {}
        if (ok) break;
        await wait(60);
      }
    }
    if (o.how === 'return') {
      xJump = [6, 7, now(), 1600];
    }
    await wait(60);
    const dur = o.how === 'cut' ? 460 : o.jump ? 760 : o.how === 'settle' ? 700 : o.how === 'return' ? 450 : o.how === 'fade' && id === 'E' ? 350 : 600;
    const noG = TIER !== 'lite' && (seaPair || filmPair || from === 'E' && id === 'A' || from === 'A' && id === 'E');
    if (seaPair) {
      if (!noG) seaGl.peak(460);
    } else if (!noG) trMood(id, o, r);
    if (upPair || (seaPair || filmPair) && !noG) {
      gl.classList.toggle('c', seaPair || filmPair);
      glitch();
      window.setTimeout(() => gl.classList.remove('c'), 560);
    }
    r.el.style.transitionDuration = (upPair ? 160 : seaPair || filmPair ? 240 : dur) + 'ms';
    r.el.style.zIndex = ++zc;
    r.showing = true;
    r.el.classList.add('on');
    SND('segment', {
      from,
      to: id,
      dir: d,
      how: o.how
    });
    cur = id;
    veil.classList.remove('on');
    try {
      r.el.contentWindow.focus();
    } catch (e) {}
    ED.start = ED.end = false;
    if (SEG[id].scene) {
      swallow = now() + 900;
      swallowCap = now() + 2600;
    }
    sceneUI(id);
    await wait(dur + 40);
    if (from && from !== id && F[from]) {
      F[from].el.classList.remove('on');
      F[from].showing = false;
      hold(from, true);
    }
    if (SEG[id].scene) {
      gateT = now();
      lockUntil = now() + 4000;
    }
    r.want = false;
    busy = false;
    prune();
  }
  window.__blBuild = 'opt30';
  let idleAfter = 0,
    idleSt = null;
  function wantPages() {
    let l = wantAll();
    if (TIER === 'lite') {
      l = l.filter(k => RING.includes(k));
      if (cur === 'F') {
        let i = 0;
        try {
          i = W0('F').__film.cur;
        } catch (e) {}
        l = i <= 1 ? ['A', 'G'] : ['G'];
      }
      if (cur === 'G') l = [];
      if (cur === 'U') l = ['E'];
    }
    return fit(l);
  }
  function wantAll() {
    const c = cur;
    if (!c || c === 'L') return [];
    if (c === 'A') {
      const g = aStation() || 0;
      if (COARSE) return window.matchMedia('(pointer:coarse)').matches ? ['B', 'F'] : ['B', 'F', 'C', 'G'];
      return g < 1 ? ['E'] : g < 2 ? ['B'] : ['B', 'F'];
    }
    if (c === 'F') {
      let i = 0,
        n = 1;
      try {
        const f = W0('F').__film;
        i = f.cur;
        n = f.n;
      } catch (e) {}
      if (COARSE) return ANDROID ? ['C', 'G', 'B'] : ['A', 'B', 'C', 'G'];
      return i >= n - 1 ? ['C', 'G'] : i === 0 ? ['B', 'A'] : ['B'];
    }
    if (COARSE && c === 'E') return ['A', 'U'];
    if (COARSE && c === 'G') return ['D', 'U'];
    const nx = nextOf(c),
      pv = prevOf(c);
    if (SEG[c].scene) return SEG[nx].scene ? [nx, pv] : [nx, nextOf(nx), pv];
    return [nx, pv];
  }
  const COARSE = true;
  const idleSkip = k => {
    if (!COARSE) return false;
    if (cur === 'A') return (aStation() || 0) < 1;
    if (cur === 'F') {
      let i = 0,
        n = 1;
      try {
        const f = W0('F').__film;
        i = f.cur;
        n = f.n;
      } catch (e) {}
      return !(k === 'B' && i === 0) && !(k !== 'A' && k !== 'B' && i >= n - 4);
    }
    return cur === 'G' && k === 'F';
  };
  function release() {
    const keep = ANDROID ? new Set([cur, ...wantPages()]) : new Set([cur, ...wantPages(), 'A', 'B', 'F', ...(['A', 'B', 'F', 'C'].includes(cur) ? ['C', 'G'] : []), 'E']);
    if (!ANDROID && ['G', 'D', 'U', 'E'].includes(cur)) keep.delete('F');
    if (!ANDROID && window.matchMedia('(pointer:coarse)').matches && ['C', 'G', 'D', 'U', 'E'].includes(cur)) {
      const wp = wantPages();
      ['A', 'B'].forEach(k => {
        if (!wp.includes(k)) keep.delete(k);
      });
    }
    Object.keys(F).forEach(k => {
      if (k !== 'L' && !keep.has(k) && !F[k].showing && !F[k].want) drop(k);
    });
  }
  function prune() {
    if (cur === 'L') return;
    idleAfter = Math.max(idleAfter, now() + 1500);
    release();
  }
  function warming() {
    return Object.keys(F).some(k => !F[k].loaded || k !== cur && now() - (F[k].loadT || 0) < (k === 'A' ? 7200 : 2600));
  }
  window.__blLoadBusy = () => busy || now() < idleAfter || warming();
  window.setInterval(() => {
    if (!cur || cur === 'L' || busy || document.hidden) return;
    const g = aStation();
    if (g !== idleSt) {
      idleSt = g;
      if (g != null) idleAfter = Math.max(idleAfter, now() + 3500);
      return;
    }
    if (now() < idleAfter || moving() || !SEG[cur].scene && !onCoda() || viewOpen()) return;
    release();
    if (warming()) return;
    const k = wantPages().find(k => !F[k] && !idleSkip(k));
    if (k) ensure(k);
  }, 500);
  async function bootA() {
    for (let i = 0; i < 80; i++) {
      if (call('A', '__seg.boot')) return true;
      await wait(50);
    }
    return false;
  }
  const wait = ms => new Promise(r => window.setTimeout(r, ms));
  function sceneUI(id) {}
  function backClick() {
    if (!(busy || cur === 'L' || sigOpen || askOpen)) SND('back', {
      seg: cur
    });
    upb.classList.add('fl');
    window.setTimeout(() => upb.classList.remove('fl'), 450);
    if (busy || cur === 'L' || sigOpen || askOpen || walking) return;
    if (cur === 'F') {
      try {
        const f = W0('F').__film;
        if (f.busy) return;
        if (f.cur > 0) {
          f.go(-1);
          return;
        }
      } catch (e) {}
    }
    if (cur === 'A') {
      try {
        const S = W0('A').__S;
        if (S.goal != null || Math.abs(S.s - Math.round(S.s)) > .02) return;
      } catch (e) {}
    }
    oneStep(-1);
  }
  upb.addEventListener('click', e => {
    e.stopPropagation();
    backClick();
  });
  function promptClick() {
    if (!(busy || cur === 'L' || sigOpen || askOpen)) SND('prompt', {
      seg: cur
    });
    {
      const pe = ui.el.querySelector('.bl-prompt');
      pe.classList.add('fl');
      window.setTimeout(() => pe.classList.remove('fl'), 450);
    }
    if (busy || cur === 'L' || sigOpen || askOpen) return;
    if (cur === 'F') {
      try {
        const w = W0('F'),
          f = w.__film;
        if (f.busy) {
          clickQ = true;
          return;
        }
        if (f.cur < f.n - 1) {
          w.__fast = .6;
          f.go(1);
          return;
        }
      } catch (e) {}
    }
    if (cur === 'A') {
      try {
        const S = W0('A').__S,
          g = S.goal != null ? S.goal : Math.round(S.s);
        if (g < 2) {
          call('A', '__seg.go', g + 1);
          return;
        }
        if (S.goal != null || Math.abs(S.s - 2) > .02) return;
      } catch (e) {}
    }
    if (cur === 'E') {
      let p = 1;
      try {
        p = W0('E').__rp;
      } catch (e) {}
      if (p < .99) {
        call('E', '__seg.auto');
        return;
      }
    } else if (!SEG[cur].scene) {
      call(cur, '__seg.auto');
      return;
    }
    step(1, true);
  }
  const mfl = document.getElementById('mfl');
  let mfA = -1,
    mfLang = '';
  function mfLine(a) {
    const ko = ui.lang === 'ko',
      ph = window.innerWidth < 600;
    const M = window.BoliUI.MF[a];
    if (!M) return '';
    let t = ko ? M.ko.replace(/<br>/g, '').replace(/$/, '') : M.en;
    if (ph) {
      const k = ko ? t.indexOf('') : t.search(/,\s/);
      if (k > 8) t = t.slice(0, k);
    }
    return ko ? t : '“' + t + '”';
  }
  const sig = document.getElementById('sig'),
    sigC = sig.querySelector('canvas'),
    sigX = sigC.getContext('2d');
  let sigOpen = false,
    sigAct = 0,
    sigT0 = 0,
    glowT = 0;
  function sigGlow() {
    window.clearTimeout(glowT);
    ui.el.classList.remove('sig');
    void ui.el.offsetWidth;
    ui.el.classList.add('sig');
    glowT = window.setTimeout(() => ui.el.classList.remove('sig'), 3050);
  }
  function sigShow() {
    if (cur === 'L' || sigOpen) return;
    askHide();
    sigAct = (Math.round(xr) % 7 + 7) % 7;
    const ko = ui.lang === 'ko',
      A = window.BoliUI.ACTS[sigAct],
      M = window.BoliUI.MF[sigAct];
    if (!M) return;
    sig.querySelector('.k').textContent = ko ? A.ko : A.k;
    const t = sig.querySelector('.t');
    t.classList.toggle('ko', ko);
    t.innerHTML = ko ? M.ko.replace(/$/, '').replace(/<br>/g, '<span class="hp"></span><br>') : '“' + M.en + '”';
    sigOpen = true;
    sigT0 = now();
    document.documentElement.classList.add('m-sig');
    sig.classList.add('on');
    SND('signal', {
      open: 1,
      act: sigAct
    });
    window.requestAnimationFrame(sigDraw);
  }
  function sigHide() {
    if (!sigOpen) return;
    sigOpen = false;
    SND('signal', {
      open: 0
    });
    sig.classList.remove('on');
    document.documentElement.classList.remove('m-sig');
  }
  sig.querySelector('.x').onclick = sigHide;
  sig.querySelector('.veil').onclick = sigHide;
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') sigHide();
  });
  sig.addEventListener('wheel', e => e.preventDefault(), {
    passive: false
  });
  sig.addEventListener('touchmove', e => e.preventDefault(), {
    passive: false
  });
  ui.el.querySelector('.bl-logo').addEventListener('click', e => {
    e.stopPropagation();
    sigOpen ? sigHide() : sigShow();
  });
  const HERO = [{
    sq: 0,
    wob: 0,
    k: 1,
    sp: 1,
    amp: 1,
    warm: 0,
    pr: 0,
    st: 0,
    rip: 0
  }, {
    sq: .9,
    wob: 0,
    k: 1.8,
    sp: 1.5,
    amp: .8,
    warm: 0,
    pr: 0,
    st: 0,
    rip: 0
  }, {
    sq: 0,
    wob: 1,
    k: .7,
    sp: .6,
    amp: 1.3,
    warm: -.4,
    pr: 0,
    st: 0,
    rip: 0
  }, {
    sq: 0,
    wob: .2,
    k: .9,
    sp: .8,
    amp: 1,
    warm: 1,
    pr: 0,
    st: 0,
    rip: 0,
    beat: 1
  }, {
    sq: 0,
    wob: 0,
    k: 1.2,
    sp: 1,
    amp: 1,
    warm: 0,
    pr: 1,
    st: 0,
    rip: 0
  }, {
    sq: 0,
    wob: .1,
    k: 1,
    sp: .7,
    amp: .9,
    warm: .2,
    pr: 0,
    st: 1,
    rip: 0
  }, {
    sq: 0,
    wob: 0,
    k: 1,
    sp: 1,
    amp: 1.1,
    warm: .3,
    pr: 0,
    st: 0,
    rip: 1
  }];
  const STR = [{
    col: '232,242,255',
    a: .7,
    amp: .34,
    k: [3.1, 5.3, 9.7],
    sp: [.55, -.35, .9],
    ph: 0,
    w: 1.3
  }, {
    col: '140,222,240',
    a: .55,
    amp: .28,
    k: [2.3, 7.1, 11.3],
    sp: [.4, .7, -.5],
    ph: 1.7,
    w: 1.1
  }, {
    col: '255,200,140',
    a: .32,
    amp: .22,
    k: [4.2, 6.4, 13.1],
    sp: [-.3, .5, .8],
    ph: 3.1,
    w: 1
  }];
  function rim(x, c, R, h, t) {
    x.beginPath();
    for (let i = 0; i <= 120; i++) {
      const a = i / 120 * 6.2832,
        ca = Math.cos(a),
        sa = Math.sin(a);
      const n = 2 + h.sq * 4,
        sx = Math.sign(ca) * Math.pow(Math.abs(ca), 2 / n),
        sy = Math.sign(sa) * Math.pow(Math.abs(sa), 2 / n);
      const r = R * (1 + h.wob * .045 * Math.sin(3 * a + t * 1.3) + h.wob * .03 * Math.sin(5 * a - t * .9));
      const px = c + sx * r,
        py = c + sy * r;
      i ? x.lineTo(px, py) : x.moveTo(px, py);
    }
    x.closePath();
  }
  function sigDraw() {
    if (!sigOpen && now() - sigT0 > 800) return;
    window.requestAnimationFrame(sigDraw);
    const x = sigX,
      S = 224,
      c = S / 2,
      t = (now() - sigT0) / 1000,
      h = HERO[sigAct],
      beat = h.beat ? 1 + .05 * Math.pow(Math.max(0, Math.sin(t * 2.2)), 12) : 1,
      R = 60 * beat;
    x.clearRect(0, 0, S, S);
    x.save();
    x.globalCompositeOperation = 'lighter';
    let g = x.createRadialGradient(c, c, 0, c, c, R * 1.7);
    g.addColorStop(0, 'rgba(170,215,240,.10)');
    g.addColorStop(.55, 'rgba(120,180,220,.05)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    x.fillStyle = g;
    x.fillRect(0, 0, S, S);
    if (h.rip) for (let i = 0; i < 3; i++) {
      const u = (t * .35 + i / 3) % 1,
        rr = R * (1 + u * .7);
      x.beginPath();
      x.arc(c, c, rr, 0, 6.2832);
      x.strokeStyle = `rgba(200,230,255,${(.22 * (1 - u)).toFixed(3)})`;
      x.lineWidth = 1;
      x.stroke();
    }
    const passes = h.pr ? [[0, 0, null], [-2.2, 0, '255,110,120'], [2.2, 0, '110,160,255']] : [[0, 0, null]];
    for (const [dx, dy, pc] of passes) {
      x.save();
      x.translate(dx, dy);
      rim(x, c, R, h, t);
      x.strokeStyle = pc ? `rgba(${pc},.28)` : 'rgba(225,238,250,.42)';
      x.lineWidth = 1;
      x.shadowColor = 'rgba(170,220,255,.7)';
      x.shadowBlur = pc ? 0 : 8;
      x.stroke();
      x.save();
      rim(x, c, R * .97, h, t);
      x.clip();
      for (const [si, Sd] of STR.entries()) {
        let a = Sd.a;
        if (si === 2) a *= 1 + h.warm * .9;
        if (si === 1) a *= 1 - h.warm * .35;
        if (pc) a *= .35;
        const col = pc || Sd.col;
        x.beginPath();
        for (let i = 0; i <= 96; i++) {
          const u = i / 96,
            px = c + (u * 2 - 1) * R * .78,
            env = Math.pow(Math.sin(Math.PI * u), 2.2);
          let y = 0;
          for (let j = 0; j < 3; j++) y += Math.sin(Sd.k[j] * h.k * u * 6.2832 - t * Sd.sp[j] * h.sp * 2 + Sd.ph + j) * (j ? .45 / j : 1);
          const py = c + y * R * Sd.amp * h.amp * env * .5;
          i ? x.lineTo(px, py) : x.moveTo(px, py);
        }
        const lg = x.createLinearGradient(c - R, 0, c + R, 0);
        lg.addColorStop(0, `rgba(${col},0)`);
        lg.addColorStop(.3, `rgba(${col},${a.toFixed(3)})`);
        lg.addColorStop(.7, `rgba(${col},${a.toFixed(3)})`);
        lg.addColorStop(1, `rgba(${col},0)`);
        x.strokeStyle = lg;
        x.lineWidth = Sd.w;
        x.shadowColor = `rgba(${col},.8)`;
        x.shadowBlur = pc ? 0 : 5;
        x.stroke();
      }
      if (h.st && !pc) for (let i = 0; i < 9; i++) {
        const a = i * 2.39996,
          rr = R * (.25 + .6 * (i * .37 % 1)),
          tw = .5 + .5 * Math.sin(t * (1.3 + i * .4) + i);
        x.fillStyle = `rgba(235,242,255,${(.55 * tw).toFixed(3)})`;
        x.beginPath();
        x.arc(c + Math.cos(a + t * .05) * rr, c + Math.sin(a + t * .05) * rr, .9 + tw * .6, 0, 6.2832);
        x.fill();
      }
      x.restore();
      x.restore();
    }
    x.restore();
  }
  const ask = document.getElementById('ask'),
    askLog = ask.querySelector('.log'),
    askIn = ask.querySelector('input');
  let askOpen = false,
    KBI = null;
  const ASKT = window.GaonEvent.content.ASKUI;
  const XO = '<svg class="xo" viewBox="0 0 10 10" aria-hidden="true"><path d="M2.5 7.5L7.5 2.5M3.8 2.5h3.7v3.7" fill="none" stroke="currentColor" stroke-width="1"/></svg>';
  function askSay(cls, html) {
    const d = document.createElement('div');
    d.className = 'm ' + cls;
    d.innerHTML = html;
    askLog.appendChild(d);
    askLog.scrollTop = askLog.scrollHeight;
    return d;
  }
  const escH = t => String(t).replace(/[&<>"]/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;'
  })[c]);
  async function askSend(q) {
    q = q.trim();
    if (!q) return;
    askSay('q', escH(q));
    askIn.value = '';
    const d = askSay('a', '<span style="opacity:.5">···</span>');
    await wait(500);
    d.textContent = window.GaonEvent.content.answer(q);
    askLog.scrollTop = askLog.scrollHeight;
  }
  function askShow() {
    if (cur === 'L') return;
    sigHide();
    const ko = ui.lang === 'ko',
      T = ASKT[ko ? 'ko' : 'en'];
    askIn.placeholder = T.ph;
    ask.querySelector('form button').textContent = T.send;
    if (!askLog.children.length || askLog.dataset.l !== ui.lang) {
      askLog.innerHTML = '';
      askLog.dataset.l = ui.lang;
      ask.querySelector('.hd').textContent = T.title;
      ask.setAttribute('aria-label', T.title);
      askIn.setAttribute('aria-label', T.ph);
      askSay('a', escH(T.hello) + '<div class="nt">' + escH(T.note) + '</div>');
    }
    askOpen = true;
    SND('ask', {
      open: 1
    });
    document.documentElement.classList.add('m-ask');
    ask.classList.add('on');
    window.setTimeout(() => {
      if (window.innerWidth >= 600) askIn.focus();
    }, 350);
  }
  function askHide() {
    if (!askOpen) return;
    askOpen = false;
    SND('ask', {
      open: 0
    });
    ask.classList.remove('on');
    document.documentElement.classList.remove('m-ask');
    askIn.blur();
  }
  ask.querySelector('form').addEventListener('submit', e => {
    e.preventDefault();
    askSend(askIn.value);
  });
  ask.querySelector('.chips').addEventListener('click', e => {
    const b = e.target.closest('button');
    if (b) askSend(b.textContent);
  });
  askLog.addEventListener('click', e => {
    const b = e.target.closest('[data-c]');
    if (!b) return;
    const T = ASKT[ui.lang === 'ko' ? 'ko' : 'en'],
      v = b.dataset.c,
      old = b.innerHTML;
    const done = () => {
      b.textContent = T.copied;
      window.setTimeout(() => {
        b.innerHTML = old;
      }, 1400);
    };
    try {
      navigator.clipboard.writeText(v).then(done, () => {
        const r = document.createRange();
        r.selectNodeContents(b);
        window.getSelection().removeAllRanges();
        window.getSelection().addRange(r);
      });
    } catch (_) {}
  });
  askLog.addEventListener('click', e => {
    const a = e.target.closest('a[href]');
    if (a) {
      e.preventDefault();
      openOut(a.href);
    }
  });
  ask.querySelector('.x').onclick = askHide;
  ask.querySelector('.veil').onclick = askHide;
  window.addEventListener('keydown', e => {
    if (e.key === 'Escape') askHide();
  });
  ask.addEventListener('wheel', e => {
    if (!e.target.closest('.log')) e.preventDefault();
  }, {
    passive: false
  });
  ui.el.querySelector('.bl-ask').addEventListener('click', e => {
    e.stopPropagation();
    e.preventDefault();
    askOpen ? askHide() : askShow();
  }, true);
  let walking = false,
    walkTo_ = null;
  const actNow = () => (Math.round(xr) % 7 + 7) % 7;
  const settled = () => {
    if (busy || cur === 'L' || !cur) return false;
    if (cur === 'E') return onCoda();
    if (!SEG[cur].scene) return false;
    if (moving()) return false;
    if (cur === 'A') {
      try {
        const S = W0('A').__S;
        if (S.goal != null || Math.abs(S.s - Math.round(S.s)) > .02) return false;
      } catch (e) {
        return false;
      }
    }
    return Math.abs(xr - Math.round(xr)) < .05;
  };
  async function untilSettled(ms) {
    const t = now();
    while (now() - t < ms) {
      if (settled()) return true;
      await wait(120);
    }
    return false;
  }
  function oneStep(dir) {
    if (cur === 'A') {
      let g = 0;
      try {
        g = Math.round(W0('A').__S.s);
      } catch (e) {}
      if (dir > 0 && g < 2 || dir < 0 && g > 0) {
        call('A', '__seg.go', g + dir);
        return;
      }
      step(dir, true);
      return;
    }
    if (cur === 'E') {
      if (dir > 0) step(1, true);else {
        call('E', '__seg.back');
      }
      return;
    }
    if (cur === 'F') {
      try {
        const w = W0('F'),
          f = w.__film;
        if (dir > 0 && f.cur < f.n - 1 || dir < 0 && f.cur > 0) {
          w.__fast = .38;
          f.go(dir);
          return;
        }
      } catch (e) {}
    }
    step(dir, true);
  }
  const ACT_SEG = ['A', 'A', 'A', 'F', 'G', 'U', 'E'];
  async function jumpDirect(a, dirHint) {
    if (busy || walking) return false;
    const c = actNow();
    let d = ((a - c) % 7 + 7) % 7;
    if (d === 0) return true;
    const dir = dirHint || (d <= 3 ? 1 : -1);
    const dist = dir > 0 ? d : 7 - d;
    const id = ACT_SEG[a];
    if (dist < 2 || cur === 'A' && id === 'A') return false;
    const r = ensure(id);
    if (!r.loaded) await Promise.race([r.ready, wait(4000)]);
    if (id === 'E') {
      try {
        W0('E').__go(1);
      } catch (e) {}
    }
    jumpQuiet = now() + 3500;
    try {
      seaSnd();
    } catch (e) {}
    await go(id, dir, {
      how: 'fade',
      jump: true
    });
    if (id === 'A') {
      call('A', '__seg.go', a);
    }
    return true;
  }
  async function jumpTo(a, dirHint) {
    if (cur === 'L' || sigOpen || askOpen) return;
    a = (a % 7 + 7) % 7;
    if (await jumpDirect(a, dirHint)) return;
    walkTo_ = a;
    if (walking) return;
    walking = true;
    try {
      for (let n = 0; n < 40; n++) {
        if (!(await untilSettled(15000))) break;
        const c = actNow(),
          t = walkTo_;
        if (c === t) break;
        let d = ((t - c) % 7 + 7) % 7;
        const dir = dirHint || (d <= 3 ? 1 : -1);
        dirHint = dir;
        oneStep(dir);
        await wait(400);
      }
    } finally {
      walking = false;
      walkTo_ = null;
      window.setTimeout(() => {
        try {
          if (!walking) W0('F').__fast = 1;
        } catch (e) {}
      }, 1500);
    }
  }
  {
    const ru = () => ui.el.querySelector('.bl-ruler');
    let x0 = null,
      moved = false;
    ui.el.addEventListener('pointerdown', e => {
      if (!e.target.closest('.bl-ruler')) return;
      x0 = e.clientX;
      moved = false;
    }, true);
    window.addEventListener('pointerup', e => {
      if (x0 == null) return;
      const dx = e.clientX - x0;
      x0 = null;
      if (Math.abs(dx) < 24) return;
      moved = true;
      const dir = dx < 0 ? 1 : -1;
      if (walking) return;
      jumpTo(actNow() + dir, dir);
    }, true);
    ui.el.addEventListener('click', e => {
      if (moved && e.target.closest('.bl-ruler')) {
        e.stopPropagation();
        e.preventDefault();
        moved = false;
      }
    }, true);
  }
  function setLang(l) {
    try {
      window.window.GaonEvent.lang = l;
      window.localStorage.setItem('bl_lang', l);
    } catch (e) {}
    ui.setLang(l);
    document.documentElement.lang = l === 'ko' ? 'ko' : 'en';
    preFonts();
    Object.keys(F).forEach(id => {
      if (id === 'L') return;
      if (id !== cur) {
        if (!F[id].showing) drop(id);
        return;
      }
      if (id === 'E') {
        try {
          W0('E').document.getElementById('up').contentWindow.location.reload();
        } catch (e) {}
      }
      if (id === 'G' || id === 'C' || id === 'D' || id === 'U') {
        const r = F[id];
        r.wins = [];
        r.loaded = false;
        r.el.src = srcFor(id);
        r.ready = new Promise(res => r.el.addEventListener('load', () => {
          r.loaded = true;
          r.loadT = now();
          instrument(r.el.contentWindow, id);
          res();
        }, {
          once: true
        }));
        return;
      }
      if (id === 'F') {
        let k = 0;
        try {
          k = W0('F').__film.cur;
        } catch (e) {}
        const r = F.F;
        r.wins = [];
        r.el.src = srcFor('F', 'k=' + k);
        r.ready = new Promise(res => r.el.addEventListener('load', () => {
          instrument(r.el.contentWindow, 'F');
          res();
        }, {
          once: true
        }));
        return;
      }
      F[id].wins.forEach(w => {
        try {
          const r = w.document.getElementById('bl-ui');
          if (r && r.classList.contains('ko') !== (l === 'ko')) {
            const b = r.querySelector('.bl-lang');
            b && b.click();
          }
        } catch (e) {}
      });
    });
    if (cur === 'L') ensure('A');else prune();
  }
  window.__setLang = setLang;
  function preFonts() {
    if (ui.lang !== 'ko' || !document.fonts) return;
    try {
      const t = window.BoliUI.MF.map(m => m.ko).join('').replace(/<br>/g, '') + '';
      document.fonts.load('300 24px "GAON Event Serif"', t).catch(() => {});
    } catch (e) {}
  }
  preFonts();
  let lastSt = null,
    xr = 0,
    xJump = null,
    lastT = now(),
    endWas = false,
    startWas = false;
  let segX = () => {
    const id = cur,
      s = SEG[id];
    if (!s) return 0;
    const w = W0(id);
    let p = 0;
    try {
      p = w.__rp || 0;
    } catch (e) {}
    p = Math.max(0, Math.min(1, p));
    return s.x0 + (s.x1 - s.x0) * p;
  };
  if (Q.has('x')) {
    const fx = +Q.get('x');
    segX = () => fx;
  }
  function tick() {
    window.requestAnimationFrame(tick);
    if (cur && held[cur]) hold(cur, false);
    const n = now(),
      dt = Math.min(.05, (n - lastT) / 1000);
    lastT = n;
    const e = edges();
    if (e.e && !endWas) ED.endT = n;
    if (e.s && !startWas) ED.startT = n;
    endWas = ED.end = e.e;
    startWas = ED.start = e.s;
    {
      let st = -1;
      try {
        if (cur === 'A') {
          const S = W0('A').__S;
          const r = Math.round(S.s);
          if (S.goal == null && Math.abs(S.s - r) < .012) st = 'A' + r;
        } else if (cur === 'F') {
          const f = W0('F').__film;
          if (!f.busy) st = 'F' + f.cur;
        } else if (onCoda()) st = 'E';
      } catch (_) {}
      if (st !== -1 && st !== lastSt) {
        if (lastSt !== null && !busy && cur !== 'F') lockUntil = Math.max(lockUntil, n + 4000);
        if (cur === 'F') filmT = n;
        lastSt = st;
      } else if (st === -1 && !busy && cur !== 'F') lastSt = -1;
    }
    if (clickQ) {
      try {
        if (cur !== 'F' || sigOpen || askOpen) clickQ = false;else if (!busy) {
          const w = W0('F'),
            f = w.__film;
          if (!f.busy) {
            clickQ = false;
            if (!f.modal) {
              if (f.cur < f.n - 1) {
                w.__fast = .6;
                f.go(1);
              } else step(1, true);
            }
          }
        }
      } catch (_) {
        clickQ = false;
      }
    }
    const x = segX();
    if (xJump) {
      const [a, b, t0, du] = xJump,
        k = Math.min(1, (n - t0) / du),
        ez = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
      xr = a + (b - a) * ez;
      if (k >= 1) {
        xJump = null;
        xr = b % 7;
      }
    } else {
      let df = x - xr;
      df = (df % 7 + 10.5) % 7 - 3.5;
      xr = ((xr + df * (1 - Math.exp(-dt * 16))) % 7 + 7) % 7;
      if (Math.abs(df) < .002) xr = x;
    }
    ui.rulerAt(xr);
    try {
      PROG.tick(xr);
    } catch (e) {}
    {
      if (!upb.parentNode) ui.el.appendChild(upb);
      upText();
      const kp = ui.el.querySelector('.bl-prompt');
      let o = 0;
      if (kp && kp !== upb && kp.classList.contains('bx') && cur !== 'L' && !(cur === 'A' && actNow() === 0)) o = +window.getComputedStyle(kp).opacity || 0;
      upb.style.opacity = o;
      upb.style.pointerEvents = o > .3 ? 'auto' : 'none';
    }
    {
      const tr = busy || cur && SEG[cur] && !SEG[cur].scene && !(cur === 'E' && onCoda());
      document.documentElement.classList.toggle('m-tr', tr);
    }
    const vo = viewOpen();
    try {
      window.BoliSound && window.BoliSound.frame && window.BoliSound.frame(sndState(vo));
    } catch (e) {}
    ui.el.classList.toggle('xview', vo);
    document.documentElement.classList.toggle('m-view', vo);
    document.documentElement.classList.toggle('m-menu', ui.el.classList.contains('menu'));
    document.documentElement.classList.toggle('ph', window.innerWidth < 600);
    document.documentElement.classList.toggle('sF', cur === 'F');
    document.documentElement.classList.toggle('sG', cur === 'G');
    {
      const a = Math.round(xr) % 7,
        on = cur !== 'L' && Math.abs(xr - Math.round(xr)) < .03 && !busy && !document.documentElement.classList.contains('m-loading');
      if (on && a !== mfA) {
        mfA = a;
        sigGlow();
      }
    }
    {
      let want = 'next';
      if (cur === 'F') {
        try {
          const f = W0('F').__film;
          if (f.cur < f.n - 1) want = 'sound';
        } catch (_) {}
      }
      if (cur === 'E') {
        try {
          if (W0('E').__rp > .99) want = 'back';
        } catch (_) {}
      }
      if (want !== ui.__pw) {
        ui.__pw = want;
        ui.set({
          prompt: want
        });
      }
    }
    if (cur === 'L' && !busy && F.L && !F.L.handed) {
      try {
        const S = W0('L').__S;
        if (S && S.entered) {
          F.L.handed = 1;
          enterHome();
        }
      } catch (_) {}
    }
  }
  function logoPts(Lw) {
    return new Promise((res, rej) => {
      const LF = Lw.eval('LFv'),
        src = Lw.eval('LOGO_SRC');
      const im = new Image();
      im.onload = () => {
        const n = 256,
          c = document.createElement('canvas');
        c.width = c.height = n;
        const x = c.getContext('2d');
        x.drawImage(im, 0, 0, n, n);
        const d = x.getImageData(0, 0, n, n).data;
        const W = Lw.innerWidth,
          H = Lw.innerHeight,
          mn = Math.min(W, H),
          sz = LF[0] * mn,
          cx = W / 2,
          cy = H / 2 - LF[1] * mn,
          out = [];
        for (let y = 0; y < n; y++) for (let i = 0; i < n; i++) if (d[(y * n + i) * 4] > 128) out.push([cx + (i / n - .5) * sz, cy + (y / n - .5) * sz]);
        res(out);
      };
      im.onerror = rej;
      im.src = src;
    });
  }
  async function enterHome() {
    busy = true;
    SND('enter', {});
    veil.style.transitionDuration = '800ms';
    veil.classList.add('on');
    await wait(800);
    idleAfter = now() + 5500;
    hold('B', true);
    hold('F', true);
    const Lw = W0('L');
    try {
      Lw.__S.morphStart = 1e12;
    } catch (e) {}
    const r = ensure('A');
    await r.ready;
    hold('A', false);
    r.want = true;
    try {
      const pts = await logoPts(Lw);
      W0('A').__introFrom(pts);
    } catch (e) {}
    await bootA();
    await wait(60);
    r.el.style.transitionDuration = '650ms';
    r.el.style.zIndex = ++zc;
    r.el.classList.add('on');
    r.showing = true;
    cur = 'A';
    await wait(650);
    veil.style.transitionDuration = '700ms';
    veil.classList.remove('on');
    window.setTimeout(() => {
      document.documentElement.classList.remove('m-loading');
      ui.showPrompt();
      window.__blEntered = 1;
    }, 2400);
    await wait(900);
    drop('L');
    r.want = false;
    gateT = now();
    busy = false;
    prune();
  }
  if (Q.has('tour')) {
    const R = Math.max(1, +Q.get('tour') || 2),
      DW = (+Q.get('dwell') || 8) * 1000;
    const NM = ['Awakening', 'MOLD', 'Sea World', 'Film', 'Dimension', 'Cosmos', 'Coda'];
    const hud = document.createElement('div');
    hud.style.cssText = 'position:fixed;right:8px;bottom:8px;z-index:2147483647;font:11px/1.4 ui-monospace,Menlo,monospace;color:#fff;background:rgba(0,0,0,.6);padding:3px 8px;border-radius:4px;pointer-events:none';
    document.body.appendChild(hud);
    let n = 0;
    const t0 = Date.now();
    let txt = '';
    const show = () => {
      hud.textContent = 'tour ' + txt + ' · ' + Math.round((Date.now() - t0) / 1000) + 's';
    };
    window.setInterval(show, 1000);
    const say = (t, log) => {
      txt = t;
      show();
      if (log) try {
        blEv("tour", log);
      } catch (e) {}
    };
    try {
      navigator.wakeLock && navigator.wakeLock.request('screen').catch(() => {});
    } catch (e) {}
    (async () => {
      say('loading');
      while (!window.__blEntered) {
        try {
          const L = W0('L'),
            S = L && L.__S,
            d = L && L.document,
            en = d && d.getElementById('enter');
          if (S && !S.entered && en && !en.classList.contains('off')) {
            await wait(1500);
            (d.getElementById('enterQuiet') || en).click();
          }
        } catch (e) {}
        await wait(500);
      }
      await wait(3000);
      let last = -1,
        stuck = 0;
      while (n < R * 7) {
        const ok = await untilSettled(25000);
        const a = actNow();
        if (!ok) {
          stuck++;
          say('stuck at ' + NM[a], ' ' + NM[a]);
          if (stuck > 3) break;
        } else stuck = 0;
        if (a !== last) {
          if (last >= 0) n++;
          last = a;
          say(Math.min(R, Math.floor(n / 7) + 1) + '/' + R + ' ' + NM[a], NM[a]);
          const nm = NM[a];
          window.setTimeout(() => {
            try {
              window.__labShot && window.__labShot(nm);
            } catch (e) {}
          }, 3000);
          await wait(DW);
        } else await wait(1200);
        if (n >= R * 7) break;
        oneStep(1);
        await wait(600);
      }
      say(stuck > 3 ? 'stopped' : 'done', "end");
      window.__tourDone = 1;
    })();
  }
  const PROG = (() => {
    const el = document.createElement('nav');
    el.id = 'blProg';
    el.setAttribute('aria-label', 'Acts');
    const line = document.createElement('i');
    el.appendChild(line);
    const A = window.BoliUI && window.BoliUI.ACTS || [];
    const bs = [];
    for (let k = 0; k < 7; k++) {
      const b = document.createElement('button');
      b.type = 'button';
      const sp = document.createElement('span');
      b.appendChild(sp);
      b.addEventListener('pointerenter', () => {
        if (TIER === 'lite' || cur === 'L') return;
        try {
          const id = ACT_SEG[k];
          if (id && id !== cur) {
            const r = ensure(id);
            r.want = true;
            window.clearTimeout(r.__hw);
            r.__hw = window.setTimeout(() => {
              if (cur !== id) r.want = false;
            }, 8000);
          }
        } catch (e) {}
      });
      b.addEventListener('click', e => {
        e.stopPropagation();
        if (cur === 'L' || sigOpen || askOpen) return;
        b.classList.remove('go');
        void b.offsetWidth;
        b.classList.add('go');
        window.setTimeout(() => b.classList.remove('go'), 1400);
        const a = actNow();
        if (k === a) return;
        const d = ((k - a) % 7 + 7) % 7;
        jumpTo(k, d <= 3 ? 1 : -1);
      });
      el.appendChild(b);
      bs.push(b);
    }
    document.body.appendChild(el);
    let L = '',
      last = -1;
    const names = () => {
      if (ui.lang === L) return;
      L = ui.lang;
      bs.forEach((b, k) => {
        const a = A[k] || {};
        const n = ui.lang === 'ko' ? a.ks || a.ko || '' : a.s || a.k || '';
        b.firstChild.textContent = n;
        b.setAttribute('aria-label', n);
      });
    };
    let firstT = 0,
      nudged = 0;
    return {
      tick(x) {
        names();
        const on = !!window.__blEntered && cur && cur !== 'L' && !workOpen() && !(() => {
          try {
            return !!W0(cur).document.querySelector('#info.on');
          } catch (e) {
            return false;
          }
        })();
        el.classList.toggle('on', on);
        const a = (Math.round(x) % 7 + 7) % 7;
        if (a !== last) {
          last = a;
          bs.forEach((b, k) => {
            b.classList.toggle('cur', k === a);
            b.classList.toggle('done', k < a);
            b.classList.toggle('nx', k === (a + 1) % 7);
          });
          if (!el.__beam) {
            el.__beam = document.createElement('u');
            el.__beam.className = 'beam';
            el.appendChild(el.__beam);
          }
          const bm = el.__beam;
          if (a < 6) {
            const p = bs[a],
              q = bs[a + 1];
            bm.style.display = '';
            bm.style.top = p.offsetTop + p.offsetHeight / 2 + 'px';
            bm.style.setProperty('--d', q.offsetTop - p.offsetTop - 12 + 'px');
          } else bm.style.display = 'none';
        }
        const H = el.clientHeight - (bs[0].offsetHeight || 26);
        line.style.height = Math.max(0, Math.min(1, x / 6)) * H + 'px';
        {
          const p = ui.el.querySelector('.bl-prompt:not(.up)');
          const vis = p && p.offsetParent && +window.getComputedStyle(p).opacity > .3;
          const N = window.__NG || (window.__NG = {
            a: -1,
            t: 0,
            k: 0,
            last: 0,
            warm: false
          });
          if (on && cur === 'A' && a <= 2) {
            const n = now();
            if (N.a !== a) {
              N.a = a;
              N.t = n;
              N.k = 0;
              N.warm = a === 0;
            }
            if (vis && !busy) {
              const gap = N.k === 0 ? N.warm ? 0 : 3500 : N.warm && N.k === 1 ? 2000 : 5500,
                ref = N.k === 0 ? N.t : N.last;
              if (n - ref >= gap) {
                N.k++;
                N.last = n;
                p.classList.remove('nudge');
                void p.offsetWidth;
                p.classList.add('nudge');
              }
            }
          } else N.a = -1;
        }
      }
    };
  })();
  {
    const rs = () => {
      const N = window.__NG;
      if (N) {
        N.t = now();
        N.k = 0;
        N.warm = false;
      }
    };
    ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(e => window.addEventListener(e, rs, {
      capture: true,
      passive: true
    }));
    window.setInterval(() => {
      document.querySelectorAll('iframe').forEach(f => {
        try {
          const w = f.contentWindow;
          if (w && !w.__nudgeRs) {
            w.__nudgeRs = 1;
            ['pointerdown', 'wheel', 'keydown', 'touchstart'].forEach(e => w.addEventListener(e, rs, {
              capture: true,
              passive: true
            }));
          }
        } catch (e) {}
      });
    }, 1500);
  }
  const NP_PLAY = '<i></i><i></i><i></i>',
    NP_STOP = NP_PLAY;
  let npOn = null;
  function npSync(force) {
    const t = ui.el.querySelector('.bl-theme .np');
    if (!t) return;
    let on = false;
    try {
      on = !!(window.BoliSound && window.BoliSound.soundOn());
    } catch (e) {}
    if (on !== npOn || force) {
      npOn = on;
      t.innerHTML = on ? NP_PLAY : NP_STOP;
      t.classList.toggle('on', on);
    }
  }
  window.setInterval(() => npSync(false), 400);
  {
    const TH = window.GaonEvent.content.THEMES;
    const tl = ui.el.querySelector('.bl-tl');
    if (tl) {
      const t = document.createElement('p');
      t.className = 'bl-theme';
      t.style.opacity = 0;
      tl.appendChild(t);
      let la = -1,
        ll = '';
      let pa = -1,
        pT = 0;
      window.setInterval(() => {
        if (!window.__blEntered) return;
        let a = 0;
        try {
          a = actNow();
        } catch (e) {
          return;
        }
        const l = ui.lang === 'ko' ? 'ko' : 'en';
        if (a === la && l === ll) {
          pa = -1;
          return;
        }
        if (a !== pa) {
          pa = a;
          pT = Date.now();
          return;
        }
        if (Date.now() - pT < 700 && ll) return;
        la = a;
        ll = l;
        t.style.opacity = 0;
        window.setTimeout(() => {
          t.innerHTML = '<i>[</i><span><b class="np" role="button" tabindex="0"></b><em class="npl">' + (l === 'ko' ? "지금 장면: " : "NOW IN: ") + '</em>' + TH[l][a] + '</span><i>]</i>';
          npSync(true);
          t.classList.toggle('ko', l === 'ko');
          fit();
          t.style.opacity = 1;
        }, la === -1 ? 0 : 450);
      }, 300);
      const fit = () => {
        const kids = [...tl.children].filter(e => e !== t && !e.classList.contains('bl-lite') && !e.classList.contains('bl-litepop') && e.offsetWidth > 0);
        if (kids.length < 2) return;
        const R = tl.getBoundingClientRect(),
          rs = kids.map(e => e.getBoundingClientRect()),
          L0 = Math.min(...rs.map(r => r.left)),
          R0 = Math.max(...rs.map(r => r.right)),
          k = (ui.lang || '') + window.innerWidth,
          w = fit.m && fit.m[k] > R0 - L0 ? fit.m[k] : R0 - L0;
        (fit.m = fit.m || {})[k] = w;
        if (w >= t.scrollWidth - 1) {
          t.style.left = L0 - R.left + 'px';
          t.style.width = w + 'px';
          t.classList.add('fit');
        } else {
          t.style.width = '';
          t.classList.remove('fit');
        }
      };
      window.addEventListener('resize', () => window.setTimeout(fit, 200));
      window.setInterval(fit, 2000);
    }
  }
  const startAt = Q.get('seg');
  if (Q.has('empty') || startAt && SEG[startAt] && startAt !== 'L') document.documentElement.classList.remove('m-loading');
  if (Q.has('empty')) {
    cur = 'U';
  } else if (startAt && SEG[startAt] && startAt !== 'L') {
    const r = ensure(startAt, Q.get('sx') || '');
    r.ready.then(async () => {
      hold(startAt, false);
      await wait(200);
      if (startAt === 'A') {
        await bootA();
        const a = +(Q.get('act') || 0);
        if (a) window.setTimeout(() => {
          try {
            if (a === 2) W0('A').__seg.end();else {
              const S = W0('A').__S;
              S.s = a;
              S.goal = null;
              S.vel = 0;
            }
          } catch (e) {}
        }, 300);
      }
      r.el.style.transitionDuration = '0ms';
      r.el.classList.add('on');
      r.showing = true;
      cur = startAt;
      sceneUI(startAt);
      ui.showPrompt();
      if (!Q.has('solo')) prune();
    });
  } else {
    document.documentElement.classList.add('m-loading');
    const r = ensure('L');
    r.ready.then(() => {
      r.el.classList.add('on');
      r.showing = true;
      cur = 'L';
      window.setTimeout(() => ensure('A'), 400);
    });
  }
  window.requestAnimationFrame(tick);
  window.__site = {
    go,
    step,
    jumpTo,
    get cur() {
      return cur;
    },
    F,
    held,
    ED,
    edges,
    get busy() {
      return busy;
    },
    get sw() {
      return swallow;
    }
  };
})();
  },
});
