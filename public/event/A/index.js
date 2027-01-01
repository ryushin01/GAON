GaonEvent.page("A/index", {
  uses: ["kit/ui"],
  flip: true,
  lang: "",
  htmlClass: "",
  body: {},
  css: `@font-face {
  font-family: 'Antonio';
  font-style: normal;
  font-weight: 200;
  font-display: swap;
  src: url(@@/kit/gf/33bb94bf72.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Antonio';
  font-style: normal;
  font-weight: 200;
  font-display: swap;
  src: url(@@/kit/gf/e6c20982d2.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Antonio';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(@@/kit/gf/33bb94bf72.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Antonio';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(@@/kit/gf/e6c20982d2.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Cinzel';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/060f4e560f.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Cinzel';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/30d2fd5284.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Cinzel';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(@@/kit/gf/060f4e560f.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Cinzel';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(@@/kit/gf/30d2fd5284.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Cormorant Garamond';
  font-style: italic;
  font-weight: 300;
  font-display: swap;
  src: url(@@/kit/gf/0365c55734.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Cormorant Garamond';
  font-style: italic;
  font-weight: 300;
  font-display: swap;
  src: url(@@/kit/gf/fe99e30326.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Cormorant Garamond';
  font-style: italic;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/0365c55734.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Cormorant Garamond';
  font-style: italic;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/fe99e30326.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Cormorant Garamond';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/637adaf141.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Cormorant Garamond';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/d212715524.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(@@/kit/gf/821315e543.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 300;
  font-display: swap;
  src: url(@@/kit/gf/68f91ab6ef.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/821315e543.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'JetBrains Mono';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/68f91ab6ef.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Big Shoulders Display';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(@@/kit/gf/75ea2b5584.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Big Shoulders Display';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(@@/kit/gf/48e1b4bfb0.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Big Shoulders Display';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url(@@/kit/gf/75ea2b5584.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Big Shoulders Display';
  font-style: normal;
  font-weight: 700;
  font-display: swap;
  src: url(@@/kit/gf/48e1b4bfb0.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/749a308406.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url(@@/kit/gf/1ab1ad5590.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(@@/kit/gf/749a308406.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 500;
  font-display: swap;
  src: url(@@/kit/gf/1ab1ad5590.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(@@/kit/gf/749a308406.woff2) format('woff2');
  unicode-range: U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C4, U+2113, U+2C60-2C7F, U+A720-A7FF;
}
@font-face {
  font-family: 'Inter';
  font-style: normal;
  font-weight: 600;
  font-display: swap;
  src: url(@@/kit/gf/1ab1ad5590.woff2) format('woff2');
  unicode-range: U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD;
}
@font-face{font-family:"GAON Event Sans";font-style:normal;font-weight:400;font-display:swap;src:url(@@/kit/gf/f2eefb6a12.woff2) format("woff2");unicode-range:U+2013,U+2014,U+2019,U+201C,U+201D,U+2026,U+2060,U+3001,U+3002,U+300A,U+300B,U+4E00,U+4E07,U+4E09,U+4E0A,U+4E0B,U+4E0D,U+4E0E,U+4E13,U+4E16,U+4E1A,U+4E2A,U+4E2D,U+4E34,U+4E39,U+4E3A,U+4E3B,U+4E3D,U+4E49,U+4E4B,U+4E4E,U+4E50,U+4E5D,U+4E5F,U+4E60,U+4E86,U+4E88,U+4E89,U+4E8B,U+4E8C,U+4E8E,U+4E92,U+4E9A,U+4E9B,U+4EA4,U+4EA7,U+4EA8,U+4EAC,U+4EAE,U+4EBA,U+4EC5,U+4ECE,U+4ED6,U+4EE3,U+4EE4,U+4EE5,U+4EEC,U+4EF6,U+4EF7,U+4EFB,U+4EFD,U+4F17,U+4F18,U+4F1A,U+4F24,U+4F26,U+4F3C,U+4F46,U+4F4D,U+4F4F,U+4F53,U+4F55,U+4F5B,U+4F5C,U+4F60,U+4F69,U+4F73,U+4F7F,U+4FDD,U+4FE1,U+4FEE,U+503C,U+505A,U+505C,U+50CF,U+5143,U+5148,U+5149,U+514B,U+5165,U+5168,U+516B,U+516C,U+5170,U+5171,U+5173,U+5174,U+5176,U+5177,U+517B,U+5185,U+518C,U+518D,U+519B,U+51A5,U+51B3,U+51C6,U+51C9,U+51E1,U+51ED,U+51FA,U+5206,U+5217,U+5219,U+521B,U+5229,U+5230,U+5236,U+524D,U+5267,U+526A,U+529B,U+52A0,U+52A8,U+52A9,U+52C7,U+5305,U+5316,U+5317,U+533A,U+5347,U+534E,U+534F,U+535A,U+5360,U+5361,U+5370,U+5373,U+5386,U+538B,U+539F,U+53BB,U+53C2,U+53C8,U+53CA,U+53CC,U+53D1,U+53D6,U+53D7,U+53D8,U+53D9,U+53EA,U+53EF,U+53F0,U+53F7,U+53F8,U+5404,U+5408,U+540D,U+540E,U+5411,U+5426,U+542B,U+542C,U+544A,U+5458,U+547D,U+548C,U+54C1,U+54CD,U+54E5,U+552F,U+559C,U+55BB,U+5668,U+56DE,U+56E2,U+56ED,U+56F4,U+56FD,U+56FE,U+571F,U+5728,U+5730,U+573A,U+5747,U+5757,U+5760,U+578B,U+57C3,U+57DF,U+57F9,U+57FA,U+5802,U+585E,U+589E,U+58EB,U+58F0,U+58F3,U+5907,U+590D,U+5916,U+591A,U+5927,U+592A,U+592B,U+5934,U+5947,U+594F,U+5956,U+5965,U+5973,U+5974,U+5979,U+597D,U+5982,U+5987,U+59CB,U+59D4,U+5A31,U+5A92,U+5B50,U+5B57,U+5B64,U+5B66,U+5B83,U+5B89,U+5B8C,U+5B98,U+5B9A,U+5B9E,U+5BA1,U+5BA2,U+5BA4,U+5BB3,U+5BB4,U+5BB6,U+5BB9,U+5BC6,U+5BF9,U+5BFC,U+5C06,U+5C0F,U+5C11,U+5C1A,U+5C31,U+5C3C,U+5C3D,U+5C3E,U+5C45,U+5C4A,U+5C5E,U+5C81,U+5C9B,U+5DDE,U+5DE5,U+5DF2,U+5DF4,U+5E03,U+5E08,U+5E1D,U+5E38,U+5E73,U+5E74,U+5E76,U+5E7F,U+5E8A,U+5EA6,U+5EA7,U+5EF7,U+5EFA,U+5F00,U+5F0F,U+5F3A,U+5F53,U+5F55,U+5F62,U+5F71,U+5F81,U+5F85,U+5F97,U+5FAE,U+5FB7,U+5FC3,U+5FC5,U+5FEB,U+6027,U+603B,U+6076,U+60A8,U+60C5,U+60F3,U+610F,U+611F,U+6170,U+61C2,U+620F,U+6210,U+6211,U+6216,U+6218,U+6234,U+6240,U+624B,U+624E,U+6253,U+6258,U+626C,U+6279,U+6280,U+628A,U+6291,U+62A5,U+62C5,U+62C9,U+62D6,U+62DF,U+62E5,U+62EC,U+62F3,U+6307,U+6323,U+6362,U+6388,U+63A2,U+63A5,U+63A7,U+63A8,U+63D0,U+64AD,U+6536,U+653B,U+653E,U+6548,U+6559,U+656C,U+6570,U+6587,U+65AF,U+65B0,U+65B9,U+65CF,U+65E0,U+65E5,U+65E9,U+65F6,U+660E,U+661F,U+6620,U+6625}
@font-face{font-family:"GAON Event Sans";font-style:normal;font-weight:400;font-display:swap;src:url(@@/kit/gf/ac96196b99.woff2) format("woff2");unicode-range:U+662F,U+663E,U+6656,U+666E,U+666F,U+66B4,U+66F2,U+66F4,U+66FE,U+6700,U+6709,U+670D,U+671F,U+672A,U+672C,U+672F,U+6735,U+673A,U+674E,U+6750,U+675C,U+675F,U+6765,U+676F,U+6784,U+6797,U+679C,U+67B6,U+67CF,U+67E5,U+6821,U+6838,U+683C,U+6843,U+6851,U+6885,U+68A6,U+68DA,U+68EE,U+6A21,U+6B21,U+6B22,U+6B3E,U+6B63,U+6B64,U+6B65,U+6BD4,U+6BD5,U+6C14,U+6C34,U+6C38,U+6C47,U+6C89,U+6CD5,U+6CE2,U+6D01,U+6D0B,U+6D1B,U+6D1E,U+6D3B,U+6D4B,U+6D4F,U+6D77,U+6D78,U+6DA1,U+6DF7,U+6E2F,U+6E38,U+6E7E,U+6E90,U+6ED1,U+6EDA,U+6F14,U+6F29,U+6F5C,U+706F,U+7075,U+70B9,U+70C1,U+70ED,U+7167,U+7247,U+7248,U+7269,U+7279,U+72B6,U+72EC,U+72EE,U+7387,U+73AF,U+73B0,U+7403,U+7406,U+74E6,U+751F,U+7528,U+7531,U+7535,U+753B,U+754C,U+7565,U+767D,U+7684,U+76AE,U+76D1,U+76EE,U+76F4,U+76F8,U+770B,U+773C,U+7740,U+775B,U+77ED,U+7814,U+7834,U+7840,U+7855,U+786C,U+793A,U+793E,U+79C0,U+79D1,U+79FB,U+7A0B,U+7A3F,U+7A76,U+7A7A,U+7A7F,U+7ACB,U+7AD9,U+7AE5,U+7B2C,U+7B49,U+7B54,U+7B56,U+7B80,U+7B97,U+7BA1,U+7BB1,U+7C73,U+7C7B,U+7C92,U+7CBE,U+7CFB,U+7D22,U+7EA6,U+7EA7,U+7EAA,U+7EB3,U+7EBF,U+7EC3,U+7EC4,U+7EC8,U+7ED3,U+7ED5,U+7EDF,U+7EE7,U+7EED,U+7EF4,U+7F16,U+7F51,U+7F57,U+7F6E,U+7F8E,U+7FF0,U+8003,U+8005,U+800C,U+8010,U+8033,U+804C,U+8054,U+80B2,U+80E1,U+80FD,U+8111,U+817E,U+81EA,U+821E,U+822C,U+827A,U+827E,U+8282,U+829C,U+829D,U+82B1,U+82F1,U+8350,U+8352,U+8361,U+8363,U+83B7,U+8428,U+843D,U+84DD,U+865A,U+866B,U+884C,U+8865,U+8868,U+88AB,U+88C5,U+897F,U+89C1,U+89C2,U+89C4,U+89C6,U+89C8,U+89C9,U+89D2,U+89E3,U+8A00,U+8A89,U+8BA1,U+8BA4,U+8BA8,U+8BA9,U+8BAD,U+8BAE,U+8BAF,U+8BB2,U+8BBE,U+8BBF,U+8BC1,U+8BC4,U+8BD5,U+8BD7,U+8BDD,U+8BE5,U+8BE6,U+8BED,U+8BF4,U+8BF7,U+8BF8,U+8BFB,U+8BFE,U+8C03,U+8C10,U+8C61,U+8D1F,U+8D23,U+8D28,U+8D44,U+8D5B,U+8D5E,U+8D70,U+8D77,U+8D85,U+8DC3,U+8DE8,U+8DEF,U+8DF3,U+8EAB,U+8F68,U+8F6E,U+8F6F,U+8F91,U+8FA9,U+8FBE,U+8FC7,U+8FCE,U+8FD4,U+8FD8,U+8FD9,U+8FDB,U+8FDC,U+8FDE,U+8FEA,U+8FF0,U+9000,U+9009,U+901A,U+901F,U+9020,U+9022,U+9053,U+9080,U+90A3,U+90AE,U+90E8,U+9192,U+91C7,U+91CC,U+91CD,U+91CF,U+91D1,U+94DC,U+94F6,U+94FE,U+9526,U+957F,U+95E8,U+95EA,U+95ED,U+95EE,U+95F4,U+961F,U+9635,U+963F,U+9640,U+9645,U+9646,U+9662,U+9669,U+9686,U+9690,U+969C,U+96B6,U+96C5,U+96C6,U+96F7,U+9707,U+970D,U+9759,U+9762,U+97E9,U+97F3,U+9875,U+9876,U+9879,U+987B,U+987E,U+987F,U+9884,U+9891,U+9898,U+989D,U+98CE,U+9986,U+9996,U+9999,U+9A6C,U+9A71,U+9A8C,U+9C9C,U+9E25,U+9EA6,U+9EC4,U+9ED1,U+9ED8,U+FF08,U+FF09,U+FF0C,U+FF1A,U+FF1B,U+FF1F}
@font-face{font-family:"GAON Event Serif";font-style:normal;font-weight:300;font-display:swap;src:url(@@/kit/gf/d6281c5990.woff2) format("woff2");unicode-range:U+2013,U+2014,U+2019,U+201C,U+201D,U+2026,U+3001,U+3002,U+300A,U+300B,U+300C,U+300D,U+4E00,U+4E01,U+4E03,U+4E07,U+4E09,U+4E0A,U+4E0B,U+4E0D,U+4E0E,U+4E13,U+4E16,U+4E1A,U+4E1C,U+4E1D,U+4E2A,U+4E2D,U+4E30,U+4E34,U+4E39,U+4E3A,U+4E3B,U+4E3D,U+4E48,U+4E49,U+4E4B,U+4E4E,U+4E50,U+4E5D,U+4E5F,U+4E60,U+4E7E,U+4E86,U+4E88,U+4E89,U+4E8B,U+4E8C,U+4E8E,U+4E92,U+4E94,U+4E9A,U+4E9B,U+4EA4,U+4EA7,U+4EA8,U+4EAC,U+4EAE,U+4EBA,U+4EC0,U+4EC5,U+4ECB,U+4ECE,U+4ED6,U+4EDE,U+4EE3,U+4EE4,U+4EE5,U+4EEC,U+4EF6,U+4EF7,U+4EFB,U+4EFD,U+4F17,U+4F18,U+4F1A,U+4F24,U+4F26,U+4F34,U+4F3C,U+4F46,U+4F4D,U+4F4F,U+4F53,U+4F55,U+4F5B,U+4F5C,U+4F60,U+4F73,U+4F7F,U+4FDD,U+4FE1,U+4FEE,U+5019,U+503C,U+505A,U+505C,U+50CF,U+5143,U+5148,U+5149,U+514B,U+5165,U+5168,U+516B,U+516C,U+516D,U+5170,U+5171,U+5173,U+5174,U+5176,U+5177,U+5178,U+517B,U+5185,U+518C,U+518D,U+5199,U+519B,U+51A5,U+51B3,U+51B7,U+51C6,U+51C9,U+51E0,U+51E1,U+51ED,U+51FA,U+51FB,U+5206,U+5217,U+5219,U+521B,U+521D,U+5229,U+5230,U+5236,U+524D,U+5256,U+5267,U+526A,U+529B,U+52A0,U+52A8,U+52A9,U+52C7,U+52CB,U+52D2,U+5305,U+5316,U+5317,U+533A,U+533B,U+5343,U+5347,U+534A,U+534E,U+534F,U+5355,U+5357,U+535A,U+5360,U+5361,U+5370,U+5371,U+5373,U+5374,U+5386,U+538B,U+539F,U+53BB,U+53C2,U+53C8,U+53CA,U+53CC,U+53D1,U+53D6,U+53D7,U+53D8,U+53D9,U+53E4,U+53EA,U+53EF,U+53F0,U+53F7,U+53F8,U+5403,U+5404,U+5408,U+540D,U+540E,U+5411,U+541B,U+5426,U+5427,U+542B,U+542C,U+542F,U+5438,U+544A,U+5458,U+5468,U+547C,U+547D,U+548C,U+54B1,U+54C1,U+54C8,U+54CD,U+54E5,U+54EA,U+5524,U+552F,U+559C,U+55BB,U+55BD,U+55E8,U+5609,U+5668,U+56DB,U+56DE,U+56E2,U+56ED,U+56F0,U+56F4,U+56FD,U+56FE,U+571F,U+5728,U+5730,U+573A,U+5747,U+5757,U+575E,U+5760,U+5764,U+578B,U+57C3,U+57DF,U+57F9,U+57FA,U+5802,U+5821,U+5851,U+585E,U+5883,U+589E,U+58EB,U+58F0,U+58F3,U+5904,U+5907,U+590D,U+5916,U+591A,U+591C,U+5927,U+5929,U+592A,U+592B,U+592E,U+5934,U+5947,U+594F,U+5956,U+5965,U+5973,U+5974,U+5979,U+597D,U+5982,U+5987,U+59CB,U+59D4,U+5A01,U+5A31,U+5A92,U+5B50,U+5B57,U+5B58,U+5B64,U+5B66,U+5B81,U+5B83,U+5B87,U+5B89,U+5B8C,U+5B98,U+5B99,U+5B9A,U+5B9E,U+5BA1,U+5BA2,U+5BA4,U+5BB3,U+5BB4,U+5BB6,U+5BB9,U+5BBE,U+5BC6,U+5BCC,U+5BD2,U+5BF8,U+5BF9,U+5BFC,U+5C06,U+5C0F,U+5C11,U+5C18,U+5C1A,U+5C31,U+5C3C,U+5C3D,U+5C3E,U+5C45,U+5C4A,U+5C55,U+5C5E,U+5C71,U+5C81,U+5C9B,U+5DDE,U+5DE5,U+5DF1,U+5DF2,U+5DF4,U+5E03,U+5E08,U+5E1D,U+5E2E,U+5E38,U+5E55,U+5E73,U+5E74,U+5E76,U+5E7D,U+5E7F,U+5E87,U+5E8A,U+5E8F,U+5E93,U+5EA6,U+5EA7,U+5EF7,U+5EFA,U+5F00,U+5F02,U+5F0F,U+5F20}
@font-face{font-family:"GAON Event Serif";font-style:normal;font-weight:300;font-display:swap;src:url(@@/kit/gf/4ac7a2fcce.woff2) format("woff2");unicode-range:U+5F26,U+5F3A,U+5F52,U+5F53,U+5F55,U+5F62,U+5F71,U+5F80,U+5F81,U+5F85,U+5F88,U+5F8B,U+5F97,U+5FAE,U+5FB7,U+5FC3,U+5FC5,U+5FC6,U+5FD7,U+5FEB,U+5FF5,U+5FFD,U+6001,U+6027,U+603B,U+606F,U+6076,U+609F,U+60A8,U+60C5,U+60F3,U+610F,U+611F,U+613F,U+6170,U+61C2,U+620F,U+6210,U+6211,U+6216,U+6218,U+6240,U+624B,U+624E,U+6253,U+6258,U+626C,U+6279,U+627E,U+6280,U+628A,U+6291,U+6297,U+62A4,U+62A5,U+62C5,U+62C9,U+62D6,U+62DB,U+62DF,U+62E5,U+62EC,U+62F3,U+6301,U+6307,U+6323,U+632F,U+6362,U+6388,U+63A2,U+63A5,U+63A7,U+63A8,U+63D0,U+63D2,U+643A,U+64AD,U+652F,U+6536,U+6539,U+653B,U+653E,U+6548,U+6559,U+655E,U+656C,U+6570,U+6587,U+65AF,U+65B0,U+65B9,U+65BD,U+65CF,U+65E0,U+65E5,U+65E7,U+65E9,U+65F6,U+660E,U+661F,U+6620,U+6625,U+662F,U+663E,U+6656,U+666E,U+666F,U+667A,U+66A8,U+66B4,U+66F2,U+66F4,U+66FE,U+6700,U+6708,U+6709,U+670D,U+671F,U+672A,U+672C,U+672F,U+6735,U+673A,U+6742,U+6749,U+674E,U+6750,U+675C,U+675F,U+6765,U+676F,U+6781,U+6784,U+6797,U+679C,U+67B6,U+67CF,U+67E5,U+6821,U+6837,U+6838,U+683C,U+6843,U+6848,U+6851,U+6863,U+6885,U+68A6,U+68AD,U+68DA,U+68EE,U+68F1,U+6982,U+6A0A,U+6A21,U+6B21,U+6B22,U+6B3E,U+6B4C,U+6B62,U+6B63,U+6B64,U+6B65,U+6BB5,U+6BBF,U+6BCF,U+6BD4,U+6BD5,U+6C14,U+6C34,U+6C38,U+6C47,U+6C89,U+6CA1,U+6CA7,U+6CBF,U+6CD5,U+6CE2,U+6D01,U+6D0B,U+6D1B,U+6D1E,U+6D3B,U+6D41,U+6D4B,U+6D4F,U+6D77,U+6D78,U+6D88,U+6DA1,U+6DF1,U+6DF7,U+6E0A,U+6E2F,U+6E38,U+6E7E,U+6E90,U+6ED1,U+6EDA,U+6F14,U+6F29,U+6F5C,U+6FD2,U+706B,U+706F,U+7075,U+70B9,U+70C1,U+70ED,U+7167,U+719F,U+71B5,U+7231,U+7247,U+7248,U+724C,U+7269,U+7279,U+72B6,U+72C2,U+72EC,U+72EE,U+7384,U+7387,U+73AF,U+73B0,U+7403,U+7406,U+74E6,U+751F,U+7528,U+7531,U+7535,U+753B,U+754C,U+754F,U+7559,U+7565,U+7586,U+7597,U+75AF,U+767D,U+7684,U+7686,U+76AE,U+76D1,U+76DF,U+76EE,U+76F4,U+76F8,U+7701,U+770B,U+771F,U+773C,U+7740,U+775B,U+77E5,U+77ED,U+77F6,U+7814,U+7834,U+7840,U+7855,U+786C,U+786E,U+788E,U+793A,U+793E,U+795E,U+79BB,U+79C0,U+79D1,U+79FB,U+7A0B,U+7A3F,U+7A76,U+7A79,U+7A7A,U+7A7F,U+7A81,U+7ACB,U+7AD9,U+7AE0,U+7AE5,U+7B03,U+7B2C,U+7B3C,U+7B49,U+7B51,U+7B54,U+7B56,U+7B80,U+7B97,U+7BA1,U+7BB1,U+7C73,U+7C7B,U+7C92,U+7CBE,U+7CFB,U+7D22,U+7D27,U+7E41,U+7EA6,U+7EA7,U+7EAA,U+7EAF,U+7EB3,U+7EB5,U+7EBF,U+7EC3,U+7EC4,U+7EC7,U+7EC8,U+7ECF,U+7ED3,U+7ED5,U+7ED9,U+7EDD,U+7EDF,U+7EE7,U+7EED,U+7EF4,U+7F15,U+7F16,U+7F1B,U+7F51,U+7F57,U+7F6E,U+7F8E,U+7FF0,U+8003,U+8005,U+800C,U+8010,U+8033,U+804A,U+804C,U+8054,U+80B2,U+80E1,U+80F8,U+80FD,U+8109,U+8111,U+8131,U+817E,U+81EA,U+81F3,U+821E}
@font-face{font-family:"GAON Event Serif";font-style:normal;font-weight:300;font-display:swap;src:url(@@/kit/gf/a1170a1265.woff2) format("woff2");unicode-range:U+822C,U+827A,U+827E,U+8282,U+8292,U+829C,U+829D,U+82B1,U+82CD,U+82E5,U+82F1,U+8350,U+8352,U+8361,U+8363,U+83B1,U+83B7,U+83DC,U+8428,U+843D,U+84DD,U+8574,U+865A,U+866B,U+867D,U+878D,U+884C,U+8865,U+8868,U+88AB,U+88C5,U+897F,U+8981,U+89C1,U+89C2,U+89C4,U+89C6,U+89C8,U+89C9,U+89D2,U+89E3,U+8A00,U+8A89,U+8BA1,U+8BA4,U+8BA8,U+8BA9,U+8BAD,U+8BAE,U+8BAF,U+8BB2,U+8BBA,U+8BBE,U+8BBF,U+8BC1,U+8BC4,U+8BC9,U+8BD5,U+8BD7,U+8BDD,U+8BE2,U+8BE5,U+8BE6,U+8BED,U+8BF4,U+8BF7,U+8BF8,U+8BFB,U+8BFE,U+8C03,U+8C10,U+8C1C,U+8C22,U+8C31,U+8C61,U+8D1F,U+8D23,U+8D28,U+8D44,U+8D4B,U+8D56,U+8D5B,U+8D5E,U+8D70,U+8D77,U+8D85,U+8DC3,U+8DDD,U+8DDF,U+8DE8,U+8DEF,U+8DF3,U+8EAB,U+8F68,U+8F6C,U+8F6E,U+8F6F,U+8F83,U+8F91,U+8F93,U+8FA9,U+8FBE,U+8FC7,U+8FCE,U+8FD4,U+8FD8,U+8FD9,U+8FDB,U+8FDC,U+8FDE,U+8FEA,U+8FF0,U+9000,U+9001,U+9009,U+901A,U+901F,U+9020,U+9022,U+9053,U+9057,U+9080,U+90A3,U+90AE,U+90E8,U+90FD,U+9192,U+91C7,U+91CC,U+91CD,U+91CE,U+91CF,U+91D1,U+9274,U+9488,U+94DC,U+94F6,U+94FE,U+9505,U+950B,U+9526,U+955C,U+957F,U+95E8,U+95EA,U+95ED,U+95EE,U+95F4,U+961F,U+9635,U+963F,U+9640,U+9645,U+9646,U+9662,U+9669,U+966A,U+9686,U+968F,U+9690,U+969C,U+96B6,U+96C5,U+96C6,U+96C7,U+96D5,U+96F7,U+9700,U+9707,U+970D,U+9759,U+975E,U+9762,U+97E9,U+97F3,U+9875,U+9876,U+9879,U+987B,U+987E,U+987F,U+9884,U+9886,U+9891,U+9898,U+989D,U+98CE,U+9986,U+9996,U+9999,U+9A6C,U+9A71,U+9A8C,U+9AD8,U+9B42,U+9C9C,U+9CB8,U+9E23,U+9E25,U+9EA6,U+9EBB,U+9EC4,U+9ED1,U+9ED8,U+9FFF,U+FF01,U+FF08,U+FF09,U+FF0C,U+FF1A,U+FF1B,U+FF1F}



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

#loader{display:none!important}@media (max-height:640px) and (max-width:700px){#capTop{display:none!important}}
@media (max-height:760px) and (max-width:560px){html.bl-ph #sc{bottom:calc(150px + env(safe-area-inset-bottom,0px))!important;gap:8px!important}html.bl-ph #sc .ttl{font-size:32px!important}html.bl-ph #sc .ttl.ko{font-size:27px!important}html.bl-ph #sc .dv{padding:10px 16px!important;margin-top:4px!important}}


@font-face{font-family:"Big Shoulders Display";font-style:normal;font-weight:400 900;font-display:swap;src:url(@@/kit/emb/e1ffd66080.woff2) format("woff2")}
@font-face{font-family:"Inter";font-style:normal;font-weight:100 900;font-display:swap;src:url(@@/kit/emb/260c81a475.woff2) format("woff2")}
@font-face{font-family:"JetBrains Mono";font-style:normal;font-weight:100 800;font-display:swap;src:url(@@/kit/emb/b058178d7f.woff2) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:normal;font-weight:400;font-display:swap;src:url(@@/kit/emb/c008db4e8a.woff2) format("woff2")}
@font-face{font-family:"Instrument Serif";font-style:italic;font-weight:400;font-display:swap;src:url(@@/kit/emb/26082c73a7.woff2) format("woff2")}
@font-face{font-family:"Geist";font-style:normal;font-weight:100 900;font-display:swap;src:url(@@/kit/emb/f4634c3bc1.woff2) format("woff2")}
@font-face{font-family:"Geist Mono";font-style:normal;font-weight:400;font-display:swap;src:url(@@/kit/emb/68bab961ef.woff2) format("woff2")}
@font-face{font-family:"VT323";font-style:normal;font-weight:400;font-display:swap;src:url(@@/kit/emb/098f3ed5f6.woff2) format("woff2")}

:root{
  --void:#030306;        
  --ink:#eef0f6;         
  --dim:#9196a6;         
  --faint:rgba(220,226,255,.14);  
  --glass:rgba(5,5,10,.78);
  --hot:#ff4fa3;         
  --cool:#5fe6ff;        
  --f-serif:"Big Shoulders Display","GAON Event Sans",sans-serif;
  --f-sans:"Inter","GAON Event Sans",system-ui,sans-serif;
  --f-mono:"JetBrains Mono","GAON Event Sans",ui-monospace,Menlo,"GAON Event Sans",monospace;
  --f-pixel:"VT323","Geist Mono","GAON Event Sans",ui-monospace,"GAON Event Sans",monospace;
  --band:104px;
  --gut:max(24px,env(safe-area-inset-left,0px));
  --gutR:max(24px,env(safe-area-inset-right,0px));
  --prism:linear-gradient(100deg,#fff 0%,#fff 38%,#ffd1f0 44%,#c9b8ff 48%,#9fe9ff 52%,#d8fff0 56%,#fff 62%,#fff 100%);
  color-scheme:dark;
}
html,body{height:100%;margin:0;overflow:hidden;background:var(--void);color:var(--ink)}
body{font-family:var(--f-sans);font-size:14px;-webkit-font-smoothing:antialiased;overscroll-behavior:none;touch-action:none}
canvas#stage{position:fixed;inset:0;width:100%;height:100%;display:block}
button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;letter-spacing:inherit;padding:0}
a{color:inherit}
:focus-visible{outline:1px solid var(--cool);outline-offset:3px}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.fade{transition:opacity .9s ease,visibility .9s}
.off{opacity:0;visibility:hidden;pointer-events:none}
.mono{font-family:var(--f-mono);font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:var(--dim)}


.prism{background:var(--prism);background-size:300% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:sweep 9s linear infinite}
@keyframes sweep{from{background-position:100% 0}to{background-position:-200% 0}}
.chars .wd>span{display:inline-block;white-space:pre;animation:pin 1.1s cubic-bezier(.2,.75,.1,1) both;animation-delay:calc(var(--i)*32ms)}
.chars .wd{display:inline-block;white-space:nowrap}

.prism.chars{background:none;color:#fff;animation:none}
.prism.chars .wd>span{background:var(--prism);background-size:400% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:pin 1.1s cubic-bezier(.2,.75,.1,1) both,sweep 7s linear infinite;animation-delay:calc(var(--i)*32ms),calc(var(--i)*-.22s)}
@keyframes pin{0%{opacity:0;transform:translateY(.28em) scaleY(1.9);filter:blur(10px) drop-shadow(-7px 0 var(--hot)) drop-shadow(7px 0 var(--cool))}
 60%{opacity:1;filter:blur(0) drop-shadow(-2px 0 var(--hot)) drop-shadow(2px 0 var(--cool))}100%{opacity:1;transform:none;filter:none}}
.rise{animation:rise .9s cubic-bezier(.2,.75,.1,1) both;animation-delay:var(--d,0ms)}
@keyframes rise{from{opacity:0;transform:translateY(12px);filter:blur(6px)}to{opacity:1;transform:none;filter:none}}


#loader{position:fixed;inset:0;z-index:20;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;padding:0 16px calc(64px + env(safe-area-inset-bottom,0px));gap:22px;pointer-events:none}
#pct{font-family:var(--f-mono);font-size:11px;letter-spacing:.32em;color:var(--dim);text-transform:uppercase;display:flex;gap:14px;align-items:baseline}
#pct b{font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-style:italic;font-weight:400;font-size:28px;letter-spacing:0;color:var(--ink);font-variant-numeric:tabular-nums;min-width:2.2ch;text-align:right}
#enter{display:flex;flex-direction:column;align-items:center;gap:16px;pointer-events:auto}
#enter .row{display:flex;gap:10px;flex-wrap:wrap;justify-content:center}
.pill{display:inline-flex;align-items:center;gap:10px;padding:12px 20px;border-radius:999px;border:1px solid var(--faint);background:rgba(10,10,18,.45);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);font-size:13px;letter-spacing:.01em;transition:border-color .3s,box-shadow .3s,background .3s}
.pill:hover,.pill:focus-visible{border-color:rgba(238,240,246,.55);box-shadow:-6px 0 22px -6px rgba(255,79,163,.55),6px 0 22px -6px rgba(95,230,255,.55)}
.pill.primary{background:var(--ink);color:#06060a;border-color:var(--ink)}
.pill.primary:hover{background:#fff}
.pill svg{width:16px;height:16px;flex:none}
.note{font-size:12px;color:var(--dim);display:flex;align-items:center;gap:8px}
.note svg{width:14px;height:14px}
#lLang{position:fixed;top:calc(16px + env(safe-area-inset-top,0px));right:var(--gutR);pointer-events:auto}


.bar{position:fixed;z-index:12;top:calc(16px + env(safe-area-inset-top,0px));display:flex;gap:8px;align-items:center}
.bar.l{left:var(--gut)}.bar.r{right:var(--gutR)}
.mark{display:flex;align-items:center;gap:12px;color:var(--ink)}
.mark img{height:24px;width:auto;display:block}
.mark span{font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-size:22px;font-style:italic;letter-spacing:.01em}
.chip{height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--faint);background:rgba(8,8,14,.4);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:inline-flex;gap:8px;align-items:center;font-size:12px;transition:border-color .3s,box-shadow .3s}
.chip:hover{border-color:rgba(238,240,246,.5);box-shadow:-4px 0 16px -6px rgba(255,79,163,.6),4px 0 16px -6px rgba(95,230,255,.6)}
.seg b{font-weight:500;color:var(--ink)}.seg i{font-style:normal;color:var(--dim)}
.eq{display:inline-flex;gap:2px;align-items:center;height:12px}
.eq i{width:2px;height:100%;background:currentColor;border-radius:1px;transform:scaleY(.25);transition:transform .3s}
[aria-pressed="true"] .eq i{animation:eq 1s ease-in-out infinite}
[aria-pressed="true"] .eq i:nth-child(2){animation-delay:-.3s}[aria-pressed="true"] .eq i:nth-child(3){animation-delay:-.6s}[aria-pressed="true"] .eq i:nth-child(4){animation-delay:-.15s}
@keyframes eq{0%,100%{transform:scaleY(.3)}50%{transform:scaleY(1)}}


#cap{position:fixed;z-index:10;left:var(--gut);bottom:calc(var(--band) + 54px + env(safe-area-inset-bottom,0px));width:min(560px,calc(100vw - 48px));display:grid;gap:14px;transform-origin:0 100%;touch-action:pan-y}
#cap.center{left:50%;transform:translateX(-50%);text-align:center;justify-items:center;width:min(820px,calc(100vw - 32px));bottom:auto;top:46%;transform-origin:50% 50%}
.k{display:flex;gap:12px;align-items:center;font-family:var(--f-mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}
.k b{color:var(--ink);font-weight:400}
.k .ln{width:28px;height:1px;background:linear-gradient(90deg,var(--hot),var(--cool))}
.ttl{margin:0;font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-weight:400;font-style:italic;line-height:.92;letter-spacing:-.01em;font-size:clamp(46px,6.4vw,104px);text-wrap:balance}
.ttl.hero{font-size:clamp(84px,15vw,230px);line-height:.85;letter-spacing:-.02em}
.ttl.mid{font-size:clamp(34px,4.4vw,64px);line-height:1.02}
.ttl .alt{display:block;font-size:.38em;font-style:normal;color:var(--dim);margin-top:.25em;letter-spacing:0}
.role{margin:0;font-size:15px;color:var(--ink);line-height:1.5}
.award{display:flex;gap:10px;align-items:flex-start;font-size:13px;line-height:1.5;color:var(--ink)}
.award svg{flex:none;width:16px;height:16px;margin-top:2px;color:#ffe9b0;filter:drop-shadow(0 0 6px rgba(255,220,150,.6))}
.desc{margin:0;font-size:14px;line-height:1.65;color:#c4c8d4;max-width:56ch}
.acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.acts .pill{padding:10px 16px;font-size:12.5px;text-decoration:none}
.small{font-size:11.5px;color:var(--dim)}
.hint{font-family:var(--f-mono);font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:var(--ink);opacity:.8;display:flex;flex-direction:column;align-items:center;gap:10px}
.hint i{display:block;width:1px;height:38px;background:linear-gradient(var(--ink),transparent);animation:drip 2.2s ease-in-out infinite;transform-origin:top}
@keyframes drip{0%{transform:scaleY(0);opacity:1}70%{transform:scaleY(1);opacity:1}100%{transform:scaleY(1);opacity:0}}
.tag{font-family:var(--f-mono);font-size:10px;letter-spacing:.12em;text-transform:uppercase;padding:3px 8px;border-radius:999px;border:1px solid var(--faint);color:var(--dim)}


#world{position:fixed;inset:0;z-index:8;pointer-events:none;overflow:hidden}
.frame{position:absolute;left:0;top:0;width:640px;padding:0;border:0;background:transparent;transform-origin:50% 50%;will-change:transform,opacity,filter;pointer-events:auto;text-align:left;cursor:pointer}
.frame .fx{position:relative;display:block;border-radius:3px;overflow:hidden;outline:1px solid rgba(238,240,246,.28);
 box-shadow:-10px 0 44px -8px rgba(255,79,163,.45),10px 0 44px -8px rgba(95,230,255,.45),0 30px 80px rgba(0,0,0,.6)}
.frame canvas{display:block;width:100%;height:auto;aspect-ratio:16/9;max-width:100%}
.frame .fc{position:absolute;left:0;right:0;bottom:0;display:flex;justify-content:space-between;align-items:flex-end;gap:12px;padding:16px 18px;background:linear-gradient(transparent,rgba(0,0,0,.7))}
.frame .fn{font-family:var(--f-mono);font-size:11px;letter-spacing:.14em;color:rgba(238,240,246,.8)}
.frame .fo{font-family:var(--f-mono);font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--ink);display:flex;gap:8px;align-items:center;opacity:.85}
.frame:hover .fx{outline-color:rgba(238,240,246,.7)}

#rail{position:fixed;z-index:12;right:calc(var(--gutR) - 4px);top:50%;transform:translateY(-50%);height:min(50vh,440px);width:16px}
#rail::before{content:"";position:absolute;right:7px;top:0;bottom:0;width:1px;background:repeating-linear-gradient(to bottom,var(--dim) 0 1px,transparent 1px 7px);opacity:.4}
#railList{list-style:none;margin:0;padding:0;position:absolute;inset:0}
#railList li{position:absolute;right:0;transform:translateY(-50%)}
.rk{display:flex;align-items:center;gap:12px;flex-direction:row-reverse;padding:7px 0;color:var(--dim)}
.rk i{display:block;width:12px;height:1px;background:currentColor;transition:width .35s,background .35s}
.rk span{white-space:nowrap;opacity:0;transform:translateX(6px);transition:opacity .3s,transform .3s;font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-style:italic;font-size:17px}
#rail:hover .rk span{opacity:.55;transform:none}
.rk:hover span,.rk.on span{opacity:1!important;transform:none;color:var(--ink)}
.rk.on i{width:26px;background:var(--ink);box-shadow:0 0 10px var(--cool)}
#railHead{position:absolute;right:0;width:14px;height:2px;margin-top:-1px;background:linear-gradient(90deg,var(--hot),var(--cool));box-shadow:0 0 10px var(--cool);pointer-events:none}

#band{position:fixed;z-index:13;left:0;right:0;bottom:calc(var(--navB) + env(safe-area-inset-bottom,0px));height:var(--navH);cursor:pointer;touch-action:pan-x}
:root{--navB:22px;--navH:100px}
#band ul{margin:0;padding:0;list-style:none}
#meta{position:fixed;z-index:12;left:var(--gut);right:var(--gutR);bottom:calc(var(--band) + 12px + env(safe-area-inset-bottom,0px));display:flex;justify-content:space-between;align-items:center;gap:12px;pointer-events:none}
#meta .mono{display:flex;gap:10px;align-items:center;font-size:10px}
#seis{width:110px;height:18px;display:block}
#meta b{color:var(--ink);font-weight:400}
#modeT{position:fixed;z-index:60;top:calc(env(safe-area-inset-top,0px) + 58px);left:50%;transform:translateX(-50%);display:flex;gap:2px;padding:3px;border-radius:99px;background:rgba(10,10,14,.55);border:1px solid rgba(255,255,255,.14);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
#modeT button{all:unset;cursor:pointer;font:500 12px/1 "GAON Event Sans",system-ui,sans-serif;color:rgba(255,255,255,.6);padding:7px 12px;border-radius:99px;white-space:nowrap}
@media (max-width:480px){#modeT button{padding:7px 8px;font-size:11px}}
#modeT button.on{background:rgba(255,255,255,.9);color:#111}
#pvWrap{position:fixed;inset:0;z-index:200;background:#05070b;display:flex;align-items:center;justify-content:center}
#pvWrap iframe{width:390px;height:min(844px,calc(100vh - 80px));border:0;border-radius:38px;box-shadow:0 0 0 1px rgba(160,190,220,.25),0 0 0 9px #0b0f15,0 0 0 10px rgba(160,190,220,.18),0 30px 80px rgba(0,0,0,.6);background:#000}
#pvX{all:unset;cursor:pointer;position:absolute;top:16px;right:16px;font:500 12px/1 "GAON Event Sans",system-ui,sans-serif;color:#fff;padding:9px 14px;border-radius:99px;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.2)}
@media (max-width:700px){#modeT{display:none!important}}
#modeT button[data-v]{display:none}
#scrim{position:fixed;z-index:9;left:0;bottom:0;width:min(820px,100%);height:72%;pointer-events:none;background:radial-gradient(120% 90% at 0% 100%,rgba(3,3,6,.86) 0,rgba(3,3,6,.55) 45%,rgba(3,3,6,0) 75%);transition:opacity .8s}
#scrim.dim{opacity:0}
#scrim.deep{width:min(1060px,100%);height:92%;background:radial-gradient(120% 100% at 0% 100%,rgba(3,3,6,.9) 0,rgba(3,3,6,.66) 42%,rgba(3,3,6,.24) 66%,rgba(3,3,6,0) 82%)}
#cap.veil .role,#cap.veil .award,#cap.veil .desc,#cap.veil .k{text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 14px rgba(0,0,0,.75),0 0 30px rgba(0,0,0,.5)}
#cap.veil .desc{color:#d6d9e2;max-width:46ch}
#cap.veil .ttl{filter:drop-shadow(0 2px 14px rgba(0,0,0,.55))}
#capTop{display:none}
@media (max-width:700px){#capTop{display:block;position:fixed;z-index:10;left:var(--gut);right:var(--gutR);top:calc(env(safe-area-inset-top,0px) + 70px);pointer-events:none}
 #capTop:empty{display:none}
 #capTop::before{content:"";position:absolute;z-index:-1;left:calc(-1 * var(--gut));right:calc(-1 * var(--gutR));top:-80px;bottom:-56px;background:linear-gradient(180deg,rgba(3,3,6,.78) 0,rgba(3,3,6,.6) 55%,rgba(3,3,6,0) 100%)}
 #capTop .desc{display:block;margin:0;font-size:13.5px;line-height:1.6;color:#d6d9e2;text-shadow:0 1px 2px rgba(0,0,0,.9),0 0 14px rgba(0,0,0,.7)}}


.sheet{position:fixed;inset:0;z-index:15;touch-action:pan-y;background:var(--glass);backdrop-filter:blur(22px) saturate(.7);-webkit-backdrop-filter:blur(22px) saturate(.7);overflow-y:auto;overscroll-behavior:contain;
 padding:calc(84px + env(safe-area-inset-top,0px)) var(--gutR) calc(90px + env(safe-area-inset-bottom,0px)) var(--gut);opacity:0;visibility:hidden;transition:opacity .5s,visibility .5s}
.sheet.open{opacity:1;visibility:visible}
.x{position:fixed;top:calc(16px + env(safe-area-inset-top,0px));right:var(--gutR);z-index:16}
.pg{max-width:880px;margin:0 auto;display:grid;gap:40px}
.pg header{display:grid;gap:16px}
.pg .lead{margin:0;font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-size:clamp(24px,3vw,34px);line-height:1.2;color:#dfe2ea;max-width:30ch;text-wrap:balance}
.pg p{margin:0;font-size:15.5px;line-height:1.75;color:#c9ccd6;max-width:68ch}
.pg p em{font-style:italic;font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-size:1.12em;color:var(--ink)}
.pg h3{margin:0 0 6px;font-family:var(--f-mono);font-weight:400;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--dim);display:flex;align-items:center;gap:12px}
.pg h3::after{content:"";flex:1;height:1px;background:var(--faint)}
.prose{display:grid;gap:18px}
.facts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--faint);border:1px solid var(--faint)}
.facts div{background:rgba(4,4,8,.92);padding:16px 18px;display:grid;gap:6px;min-width:0}
.facts dt{font-family:var(--f-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--dim)}
.facts dd{margin:0;font-size:14px;line-height:1.45}
.list{list-style:none;margin:0;padding:0}
.list li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 18px;padding:18px 0;border-top:1px solid var(--faint)}
.list li:last-child{border-bottom:1px solid var(--faint)}
.list .lt{font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-size:clamp(22px,2.6vw,30px);line-height:1.1;min-width:0}
.list .ly{font-family:var(--f-mono);font-size:11px;color:var(--dim);letter-spacing:.1em;align-self:center;font-variant-numeric:tabular-nums}
.list .lm{grid-column:1/-1;font-size:13px;color:var(--dim)}
.list .ld{grid-column:1/-1;font-size:14px;line-height:1.6;color:#c4c8d4;max-width:66ch}
.rows{list-style:none;margin:0;padding:0;columns:1}
.rows li{padding:10px 0;border-top:1px solid var(--faint);font-size:14px;line-height:1.5;color:#d3d6df;break-inside:avoid}
.rows li span{font-family:var(--f-mono);font-size:11px;color:var(--dim);letter-spacing:.06em;margin-right:10px;font-variant-numeric:tabular-nums}
.cloud{display:flex;flex-wrap:wrap;gap:8px}
.cloud span{padding:7px 12px;border-radius:999px;border:1px solid var(--faint);font-size:13px;color:#dfe2ea;background:rgba(255,255,255,.02)}
.grp{display:grid;grid-template-columns:180px minmax(0,1fr);gap:12px 24px;padding:16px 0;border-top:1px solid var(--faint)}
.grp>b{font-family:var(--f-mono);font-weight:400;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--dim);padding-top:8px}
.contact{display:grid;gap:0}
.contact>div{display:grid;grid-template-columns:120px minmax(0,1fr) auto;gap:16px;align-items:center;padding:20px 0;border-top:1px solid var(--faint)}
.contact>div:last-child{border-bottom:1px solid var(--faint)}
.contact code,.contact a.v{font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-size:clamp(22px,3vw,34px);color:var(--ink);text-decoration:none;user-select:all;-webkit-user-select:all;overflow-wrap:anywhere;min-width:0}
.soon{display:grid;place-items:center;text-align:center;gap:18px;padding:60px 0}
.soon .orb{width:120px;height:120px;border-radius:50%;background:radial-gradient(circle at 50% 50%,#fff 0 18%,rgba(255,255,255,.6) 24%,transparent 46%),conic-gradient(from 0deg,#ff4fa3,#ffd36b,#5fe6ff,#9b7bff,#ff4fa3);filter:blur(10px);animation:spin 8s linear infinite;opacity:.85}
@keyframes spin{to{transform:rotate(1turn)}}
#menuList{list-style:none;margin:0;padding:0;display:grid;gap:0}
.mi{width:100%;display:grid;grid-template-columns:52px minmax(0,1fr) auto;gap:14px;align-items:baseline;padding:14px 0;border-top:1px solid var(--faint);text-align:left}
.mi .n{font-family:var(--f-mono);font-size:11px;color:var(--dim)}
.mi .t{font-family:var(--f-serif);font-style:normal!important;font-weight:700!important;font-size:clamp(28px,4.2vw,52px);line-height:1;min-width:0;overflow-wrap:anywhere;transition:transform .4s cubic-bezier(.2,.75,.1,1)}
.mi .s{font-size:12px;color:var(--dim);text-align:right}
.mi:hover .t{transform:translateX(10px);font-style:italic}
.mcols{max-width:1100px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px}


#viewer .v-wrap{max-width:1200px;margin:0 auto;display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:36px;align-items:start}
#vCanvas{width:100%;aspect-ratio:16/9;max-width:100%;display:block;background:#000;cursor:none;touch-action:none;border-radius:3px}
.v-cap{display:flex;justify-content:space-between;gap:12px;margin-top:10px;flex-wrap:wrap}
.v-meta{display:grid;gap:16px;min-width:0}
.v-meta dl{display:grid;grid-template-columns:auto minmax(0,1fr);gap:8px 16px;margin:0;font-size:13px;line-height:1.5}
.v-meta dt{font-family:var(--f-mono);font-size:10px;letter-spacing:.14em;text-transform:uppercase;color:var(--dim);padding-top:3px}
.v-meta dd{margin:0}

#toast{position:fixed;z-index:30;left:50%;top:calc(66px + env(safe-area-inset-top,0px));transform:translate(-50%,-8px);opacity:0;transition:.35s;padding:9px 16px;border-radius:999px;border:1px solid var(--faint);background:rgba(4,4,8,.92);font-size:12px;max-width:calc(100vw - 32px);pointer-events:none}
#toast.show{opacity:1;transform:translate(-50%,0)}

@media (max-width:700px){
  :root{--band:118px;--navB:30px;--navH:76px;--gut:max(16px,env(safe-area-inset-left,0px));--gutR:max(16px,env(safe-area-inset-right,0px))}
  #rail{height:38vh}
  #rail:hover .rk span{opacity:0}
  .rk span{display:none}
  .mark span{display:none}
  .chip{height:32px;padding:0 11px;font-size:11.5px}
  #cap{width:calc(100vw - 52px);gap:10px;bottom:calc(var(--band) + 44px + env(safe-area-inset-bottom,0px))}
  #cap.center{top:44%;width:calc(100vw - 32px)}
  .ttl{font-size:clamp(40px,12vw,60px)}
  .ttl.hero{font-size:clamp(76px,26vw,120px)}
  .desc{display:none}
  .role{font-size:14px}
  .award{font-size:12px}
  #seis{width:70px}
  .frame{width:340px}
  .frame .fc{padding:10px 12px}
  #viewer .v-wrap{grid-template-columns:minmax(0,1fr);gap:20px}
  .mcols{grid-template-columns:minmax(0,1fr);gap:28px}
  .mi{grid-template-columns:34px minmax(0,1fr)}
  .mi .s{grid-column:2;text-align:left}
  .facts{grid-template-columns:minmax(0,1fr)}
  .grp{grid-template-columns:minmax(0,1fr);gap:10px}
  .grp>b{padding-top:0}
  .contact>div{grid-template-columns:minmax(0,1fr) auto;gap:6px 12px}
  .contact>div>.mono{grid-column:1/-1}
}
@media (prefers-reduced-motion:reduce){.chars .wd>span,.rise{animation:none}.prism,.prism.chars .wd>span{animation:none}.hint i{animation:none}}
#band,#menuBtn{display:none!important}
.pg .lead,.pg p em{font-family:var(--f-sans)!important;font-weight:400!important}
.ttl{letter-spacing:.005em}
#enter .row{flex-direction:column;align-items:center;gap:14px}
.reso{all:unset;cursor:pointer;position:relative;display:inline-grid;place-items:center;width:min(78vw,320px);height:78px;border-radius:999px;background:rgba(11,13,20,.6);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);-webkit-tap-highlight-color:transparent}
.reso:focus-visible{outline:2px solid #6fd8ff;outline-offset:6px}
.reso svg{position:absolute;inset:-14px;width:calc(100% + 28px);height:calc(100% + 28px);overflow:visible;pointer-events:none}
.reso .lbl{position:relative;display:flex;align-items:center;gap:12px;font:700 24px/1 "Big Shoulders Display","GAON Event Sans",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#fff;white-space:nowrap}
.reso .lbl small{font:400 12px "GAON Event Sans",sans-serif;letter-spacing:.2em;opacity:.7}
#enterQuiet{all:unset;cursor:pointer;display:inline-flex;align-items:center;gap:8px;font-family:var(--f-mono);font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--dim);padding:6px 10px}
#enterQuiet:hover,#enterQuiet:focus-visible{color:var(--ink)}#enterQuiet svg{width:14px;height:14px}
`,
  html: `<canvas id="stage" aria-hidden="true"></canvas>
<div id="loader">
  <button class="chip seg" id="lLang" title="한국어 / EN"><b>EN</b><i>/</i><i>한</i></button>
  <div id="pct"><span id="loadLbl">Tuning</span><b id="pctN">0</b></div>
  <div id="enter" class="fade off">
    <div class="row">
      <button class="reso" id="enterSound"><svg aria-hidden="true"><defs><linearGradient id="rsSpec" x1="0" x2="1"><stop offset="0" stop-color="#ff5fae"/><stop offset=".33" stop-color="#ffe14d"/><stop offset=".66" stop-color="#6fd8ff"/><stop offset="1" stop-color="#8b5cff"/></linearGradient><filter id="rsGlow" x="-20%" y="-50%" width="140%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path id="rsPath" fill="none" stroke="url(#rsSpec)" stroke-width="1.6" filter="url(#rsGlow)"/><path id="rsPath2" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1"/></svg><span class="lbl"><span id="lblEnterSound">Enter</span><small id="lblEnterSub"></small></span></button>
      <button class="pill" id="enterQuiet"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h3l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg><span id="lblEnterQuiet">Enter in silence</span></button>
    </div>
    <div class="note"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 14v-2a8 8 0 0 1 16 0v2" fill="none" stroke="currentColor" stroke-width="1.4"/><rect x="3" y="14" width="4" height="6" rx="1.5" fill="currentColor"/><rect x="17" y="14" width="4" height="6" rx="1.5" fill="currentColor"/></svg><span id="lblPhones">Best with headphones</span></div>
  </div>
</div>
<div class="bar l fade off" id="barL"><button class="mark" id="homeBtn" aria-label="Back to the start"><img id="markImg" alt=""><span>GAON</span></button></div>
<div class="bar r fade off" id="barR">
  <button class="chip seg" id="langBtn" title="한국어 / EN"><b>EN</b><i>/</i><i>한</i></button>
  <button class="chip" id="soundBtn" aria-pressed="false"><span class="eq" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span id="lblSound">Sound</span></button>
  <button class="chip" id="menuBtn" aria-expanded="false" aria-controls="menu"><span id="lblMenu">Menu</span></button>
</div>
<div id="meta" class="fade off"><span class="mono"><canvas id="seis" aria-hidden="true"></canvas><span id="seisLbl">Seismic</span></span><span class="mono"><span id="depth">00 / 08</span><b id="tc">00:00:00:00</b></span></div>
<div id="scrim" class="fade off" aria-hidden="true"></div>
<section id="cap" class="fade off" aria-live="polite"></section><div id="capTop"></div>
<div id="world" class="fade off"></div>
<nav id="rail" class="fade off" aria-label="Stops"><ol id="railList"></ol><div id="railHead"></div></nav>
<nav id="band" class="fade off" aria-label="Pages"><ul id="bandList" class="sr"></ul></nav>
<div class="sheet" id="menu" aria-label="Menu"><div class="mcols"><div><h3 class="mono" id="mWorks" style="margin:0 0 12px">Selected work</h3><ol id="menuWorks" class="sr-none" style="list-style:none;margin:0;padding:0"></ol></div><div><h3 class="mono" id="mPages" style="margin:0 0 12px">Explore</h3><ol id="menuList"></ol></div></div></div>
<div class="sheet" id="page" role="dialog" aria-modal="true" aria-labelledby="pgTitle"><article class="pg" id="pgBody"></article></div>
<div class="sheet" id="viewer" role="dialog" aria-modal="true" aria-labelledby="vTitle">
  <div class="v-wrap">
    <div>
      <canvas id="vCanvas"></canvas>
      <div class="v-cap mono"><span id="vHint">Move across the frame to see the sound inside</span><span id="vTc">00:00:00:00</span></div>
    </div>
    <div class="v-meta">
      <div class="k" id="vKicker"></div>
      <h2 class="ttl mid" id="vTitle"></h2>
      <dl id="vDl"></dl>
      <p class="desc" id="vDesc" style="display:block"></p>
      <div class="acts" id="vActs"></div>
    </div>
  </div>
</div>
<button class="chip x fade off" id="closeBtn">Close</button>
<div id="toast" role="status"></div>`,
  run(window, document) {
(() => {
  const LOGO_SRC = window.__u('@@/A/logo.png'),
    MARK_SRC = window.__u('@@/A/mark.png');
  const $ = id => document.getElementById(id);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  const store = {
    get(k) {
      try {
        return window.localStorage.getItem(k);
      } catch (e) {
        return null;
      }
    },
    set(k, v) {
      try {
        window.localStorage.setItem(k, v);
      } catch (e) {}
    }
  };
  let lang = store.get("bl_lang") === "ko" ? "ko" : "en";
  $("markImg").src = MARK_SRC;
  const T = window.GaonEvent.content.T;
  const L = o => o == null ? "" : typeof o === "string" ? o : o[lang] ?? o.en;
  const WORKS = [{
    t: {
      en: "WORK 4",
      ko: "WORK 4"
    },
    y: "2021",
    role: {
      en: "",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [["watch", ""], ["interview", ""]],
    cn: true,
    sig: [.80, .34, 3., .6],
    root: 220,
    mode: "minor"
  }, {
    t: {
      en: "WORK 2",
      ko: ""
    },
    sub: {
      en: "",
      ko: ""
    },
    y: "",
    role: {
      en: "",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [["listen", ""]],
    cn: true,
    sig: [.64, .62, 2., .38],
    root: 55,
    mode: "dark"
  }, {
    t: {
      en: "ESCAPE",
      ko: "ESCAPE"
    },
    y: "",
    role: {
      en: "Sound Design",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [["watch", ""]],
    cn: true,
    sig: [.10, .46, 5., 1.2],
    root: 146.8,
    mode: "open"
  }, {
    t: {
      en: "THE LIGHT",
      ko: "THE LIGHT"
    },
    y: "",
    role: {
      en: "",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [["watchYT", ""]],
    cn: false,
    sig: [.36, .72, 8., 2.],
    root: 98,
    mode: "tense"
  }, {
    t: {
      en: "RISING TIDE",
      ko: ""
    },
    y: "",
    noView: true,
    role: {
      en: "",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [["visit", ""]],
    sig: [.50, .5, 1.5, .5],
    root: 130.8,
    mode: "open"
  }, {
    t: {
      en: "WORK 5",
      ko: ""
    },
    y: "2023",
    role: {
      en: "",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [["watchYT", ""]],
    sig: [.02, .82, 6., 2.6],
    root: 73.4,
    mode: "tense"
  }, {
    t: {
      en: "Audio Product UI/UX",
      ko: ""
    },
    y: "2026–",
    role: {
      en: "",
      ko: ""
    },
    award: {
      en: "",
      ko: ""
    },
    desc: {
      en: "",
      ko: ""
    },
    links: [],
    nda: true,
    sig: [.56, .3, 10., 1.6],
    root: 261.6,
    mode: "open"
  }];
  (() => {
    const mi = WORKS.findIndex(w => w.t.en === "THE LIGHT"),
      si = WORKS.findIndex(w => w.t.en === "RISING TIDE");
    const a = WORKS[mi],
      b = WORKS[si];
    const rest = WORKS.filter((w, i) => i !== mi && i !== si);
    WORKS.length = 0;
    WORKS.push(a, b, ...rest);
    a.orb = {
      src: "w01",
      lc: [.92, .94, 1.0]
    };
    b.orb = {
      src: "w02",
      lc: [.22, .6, 1.0]
    };
  })();
  (() => {
    const f = n => WORKS.findIndex(w => w.t.en === n);
    if (f("WORK 3") < 0) WORKS.push({
      t: {
        en: "WORK 3",
        ko: "WORK 3"
      },
      y: "2023",
      role: {
        en: "Sound Design",
        ko: ""
      },
      award: {
        en: "Reeling 2023 · Jury Award, Best Narrative Feature",
        ko: "Reeling 2023  ·  "
      },
      desc: {
        en: "Official festival trailer",
        ko: ""
      },
      links: [],
      sig: [.12, .3, 4., .8],
      root: 196,
      mode: "open"
    });
    const ids = ["THE LIGHT", "RISING TIDE", "WORK 3", "WORK 4", "WORK 5", "ESCAPE"];
    const first = ids.map(n => WORKS[f(n)]),
      rest = WORKS.filter(w => !first.includes(w));
    WORKS.length = 0;
    WORKS.push(...first, ...rest);
    first.slice(2).forEach((w, k) => {
      w.film = {
        src: "@@/film/w0" + (k + 3),
        k
      };
    });
  })();
  const STOPS = [{
    kind: "intro",
    sig: [.70, .18, 2., .4]
  }, ...WORKS.map((w, i) => ({
    kind: "work",
    w,
    i,
    sig: w.sig
  })), {
    kind: "outro",
    sig: [.92, .24, 2.5, .5]
  }];
  const M = STOPS.length;
  const EMAIL = "",
    PERSONAL = "",
    GITHUB = "",
    WECHAT = "",
    LINKEDIN = "",
    IMDB = "";
  const P = (t, y, m, d) => ({
    t,
    y,
    m,
    d
  });
  const PAGES = [{
    id: "about",
    t: {
      en: "About",
      ko: ""
    }
  }, {
    id: "film",
    t: {
      en: "Film & TV",
      ko: ""
    }
  }, {
    id: "spatial",
    t: {
      en: "Spatial Audio",
      ko: ""
    }
  }, {
    id: "ai",
    t: {
      en: "AI & Audio Tech",
      ko: ""
    }
  }, {
    id: "game",
    t: {
      en: "Games & Interactive",
      ko: ""
    }
  }, {
    id: "music",
    t: {
      en: "Music & Recording",
      ko: ""
    }
  }, {
    id: "arts",
    t: {
      en: "Sound Arts",
      ko: ""
    }
  }, {
    id: "theater",
    t: {
      en: "Theater",
      ko: ""
    },
    tbd: true
  }, {
    id: "teaching",
    t: {
      en: "Teaching",
      ko: ""
    }
  }, {
    id: "studio",
    t: {
      en: "Studio",
      ko: ""
    }
  }, {
    id: "honors",
    t: {
      en: "Honors",
      ko: ""
    }
  }, {
    id: "contact",
    t: {
      en: "Contact",
      ko: ""
    }
  }, {
    id: "dialogue",
    t: {
      en: "AI Dialogue",
      ko: ""
    },
    tbd: true
  }];
  const ABOUT = {
    en: ["", "", "", "", "", ""],
    ko: ["", "", "", "", "", ""]
  };
  const ABOUT_FACTS = [[{
    en: "Education",
    ko: ""
  }, {
    en: "",
    ko: ""
  }], [{
    en: "Now",
    ko: ""
  }, {
    en: "",
    ko: ""
  }], [{
    en: "Certified",
    ko: ""
  }, {
    en: "",
    ko: ""
  }], [{
    en: "Member",
    ko: ""
  }, {
    en: "",
    ko: ""
  }]];
  const CAT = {
    film: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P("", "2023", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "2023", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("Into the Wild", "2022", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      })],
      link: ["", IMDB]
    },
    spatial: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P({
        en: "",
        ko: ""
      }, "2022–23", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "2023–24", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "2025–27", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "2025", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      })]
    },
    ai: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P("Neumann VIS", "", {
        en: "",
        ko: ""
      }, null), P({
        en: "",
        ko: ""
      }, "2023", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "2024", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("Besimple AI", "2026–", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("Deep Audio", "", {
        en: "",
        ko: ""
      }, null)]
    },
    game: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P("", "2025–26", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("Orthoiso", "2019", {
        en: "",
        ko: ""
      }, null), P("Cube", "", {
        en: "Game",
        ko: ""
      }, null), P({
        en: "Game Reel",
        ko: ""
      }, "", {
        en: "Showreel",
        ko: ""
      }, null)]
    },
    music: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P({
        en: "",
        ko: ""
      }, "", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("THE LIGHT", "", {
        en: "Composer",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("", "2020", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P("", "2025–26", {
        en: "",
        ko: ""
      }, null)]
    },
    arts: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P("Audior", "2022", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "Peach Blossom",
        ko: ""
      }, "2018", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "2024–27", {
        en: "",
        ko: ""
      }, {
        en: "",
        ko: ""
      }), P({
        en: "",
        ko: ""
      }, "", {
        en: "Upcoming",
        ko: ""
      }, null), P({
        en: "Kyma Project",
        ko: ""
      }, "", {
        en: "Upcoming",
        ko: ""
      }, null)]
    },
    theater: {
      lead: {
        en: "",
        ko: ""
      },
      items: [P("The Maid", "2020", {
        en: "",
        ko: ""
      }, null), P("", "2019", {
        en: "",
        ko: ""
      }, null), P("Night Walk", "2019", {
        en: "",
        ko: ""
      }, null), P({
        en: "Huangmen Yan",
        ko: ""
      }, "2018", {
        en: "",
        ko: ""
      }, null), P("", "2018", {
        en: "",
        ko: ""
      }, null), P({
        en: "Seagull",
        ko: ""
      }, "2017", {
        en: "",
        ko: ""
      }, null)]
    }
  };
  const TEACH = {
    lead: {
      en: "",
      ko: ""
    },
    philosophy: {
      en: "",
      ko: ""
    },
    roles: [["2026–", {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }], ["2025–26", {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }], ["2022–25", {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }]],
    highlights: [{
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }, {
      en: "",
      ko: ""
    }],
    courses: [["", "CMU"], ["", "IU"], ["", "IU"], ["", "IU"], ["", "ASU"], ["", "ASU"], ["", ""], ["", ""]]
  };
  const STUDIO = {
    lead: {
      en: "",
      ko: ""
    },
    groups: [[{
      en: "Core",
      ko: ""
    }, ["", "", "DAD AX64", "", ""]], [{
      en: "Monitoring",
      ko: ""
    }, ["", "", "", "", "", "Neumann NDH 30", "Sony MDR-7506"]], [{
      en: "Control & XR",
      ko: ""
    }, ["Avid S1", "Avid Dock", "", ""]], [{
      en: "Microphones",
      ko: ""
    }, ["", "", "", "", "", "", "", "Shure SM7B", "Shure SM57", "DPA 4060", ""]], [{
      en: "",
      ko: ""
    }, ["", "Zoom F6", ""]], [{
      en: "Cabling",
      ko: ""
    }, [""]]],
    soft: [[{
      en: "DAW & Post",
      ko: ""
    }, ["", "Reaper", "Logic Pro", "Ableton Live", ""]], [{
      en: "Immersive",
      ko: ""
    }, ["", "", "", "", "Penteo 16 Pro+", ""]], [{
      en: "",
      ko: ""
    }, ["", "", "", "FabFilter", "Sonnox Oxford", "Accentize", "Synchro Arts"]], [{
      en: "",
      ko: ""
    }, ["Soundtoys 5", "Valhalla DSP", "Eventide", "", "", "", "Tonsturm", "SoundMorph"]], [{
      en: "",
      ko: ""
    }, ["", "Spitfire Audio", "Arturia", "Melodyne", ""]], [{
      en: "",
      ko: ""
    }, ["Max/MSP", "Kyma", "Wwise", "QLab", "Smaart", "", "", "Soundly"]]]
  };
  const HONORS = [[{
    en: "Awards",
    ko: ""
  }, ["", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]], [{
    en: "",
    ko: ""
  }, ["", "", "", "", "", "", ""]], [{
    en: "",
    ko: ""
  }, ["", "", "", "", "", "", "", "", ""]], [{
    en: "",
    ko: ""
  }, ["", "", "", "", "", "", "", ""]], [{
    en: "Talks",
    ko: ""
  }, ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""]], [{
    en: "Press",
    ko: ""
  }, ["", "", "", "", "", "", ""]]];
  let toastT;
  function toast(msg) {
    const t = $("toast");
    t.textContent = msg;
    t.classList.add("show");
    window.clearTimeout(toastT);
    toastT = window.setTimeout(() => t.classList.remove("show"), 2200);
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function smoothstep(a, b, x) {
    const t = clamp((x - a) / (b - a), 0, 1);
    return t * t * (3 - 2 * t);
  }
  const wrapI = i => (i % M + M) % M;
  function rng(seed) {
    return () => {
      seed = seed * 16807 % 2147483647;
      return seed / 2147483647;
    };
  }
  function boxBlur(a, w, h, r) {
    const t = new Float32Array(w * h),
      o = new Float32Array(w * h),
      n = 2 * r + 1;
    for (let y = 0; y < h; y++) {
      const row = y * w;
      let s = 0;
      for (let x = -r; x <= r; x++) s += a[row + clamp(x, 0, w - 1)];
      for (let x = 0; x < w; x++) {
        t[row + x] = s / n;
        s += a[row + Math.min(w - 1, x + r + 1)] - a[row + Math.max(0, x - r)];
      }
    }
    for (let x = 0; x < w; x++) {
      let s = 0;
      for (let y = -r; y <= r; y++) s += t[clamp(y, 0, h - 1) * w + x];
      for (let y = 0; y < h; y++) {
        o[y * w + x] = s / n;
        s += t[Math.min(h - 1, y + r + 1) * w + x] - t[Math.max(0, y - r) * w + x];
      }
    }
    return o;
  }
  const esc = s => String(s).replace(/[&<>"]/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;"
  })[c]);
  function chars(text) {
    let i = 0;
    const wd = w => `<span class="wd">${[...w].map(c => `<span style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`;
    return text.split(/(\s+)/).map(w => /^\s+$/.test(w) ? w : /[\u3000-\u9fff\uff00-\uffef]/.test(w) ? [...w].map(wd).join("") : wd(w)).join("");
  }
  const ICON_AWARD = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.6 6.1 6.6.6-5 4.4 1.5 6.5L12 16.2 6.3 19.6l1.5-6.5-5-4.4 6.6-.6z" fill="currentColor"/></svg>`;
  const ICON_OUT = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>`;
  const ICON_PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z" fill="currentColor"/></svg>`;
  async function copyText(txt, el) {
    try {
      await navigator.clipboard.writeText(txt);
      toast(T[lang].copied);
    } catch (e) {
      if (el) {
        const r = document.createRange();
        r.selectNodeContents(el);
        const sel = window.getSelection();
        sel.removeAllRanges();
        sel.addRange(r);
      }
      toast(T[lang].copyFail);
    }
  }
  const MODES = {
    minor: [1, 1.189, 1.498],
    dark: [1, 1.059, 1.5],
    open: [1, 1.5, 2.0],
    tense: [1, 1.414, 1.888]
  };
  const audio = {
    on: false,
    ctx: null,
    an: null,
    master: null,
    init() {
      return false;
    },
    start() {},
    stop() {},
    tick() {},
    tone() {},
    motion() {},
    work() {},
    whoosh() {},
    levels() {
      return null;
    }
  };
  const S = {
    entered: false,
    morph: 0,
    load: 0,
    ready: false,
    s: 0,
    vel: 0,
    goal: null,
    dir: 0,
    form: 0,
    station: -1,
    mx: window.innerWidth * .5,
    my: window.innerHeight * .45,
    tx: window.innerWidth * .5,
    ty: window.innerHeight * .45,
    lastMove: -9,
    play: 0,
    low: .3,
    level: 0,
    quake: 0,
    flareT: -9,
    envs: [],
    hue: .7,
    end: 0,
    flash: 0,
    ring: 9,
    ringS: 0,
    ringC: [0, 0],
    formedAt: -1,
    tilt: [0, 0],
    bandOff: 0,
    bandLens: window.innerWidth * .5,
    bandHover: false,
    bandDrag: null
  };
  function pulse(a) {
    S.envs.push({
      t0: window.performance.now() / 1000,
      a
    });
  }
  function envelope(now) {
    let v = 0;
    S.envs = S.envs.filter(e => now - e.t0 < 3);
    for (const e of S.envs) {
      const dt = now - e.t0;
      v += e.a * Math.exp(-dt * 5);
      for (let k = 1; k <= 3; k++) {
        const d = dt - k * .27;
        if (d > 0) v += e.a * Math.pow(.45, k) * Math.exp(-d * 7);
      }
    }
    return Math.min(v, 1.6);
  }
  const canvas = $("stage");
  const gl = canvas.getContext("webgl", {
    antialias: false,
    alpha: false,
    premultipliedAlpha: false,
    powerPreference: "high-performance"
  });
  const VS = "attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  const PAL = `vec3 pal(float t){vec3 c=.5+.5*cos(6.2832*(t+vec3(0.,.2,.45)));return mix(c,vec3(1.,.95,1.),.08);}`;
  const COMMON = `precision highp float;
#define PI 3.14159265
float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*vn(p);p=p*2.03+vec3(1.7,9.2,3.1);a*=.5;}return v;}
float caus(vec2 uv,float t){vec2 p=uv*6.2832-250.,i=p;float c=1.,k=.005;
  for(int n=0;n<4;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+tt)/k),p.y/(cos(i.y+tt)/k)));}
  c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
${PAL}
`;
  const FS_MAIN = COMMON + `
uniform vec4 uFL,uFLm;uniform float uFLv,uRG;uniform vec2 uCam;
uniform vec3 uOrbP;uniform vec4 uCP[7],uCQ[7];uniform float uMold,uSeaBG,uBeam,uFilm,uCN,uScr,uSurf,uSmL,uFoc,uZc;
uniform vec2 uRes,uMouse;uniform float uBH,uTime,uPx,uLoad,uMorph,uTravel,uDir,uPulse,uLow,uQuake,uFlare,uPlay,uF,uVpY,uHue,uEnd,uLogoS;
uniform sampler2D uLogo;
vec4 LG(vec2 p){vec2 u=vec2(p.x+.5,.5-p.y);float k=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);return texture2D(uLogo,u)*k;}
// the loading screen: a prism of light behind the particle B
vec3 logoGlow(vec2 q,vec2 m){
  float t=uTime;
  vec2 p=(q-vec2(0.,.06))/uLogoS;
  vec2 pb=p+m*.03;
  float wide=LG(pb*.9).b;
  float n=vn(vec3(pb*3.,t*.2));
  vec3 iri=pal(n*1.4+pb.y*.8+t*.04);
  vec3 c=mix(iri,vec3(1.),.2)*wide*.32;
  float smear=0.;for(int i=0;i<5;i++){smear+=LG(vec2(pb.x,pb.y*(.45+.12*float(i)))*.9).b;}smear*=.2;
  c+=mix(pal(pb.x*1.3+.4+t*.03),vec3(.8,.9,1.),.4)*smear*.12*smoothstep(.8,.2,abs(p.y));
  float r=length(q-vec2(0.,.06));
  c+=vec3(.55,.6,1.)*exp(-r*2.6)*.08;
  // anamorphic streak through the B
  c+=mix(vec3(.6,.85,1.),pal(q.x*.7+t*.05),.5)*exp(-abs(q.y-.06)*90.)*exp(-abs(q.x)*1.1)*.22;
  // a slow scan line rises with the progress
  float ry=mix(-.45,.45,uLoad);
  c+=pal(q.x*2.+t*.2)*exp(-abs(p.y-ry)*140.)*step(uLoad,.995)*smoothstep(0.,.1,wide)*.6;
  return c*(.35+.65*uLoad)*(1.+uPulse*.5);
}
vec3 columns(vec2 q,float t){
  vec2 p=q-vec2(0.,uVpY);
  float ax=max(abs(p.x),.002);
  float z=uF*1.1/ax;
  float ylo=-uF/z, yhi=uF*9.5/z;
  float ins=smoothstep(ylo-.01,ylo+.06,p.y)*smoothstep(yhi+.1,yhi-.9,p.y);
  float w=z+uTravel*1.6;
  float tx=.5+.5*vn(vec3(w*.5,p.y*z*.35,t*.08));
  float g=ins*exp(-z*.055)*tx*smoothstep(1.2,4.5,z);
  return mix(pal(w*.02+t*.02+uHue),vec3(1.,.94,.9),.4)*g*.22*(.6+.6*uLow+uQuake*.8);
}
vec3 corridor(vec2 q,vec2 m){
  float t=uTime;
  vec3 c=columns(q,t);
  float py=q.y-uVpY;
  float fl=smoothstep(0.,.05,-py);
  if(fl>0.){
    float rip=sin(uF/max(-py,.002)*6.-t*1.4)*.004;
    vec3 f=columns(vec2(q.x+rip,uVpY-py),t)*.3*smoothstep(0.,.25,-py)+vec3(.02,.021,.026)*smoothstep(0.,.5,-py);
    c=mix(c,f,fl);
  }
  float sm=fbm(vec3(q*1.6+vec2(0.,-t*.02),t*.03+uTravel*.03));
  float sm2=fbm(vec3(q*3.+sm*1.5,t*.05));
  float smk=smoothstep(.42,.9,sm2)*(.25+.75*smoothstep(.0,.55,abs(q.x)));
  float md=length(q-m);
  c+=vec3(.03,.032,.04)*smk;
  c+=pal(sm2*2.2+t*.05)*smk*exp(-md*4.5)*.35;
  // light leaks on the walls: tall prismatic shafts, brighter when the ground shakes
  float wx=abs(q.x);
  float sh=pow(vn(vec3(q.x*4.2+sign(q.x)*uTravel*.05,t*.09,1.7)),6.)*smoothstep(.2,.7,wx);
  sh*=smoothstep(-.05,.35,py)*exp(-max(py,0.)*1.1);
  c+=pal(q.x*.6+t*.03+uHue)*sh*(.55+uQuake*2.2+uPulse*.6);
  // glints: small stars with anamorphic streaks drifting on both walls
  for(int k=0;k<3;k++){float fk=float(k)*2.;
    float sd=fk<3.?-1.:1.;
    vec2 gp=vec2(sd*(.32+.55*fract(fk*.618+t*.013*(1.+fk*.2))),uVpY+.06+.55*fract(fk*.371+.2));
    vec2 d=q-gp; float tw=pow(.5+.5*sin(t*(1.1+fk*.37)+fk*2.),3.);
    float st=exp(-length(d)*90.)*1.2+exp(-abs(d.y)*420.)*exp(-abs(d.x)*9.)*.5+exp(-abs(d.x)*520.)*exp(-abs(d.y)*22.)*.18;
    c+=mix(vec3(1.),pal(fk*.17+t*.05),.45)*st*tw*(.3+uQuake*1.5);}
  // a seismic event sends a prismatic sweep up the walls
  float ys=uVpY+uFlare*.55;
  c+=pal(q.x*1.5+uTime*.3)*exp(-abs(q.y-ys)*55.)*exp(-uFlare*1.6)*smoothstep(.12,.5,wx)*step(0.,uFlare)*.55;
  // the playhead: a thin line that follows the pointer
  float dl=q.x-m.x;
  vec3 ph=vec3(exp(-abs(dl-.0016)*1100.),exp(-abs(dl)*1100.),exp(-abs(dl+.0016)*1100.))*.4;
  ph+=pal(q.y*.6+t*.1)*exp(-abs(dl)*45.)*.04;
  c+=ph*uPlay*smoothstep(.85,.1,abs(q.y-m.y)*.8);
  // the light at the end of the corridor; it swells at the coda before you walk through it
  vec2 L0=vec2(0.,uVpY+.012); vec2 lp=q-L0;
  float lr=length(lp*vec2(1.,1.8)); float pw=(.6+.35*uLow+uPulse*.9)*(1.+uEnd*2.2)*smoothstep(.05,.35,uEnd);
  c+=pal(uHue+t*.03)*exp(-lr*(7.-uEnd*4.))*.3*pw;
  c+=vec3(1.,.97,.95)*exp(-lr*(36.-uEnd*24.))*.55*pw;
  float an=exp(-abs(lp.y)*170.)*exp(-abs(lp.x)*(1.5-uEnd*.9));
  c+=mix(vec3(.55,.85,1.),pal(lp.x*.6+uHue+t*.04),.55)*an*.55*pw;
  float ry=pow(vn(vec3(lp.x*34.,t*.22,3.)),3.)*exp(-abs(lp.x)*4.5)*smoothstep(0.,.04,lp.y)*exp(-lp.y*1.6);
  c+=pal(lp.x*2.+uHue+.3)*ry*.4*pw;
  vec2 ax2=m-L0;
  for(int k=1;k<4;k++){float fk=float(k);vec2 gp=L0+ax2*(.5*fk);float gr=length(q-gp);float rad=.02+.028*fk;
    c+=pal(fk*.31+uHue+t*.02)*(exp(-abs(gr-rad)*110.)*.07+exp(-gr/rad*2.2)*.035)*pw;}
  return c;
}
vec3 rq(vec3 v,vec4 Q){return v+2.*cross(Q.xyz,cross(Q.xyz,v)+Q.w*v);}
// glass cubes (Framer ref): ray–box slabs; rims split into a prism fringe, a light sweep slides across the faces
vec3 glassCubes(vec2 q){
  vec3 rd=normalize(vec3((q-uOrbP.xy)/(uOrbP.z*uZc),1.)),ro=vec3(0.,0.,-uZc),acc=vec3(0.);
  for(int i=0;i<7;i++){if(float(i)>=uCN)break;
    vec4 P=uCP[i],Q=vec4(-uCQ[i].xyz,uCQ[i].w);
    vec3 o=rq(ro-P.xyz,Q),d=rq(rd,Q),iv=1./d,t0=(-P.w-o)*iv,t1=(P.w-o)*iv,tn=min(t0,t1),tf=max(t0,t1);
    float tN=max(max(tn.x,tn.y),tn.z),tF=min(min(tf.x,tf.y),tf.z);
    if(tF<max(tN,0.))continue;
    vec3 ph=o+d*tN,a=abs(ph)/P.w,pb=o+d*tF,bb=abs(pb)/P.w;
    float mx=max(a.x,max(a.y,a.z)),mid=a.x+a.y+a.z-mx-min(a.x,min(a.y,a.z));
    float mxb=max(bb.x,max(bb.y,bb.z)),midb=bb.x+bb.y+bb.z-mxb-min(bb.x,min(bb.y,bb.z));
    float e1=(1.-mid)*P.w,e2=(1.-midb)*P.w,Zc=uZc+P.z,w=.022+abs(Zc-uFoc)*.0045;
    vec3 rim=vec3(exp(-e1/(w*.75)),exp(-e1/w),exp(-e1/(w*1.3)))+vec3(exp(-e2/(w*.75)),exp(-e2/w),exp(-e2/(w*1.3)))*.4;
    vec3 n=step(mx-.0001,a)*sign(ph);float fr=pow(1.-abs(dot(n,d)),3.);
    float sw=exp(-pow(dot(ph/P.w,normalize(vec3(1.,.6,.3)))-sin(uTime*.4+float(i)*1.7)*1.4,2.)*12.);
    vec3 cc=rim*1.15+vec3(.5,.55,.62)*fr*.3+vec3(1.)*sw*.22+pal(dot(ph,vec3(.7,.4,.2))/P.w+uTime*.05)*sw*.16+vec3(.035,.04,.05)*(tF-tN)/P.w;
    acc+=cc*exp(-max(Zc-14.,0.)*.035)*smoothstep(1.,4.,Zc);
  }
  return acc;
}
// the light at the far end: a white star with turning rays, an anamorphic streak with depth, prism ghosts that drift with the pointer
vec3 farLight(vec2 q,vec2 m){
  float t=uTime,rho=max(uFL.z,.0012),I=uFL.w;
  // a far source twinkles a little through moving air (scintillation), never a regular pulse
  I*=.93+.07*vn(vec3(t*2.3,.5,1.))+.05*vn(vec3(t*6.1,2.,3.));
  vec2 d=q-uFL.xy;float r=length(d),an=atan(d.y,d.x),re=max(r-rho,0.);
  const float rp=.0026;
  float bt=uFLm.z;vec2 mdir=uFLm.xy;vec3 tr=vec3(0.);
  // the source: a disc of light that blows out, then the lens's spread around it (Moffat profile, the shape of a real star image)
  vec3 c=vec3(1.,.99,.975)*(exp(-pow(re/rp,2.)*1.2)*7.+1.25/pow(1.+pow(re/(rp*3.2),2.),1.5))
        +vec3(.86,.9,1.)*.11/(1.+pow(re/(.05+rho*.3),2.));
  // the lens axis drifts as the viewer leans: off axis the burst stretches away from it (coma) and the ghosts line up on it
  vec2 o=uCam*vec2(.32,.24),ax=uFL.xy-o;float axl=length(ax);vec2 axn=ax/max(axl,1e-4);float lk=min(axl*2.5,1.);
  float L=(.16+.07*sqrt(I))*(1.+rho*6.);
  // six diffraction spikes from a six-blade aperture: constant width, falling as 1/r, the far ends split into colour (spread grows with wavelength)
  for(int k=0;k<3;k++){float th=float(k)*1.0472+.2618;vec2 u=vec2(cos(th),sin(th));
    float al=dot(d,u),pd=abs(d.x*u.y-d.y*u.x),ae=max(abs(al)-rho,0.);
    float Lk=L*(1.+.6*lk*dot(sign(al)*u,axn));
    float sp=exp(-pd/(.0011+rho*.012))*(rp*4./(ae+rp*4.))*exp(-ae/Lk);
    c+=mix(vec3(1.),pal(ae/Lk*1.2+.15+t*.03),smoothstep(.15-.12*bt,.8-.4*bt,ae/Lk)*(.7+.3*bt))*sp*1.4;}
  // the corona: many fine needles of different lengths, slowly shimmering
  float ai=an*150./6.2832,id=floor(ai),fa=fract(ai)-.5;
  float h=fract(sin(id*127.1)*43758.5),h2=vn(vec3(id*.37,t*.35,4.));
  float Ln=L*1.7*(.15+.85*h*h*h)*(.6+.8*h2)*(1.+.4*lk*dot(normalize(d+1e-5),axn));
  c+=mix(mix(vec3(.88,.93,1.),vec3(1.),h),pal(id*.137+h*.5+t*.04)*1.5,.25+.6*bt)*exp(-abs(fa)*(18.+r*60.))*exp(-re/Ln)*(rp*6./(re+rp*6.))*smoothstep(0.,rp*3.,re)*.85;
  // anamorphic streak: a cylindrical element spreads the hottest light into one horizontal line
  float sx=1./(1.+abs(d.x)/(.04+rho*.6));
  c+=vec3(.75,.86,1.)*(exp(-abs(d.y)/(.0011+rho*.02))*sx*exp(-abs(d.x)*.9)*.6+exp(-abs(d.y)/(.012+rho*.1))*sx*exp(-abs(d.x)*2.)*.07);
  // prism fringes either side of the streak (colors ref), drifting like oil on water
  float wv=vn(vec3(d.x*3.,t*.15,d.y*20.));
  c+=pal(d.x*.9+wv*.6+t*.04+d.y*14.)*exp(-abs(abs(d.y)-.014-rho*.15-wv*.008)*130.)*exp(-abs(d.x)*1.8)*(.16+.34*bt);
  // ghosts: inter-reflections inside the lens, each on the line from the light through the lens centre
  vec3 gh=vec3(0.);
  for(int k=0;k<5;k++){float fk=float(k);
    float ga=fk<.5?-.45:fk<1.5?-.9:fk<2.5?.42:fk<3.5?-1.45:1.35, gr=fk<.5?.035:fk<1.5?.07:fk<2.5?.018:fk<3.5?.11:.05;
    float gd=length(q-o-ax*ga)/gr;
    gh+=pal(gd*.5+fk*.21+.1)*smoothstep(1.,.75,gd)*(.35+.65*smoothstep(.55,1.,gd))*.04;}
  // a white light split by a prism as it flies: each wavelength lags a little more behind the last, a spectrum trailing its path
  if(bt>.01){float Lt=bt*(.07+.22*bt)*(1.+rho*5.);
    for(int i=1;i<9;i++){float s=float(i)/8.;vec2 dq=d+mdir*Lt*s;float rs=max(length(dq)-rho*.3*(1.-s),0.);
      float g=exp(-pow(rs/(rp*(1.+s*1.2)),2.))*.6+.45/pow(1.+pow(rs/(rp*3.*(1.+s)),2.),1.5);
      tr+=pow(pal(s*.85+.02+t*.02),vec3(1.7))*1.5*g*pow(1.-s*.85,.8);}
    // a thin-film ring around the light, opening as it speeds up
    if(uRG>.5){float Rr=.045+rho*1.6+.03*bt,rw=.005+.008*bt;
      // bursts come and go on slow noise, more often the faster it flies; inside a burst the ring is cut into strips
      float tq=floor(t*12.),burst=step(.62-.3*bt,vn(vec3(t*1.7,5.,1.)));
      float sl=floor(d.y/(.006+rho*.08)),on=step(.45,h21(vec2(sl,tq)))*burst;
      float off=(h21(vec2(sl*1.3,tq+7.))-.5)*(.025+rho*.4)*on,drop=step(.82,h21(vec2(sl*2.1,tq)))*burst;
      vec2 dg=d+vec2(off,0.);float rk=length(dg),rs=(.003+rho*.05)*on;
      vec3 rg3=vec3(exp(-abs(length(dg-vec2(rs,0.))-Rr)/rw),exp(-abs(rk-Rr)/rw),exp(-abs(length(dg+vec2(rs,0.))-Rr)/rw));
      c+=pal(rk/Rr*1.8+t*.05+an*.08)*rg3*(1.-drop)*(1.+.6*on)*(.8+.4*h21(vec2(tq,3.)))*.3*bt;}}
  // Doppler: coming toward us the light shifts blue, as the stars ahead do
  c*=mix(vec3(1.),vec3(.86,.95,1.18),bt*.55);
  return c*I+tr*.55*bt*sqrt(I)+gh*sqrt(I)*(.35+.65*lk);
}
// layered smoke lit from behind by the orb (dark cloud ref)
vec3 galaxy(vec2 p,float sz,float inc,float pa,float rot){
  float c=cos(pa),s=sin(pa);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);p.y/=inc;
  float r=length(p)/sz,th=atan(p.y,p.x);
  float arm=pow(.5+.5*cos(2.*(th-2.25*log(r+.04))-rot),3.);
  float b=exp(-r*2.6)*(.25+.75*arm*smoothstep(.04,.35,r))+exp(-r*r*55.)*.9;
  return mix(vec3(.75,.85,1.1),vec3(1.1,1.,.88),exp(-r*4.))*b;}
vec3 deepSky(vec2 q){
  vec2 p=q-uOrbP.xy;float a=uTime*.008,c=cos(a),s=sin(a);p=vec2(c*p.x-s*p.y,s*p.x+c*p.y);
  float n=0.,w=.5;vec2 pp=p*1.7;
  for(int i=0;i<5;i++){n+=w*vn(vec3(pp,uTime*.01+float(i)*3.1));pp=pp*2.03+vec2(1.7,-.6);w*=.5;}
  float neb=pow(smoothstep(.42,.9,n),2.2)*smoothstep(uOrbP.z*1.6,uOrbP.z*4.,length(p));
  vec3 col=mix(vec3(.62,.68,.8),pal(n*1.4+.55),.3)*neb*.11;
  float gr=uTime*.02,ar=uRes.x/uRes.y;vec2 gs=vec2(min(ar/1.6,1.),pow(1.6/max(ar,1.6*min(ar,1.)),.0)*mix(1.6,1.,min(ar,1.)));
  col+=galaxy(p-vec2(-.62,.36)*gs,.06,.42,.6,gr)*.26;
  col+=galaxy(p-vec2(.64,-.14)*gs,.042,.7,-.9,gr*1.3+2.)*.2;
  col+=galaxy(p-vec2(.3,.43)*gs,.028,.3,1.9,gr*.8+4.)*.17;
  return col;}
vec3 smoke(vec2 q){
  vec2 o=uOrbP.xy;vec3 c=vec3(0.);float r=length(q-o);
  for(int l=0;l<3;l++){float fl=float(l);if(fl>=uSmL)break;
    vec2 p=(q-o)*(1.1+fl*.6)+vec2(fl*3.1,fl*1.7)+vec2(.3,1.)*uScr*(.06+fl*.05);
    float dn=fbm(vec3(p*1.25,uTime*(.035+fl*.02)+fl*5.));
    dn=smoothstep(.4,.82,dn+fbm(vec3(p*3.+dn,uTime*.05))*.22-.08);
    c+=vec3(.86,.88,.93)*dn*(exp(-r*(2.4-fl*.5))*1.3+.05)*(.5-fl*.12);}
  return c;
}
// the sea from inside: surface light, shafts broken by waves (they later gather into one projector beam), caustics on the floor

// gathered in the middle that open slowly outward; each streak is light focused by a passing wave, so it brightens and fades.
// Three depths: far streaks fine and many, near ones broad and soft. Beer–Lambert, I = I0·e^(−σs), dims them with length s.
vec2 seaSP(out float sc){float mn2=min(uRes.x,uRes.y),top=.5*uRes.y/mn2,oy=uRes.x<700.?.12:.035;sc=max(top-oy,.1)/.465;return vec2(0.,top-.08*sc);}
vec3 seaRays(vec2 q,float t){float sc;vec2 Sp=seaSP(sc),d=q-Sp;float a=atan(d.x,-d.y),r=length(d)/sc;
  float a0=a+.01*sin(t*.07),a1=a+.018*sin(t*.05+1.),a2=a+.03*sin(t*.04+2.);
  float f0=smoothstep(.5,.95,vn(vec3(a0*150.,t*.06,1.)))*(.55+.45*vn(vec3(a0*24.,t*.1,2.)));
  float f1=smoothstep(.45,.92,vn(vec3(a1*62.,t*.045,4.)));
  float f2=smoothstep(.35,.95,vn(vec3(a2*21.,t*.03,7.)));
  vec3 env=exp(-a*a/vec3(.16,.1,.07))*.85+.15*exp(-a*a/.6);
  return vec3(f0,f1,f2)*env*exp(-r*vec3(1.1,.9,.75))*smoothstep(0.,.05,r);}
float shaftI(vec2 q,float t){return dot(seaRays(q,t),vec3(.5,.9,.8));}
// the surface seen from below is a field of facets; Voronoi cells of drifting points stand in for them
vec2 seaVor(vec2 p,float t){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+17.3));
    o=.5+.42*sin(t*(.6+.5*o.yx)+6.2832*o);float dd=length(g+o-f);if(dd<d1){d2=d1;d1=dd;}else if(dd<d2)d2=dd;}
  return vec2(d1,d2);}
float seaCaus(vec2 p,float t){p+=.35*vec2(sin(p.y*1.7+t*.4),sin(p.x*1.5-t*.3))+.2*vec2(sin(p.x*2.3+p.y*1.1),sin(p.y*2.1-p.x*.9));
  vec2 a=seaVor(p,t),b=seaVor(p*1.9+vec2(3.1,1.7),t*1.3);float l1=exp(-(a.y-a.x)*13.),l2=exp(-(b.y-b.x)*16.);
  return l1*.7+l2*.25+l1*l2*1.5;}
uniform float uMono;

float seaStar(vec2 q,float dens,float k){vec2 g=q*dens,gi=floor(g),f=fract(g)-.5;float hs=h21(gi+3.7);
  vec2 o=f-(vec2(h21(gi+5.1),h21(gi+9.3))-.5)*.5;float tw=pow(.5+.5*sin(uTime*(1.1+2.4*h21(gi+1.3))+hs*40.),6.);
  float st=exp(-abs(o.y)*90.)*exp(-abs(o.x)*7.)+exp(-abs(o.x)*90.)*exp(-abs(o.y)*7.)+exp(-length(o)*28.)*1.5;
  return st*tw*step(1.-k,hs);}
float swH1(float x){return fract(sin(x*127.1+.3)*43758.5453);}
float swN2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float swF3(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
float swF5(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
vec3 swFilm(float d,float ci){float ct=sqrt(max(1.-(1.-ci*ci)/1.77,0.));return .5-.5*cos(12.566*1.33*d*ct/vec3(650.,530.,450.));}
vec3 swSpec(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}


// each shaft is light focused by one wave crest: it sways as the crest moves, swells and fades as it focuses,
// and widens with distance because the crest is not a point (penumbra grows linearly with r)
float swShafts(vec2 q,vec2 S,float sc,float wk,float spread,float len,out float hue){
  vec2 d=(q-S)/sc;float a=atan(d.x,-d.y),r=length(d),s=0.;hue=0.;
  for(int i=0;i<40;i++){float fi=float(i);
    float u=swH1(fi*1.3)*2.-1.,ai=sign(u)*(.08+(spread-.08)*abs(u)*(.45+.55*swH1(fi*6.1)))+.03*sin(uTime*(.06+.08*swH1(fi*5.3))+fi*1.7);
    float wi=(.008+.05*pow(swH1(fi*3.7),2.))*wk*(1.+r*.5);
    float x=(a-ai)/wi,fl=.5+.5*sin(uTime*(.2+.4*swH1(fi*9.1))+fi*2.3);
    float ln=len*(.35+.9*swH1(fi*2.9));
    float k=(exp(-x*x)+.25*exp(-x*x*.1))*(.25+.75*fl*fl)*exp(-r/ln)*(.3+.7*swH1(fi*4.4));
    s+=k;hue+=k*swH1(fi*8.3);}
  hue/=max(s,1e-4);
  return s*smoothstep(0.,.05,r)*smoothstep(0.,.25,r)+exp(-a*a/(spread*spread*.6))*exp(-r/len*1.3)*.15;}


vec2 swWaves(vec2 P){vec2 g=vec2(0.);
  for(int i=0;i<10;i++){float fi=float(i),an=fi*2.39+.7,k=1.+fi*.62,A=.9/(1.+fi*.5);vec2 d=vec2(cos(an),sin(an));
    g+=d*k*A*cos(k*dot(d,P)-sqrt(9.8*k)*uTime*.35+fi*1.7);}
  return g;}
vec3 swSurf(vec2 q,vec2 S,float ys,float sc,out float a){
  a=0.;float sy=(q.y-ys)/sc;if(sy<=0.)return vec3(0.);
  float zz=.035/(sy+.002);vec2 Pw=vec2(q.x/sc*zz,zz);
  vec2 P=Pw*52.;P+=1.1*vec2(swN2(P*.25+uTime*.05),swN2(P*.25+7.-uTime*.04));
  vec2 g=swWaves(P);float gl=length(g),near=.035/zz;
  vec2 sd=(q-S)/sc+g*vec2(.01,.006)*(.4+near*6.);
  float wr=length(sd/vec2(.5,.14))+.25*(swF3(Pw*4.+vec2(uTime*.03,0.))-.5)+smoothstep(1.5,3.3,gl)*1.5;
  vec3 w=smoothstep(vec3(1.012),vec3(.973),vec3(wr)+vec3(-.012,0.,.012));
  float sun=exp(-length(sd/vec2(.16,.05))*1.2);
  vec3 sky=mix(vec3(.45,.82,.95),vec3(1.,.97,.9),sun)*(.4+2.*sun)*(1.-.4*smoothstep(.4,1.,wr));
  vec3 c=sky*w*(.75+.12*g.y+.1*g.x);
  float st=smoothstep(2.,3.4,gl)*exp(-max(wr-1.,0.)*.8);
  c+=vec3(.5,.85,.95)*st*(1.-w.g)*.75+vec3(.0,.04,.075)*(1.-w.g);
  a=smoothstep(0.,.012,sy)*exp(-zz*.5);
  return c;}

// ---------- the sea floor in layers: dunes near, then ridge after ridge rising behind, each one further into the haze ----------
float swTer(vec2 p){
  float x=p.x,z=p.y,val=.3+.7*smoothstep(.3,4.,abs(x));
  float h=swF3(p*.45)*.4+swF3(p*1.1+3.)*.08;
  for(int k=0;k<4;k++){float fk=float(k),zk=4.5+fk*5.5,wk=1.+fk*.7;
    float cr=(.38+.3*fk)*(.3+pow(swF3(vec2(x*(.32-.05*fk)+fk*7.1,fk*3.3)),1.4)*1.6);
    h+=cr*smoothstep(zk-wk,zk+wk*.4,z)*mix(1.,val,.75);}
  float r=sin(dot(p,vec2(.25,1.))*5.5+swF3(p*.8)*7.)*.5+.5;
  return h+.05*r*r*r;}
vec3 swFloor(vec2 q,float yH,vec3 wat,out float a,out float dist){
  a=0.;dist=0.;
  vec3 ro=vec3(0.,1.,0.),rd=normalize(vec3(q.x,q.y-yH,1.2));
  if(rd.y>.16)return vec3(0.);
  float t=.4;vec3 p;bool hit=false;
  for(int i=0;i<90;i++){p=ro+rd*t;float d=p.y-swTer(p.xz);if(d<.002*t){hit=true;break;}t+=max(d*.45,.01*t);if(t>45.)break;}
  if(!hit)return vec3(0.);
  p=ro+rd*t;dist=t;
  float e=.02*(1.+t*.15);float h=swTer(p.xz);vec3 n=normalize(vec3(h-swTer(p.xz+vec2(e,0.)),e,h-swTer(p.xz+vec2(0.,e))));
  vec3 L=normalize(vec3(.15,.85,.5));float dif=max(dot(n,L),0.);
  float foc=2.4,blur=abs(1./t-1./foc)*2.2;
  vec2 cp=p.xz*4.2+n.xz*.8;cp+=.4*vec2(sin(cp.y*1.3+uTime*.25),sin(cp.x*1.1-uTime*.2));
  float kk=(7.+t*2.2)/(1.+blur*3.),off=.025+.02*blur;
  vec2 v1=seaVor(cp+vec2(off,0.),uTime*.3),v2=seaVor(cp,uTime*.3),v3=seaVor(cp-vec2(off,0.),uTime*.3);
  vec3 ca=vec3(exp(-(v1.y-v1.x)*kk),exp(-(v2.y-v2.x)*kk),exp(-(v3.y-v3.x)*kk))/(1.+blur*.8);
  float grain=.75+.5*swN2(p.xz*60.)/(1.+blur*4.);
  float pool=exp(-p.x*p.x*.12);
  vec3 sand=vec3(.24,.36,.42)*grain*(.1+.75*dif*dif);
  vec3 c=sand*(.25+.75*pool)+ca*vec3(.7,.97,1.)*(.1+1.6*dif*dif)*pool*1.2*exp(-t*.05);
  // each layer further away sinks into the lit water: aerial perspective, Beer–Lambert e^(−σt)
  float fogK=exp(-t*vec3(.11,.075,.06).y);
  vec3 hz=wat*(.3+.35*exp(-abs(p.x)*.1)+.25*smoothstep(.8,3.,p.y));c=mix(hz,c,fogK);
  // the crest of every ridge catches the light from above, so the layers separate
  c+=(wat+.15)*pow(max(n.y,0.),6.)*smoothstep(3.,10.,t)*fogK*.7;
  a=1.;
  return c;}


// glitter: one candidate spark per tiny cell; the brightest few carry a small diffraction star of their own
float swGlit(vec2 q,float dens,float th){vec2 g=q*dens,i=floor(g),f=fract(g)-.5;float h=h21(i);
  vec2 o=f-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.5;float tw=.5+.5*sin(uTime*(1.+3.*h21(i+1.9))+h*50.);
  float st=exp(-abs(o.x)*60.)*exp(-abs(o.y)*7.)+exp(-abs(o.y)*60.)*exp(-abs(o.x)*7.);
  return step(th,h)*(exp(-dot(o,o)*120.)*2.+st*.4)*tw*tw;}
// a crumpled liquid sheet: contour lines of a warped field are the folds that catch the light;
// each fold is sampled three times a little apart, so it carries a red and a blue edge (dispersion)
vec3 swFold(vec2 P,float k,float ew,out float F){
  // liquid folds = a caustic-like network (gap between the nearest two Voronoi cells), dragged by the flow so its
  // cells stretch into veins; three samples a little apart give each vein a red and a blue edge
  vec2 w=vec2(swF3(P*.6+vec2(0.,uTime*.03)),swF3(P*.6+vec2(5.2,-uTime*.025)));
  F=swF3(P*.5+w);
  vec2 cp=P+w*2.2;
  vec2 v1=seaVor(cp+vec2(ew,0.),uTime*.25),v2=seaVor(cp,uTime*.25),v3=seaVor(cp-vec2(ew,0.),uTime*.25);
  return vec3(exp(-(v1.y-v1.x)*k),exp(-(v2.y-v2.x)*k),exp(-(v3.y-v3.x)*k));}
// oil-slick colour, but only in patches: most of the sheet stays dark and silver
vec3 swOil(vec2 P,float ci,float cov){
  float pt=smoothstep(cov,cov+.12,swF3(P*.5+vec2(9.,uTime*.01)));
  return swFilm(320.+520.*swF3(P*1.3+vec2(uTime*.02,0.)),ci)*pt;}
// the surface above, seen from below in perspective: torn sheets, densest and brightest under the sun
vec3 swSurfD(vec2 q,vec2 S,float ys,float sc,out float a){
  a=0.;float sy=(q.y-ys)/sc;if(sy<=0.)return vec3(0.);
  float zz=.06/(sy+.004);vec2 P=vec2(q.x/sc*zz*2.2,zz*3.)+vec2(0.,-uTime*.06);
  float F;float near=clamp(.06/zz,0.,1.);
  vec3 fo=swFold(P*vec2(14.,9.),mix(6.,15.,near),.035,F)*smoothstep(.25,.65,swN2(P*vec2(20.,12.)+uTime*.2));
  float tear=smoothstep(.33,.41,swF3(P*vec2(1.2,1.6)+vec2(2.,uTime*.02)));
  vec2 sd=(q-S)/sc;float cen=exp(-dot(sd*vec2(.6,1.6),sd*vec2(.6,1.6))*1.4);
  float lit=(.2+.8*smoothstep(.3,.7,swF3(P*1.5+vec2(uTime*.03,1.))))*(.3+1.7*cen);
  vec3 c=vec3(.02,.025,.04)*tear;
  c+=mix(vec3(.75,.82,.95),vec3(1.),fo.g)*fo*lit*1.6*tear;
  c+=swOil(P*2.,.5+.3*near,.55)*(.1+.8*cen)*tear*(.25+fo.g);
  c+=vec3(1.,.62,.3)*swGlit(q,95.,.72)*(fo.g*3.+.15)*tear*(.3+6.*cen);
  c=mix(c,vec3(.03,.04,.06)*lit,smoothstep(.5,1.,1.-near)*.0);
  a=smoothstep(0.,.03,sy)*(1.-smoothstep(.5,1.5,zz));
  return c;}
// the floor: a sheet of liquid flowing toward the viewer, rising into one crest, its folds silver, its film blue-violet
float swLiqH(vec2 p){
  float crest=.35*exp(-pow((p.y-6.5-.6*p.x+.8*sin(p.x*.4+uTime*.1))/2.2,2.));
  return .25*swF3(p*.28+vec2(0.,-uTime*.04))+crest+.03*sin(p.x*2.+p.y*.6-uTime*.5);}
vec3 swLiq(vec2 q,float yH,out float a,out float dist){
  a=0.;dist=0.;float dy=yH-q.y+.06;if(dy<=0.)return vec3(0.);
  vec3 ro=vec3(0.,1.,0.),rd=normalize(vec3(q.x,q.y-yH-.06,1.2));
  float t=(ro.y-.3)/max(-rd.y,.02);vec3 p;
  for(int i=0;i<8;i++){p=ro+rd*t;t+=(p.y-swLiqH(p.xz))/max(-rd.y,.02)*.7;}
  p=ro+rd*t;dist=t;
  float e=.02,h=swLiqH(p.xz);vec3 n=normalize(vec3(h-swLiqH(p.xz+vec2(e,0.)),e,h-swLiqH(p.xz+vec2(0.,e))));
  vec3 r=reflect(rd,n);float ci=max(dot(-rd,n),0.),fr=.04+.96*pow(1.-ci,5.);
  // flow: the fold pattern is stretched along the flow and drifts toward the viewer
  vec2 P=vec2(p.x*1.5,p.z*.45)+vec2(0.,uTime*.08)+n.xz*2.;
  float F,near=exp(-t*.18);
  vec3 fo=swFold(P*vec2(5.,3.2),mix(7.,16.,near),.03,F)*smoothstep(.2,.6,swN2(P*vec2(8.,5.)+uTime*.15));
  float tear=smoothstep(.3,.38,swF3(P*vec2(1.,.8)+vec2(4.,0.)));
  vec3 L=normalize(vec3(0.,.42,1.));float rl=max(dot(r,L),0.);
  float lit=(.25+.75*smoothstep(.3,.7,swF3(P*.8+vec2(uTime*.02,3.))))*exp(-p.x*p.x*.015)*exp(-t*.03);
  vec3 c=vec3(.01,.015,.035)*(.3+fr)*tear;
  c+=swOil(P,ci,.45)*vec3(.5,.6,1.)*(.15+.8*fr)*lit*tear*.75;
  c+=mix(vec3(.8,.85,1.),vec3(1.),fo.g)*fo*(.25+lit*1.6)*tear;
  float hot=pow(rl,300.)*6.*fo.g;
  c+=vec3(1.,.93,.82)*hot*lit*tear;
  c+=vec3(1.,.75,.45)*swGlit(q,70.,.78)*(fo.g*3.+.1)*lit*tear*3.;
  c+=vec3(1.,.9,.75)*swGlit(q+.13,18.,.8)*(.4+fo.g)*lit*tear*5.*near;
  c*=smoothstep(.0,.03,dy)*(.15+.85*exp(-t*.06));
  a=1.;
  return c;}

vec3 seaDeep(vec2 q){
  float mn2=min(uRes.x,uRes.y),hw=.5*uRes.x/mn2,top=.5*uRes.y/mn2,m=uMono,sc=max(top-uOrbP.y,.1)/.465;
  vec2 S=vec2(0.,top-.13*sc);
  vec3 deep=mix(vec3(.0,.03,.06),vec3(.0),m),wat=mix(vec3(.0,.42,.68),vec3(.0),m);
  float yH=uOrbP.y-uOrbP.z*.5,dv=(q.y-yH)/(top-yH);
  vec3 c=deep+wat*(.12+.3*smoothstep(-.1,1.,dv))*exp(-q.x*q.x*1.5)*.6;
  if(m<.999){
    float hue;float Sh=swShafts(q,S,sc,1.5,1.,1.1,hue)*(.5+.5*smoothstep(.5,.8,hw));
    float fa,fd;vec3 F=swFloor(q,yH,wat,fa,fd);
    vec3 cb=mix(c,F,fa);
    float sa;vec3 Su=swSurf(q,S,S.y-.1*sc,sc,sa);cb=mix(cb,Su,sa*.95);
    cb+=vec3(1.,.93,.8)*Sh*.75*(1.-.7*fa);
    cb+=vec3(1.,.95,.85)*(exp(-length((q-S)/sc*vec2(1.,1.4))*9.)*.6+exp(-length((q-S)/sc)*30.)*.9);
    cb+=wat*exp(-abs(q.y-yH)*25.)*.12*exp(-q.x*q.x*2.);
    c=mix(c,cb,1.-m);}
  if(m>.001){
    vec2 Sd=vec2(0.,S.y-.06*sc);
    float hue;float Sh=swShafts(q,Sd,sc,.28,.8,.9,hue);
    float fa,fd;vec3 F=swLiq(q,yH,fa,fd);
    vec3 cd=F*fa;
    float sa;vec3 Su=swSurfD(q,S,S.y-.24*sc,sc,sa);cd=cd*(1.-sa*.7)+Su*sa;
    // the shafts in this world are split into colour: teal, green and blue, now and then pink
    vec3 rc=mix(vec3(.2,.95,.85),vec3(.25,.45,1.),smoothstep(.3,.7,hue));rc=mix(rc,vec3(1.,.45,.75),step(.85,hue));
    cd+=mix(vec3(1.),rc,.7)*Sh*.5*(1.-.6*fa);
    cd+=vec3(1.,.88,.7)*(exp(-length((q-Sd)/sc*vec2(1.,1.6))*12.)*.35+exp(-length((q-Sd)/sc)*40.)*.6);
    // fine dust hanging in the dark water, lit only inside the cone of light
    cd+=vec3(.9,.95,1.)*swGlit(q+.37,260.,.93)*.6*smoothstep(.7,.0,length((q-Sd)/sc*vec2(.9,1.)));
    c=mix(c,cd,m);}
  c*=1.-.5*smoothstep(.45,1.2,abs(q.x)/hw);
  return c;}
#define SITE 1
#define uLay 3.
#define uHZ .34
#define uVid uLogo
#define uVA 1.
#define FLB 0.35
#define FLK 2.2
#define PLK 1.8
#define WRP 1.4
#define DUN 2.5
#define RIP 0.06
#define BLK 1.6
#define DSP 0.06
#define FAN 0.45
#define EXT 0.7
#define RAYI 1.5
#define FLZ 1.2
#define FOC 3.0
#define CSC 2.5
#define CCA 1.5
#define POOL 0.12
#define CAI 2.0
#define FOG 0.09
#define SUNY 0.17
#define FLY 0.55
#define SUNI 1.0
#define EMI 1.8
#define RK 1.6
#define NL 0.18
#define RSW 0.4
#define RL2 0.9
#define RI2 2.2
#define ORL 1.2
#define ORB 0.95
#define HZ 0.9
#define SCL 2.0
#define ZB 0.38
#define ZF2 2.7
#define LB 1.0
#define LC 3.2
#define DG 0.2
#define FF1 10.0
#define FF2 3.0
#define GC1 vec3(1.,.72,.7)
#define GC2 vec3(.92,.94,1.)
#define BC1 vec3(.22,.32,.34)
#define BC2 vec3(.28,.4,.42)
#define OC3 vec3(1.)
#define SX 2.3
#define SY 2.4
#define WA 1.6
#define NC 22.
#define KL 6.
#define BODY .55
#define LINE 1.
#define GD 120.
#define GT .8
#define SPK 1.
#define GK .5
#define CK 6.
#define CA .08
#define FQ 2.5
#define GP 140.
#define GI 1.
#define RT -.1
#define RD .9
#define RL .32
#define RW .3
#define RS .3
#define RI 2.2
#define RG .3
#define TW .3
#define DE .06
#define DL .08
#define HC .055
#define HT .85
#define HL .12
#define HI 1.
#define YP .35
#define BC .009
#define BP .15
#define BS .5
#define BI .8
#define BM .9
#define FB 2.6
#define SG .42
#define FZ 40.
#define H1 1.
#define H2 1.7
#define SH .6
#define OI 0.
#define LT vec3(1.,.8,.7)
#define FA .15
#define OD0 0.
#define OD1 0.
#define OB 0.
#define OP 2.
#define IQ .55
#define IG 2.2
#define IK 1.4
#define IH 3.
#define IR 1.7
#define PC .55
#define FR .55
#define ST 1.
#define ZF .5
#define FS 3.
#define FP 2.
#define FK .7
#define FEw 40.
#define FEI .2
#define GA 1.5
#define GB 1.1
#define GW 6.
#define GL .25
#define VX 45.
#define VY 2.
#define VP 2.
#define VK .8
#define RM .25
#define PX 0.
#define PY .055
#define PA .3
#define PB .09
#define seaDeep seaDeep_h
#define swF3 swF3_h
#define swF5 swF5_h
#define swFilm swFilm_h
#define swFloor swFloor_h
#define swFold swFold_h
#define swGlit swGlit_h
#define swH1 swH1_h
#define swLiq swLiq_h
#define swLiqH swLiqH_h
#define swN2 swN2_h
#define swOil swOil_h
#define swShafts swShafts_h
#define swSpec swSpec_h
#define swSurf swSurf_h
#define swSurfD swSurfD_h
#define swTer swTer_h
#define swWaves swWaves_h
float swH1(float x){return fract(sin(x*127.1+.3)*43758.5453);}
float swN2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float swF3(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
float swF5(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
vec3 swFilm(float d,float ci){float ct=sqrt(max(1.-(1.-ci*ci)/1.77,0.));return .5-.5*cos(12.566*1.33*d*ct/vec3(650.,530.,450.));}
// the slick's colours as the reference shows them, in the order they follow each other along a thickening film:
// blue, violet, magenta-pink, peach, pale silver, teal, and back to blue (smooth and cyclic)
vec3 swOilPal(float t){t=fract(t)*6.;
  vec3 c0=vec3(.22,.38,1.),c1=vec3(.58,.32,.95),c2=vec3(1.,.4,.68),c3=vec3(.95,.5,.3),c4=vec3(.95,.85,.7),c5=vec3(.2,.7,.8);
  float f=fract(t);f=f*f*(3.-2.*f);
  return t<1.?mix(c0,c1,f):t<2.?mix(c1,c2,f):t<3.?mix(c2,c3,f):t<4.?mix(c3,c4,f):t<5.?mix(c4,c5,f):mix(c5,c0,f);}
vec3 swSpec(float h){return .5+.5*cos(6.2832*(h+vec3(0.,.33,.67)));}


// each shaft is light focused by one wave crest: it sways as the crest moves, swells and fades as it focuses,
// and widens with distance because the crest is not a point (penumbra grows linearly with r)
float swShafts(vec2 q,vec2 S,float sc,float wk,float spread,float len,out float hue){
  vec2 d=(q-S)/sc;float a=atan(d.x,-d.y),r=length(d),s=0.;hue=0.;
  for(int i=0;i<40;i++){float fi=float(i);
    float u=swH1(fi*1.3)*2.-1.,ai=sign(u)*(.08+(spread-.08)*abs(u)*(.45+.55*swH1(fi*6.1)))+.03*sin(uTime*(.06+.08*swH1(fi*5.3))+fi*1.7);
    float wi=(.008+.05*pow(swH1(fi*3.7),2.))*wk*(1.+r*.5);
    float x=(a-ai)/wi,fl=.5+.5*sin(uTime*(.2+.4*swH1(fi*9.1))+fi*2.3);
    float ln=len*(.35+.9*swH1(fi*2.9));
    float k=(exp(-x*x)+.25*exp(-x*x*.1))*(.25+.75*fl*fl)*exp(-r/ln)*(.3+.7*swH1(fi*4.4));
    s+=k;hue+=k*swH1(fi*8.3);}
  hue/=max(s,1e-4);
  return s*smoothstep(0.,.05,r)*smoothstep(0.,.25,r)+exp(-a*a/(spread*spread*.6))*exp(-r/len*1.3)*.15;}


vec2 swWaves(vec2 P){vec2 g=vec2(0.);
  for(int i=0;i<10;i++){float fi=float(i),an=fi*2.39+.7,k=1.+fi*.62,A=.9/(1.+fi*.5);vec2 d=vec2(cos(an),sin(an));
    g+=d*k*A*cos(k*dot(d,P)-sqrt(9.8*k)*uTime*.35+fi*1.7);}
  return g;}
vec3 swSurf(vec2 q,vec2 S,float ys,float sc,out float a){
  a=0.;float sy=(q.y-ys)/sc;if(sy<=0.)return vec3(0.);
  float zz=.035/(sy+.002);vec2 Pw=vec2(q.x/sc*zz,zz);
  vec2 P=Pw*52.;P+=1.1*vec2(swN2(P*.25+uTime*.05),swN2(P*.25+7.-uTime*.04));
  vec2 g=swWaves(P);float gl=length(g),near=.035/zz;
  vec2 sd=(q-S)/sc+g*vec2(.01,.006)*(.4+near*6.);
  float wr=length(sd/vec2(.5,.14))+.25*(swF3(Pw*4.+vec2(uTime*.03,0.))-.5)+smoothstep(1.5,3.3,gl)*1.5;
  vec3 w=smoothstep(vec3(1.012),vec3(.973),vec3(wr)+vec3(-.012,0.,.012));
  float sun=exp(-length(sd/vec2(.16,.05))*1.2);
  vec3 sky=mix(vec3(.45,.82,.95),vec3(1.,.97,.9),sun)*(.4+2.*sun)*(1.-.4*smoothstep(.4,1.,wr));
  vec3 c=sky*w*(.75+.12*g.y+.1*g.x);
  float st=smoothstep(2.,3.4,gl)*exp(-max(wr-1.,0.)*.8);
  c+=vec3(.5,.85,.95)*st*(1.-w.g)*.75+vec3(.0,.04,.075)*(1.-w.g);
  a=smoothstep(0.,.012,sy)*exp(-zz*.5);
  return c;}

// ---------- the sea floor in layers: dunes near, then ridge after ridge rising behind, each one further into the haze ----------
float swTer(vec2 p){
  float x=p.x,z=p.y,val=.3+.7*smoothstep(.3,4.,abs(x));
  float h=swF3(p*.45)*.4+swF3(p*1.1+3.)*.08;
  for(int k=0;k<4;k++){float fk=float(k),zk=4.5+fk*5.5,wk=1.+fk*.7;
    float cr=(.38+.3*fk)*(.3+pow(swF3(vec2(x*(.32-.05*fk)+fk*7.1,fk*3.3)),1.4)*1.6);
    h+=cr*smoothstep(zk-wk,zk+wk*.4,z)*mix(1.,val,.75);}
  float r=sin(dot(p,vec2(.25,1.))*5.5+swF3(p*.8)*7.)*.5+.5;
  return h+.05*r*r*r;}
vec3 swFloor(vec2 q,float yH,vec3 wat,out float a,out float dist){
  a=0.;dist=0.;
  vec3 ro=vec3(0.,1.,0.),rd=normalize(vec3(q.x,q.y-yH,1.2));
  if(rd.y>.16)return vec3(0.);
  float t=.4;vec3 p;bool hit=false;
  for(int i=0;i<90;i++){p=ro+rd*t;float d=p.y-swTer(p.xz);if(d<.002*t){hit=true;break;}t+=max(d*.45,.01*t);if(t>45.)break;}
  if(!hit)return vec3(0.);
  p=ro+rd*t;dist=t;
  float e=.02*(1.+t*.15);float h=swTer(p.xz);vec3 n=normalize(vec3(h-swTer(p.xz+vec2(e,0.)),e,h-swTer(p.xz+vec2(0.,e))));
  vec3 L=normalize(vec3(.15,.85,.5));float dif=max(dot(n,L),0.);
  float foc=2.4,blur=abs(1./t-1./foc)*2.2;
  vec2 cp=p.xz*4.2+n.xz*.8;cp+=.4*vec2(sin(cp.y*1.3+uTime*.25),sin(cp.x*1.1-uTime*.2));
  float kk=(7.+t*2.2)/(1.+blur*3.),off=.025+.02*blur;
  vec2 v1=seaVor(cp+vec2(off,0.),uTime*.3),v2=seaVor(cp,uTime*.3),v3=seaVor(cp-vec2(off,0.),uTime*.3);
  vec3 ca=vec3(exp(-(v1.y-v1.x)*kk),exp(-(v2.y-v2.x)*kk),exp(-(v3.y-v3.x)*kk))/(1.+blur*.8);
  float grain=.75+.5*swN2(p.xz*60.)/(1.+blur*4.);
  float pool=exp(-p.x*p.x*.12);
  vec3 sand=vec3(.24,.36,.42)*grain*(.1+.75*dif*dif);
  vec3 c=sand*(.25+.75*pool)+ca*vec3(.7,.97,1.)*(.1+1.6*dif*dif)*pool*1.2*exp(-t*.05);
  // each layer further away sinks into the lit water: aerial perspective, Beer–Lambert e^(−σt)
  float fogK=exp(-t*vec3(.11,.075,.06).y);
  vec3 hz=wat*(.3+.35*exp(-abs(p.x)*.1)+.25*smoothstep(.8,3.,p.y));c=mix(hz,c,fogK);
  // the crest of every ridge catches the light from above, so the layers separate
  c+=(wat+.15)*pow(max(n.y,0.),6.)*smoothstep(3.,10.,t)*fogK*.7;
  a=1.;
  return c;}


// glitter: one candidate spark per tiny cell; the brightest few carry a small diffraction star of their own
float swGlit(vec2 q,float dens,float th){vec2 g=q*dens,i=floor(g),f=fract(g)-.5;float h=h21(i);
  vec2 o=f-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.5;float tw=.5+.5*sin(uTime*(1.+3.*h21(i+1.9))+h*50.);
  float st=exp(-abs(o.x)*60.)*exp(-abs(o.y)*7.)+exp(-abs(o.y)*60.)*exp(-abs(o.x)*7.);
  return step(th,h)*(exp(-dot(o,o)*120.)*2.+st*.4)*tw*tw;}
// a crumpled liquid sheet: contour lines of a warped field are the folds that catch the light;
// each fold is sampled three times a little apart, so it carries a red and a blue edge (dispersion)
vec3 swFold(vec2 P,float k,float ew,out float F){
  // liquid folds = a caustic-like network (gap between the nearest two Voronoi cells), dragged by the flow so its
  // cells stretch into veins; three samples a little apart give each vein a red and a blue edge
  vec2 w=vec2(swF3(P*.6+vec2(0.,uTime*.03)),swF3(P*.6+vec2(5.2,-uTime*.025)));
  F=swF3(P*.5+w);
  vec2 cp=P+w*2.2;
  vec2 v1=seaVor(cp+vec2(ew,0.),uTime*.25),v2=seaVor(cp,uTime*.25),v3=seaVor(cp-vec2(ew,0.),uTime*.25);
  return vec3(exp(-(v1.y-v1.x)*k),exp(-(v2.y-v2.x)*k),exp(-(v3.y-v3.x)*k));}
// oil-slick colour, but only in patches: most of the sheet stays dark and silver
vec3 swOil(vec2 P,float ci,float cov){
  float pt=smoothstep(cov,cov+.12,swF3(P*.5+vec2(9.,uTime*.01)));
  return swFilm(320.+520.*swF3(P*1.3+vec2(uTime*.02,0.)),ci)*pt;}
// glints as the eye sees them: round, soft-edged discs of warm light (each a tiny sun mirrored in a curved ripple,
// spread by the lens into a disc), with a hot core; one candidate per small screen cell, switched on by the light
// falling there, flashing as the ripples move
vec3 swBokeh(vec2 q,float cell,float pr,float sz){
  vec2 g=q/cell,i=floor(g),f=fract(g);float h=h21(i+.3);
  float on=step(1.-pr,h);
  vec2 o=f-.5-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.5;float rr=length(o);
  float R=min(sz*(.45+.55*h21(i+5.5)),.2);
  float tw=.35+.65*pow(.5+.5*sin(uTime*(2.+5.*h21(i+1.9))+h*70.),3.);
  float disc=smoothstep(R,R*.55,rr)*.55+exp(-rr*rr/(R*R*.08))*1.6+exp(-rr/(R*.9))*.12;
  vec3 col=mix(GC1,GC2,h21(i+8.8));
  return col*disc*tw*on*smoothstep(.5,.38,max(abs(f.x-.5),abs(f.y-.5)));}
// crystal facets: Voronoi cells, each a flat face with its own tilt, so each catches a different amount of light;
// returns (face brightness, distance to the nearest edge)
vec2 swFacet(vec2 p){vec2 i=floor(p),f=fract(p);float d1=8.,d2=8.;vec2 id=vec2(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(float(x),float(y)),o=vec2(h21(i+g),h21(i+g+17.3));
    float dd=length(g+o-f);if(dd<d1){d2=d1;d1=dd;id=i+g;}else if(dd<d2)d2=dd;}
  return vec2(h21(id+4.2),d2-d1);}
// ridged multifractal: every octave folds the noise at its midline, so crests become sharp creases (crumpled foil)
float swRid(vec2 p){float v=0.,a=.5,w=1.;
  for(int i=0;i<5;i++){float n=1.-abs(swN2(p)*2.-1.);n*=n;v+=a*n*w;w=clamp(n*1.6,0.,1.);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}
  return v;}
// one sheet of the surface, seen from below: a plane at height H above the eye. a screen row sy above the horizon
// sees it at distance z=H/sy, so everything on it (folds, glints) shrinks with distance and crowds toward the horizon
// (true perspective). the nearest parts are out of focus: their folds soften and their glints swell into discs
vec3 swSheet(vec2 q,vec2 S,float ys,float sc,float H,float sd0,out float a){
  a=0.;float sy=(q.y-ys)/sc;if(sy<=0.)return vec3(0.);
  float z=H/(sy+.006),fz=clamp(1.5/z,0.,1.);
  float bl=smoothstep(FB*1.6,FB*.7,z);   // depth of field: blur toward the camera
  vec2 Pw=vec2(q.x/sc*z,z);
  vec2 Pf=Pw*vec2(SX,SY/ST)+sd0*17.;
  // the flow moves in the world, so near sheets slide across the screen faster than far ones (parallax)
  // the flow drags the sheet sideways much more than up and down, so everything on it is stretched along the flow
  vec2 w=vec2(swF3(Pf*.25+vec2(uTime*.05,0.)),swF3(Pf*.25+vec2(5.2,-uTime*.04))*ST)*WA;
  vec2 Ps=Pf+w+vec2(uTime*.05,-uTime*.16);
  vec2 w2=vec2(swF3(Ps*.55+vec2(1.3,uTime*.07)),swF3(Ps*.55+vec2(8.1,-uTime*.06))*ST)*1.3;
  vec2 Pm=Ps+w2;
  float F=swF3(Pm*.6),v=F*NC;
  vec2 Pq=Pm*FQ+vec2(uTime*TW,-uTime*TW*.6);
  float FF=swF3(Pq),ee=.02*FQ;vec2 gF=vec2(swF3(Pq+vec2(ee,0.))-FF,swF3(Pq+vec2(0.,ee))-FF)/ee*FQ;
  vec3 nS=normalize(vec3(-gF*GK*(1.-.6*bl),1.));vec3 Ld=normalize(vec3(.25,.55,1.)),Dd=vec3(DE,DE*.5,0.);
  vec3 spc=max(vec3(dot(nS,normalize(Ld+Dd)),dot(nS,Ld),dot(nS,normalize(Ld-Dd))),0.);
  vec3 chromec=pow(spc,vec3(CK*(1.-.5*bl)));float chrome=chromec.g;vec3 glintc=pow(spc,vec3(GP*(1.-.7*bl)));
  float kl=KL*(1.-.6*bl);vec3 l1c=pow(1.-abs(sin(v+vec3(DL,0.,-DL)*(1.+2.*bl))),vec3(kl));float l1=l1c.g,l2=pow(1.-abs(sin(v*2.7+1.)),14.*(1.-.7*bl))*(1.-.6*bl);
  float hi=smoothstep(.35,.75,swF3(Pm*.35+vec2(3.,uTime*.04)));
  vec2 sd=(q-S)/sc;float cen=exp(-dot(sd*vec2(.45,1.1),sd*vec2(.45,1.1))*1.3);
  // sheets and gaps: a coarser field of the same flow; its edge is the sheet's thick rim
  float sf=swF3(Pm*vec2(.18,.3)+w2*1.2+vec2(uTime*.03,sd0))+.06*(FF-.5)+.03*(l2-.3)+.06*cen;
  float eW=.012+.05*bl,sheet=smoothstep(SG-eW,SG+eW,sf),edge=smoothstep(SG-eW,SG+eW*3.,sf);
  float rim=exp(-abs(sf-SG-eW*1.5)/(eW*1.2));
  float lit=(.1+.9*smoothstep(.35,.7,swF3(Pm*vec2(.15,.3)+vec2(-uTime*.02,2.))))*(LB+LC*cen);
  vec2 fa=swFacet(Pm*vec2(FS,FS/ST)*.5+w2*.3);float face=pow(fa.x,FP);
  float fedge=exp(-fa.y*FEw);
  vec3 c=mix(BC1,BC2,cen)*BODY*(.1+.5*l2+.5*l1+FK*face)*(.3+.7*lit);
  c+=vec3(.85,.92,1.)*fedge*face*lit*FEI;
  // every fold carries a little colour: its core is white, its two flanks split into the spectrum, and the hue
  // drifts along the fold (the fold's angle to the light changes along it)
  float fe=smoothstep(.25,.6,l1)-smoothstep(.72,.97,l1);
  vec3 fc=swOilPal(F*5.+FF*1.5+q.x*1.3+uTime*.03);
  vec3 lineC=mix(LT*smoothstep(.55,.95,l1c),pow(fc,vec3(1.3))*fe*1.4,FR*smoothstep(.15,.5,fz));
  c+=lineC*(.3+.7*hi)*lit*LINE*(.4+.6*chrome);
  // glass threads: light travels inside each stretched fold, so it glows softly around a sharp bright core
  c+=mix(vec3(.75,.9,1.),vec3(1.),.5)*pow(1.-abs(sin(v)),GW)*lit*GL*(.3+.7*hi);
  c+=mix(vec3(.85,.93,1.),vec3(.9,.97,1.),cen*.7)*chromec*lit*CA*(.3+.7*hi)*(1.-.7*bl);
  c+=vec3(.8,.9,1.)*l2*hi*lit*.45;
  // iridescence: the colour belongs to the light, not to the surface. a curved sheet of water refracts like a prism,
  // so a highlight is white where the ripple mirrors the light exactly and splits into a spectrum as the mirror angle
  // drifts off (dispersion grows with the deviation): the hue is a function of how far the ripple is from the
  // perfect reflection. only a few sheets catch the light this strongly; there the colour blazes
  // where the colour blazes, as in the reference: one large patch high in the middle (about 7% of the surface) and two
  // or three small flecks; the patch's outline wobbles with the flow so it never reads as a shape
  float top0=S.y+.13*sc;vec2 pc=(q-vec2(PX*sc,top0-PY*sc))/sc;
  // the colour lives on the sheets: a field carried by the same flow (Pm), so its patches have the water's own
  // shapes and drift with it; it is allowed mostly high in the middle, where the reference has it, with a soft falloff
  float wgt=exp(-dot(pc/vec2(PA,PB),pc/vec2(PA,PB))*.7);
  float zf=swF3(Pm*vec2(ZF,ZF*1.6)+vec2(9.,0.))*.65+swF3(Pm*vec2(ZF,ZF*1.6)*ZF2+vec2(2.,5.))*.35+.35*(l1+l2*.5)-.2;
  float zone=smoothstep(PC,PC+.15,zf*.6+ZB);
  vec2 Pi=Pm*IQ+vec2(uTime*TW*1.3,uTime*TW*.4);
  float Fi=swF3(Pi),e2=.02;vec2 gi=vec2(swF3(Pi+vec2(e2,0.))-Fi,swF3(Pi+vec2(0.,e2))-Fi)/e2*IQ;
  vec3 ni=normalize(vec3(-(gi*IG+gF*GK*.5),1.));float si=max(dot(ni,Ld),0.),dev=1.-si;
  float lobe=exp(-dev*IK);
  vec3 iri=mix(vec3(1.,.97,.95),swOilPal(dev*IH+Fi*.8+v*.03),smoothstep(.004,.03,dev));
  iri=pow(iri,vec3(OP));
  // the fine ripples break each lit sheet into many small flashes of colour, bright and dark
  float brk=.2+1.1*smoothstep(.25,.75,l1+l2*.6+chrome+.5*face);
  c+=iri*(lobe*.6+.4)*zone*brk*(1.-.55*smoothstep(.5,1.,lobe))*(.3+lit)*IR*(.08+1.3*fz);
  c+=GC1*glintc*lit*GI*(.25+2.5*cen);
  // glints live on the sheet, so they shrink with distance too: disc size and cell size follow z;
  // out of focus they grow into soft discs
  float bm=clamp(lit*BM*(.35+.65*smoothstep(.2,.6,l1+chrome))*(1.-.55*bl)*(.6+.6*smoothstep(1.5,5.,z)),0.,1.);
  // the cell grid must stay fixed on screen (a grid that changes per row tears into streaks); only the disc radius
  // follows distance, and far glints fade into the fine sparkle of the far sheet
  float cz=BC*(1.-.3*sd0),zr=clamp(3./z,.3,1.4);
  c+=swBokeh(q,cz,bm*BP,BS*zr*(1.+1.2*bl))*BI*(1.-.4*bl)+swBokeh(q+.0137,cz*1.8,bm*BP*.5,BS*zr*(1.+1.2*bl))*BI*1.2;
  // thickness: the body darkens just inside the torn edge (the sheet curls away), the rim itself catches light
  // far away the folds and glints are finer than a pixel and average out: dimmer, not a white haze
  c*=FA+(1.-FA)*smoothstep(FF1,FF2,z/H);
  // vertical streaks: the light seen through the moving sheet is smeared up and down (each ripple acts as a
  // long cylindrical lens), so bright parts break into fine vertical glass threads; the threads slide with the flow
  float sx=q.x/sc*VX+w.x*.6+F*1.5,sv=sy*VY-uTime*.25;
  float th=swF3(vec2(sx,sv))*.65+swN2(vec2(sx*3.1,sv*.5+3.))*.35;
  float thr=pow(1.-abs(th*2.-1.),VP);
  c*=mix(1.,.25+1.6*thr,VK*smoothstep(.0,.5,fz+cen*.6));
  c=pow(max(c,0.),vec3(GA))*GB;
  // the colour patch is a whole sheet of its own: no black gaps tear through it
  float shz=max(sheet,smoothstep(.2,.8,zone));
  c*=shz*(.35+.65*max(smoothstep(0.,.5,edge),zone));
  c+=vec3(.85,.92,1.)*rim*lit*RM*(1.-.5*bl);
  a=shz*smoothstep(0.,.02,sy)*(1.-smoothstep(FZ*.6,FZ,z/H));
  return c;}
// the surface: two sheets at different heights. the lower is nearer and lies in front; through its gaps the higher,
// finer one shows; through both, black water. the near sheet casts a dark shadow on the far one just past its edge
vec3 swSurfD(vec2 q,vec2 S,float ys,float sc,out float a){
  float a1,a2;vec3 c2=swSheet(q,S,ys,sc,H2,1.,a2);
  vec3 c1=swSheet(q,S,ys,sc,H1,0.,a1);
  vec3 c=c2*a2*(1.-SH*smoothstep(0.,1.,a1));
  c=c*(1.-a1)+c1*a1;
  a=max(a1,a2);
  return c/max(a,1e-3);}
// the floor: a sheet of liquid flowing toward the viewer, rising into one crest, its folds silver, its film blue-violet
float swLiqH(vec2 p){
  float crest=.35*exp(-pow((p.y-6.5-.6*p.x+.8*sin(p.x*.4+uTime*.1))/2.2,2.));
  return .25*swF3(p*.28+vec2(0.,-uTime*.04))+crest+.03*sin(p.x*2.+p.y*.6-uTime*.5);}
vec3 swLiq(vec2 q,float yH,out float a,out float dist){
  a=0.;dist=0.;float dy=yH-q.y+.06;if(dy<=0.)return vec3(0.);
  vec3 ro=vec3(0.,1.,0.),rd=normalize(vec3(q.x,q.y-yH-.06,1.2));
  float t=(ro.y-.3)/max(-rd.y,.02);vec3 p;
  for(int i=0;i<8;i++){p=ro+rd*t;t+=(p.y-swLiqH(p.xz))/max(-rd.y,.02)*.7;}
  p=ro+rd*t;dist=t;
  float e=.02,h=swLiqH(p.xz);vec3 n=normalize(vec3(h-swLiqH(p.xz+vec2(e,0.)),e,h-swLiqH(p.xz+vec2(0.,e))));
  vec3 r=reflect(rd,n);float ci=max(dot(-rd,n),0.),fr=.04+.96*pow(1.-ci,5.);
  // flow: the fold pattern is stretched along the flow and drifts toward the viewer
  vec2 P=vec2(p.x*1.5,p.z*.45)+vec2(0.,uTime*.08)+n.xz*2.;
  float F,near=exp(-t*.18);
  vec3 fo=swFold(P*vec2(5.,3.2),mix(7.,16.,near),.03,F)*smoothstep(.2,.6,swN2(P*vec2(8.,5.)+uTime*.15));
  float tear=smoothstep(.3,.38,swF3(P*vec2(1.,.8)+vec2(4.,0.)));
  vec3 L=normalize(vec3(0.,.42,1.));float rl=max(dot(r,L),0.);
  float lit=(.25+.75*smoothstep(.3,.7,swF3(P*.8+vec2(uTime*.02,3.))))*exp(-p.x*p.x*.015)*exp(-t*.03);
  vec3 c=vec3(.01,.015,.035)*(.3+fr)*tear;
  c+=swOil(P,ci,.45)*vec3(.5,.6,1.)*(.15+.8*fr)*lit*tear*.75;
  c+=mix(vec3(.8,.85,1.),vec3(1.),fo.g)*fo*(.25+lit*1.6)*tear;
  float hot=pow(rl,300.)*6.*fo.g;
  c+=vec3(1.,.93,.82)*hot*lit*tear;
  c+=vec3(1.,.75,.45)*swGlit(q,70.,.78)*(fo.g*3.+.1)*lit*tear*3.;
  c+=vec3(1.,.9,.75)*swGlit(q+.13,18.,.8)*(.4+fo.g)*lit*tear*5.*near;
  c*=smoothstep(.0,.03,dy)*(.15+.85*exp(-t*.06));
  a=smoothstep(0.,.12,dy);
  return c;}


// every point below the surface is traced back up to where its streak leaves the surface (u); the streaks converge
// on a point far above (distance RD), so they spread a little as they fall, and lean slightly to one side
float swN1(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(swH1(i),swH1(i+1.),f);}
vec3 swCurtain(vec2 q,float ys,float sc){
  float dr=(ys-q.y)/sc;if(dr<-.03)return vec3(0.);float d=max(dr,0.);
  float u=(q.x/sc+RT*d)*RD/(RD+d);
  float tt=uTime;
  // three octaves of streaks; each streak drifts and flickers on its own
  float s1=pow(swN1(u*60.+tt*.15),6.),s2=pow(swN1(u*150.-tt*.25+3.),9.),s3=pow(swN1(u*23.+tt*.07+7.),4.);
  float fl=.55+.45*sin(tt*.8+swH1(floor(u*60.))*40.);
  float st=(s1*fl+s2*1.3+s3*.35);
  // which streaks reach how far: length varies along the source
  float ln=RL*(.15+1.3*pow(swN1(u*18.+11.+tt*.05),1.5));
  float src=exp(-u*u/(RW*RW));
  float d0=.03+.07*swN1(u*14.+5.);float a=st*src*exp(-d/ln)*smoothstep(d0-.03,d0+.09,dr);
  // colour: teal, cyan-blue, green, violet, much of it washed toward white
  float hh=swN1(u*35.+2.+tt*.03);
  vec3 col=hh<.25?vec3(.2,.85,.8):hh<.45?vec3(.3,.6,1.):hh<.6?vec3(.35,.9,.5):hh<.72?vec3(.65,.45,1.):vec3(.9,.95,1.);
  col=mix(col,vec3(.9,.93,1.),RS);
  // a soft glow underneath, the streaks are its brightest folds
  return col*(a*RI+src*exp(-d/(RL*.8))*RG*smoothstep(-.03,.14,dr));}

// the brightest glints blaze past what the eye can hold: a hot core, a halo, and a six-armed diffraction star whose
// arms split into a spectrum toward their tips. one candidate per cell; most cells stay dark, the lit ones flash
vec3 swStars(vec2 q,float cell,float th,vec2 C,vec2 ax,float L){
  vec2 g=q/cell,i0=floor(g);vec3 acc=vec3(0.);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 i=i0+vec2(float(x),float(y));float h=h21(i+.7);if(h<th)continue;
    vec2 p=(i+.2+.6*vec2(h21(i+3.1),h21(i+5.3)))*cell;vec2 d=(q-p)/cell;
    // where it may live: inside the light (an ellipse around C) and fading out away from it
    vec2 e=(p-C)/ax;float w=exp(-dot(e,e));if(w<.02)continue;
    float tw=pow(.5+.5*sin(uTime*(1.2+2.5*h21(i+9.))+h*60.),4.);
    float I=w*tw*(.4+.6*h21(i+2.));
    float r=length(d),ro=h*3.;vec3 st=vec3(0.);
    for(int k=0;k<3;k++){float a=ro+float(k)*1.0472;vec2 u=vec2(cos(a),sin(a));float al=abs(dot(d,u)),pe=abs(dot(d,vec2(-u.y,u.x)));
      float arm=exp(-pe*cell*900.)*exp(-al/L);st+=mix(vec3(1.),.5+.5*cos(6.2832*(al/L*.6+vec3(0.,.33,.67))),smoothstep(.0,L*.8,al))*arm;}
    acc+=I*(vec3(1.,.9,.8)*(exp(-r*r*cell*cell*2e5)*3.+exp(-r*cell*120.)*.35)+st*.9);}
  return acc;}

// one sun shines through the surface; its light fans down through dark water onto a rippled sand floor;
// plankton drifts in the light; the film sits in a glass orb
float sc_h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float sc_vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
 return mix(mix(mix(sc_h31(i),sc_h31(i+vec3(1,0,0)),f.x),mix(sc_h31(i+vec3(0,1,0)),sc_h31(i+vec3(1,1,0)),f.x),f.y),
            mix(mix(sc_h31(i+vec3(0,0,1)),sc_h31(i+vec3(1,0,1)),f.x),mix(sc_h31(i+vec3(0,1,1)),sc_h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float sc_caus(vec2 uv,float t){vec2 p=uv*6.2832-250.,i=p;float c=1.,k=.005;
  for(int n=0;n<4;n++){float tt=t*(1.-3.5/float(n+1));i=p+vec2(cos(tt-i.x)+sin(tt+i.y),sin(tt-i.y)+cos(tt+i.x));
    c+=1./length(vec2(p.x/(sin(i.x+tt)/k),p.y/(cos(i.y+tt)/k)));}
  c/=4.;c=1.17-pow(c,1.4);return pow(abs(c),8.);}
vec3 sc_pal(float t){vec3 c=.5+.5*cos(6.2832*(t+vec3(0.,.2,.45)));return mix(c,vec3(1.,.95,1.),.08);}

// ---- light: refracted sunlight. every crest of the surface focuses the sun into a sheet of light; seen from below
// the sheets all point back at the sun (perspective), so they fan out from it. water disperses: blue bends a little more
// than red, so each shaft's two edges split into colour. light is scattered and absorbed on the way down (Beer–Lambert)
float sc_fan(float a,float t){
  return pow(swN1(a*38.+t*.11),5.)+.8*pow(swN1(a*91.-t*.17+3.),9.)+.45*pow(swN1(a*16.+t*.05+9.),3.)+.12*swN1(a*6.+t*.03);}
vec3 sc_rays(vec2 q,vec2 Sp,float top,out float cone){
  vec2 d=(q-Sp)/top;float r=length(d),a=atan(d.x,-d.y),t=uTime;
  float dsp=DSP*(.3+r);                                       // dispersion grows with the path through water
  vec3 s=vec3(sc_fan(a*(1.-dsp),t),sc_fan(a,t),sc_fan(a*(1.+dsp),t));
  cone=exp(-a*a/(FAN*FAN));
  float fall=smoothstep(.02,.18,r)*exp(-r*EXT);              // starts just under the surface, dies with depth
  // between the shafts the water itself glows faintly (in-scattering)
  return (s*RAYI+vec3(.03))*cone*fall;}

// ---- the floor: a sand plane seen from 1 unit above, dunes and wind ripples, the caustic net flowing over it
float sc_sandH(vec2 p){
  float dune=swF3(p*.35)*.5+swF3(p*.9+3.)*.12;dune*=DUN;
  float rip=sin(dot(p,vec2(.3,1.))*7.+swF3(p*.7)*6.)*.5+.5;   // wavy ripple ridges
  return dune*.35+rip*rip*RIP;}
vec3 sc_floor(vec2 q,float yb,vec2 Pc,out float a,out float tt){
  a=0.;tt=0.;float dy=yb-q.y;if(dy<=0.)return vec3(0.);
  vec3 rd=normalize(vec3(q.x,-dy,FLZ));
  float t=1./max(-rd.y,.004);vec3 p=vec3(0.);
  for(int i=0;i<4;i++){p=rd*t+vec3(0.,1.,0.);t+=(p.y-sc_sandH(p.xz))/max(-rd.y,.004)*.8;}
  p=rd*t+vec3(0.,1.,0.);tt=t;
  float e=.015*(1.+t*.1),h=sc_sandH(p.xz);vec3 n=normalize(vec3(h-sc_sandH(p.xz+vec2(e,0.)),e,h-sc_sandH(p.xz+vec2(0.,e))));
  vec3 L=normalize(vec3(0.,.6,.8));float dif=max(dot(n,L),0.);   // the sun is far ahead and high: light grazes the ripples toward us
  // depth of field: focused a little beyond the orb; near sand and far sand both soften
  float blur=abs(1./t-1./FOC)*BLK;
  // caustics: the net of focused light, sharp where in focus; dispersion splits each line into red/cyan edges
  // caustics: the net of light focused by the waves above. the net is the edges of cells (each cell is one wave
  // lens), bent by the swell so the lines wander; sharp where in focus, soft where not. dispersion: red and blue
  // are focused at slightly different places, so every bright line has coloured edges
  vec2 cp=p.xz*CSC;cp+=WRP*vec2(swF3(cp*.35+vec2(uTime*.05,0.)),swF3(cp*.35+vec2(4.,-uTime*.04)))+n.xz*1.2;
  float kk=(9.+t*1.6)/(1.+blur*2.5),off=(.03+.03*blur)*CCA;
  vec2 v1=seaVor(cp+vec2(off,off*.5),uTime*.35),v2=seaVor(cp,uTime*.35),v3=seaVor(cp-vec2(off,off*.5),uTime*.35);
  vec3 ca=vec3(exp(-(v1.y-v1.x)*kk),exp(-(v2.y-v2.x)*kk),exp(-(v3.y-v3.x)*kk))/(1.+blur*.7);
  ca*=.35+.9*smoothstep(.3,.7,swF3(p.xz*.6+vec2(uTime*.03,1.)));   // the swell above focuses some patches more
  // where the sun's shafts land the sand is lit; elsewhere it falls into shadow
  float pool=exp(-dot((p.xz-Pc)*vec2(1.,.6),(p.xz-Pc)*vec2(1.,.6))*POOL)*.8+.2;
  float grain=.8+.4*swN2(p.xz*70.)/(1.+blur*5.);
  vec3 sand=vec3(.42,.43,.45)*grain*(.06+.6*dif*dif)*pool;
  vec3 c=sand+ca*vec3(.95,.97,1.)*(.15+1.4*dif*dif)*pool*CAI;
  // ripple crests catch a thin line of light
  c+=vec3(.8,.85,.9)*pow(max(n.y,0.),40.)*.0;
  // aerial perspective: far sand sinks into the black water
  c*=exp(-t*FOG);
  a=smoothstep(0.,.015,dy);
  return c;}

// ---- plankton: specks at several depths. in focus they flash like cut diamonds (a hot core, a four-armed star,
// colour split by dispersion); near the camera they blur into large soft discs with a rainbow rim (bokeh)
vec3 sc_speck(vec2 q,float cell,float dens,float sz,float bl,float lit,float seed){
  vec2 g=q/cell+vec2(uTime*.02,uTime*.035)*(1.+seed),i=floor(g),f=fract(g);float h=h21(i+seed);
  if(h<1.-dens)return vec3(0.);
  vec2 o=f-.5-(vec2(h21(i+3.1+seed),h21(i+7.7+seed))-.5)*.5+.08*vec2(sin(uTime*.7+h*40.),cos(uTime*.5+h*30.));
  float r=length(o)*cell,R=sz*(.5+.5*h21(i+5.5));
  float tw=.3+.7*pow(.5+.5*sin(uTime*(1.5+4.*h21(i+1.9))+h*70.),4.);
  vec3 hue=mix(vec3(1.),swOilPal(h*3.+uTime*.1),.55+.35*h21(i+2.2));
  vec3 c;
  if(bl>.5){float Rb=R*bl;                                     // out of focus: a disc with a dispersed rim
    vec3 rim=vec3(smoothstep(Rb*1.04,Rb*.9,r),smoothstep(Rb,Rb*.86,r),smoothstep(Rb*.96,Rb*.82,r));
    c=hue*(rim*.35+rim*smoothstep(Rb*.7,Rb*.98,r)*.5)*(.5+.5*tw);}
  else{vec2 oo=o*cell;float st=exp(-abs(oo.x)/(R*.18))*exp(-abs(oo.y)/(R*3.))+exp(-abs(oo.y)/(R*.18))*exp(-abs(oo.x)/(R*3.));
    c=(vec3(1.)*exp(-r*r/(R*R*.08))*1.6+hue*exp(-r/(R*.6))*.5+hue*st*.6*tw)*tw;}
  return c*lit*smoothstep(.5,.4,max(abs(f.x-.5),abs(f.y-.5)));}

// ---- the orb (the site's Shutter Orb, kept as it was): torn jittering rim, the film refracted inside,
// a dispersed ring, thin-film halo bands and the caustic net breathing around it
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
vec3 swScene(vec2 q,vec3 c,float sa,float top,float hw){
  float lay=uLay-3.;                                          // 0: orb where the light lands; 1: orb under the sun
  vec2 Sp=vec2(0.,top-SUNY*2.*top);                            // the sun, seen through the surface
  float yb=top-FLY*2.*top;                                     // the floor's horizon
  vec2 O=uOrbP.xy;float R=uOrbP.z;
  // the sun: a white-hot disc in Snell's window, a halo, a six-armed star; it lights the surface around it
  vec2 ds=(q-Sp)/top;float rs=length(ds);
  c*=1.+2.2*exp(-dot(ds*vec2(.7,1.6),ds*vec2(.7,1.6))*9.);
  float an=atan(ds.y,ds.x),star=pow(abs(cos(an*3.)),60.)*exp(-rs*9.);
  c+=vec3(1.,.97,.92)*(exp(-rs*rs*1800.)*3.+exp(-rs*28.)*.55+exp(-rs*7.)*.12+star*.8)*SUNI;
  // the shafts, and the orb's shadow in them: light that would pass through the orb is blocked behind it
  float cone;vec3 L=sc_rays(q,Sp,top,cone);
  vec2 sd=normalize(q-Sp),po=O-Sp;float along=dot(po,sd),side=length(po-sd*along);
  float behind=step(along,length(q-Sp));
  float shadow=1.-behind*smoothstep(R*1.02,R*.7,side)*.85*step(0.,along);
  L*=shadow;
  // the floor
  float fa,ft;vec2 Pc=vec2(0.,mix(4.,6.,lay));
  vec3 F=sc_floor(q,yb,Pc,fa,ft);
  F*=mix(1.,shadow,.7);
  // the floor is lit by the same shafts that cross the water: where a shaft lands the sand and its caustics
  // brighten, between shafts they stay dim, so each beam visibly ends in its own pool of light
  float Lg=dot(L,vec3(.3,.5,.2));
  F*=FLB+FLK*Lg/(Lg+.25);
  c=mix(c,F,fa*(1.-sa));
  c+=L*(1.-.85*sa)*(1.-.55*smoothstep(0.,.2*top,yb-q.y));
  // plankton at four depths; lit where the light is, far ones fade into the dark
  float lit=.25+1.6*cone*exp(-rs*.8);
  c+=sc_speck(q,.06,.22,.005,0.,lit*.55,1.)*PLK*.7;
  c+=sc_speck(q+.31,.11,.2,.008,0.,lit,2.)*PLK;
  c+=sc_speck(q+.57,.2,.15,.013,0.,lit,3.)*PLK*1.2;
  c+=sc_speck(q+.83,.32,.06,.05,1.,lit*.6+.15,4.)*.2;
  // the orb, with its own plankton drifting out of it and rising
#ifndef SITE
  vec4 ob=sc_orb(q-O,R);
  c=c*(1.-ob.a)+ob.rgb*ORB;
#endif
  vec3 em=vec3(0.);
  for(int i=0;i<22;i++){float fi=float(i),h=swH1(fi*7.3);
    float p=fract(uTime*(.04+.05*swH1(fi*3.1))+h);
    float aa=h*6.2832+.4*sin(uTime*.3+fi);
    vec2 pos=O+vec2(cos(aa),sin(aa))*R*(1.+p*1.8)+vec2(.15*sin(p*6.+fi)*R,p*p*R*1.6);
    float r=length(q-pos),sz=R*(.012+.02*swH1(fi*5.9));
    float b=smoothstep(0.,.12,p)*(1.-p);
    vec3 hu=mix(vec3(1.),swOilPal(h*4.+uTime*.15),.6);
    em+=hu*(exp(-r*r/(sz*sz*.3))*1.5+exp(-r/(sz*2.))*.25)*b;}
  c+=em*EMI;
  return c;}

// where its streak leaves the water (ux); the streaks spread a little and lean as they fall. two layers: a near one,
// out of focus (wide, soft, faint) and a far one, sharp and fine, so the light itself has depth of field
vec3 swRays(vec2 q,float ys,float k,float sharp,float len,float seed){
  float d=ys-q.y;if(d<-.05)return vec3(0.);float dp=max(d,0.);
  float u0=(q.x-.03*dp)*1.1/(1.1+dp),ux=u0*k+seed,t=uTime;
  float s1=pow(swN1(ux*55.+t*.15),6.*sharp),s2=pow(swN1(ux*140.-t*.25+3.),9.*sharp),s3=pow(swN1(ux*20.+t*.07+7.),3.*sharp);
  float flk=.6+.4*sin(t*.8+swH1(floor(ux*55.))*40.);
  float st=s1*flk+s2*1.2+s3*.45;
  float ln=len*(.3+.9*pow(swN1(ux*16.+11.+t*.05),1.5));
  float src=exp(-u0*u0/(RSW*RSW));
  float a=st*src*exp(-dp/ln)*smoothstep(-.02,.16,d);
  float hh=swN1(ux*31.+t*.03+2.);
  vec3 rc=hh<.3?vec3(.15,.8,.85):hh<.52?vec3(.3,.5,1.):hh<.7?vec3(.3,.9,.45):hh<.84?vec3(.75,.4,1.):vec3(1.,.45,.75);
  return mix(rc,vec3(.9,.95,1.),.3)*a;}
vec3 seaDeep(vec2 q){
  float mn2=min(uRes.x,uRes.y),hw=.5*uRes.x/mn2,top=.5*uRes.y/mn2;
  float sc=SCL*top*2.*uHZ/.9;          // the same depth range on every screen shape, whatever the horizon
  vec2 S=vec2(0.,top-.13*sc);
  float ys=top-uHZ*2.*top;
  float sa;vec3 Su=swSurfD(q,S,ys,sc,sa);
  vec3 c=Su*sa;
  c+=vec3(.95,.9,.95)*swGlit(q+.37,200.,.86)*DG;
  if(uLay>2.5){c=swScene(q,c,sa,top,hw);c*=1.-.5*smoothstep(.45,1.2,abs(q.x)/hw);return c;}
  if(uLay>.5){
    vec2 O=uOrbP.xy;float R=uOrbP.z,r=length(q-O);
    float ry=ys+.03*top;
    // light: far sharp layer + near soft layer; a faint glow where it leaves the surface
    vec3 L=swRays(q,ry,RK,1.,RL2*top,0.)*RI2+swRays(q,ry,.32,.45,RL2*top*1.3,17.)*RI2*NL;
    L+=vec3(.55,.8,.95)*exp(-q.x*q.x/(RSW*RSW))*exp(-abs(ry-q.y)*9./top)*.1;
    c+=L*(1.-.75*sa);
    // the circle: the film inside, a thin rim of light that splits into colour, a soft halo; the light from above
    // lands on its upper edge
    // the film fills the circle (cover): a tall film keeps its width, a wide one its height
    float va=uVA;vec2 d=(q-O)/(2.*R);vec2 vu=vec2(.5+d.x*min(1.,1./va),.5-d.y*min(1.,va));
    vec3 vid=texture2D(uVid,clamp(vu,0.,1.)).rgb;
    float inside=smoothstep(R,R*.93,r);
    float lit=1.+ORL*smoothstep(-.2,1.,(q.y-O.y)/R);
    float an=atan(q.y-O.y,q.x-O.x);
    vec3 ir=mix(vec3(1.),swOilPal(an*.8/6.2832+uTime*.03+r*3.),.75);
    float rim=exp(-abs(r-R)/(.0035*top))*.9+exp(-abs(r-R)/(.02*top))*.25;
    float halo=exp(-max(r-R,0.)/(.08*top))*.12*smoothstep(R*.95,R,r);
    c=mix(c,vid*ORB,inside);
    c+=ir*(rim*lit+halo*lit);}
  c*=1.-.5*smoothstep(.45,1.2,abs(q.x)/hw);
  return c;}
#undef SITE
#undef uLay
#undef uHZ
#undef uVid
#undef uVA
#undef FLB
#undef FLK
#undef PLK
#undef WRP
#undef DUN
#undef RIP
#undef BLK
#undef DSP
#undef FAN
#undef EXT
#undef RAYI
#undef FLZ
#undef FOC
#undef CSC
#undef CCA
#undef POOL
#undef CAI
#undef FOG
#undef SUNY
#undef FLY
#undef SUNI
#undef EMI
#undef RK
#undef NL
#undef RSW
#undef RL2
#undef RI2
#undef ORL
#undef ORB
#undef HZ
#undef SCL
#undef ZB
#undef ZF2
#undef LB
#undef LC
#undef DG
#undef FF1
#undef FF2
#undef GC1
#undef GC2
#undef BC1
#undef BC2
#undef OC3
#undef SX
#undef SY
#undef WA
#undef NC
#undef KL
#undef BODY
#undef LINE
#undef GD
#undef GT
#undef SPK
#undef GK
#undef CK
#undef CA
#undef FQ
#undef GP
#undef GI
#undef RT
#undef RD
#undef RL
#undef RW
#undef RS
#undef RI
#undef RG
#undef TW
#undef DE
#undef DL
#undef HC
#undef HT
#undef HL
#undef HI
#undef YP
#undef BC
#undef BP
#undef BS
#undef BI
#undef BM
#undef FB
#undef SG
#undef FZ
#undef H1
#undef H2
#undef SH
#undef OI
#undef LT
#undef FA
#undef OD0
#undef OD1
#undef OB
#undef OP
#undef IQ
#undef IG
#undef IK
#undef IH
#undef IR
#undef PC
#undef FR
#undef ST
#undef ZF
#undef FS
#undef FP
#undef FK
#undef FEw
#undef FEI
#undef GA
#undef GB
#undef GW
#undef GL
#undef VX
#undef VY
#undef VP
#undef VK
#undef RM
#undef PX
#undef PY
#undef PA
#undef PB
#undef seaDeep
#undef swF3
#undef swF5
#undef swFilm
#undef swFloor
#undef swFold
#undef swGlit
#undef swH1
#undef swLiq
#undef swLiqH
#undef swN2
#undef swOil
#undef swShafts
#undef swSpec
#undef swSurf
#undef swSurfD
#undef swTer
#undef swWaves
vec3 seaDeepH(vec2 q){return seaDeep_h(q);}
vec3 seaBG(vec2 q,float ws,float wb){
  float t=uTime;
  vec3 c=vec3(0.);
  vec2 ap=vec2(0.,.62);float an=atan(q.x-ap.x,ap.y-q.y);
  float u=mix(q.x+q.y*.22,an*.9,wb);
  float n=pow(vn(vec3(u*7.,t*.12,0.)),3.)*1.6+pow(vn(vec3(u*19.,t*.2,3.)),5.)*.8;
  if(ws>.001){vec3 sb=uMono<.99?seaDeep(q):vec3(0.),sh=uMono>.01?seaDeepH(q):vec3(0.);c=mix(sb,sh,uMono)*ws;}
  // the projector beam: a cone from the lens above, its light caught by dust
  float cone=smoothstep(.33,.19,abs(an))*smoothstep(-.03,.14,q.y-uOrbP.y+.0)*(.7+.6*n);
  c+=(vec3(1.,.95,.86)*cone*.15+vec3(1.,.97,.9)*exp(-length(q-ap)*14.)*.9)*wb;
  return c;
}
void main(){
  float mn=min(uRes.x,uRes.y);
  vec2 q=(gl_FragCoord.xy-.5*uRes)/mn, m=(uMouse-.5*uRes)/mn;
  q.y+=sin(uTime*41.)*uQuake*.003;
  vec3 col=vec3(0.);
  if(uMorph<.999) col+=logoGlow(q,m)*(1.-smoothstep(0.,.6,uMorph));
  if(uMorph>.2) col+=corridor(q,m)*smoothstep(.2,1.,uMorph)*(1.-uBH*.55);
  if(uMold>.001){float mk=smoothstep(.5,1.,uMold)*uMold;col+=smoke(q)*.38*mk;col+=deepSky(q)*mk;
    vec2 o=q-uOrbP.xy;float R=uOrbP.z;
    col+=vec3(.78,.88,1.15)*exp(-abs(o.y)/R*26.)*exp(-abs(o.x)/R*.42)*.26*mk;
    vec2 ax=m-uOrbP.xy;
    for(int i=0;i<4;i++){float fi=float(i),k=fi==0.?.42:fi==1.?.78:fi==2.?1.25:-.5,gr2=R*(fi==0.?.28:fi==1.?.14:fi==2.?.42:.2);
      float gd=length(q-uOrbP.xy-ax*k)/gr2;
      col+=pal(fi*.27+gd*.5+.15)*(smoothstep(1.,.85,gd)*.5+exp(-abs(gd-.92)*18.))*.035*mk;}}
  if(uFLv>.001) col+=farLight(q,m)*uFLv;
  if(uSurf>.001){float hz=uOrbP.y,bw=smoothstep(hz+.01,hz-.03,q.y);
    vec3 wc=mix(vec3(.01,.05,.085),vec3(.0,.012,.025),smoothstep(hz,hz-.5,q.y))+vec3(.3,.55,.65)*exp(-abs(q.y-hz)*70.)*.35;
    col=mix(col,wc,bw*uSurf);
    // above the water: a low glow over the horizon, so the sky is never an empty black
    col+=(vec3(.05,.11,.17)*exp(-max(q.y-hz,0.)*3.)+vec3(.25,.4,.5)*exp(-abs(q.y-hz)*28.)*.25)*(1.-bw)*uSurf;}
  float wW=max(uSeaBG,uBeam);
  if(wW>.001) col=mix(col,seaBG(q,uSeaBG/wW,uBeam/wW),wW);
  col*=1.-uFilm*.15;
  col*=1.+uPulse*.4;
  col=1.-exp(-col*1.3);
  gl_FragColor=vec4(col,1.);
}`;
  const FS_POST = COMMON + `
uniform sampler2D uScene;uniform vec2 uRes,uVP,uRingC,uOC;uniform vec3 uLC;uniform float uOR,uRay,uOV,uPushP,uVel,uDir,uPulse,uFlash,uTime,uRing,uRingS,uPx,uTaps,
 uMold,uI,uFT,uSeaP,uFilmP,uGR,uGS,uDiveF,uFlT,uCine,uHovP,uWarp,uEye,uMonoP,uWh,uGl,uIri,uEH,uTun,uTunZ,uTunA,uTunR,uTunB,uTunL,uZk,uZr,uPt,uPR,uZm,uZw,uDisc,uDR;uniform vec2 uPP;uniform vec2 uFC,uShk;
vec3 sc(vec2 u){vec3 s=texture2D(uScene,u).rgb;float l=dot(s,vec3(.3,.59,.11));float kp=smoothstep(.55,.9,max(s.r,max(s.g,s.b)))*smoothstep(1.08,1.3,length(u*uRes-uOC)/max(uOR,1.));return mix(s,vec3(l)*vec3(.97,.985,1.03),uMold*.8*(1.-.8*uHovP)*(1.-.75*kp));}
void main(){
  vec2 uv=gl_FragCoord.xy/uRes+uShk,uv0=gl_FragCoord.xy/uRes;float ar=uRes.x/uRes.y;
  // the blink: lids close from top and bottom at once; the picture is squeezed toward the middle line, and the rows
  // nearest the closing edges tear sideways in RGB-split strips (glitch); the opening runs the same in reverse
  float eyL=.5*(1.-uEye),eyD=abs(uv0.y-.5),eyS=0.;
  if(uEye>.001){uv.y=.5+(uv.y-.5)/max(1.-uEye*.85,.15);
    float tq=floor(uTime*14.),sl=floor(uv0.y*uRes.y/(5.+9.*h21(vec2(floor(uv0.y*40.),tq))));
    float nearE=smoothstep(.22,0.,eyL-eyD)*uEye;eyS=step(.35,h21(vec2(sl,tq)))*nearE;
    uv.x+=(h21(vec2(sl*1.7,tq+3.))-.5)*.12*eyS;}
  // the approved scroll glitch: clear tears, no paint. Hairlines, a few bands, one big block only at the peak
  float gsx=0.;
  if(uGl>.001){float gq=floor(uTime*20.),row=floor(gl_FragCoord.y/(3.*uPx));
    float hl=step(1.-.07*uGl,h21(vec2(row,gq)));
    float bd=step(1.-.16*uGl,h21(vec2(floor(gl_FragCoord.y/(34.*uPx)),gq+1.)));
    float bg=step(.8,uGl)*step(.72,h21(vec2(floor(gl_FragCoord.y/(150.*uPx)),gq+7.)));
    gsx=(hl*.012+bd*.035+bg*.09)*(h21(vec2(floor(gl_FragCoord.y/(34.*uPx)),gq+3.))-.5)*2.*uGl;uv.x+=gsx;}
  // the event horizon: a point-mass lens (beta = theta - thetaE^2/theta) pulls the picture toward the Einstein ring and
  // a Kepler swirl (angle ~ r^-1.5) winds it round
  vec2 uvP=uv;
  if(uEH>.001){vec2 oc=uOC/uRes;vec2 pp=(uv-oc)*vec2(ar,1.);float th=max(length(pp),.002),tE=uOR/uRes.y*1.15*uEH;
    float a=atan(pp.y,pp.x)+uEH*1.8*pow(min(tE/th,2.5),1.5)+uEH*uEH*uTime*.6*min(tE/th,1.);
    uv=oc+vec2(cos(a),sin(a))*max(th-tE*tE/th,-1.5)/vec2(ar,1.);}
  
  // from that point shows what lay at d/k from the orb, k shrinking exponentially; outside the shrunken frame is night
  float zin=1.;
  if(uZk<.999){vec2 oc=uOC/uRes,pc=uPP/uRes;vec2 pp=(uv-pc)*vec2(ar,1.)/max(uZk,.0005);float cz=cos(uZr),sz=sin(uZr);pp=mat2(cz,sz,-sz,cz)*pp;
    uv=oc+pp/vec2(ar,1.);
    // no card: everything outside a shrinking soft circle around the point fades to black (the picture past its own
    // edge is only smeared edge pixels, and the circle is always inside it)
    zin=mix(1.,smoothstep(uZm,uZm*.08,length((gl_FragCoord.xy-uPP)/uRes.y)),clamp(uZw*4.,0.,1.));}
  float back=clamp(-uDir,0.,1.),fwd=clamp(uDir,0.,1.);
  float bnd=floor(gl_FragCoord.y/(16.*uPx));
  float tr=step(.86,h21(vec2(bnd,floor(uTime*18.))))*(h21(vec2(bnd*3.1,floor(uTime*24.)))-.5);
  uv.x+=tr*(back*.045+uPulse*.018);
  // the camera: a lens barrel push while moving
  vec2 b0=uv-.5;float r2=dot(b0*vec2(ar,1.),b0*vec2(ar,1.));
  uv=.5+b0*(1.+uI*(fwd*(-.06-.035*uCine*min(abs(uVel),2.))+back*(.04+.05*uCine*min(abs(uVel),2.)))*r2);
  vec2 d=uv-mix(uVP,uFC/uRes,uWarp);
  float sp=min(abs(uVel),3.);
  float zb=sp*.03*fwd*(1.+uCine*1.3)+sp*back*(.012+.03*uCine*1.4)+uPulse*.014+uWarp*.16;
  float ca=.0012+sp*.0032+uPulse*.004+uWarp*.006+uMold*.0012*(.3+r2*2.5)+step(.0001,abs(gsx))*.006+uIri*.012+uEH*.012;
  vec3 c=vec3(0.);float ws=0.;
  for(int i=0;i<8;i++){float k=float(i)/7.;if(float(i)>=uTaps)break;float w=1.-k*.55;vec2 o=d*zb*k;
    c.r+=sc(uv-o-d*ca).r*w;c.g+=sc(uv-o).g*w;c.b+=sc(uv-o+d*ca).b*w;ws+=w;}
  c/=ws;
  // depth of field while flying: sharp at the far light, softer toward the edges of the frame
  if(uCine>.01){vec2 fc=uFC/uRes;float rd=length((uv-fc)*vec2(ar,1.));float bw=smoothstep(.07,.6,rd)*uCine;
    if(bw>.01){vec3 bl=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785+.3;bl+=sc(uv+vec2(cos(a)/ar,sin(a))*.0085*bw);}c=mix(c,bl/8.,min(1.,bw*1.15));}}
  // focus pull as the camera settles
  if(uFT>.01){vec3 bl=vec3(0.);for(int i=0;i<6;i++){float a=float(i)*1.047;bl+=sc(uv+vec2(cos(a)/ar,sin(a))*.006*uFT);}c=mix(c,bl/6.,uFT*.8);}
  // light pouring out through the cage: volumetric scattering, a decaying march toward the orb
  if(uGR>.001){vec2 oc=uOC/uRes,st=(oc-uv)*.9/uGS,su=uv;float il=1.;vec3 acc=vec3(0.);
    for(int i=0;i<28;i++){if(float(i)>=uGS)break;su+=st;acc+=max(texture2D(uScene,su).rgb-.32,0.)*il;il*=.95;}
    acc/=uGS;c+=mix(vec3(dot(acc,vec3(.3,.59,.11))),acc,.3)*uGR*.7*zin;}
  // anamorphic flare: highlights smear sideways, cool blue, white at MOLD
  {vec3 fl=vec3(0.);for(int i=-8;i<=8;i++){float fi=float(i);if(abs(fi)>uFlT)continue;vec3 s=texture2D(uScene,uv+vec2(fi*.0045*(1.+uI*2.),0.)).rgb;fl+=max(0.,dot(s,vec3(.3,.59,.11))-.55)*exp(-abs(fi)*.22);}
   c+=fl*mix(vec3(.35,.6,1.),vec3(.85,.9,1.),uMold)*(.04+uI*.18+uMold*.12+uFilmP*.06)*(8./max(uFlT,1.));}
  float lum=dot(c,vec3(.3,.59,.11));
  c=mix(c,vec3(lum)*vec3(.72,.9,1.18),back*(.62-.34*uCine));
  c*=1.-back*.16*step(.5,fract(gl_FragCoord.y/(3.*uPx)));
  vec2 da=d*vec2(ar,1.);float r=length(da);float ang=atan(da.y,da.x);
  c+=pal(r*1.6-uTime*.7+ang*.16)*smoothstep(.32,.95,r)*sp*.09*(fwd+back*uCine);
  c+=mix(vec3(.85,.92,1.),pal(ang*2.+uTime*.5+r),uIri)*pow(h21(vec2(floor(ang*80.),7.)),6.)*smoothstep(.04,.45,r)*uWarp*.9;
  // the flight's rainbow: thin spectral streaks stream outward from the orb
  c+=pal(r*1.6-uTime*.9+ang*.16)*pow(h21(vec2(floor(ang*140.),3.)),5.)*smoothstep(.2,.9,r)*uIri*.6;
  if(uRingS>0.){vec2 rc=(gl_FragCoord.xy-uRingC)/uRes.y;float rr=length(rc);float R=uRing*.9;
    c+=mix(pal(rr*2.4+atan(rc.y,rc.x)*.16+uTime*.2),vec3(.8),uMold*.8)*exp(-abs(rr-R)*46.)*uRingS*exp(-uRing*2.2)*.9;}
  c*=zin;
  // what is left gathers into light: a white core grows over the picture as the circle closes
  if(uZk<.999){float rr=length((gl_FragCoord.xy-uPP)/uRes.y),gk=smoothstep(.35,.85,uZw);c=mix(c,vec3(1.,.98,.96),min(1.,exp(-rr/max(uZm*.18,1e-5))*gk*1.6));c+=vec3(.8,.9,1.)*exp(-rr/max(uZm*.4,1e-5))*gk*.35;}
  if(uOV>0.){vec2 rc=(gl_FragCoord.xy-uOC)/uRes.y;float rr=length(rc),an=atan(rc.y,rc.x),R=uOR/uRes.y;
    float n=pow(.5+.5*sin(an*17.+sin(an*5.+uTime*.21)*2.3),7.)+pow(.5+.5*sin(an*43.-uTime*.13+sin(an*3.)*4.),16.)*.7+pow(.5+.5*sin(an*7.+uTime*.07),4.)*.25;
    float o=smoothstep(R*.95,R*1.8,rr),fall=1./(1.+max(rr-R,0.)/max(R,.05)*(.45-uPushP*.3));
    c+=(vec3(.85,.9,1.)*.35+uLC*.75)*n*o*fall*uRay*.38*uOV*zin;}
  // under water: red is absorbed first; breaking the surface flashes
  // a lens spreads every very bright point into a four-armed star (diffraction at the aperture); each arm samples the
  // picture along its direction and keeps only what is brighter than the threshold, tinted along the spectrum
  if(uSeaP>.01){vec3 gw=vec3(0.);vec2 px=1./uRes;float ks=uRes.y/900.;
    for(int dI=0;dI<4;dI++){vec2 dv=dI==0?vec2(1.,0.):dI==1?vec2(-1.,0.):dI==2?vec2(0.,1.):vec2(0.,-1.);
      for(int i=1;i<11;i++){float fi=float(i);vec2 su=uv0+dv*px*fi*fi*ks*(dI<2?1.1:.7);
        vec3 s=texture2D(uScene,su).rgb;float l=max(dot(s,vec3(.3,.59,.11))-.86,0.)*2.;
        float om=smoothstep(1.7,2.3,length(su*uRes-uOC)/max(uOR,1.))*smoothstep(.8,.6,su.y);
        vec3 spc=.5+.5*cos(6.2832*(fi*.09+vec3(0.,.33,.67)));
        gw+=l*om*mix(vec3(1.),spc,.25+.55*uMonoP)*exp(-fi*.25);}}
    c+=gw*(.45+.7*uMonoP)*uSeaP;}
  // a few broad soft beams pass in front of the orb too: the light lives in the same water as the viewer
  if(uSeaP>.01){vec2 qq=(gl_FragCoord.xy-.5*uRes)/min(uRes.x,uRes.y);float top=.5*uRes.y/min(uRes.x,uRes.y),sc=max(top-(uRes.x<700.?.12:.035),.1)/.465;
    vec2 dd=qq-vec2(0.,top-.08*sc);float an=atan(dd.x,-dd.y)+.05*sin(uTime*.033),nb=smoothstep(.45,1.,vn(vec3(an*9.,uTime*.025,11.)));
    c+=vec3(.75,.92,1.)*nb*exp(-an*an/.12)*exp(-length(dd)/sc*.9)*.06*uSeaP;}
  c+=vec3(.75,.92,1.)*uDiveF*.35;
  // the cinema: warm projection light, a faint 24 fps flicker
  c*=1.-uFilmP*.035*h21(vec2(floor(uTime*24.),3.));
  c=mix(c,c*vec3(1.06,1.,.9),uFilmP*.5);
  // the orb as a disc of white light with a thin spectral rim
  if(uEH>.001){vec2 pp=(gl_FragCoord.xy-uOC)/uRes.y;float th=length(pp),Rd=uOR/uRes.y*(.8+.25*uEH);
    c=mix(c,vec3(1.06,1.04,1.02),smoothstep(Rd*1.03,Rd*.88,th)*min(1.,uEH*2.5));
    c+=pal(th*9.-uTime*1.7+atan(pp.y,pp.x)*.32)*exp(-abs(th-Rd*1.06)*uRes.y*.022)*uEH*1.3;}
  // the wormhole: each pixel looks down a cylinder, depth z = k/r. The walls are the MOLD light itself, read from the
  // frame along a spiral (angle + z) and so stretched into rushing streaks; rainbow by angle, then sea blue; light at the end
  if(uTun>.001){vec2 tp=(gl_FragCoord.xy+vec2(gsx*uRes.x,0.)-uOC)/uRes.y;float rr=length(tp)+1e-4,an=atan(tp.y,tp.x)+uTunA;
    float zz=.16/rr,zt=zz+uTunZ;vec3 wl=vec3(0.);
    for(int i=0;i<4;i++){float zi=zt+float(i)*.06,sa=an+zi*1.15,sr=.04+.42*fract(zi*.21);
      wl+=texture2D(uScene,uOC/uRes+vec2(cos(sa)/ar,sin(sa))*sr).rgb;}
    float wlum=dot(wl*.25,vec3(.3,.59,.11));
    float fil=pow(abs(sin(an*5.+zt*1.15*5.)),14.);
    vec3 rb=pal(an*.318+zt*.06+uTime*.12);
    vec3 bl=mix(vec3(.03,.28,.85),vec3(.45,.92,1.),.5+.5*sin(zt*.6+an*2.));
    float stk=pow(h21(vec2(floor(an*60.+zt*7.),floor(zt*.8))),3.);
    vec3 tc=mix(rb,bl,uTunB)*(.04+wlum*(.3+2.2*stk)+.45*fil)*exp(-zz*.1)*min(rr*9.,1.);
    float Ls=.04+1.6*uTunL*uTunL;tc+=vec3(.8,.96,1.)*(1.4*uTunL+.2)*exp(-rr*rr/Ls*3.)*smoothstep(0.,.15,uTun);
    float m=smoothstep(uTunR,uTunR-.025,rr);
    c=mix(c,tc,m);c+=pal(rr*6.-uTime*2.+an*.3)*exp(-abs(rr-uTunR)*uRes.y*.02)*(1.-smoothstep(1.,1.3,uTunR))*1.4;
    c=mix(c,vec3(.85,.97,1.),smoothstep(.75,1.,uTunL)*.9);}
  // the point of light: a white core, a soft halo and a lens's diffraction spikes, spectral along their length
  if(uPt>.001){vec2 pp=(gl_FragCoord.xy-uPP)/uRes.y;float rr=length(pp),R=uPR;
    vec3 st=vec3(1.)*exp(-rr*rr/(R*R))*3.+vec3(.8,.9,1.)*exp(-rr/(R*7.))*.6+vec3(.6,.8,1.)*exp(-rr/(R*30.))*.12;
    for(int i=0;i<4;i++){float a=float(i)*.7854+.39;vec2 dv=vec2(cos(a),sin(a));float al=abs(dot(pp,dv)),pe=abs(dot(pp,vec2(-dv.y,dv.x)));
      float k=((i==0||i==2)?1.:.45)*(1.-smoothstep(.02,.09,R));st+=mix(vec3(1.),pal(al/R*.03-uTime*.2),.6)*exp(-pe/(R*.18))*exp(-al/(R*((i==0||i==2)?60.:28.)))*k*1.2;}
    c+=st*uPt;}
  if(uDisc>.001){vec2 dp=(gl_FragCoord.xy-uOC)/uRes.y;float rr=length(dp),Rd=uOR/uRes.y*uDR;float m=smoothstep(Rd*1.03,Rd*.95,rr);
    c=mix(c,vec3(.62)*(1.-exp(-c*1.6)),uDisc*(1.-m));
    c+=vec3(1.,.97,.94)*exp(-max(rr-Rd,0.)/(Rd*.3))*(1.-m)*uDisc*.45;
    c=mix(c,vec3(1.,.985,.97),uDisc*m);}
  c=mix(c,vec3(1.,.985,.97),uFlash*.92);c=mix(c,vec3(1.,.985,.97),uWh);
  c+=pal(r*2.+uTime*.4)*uFlash*(1.-uFlash)*.6;
  {vec2 dv=uvP-mix(uVP,uFC/uRes,uWarp);c*=1.-dot(dv,dv)*1.05*(1.-max(uWh,uFlash));}
  // a soft letterbox while flying: graded edges, never a hard bar
  float lb=min(.5-.5*(ar/2.39),.11),eg=min(uv0.y,1.-uv0.y);
  float mm=smoothstep(lb-.05,lb+.07,eg);c*=mix(1.,mm*mm*(3.-2.*mm),smoothstep(.12,.75,uI));
  if(uEye>.001){c=mix(c,vec3(c.r*1.25,c.g*.85,c.b*1.3),eyS*.6);
    c*=smoothstep(eyL+.004,eyL-.012,eyD);c+=vec3(.8,.9,1.)*exp(-abs(eyD-eyL)*uRes.y*.08)*uEye*(1.-uEye)*1.4;}
  c+=(h21(gl_FragCoord.xy+fract(uTime)*91.)-.5)*(.035+.03*uI);
  gl_FragColor=vec4(max(c,0.),1.);
}`;
  const FS_BAND = COMMON + `
uniform sampler2D uTex,uScene;uniform vec4 uRect;uniform vec2 uRes,uTheme;uniform float uOff,uAW,uAH,uTime,uPx,uOn,uHot,uR,uTH,uBase,uTop;
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1.,0.)),f.x),mix(h21(i+vec2(0.,1.)),h21(i+vec2(1.,1.)),f.x),f.y);}
// the names: one row, centred a little above the horizon, inside the hole's shadow
float rowY(){return uBase+uR*.42;}
float txt(vec2 s){float ly=(s.y-(rowY()-uTH*.5))/uTH;if(ly<0.||ly>1.)return 0.;float ax=(s.x+uOff)*uAH/uTH;return texture2D(uTex,vec2(mod(ax,uAW)/uAW,1.-ly)).r;}
// thin accretion disk seen almost edge-on (inclination sin i = .11); emission ∝ r^-3 (1-√(rin/r)), Kepler shear Ω ∝ r^-3/2,
// Doppler beaming D³ with D = √(1-β²)/(1-β·n); temperature T ∝ r^-3/4 sets the colour from amber to white
vec3 disk(vec2 b,float t){float si=.11,X=b.x/uR,Z=b.y/(si*uR),rd=length(vec2(X,Z));float rin=1.25,rout=3.3;
  if(rd<rin*.9||rd>rout*1.15)return vec3(0.);
  float e=pow(rin/rd,3.)*(1.-sqrt(rin/max(rd,rin*1.001)))*9.;
  e*=smoothstep(rin*.9,rin*1.04,rd)*smoothstep(rout*1.15,rout*.65,rd);
  float ph=atan(Z,X),om=1.4*pow(rin/rd,1.5);
  e*=.45+.8*(vn(vec2(rd*4.,(ph-om*t)*2.5))*.6+vn(vec2(rd*11.,(ph-om*t)*6.))*.4);
  float vb=.42*sqrt(rin/rd),bl=-vb*X/max(rd,1e-3),Dp=sqrt(1.-vb*vb)/(1.-bl);e*=Dp*Dp*Dp;
  float T=pow(rin/rd,.75)*Dp;
  vec3 c=mix(vec3(1.,.45,.16),vec3(1.,.84,.6),smoothstep(.3,.75,T));c=mix(c,vec3(.93,.96,1.),smoothstep(.85,1.3,T));
  return c*e;}
void main(){
  vec2 fc=gl_FragCoord.xy-uRect.xy;float t=uTime,wS=uTheme.y,wM=uTheme.x;
  vec2 C=vec2(uRect.z*.5,uBase);
  // under the horizon everything is a dimmer, rippling reflection
  float refl=step(fc.y,C.y);
  vec2 f=fc;if(refl>.5){f.y=2.*C.y-fc.y;f.x+=(sin(fc.y*.9/uPx-t*3.)*.8+wS*sin(fc.y*.35/uPx-t*2.)*2.5)*uPx;}
  vec2 p=f-C;float r=max(length(p),1e-3),ang=atan(p.y,p.x);
  float thE=uR*(1.+uHot*.06+wS*(.012*sin(ang*5.-t*2.1)+.008*sin(ang*9.+t*3.3)));
  // point-mass lens: image p shows source β = p − θE²·p/|p|²
  vec2 beta=p-thE*thE*p/(r*r);
  float rsh=thE*.86,shadow=smoothstep(rsh+1.5*uPx,rsh-1.5*uPx,r);
  // the sky behind is bent around the hole (the real scene, lensed)
  vec2 suv=(C+beta+uRect.xy)/uRes;
  vec3 bg=texture2D(uScene,clamp(suv,vec2(.001),vec2(.999))).rgb*(1.-shadow);
  float bgA=max(smoothstep(thE*3.,thE*1.4,r),shadow);
  // the disk, seen directly and through the lens (the far side rises over the top as an arch)
  vec3 L=disk(beta,t)*(1.-shadow);
  // photon ring: thin, with a faint prism fringe only at its edge
  float r0=thE*.9,w=.9*uPx,dp=.9*uPx;
  float side=1.+.35*(-p.x/max(r,1.));
  vec3 pr=vec3(exp(-abs(r-dp-r0)/w),exp(-abs(r-r0)/w),exp(-abs(r+dp-r0)/w))*1.3+exp(-abs(r-r0)/(uR*.12))*.18;
  L+=pr*vec3(1.,.9,.78)*side;
  // horizon line: where the disk meets its reflection
  L+=vec3(1.,.82,.6)*exp(-abs(fc.y-C.y)/(1.2*uPx))*exp(-abs(fc.x-C.x)/(uR*2.6))*.7;
  vec3 col=bg*bgA+L;float a=bgA;
  // the names: magnified as they pass the middle (m = 1 + .9(1−(r/Rm)²)²), dissolving into particles at the screen sides
  if(refl<.5){vec2 c2=vec2(C.x,rowY()),q=fc-c2;float Rm=uR*1.05,rq=length(q*vec2(1.,1.25))/Rm;
    float m=rq<1.?1.+.9*pow(1.-rq*rq,2.):1.;vec2 s=c2+q/m;
    s.y+=wS*sin(s.x*.03/uPx-t*2.)*2.*uPx;
    float ex=min(fc.x,uRect.z-fc.x)/uRect.z,fd=smoothstep(.015,.22,ex);
    float tv;
    if(fd<.999){vec2 cell=floor(fc/(2.*uPx)),hh=vec2(h21(cell*1.31),h21(cell*2.77));
      vec2 o=(hh-.5)*vec2(26.,16.)*uPx*(1.-fd)+vec2(0.,(1.-fd)*(10.+hh.y*14.)*uPx);
      tv=txt(s-o)*step(h21(cell*3.17),pow(fd,.55))*(1.+(1.-fd)*.8);}
    else tv=txt(s);
    float mag=m-1.;
    vec3 tc=mix(vec3(.78,.82,.9)*.85,vec3(1.,.95,.86)*1.25,smoothstep(.05,.6,mag));
    float back=.55*exp(-abs(fc.y-c2.y)/(uTH*1.1))*fd;
    col=col*(1.-back)+tc*tv;a=max(a,max(back,tv));}
  else{col*=.33;a*=.7;}
  // themes: MOLD drains the colour to silver, sea turns it into aquarium water
  vec3 Lt=col-bg*bgA;float lum=dot(Lt,vec3(.3,.59,.11));
  vec3 Lm=mix(Lt,vec3(lum)*vec3(.95,.97,1.05),wM);
  vec3 sc=lum<.72?mix(vec3(.04,.36,.48),vec3(.2,.86,.94),lum/.72):mix(vec3(.2,.86,.94),vec3(.85,1.,1.),(lum-.72)/.28);
  Lm=mix(Lm,sc*lum*1.5+vec3(.6,.95,1.)*max(lum-.8,0.),wS);
  col=bg*bgA+Lm;
  float top=smoothstep(uTop,uTop*.8,fc.y);
  a=clamp(max(a,max(col.r,max(col.g,col.b))),0.,1.)*top;
  gl_FragColor=vec4(col/max(a,1e-3)*top*uOn,a*uOn);
}`;
  const VS_P = `precision highp float;
attribute vec4 a;attribute vec2 b;attribute vec4 c;
uniform vec2 uRes,uMouse,uTilt;uniform float uTime,uTravel,uVel,uDir,uPx,uFade,uMirror,uLow,uF,uVpY,uD,uHue,uMorph,uLoad,uQuake,uLogoS,uLevel;
uniform vec4 uWk[${M}];
uniform float uBH,uTn,uSpin,uZc,uLens,uOV,uTrv;uniform vec3 uOrb,uLC,uHole;uniform vec2 uTheme;
uniform vec4 uPr[6];uniform float uEro,uCine;uniform vec2 uCam;uniform vec3 uRp,uBub;
uniform float uCage,uCM,uSea,uDive,uDeep,uGrow,uDust,uFocus,uNar,uSuck,uSwl,uSwA;uniform vec3 uStrip;
float hh(float n){return fract(sin(n*91.7)*43758.5453);}
float h31(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
float vn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
// coral: a branching tree grown from a hash; each particle sits on one segment, levels appear as growth passes them
vec3 coral(float r1,float r2,float r3,float r4,float t,out float prog){
  float cl=floor(fract(r1*13.7)*10.);
  vec3 p=vec3((hh(cl+1.)*2.-1.)*10.5*uNar,-3.6,1.+hh(cl+2.)*22.);
  if(hh(cl+9.)<.35){float th=r2*6.2832,ph=acos(fract(r3*5.7)),rad=(.5+.5*hh(cl+4.))*(1.+.13*sin(th*9.)*sin(ph*11.));
    prog=fract(r3*5.7);return p+vec3(sin(ph)*cos(th),cos(ph)*.8,sin(ph)*sin(th))*rad;}
  float L=floor(pow(fract(r2*17.3),.65)*4.),s=fract(r3*23.1),bits=fract(r4*29.3),key=cl*7.+3.;
  vec3 dd=vec3(0.,1.,0.);float len=1.15+hh(cl+5.)*.7;
  for(int i=0;i<4;i++){float fi=float(i);if(fi>L)break;
    float b=step(.5,fract(bits*pow(2.,fi+1.)));key=key*2.+b+1.;
    float az=hh(key)*6.2832,el=.5+.4*hh(key+.3);
    vec3 sd=normalize(cross(dd,vec3(cos(az),.1,sin(az)))+1e-4);
    vec3 nd=fi<.5?normalize(vec3((hh(key)-.5)*.5,1.,(hh(key+1.)-.5)*.5)):normalize(dd*cos(el)+(b>.5?sd:-sd)*sin(el)+vec3(0.,.3,0.));
    float sl=len*pow(.74,fi);p+=nd*sl*(fi<L?1.:s);dd=nd;}
  prog=(L+s)/4.;
  p+=(vec3(hh(r1*7.1),hh(r2*5.3),hh(r3*3.9))-.5)*.09*(1.2-prog);
  p.x+=sin(t*.7+p.y*1.3+cl)*.05*(p.y+3.6);
  return p;}
varying vec3 vCol;varying vec2 vDir;varying float vStr,vBok;
${PAL}
// thin-film interference (nacre, soap, the skin in live 9): a film of index 1.33 and thickness d reflects
// I(λ) = ½(1 − cos(4π·n·d·cosθt/λ)), cosθt from Snell's law; λ = 650 / 530 / 450 nm for R / G / B.
// the colour slides as the angle to the eye changes, the rim (Fresnel) glows, and a translucent body shows through
vec3 thinFilm(float d,float ci){float ct=sqrt(max(1.-(1.-ci*ci)/1.77,0.));return .5-.5*cos(12.566*1.33*d*ct/vec3(650.,530.,450.));}
vec3 irid(vec3 n,vec3 p,float d,vec3 body,float t){
  vec3 v=normalize(vec3(0.,0.,-uZc)-p),L=normalize(vec3(.3,1.,-.45));float ci=abs(dot(n,v));
  float fr=pow(1.-ci,2.),wrap=dot(n,L)*.5+.5,sp=pow(max(dot(reflect(-L,n),v),0.),22.);
  float cau=1.+1.4*pow(vn(p*2.6+vec3(t*.12,t*.3,t*.07)),5.)*max(n.y,0.)*3.;
  // live 9 palette: an indigo body lit by wrap light, a chartreuse-to-teal sheen at grazing angles, the film's colour on top
  vec3 sheen=mix(vec3(.25,.85,.75),vec3(.85,1.,.35),smoothstep(.15,.7,fr));
  return (body*(.3+.9*wrap)+sheen*fr*1.25+thinFilm(d,ci)*.28)*cau+vec3(.85,1.,.85)*sp*.7;}

// gathered in the middle that open slowly outward; each streak is light focused by a passing wave, so it brightens and fades.
// Three depths: far streaks fine and many, near ones broad and soft. Beer–Lambert, I = I0·e^(−σs), dims them with length s.
vec2 seaSP(out float sc){float mn2=min(uRes.x,uRes.y),top=.5*uRes.y/mn2,oy=uRes.x<700.?.12:.035;sc=max(top-oy,.1)/.465;return vec2(0.,top-.08*sc);}
vec3 seaRays(vec2 q,float t){float sc;vec2 Sp=seaSP(sc),d=q-Sp;float a=atan(d.x,-d.y),r=length(d)/sc;
  float a0=a+.01*sin(t*.07),a1=a+.018*sin(t*.05+1.),a2=a+.03*sin(t*.04+2.);
  float f0=smoothstep(.5,.95,vn(vec3(a0*150.,t*.06,1.)))*(.55+.45*vn(vec3(a0*24.,t*.1,2.)));
  float f1=smoothstep(.45,.92,vn(vec3(a1*62.,t*.045,4.)));
  float f2=smoothstep(.35,.95,vn(vec3(a2*21.,t*.03,7.)));
  vec3 env=exp(-a*a/vec3(.16,.1,.07))*.85+.15*exp(-a*a/.6);
  return vec3(f0,f1,f2)*env*exp(-r*vec3(1.1,.9,.75))*smoothstep(0.,.05,r);}
float shaftI(vec2 q,float t){return dot(seaRays(q,t),vec3(.5,.9,.8));}
vec3 sph(float a,float b){float th=a*6.2832,z=b*2.-1.,r=sqrt(max(1.-z*z,0.));return vec3(r*cos(th),z,r*sin(th));}
// the ridged ball of live 9 / brain coral: wavy parallel grooves; normal by finite differences on the surface
vec3 rball(vec3 s,float R,float k,float sd){float h=sin(k*dot(s,normalize(vec3(.55,.8,.22+sd)))+2.2*sin(3.1*s.x+2.3*s.z+sd*5.));return s*R*(1.+.14*smoothstep(-.35,.85,h));}
void ridged(vec3 s,float R,float k,float sd,out vec3 p,out vec3 n){vec3 t1=normalize(cross(s,vec3(.013,1.,.021))),t2=cross(s,t1);
  p=rball(s,R,k,sd);vec3 pa=rball(normalize(s+t1*.025),R,k,sd),pb=rball(normalize(s+t2*.025),R,k,sd);n=normalize(cross(pa-p,pb-p));if(dot(n,s)<0.)n=-n;}
// one reef piece of type ty at c with size R; returns position, normal and film thickness
void reefPiece(float ty,vec3 c,float R,float a1,float a2,float a3,float sd,out vec3 p,out vec3 n,out float fd,out vec3 body){
  if(ty<.3){ // bubble coral (live 1): a mound of translucent bubbles
    float b=floor(a1*14.);vec3 bc=c+vec3((hh(b+sd)-.5)*1.3,hh(b*1.7+sd)*.55,(hh(b*2.3+sd)-.5)*1.)*R;float rb=R*(.2+.18*hh(b*3.1+sd));
    n=sph(a2,a3);p=bc+n*rb;fd=300.+60.*hh(b+sd*3.);body=vec3(.18,.42,.4);}
  else if(ty<.55){ // anemone (live 3): a ruffled disc of tentacles, tips bright
    float u=sqrt(a1),th=a2*6.2832,rf=1.+.16*sin(7.*th+sd*9.)*u;vec3 bp=c+vec3(cos(th)*u*rf,.12*sin(7.*th+sd*9.)*u*u+.35*(1.-u*u),sin(th)*u*rf*.55-.25*u)*R;
    vec3 up=normalize(vec3(cos(th)*u*.7,1.,sin(th)*u*.7));float f=a3;
    p=bp+up*f*R*(.35+.45*u)+vec3(sin(f*6.+th*3.),0.,cos(f*5.+th*2.))*.02*R;n=normalize(up+vec3(cos(th),0.,sin(th))*(f-.5));fd=430.+150.*u;body=mix(vec3(.5,.12,.2),vec3(.15,.12,.45),1.-u);}
  else{ // brain coral / the ridged ball of live 9
    vec3 s=sph(a1,a2*.62+.38);ridged(s,R*.75,10.+4.*hh(sd*7.),sd,p,n);p+=c;fd=360.+120.*hh(sd*3.);body=vec3(.07,.1,.36);}}

void main(){
  float killP=0.;
  float r1=a.x,r2=a.y,r3=a.z,r4=a.w,t=uTime,D=uD;
  float z=mod(r3*D-uTravel*1.6,D);
  float side=r1<.5?-1.:1.;
  float air=step(.84,r4);
  float u=pow(fract(r1*2.),3.);
  float W0=1.1+.2*sin(r3*D*.33+side*2.)+.12*sin(r3*D*1.9);
  float x=side*(W0+u*5.5);
  float y=-1.+pow(r2,1.25)*10.;
  if(air>.5){x=(fract(r1*7.13)*2.-1.)*7.;y=-1.+r2*10.;}
  float fall=(air>.5?.32:.07)*(.5+r4);
  y=-1.+mod(y+1.-t*fall,10.);
  x+=sin(t*.6+r3*40.)*.05+sin(t*.23+r2*30.)*.07;
  // the sound tunnel: the stop nearest this particle shapes its stretch of wall
  float Wz=z+uTravel*1.6;
  float jf=(Wz-2.7)/9.6, jn=floor(jf+.5), dj=jf-jn;
  float jm=jn-${M}.*floor(jn/${M}.);
  vec4 wk=uWk[int(jm+.5)];
  float win=exp(-dj*dj*6.);
  float amp=wk.y*(.7+.9*uLevel);
  float wave=sin(y*wk.z*.5+Wz*.9-t*wk.w*3.)*.6+sin(y*wk.z*1.3-t*wk.w*5.1+Wz*.37)*.3;
  float ringPh=abs(dj)*9.6*.45-t*wk.w*.8;
  float ring=exp(-pow(fract(ringPh)-.5,2.)*70.)*win;
  x+=side*(1.-air)*(win*amp*wave*(.25+u*1.6)+ring*.18);
  // the ground shakes with the seismic signal
  x+=side*uQuake*.3*sin(Wz*1.7-t*16.)*(.5+.5*sin(y*3.+t*7.));
  y+=uQuake*.07*sin(t*23.+r1*50.);
  float yy=uMirror>0.?y:(-2.-y);
  vec2 q=vec2(x,yy)*uF/max(z,.01)+vec2(0.,uVpY);
  vec2 m=(uMouse-.5*uRes)/min(uRes.x,uRes.y);
  vec2 dm=q-m;float md=length(dm);
  q+=dm/(md+1e-4)*.034*exp(-md*11.);q+=vec2(sin(uTime*9.+r1*60.),abs(sin(uTime*7.+r3*50.)))*.007*exp(-md*13.);
  float bok=step(.986,fract(r4*7.31))*(1.-air);
  float base=mix(1.5,3.,fract(r2*13.7))*(bok>.5?5.5:1.);
  float raw=base*(5./max(z,.4));
  vec2 vd=q-vec2(0.,uVpY);float vl=length(vd);vec2 dir=vl>1e-4?vd/vl:vec2(0.,1.);
  // moving at β the sky crowds toward where we are heading: aberration cosθ'=(cosθ+β)/(1+βcosθ);
  // (the dust right at the lens is left out, so it does not smear across the light)
  // Doppler D=γ(1+βcosθ') turns what is ahead blue and the edges red, beaming brightens it as D²; backward, β<0, all of it reverses
  float rBt=clamp(uVel*.15,-.45,.45)*uCine*(1.-air)*smoothstep(1.2,4.5,z);
  float rCt=cos(atan(vl/uF)),rCp=clamp((rCt+rBt)/(1.+rBt*rCt),-1.,1.),rTp=acos(rCp);
  float rDp=inversesqrt(1.-rBt*rBt)*(1.+rBt*rCp);
  vl=uF*tan(min(rTp,1.45));q=vec2(0.,uVpY)+dir*vl;
  float spd=abs(uVel)*9.;
  float str=clamp(1.+spd*(.6+.4*uCine)/max(z,.6)*(.4+vl*2.5)*(1.+abs(rBt)*.8),1.,7.+5.*uCine);
  str=mix(str,1.,bok);
  float sz=clamp(raw*str,1.,72.+40.*uCine)*uPx;
  float cocC=uCine*smoothstep(5.,1.,z)*(1.-air)*(1.+abs(rBt)*.7);sz*=1.+cocC*2.4;
  float fog=exp(-z*.034)*smoothstep(.35,2.2,z)*smoothstep(D,D-14.,z);
  float tw=.6+.4*sin(t*(1.5+r4*5.)+r1*60.);
  float br=(air>.5?.6:.45+1.9*exp(-u*4.))*fog*tw*(.75+.45*uLow)*(bok>.5?.13:1.)*min(1.,raw)*(1.+ring*1.8+uQuake*.8)*(1.+uCine*min(spd,6.)*.06);
  float hueArg=mix(z*.017+x*.035+r4*.4+t*.03+uHue, wk.x+r4*.14+y*.012+t*.02, win*.8);
  vec3 iri=pal(hueArg);
  float hot=exp(-u*7.)*(1.-air);
  vec3 col=mix(iri,vec3(1.,.96,.93),.3+.5*hot-win*.15);
  col=mix(col,pal(md*3.+t*.2),exp(-md*6.)*.65);
  float back=clamp(-uDir,0.,1.);
  col=mix(col,vec3(dot(col,vec3(.33)))*vec3(.75,.9,1.15),back*(.6-.35*uCine));
  col*=mix(vec3(1.),rDp>1.?vec3(.72,.9,1.35):vec3(1.3,.85,.62),min(abs(rDp-1.)*.9,.8));
  br*=clamp(pow(rDp,1.3),.3,1.7);
  // a phone's tall frame packs the walls closer to the light: thin them in flight so it does not wash out
  br*=1.-.4*uCine*(1.-smoothstep(.4,.9,uNar));
  if(uMirror<0.)br*=.2;
  br/=1.+cocC*cocC*3.;
  vec3 C=col*br;
  bool hide=z<.3;
  // the loading screen: most particles draw the B, the rest float as dust; on entering they burst into the walls
  if(uMorph<.999&&uMirror>0.){
    float isB=step(-5.,b.x);
    vec3 P=vec3(b*uLogoS,(r3-.5)*.07*uLogoS);
    P.xy+=vec2(sin(t*1.3+r1*40.),cos(t*1.1+r2*40.))*.0022;
    float cy=cos(uTilt.x),sy=sin(uTilt.x),cx=cos(uTilt.y),sx=sin(uTilt.y);
    P=vec3(P.x*cy+P.z*sy,P.y,-P.x*sy+P.z*cy);
    P=vec3(P.x,P.y*cx-P.z*sx,P.y*sx+P.z*cx);
    vec2 qB=P.xy/(1.+P.z*1.4)+vec2(0.,.06);
    vec2 st=(vec2(r1,r2)*2.-1.)*vec2(1.7,1.1)+vec2(sin(t*.07+r3*9.),cos(t*.09+r2*9.))*.06;
    float k=smoothstep(r4*.82,r4*.82+.18,uLoad);
    vec2 qL=isB>.5?mix(st,qB,k):st;
    vec2 dl=qL-m;float mdl=length(dl);qL+=dl/(mdl+1e-4)*.045*exp(-mdl*13.)*isB;
    float bL=isB>.5?(.25+.75*k)*(.55+.45*sin(t*2.2+r1*30.)):.16*(.5+.5*sin(t*.8+r2*20.));
    vec3 cL=isB>.5?mix(pal(b.x*1.1+b.y*.8+t*.05+r4*.12),vec3(1.),.42):vec3(.75,.82,1.);
    float szL=(isB>.5?1.5+r4*1.3:1.+r4*1.8)*uPx;
    float mm=smoothstep(r4*.4,r4*.4+.6,uMorph);
    vec2 burst=qL*(1.+mm*3.);
    float e=mm*mm*(3.-2.*mm);
    vec2 qC=hide?burst*1.6:q;
    q=mix(burst,qC,e);
    C=mix(cL*bL*1.2,hide?vec3(0.):C,e);
    sz=mix(szL*(1.+mm*2.),sz,e);
    vec2 bd=q-vec2(0.,.06);float bl=length(bd);
    dir=mix(bl>1e-4?bd/bl:vec2(0.,1.),dir,e);
    str=mix(1.+mm*(1.-mm)*14.,str,e);
    hide=hide&&e>.98;
  }
  if(uMirror<0.)C*=1.-uBH;
  // the black hole: every particle of the corridor ends up on an orbit around it
  if(uBH>.001&&uMirror>0.){
    float isHalo=step(.6,fract(r4*3.7+r1*.31));
    float Rr=isHalo>.5?2.4+pow(r2,.85)*13.:1.75+pow(r2,1.6)*8.;
    // Kepler: ω ∝ r^-3/2; close to the hole time itself runs slow, dτ/dt = √(1 − rs/r)
    float om=1.5*pow(Rr/1.75,-1.5)*sqrt(max(1.-1.55/Rr,.04));
    float ph=r1*6.2832*13.+r3*6.2832+om*uSpin;
    vec3 P=vec3(Rr*cos(ph),(r4-.5)*.05*Rr,Rr*sin(ph));
    vec3 V=vec3(-sin(ph),0.,cos(ph));
    // the halo orbits lie in tilted planes; at the sea they all fall into one plane
    float tl=isHalo*(r3-.5)*2.8*(1.-uSea),c1=cos(tl),s1=sin(tl);
    P=vec3(P.x*c1-P.y*s1,P.x*s1+P.y*c1,P.z);V=vec3(V.x*c1-V.y*s1,V.x*s1+V.y*c1,V.z);
    float c2=cos(tl*.8),s2=sin(tl*.8);
    P=vec3(P.x,P.y*c2-P.z*s2,P.y*s2+P.z*c2);V=vec3(V.x,V.y*c2-V.z*s2,V.y*s2+V.z*c2);
    float ci=.9855,si=.1700;
    P=vec3(P.x,P.y*ci+P.z*si,P.z*ci-P.y*si);V=vec3(V.x,V.y*ci+V.z*si,V.z*ci-V.y*si);
    float lyN=0.,lyF=0.;
    {float lyr=fract(r2*17.3+r4*3.1);
      if(isHalo>.5&&lyr<.46){bool nr=lyr<.09;lyN=nr?1.:0.;lyF=1.-lyN;
        float zl=nr?-uZc+2.2+fract(r3*7.9)*6.5:26.+fract(r3*5.3)*44.;
        float zr=(uZc+zl)/uZc,sr=(nr?.6+2.6*sqrt(fract(r1*9.7)):.3+3.4*sqrt(fract(r1*9.7)));
        float an=r1*6.2832*7.+uSpin*(nr?.05:.11);
        P=vec3(sr*cos(an)*1.7*zr,(fract(r4*13.3)-.5)*2.4*zr+sr*sin(an)*.35*zr,zl);
        V=vec3(-sin(an),0.,cos(an));}}
    vec3 own=mix(iri,vec3(1.,.96,.93),.3);
    float roleW=0.;vec3 roleC=own;float roleB=1.;
    // the mould: dot-lattice cubes and figures (Recursive Surface Erosion), eroding as you scroll
    float cageW=0.,gG=0.;
    if(uCage>.001&&c.x>.5&&abs(c.x-2.)>.5){
      float id=c.x;vec3 P2;float bB;
      if(id<3.5){int k=int(id-.5);vec4 pr=k==0?uPr[0]:k==1?uPr[1]:uPr[2];float fk=float(k);
        vec3 cp=c.yzw;
        float ax=abs(cp.x),ay=abs(cp.y),az=abs(cp.z),mxa=max(ax,max(ay,az)),mda=ax+ay+az-mxa-min(ax,min(ay,az));
        float edg=step(.9,mda);
        cp=mix(cp,normalize(cp)*1.25,.16+.12*sin(uCM*.9+fk*2.));
        float tw=sin(uCM*.6+fk)*.35*cp.y,ct=cos(tw),st=sin(tw);cp=vec3(cp.x*ct-cp.z*st,cp.y,cp.x*st+cp.z*ct);
        cp*=1.+(vn(cp*2.2+vec3(uCM*.4+fk*7.,t*.13,fk))-.5)*(.22+uEro*.5);
        cp+=(vec3(hh(r1*7.3),hh(r2*5.9),hh(r3*4.1))-.5)*uEro*.25;
        float ya=t*(.07+fk*.025)+uCM*.35+fk*2.1,pa=.45+.3*fk+.1*sin(t*.1+fk);
        cp=vec3(cp.x*cos(ya)+cp.z*sin(ya),cp.y,-cp.x*sin(ya)+cp.z*cos(ya));
        cp=vec3(cp.x,cp.y*cos(pa)-cp.z*sin(pa),cp.y*sin(pa)+cp.z*cos(pa));
        float wn=vn(cp*1.3+vec3(fk*3.,t*.4,t*.12));
        float worm=smoothstep(.06,0.,abs(wn-.5))*step(.45,vn(cp*.6-vec3(t*.12+fk)));
        P2=pr.xyz+cp*pr.w*(1.+.02*sin(t*.8+fk));
        bB=2.4+edg*4.5+worm*7.;
      }else{int k=int(id-3.5);vec4 pr=k==0?uPr[3]:k==1?uPr[4]:uPr[5];float fk=float(k);
        vec2 fp=c.yz;
        // erosion: the lattice is pushed along a slow noise field; harder when you scroll
        vec2 ew=vec2(vn(vec3(fp*5.,uCM*.4+fk*5.+t*.05)),vn(vec3(fp*5.+9.,uCM*.4+t*.05+fk)))-.5;
        fp+=ew*(.035+uEro*.16);
        fp*=1.+.018*sin(t*.7+fk*2.);
        P2=pr.xyz+vec3(fp*pr.w,(hh(r1*9.1)-.5)*.12*pr.w);
        bB=c.w*c.w*(k==0?6.:k==1?3.2:5.)*(.8+.2*sin(t*1.3+r1*40.));
      }
      float hgt=id<3.5?clamp(c.z*.5+.5,0.,1.):clamp(c.z+.5,0.,1.);
      float dcs=fract(r3*13.1+r1*7.7)*.6+hgt*.16;
      float tau=clamp((uCage-dcs)/.24,0.,1.),ws=smoothstep(.15,1.,tau);
      float trr=clamp((tau-.22)/.78,0.,1.),tb=trr-1.,wb=1.+2.4*tb*tb*tb+1.4*tb*tb;
      float ra=max(length(P),.05),rb=max(length(P2),.05);vec3 d0=P/ra,d1=P2/rb;
      float aA=3.2*smoothstep(0.,.85,tau),cA=cos(aA),sA=sin(aA);vec3 dA=vec3(d0.x*cA-d0.z*sA,d0.y,d0.x*sA+d0.z*cA);
      vec3 dr=normalize(mix(dA,d1,smoothstep(.3,1.,tau))+1e-4);
      P=dr*exp(mix(log(ra),log(rb),wb));
      cageW=ws;
      roleC=mix(roleC,vec3(.93,.95,1.),ws);roleB=mix(roleB,bB*(1.+1.2*sin(3.1416*tau)),smoothstep(0.,.5,tau));
      // prism glints: every dot is a tiny facet; it flashes only when it mirrors the orb's light into the eye,
      // n·h ≈ 1 with h the half vector between light and eye (Blinn); moving the mouse or tilting the phone moves the eye,
      // so other facets catch it. the colour is the facet's own spectral split, a thin rainbow on a black-and-white scene
      vec3 nf=normalize(vec3(hh(r1*3.7),hh(r2*6.1),hh(r4*2.9))-.5+1e-4);
      float na=t*.25+r1*6.2832,cn=cos(na),sn=sin(na);nf=vec3(nf.x*cn-nf.z*sn,nf.y,nf.x*sn+nf.z*cn);
      vec3 lv=normalize(-P2+1e-4),ev=normalize(vec3(uCam*uZc*.3,-uZc)-P2);
      float gli=pow(max(dot(nf,normalize(lv+ev)),0.),110.)*ws;gG=gli;
      roleC=mix(roleC,pal(dot(nf,ev)*2.+r2+t*.05)*1.5,min(gli*1.6,1.));roleB*=1.+gli*9.;
      // and a slow, sparse twinkle
      roleB*=.85+.4*pow(.5+.5*sin(t*(.7+r4*1.9)+r2*50.),12.);
    }
    // the sea: the disk falls flat and spreads into a water surface; Gerstner waves with deep-water dispersion ω = √(g·k)
    float es=0.;vec3 PS=P;
    if(uSea>.001){
      float dS=fract(r1*5.1+r2*3.3)*.35;es=smoothstep(dS,dS+.65,uSea);
      float Rs=Rr*mix(1.,3.4,es)*(1.+isHalo*.5*es);
      vec2 X=vec2(Rs*cos(ph),Rs*sin(ph)+10.*es);
      vec3 wv=vec3(0.);
      for(int i=0;i<3;i++){float fi=float(i);vec2 dw=normalize(vec2(cos(fi*2.1+.4),sin(fi*2.1+.4)));
        float k=.35+fi*.28,A=.32/(1.+fi*1.3),w=sqrt(9.8*k),th=k*dot(dw,X)-w*t*.55;
        wv.xz+=.7*A*dw*cos(th);wv.y+=A*sin(th);}
      float rr=length(X-vec2(0.,10.*es));
      wv.y+=.22*sin(rr*1.5-t*2.)*exp(-rr*.07);
      float hc=mix(1.7,-3.2,uDive);
      PS=vec3(X.x+wv.x,-hc+wv.y*mix(.25,1.,es),X.y+wv.z-6.*es);
      P=mix(P,PS,es);
      roleC=mix(roleC,mix(own,vec3(.55,.9,1.),.45),es);roleB=mix(roleB,1.5,es*(1.-uDive));
    }
    // the deep: marine snow, coral that grows, plankton that pulses with the sound; some stay on the surface overhead
    float ed=0.,cVis=1.,isCor=0.,snowK=0.,fishK=0.,bubK=0.,arcK=0.,irW=0.;
    if(uDeep>.001){
      float rl=fract(r4*7.7+r1*.37),dD=fract(r2*9.1+r3*.7)*.4;ed=smoothstep(dD,dD+.6,uDeep);
      vec3 Pd=PS;vec3 cd=mix(own,vec3(.6,.92,1.),.5);float bd=1.;
      float nw=mix(.6,1.,uNar);vec3 Nn=vec3(0.,1.,0.);float fd=400.;vec3 bdy=vec3(.1,.15,.4);float irK=0.;
      // marine snow, sinking slowly through the water: far specks fine and crisp, mid ones around the orb,
      // a few soft discs right at the lens; each layer is sized to cover the screen at its depth
      if(rl<.36){snowK=1.;bok=0.;float ly=fract(r3*7.7),nr=step(ly,.0012),fr=step(.48,ly);
        float zz=nr>.5?-10.8+r4*2.:fr>.5?7.+r4*36.:-4.+r4*10.;
        float sp=(uZc+zz)/uZc/uOrb.z,ex=.5*uRes.x/min(uRes.x,uRes.y)*sp*1.15,ey=.5*uRes.y/min(uRes.x,uRes.y)*sp*1.15;
        float vs=(.05+.06*r3)*(nr>.5?.5:1.)*sp*uOrb.z*1.6;
        Pd=vec3((r1*2.-1.)*ex+sin(t*.23+r4*30.)*.18*sp,ey-mod(r2*2.*ey+t*vs,2.*ey),zz);
        Pd.x+=.25*sin(t*.11+Pd.y*.3/sp+r1*9.)*sp*uOrb.z*2.;
        cd=mix(vec3(.92,.97,1.),vec3(.7,.88,.95),fr);bd=nr>.5?.55:fr>.5?.42:.7;
        bd*=.6+.8*pow(fract(r2*31.7),3.);}
      else{bd=0.;Pd=vec3(0.,0.,90.);killP=step(.999,ed);}
      irW=irK;
      P=mix(P,Pd,ed);roleC=mix(roleC,cd,ed);roleB=mix(roleB,bd,ed);
    }
    // the cinema: dust drifting in the projector beam (Tyndall scattering); the rest of the room barely lit
    float eu=0.;
    if(uDust>.001){
      float dd=fract(r1*3.3+r4*5.1)*.4;eu=smoothstep(dd,dd+.6,uDust);
      float inB=step(.3,fract(r1*9.7)),sb=pow(r2,.8);
      vec3 A=vec3(0.,uStrip.z+7.5,-5.),Bp=vec3((r3*2.-1.)*uStrip.x,uStrip.z+(fract(r4*7.3)*2.-1.)*uStrip.y,6.);
      vec3 Pb=mix(A,Bp,sb)+vec3(sin(t*.23+r1*40.),cos(t*.19+r2*40.),sin(t*.17+r3*40.))*.22*sb;
      vec3 Po=vec3((r1*2.-1.)*13.,(r2*2.-1.)*6.,r3*30.-3.)+vec3(sin(t*.2+r4*20.),cos(t*.15+r1*9.),0.)*.3;
      vec3 Pu=inB>.5?Pb:Po;
      P=mix(P,Pu,eu);
      roleC=mix(roleC,inB>.5?mix(own,vec3(1.,.95,.86),.6):vec3(.6,.6,.65),eu);
      roleB=mix(roleB,inB>.5?.55/(.25+sb):.08,eu);
    }
    float Zd=uZc+P.z;
    vec2 bq=P.xy;
    // gravitational lens of a point mass: images at θ± = (β ± √(β²+4θE²))/2, magnified by μ±
    float lens=smoothstep(-.3,1.2,P.z)*uLens*(1.-cageW)*(1.-es);
    float be=max(length(bq),1e-3),thE=1.55,sq=sqrt(be*be+4.*thE*thE);
    float sec=step(fract(r4*5.3),.3)*step(0.,P.z);
    float th=mix(.5*(be+sq),.5*(be-sq),sec);
    float uu=be/thE,mu=(uu*uu+2.)/(2.*uu*sqrt(uu*uu+4.));mu=sec>.5?mu-.5:mu+.5;
    bq=mix(bq,bq/be*th,lens);
    float secHide=sec*lens*step(abs(th),1.1);
    // relativistic beaming: D = √(1-β²)/(1-β·n), brightness ∝ D³
    float vb=.42*sqrt(1.75/Rr)*(1.-cageW)*(1.-es),bl=-V.z*vb;
    float Dp=sqrt(1.-vb*vb)/(1.-bl);
    vec2 qb=uOrb.xy+bq*uOrb.z*uZc/max(Zd,.3);
    // motion parallax: the viewer sways with the pointer; the orb's plane stays put, nearer things slide against farther ones
    qb-=uCam*(uZc/max(Zd,.3)-1.)*uOrb.z*.9*(1.-es)*(1.-lyN*(1.-es));
    if(ed>.001&&abs(uRp.z)>.001){vec2 dq=qb-uRp.xy;float rq=length(dq);
      
      if(fishK>.5){qb+=dq/(rq+.01)*exp(-rq*rq/.03)*uRp.z*ed*.13;}}
    float rpk=0.;
    if(cageW>.001&&abs(uRp.z)>.001){vec2 dq=qb-uRp.xy;float rq=length(dq),sg=.07+.02*hh(r2*3.3);
      rpk=exp(-rq*rq/(sg*sg))*cageW*uRp.z;qb+=dq/(rq+.012)*rpk*.04*(.7+.6*hh(r4*5.1));}
    // the orb hides what is behind it; what passes in front stays bright
    float occl=step(0.,P.z)*smoothstep(uOrb.z*1.06,uOrb.z*.86,length(qb-uOrb.xy))*uOV*(1.-cageW);
    float fo=step(P.z,0.)*smoothstep(uOrb.z*1.3,uOrb.z*.72,length(qb-uOrb.xy))*uOV*(1.-cageW)*(1.-es);
    float hb=exp(-(Rr-1.75)*.45)*(1.-isHalo)*(1.-es)*(1.-cageW);
    vec3 cb=mix(roleC,vec3(1.,.97,.95),hb*.45);
    cb=mix(cb,cb*uLC*1.25,.22*(1.-irW*ed));
    cb*=mix(vec3(1.15,.92,.78),vec3(.82,.94,1.18),smoothstep(.85,1.18,Dp));
    float tw=.6+.4*sin(t*(1.5+r4*5.)+r1*60.);
    float brb=(isHalo>.5?.36:.5+1.4*hb)*mix(1.,roleB,max(max(cageW,es),max(ed,eu)))*clamp(Dp*Dp*Dp,.3,3.)*mix(1.,clamp(mu,.3,3.),lens)*(1.-occl)*(1.-secHide)*tw;
    brb*=1.+.55*uOV*exp(-length(P)*.45)*(1.-es);brb*=1.+max(rpk,0.)*.5;
    brb*=mix(1.,.72,uCage*(1.-cageW));
    brb*=mix(1.,.22+4.2*shaftI(qb,t),snowK*ed);
    // water swallows red first: I = I0·e^(−σd)
    cb*=mix(vec3(1.),exp(-vec3(.085,.032,.018)*max(Zd,0.)),es*.85*(1.-.6*isCor*ed)*(1.-.8*arcK*ed)*(1.-.5*irW*ed));
    // depth of field: circle of confusion ∝ |1/Zd − 1/Zf|; out-of-focus points grow, dim and open into bokeh discs
    // focus sits on the orb; in front it softens a little, behind it opens up much more with distance
    float coc=Zd<uFocus?(uFocus/max(Zd,.3)-1.)*.42:(1.-uFocus/Zd)*1.6;
    coc=mix(coc,coc*1.35,lyN*(1.-es));coc=mix(coc,Zd<uFocus?coc*1.6:min(coc,.22),snowK*ed);coc=mix(coc,min(coc,.45),fishK*ed);coc=mix(coc,min(coc,.35),lyF*(1.-es));
    // the ring takes the cubes' dot grain: fewer, crisper points with a wide spread of brightness
    float szb=mix((1.55+r4*1.15)*clamp(14./max(Zd,.3),.5,4.)*(bok>.5?3.2:1.),(1.7+r4*.7)*clamp(14./max(Zd,.3),.5,4.),cageW)*uPx;
    brb*=mix((.45+1.1*pow(fract(r2*37.1),3.))*1.35,1.,max(cageW,es));
    szb=max(szb,1.35*uPx)*(1.+gG*1.4)*(1.+.9*irW*ed);brb*=1.-.35*irW*ed;brb*=mix(1.,exp(-max(Zd-16.,0.)*.035),snowK*ed);
    float dofK=1.+.45*(1.-es);szb*=1.+coc*1.8*dofK;brb/=1.+coc*coc*1.8*dofK;
    // aerial perspective (Leonardo): distance lowers contrast and cools the light
    float aer=smoothstep(15.,42.,Zd)*(1.-es);brb*=1.-.45*aer;cb=mix(cb,vec3(dot(cb,vec3(.33)))*vec3(.85,.9,1.05),aer*.6);
    brb*=smoothstep(.3,1.2,Zd)*(bok>.5?.16:1.);
    brb*=mix(1.,1.6,lyN*(1.-es))*mix(1.,.75,lyF*(1.-es));
    brb*=1.-.93*fo;szb*=1.+4.6*fo;
    szb=min(szb,90.*uPx);
    float bokB=max(bok,step(1.1,coc));
    vec2 db=normalize(V.xy+vec2(1e-4,0.));
    float strb=mix(1.+min(om*vb*5.,3.),1.,bokB);strb=mix(strb,2.4,fishK*ed);bokB=max(bokB,bubK*ed);
    // the morph from the corridor is a logarithmic spiral around the hole
    float dl=fract(r1*17.3+r2*7.1)*.42;
    float e=smoothstep(dl,dl+.58,uBH);
    vec2 qh=hide?uOrb.xy+normalize(vec2(r1-.5,r2-.5)+1e-4)*(2.2+r3):q;
    vec2 vh=qh-uOrb.xy;float rh=max(length(vh),1e-3),ah=atan(vh.y,vh.x);
    ah+=uBH*(1.-e)*2.4/(.35+rh);
    vec2 vv=qb-uOrb.xy;float rb=max(length(vv),1e-3),ab=atan(vv.y,vv.x);
    float ang=ah+mod(ab-ah,6.2832)*e;
    float rr=exp(mix(log(rh),log(rb),e));
    q=uOrb.xy+rr*vec2(cos(ang),sin(ang));
    C=mix(hide?vec3(0.):C,cb*brb,e);
    sz=mix(hide?szb:sz,szb,e);
    dir=normalize(mix(dir,db,e)+vec2(1e-4,0.));
    str=mix(str,strb,e);
    bok=mix(bok,bokB,step(.5,e));
    hide=hide&&e<.01;
  }
  if(uHole.z>0.&&uMirror>0.&&uMorph>.95&&fract(r4*13.37+r2*.31)<.06){
    float cyc=fract(t*.04+r1*3.7+r3*.9);
    float k=smoothstep(0.,.22,cyc)*(1.-smoothstep(.8,1.,cyc));
    float rO=uHole.z*(1.3+2.1*fract(r3*7.7));
    float an=t*1.1*pow(uHole.z*1.3/rO,1.5)+r2*6.2832;
    vec2 orb=uHole.xy+vec2(cos(an)*rO,sin(an)*rO*.11);
    vec2 q0=hide?uHole.xy+vec2((r1-.5)*1.6,.55+r2*.3):q;
    vec2 v0=q0-uHole.xy,v1=orb-uHole.xy;
    float a0=atan(v0.y,v0.x),a1=atan(v1.y,v1.x),ke=k*k*(3.-2.*k);
    float aa=a0+mod(a1-a0+3.1416,6.2832)-3.1416;aa=mix(a0,aa,ke)+(1.-ke)*ke*2.;
    float rr2=exp(mix(log(max(length(v0),1e-3)),log(length(v1)),ke));
    q=uHole.xy+rr2*vec2(cos(aa),sin(aa));
    vec3 own=hide?vec3(1.,.8,.55)*.6:C;
    float lum=dot(own,vec3(.3,.59,.11));
    own=mix(own,vec3(lum)*1.1,uTheme.x);own=mix(own,mix(vec3(.08,.5,.62),vec3(.5,.95,1.),fract(r4*3.1))*max(lum,.25)*1.4,uTheme.y);
    float near=exp(-(rO/uHole.z-1.3)*.9);
    float back=step(0.,sin(an))*step(abs(cos(an))*rO,uHole.z*.9);
    C=mix(C,own*(.5+.8*near)*(1.-back*.9)*(.75+.25*sin(t*(1.5+r4*5.)+r1*60.)),ke);
    sz=mix(sz,(1.1+r4*1.4)*uPx*1.5,ke);
    dir=normalize(mix(dir,vec2(-sin(an),cos(an)*.11),ke)+vec2(1e-4,0.));str=mix(str,1.+2.*near,ke);
    hide=hide&&ke<.01;
  }
  if(uSwl>.001&&!hide){
    // the whole field wheels round the orb. Angular speed follows Kepler, omega ~ r^-3/2, so it shears into spiral arms;
    // the points streak along their orbits and take the spectrum by angle, as in the flight from the start into MOLD
    vec2 sv=q-uOrb.xy;float sr=max(length(sv),1e-3),sa=atan(sv.y,sv.x),kw=min(pow(.32/max(sr,.06),1.5),4.);
    float sA=uSwA*kw;q=uOrb.xy+sr*vec2(cos(sa+sA),sin(sa+sA));
    float sw=uSwl*kw;vec2 tg=vec2(-sin(sa+sA),cos(sa+sA));
    dir=normalize(mix(dir,tg,min(uSwl*1.5,1.))+vec2(1e-5,0.));str=mix(str,clamp(1.+sw*4.,1.,8.),uSwl);
    float lu=dot(C,vec3(.3,.59,.11));vec3 ir=.5+.5*cos(6.2832*(sa/6.2832+sA*.08+sr*1.7+r2*.25+vec3(0.,.33,.67)));
    C=mix(C,ir*max(lu,.07)*(2.8+1.6*sw),uSwl*.9);
  }
  if(uSuck>.001&&!hide){
    // MOLD -> the sea: every particle falls into the orb on a tightening spiral, accelerating (e^2), some a little later.
    // The angle it gains grows as 1/r, as if its angular momentum were kept while it falls; it is swallowed at the rim
    float skD=fract(r1*7.31+r3*3.71+r2*1.3)*.4,skE0=smoothstep(skD,skD+.6,uSuck),skE=skE0*skE0,skP=max(skE-.035,0.);
    vec2 skV=q-uOrb.xy;float skR=max(length(skV),1e-3),skA=atan(skV.y,skV.x),skT=uOrb.z*.3,skK=.07*(.7+.6*r4);
    float skRn=exp(mix(log(skR),log(skT),skE)),skRp=exp(mix(log(skR),log(skT),skP));
    vec2 skN=uOrb.xy+skRn*vec2(cos(skA+skK*(1./skRn-1./skR)),sin(skA+skK*(1./skRn-1./skR)));
    vec2 skQ=uOrb.xy+skRp*vec2(cos(skA+skK*(1./skRp-1./skR)),sin(skA+skK*(1./skRp-1./skR)));
    vec2 skM=skN-skQ;q=skN;
    dir=normalize(mix(dir,normalize(skM+vec2(1e-5,0.)),skE0)+vec2(1e-5,0.));
    str=mix(str,clamp(1.+length(skM)*70.,1.,10.),skE0);
    bok=mix(bok,0.,step(.25,skE0));sz*=mix(1.,.75,skE);
    C*=(1.+2.2*skE)*smoothstep(skT,skT*2.4,skRn);
  }
  vec2 ndc=q*2.*min(uRes.x,uRes.y)/uRes;
  {float fl=mix(smoothstep(-.98,-.62,ndc.y),1.,smoothstep(3.,7.,z)*step(0.,uMirror))*mix(1.,smoothstep(-.98,-.55,ndc.y),step(uMirror,0.));C*=mix(fl,1.,clamp(uBH,0.,1.));}
  vCol=C*uFade;vDir=dir;vStr=str;vBok=bok;
  gl_PointSize=sz;
  gl_Position=(hide||killP>.5)?vec4(3.,3.,0.,1.):vec4(ndc,0.,1.);
}`;
  const FS_ORB = COMMON + `
uniform vec2 uRes,uHv;uniform vec3 uOrb,uLC;uniform sampler2D uVid;uniform float uTime,uVA,uOpen,uVis,uPush,uHov,uLit,uSeaR,uWo;
float hs(float n){return fract(sin(n*91.7)*43758.5453);}
vec3 vid(vec2 uv){return texture2D(uVid,clamp(uv,0.,1.)).rgb;}
vec4 orbAt(vec2 q){
  float R=uOrb.z,d=length(q)/R,T=uTime;
  // the rim is torn into horizontal strips that jitter (Shutter Orb)
  float sl=floor((q.y/R)*13.),tk=floor(T*9.);
  float jag=(hs(sl+tk*1.37)-.5)*.07*(.6+uPush*1.5)+(hs(sl*3.1+floor(T*3.))-.5)*.035;
  float e=1.+jag+.012*sin(q.y/R*40.+T*3.);
  float op=smoothstep(hs(sl*7.3)*.55,hs(sl*7.3)*.55+.45,uOpen);
  vec2 vq=q/R;float dd=min(dot(vq,vq),1.);
  vq*=mix(.78,1.,sqrt(1.-dd));
  vq.x+=jag*1.4*step(.6,hs(sl+tk));
  float z=.92/(1.+uPush*.6);
  vec2 fit=vec2(.5*min(1.,1./uVA),.5*min(1.,uVA));
  vec2 uv=.5+vec2(vq.x,-vq.y)*fit*z;
  vec2 ca=vq*.012*(1.+d*d*2.+uPush*3.);
  vec3 v=vec3(vid(uv+ca).r,vid(uv).g,vid(uv-ca).b);
  v=pow(v,vec3(1.05))*1.08;v=v/(1.+v*.35)*1.2;
  v=mix(v,v+pal(d*1.3+q.y/R*.6+T*.12)*.14,smoothstep(.55,1.,d));
  // light wrap: the rim burns white in the work's own light and bleeds over the picture
  v=mix(v,(.65+uLC*.5),pow(smoothstep(.7,1.,d),4.)*.6);
  float m=smoothstep(e+.015,e-.11,d);
  vec3 sph=vec3(.006,.008,.012)+uLC*pow(d,7.)*.5;
  vec3 ins=mix(sph*(1.-uLit),v,op);
  vec3 ring=vec3(exp(-abs(d-e*1.014)*34.),exp(-abs(d-e)*34.),exp(-abs(d-e*.986)*34.))*(.5+.5*op);
  float ou=max(d-e,0.),an=atan(q.y,q.x);
  // halo: soft light in the work's colour, a thin-film rainbow band and a fine diffraction ring
  vec3 halo=mix(vec3(.92,.95,1.),uLC,.6)*(exp(-ou*4.2)*.17+exp(-ou*1.1)*.05)
     +pal(d*2.2-T*.08+an*.16)*exp(-abs(d-1.34)*7.)*.16
     +pal(d*5.-T*.15+.3)*exp(-abs(d-1.13)*24.)*.14
     +pal(an*.5+T*.05)*exp(-abs(d-1.62)*14.)*.05;
  halo*=.45+op*.8;
  // water light around the orb: the caustic net flows slowly in a soft band and breathes, as light does under a swell
  if(uSeaR>.001){float bd=smoothstep(.98,1.1,d)*smoothstep(1.85,1.25,d);
    float cs=caus(q/R*1.25+vec2(T*.004,-T*.003),T*.22),br=.55+.45*sin(T*.37+sin(T*.23)*1.4);
    halo+=mix(vec3(.6,.9,1.),vec3(1.,.93,.82),cs)*cs*bd*br*1.1*uSeaR+vec3(.2,.55,.65)*bd*.05*uSeaR;}
  // fourth dimension: pushing in, the picture's edge streams outward into space
  vec2 eu=.5+vec2(cos(an),-sin(an))*fit*z*.97;
  float ray=pow(.5+.5*sin(an*90.+hs(floor(an*30.))*6.),3.);
  vec3 ext=vid(eu)*(1.4+uLC)*exp(-ou*mix(9.,.9,uPush))*(.25+.75*ray)*uPush*1.6*op*step(.001,ou);
  // Shutter Orb: vertical light smeared out of the sphere, a bright sliver on one side, iridescent tint inside
  float vs=pow(vn(vec3(q.x/R*7.,T*.25,1.)),2.5)*exp(-max(abs(q.y)/R-.75,0.)*1.6)*exp(-max(abs(q.x)/R-.9,0.)*2.2);
  vec3 ext2=mix(vec3(.9,.94,1.),pal(q.x/R*.4+T*.05),.35)*vs*.3*(.4+.6*op)*step(.98,d);
  ext2+=vec3(1.)*exp(-abs(q.x/R+e*1.04)*28.)*exp(-pow(q.y/R,2.)*2.2)*.5*op;
  vec3 glow=(ring*mix(vec3(.92,.95,1.),uLC,.35)*1.1+halo)*(1.+uPush*.8)+ext+ext2;
  ins=mix(ins,vec3(1.7,1.66,1.6),uWo);glow*=1.+3.*uWo;
  return vec4((ins*m+glow)*uVis,m*uVis*mix(1.-uLit,1.,op));
}
void main(){
  float mn=min(uRes.x,uRes.y);
  vec2 q=(gl_FragCoord.xy-.5*uRes)/mn-uOrb.xy;
  if(length(q)>uOrb.z*3.6+uPush*2.){gl_FragColor=vec4(0.);return;}
  vec2 hv=uHv*uHov;
  if(length(hv)<.003){gl_FragColor=orbAt(q);return;}
  // hover: the orb splits into a spectrum trailing the pointer (Hover ref)
  vec3 c=vec3(0.),ws=vec3(0.);float a=0.,wa=0.;
  for(int i=0;i<7;i++){float k=float(i)/6.;float w=exp(-k*.9);
    vec4 s=orbAt(q-hv*k);vec3 sp=mix(pal(k*.9+.02+uTime*.05)*1.25,vec3(1.),.1*(1.-k))+(i==0?vec3(.6):vec3(0.));
    c+=s.rgb*sp*w;ws+=sp*w;a+=s.a*w;wa+=w;}
  gl_FragColor=vec4(c/ws*1.1,a/wa);
}`;
  const FS_FILM = COMMON + `
uniform vec2 uRes;uniform sampler2D uV0,uV1,uV2,uV3,uWave;uniform float uTime,uOn,uOff,uFH,uCy,uLit;
float hs(float n){return fract(sin(n*91.7)*43758.5453);}
vec3 tex(float k,vec2 uv){uv=clamp(uv,.002,.998);if(k<.5)return texture2D(uV0,uv).rgb;if(k<1.5)return texture2D(uV1,uv).rgb;if(k<2.5)return texture2D(uV2,uv).rgb;return texture2D(uV3,uv).rgb;}
float rbox(vec2 p,vec2 b,float r){vec2 d=abs(p)-b+r;return length(max(d,0.))+min(max(d.x,d.y),0.)-r;}
void main(){
  float mn=min(uRes.x,uRes.y);
  vec2 q=(gl_FragCoord.xy-.5*uRes)/mn;q.y-=uCy;
  float FH=uFH,FW=FH*16./9.,gap=FH*.16,pitch=FW+gap,SH=FH*.5+FH*.25;
  q.y+=.03*q.x*q.x; // the strip bows a little, as it does leaving the reel
  if(abs(q.y)>SH+FH*.45){gl_FragColor=vec4(0.);return;}
  float x=q.x/pitch+uOff,k=floor(x+.5),u=(x-k)*pitch,t=uTime;
  float fl=.94+.06*hs(floor(t*24.));
  float lit=exp(-q.x*q.x*1.4)*uLit+.22; // the projector beam lights the middle of the strip
  float inS=smoothstep(.002,-.002,abs(q.y)-SH);
  vec3 col=vec3(.12,.08,.05)*lit*inS;float a=inS*.94;
  // sprocket holes, four per frame; the light shines straight through them
  float hy=FH*.5+FH*.16,hp=pitch*.25,hx=mod(q.x+uOff*pitch+hp*.5,hp)-hp*.5;
  float hole=smoothstep(.0015,-.0015,rbox(vec2(hx,abs(q.y)-hy),vec2(hp*.2,FH*.05),FH*.018));
  col=mix(col,vec3(1.,.96,.88)*lit*1.15,hole*inS);
  // the picture
  bool real=k>-.5&&k<3.5;
  float inF=smoothstep(.0015,-.0015,rbox(vec2(u,q.y),vec2(FW*.5,FH*.5),FH*.03));
  vec2 uv=vec2(u/FW+.5,.5-q.y/FH);
  vec3 pic=real?tex(k,uv)*fl*(.4+.6*lit)*1.15:vec3(.04,.03,.02)*lit;
  col=mix(col,pic,inF);
  // optical soundtrack: a variable-area track between picture and holes; its width is the sound playing now
  float ly=-(FH*.5+FH*.065),lh=FH*.042;
  float w=abs(texture2D(uWave,vec2(clamp(gl_FragCoord.x/uRes.x,0.,1.),.5)).r-.5)*2.;
  float lane=step(abs(q.y-ly),lh*1.15)*inS;
  float trk=smoothstep(.0012,-.0012,abs(q.y-ly)-lh*(.06+.94*min(w*1.6,1.)))*inS;
  col=mix(col,vec3(.02,.015,.01),lane*.85);
  col+=vec3(1.,.92,.72)*trk*(.55+.9*lit);
  // each picture glows into the dark around it
  float dd=rbox(vec2(u,q.y),vec2(FW*.5,FH*.5),0.);
  vec3 glow=real?tex(k,clamp(uv,0.,1.))*exp(-max(dd,0.)/(FH*.16))*.4*lit*(1.-inF):vec3(0.);
  col+=glow;a=max(a,min(1.,dot(glow,vec3(.4))*2.));
  gl_FragColor=vec4(col*uOn,a*uOn);
}`;
  const FS_P = `precision highp float;
varying vec3 vCol;varying vec2 vDir;varying float vStr,vBok;
float spr(vec2 pc){vec2 d2=vec2(dot(pc,vDir),dot(pc,vec2(-vDir.y,vDir.x))*vStr);float d=length(d2);
  if(vBok>.5)return smoothstep(1.,.86,d)*(.45+.55*smoothstep(.55,.95,d));
  return exp(-d*d*6.)+.28*exp(-d*d*1.3);}
void main(){vec2 pc=vec2(gl_PointCoord.x*2.-1.,1.-gl_PointCoord.y*2.);
  float ca=.2;
  gl_FragColor=vec4(spr(pc+vec2(ca,0.))*vCol.r,spr(pc)*vCol.g,spr(pc-vec2(ca,0.))*vCol.b,1.);}`;
  function compile(fs, vs) {
    const mk = (ty, src) => {
      const s = gl.createShader(ty);
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
      return s;
    };
    const p = gl.createProgram();
    gl.attachShader(p, mk(gl.VERTEX_SHADER, vs || VS));
    gl.attachShader(p, mk(gl.FRAGMENT_SHADER, fs));
    if (vs) {
      gl.bindAttribLocation(p, 0, "a");
      gl.bindAttribLocation(p, 1, "b");
      gl.bindAttribLocation(p, 2, "c");
    } else gl.bindAttribLocation(p, 0, "p");
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const U = {};
    const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) {
      const nm = gl.getActiveUniform(p, i).name;
      U[nm.replace("[0]", "")] = gl.getUniformLocation(p, nm);
    }
    return {
      p,
      U
    };
  }
  let cBuf,
    PF,
    wTex,
    PQ,
    PM,
    PP,
    PO,
    PB,
    pBuf,
    tBuf,
    pCount = 0,
    qBuf,
    texLogo,
    texBand,
    fbo = null,
    fboTex = null,
    fboW = 0,
    fboH = 0,
    atlas = {
      w: 1,
      h: 64,
      items: []
    };
  function mkTex(src) {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return t;
  }
  function mkFbo(w, h) {
    if (!glOK) return;
    if (fbo && fboW === w && fboH === h) return;
    if (fbo) {
      gl.deleteFramebuffer(fbo);
      gl.deleteTexture(fboTex);
    }
    fboTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, fboTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, fboTex, 0);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      gl.deleteFramebuffer(fbo);
      fbo = null;
    }
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    fboW = w;
    fboH = h;
  }
  let glOK = !!gl;
  const small0 = Math.min(window.innerWidth, window.innerHeight) < 700 || coarse;
  if (glOK) {
    try {
      PM = compile(FS_MAIN);
      PP = compile(FS_P, VS_P);
      PQ = compile(FS_ORB);
      PF = compile(FS_FILM);
      PO = compile(FS_POST);
      PB = compile(FS_BAND);
    } catch (e) {
      console.error(e);
      glOK = false;
    }
  }
  if (glOK) {
    qBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    pCount = small0 ? 36000 : 80000;
    const arr = new Float32Array(pCount * 4);
    for (let i = 0; i < arr.length; i++) arr[i] = Math.random();
    pBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW);
    tBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, tBuf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pCount * 2).fill(-10), gl.STATIC_DRAW);
    cBuf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, cBuf);
    gl.bufferData(gl.ARRAY_BUFFER, propData(pCount, small0), gl.STATIC_DRAW);
  } else {
    document.body.style.background = "radial-gradient(circle at 50% 45%,#1d1a22,#030306 60%)";
  }
  function buildLogo() {
    return new Promise(res => {
      const img = new Image();
      img.onload = () => {
        const n = 512,
          c = document.createElement("canvas");
        c.width = c.height = n;
        const x = c.getContext("2d");
        x.drawImage(img, 0, 0, n, n);
        const d = x.getImageData(0, 0, n, n),
          a = new Float32Array(n * n);
        for (let i = 0; i < n * n; i++) a[i] = d.data[i * 4] / 255;
        const out = new Uint8Array(n * n),
          q = new Int32Array(n * n);
        let h = 0,
          tl = 0;
        const push = i => {
          if (!out[i] && a[i] < .35) {
            out[i] = 1;
            q[tl++] = i;
          }
        };
        for (let i = 0; i < n; i++) {
          push(i);
          push((n - 1) * n + i);
          push(i * n);
          push(i * n + n - 1);
        }
        while (h < tl) {
          const i = q[h++],
            X = i % n,
            Y = i / n | 0;
          if (X > 0) push(i - 1);
          if (X < n - 1) push(i + 1);
          if (Y > 0) push(i - n);
          if (Y < n - 1) push(i + n);
        }
        const fill = new Float32Array(n * n);
        for (let i = 0; i < n * n; i++) fill[i] = out[i] ? 0 : 1;
        const g = boxBlur(fill, n, n, 2),
          b = boxBlur(boxBlur(boxBlur(fill, n, n, 22), n, n, 22), n, n, 22);
        let bm = 0;
        for (let i = 0; i < n * n; i++) if (b[i] > bm) bm = b[i];
        const lines = [];
        for (let i = 0; i < n * n; i++) if (a[i] > .5) lines.push(i);
        for (let i = 0; i < n * n; i++) {
          d.data[i * 4] = a[i] * 255;
          d.data[i * 4 + 1] = Math.min(255, g[i] * 255);
          d.data[i * 4 + 2] = Math.min(255, b[i] / bm * 255);
          d.data[i * 4 + 3] = 255;
        }
        x.putImageData(d, 0, 0);
        if (glOK) {
          texLogo = mkTex(c);
          const tg = new Float32Array(pCount * 2);
          for (let i = 0; i < pCount; i++) {
            if (Math.random() < .62 && lines.length) {
              const p = lines[Math.random() * lines.length | 0];
              tg[i * 2] = (p % n + Math.random()) / n - .5;
              tg[i * 2 + 1] = .5 - ((p / n | 0) + Math.random()) / n;
            } else {
              tg[i * 2] = -10;
              tg[i * 2 + 1] = -10;
            }
          }
          gl.bindBuffer(gl.ARRAY_BUFFER, tBuf);
          gl.bufferData(gl.ARRAY_BUFFER, tg, gl.STATIC_DRAW);
        }
        res();
      };
      img.onerror = () => res();
      img.src = LOGO_SRC;
    });
  }
  function buildAtlas() {
    const c = document.createElement("canvas"),
      x = c.getContext("2d"),
      H = 64,
      fs = 42;
    const font = `${fs}px VT323, "JetBrains Mono","GAON Event Sans", monospace`;
    x.font = font;
    const gap = 96;
    let w = 0;
    const items = PAGES.map((p, i) => {
      const label = `${String(i + 1).padStart(2, "0")} ${L(p.t).toUpperCase()}${p.tbd ? lang === "ko" ? " · " : " · TBD" : ""}`;
      const lw = x.measureText(label).width;
      const it = {
        label,
        x0: w,
        x1: w + lw,
        i
      };
      w += lw + gap;
      return it;
    });
    const sc = w > 4096 ? 4096 / w : 1;
    c.width = Math.ceil(w * sc);
    c.height = H;
    x.setTransform(sc, 0, 0, 1, 0, 0);
    x.fillStyle = "#000";
    x.fillRect(0, 0, w, H);
    x.font = font;
    x.fillStyle = "#fff";
    x.textBaseline = "middle";
    items.forEach(it => {
      x.fillText(it.label, it.x0, H / 2 + 2);
      x.fillRect(it.x1 + gap / 2 - 3, H / 2 - 3, 6, 6);
    });
    items.forEach(it => {
      it.x0 *= sc;
      it.x1 *= sc;
      it.gap = gap * sc;
    });
    atlas = {
      w: c.width,
      h: H,
      items,
      sc
    };
    if (glOK) {
      if (texBand) gl.deleteTexture(texBand);
      texBand = mkTex(c);
    }
    $("bandList").innerHTML = PAGES.map((p, i) => `<li><button data-p="${p.id}">${L(p.t)}</button></li>`).join("");
    $("bandList").querySelectorAll("button").forEach(b => b.addEventListener("click", () => openPage(b.dataset.p)));
  }
  let scale = 1,
    VPY = -.28,
    FF = .6;
  function resize() {
    const small = Math.min(window.innerWidth, window.innerHeight) < 700;
    scale = (s => {
      try {
        return window.top.__blCap ? window.top.__blCap(s) : s;
      } catch (e) {
        return s;
      }
    })(Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.5) * (small ? .8 : 1)) * (S.qual || 1);
    canvas.width = Math.round(window.innerWidth * scale);
    canvas.height = Math.round(window.innerHeight * scale);
    VPY = -(.5 * window.innerHeight / Math.min(window.innerWidth, window.innerHeight)) * (window.innerWidth < 700 ? .24 : .56);
    if (glOK) {
      gl.viewport(0, 0, canvas.width, canvas.height);
      mkFbo(canvas.width, canvas.height);
    }
  }
  window.addEventListener("resize", () => {
    resize();
    drawCap(S.station, false);
  });
  function hueCss(h, s, l, a = 1) {
    const c = [0, .2, .45].map(o => .5 + .5 * Math.cos(6.2832 * (h + o)));
    const r = c.map(v => Math.round((v * .85 + .08) * 255));
    return `rgba(${r[0]},${r[1]},${r[2]},${a})`;
  }
  function paintStill(cv, i) {
    const w = WORKS[i],
      W = cv.width,
      H = cv.height,
      x = cv.getContext("2d"),
      R = rng(97 * (i + 3)),
      h = w.sig[0];
    x.fillStyle = "#040408";
    x.fillRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, hueCss(h, 0, 0, .18));
    g.addColorStop(.55, hueCss(h + .08, 0, 0, .32));
    g.addColorStop(1, "rgba(0,0,0,.9)");
    x.fillStyle = g;
    x.fillRect(0, 0, W, H);
    x.globalCompositeOperation = "lighter";
    for (let k = 0; k < 9; k++) {
      const cx = W * (.15 + R() * .7),
        cy = H * (.25 + R() * .5),
        r = H * (.08 + R() * .42);
      const rg = x.createRadialGradient(cx, cy, 0, cx, cy, r);
      rg.addColorStop(0, hueCss(h + (R() - .5) * .25, 0, 0, .38 + R() * .3));
      rg.addColorStop(1, "rgba(0,0,0,0)");
      x.fillStyle = rg;
      x.fillRect(0, 0, W, H);
    }
    const ys = H * (.46 + R() * .12);
    const lg = x.createLinearGradient(0, 0, W, 0);
    lg.addColorStop(0, "rgba(255,255,255,0)");
    lg.addColorStop(.5, "rgba(255,255,255,.55)");
    lg.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = lg;
    x.fillRect(0, ys - 1, W, 2);
    x.globalCompositeOperation = "source-over";
    x.strokeStyle = "rgba(240,242,250,.75)";
    x.lineWidth = Math.max(1, W / 500);
    x.beginPath();
    for (let X = 0; X < W; X += 2) {
      const env = Math.sin(X / W * Math.PI);
      const a = (Math.sin(X * .05 * w.sig[2] * .4 + i) * .6 + Math.sin(X * .013 * w.sig[3] * 3 + i * 2) * .4) * H * .08 * env * (.5 + R() * .5);
      x.lineTo(X, ys + a);
    }
    x.stroke();
    const id = x.getImageData(0, 0, W, H);
    for (let p = 0; p < id.data.length; p += 4) {
      const nn = (Math.random() - .5) * 16;
      id.data[p] += nn;
      id.data[p + 1] += nn;
      id.data[p + 2] += nn;
    }
    x.putImageData(id, 0, 0);
    x.fillStyle = "#000";
    x.fillRect(0, 0, W, H * .06);
    x.fillRect(0, H * .94, W, H * .06);
    x.font = `700 ${Math.round(H * .16)}px "Big Shoulders Display","GAON Event Sans", sans-serif`;
    x.fillStyle = "rgba(255,255,255,.1)";
    x.textBaseline = "middle";
    x.fillText(L(w.t), W * .05, H * .28);
  }
  const cap = $("cap");
  const CN_WATCH = {};
  function linkLabel(k) {
    return T[lang][k] || k;
  }
  function drawCap(j, anim = true) {
    if (j < 0) return;
    const st = STOPS[j];
    const small = window.innerWidth < 700;
    let html = "";
    cap.classList.toggle("center", st.kind !== "work");
    $("scrim").classList.toggle("dim", st.kind !== "work");
    if (st.kind === "intro") {
      html = "";
    } else if (st.kind === "outro") {
      html = `<div class="k rise"><span class="ln"></span><b>${T[lang].end}</b><span class="ln"></span></div>
   <h2 class="ttl mid"><span class="prism chars">${chars(T[lang].quote)}</span></h2>
   <div class="acts rise" style="--d:500ms;justify-content:center"><button class="pill" id="capMail">${esc(EMAIL)}</button><button class="pill" data-page="contact">${L(PAGES.find(p => p.id === "contact").t)}</button><button class="pill" data-page="about">${L(PAGES[0].t)}</button></div>
   <div class="hint rise" style="--d:800ms">${T[lang].again}<i></i></div>`;
    } else {
      const w = st.w,
        i = st.i;
      const links = w.links.map(([k, u]) => `<a class="pill${w.noView ? " primary" : ""}" href="${u}" target="_blank" rel="noopener">${linkLabel(k)} ${ICON_OUT}</a>`).join("");
      html = `<div class="k rise"><b>${String(i + 1).padStart(2, "0")}</b><span class="ln"></span><span>${String(WORKS.length).padStart(2, "0")}</span>${w.y ? `<span>· ${w.y}</span>` : ""}</div>
   <h2 class="ttl"><span class="prism chars">${chars(L(w.t))}</span>${w.sub ? `<span class="alt rise" style="--d:300ms">${esc(L(w.sub))}</span>` : ""}</h2>
   <p class="role rise" style="--d:200ms">${esc(L(w.role))}</p>
   <div class="award rise" style="--d:280ms">${ICON_AWARD}<span>${esc(L(w.award))}</span></div>
   ${small ? "" : `<p class="desc rise" style="--d:360ms">${esc(L(w.desc))}</p>`}
   <div class="acts rise" style="--d:440ms">${w.noView ? links : `<button class="pill primary" data-view="${i}">${ICON_PLAY} ${lang === "ko" ? "견줘 듣기" : "Compare"}</button>${small ? "" : links}`}</div>
   ${w.cn && !small ? `<div class="small rise" style="--d:520ms">${T[lang].cn}</div>` : ""}`;
    }
    cap.innerHTML = html;
    cap.classList.toggle("veil", !!(st.w && st.w.noView));
    $("scrim").classList.toggle("deep", !!(st.w && st.w.noView));
    {
      const ct = $("capTop"),
        w = st.w;
      ct.innerHTML = small && w && w.noView ? `<p class="desc rise" style="--d:360ms">${esc(L(w.desc))}</p>` : "";
      if (!anim || reduce) ct.querySelectorAll(".rise").forEach(e => e.style.animation = "none");
    }
    if (!anim || reduce) cap.querySelectorAll(".chars .wd>span,.rise").forEach(e => e.style.animation = "none");
    cap.querySelectorAll("[data-view]").forEach(b => b.addEventListener("click", () => openViewer(+b.dataset.view)));
    cap.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => openPage(b.dataset.page)));
    const cm = $("capMail");
    if (cm) cm.addEventListener("click", () => copyText(EMAIL, cm));
    cap.querySelectorAll("a,button").forEach(b => b.addEventListener("mouseenter", e => {
      audio.tick(e.clientX / window.innerWidth * 2 - 1, 2600);
      pulse(.12);
    }));
    $("depth").textContent = `${String(j).padStart(2, "0")} / ${String(M - 1).padStart(2, "0")}`;
  }
  const K = 9.6,
    Z0 = 2.7;
  let FRAMES = [];
  function buildWorld() {
    const host = $("world");
    host.innerHTML = "";
    FRAMES = [];
    WORKS.forEach((w, i) => {
      const b = document.createElement("button");
      b.className = "frame";
      b.setAttribute("aria-label", L(w.t));
      const fx = document.createElement("span");
      fx.className = "fx";
      const cv = document.createElement("canvas");
      cv.width = 640;
      cv.height = 360;
      paintStill(cv, i);
      const fc = document.createElement("span");
      fc.className = "fc";
      fc.innerHTML = `<span class="fn">${String(i + 1).padStart(2, "0")} · ${esc(L(w.t)).toUpperCase()}</span><span class="fo">${w.nda ? T[lang].nda : T[lang].still}</span>`;
      fx.append(cv, fc);
      b.append(fx);
      b.addEventListener("click", () => {
        const o = FRAMES[i];
        if (o.z > Z0 + 2) {
          goTo(i + 1);
          pulse(.5);
        } else openViewer(i);
      });
      b.addEventListener("mouseenter", e => {
        audio.tick(e.clientX / window.innerWidth * 2 - 1, 2600);
        pulse(.15);
      });
      host.appendChild(b);
      FRAMES.push({
        el: b,
        i,
        st: i + 1,
        cv,
        was: null
      });
    });
  }
  function updateWorld() {
    const W = window.innerWidth,
      H = window.innerHeight,
      mn = Math.min(W, H),
      small = W < 700;
    for (const o of FRAMES) {
      let d = o.st - S.s;
      d -= M * Math.round(d / M);
      const z = d * K + Z0;
      o.z = z;
      const el = o.el;
      if (z < .3 || z > 46 || WORKS[o.i].orb || WORKS[o.i].film) {
        if (el._v !== 0) {
          el.style.visibility = "hidden";
          el.style.pointerEvents = "none";
          el._v = 0;
        }
        o.was = null;
        continue;
      }
      const x = small ? 0 : .95,
        y = small ? 2.95 : 1.95,
        size = small ? 3.9 : 3.25,
        base = small ? 340 : 640;
      const ppu = FF / z * mn,
        sx = W / 2 + x * ppu,
        sy = H / 2 - (y * FF / z + VPY) * mn;
      let op = clamp(1.15 - z / 24, 0, 1) * smoothstep(.3, 1.3, z) * (1 - (S.bhNow || 0));
      const sc = size * ppu / base;
      const near = z < 2.1 ? 2.1 - z : 0;
      el._v = 1;
      el.style.visibility = op > .01 ? "visible" : "hidden";
      el.style.opacity = op.toFixed(3);
      el.style.transform = `translate(${sx.toFixed(1)}px,${sy.toFixed(1)}px) translate(-50%,-50%) scale(${sc.toFixed(4)})`;
      el.style.filter = near > 0 ? `blur(${(near * near * 9).toFixed(1)}px) drop-shadow(${(-near * 14).toFixed(1)}px 0 rgba(255,79,163,.8)) drop-shadow(${(near * 14).toFixed(1)}px 0 rgba(95,230,255,.8)) brightness(${(1 + near * .8).toFixed(2)})` : "";
      el.style.pointerEvents = op > .3 && z > 1.6 ? "auto" : "none";
      el.style.zIndex = String(1000 - Math.round(z * 10));
      const through = z < 1.0;
      if (through && o.was === false && S.vel > 0) {
        pulse(.8);
        S.ringS = 1;
        S.ring = 0;
        S.ringC = [sx * scale, (H - sy) * scale];
        audio.tick(0, 700);
      }
      o.was = through;
    }
  }
  function stopName(j) {
    const st = STOPS[j];
    return st.kind === "intro" ? T[lang].start : st.kind === "outro" ? T[lang].end : L(st.w.t);
  }
  function buildRail() {
    const ol = $("railList");
    ol.innerHTML = STOPS.map((st, j) => `<li style="top:${(j / (M - 1) * 100).toFixed(3)}%"><button class="rk" data-i="${j}" aria-label="${esc(stopName(j))}"><i></i><span>${esc(stopName(j))}</span></button></li>`).join("");
    ol.querySelectorAll(".rk").forEach(b => {
      b.addEventListener("click", () => {
        goTo(+b.dataset.i);
        pulse(.5);
        audio.tick(.8, 1700);
      });
      b.addEventListener("mouseenter", () => audio.tick(.8, 2400));
    });
    S.railOn = -1;
  }
  function updateRail() {
    let p = S.s - M * Math.floor(S.s / M);
    if (p > M - 1) p = (M - 1) * (1 - (p - (M - 1)));
    $("railHead").style.top = (p / (M - 1) * 100).toFixed(2) + "%";
    const st = wrapI(Math.round(S.s));
    if (S.railOn !== st) {
      S.railOn = st;
      $("railList").querySelectorAll(".rk").forEach((b, i) => b.classList.toggle("on", i === st));
    }
  }
  function drawMenu() {
    $("mWorks").textContent = T[lang].works;
    $("mPages").textContent = T[lang].pages;
    $("menuWorks").innerHTML = WORKS.map((w, i) => `<li><button class="mi" data-st="${i + 1}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(L(w.t))}</span><span class="s">${esc(w.y)}</span></button></li>`).join("");
    $("menuList").innerHTML = PAGES.map((p, i) => `<li><button class="mi" data-p="${p.id}"><span class="n">${String(i + 1).padStart(2, "0")}</span><span class="t">${esc(L(p.t))}</span><span class="s">${p.tbd ? T[lang].tbd : ""}</span></button></li>`).join("");
    $("menuWorks").querySelectorAll(".mi").forEach(b => b.addEventListener("click", () => {
      closeAll();
      goTo(+b.dataset.st);
    }));
    $("menuList").querySelectorAll(".mi").forEach(b => b.addEventListener("click", () => openPage(b.dataset.p)));
  }
  function openSheet(id) {
    closeAll(true);
    $(id).classList.add("open");
    $(id).scrollTop = 0;
    $("closeBtn").classList.remove("off");
    if (id === "menu") $("menuBtn").setAttribute("aria-expanded", "true");
    pulse(.4);
    audio.tick(0, 1200);
  }
  window.__t = {
    enter,
    STOPS
  };
  function closeAll(silent) {
    ["menu", "page", "viewer"].forEach(id => $(id).classList.remove("open"));
    $("closeBtn").classList.add("off");
    $("menuBtn").setAttribute("aria-expanded", "false");
    V.open = false;
    if (!silent) pulse(.25);
  }
  const anyOpen = () => ["menu", "page", "viewer"].some(id => $(id).classList.contains("open"));
  function listHTML(items) {
    return `<ul class="list">${items.map(it => `<li><span class="lt">${esc(L(it.t))}</span><span class="ly">${esc(it.y)}</span><span class="lm">${esc(L(it.m))}</span>${it.d ? `<span class="ld">${esc(L(it.d))}</span>` : `<span class="ld" style="color:var(--dim)">${T[lang].soon}</span>`}</li>`).join("")}</ul>`;
  }
  function openPage(id) {
    const pg = PAGES.find(p => p.id === id);
    if (!pg) return;
    const n = String(PAGES.indexOf(pg) + 1).padStart(2, "0");
    let body = "";
    const head = lead => `<header><div class="k rise"><b>${n}</b><span class="ln"></span><span>${esc(L(pg.t))}</span>${pg.tbd ? `<span class="tag">${T[lang].tbd}</span>` : ""}</div>
   <h2 class="ttl" id="pgTitle"><span class="prism chars">${chars(L(pg.t))}</span></h2>${lead ? `<p class="lead rise" style="--d:200ms">${L(lead)}</p>` : ""}</header>`;
    if (id === "about") {
      body = head({
        en: "Sound artist, sound designer, audio engineer and educator",
        ko: ""
      }) + `<dl class="facts rise" style="--d:300ms">${ABOUT_FACTS.map(([k, v]) => `<div><dt>${L(k)}</dt><dd>${L(v)}</dd></div>`).join("")}</dl>
   <div class="prose rise" style="--d:380ms">${ABOUT[lang].map(p => `<p>${p}</p>`).join("")}</div>
   <p class="lead rise" style="--d:440ms;font-style:italic">“${T[lang].quote}”</p>`;
    } else if (CAT[id]) {
      const c = CAT[id];
      body = head(c.lead) + `<div class="rise" style="--d:300ms">${listHTML(c.items)}</div>` + (c.link ? `<div class="acts"><a class="pill" href="${c.link[1]}" target="_blank" rel="noopener">${c.link[0]}</a></div>` : "");
    } else if (id === "teaching") {
      body = head(TEACH.lead) + `<div class="prose rise" style="--d:300ms"><p>${L(TEACH.philosophy)}</p></div>
   <section><h3>${lang === "ko" ? "" : "Positions"}</h3><ul class="list">${TEACH.roles.map(([y, u, r]) => `<li><span class="lt">${esc(L(u))}</span><span class="ly">${y}</span><span class="lm">${esc(L(r))}</span></li>`).join("")}</ul></section>
   <section><h3>${lang === "ko" ? "" : "Highlights"}</h3><ul class="rows">${TEACH.highlights.map(h => `<li>${esc(L(h))}</li>`).join("")}</ul></section>
   <section><h3>${lang === "ko" ? "" : "Courses"}</h3><ul class="rows">${TEACH.courses.map(([c, s]) => `<li><span>${s}</span>${esc(c)}</li>`).join("")}</ul></section>`;
    } else if (id === "studio") {
      body = head(STUDIO.lead) + `<section class="rise" style="--d:300ms"><h3>${lang === "ko" ? "" : "Hardware"}</h3>${STUDIO.groups.map(([g, xs]) => `<div class="grp"><b>${L(g)}</b><div class="cloud">${xs.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("")}</section>
   <section class="rise" style="--d:380ms"><h3>${lang === "ko" ? "" : "Software"}</h3>${STUDIO.soft.map(([g, xs]) => `<div class="grp"><b>${L(g)}</b><div class="cloud">${xs.map(s => `<span>${esc(s)}</span>`).join("")}</div></div>`).join("")}</section>`;
    } else if (id === "honors") {
      body = head({
        en: "Awards, fellowships, juries and talks",
        ko: ""
      }) + HONORS.map(([h, xs]) => `<section><h3>${L(h)}</h3><ul class="rows">${xs.map(s => {
        const m = s.match(/^([\d–, ]+) · (.*)$/);
        return `<li>${m ? `<span>${m[1]}</span>${esc(m[2])}` : esc(s)}</li>`;
      }).join("")}</ul></section>`).join("");
    } else if (id === "contact") {
      body = head({
        en: "For collaborations, commissions, talks and teaching",
        ko: ""
      }) + `<div class="contact rise" style="--d:300ms">
     <div><span class="mono">${T[lang].email}</span><code id="cMail">${EMAIL}</code><button class="pill" id="cMailB">${T[lang].copy}</button></div>
     <div><span class="mono">${T[lang].email}</span><a class="v" href="mailto:${PERSONAL}">${PERSONAL}</a><span class="small">${lang === "ko" ? "" : ""}</span></div>
     <div><span class="mono">GitHub</span><a class="v" href="${GITHUB}" target="_blank" rel="noopener"></a><a class="pill" href="${GITHUB}" target="_blank" rel="noopener">${T[lang].open} ${ICON_OUT}</a></div>
     <div><span class="mono"></span><a class="v" href="${LINKEDIN}" target="_blank" rel="noopener"></a><a class="pill" href="${LINKEDIN}" target="_blank" rel="noopener">${T[lang].open} ${ICON_OUT}</a></div>
     <div><span class="mono">${T[lang].wechat}</span><code id="cWx">${WECHAT}</code><button class="pill" id="cWxB">${T[lang].copy}</button></div>
     <div><span class="mono"></span><a class="v" href="${IMDB}" target="_blank" rel="noopener"></a><a class="pill" href="${IMDB}" target="_blank" rel="noopener">${T[lang].open} ${ICON_OUT}</a></div>
   </div>`;
    } else if (id === "dialogue") {
      body = head(null) + `<div class="soon rise" style="--d:200ms"><div class="orb" aria-hidden="true"></div><p class="lead" style="max-width:26ch">${lang === "ko" ? "" : "Talk to the studio about Bo’s work, process and gear. In design; details to be decided."}</p><span class="tag">${T[lang].tbd}</span></div>`;
    }
    if (pg.tbd && id === "theater") body = body.replace("</header>", `<p class="small">${lang === "ko" ? "" : "Whether this section stays on the site is still being decided."}</p></header>`);
    $("pgBody").innerHTML = body;
    openSheet("page");
    const a = $("cMailB");
    if (a) a.addEventListener("click", () => copyText(EMAIL, $("cMail")));
    const w = $("cWxB");
    if (w) w.addEventListener("click", () => copyText(WECHAT, $("cWx")));
  }
  $("menuBtn").addEventListener("click", () => $("menu").classList.contains("open") ? closeAll() : openSheet("menu"));
  $("closeBtn").addEventListener("click", () => closeAll());
  $("homeBtn").addEventListener("click", () => {
    closeAll(true);
    goTo(0);
  });
  window.addEventListener("keydown", e => {
    if (e.key === "Escape") closeAll();
    if (!S.entered || anyOpen()) return;
    if (["ArrowDown", "PageDown", " "].includes(e.key)) {
      e.preventDefault();
      step(1);
    }
    if (["ArrowUp", "PageUp"].includes(e.key)) {
      e.preventDefault();
      step(-1);
    }
  });
  const V = {
    open: false,
    cv: $("vCanvas"),
    surf: null,
    inner: null,
    lx: 0,
    ly: 0,
    tx: 0,
    ty: 0,
    last: -9,
    i: 0
  };
  function paintInner(i) {
    const cv = V.cv,
      W = cv.width,
      H = cv.height,
      R = rng(31 * (i + 5)),
      n = document.createElement("canvas");
    n.width = W;
    n.height = H;
    const y = n.getContext("2d");
    y.fillStyle = "#030305";
    y.fillRect(0, 0, W, H);
    const cols = Math.round(W / 3),
      rows = Math.round(H / 3),
      seedF = R() * 10,
      hh0 = WORKS[i].sig[0] * 360;
    for (let cx = 0; cx < cols; cx++) {
      const tt = cx / cols;
      const env = .35 + .65 * Math.abs(Math.sin(tt * 9 + seedF)) * (.6 + .4 * Math.sin(tt * 31));
      for (let ry = 0; ry < rows; ry++) {
        const fr = 1 - ry / rows;
        let e = Math.exp(-fr * 3.2) * env;
        for (let h = 1; h < 6; h++) {
          const hf = (.06 + .03 * Math.sin(tt * 4 + seedF)) * h;
          e += Math.exp(-Math.abs(fr - hf) * 160) * .7 * env / h;
        }
        e *= .6 + .4 * Math.random();
        if (e < .04) continue;
        const k = Math.min(1, e);
        y.fillStyle = `hsla(${(hh0 + 300 - k * 120 + tt * 40) % 360},90%,${18 + k * 55}%,${.35 + k * .65})`;
        y.fillRect(cx * 3, ry * 3, 3, 3);
      }
    }
    const lanes = ["DIA", "FOLEY", "AMB", "MUSIC", "LFE"];
    y.font = `${Math.round(H * .026)}px "JetBrains Mono","GAON Event Sans",monospace`;
    lanes.forEach((ln, li) => {
      const yy = H * (.18 + li * .15);
      y.strokeStyle = "rgba(236,238,242,.12)";
      y.beginPath();
      y.moveTo(0, yy + H * .06);
      y.lineTo(W, yy + H * .06);
      y.stroke();
      y.fillStyle = "rgba(236,238,242,.8)";
      y.fillText(ln, W * .02, yy);
      y.strokeStyle = li % 2 ? "rgba(95,230,255,.85)" : "rgba(255,79,163,.85)";
      y.beginPath();
      for (let X = W * .1; X < W; X += 2) {
        const a = Math.sin(X * .05 + li) * Math.sin(X * .0067 * (li + 1) + seedF) * H * .035 * (.4 + Math.random() * .6);
        y.lineTo(X, yy + a);
      }
      y.stroke();
    });
    return n;
  }
  function openViewer(i) {
    const w = WORKS[i];
    V.i = i;
    const cv = V.cv,
      r = Math.min(window.devicePixelRatio || 1, 2);
    const cw = Math.min(1200, window.innerWidth - 48) * (window.innerWidth < 700 ? 1 : .6);
    cv.width = Math.round(Math.max(320, cw) * r);
    cv.height = Math.round(cv.width * 9 / 16);
    const s = document.createElement("canvas");
    s.width = cv.width;
    s.height = cv.height;
    paintStill(s, i);
    V.surf = s;
    V.inner = paintInner(i);
    $("vKicker").innerHTML = `<b>${String(i + 1).padStart(2, "0")}</b><span class="ln"></span><span>${esc(T[lang].work)}</span>${w.y ? `<span>· ${w.y}</span>` : ""}`;
    $("vTitle").innerHTML = `<span class="prism">${esc(L(w.t))}</span>${w.sub ? `<span class="alt">${esc(L(w.sub))}</span>` : ""}`;
    $("vDl").innerHTML = `<dt>${T[lang].roleL}</dt><dd>${esc(L(w.role))}</dd><dt>${T[lang].recog}</dt><dd>${esc(L(w.award))}</dd>${w.y ? `<dt>${T[lang].year}</dt><dd>${w.y}</dd>` : ""}`;
    $("vDesc").textContent = L(w.desc);
    $("vHint").textContent = T[lang].vHint;
    $("vActs").innerHTML = w.links.map(([k, u], n) => `<a class="pill${n ? "" : " primary"}" href="${u}" target="_blank" rel="noopener">${linkLabel(k)} ${ICON_OUT}</a>`).join("") + (CN_WATCH[w.t.en] ? `<a class="pill" href="${CN_WATCH[w.t.en]}" target="_blank" rel="noopener">${lang === "ko" ? "" : ""} ${ICON_OUT}</a>` : "") + (w.t.en === "THE LIGHT" ? `<span class="small">${lang === "ko" ? "" : ""}</span>` : "") + (w.nda ? `<span class="tag">${T[lang].nda}</span>` : "");
    V.tx = V.lx = cv.width * .55;
    V.ty = V.ly = cv.height * .5;
    openSheet("viewer");
    V.open = true;
  }
  V.cv.addEventListener("pointermove", e => {
    const r = V.cv.getBoundingClientRect();
    V.tx = (e.clientX - r.left) / r.width * V.cv.width;
    V.ty = (e.clientY - r.top) / r.height * V.cv.height;
    V.last = window.performance.now() / 1000;
  });
  function drawViewer(t, dt) {
    const cv = V.cv,
      x = cv.getContext("2d"),
      W = cv.width,
      H = cv.height;
    if (!V.surf) return;
    if (t - V.last > 2.2) {
      V.tx = W * (.5 + .3 * Math.sin(t * .4));
      V.ty = H * (.5 + .22 * Math.sin(t * .53 + 1));
    }
    const k = 1 - Math.pow(.004, dt);
    V.lx += (V.tx - V.lx) * k * .6;
    V.ly += (V.ty - V.ly) * k * .6;
    x.drawImage(V.surf, 0, 0);
    const R0 = H * .26;
    const path = new Path2D();
    for (let i = 0; i <= 64; i++) {
      const a = i / 64 * Math.PI * 2;
      const r = R0 * (1 + .07 * Math.sin(3 * a + t * 1.3) + .05 * Math.sin(5 * a - t * .9) + .03 * Math.sin(9 * a + t * 2.1));
      const px = V.lx + Math.cos(a) * r,
        py = V.ly + Math.sin(a) * r;
      i ? path.lineTo(px, py) : path.moveTo(px, py);
    }
    path.closePath();
    x.save();
    x.clip(path);
    x.drawImage(V.inner, 0, 0);
    x.strokeStyle = "rgba(236,238,242,.9)";
    x.lineWidth = Math.max(1, W / 900);
    x.beginPath();
    x.moveTo(V.lx, 0);
    x.lineTo(V.lx, H);
    x.stroke();
    x.restore();
    x.lineWidth = Math.max(1.5, W / 600);
    [["rgba(255,79,163,.8)", -2], ["rgba(95,230,255,.8)", 2], ["rgba(255,255,255,.9)", 0]].forEach(([c, o]) => {
      x.save();
      x.translate(o * (W / 700), 0);
      x.strokeStyle = c;
      x.stroke(path);
      x.restore();
    });
    const secs = t,
      fr = Math.floor(secs % 1 * 24);
    $("vTc").textContent = `00:00:${String(Math.floor(secs) % 60).padStart(2, "0")}:${String(fr).padStart(2, "0")}`;
  }
  function goTo(j) {
    const cur = wrapI(Math.round(S.s));
    let d = j - cur;
    if (d > M / 2) d -= M;
    if (d < -M / 2) d += M;
    S.goal = Math.round(S.s) + d;
    S.vel = 0;
  }
  function step(dn) {
    S.goal = Math.round(S.goal ?? S.s) + dn;
    S.vel = 0;
  }
  window.addEventListener("wheel", e => {
    if (!S.entered || anyOpen() || S.bandHover) return;
    const d = e.deltaMode === 1 ? e.deltaY * 16 : e.deltaY;
    S.goal = null;
    S.vel = clamp(S.vel + d * .0016, -3.2, 3.2);
  }, {
    passive: true
  });
  let touchY = null;
  window.addEventListener("touchstart", e => {
    touchY = e.touches[0].clientY;
  }, {
    passive: true
  });
  window.addEventListener("touchmove", e => {
    if (!S.entered || touchY === null || S.bandDrag || anyOpen()) return;
    const y = e.touches[0].clientY,
      dy = y - touchY;
    touchY = y;
    S.goal = null;
    S.vel = clamp(S.vel + dy * .006, -3.2, 3.2);
  }, {
    passive: true
  });
  window.addEventListener("touchend", () => {
    touchY = null;
  });
  window.addEventListener("pointermove", e => {
    S.tx = e.clientX;
    S.ty = e.clientY;
    S.lastMove = window.performance.now() / 1000;
  }, {
    passive: true
  });
  {
    let g0 = null;
    const og = e => {
      if (e.gamma == null) return;
      if (!g0) g0 = [e.gamma, e.beta];
      S.gyro = [e.gamma - g0[0], e.beta - g0[1]];
    };
    const askG = () => {
      window.removeEventListener("pointerdown", askG);
      try {
        if (window.DeviceOrientationEvent && DeviceOrientationEvent.requestPermission) {
          DeviceOrientationEvent.requestPermission().then(r => {
            if (r === "granted") window.addEventListener("deviceorientation", og);
          }).catch(() => {});
        } else window.addEventListener("deviceorientation", og);
      } catch (_) {}
    };
    if (coarse) window.addEventListener("pointerdown", askG);
  }
  window.addEventListener("pointerdown", e => {
    S.tx = e.clientX;
    S.ty = e.clientY;
    S.lastMove = window.performance.now() / 1000;
    const mnb = Math.min(window.innerWidth, window.innerHeight);
    S.bub = [(e.clientX - window.innerWidth / 2) / mnb, -(e.clientY - window.innerHeight / 2) / mnb, window.performance.now() / 1000];
  }, {
    passive: true
  });
  const band = $("band");
  function bandItemAt(clientX) {
    clientX = magX(clientX);
    const k = atlas.h / (holeTH() * scale);
    const ax = ((clientX * scale + S.bandOff) * k % atlas.w + atlas.w) % atlas.w;
    return atlas.items.find(it => ax >= it.x0 - it.gap * .3 && ax <= it.x1 + it.gap * .3);
  }
  const bandH = () => window.innerWidth < 700 ? 42 : 46;
  const holeR = () => window.innerWidth < 700 ? 60 : 80,
    holeTH = () => window.innerWidth < 700 ? 18 : 24;
  let safeB = null;
  const navBase = () => {
    if (safeB === null) {
      const d = document.createElement('div');
      d.style.cssText = 'position:fixed;bottom:0;height:0;padding-bottom:env(safe-area-inset-bottom,0px)';
      document.body.appendChild(d);
      safeB = parseFloat(window.getComputedStyle(d).paddingBottom) || 0;
      d.remove();
    }
    return (window.innerWidth < 700 ? 30 : 22) + safeB;
  };
  const magX = x => {
    const cx = window.innerWidth / 2,
      Rm = holeR() * 1.05,
      dx = x - cx,
      rq = Math.abs(dx) / Rm;
    return rq < 1 ? cx + dx / (1 + .9 * Math.pow(1 - rq * rq, 2)) : x;
  };
  band.addEventListener("pointerenter", () => {
    S.bandHover = true;
  });
  band.addEventListener("pointerleave", () => {
    S.bandHover = false;
    S.bandItem = null;
  });
  band.addEventListener("pointermove", e => {
    if (e.pointerType === "mouse") {
      S.bandLensT = e.clientX;
    }
    const it = bandItemAt(e.clientX);
    if (it !== S.bandItem) {
      S.bandItem = it;
      if (it) {
        audio.tick(e.clientX / window.innerWidth * 2 - 1, 2400);
        pulse(.1);
      }
    }
    band.style.cursor = it ? "pointer" : "default";
    if (S.bandDrag) {
      const dx = e.clientX - S.bandDrag.x;
      S.bandDrag.x = e.clientX;
      S.bandDrag.moved += Math.abs(dx);
      S.bandOff -= dx * scale;
      S.bandVel = -dx * scale;
    }
  });
  band.addEventListener("pointerdown", e => {
    S.bandDrag = {
      x: e.clientX,
      x0: e.clientX,
      moved: 0
    };
    try {
      band.setPointerCapture(e.pointerId);
    } catch (_) {}
  });
  band.addEventListener("pointerup", e => {
    const d = S.bandDrag;
    S.bandDrag = null;
    if (d && d.moved < 8) {
      const it = bandItemAt(e.clientX);
      if (it) {
        openPage(PAGES[it.i].id);
      }
    }
  });
  band.addEventListener("pointercancel", () => {
    S.bandDrag = null;
  });
  band.addEventListener("wheel", e => {
    S.bandOff += (e.deltaX || e.deltaY) * scale * .6;
  }, {
    passive: true
  });
  function setSeg() {
    document.querySelectorAll(".seg").forEach(b => {
      b.innerHTML = lang === "en" ? "<b>EN</b><i>/</i><i>한</i>" : "<i>EN</i><i>/</i><b>한</b>";
    });
  }
  function applyLang() {
    document.documentElement.lang = lang === "ko" ? "ko" : "en";
    $("loadLbl").textContent = T[lang].loading;
    $("lblEnterSound").textContent = T[lang].enterSound;
    $("lblEnterSub").textContent = lang === "ko" ? "Enter" : "";
    $("lblEnterQuiet").textContent = T[lang].enterQuiet;
    $("lblPhones").textContent = T[lang].phones;
    $("lblSound").textContent = T[lang].sound;
    $("lblMenu").textContent = T[lang].menu;
    $("closeBtn").textContent = T[lang].close;
    setSeg();
    drawMenu();
    if (S.station >= 0) drawCap(S.station, false);
    buildWorld();
    buildRail();
    buildAtlas();
    seisLabel();
    if ($("page").classList.contains("open")) {
      const t = $("pgTitle");
    }
  }
  const flipLang = () => {
    lang = lang === "en" ? "ko" : "en";
    store.set("bl_lang", lang);
    applyLang();
    pulse(.6);
    audio.tick(0, 1800);
  };
  $("langBtn").addEventListener("click", flipLang);
  $("lLang").addEventListener("click", flipLang);
  const soundBtn = $("soundBtn");
  function setSound(on) {
    if (on) audio.start();else audio.stop();
    soundBtn.setAttribute("aria-pressed", String(audio.on));
  }
  soundBtn.addEventListener("click", () => {
    setSound(!audio.on);
    pulse(.4);
  });
  const seis = {
    mode: "sim",
    mags: [],
    k: 0,
    mag: 2.4,
    place: "",
    t: 0,
    ev: null,
    next: 5,
    hist: new Array(90).fill(0)
  };
  function seisLabel() {
    const lb = $("seisLbl");
    if (seis.mode === "sim") {
      lb.textContent = T[lang].seisSim;
      return;
    }
    lb.innerHTML = `${seis.mode === "live" ? T[lang].seisLive : T[lang].seisCache} · <b>M${seis.mag.toFixed(1)}</b>`;
  }
  (function loadSeis() {
    try {
      const c = JSON.parse(store.get("bl_seis2") || "null");
      if (c && c.mags && c.mags.length) {
        seis.mags = c.mags;
        seis.mode = "cache";
        seis.mag = c.mags[0];
      }
    } catch (e) {}
    const ac = new AbortController();
    const to = window.setTimeout(() => ac.abort(), 4000);
    window.fetch("https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/all_hour.geojson", {
      signal: ac.signal
    }).then(r => r.json()).then(j => {
      window.clearTimeout(to);
      const ms = (j.features || []).filter(f => f.properties && f.properties.mag != null).sort((a, b) => b.properties.time - a.properties.time).map(f => f.properties.mag).slice(0, 24);
      if (ms.length) {
        seis.mags = ms;
        seis.mag = ms[0];
        seis.mode = "live";
        store.set("bl_seis2", JSON.stringify({
          mags: ms
        }));
      }
      seisLabel();
    }).catch(() => {
      window.clearTimeout(to);
      seisLabel();
    });
    seisLabel();
  })();
  function seisStep(t) {
    if (t > seis.next) {
      const mag = seis.mags.length ? seis.mags[seis.k++ % seis.mags.length] : .8 + Math.random() * 3.4;
      seis.mag = mag;
      seis.ev = {
        t0: t,
        a: clamp(.18 + (mag - .5) / 4.5, .15, 1)
      };
      seis.next = t + 8 + Math.random() * 12;
      S.flareT = t + 1.4;
      if (seis.mode !== "sim") seisLabel();
    }
    let env = 0;
    const e = seis.ev;
    if (e) {
      const d = t - e.t0;
      env = e.a * (smoothstep(0, .25, d) * (1 - smoothstep(1.2, 1.5, d)) * .28 + smoothstep(1.35, 1.6, d) * Math.exp(-Math.max(0, d - 1.6) * .75));
    }
    const v = (Math.sin(t * 7.3) * .3 + Math.sin(t * 19.1) * .2 + Math.sin(t * 41.7) * .15 + (Math.random() - .5) * .5) * (.05 + env);
    seis.hist.push(clamp(v * 1.6, -1, 1));
    seis.hist.shift();
    S.quake = env;
    return env;
  }
  const seisCv = $("seis");
  function drawSeis() {
    const r = Math.min(window.devicePixelRatio || 1, 2),
      W = seisCv.clientWidth * r,
      H = seisCv.clientHeight * r;
    if (!W) return;
    if (seisCv.width !== W) {
      seisCv.width = W;
      seisCv.height = H;
    }
    const x = seisCv.getContext("2d");
    x.clearRect(0, 0, W, H);
    const g = x.createLinearGradient(0, 0, W, 0);
    g.addColorStop(0, "rgba(255,79,163,.2)");
    g.addColorStop(.6, "rgba(238,240,246,.7)");
    g.addColorStop(1, "rgba(95,230,255,1)");
    x.strokeStyle = g;
    x.lineWidth = r;
    x.beginPath();
    seis.hist.forEach((v, i) => {
      const X = i / (seis.hist.length - 1) * W,
        Y = H / 2 - v * H * .48;
      i ? x.lineTo(X, Y) : x.moveTo(X, Y);
    });
    x.stroke();
  }
  const fontsReady = Promise.race([document.fonts ? Promise.all([document.fonts.load('700 40px "Big Shoulders Display"'), document.fonts.load('40px VT323'), document.fonts.load('14px Geist'), document.fonts.load('12px "Geist Mono"')]).catch(() => {}) : Promise.resolve(), new Promise(r => window.setTimeout(r, 1500))]);
  const t0 = window.performance.now();
  Promise.all([buildLogo(), fontsReady]).then(() => {
    applyLang();
    S.ready = true;
  });
  function enter(withSound) {
    if (S.entered) return;
    S.entered = true;
    if (withSound) setSound(true);
    $("enter").classList.add("off");
    $("pct").classList.add("fade", "off");
    $("lLang").classList.add("fade", "off");
    pulse(1);
    audio.tick(0, 900);
    S.morphStart = window.performance.now() / 1000;
  }
  $("enterSound").addEventListener("click", () => enter(true));
  $("enterQuiet").addEventListener("click", () => enter(false));
  const ss = smoothstep;
  const ORB = WORKS.map(w => w.orb ? {
    lc: w.orb.lc,
    tex: null,
    va: 16 / 9,
    vid: null,
    ready: false
  } : null);
  function orbInit() {
    if (!glOK) return;
    const sm = Math.min(window.innerWidth, window.innerHeight) < 700;
    WORKS.forEach((w, i) => {
      if (!w.orb) return;
      const o = ORB[i];
      o.tex = mkTex(new ImageData(2, 2));
      const im = new Image();
      im.onload = () => {
        if (o.ready) return;
        gl.bindTexture(gl.TEXTURE_2D, o.tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
        o.va = im.width / im.height;
      };
      im.src = window.__u(w.orb.src + ".jpg");
      const v = document.createElement("video");
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.preload = "none";
      v.src = window.__u(w.orb.src + (sm ? "_m.mp4" : "_d.mp4"));
      o.vid = v;
    });
  }
  orbInit();
  const LITE_A = (() => {
    try {
      return window.top.__blTier === 'lite';
    } catch (e) {
      return false;
    }
  })();
  function orbWant(i, on) {
    const o = ORB[i];
    if (!o || !o.vid) return;
    if (LITE_A && on) return;
    const v = o.vid;
    if (on) {
      if (v.preload === "none") {
        v.preload = "auto";
        v.load();
      }
      if (v.paused) v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }
  function bhState(p) {
    const s = {
      cine: 0,
      flx: 0,
      fly: 0,
      fls: 1,
      fla: 0,
      bh: 0,
      tn: 0,
      push: 0,
      vid: -1,
      open: 0,
      vis: 0,
      orbY: 0,
      ray: 0,
      fl: 0,
      lens: 1,
      cage: 0,
      mold: 0,
      sea: 0,
      dive: 0,
      deep: 0,
      grow: 0,
      seabg: 0,
      beam: 0,
      dust: 0,
      film: 0,
      off: 0,
      spinK: 1,
      foc: 14,
      sig: 0
    };
    s.sig = p < 1 ? 1 - ss(.04, .42, p) : p > M - .6 ? ss(M - .6, M, p) : 0;
    s.sig = 0;
    {
      const sm = window.innerWidth < 700,
        g = orbGeom(0, 0),
        vy = VPY + .012,
        LB = window.__LV === "b";
      const k = p > 0 && p < 1 ? p : p >= 1 && p < 2 ? 1 : 0;
      const K = 26,
        Dd = 1 + K * Math.pow(1 - k, 1.15),
        D0 = 1 + K;
      if (!LB) {
        s.flx = g.cx;
        s.fly = g.cy;
        s.fls = g.R / Dd;
        s.fla = 1.6 * Math.pow(D0 / Dd, .55) * (1 - ss(.9, 1, k) * (sm ? 1 : .985));
        s.lit = k < 1 ? ss(.55, .85, k) : 0;
      } else {
        const tau = clamp((k - .08) / .8, 0, 1),
          w = tau * tau * tau * (tau * (tau * 6 - 15) + 10);
        s.flx = g.cx;
        s.fly = vy + (g.cy - vy) * w;
        s.fls = .0032 * Math.exp(Math.log(g.R * .55 / .0032) * Math.pow(Math.min(k / .92, 1), .72));
        s.fla = 2.6 * Math.exp(1.25 * Math.min(k, .92)) * (1 - ss(.92, .975, k) * (sm ? 1 : .985));
        s.lit = k < 1 ? ss(.8, .92, k) : 0;
        s.warp = k > 0 && k < 1 ? Math.exp(-Math.pow((k - .925) / .03, 2)) : 0;
      }
      if (p >= M - .05 || p >= 2) s.fla = 0;
      if (p >= 1 && p < 2) s.fla *= 1 - ss(.05, .35, p - 1);
    }
    if (p <= 0 || p >= 7) return s;
    if (p < 1) {
      const LB = window.__LV === "b";
      s.cine = ss(.02, .18, p) * (1 - ss(.86, 1, p));
      s.fl = LB ? .95 * Math.exp(-Math.pow((p - .94) / .022, 2)) : .05 * Math.exp(-Math.pow((p - .95) / .03, 2));
      s.bh = ss(.4, .97, p);
      s.vis = LB ? ss(.84, .93, p) : ss(.66, .95, p);
      s.open = LB ? ss(.9, .97, p) : ss(.88, 1, p);
      s.vid = 0;
      s.ray = .1 * ss(.6, 1, p);
      s.cage = ss(.6, 1, p);
      s.mold = ss(.45, .95, p);
      return s;
    }
    const k = Math.floor(p),
      f = p - k;
    s.bh = 1;
    if (k === 1 || k === 2 && f < .05 && XC.t < .999) {
      const g = orbGeom(0, 0),
        T = XC.t;
      s.mold = 1;
      s.cage = 1;
      s.vid = 0;
      s.open = 1;
      s.vis = 1;
      s.lens = 1;
      s.flx = g.cx;
      s.fly = g.cy;
      if (XMODE === "p") {
        const sp = SUNP(),
          cc = Math.pow(ss(.08, .42, T), 1.4),
          mn0 = Math.min(window.innerWidth, window.innerHeight);
        s.ray = .1 + .3 * (1 - cc);
        s.spin = ss(0, .1, T) * (1 - ss(.4, .46, T));
        s.spA = 16 * Math.pow(ss(0, .44, T), 2);
        s.suck = ss(.1, .42, T);
        s.iri = ss(.03, .16, T) * (1 - ss(.26, .36, T));
        s.cine = .45 * ss(.02, .12, T) * (1 - ss(.26, .36, T));
        s.fv = 1.8 * ss(.04, .16, T) * (1 - ss(.26, .36, T));
        s.zk = Math.exp(Math.log(.45) * cc * cc);
        s.zr = 0;
        s.zc = cc * cc;
        s.zpx = sp[0];
        s.zpy = sp[1];
        s.zm = 2.4 * Math.pow(1 - cc, 1.8) + .004;
        s.zw = cc;
        s.pt = ss(.3, .42, T) * (1 - ss(.79, .83, T));
        s.pr = .005 * Math.exp(9.5 * Math.pow(ss(.62, .77, T), 2));
        s.warp = ss(.62, .72, T) * (1 - ss(.76, .8, T));
        s.flx = (sp[0] - .5) * window.innerWidth / mn0;
        s.fly = (.5 - sp[1]) * window.innerHeight / mn0;
        s.gl = Math.max(.35 * ss(.05, .25, T) * (1 - ss(.35, .45, T)), .6 * Math.exp(-Math.pow((T - .42) / .02, 2)), .7 * Math.exp(-Math.pow((T - .7) / .03, 2)));
        s.fls = g.R;
        s.fla = 0;
        s.wo = 0;
        s.fl = 0;
        s.wh = ss(.74, .78, T);
        s.scr = ss(.6, .72, T);
        s.seaF = ss(.77, .81, T);
        s.seaH = 1 - ss(.81, .84, T);
      } else if (XMODE === "w") {
        const w = ss(.1, .34, T),
          O = 1 - ss(.36, .45, T);
        s.ray = (.1 + .6 * w) * O;
        s.spin = ss(0, .1, T) * (1 - ss(.3, .36, T));
        s.spA = 14 * Math.pow(ss(0, .36, T), 2);
        s.suck = ss(.08, .34, T);
        s.cine = ss(.02, .15, T) * (1 - ss(.3, .36, T));
        s.warp = ss(.08, .34, T) * O;
        s.iri = ss(.05, .25, T) * O;
        s.fv = 2.2 * ss(.04, .3, T) * O;
        s.fls = g.R * (.25 + .9 * w);
        s.fla = 4 * w * w * O;
        s.wo = ss(.12, .3, T);
        s.eh = ss(.15, .34, T) * O;
        s.gl = Math.max(ss(.12, .34, T) * .5 * (1 - ss(.4, .55, T)), Math.exp(-Math.pow((T - .38) / .03, 2)), .7 * Math.exp(-Math.pow((T - .9) / .03, 2)));
        s.tun = ss(.36, 1, T);
        s.fl = 0;
        s.wh = 0;
        s.seaF = ss(.9, .97, T);
        s.seaH = 1 - ss(.97, 1, T);
      } else {
        const w = ss(.5, .84, T);
        s.ray = .1 + .6 * w;
        s.spin = ss(0, .15, T) * (1 - ss(.8, .86, T));
        s.spA = 18 * T * T;
        s.suck = ss(.3, .82, T);
        s.cine = .55 * ss(.02, .15, T) * (1 - ss(.72, .82, T));
        s.warp = ss(.35, .8, T) * .6;
        s.iri = ss(.05, .3, T) * (1 - ss(.8, .86, T));
        s.fv = 2.6 * ss(.05, .45, T) * (1 - ss(.75, .85, T));
        s.fls = g.R * (.25 + .9 * w);
        s.fla = 0;
        s.wo = ss(.58, .8, T);
        s.disc = ss(.38, .5, T);
        s.dr = 1.08 + .45 * w;
        s.gl = ss(.1, .4, T) * .45 * (1 - ss(.6, .68, T));
        s.fl = ss(.65, .83, T);
        s.wh = ss(.78, .85, T);
        s.seaF = ss(.83, .87, T);
        s.seaH = XMODE === "f" ? 1 - ss(.87, .9, T) : 1 - ss(.87, 1, T);
      }
      return s;
    }
    s.sea = 1;
    s.dive = 1;
    s.deep = 1;
    s.lens = 0;
    s.spinK = .2;
    if (k === 2) {
      s.vid = -1;
      s.open = 1;
      s.vis = 0;
      s.ray = 0;
      s.sear = 0;
      s.grow = 0;
      s.seabg = 0;
      s.orbY = 0;
      s.seaF = 1 - ss(.03, .3, f);
      s.seaH = 0;
      s.beam = ss(.12, .62, f);
      s.dust = ss(.3, .78, f);
      s.film = ss(.55, .95, f);
      s.off = -(1 - s.film) * 1.6;
      s.foc = 14 + 6 * ss(.3, .9, f);
      return s;
    }
    s.grow = 0;
    s.dust = 1;
    s.beam = 1;
    s.film = 1;
    s.foc = 20;
    s.off = p - 3;
    if (k === 6) {
      s.off = 3 + f * 1.4;
      s.film = 1 - ss(.05, .4, f);
      s.beam = 1 - ss(.1, .5, f);
      s.bh = 1 - ss(.1, .8, f);
    }
    return s;
  }
  const SEAF = {
    el: null,
    op: -1,
    h: -1,
    run: null,
    t0: 0
  };
  const XC = {
    t: 0,
    tl: 0
  };
  let XV = 0;
  function xcStep(pw) {
    const nw = window.performance.now() / 1000,
      dt = Math.min(nw - (XC.tl || nw), .1);
    XC.tl = nw;
    if (window.__TT != null) {
      XC.t = +window.__TT;
      return;
    }
    if (pw > 1.1 && pw < 6.5) XC.t = Math.min(1, XC.t + dt / (XMODE === "p" ? 4.5 : 4));else if (pw <= 1.1) XC.t = Math.max(0, XC.t - dt / 2);
  }
  function SUNP() {
    return window.innerWidth < window.innerHeight ? [.49, .327] : [.497, .233];
  }
  function tunU(T) {
    return [9 * (1 - Math.pow(1 - T, 2.4)), 3.5 * (1 - Math.pow(1 - T, 2)), .12 + 1.4 * Math.pow(ss(0, .24, T), 1.6), ss(.3, .7, T), ss(.6, .95, T)];
  }
  let XMODE = "v";
  try {
    XMODE = window.localStorage.getItem('v32mode') || "v";
  } catch (e) {}
  const FASTM = () => XMODE === "f" || XMODE === "p";
  if (/#f/.test(window.location.hash)) XMODE = "f";
  if (/#w/.test(window.location.hash)) XMODE = "w";
  if (/#p/.test(window.location.hash)) XMODE = "p";
  XMODE = "p";
  {
    const b = document.createElement("div");
    b.id = "modeT";
    b.innerHTML = '<button data-v="v"></button><button data-v="f"></button><button data-v="w"></button><button data-v="p"></button>';
    const paint = () => b.querySelectorAll("button").forEach(x => x.classList.toggle("on", x.dataset.v === XMODE));
    b.addEventListener("click", e => {
      const x = e.target.closest("button");
      if (!x) return;
      XMODE = x.dataset.v;
      paint();
      try {
        window.localStorage.setItem('v32mode', XMODE);
      } catch (_) {}
    });
    paint();
    document.body.appendChild(b);
    if (/[?&]pvin=1/.test(window.location.search)) {
      b.style.display = "none";
    } else {
      const pb = document.createElement("button");
      pb.textContent = "";
      pb.dataset.p = "1";
      b.appendChild(pb);
      pb.addEventListener("click", e => {
        e.stopPropagation();
        if (document.getElementById("pvWrap")) return;
        const w = document.createElement("div");
        w.id = "pvWrap";
        const u = new URL(window.location.href);
        u.searchParams.set("pvin", "1");
        u.hash = XMODE;
        w.innerHTML = '<button id="pvX"></button><iframe allow="autoplay" title=""></iframe>';
        w.querySelector("iframe").src = u.toString();
        w.querySelector("#pvX").onclick = () => w.remove();
        document.body.appendChild(w);
      });
    }
  }
  function seaMake() {
    if (SEAF.el) return;
    const f = document.createElement("iframe");
    f.src = LITE_A ? "sea_lite.html?embed=1" : "sea.html?embed=1";
    f.title = "Sea World";
    f.tabIndex = -1;
    f.setAttribute("aria-hidden", "true");
    f.style.cssText = "position:fixed;inset:0;width:100%;height:100%;border:0;z-index:2;pointer-events:none;opacity:0;visibility:hidden;background:#fff";
    f.onload = () => {
      SEAF.run = null;
      SEAF.h = -1;
      SEAF.so = -1;
    };
    canvas.after(f);
    SEAF.el = f;
    SEAF.t0 = window.performance.now();
  }
  window.__seaPreload = seaMake;
  window.__primeVids = () => {
    [0, 1].forEach(i => {
      try {
        orbWant(i, true);
      } catch (e) {}
    });
    window.setTimeout(() => {
      [0, 1].forEach(i => {
        try {
          orbWant(i, false);
        } catch (e) {}
      });
    }, 1800);
  };
  const SOL = {
    cv: null,
    g: null,
    U: null,
    tex: null,
    tu: 0,
    vis: 0,
    ready: false
  };
  const capOn = () => !!document.querySelector('#mc.on:not(.out),#sc.on:not(.out)');
  const capMold = () => !!document.querySelector('#mc.on:not(.out)');
  function seaOrbLayer(pw, t, dt) {
    if (coarse || !glOK || LITE_A) return;
    let o = null;
    try {
      const w = SEAF.el && SEAF.el.contentWindow;
      o = w && w.__seaOrb && w.__seaOrb();
    } catch (e) {}
    const on = !!(o && SEAF.op >= .999 && Math.abs(pw - 2) < .02 && o.h < .12 && !document.querySelector('#sc.out'));
    SOL.vis += ((on ? 1 : 0) - SOL.vis) * Math.min(1, dt * 4);
    if (!SOL.cv) {
      if (!on) return;
      const c = document.createElement('canvas');
      c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:3;pointer-events:none';
      canvas.after(c);
      const g = c.getContext('webgl', {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false
      });
      if (!g) {
        SOL.cv = c;
        return;
      }
      const mk = (ty, src) => {
        const s = g.createShader(ty);
        g.shaderSource(s, src);
        g.compileShader(s);
        return s;
      };
      const p = g.createProgram();
      g.attachShader(p, mk(g.VERTEX_SHADER, VS));
      g.attachShader(p, mk(g.FRAGMENT_SHADER, FS_ORB));
      g.bindAttribLocation(p, 0, "p");
      g.linkProgram(p);
      g.useProgram(p);
      const U = {};
      ['uRes', 'uHv', 'uOrb', 'uLC', 'uVid', 'uTime', 'uVA', 'uOpen', 'uVis', 'uPush', 'uHov', 'uLit', 'uSeaR', 'uWo'].forEach(n => U[n] = g.getUniformLocation(p, n));
      const b = g.createBuffer();
      g.bindBuffer(g.ARRAY_BUFFER, b);
      g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      g.enableVertexAttribArray(0);
      g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
      const tx = g.createTexture();
      g.bindTexture(g.TEXTURE_2D, tx);
      for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v);
      g.uniform1i(U.uVid, 0);
      g.clearColor(0, 0, 0, 0);
      Object.assign(SOL, {
        cv: c,
        g,
        U,
        tex: tx,
        ready: !!g.getProgramParameter(p, g.LINK_STATUS)
      });
    }
    if (!SOL.ready) return;
    const c = SOL.cv,
      g = SOL.g,
      U = SOL.U;
    if (SOL.vis < .004 || !o) {
      if (c.style.display !== 'none') {
        c.style.display = 'none';
      }
      return;
    }
    if (c.style.display === 'none') c.style.display = 'block';
    const sc = (s => {
        try {
          return window.top.__blCap ? window.top.__blCap(s) : s;
        } catch (e) {
          return s;
        }
      })(Math.min(window.devicePixelRatio || 1, 1.5)) * (S.qual || 1),
      W = Math.round(window.innerWidth * sc),
      H = Math.round(window.innerHeight * sc);
    if (c.width !== W || c.height !== H) {
      c.width = W;
      c.height = H;
      g.viewport(0, 0, W, H);
    }
    const OB = ORB[1],
      mn = Math.min(window.innerWidth, window.innerHeight),
      cx = (o.x - window.innerWidth / 2) / mn,
      cy = -(o.y - window.innerHeight / 2) / mn,
      R = o.r / mn;
    const nw = window.performance.now();
    if (OB && OB.vid && OB.vid.readyState >= 2 && !OB.vid.paused && nw - SOL.tu > 50) {
      SOL.tu = nw;
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, OB.vid);
      SOL.has = true;
    } else if (!SOL.has && OB && OB.img && OB.img.complete) {
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, OB.img);
      SOL.has = true;
    }
    const pm = [(S.mx - window.innerWidth / 2) / mn, -(S.my - window.innerHeight / 2) / mn],
      hd = Math.hypot(pm[0] - cx, pm[1] - cy),
      hov = capMold() ? ss(R * 2.3, R * .5, hd) * (window.performance.now() / 1000 - S.lastMove < 1.5 ? 1 : 0) : 0,
      hv = S.hv || [0, 0],
      hl = Math.min(1, Math.hypot(hv[0], hv[1]) * .35 / R) * R * 1.3,
      hn = Math.hypot(hv[0], hv[1]) || 1;
    g.clear(g.COLOR_BUFFER_BIT);
    g.uniform2f(U.uRes, W, H);
    g.uniform3f(U.uOrb, cx, cy, R);
    g.uniform3f(U.uLC, ...(OB ? OB.lc : [.6, .9, 1]));
    g.uniform1f(U.uTime, t);
    g.uniform1f(U.uVA, OB && OB.va || 16 / 9);
    g.uniform1f(U.uOpen, 1);
    g.uniform1f(U.uVis, SOL.vis);
    g.uniform1f(U.uPush, 0);
    g.uniform1f(U.uLit, 0);
    g.uniform1f(U.uSeaR, 1);
    g.uniform1f(U.uWo, 0);
    g.uniform2f(U.uHv, hv[0] / hn * hl * 1.35, hv[1] / hn * hl * 1.35);
    g.uniform1f(U.uHov, hov);
    g.drawArrays(g.TRIANGLES, 0, 3);
  }
  function seaStep(B, pw, dt) {
    if (!SEAF.el && S.uiShown && pw > .6 && pw < 3.5) seaMake();
    if (!SEAF.el) return;
    const op = B.seaF || 0,
      h = B.seaH == null ? 1 : B.seaH,
      run = pw > 1.15 && pw < 2.4 || window.performance.now() - SEAF.t0 < 4000;
    const nw = window.performance.now() / 1000,
      dh = Math.min(nw - (SEAF.tl || nw), .25);
    SEAF.tl = nw;
    SEAF.hh = h > (SEAF.hh || 0) ? h : SEAF.hh + (h - SEAF.hh) * (1 - Math.exp(-dh / (FASTM() ? .28 : 1.1)));
    {
      const wt = Math.max(B.wh || 0, B.fl || 0, B.scr || 0, op * ss(.62, 1, SEAF.hh)),
        sc = $("scrim");
      if (wt > .002) {
        sc.style.transition = "none";
        sc.style.opacity = (1 - wt).toFixed(3);
        SEAF.sc = 1;
      } else if (SEAF.sc) {
        sc.style.transition = "";
        sc.style.opacity = "";
        SEAF.sc = 0;
      }
    }
    if (Math.abs(op - SEAF.op) > .001) {
      SEAF.op = op;
      SEAF.el.style.opacity = op.toFixed(3);
      SEAF.el.style.visibility = op > 0 ? "visible" : "hidden";
      canvas.style.visibility = op >= .999 ? "hidden" : "";
    }
    const w = SEAF.el.contentWindow;
    if (!w) return;
    const fa = FASTM() ? 1 : 0,
      so = op >= .999 ? 1 : 0;
    if (so !== SEAF.so && SEAF.so !== -1 && SEAF.so != null) {
      try {
        window.parent.__glitch && window.parent.__glitch();
      } catch (e) {}
    }
    if (run !== SEAF.run || fa !== SEAF.fa || so !== SEAF.so || Math.abs(h - SEAF.h) > .002) {
      SEAF.run = run;
      SEAF.h = h;
      SEAF.fa = fa;
      SEAF.so = so;
      try {
        w.postMessage({
          sea: 1,
          run,
          h,
          fast: fa,
          solo: so
        }, "*");
      } catch (e) {}
    }
  }
  {
    const fw = e => {
      if (!SEAF.el || SEAF.op < .5) return;
      const t = e.touches ? e.touches[0] : e;
      if (!t) return;
      try {
        SEAF.el.contentWindow.postMessage({
          sea: 1,
          px: t.clientX,
          py: t.clientY
        }, "*");
      } catch (_) {}
    };
    window.addEventListener("pointermove", fw, {
      passive: true
    });
    window.addEventListener("touchmove", fw, {
      passive: true
    });
  }
  function SEAY() {
    const sm = window.innerWidth < 700,
      top = .5 * window.innerHeight / Math.min(window.innerWidth, window.innerHeight),
      R = sm ? .22 : .15;
    return top - 1.1 * top + R * .15 - (sm ? .12 : .035);
  }
  function orbGeom(push, orbY) {
    const sm = window.innerWidth < 700;
    const R0 = sm ? .22 : .15;
    return {
      cx: 0,
      cy: (sm ? .12 : .035) + orbY,
      R: R0 / (1 - push * .78),
      zc: 14 * (1 - push * .78)
    };
  }
  function stripGeom() {
    const sm = window.innerWidth < 700;
    return {
      fh: sm ? .2 : .27,
      cy: sm ? .12 : .1
    };
  }
  function FIGS() {
    return {
      "figure1": {
        "c": 138,
        "r": 150,
        "n": 3121,
        "d": "QBAfPxFUQBGMQRFhQhEnQxEuRBE8RRFVRhFsRxFLSBEmPhJAPxKiQBLAQRKEQhJmQxKPRBKnRRK9RhK5RxKPSBKDSRJ/ShJsSxJJOhMrOxNEPBM5PRM3PhN5PxOjQBOFQRNdQhN5QxOrRBO3RRO8RhO2RxO2SBPMSRPSShPCSxOVTBNCOBQsORRCOhRZOxRsPBRiPRRtPhSUPxSRQBRtQRRTQhRpQxSHRBSRRRSeRhSxRxTFSBTXSRTeShTZSxTETBR5TRQdNRUdNhU1NxVVOBVsORVuOhVoOxVsPBVtPRWFPhWmPxWyQBWhQRWLQhWMQxWSRBWZRRWkRhWuRxW5SBXISRXRShXJSxW4TBWBTRUjNBYnNRZPNhaBNxahOBadORaLOhaHOxaPPBadPRa6PhbYPxbeQBbMQRa/Qha9Qxa3RBayRRauRhajRxaeSBamSRakShaISxZuTBZJMxcqNBdcNReZNhfFNxfQOBfEORe6OhfDOxfSPBfhPRfvPhf0PxfsQBffQRfXQhfTQxfKRBe9RRezRheiRxeMSBd3SRdZShc6SxcqMhg2MxhoNBilNRjTNhjkNxjmOBjiORjjOhjtOxj2PBj7PRj7PhjyPxjjQBjVQRjQQhjTQxjURBjNRRjGRhi1RxiJSBhNSRggMRlBMhmNMxm4NBnVNRnnNhnoNxnoOBntORn0Ohn6Oxn8PBn6PRnyPhngPxnJQBm/QRnGQhnTQxnbRBngRRncRhm+Rxl3SBkrMBohMRqAMhrTMxreNBrdNRrhNhrgNxrlOBruORr1Ohr4Oxr1PBroPRrRPhq5PxqvQBq5QRrLQhrZQxrkRBrnRRrTRhqZRxpIMBtIMRuwMhvjMxvdNBvWNRvdNhvmNxvrOBvtORvtOhvpOxvZPBu5PRuTPhuDPxuOQBulQRu+QhvVQxvgRBvORRuaRhtTLxwlMBx2MRzHMhzVMxzMNBzMNRzcNhzrNxzsOBzmORzeOhzJOxyiPBxzPRxRPhxQPxxmQBx9QRyXQhyxQxywRByGRRxKKx0uLB1CLR1PLh1PLx1gMB2eMR3BMh28Mx25NB3ANR3RNh3iNx3kOB3bOR3IOh2eOx1kPB02PR0hPh0pPx1CQB1YQR1lQh1sQx1cRB02KR4kKh5cKx6JLB6VLR6JLh6CLx6WMB6wMR6xMh6pMx6qNB60NR7INh7bNx7cOB7KOR6qOh5yOx41Px4gQB4yQR42Qh4uQx4dKB8mKR9wKh+uKx/DLB+uLR+KLh+ILx+dMB+oMR+hMh+XMx+aNB+rNR/CNh/PNx/DOB+nOR+COh9MKCBnKSC5KiDMKyC+LCCeLSCALiB/LyCNMCCVMSCMMiCGMyCPNCChNSCwNiCvNyCaOCB8OSBYOiAtSiAfSyAlTCAsTSAkJyFDKCGfKSHPKiHDKyGrLCGRLSF/LiF7LyF/MCGBMSF/MiGEMyGONCGWNSGVNiGNNyF4OCFZOSE2QCExQSFEQiE7QyEvRCEuRSFFRiFcRyFfSCFWSSFVSiFfSyFxTCGCTSFpTiEwJiIqJyJtKCK1KSLLKiK8KyKnLCKTLSKDLiJ4LyJ1MCJ6MSKEMiKPMyKTNCKPNSKFNiJ3NyJiOCJJOSI5OiI8OyI0PCIdPSIuPiJLPyJcQCKDQSKgQiKZQyJ8RCJuRSKJRiKgRyKhSCKbSSKaSiKgSyKwTCK9TSKmTiJZJiNKJyONKCO8KSPGKiO7KyOrLCOXLSN+LiNsLyNrMCN5MSOMMiOXMyOWNCOMNSN9NiNpNyNSOCNbOSN+OiOIOyNqPCNhPSOZPiO0PyOYQCOXQSO7QiPEQyOnRCOYRSOpRiO2RyO5SCO6SSO2SiOwSyOzTCO7TSOyTiNwTyMdJSQoJiRmJySiKCS9KSS8KiS1KySpLCSRLSRsLiRTLyRXMCRtMSSDMiSOMySNNCSCNSRwNiRZNyRJOCR6OSSyOiSPOyRvPCSjPSTbPiTIPySQQCSQQSS2QiTBQyS4RCS0RSS1RiSyRySwSCSwSSSrSiSeSySTTCSUTSSQTiRdJSUxJiVxJyWkKCW0KSWvKiWoKyWaLCV5LSVPLiU0LyU3MCVOMSVkMiVwMyVvNCVmNSVXNiVFNyVXOCWOOSWYOiV0OyV5PCWxPSXHPiWePyV/QCWfQSXDQiXQQyXVRCXORSW7RiWhRyWPSCWPSSWSSiWOSyWATCVyTSVqTiVMTyUgJSYuJiZoJyaVKCajKSaeKiaSKyZ7LCZVLSYtMCYnMSY4MiZDMyZGNCZDNSY3NiY5NyZyOCaPOSaNOiadOyamPCazPSapPiZ/PyZ4QCagQSbGQibXQybZRCbQRSa9RiacRyZ9SCZzSSZ5SiaFSyZ+TCZlTSZaTiZPTyYyJSckJidTJyd9KCeNKSeEKidwKydSLCcvMScnMic7MydNNCdWNSdDNidINyeQOCesOSetOifAOyfAPCe7PSekPieHPyeGQCelQSfDQifMQyfJRCfHRSfERiesRyeFSCdtSSdvSid6Syd1TCdjTSdcTidXTydHUCcyUScpUictUycuVCchJig9JyhhKChvKShjKihIKygrMCgwMShWMih6MyiHNCh5NShWNihUNyiUOCi3OSi1Oii9OyjJPCjPPSjFPii0PyiyQCjCQSjPQijMQyjBRCjBRSjBRiisRyiQSCh6SShvSihuSyhtTChpTShoTihkTyhXUChDUSg7UihFUyhPVChFVSgwJiknJylDKClOKSlBKikoLik4LylhMClhMSl3MimcMyl4NCk7NSkoNilANylrOCl4OSmBOimlOynQPCnlPSnjPinXPynRQCnXQSnaQinRQym/RCmwRSmkRimWRymLSCl6SSlqSilpSylsTCltTSluTilqTyldUClIUSk/UilPUylmVClpVSlYVik+VykhJyonKCovKSomLSokLiqALyqIMCpFMSpWMip3Myo4NiorNyo7OCo9OSpfOiqcOyrTPCrpPSrlPirXPyrOQCrPQSrRQirLQyq4RCqbRSp/Rip0RypzSCptSSpnSipnSypmTCpkTSpmTiplTypZUCpDUSo3UipJUyprVCp9VSp5VipiVypBWCogLStTLiuMLytfMCszMStgMitmNysgOCswOStjOiueOyvKPCvZPSvSPivIPyvAQCu7QSu9QivBQyu6RCujRSuFRityRytuSCtuSStsSitlSytZTCtSTStVTitaTytSUCs7USssUis7UytfVCt8VSuDVit3VytaWCs1LCwmLSxjLixiLyxdMCxqMSx+MixdOCwqOSxeOiyIOyyjPCyyPSy3Piy+PyzBQCy4QSy0Qiy9Qyy/RCyxRSyeRiyPRyyJSCyESSx7SixpSyxQTCxBTSxETixNTyxJUCw0USwhUiwoUyxKVCxqVSx4Vix0VyxfWCw8LC0jLS1VLi1tLy2PMC2UMS1xMi03OC0eOS1JOi1rOy2HPC2cPS2lPi2vPy26QC23QS20Qi27Qy26RC2xRS2pRi2nRy2jSC2ZSS2JSi1wSy1RTC05TS02Ti09Ty07UC0qUy0wVC1PVS1iVi1jVy1TWC00Wy0fLS5BLi6ELy6ZMC5zMS45OC4pOS5gOi6KOy6gPC6oPS6lPi6nPy6yQC65QS66Qi67Qy61RC6tRS6rRi6sRy6nSC6bSS6LSi50Sy5ZTC4/TS4xTi4vTy4pVC41VS5JVi5OVy5CWC4oWi4dWy5CXC49Li80Ly87MC8eNy8yOC91OS+vOi/COy/APC++PS+/Pi/APy/IQC/OQS/OQi/IQy+6RC+sRS+mRi+jRy+cSC+RSS+FSi94Sy9oTC9VTS9BTi8wTy8hVC8iVS81Vi88Vy8yWC8dWy89XC89NjA2NzCOODDSOTDkOjDWOzDLPDDUPTDcPjDYPzDbQDDeQTDbQjDQQzDARDCwRTCmRjChRzCYSDCOSTCISjCGSzCDTDB9TTBrTjBMTzAsVTApVjAtVzAkWzArXDAmNTEdNjF8NzHbODH2OTHsOjHSOzHIPDHaPTHdPjHVPzHYQDHaQTHUQjHIQzG8RDG2RTG1RjG0RzGsSDGkSTGgSjGfSzGiTDGkTTGZTjF6TzFQUDEwUTEhUjEfUzEhVDEmVTEqVjEnWzEdXzEeYDEvYTEmNTI8NjKzNzL2ODL5OTLrOjLMOzLCPDLRPTLJPjK/PzLGQDLKQTLCQjK1QzKvRDK5RTLIRjLPRzLNSDLHSTLBSjK6SzK2TDK2TTKzTjKhTzKBUDJjUTJSUjJKUzJFVDJBVTI6VjIrXzIdYDI9YTJJYjIyNTNRNjPLNzP6ODP5OTPqOjPMOzPCPDPGPTOyPjOrPzO4QDO8QTOzQjOkQzOjRDO6RTPVRjPjRzPmSDPiSTPaSjPOSzPBTDO4TTO0TjOwTzOnUDOcUTOSUjOGUzN4VDNnVTNTVjM5VzMgYDMtYTNNYjNLYzMrNTRaNjTUNzT5ODTvOTTeOjTOOzTNPDTFPTSvPjSxPzS9QDS+QTS0QjSlQzSmRDTARTTdRjTsRzTvSDTsSTTkSjTYSzTITDS4TTSxTjSyTzS5UDTAUTTBUjS5UzSpVDSTVTR2VjRRVzQuYTQyYjRAYzQuNTVyNjXcNzXoODXVOTXTOjXaOzXdPDXRPTXGPjXKPzXOQDXKQTW/QjW0QzW0RDXGRTXbRjXoRzXsSDXrSTXkSjXaSzXPTDXBTTW5TjW7TzXFUDXQUTXVUjXSUzXJVDW6VTWgVjV4VzVNWDUsYjUhNDZDNTapNjbdNzbOODbNOTbfOjbqOzboPDbgPTbbPjbaPzbXQDbQQTbHQja+Qza9RDbGRTbTRjbfRzbkSDbkSTbgSjbbSzbWTDbQTTbLTjbLTzbRUDbXUTbZUjbXUzbSVDbNVTbAVjakVzZ5WDZNWTYqMzctNDd/NTfGNjfTNzfSODfiOTfwOjfyOzftPDfmPTffPjfaPzfTQDfLQTfEQje+Qze9RDfCRTfMRjfWRzfdSDfgSTfgSjffSzfeTDfcTTfaTjfaTzfbUDfaUTfXUjfRUzfMVDfLVTfJVje9VzefWDd0WTdIWjcmMzhTNDiaNTjFNjjaNzjpODjzOTj1OjjxOzjpPDjePTjUPjjMPzjGQDjAQTi+Qji7Qzi7RDjBRTjLRjjURzjbSDjgSTjjSjjkSzjkTDjjTTjiTjjkTzjjUDjdUTjUUjjKUzjBVDi+VTi9Vji4VziqWDiPWThoWjhCWzgmMjk8MzlyNDmlNTnSNjnuNzn2ODn2OTnwOjnlOznYPDnKPTm/Pjm6Pzm4QDm3QTm3Qjm2Qzm3RDm+RTnJRjnVRzneSDnkSTnnSjnnSznnTDnnTTnpTjnqTznmUDngUTnWUjnKUzm+VDm0VTmsVjmmVzmfWDmVWTmAWjljWzlFXDkqZDkfZTkfMTpJMjp4MzqWNDq5NTrlNjr3Nzr1ODrsOTreOjrQOzrCPDq1PTqrPjqqPzqsQDqsQTqqQjqoQzqrRDq1RTrFRjrURzrfSDrkSTrmSjrmSzrnTDrqTTrtTjrtTzrpUDriUTraUjrRUzrFVDq3VTqpVjqcVzqUWDqQWTqKWjp9WzpnXDpLXToyXjomXzonYDowYTo2YjorYzogZDojZTojMDtTMTubMju3Mzu3NDvMNTvtNjvyNzvkODvTOTvEOju6OzuwPDuhPTuXPjuXPzuZQDuWQTuQQjuOQzuVRDunRTu+RjvQRzvbSDvfSTvfSjvfSzvjTDvpTTvtTjvtTzvpUDvjUTveUjvYUzvPVDvAVTuuVjudVzuSWDuOWTuOWjuLWzt+XDtnXTtQXjtFXztHYDtKYTtLYjtCYzszZDsuZTstZjseLzw2MDyXMTzXMjzVMzzGNDzYNTzvNjzkNzzJODyzOTynOjyjOzyaPDyHPTx7Pjx6Pzx6QDxzQTxrQjxrQzx5RDyTRTywRjzFRzzQSDzSSTzRSjzTSzzbTDzkTTzpTjzpTzzlUDzhUTzfUjzbUzzTVDzFVTyxVjydVzyQWDyLWTyNWjyNWzyEXDxzXTxiXjxbXzxiYDxgYTxTYjxLYzxEZDw/ZTw+ZjwwLz1YMD3AMT3oMj3WMz3LND3mNT3vNj3RNz2rOD2SOT2GOj2EOz13PD1hPT1WPj1WPz1RQD1IQT1CQj1GQz1ZRD13RT2XRj2uRz26SD27ST26Sj3ASz3OTD3bTT3hTj3iTz3fUD3cUT3aUj3YUz3RVD3EVT2wVj2dVz2OWD2HWT2GWj2FWz19XD1vXT1iXj1hXz1wYD13YT1mYj1WYz1QZD1PZT1PZj1GZz0sLz5wMD7RMT7kMj7NMz7SND7xNT7pNj65Nz6LOD5tOT5hOj5dOz5LPD43PT4xPj4xPz4rQD4jQT4gQj4oQz47RD5YRT52Rj6ORz6YSD6ZST6ZSj6mSz68TD7NTT7UTj7VTz7TUD7RUT7PUj7MUz7GVD68VT6tVj6eVz6RWD6GWT6AWj58Wz51XD5oXT5bXj5bXz5xYD6JYT6HYj55Yz5qZD5fZT5cZj5ZZz5DaD4eLz99MD/VMT/YMj/BMz/TND/tNT/UNj+bNz9qOD9KOT8/Oj82Oz8jQz8nRD8/RT9XRj9pRz9uSD9tST9ySj+ISz+oTD+9TT/DTj/DTz/BUD+/UT+8Uj+4Uz+zVD+rVT+iVj+aVz+SWD+KWT+CWj97Wz9yXD9lXT9YXj9XXz9sYD+OYT+hYj+jYz+UZD94ZT9mZj9kZz9WaD8wLkAdL0B9MEDQMUDMMkC3M0DLNEDaNUCvNkB3N0BLOEArOUAgREAtRUA9RkBFR0BDSEBBSUBLSkBoS0CNTECmTUCuTkCuT0CsUECnUUChUkCbU0CUVECNVUCJVkCJV0CLWECMWUCLWkCHW0B9XEBwXUBjXkBfX0BtYECNYUCpYkC5Y0C2ZECaZUB6ZkBtZ0BgaEA9L0FxMEHCMUHBMkGuM0G5NEG6NUGHNkFSN0EsREEdRUEkRkElR0EhSEEfSUErSkFHS0FqTEGFTUGTTkGWT0GTUEGMUUGAUkFzU0FoVEFiVUFiVkFqV0F4WEGGWUGSWkGZW0GVXEGLXUGDXkF6X0F6YEGOYUGoYkG+Y0HHZEG5ZUGfZkGAZ0FjaEFAL0JbMEKqMUK0MkKeM0KRNEKDNUJXNkIsSkIoS0JDTEJcTUJvTkJ4T0J3UEJsUUJaUkJHU0I6VEI1VUI3VkJEV0JaWEJ2WUKSWkKnW0KsXEKpXUKqXkKkX0KYYEKcYUKsYkK/Y0LNZELNZUK/ZkKUZ0JgaEI6L0NIMEOUMUOkMkOGM0NfNENBNUMlS0MhTEM0TUNGTkNTT0NTUENHUUM0UkMjVkMjV0M6WENgWUOMWkOrW0O5XEO8XUPAXkPDX0O7YEO2YUO5YkPCY0POZEPUZUPIZkOWZ0NYaEMwL0RBMESIMUSUMkRqM0Q2TUQlTkQvT0QwUEQmV0QiWERLWUR+WkSmW0S8XETCXUTBXkTHX0TJYETGYUTDYkTEY0TMZETSZUTBZkSKZ0RKaEQjL0U+MEV+MUV+MkVRM0UpTkUiT0UhWEU0WUVnWkWXW0W3XEXAXUW2XkWxX0W5YEW/YUW+YkW+Y0XDZEXLZUW7ZkWFZ0VFL0Y3MEZpMUZjMkZQM0ZONEYrTEYiTUYsTkYxT0YuUEYkWEYeWUZJWkZ+W0anXEa0XUakXkaTX0aaYEakYUamYkamY0avZEa5ZUatZkaBZ0ZLL0cqMEdMMUdMMkdoM0ePNEdaS0ctTEc9TUdJTkdNT0dHUEc5UUckWUcwWkdhW0eNXEedXUeLXkd5X0eDYEeKYUeBYkd9Y0eLZEeTZUeBZkdkZ0dJaEclL0gpMEhPMUhYMkiMM0i+NEiGNUgpSkgmS0g8TEhQTUhbTkheT0hWUEhEUUgsWUgjWkhKW0h0XEiEXUhzXkhmX0h0YEh2YUhgYkhXY0hnZEhuZUhVZkhFZ0hIaEgzL0lAMEmCMUmRMkm1M0nZNEmuNUlESkkmS0k8TElQTUlbTklcT0lTUElBUUkrV0kdWUkjWkk/W0lmXEl6XUltXklfX0lmYEliYUlMYklEY0lVZElgZUlQZklLZ0lWaElGaUkfL0paMEq1MUrKMkrVM0rjNErENUpdSkodS0owTEpDTUpPTkpRT0pJUEo6UUooVUogVkomV0onWEokWUokWko5W0pgXEp7XUp2XkpsX0pvYEpsYUpfYkpUY0pZZEpnZUpkZkpkZ0praEpZaUotL0tqMEvMMUvkMkvdM0vUNEu2NUtjS0slTEs3TUtFTktJT0tDUEs2UUsoUkseVEsdVUsjVksoV0snWEsgWUsfWksxW0tZXEt5XUuBXkuGX0uTYEuZYUuUYkt/Y0tuZEt3ZUt8Zkt6Z0t8aEtoaUs3L0x2MEzXMUzqMkzRM0ywNEyQNUxUTEwuTUw9TkxDT0w+UEw0UUwoUkwfVUwfVkwgWkwnW0xNXExuXUyBXkyXX0yuYEy7YUy+YkykY0yDZEyFZUyPZkyJZ0yFaExyaUw/Lk0dL01+ME3dMU3qMk3BM02NNE1pNU09TE0lTU0zTk06T004UE0wUU0nUk0fWk0dW00/XE1cXU12Xk2aX025YE3JYU3RYk25Y02PZE2JZU2UZk2MZ02FaE10aU1ELk4fL06CME7fMU7nMk68M06ANE5SNU4qTE4hTU4wTk46T048UE43UU4vUk4nU04fW042XE5NXU5pXk6VX065YE7MYU7YYk7EY06TZE6CZU6MZk6GZ058aE5taU5CLk8gL0+EME/gMU/oMk+/M0+ENE9MNU8eTE8mTU89Tk9QT09WUE9QUU9EUk83U08qVE8eW08sXE8/XU9aXk+JX0+xYE/JYU/ZYk/IY0+UZE93ZU9+Zk9/Z091aE9haU85LlAgL1CDMFDeMVDnMlDCM1CPNFBUTFAvTVBPTlBqT1B0UFBrUVBYUlBEU1AzVFAjW1AgXFAwXVBHXlB2X1ChYFC+YVDSYlDHY1CVZFBzZVB5ZlCBZ1B3aFBbaVAyLlEgL1F/MFHYMVHhMlG+M1GXNFFkNVEmTFEtTVFNTlFoT1F0UFFvUVFgUlFOU1E7VFEqXFEkXVE1XlFhX1GQYFGxYVHJYlHGY1GdZFF4ZVF8ZlGLZ1GCaFFhaVE0LlIdL1J0MFLJMVLRMlKuM1KQNFJqNVIwTFIgTVI3TlJOT1JeUFJkUVJiUlJaU1JNVFI/VVIzVlIrV1InWFIjXFIfXVIqXlJRX1KEYFKqYVLDYlLHY1KqZFKBZVJ+ZlKSZ1KRaFJyaVJBL1NeMFOpMVO0MlOWM1N4NFNcNVMwTVMfTlMyT1NHUFNXUVNhUlNiU1NdVFNWVVNSVlNQV1NNWFNHWVM4WlMjXFMdXVMkXlNHX1N8YFOmYVO+YlPJY1O1ZFOHZVN9ZlOVZ1OdaFOHaVNValMgL1RIMFSBMVSOMlR6M1ReNFRBNVQjTlQfT1QxUFRDUVRPUlRSU1RRVFRTVVRXVlRXV1RWWFRQWVQ+WlQlXVQfXlQ+X1R0YFSfYVS4YlTLY1S8ZFSIZVR2ZlSSZ1SkaFSaaVRtalQvL1U3MFVhMVVoMlVcM1VLNFUwT1UhUFUrUVUvUlUvU1UwVFU3VVU8VlU9V1U8WFU5WVUsXlUzX1VmYFWTYVWzYlXQY1XCZFWHZVVuZlWLZ1WmaFWnaVWCalVAL1YnMFZHMVZJMlZAM1Y7NFYoQVY1QlYlT1YhUFYgV1YeWFYeXlYmX1ZXYFaEYVarYlbOY1bCZFaDZVZlZlaBZ1ahaFasaVaQalZOMFc1MVc4MlcxM1cwNFclQFchQVdlQldVT1cjUFcfX1dEYFduYVeZYle/Y1ezZFd3ZVdaZldzZ1eYaFetaVeaaldXMFguMVgzMlgsM1grNFgjQVhsQlh2Q1gnX1gnYFhIYVh2YliiY1ibZFhoZVhPZlhlZ1iMaFipaVicalhbMFkvMVk3MlkrM1klNFkdQVlbQlmIQ1lMYFkgYVlNYlmBY1mDZFlaZVlFZllYZ1l+aFmfaVmUallVMFo5MVpCMlosQVpJQlqSQ1p+RFo1U1odYVo1YlppY1puZFpKZVo7ZlpNZ1pyaFqTaVqGalpIL1sfMFtGMVtQMlsxQVtHQlubQ1ukRFtiU1siVFsnVVsiYVsvYltaY1tXZFs4ZVswZltDZ1tqaFuLaVt6als+L1wmMFxVMVxhMlw7QVxRQlyeQ1ydRFxgUlwhU1wyVFw7VVw2VlwnYVwpYlxHY1w9ZFwkZVwiZlw4Z1xhaFyBaVxvalw3L10uMF1lMV1zMl1GQV1dQl2RQ11mRF0sUl0uU11CVF1KVV1DVl0xV10dYV0gYl0vY10iZl0tZ11VaF1yaV1gal0vL14xMF5rMV55Ml5KQV5jQl57Q144RV4fUV4gUl41U15HVF5NVV5GVl41V14jZl4iZ15GaF5faV5Pal4nL18pMF9cMV9qMl9AQV9aQl9uQ19FRF9IRV9WRl8wUV8oUl84U19FVF9JVV9DVl83V18qWF8eZl8dZ188aF9QaV9Eal8kL2AeMGBFMWBRMmAyNWBGNmBHQWBTQmB2Q2BzRGB/RWB0RmAzUGAhUWAvUmA7U2BDVGBFVWBBVmA6V2AwWGAlZ2A6aGBNaWBCamAlL2EdMGE8MWFEMmErNGEvNWGBNmGCN2E5QWFXQmF8Q2GHRGGORWFqRmEjUGElUWExUmE6U2E/VGFAVWE9VmE4V2ExWGEnZmEeZ2E9aGFPaWFFamEnL2IlMGJDMWJGMmIrNGJJNWKkNmKfN2JRQGIkQWJaQmJpQ2J0RGJ/RWJPUGIiUWIrUmIxU2I1VGI2VWI1VmIzV2ItWGIlZmIhZ2JBaGJSaWJHamIoL2MvMGNMMWNKMmMsM2MfNGNiNWO4NmOtN2NgQGMrQWNXQmNMQ2NVRGNlRWM0UWMeUmMjU2MnVGMqVWMsVmMtV2MqWGMjZmMiZ2NDaGNUaWNIamMpL2Q1MGRQMWRJMmQrM2QsNGR2NWTDNmSzN2RjQGQtQWRQQmQ/Q2RKRGRQRWQgVGQfVWQlVmQoV2QoWGQjZmQkZ2RDaGRTaWRGamQnL2UzMGVKMWVAMmUoM2U5NGWDNWXANmWqN2VYQGU0QWVSQmVHQ2VMRGU+VWUdVmUiV2UjWGUgZmUqZ2VEaGVNaWU+amUiL2YoMGY5MWYvMmYiM2ZDNGaGNWapNmaON2ZEQGZAQWZfQmZZQ2ZMRGYtZWYeZmY5Z2ZGaGZCaWYwMGcgM2dINGd9NWd6NmdcN2coP2cgQGdPQWdvQmdoQ2dHRGceZWcyZmdMZ2dJaGczaWcfM2hENGhoNWhINmgvP2gqQGhcQWh4QmhjQ2g0ZWhDZmhYZ2hHaGgpM2k2NGlNNWk1NmkmP2kuQGleQWlsQmlJR2klZGkgZWlHZmlWZ2lBaGklM2oxNGpKNWpBNmotP2ooQGpNQWpMQmonRmolR2ozZWo2ZmpBZ2o1aGolLmsgL2s4MGs6MWskM2s7NGtbNWtNNmspP2seQGs2QWssRWsfRms8R2smZmsjZ2slaGslaWseLmw7L2xhMGxiMWw8MmwnM2xONGx0NWxVNmwfQGwsQWwfRWw1RmwvaGwhaWwdLW0eLm1SL21/MG16MW1KMm02M21vNG2dNW1qQG0oRG0nRW0sLW4nLm5hL26MMG6AMW5MMm5DM26PNG69NW52QG4fRG4oLW8uLm9qL2+PMG97MW9GMm9IM2+cNG/ANW9uQ28hLXA2LnBxL3COMHByMXA+MnBKM3CcNHCvNXBdLXE9LnF1L3GJMHFnMXE7MnFZM3GhNHGeNXFRLXI9LnJvL3J7MHJYMXI/MnJyM3KtNHKWNXJJLXMzLnNbL3NhMHNDMXNDMnOEM3OtNHOINXM9LXQjLnQ/L3RAMHQtMXRFMnSLM3SiNHR1NXQvLnUjL3UjMHUeMXVJMnWNM3WUNHVjNXUjMXZRMnaRM3aKNHZRMXdXMneUM3d+NHc8MXhUMniOM3huNHgoMXlIMnmAM3ldMXo8MnpxM3pMMXs5MntoM3s8MXw8MnxlM3wwMX1AMn1nM30uMX4+Mn5nM34vMX84Mn9eM38vMYAyMoBUM4AvMIEdMYEuMoFJM4EsMIIgMYIxMoJFM4InMIMkMYNDMoNdM4MsMIQlMYRZMoR6M4Q0MIUxMYV8MoWQM4UzMIZKMYapMoajM4Y1L4ceMIduMYfDMoetM4c/L4g2MIihMYjiMoi8M4hLL4k4MImpMYnuMonIM4lVL4oqMIqPMYraMoq8M4pUL4sfMItuMYumMouRM4tEOIsfOYsqOoswO4suPIsfQIs7QYslMIwvMYxjMoyFM4xOOIw9OYxWOoxkO4xjPIxJPYwoPowiP4wnQIwsMY0xMo1sM41SN40eOI1FOY1kOo13O418PI1kPY1FPo0+P40kMo4iM44gOI4vOY5IOo5YO45lPI5gPY5HPo4uQI4dQY41OY8fOo8oO486PI9HPY82QI8yQY9IPJAoPZAiQJAgQZAiPpQmP5Qt"
      },
      "figure2": {
        "c": 112,
        "r": 150,
        "n": 2108,
        "d": "ShgcSxgrTBgtTRgnThgdSRk5ShleSxl2TBl5TRlwThlbTxk1RxocSBpLSRp3ShqTSxqmTBqsTRqlThqPTxpmUBo4Rxs8SBtxSRuXShu0SxvITBvOTRvEThusTxuJUBteURsuRxw4SBxaSRx+ShysSxzNTBzTTRy8ThybTxyBUBxkURw4SB0jSR01Sh1fSx2WTB2pTR18Th1RTx1EUB07UR0iSB4cSh4mSx5kTB6ATR5HRh8mRx9ASB9OSR89Sh8wSx9kTB9zTR8yRiA0RyBeSCB9SSBrSiBBSyBOTCBVTSAqTiAnTyA4UCAnRiEnRyFRSCF6SSF4SiFJSyEoTCEfTSEdTiErTyE2UCEgRyIxSCJbSSJoSiJNSyIjTiIoTyIeRSMvRiMfRyMcSCM5SSNCSiMxSyMbRSQnSSQaSiQdSyQgTCQaUCQbUSQjSyUhTCUhOyYxPCZPPSZiPiZjPyZUQCY/QSYwQiYrQyYtRCYzRSY2RiYpSiYcSyYsTCYvOSclOidTOyeIPCetPSe/PifAPyetQCePQSd4QiduQydxRCd4RSdzRidRRychSyceTCceOCgqOShhOiieOyjIPCjZPSjePijePyjTQCi8QSikQiibQyiiRCimRSiNRihZRyglNykkOClaOSmXOinFOynXPCnZPSnYPinVPynLQCm4QSmjQimaQymgRCmeRSl7RilIRykgUCkaUSknUiklNypJOCqDOSquOirEOyrJPCrGPSq/Piq1PyqlQCqVQSqKQiqGQyqLRCqFRSpjRio6RyobUCo8USpXUipYUypCVComNis1NytsOCuWOSuoOiuqOyuiPCuWPSuIPit4PytlQCthQStrQit6QyuMRCuIRStiRis6RyscTyslUCtaUSt9UiuHUyt/VCtoVStPVis0NSwvNixiNyyKOCyYOSyQOix8OyxnPCxXPSxMPiw7PywtQCw8QSxhQiyGQyylRCyiRSxyRixARywfTywzUCxvUSyWUiytUyy7VCy1VSygVix5VyxANC02NS1tNi2XNy2fOC2LOS1sOi1MOy01PC0tPS0qPi0dQC01QS1uQi2eQy23RC20RS2IRi1NRy0jTi0aTy1DUC11US2cUi3CUy3ZVC3bVS3PVi2sVy1pWC0qMy5HNC6DNS6uNi62Ny6eOC53OS5ROi4yOy4hPC4ePS4dQC4/QS5+Qi6tQy68RC62RS6URi5cRy4pTS4cTi41Ty5RUC5nUS6HUi62Uy7UVC7ZVS7TVi64Vy58WC4+WS4bMS8oMi9YMy+UNC+7NS/CNi+uNy+KOC9nOS9IOi8qPy8eQC9JQS+DQi+rQy+zRC+lRS+DRi9SRy8oTC8kTS88Ti9OTy9XUC9TUS9cUi+FUy+pVC+1VS+2Vi+kVy94WC9GWS8mMDA9MTBwMjCaMzCvNDCxNTChNjCINzBvODBcOTBEOjAkPzAqQDBWQTCAQjCWQzCVRDCDRTBnRjBIRzAtSzAaTDA4TTBPTjBUTzBLUDA6UTAzUjBDUzBZVDBsVTB5VjB2VzBgWDBGWTAyWjAeLjEcLzFFMDF/MTGoMjGlMzGJNDF3NTFvNjFpNzFiODFXOTFBOjEjPjEgPzFAQDFoQTF8QjF7QzFxRDFmRTFeRjFQRzE3SDEbTDE0TTFETjFATzEwUDEgUTEaUzEbVDEoVTE2VjE7VzE7WDE/WTE7WjEnLjI/LzJ7MDKnMTKqMjKIMzJcNDJSNTJdNjJkNzJfODJQOTI8OjIhPjIyPzJQQDJoQTJtQjJjQzJWRDJRRTJORjJARzIoSzIcTDIsTTI1TjI0TzItUDIkUTIbVzIbWDItWTIzWjIlLTMxLjNwLzOdMDOmMTONMjNjMzNNNDNZNTNnNjNlNzNXODNDOTMtPTMiPjM8PzNMQDNTQTNTQjNLQzM9RDMzRTMqRjMeSjMiSzMvTDM4TTM/TjNFTzNGUDM8UTMtUjMaWTMbLDQjLTRiLjSULzSbMDSKMTRpMjRNMzRPNDRiNTRoNjRcNzRIODQwOTQaPTQgPjQxPzQ4QDQ+QTQ+QjQ3QzQqRDQdSTQkSjQ0SzQ7TDQ/TTRITjRVTzRYUDRJUTQ0UjQdKzUdLDVZLTWRLjWZLzWHMDV1MTVkMjVZMzVaNDVjNTVdNjVLNzU5ODUkPjUdPzUiQDUpQTUpQjUhSTUkSjUuSzUvTDUvTTU6TjVPTzVaUDVHUTUqKzZHLDaNLTakLjaVLzaGMDZ/MTZ/MjZ5MzZxNDZnNTZRNjZANzY9ODYsTTYkTjZATzZQUDY8UTYcKjcpKzdqLDedLTekLjeeLzebMDeaMTeZMjeTMzeINDd5NTdgNjdNNzdHODcyTjcyTzdAUDcyWjcoWzcpKjg9KzhzLDiULTigLjikLzikMDipMTirMjipMzimNDimNTiUNjhnNzg8ODgdTjgjTzgtUDgkWTgeWjg9WzhDXDglKjk+KzlhLDl7LTmOLjmULzmVMDmkMTmyMjm5Mzm9NDnANTmoNjlnNzkmWTkbWjk/WzlNXDkvKjopKzo8LDpRLTplLjpsLzp0MDqOMTqkMjqsMzqwNDq0NTqfNjpeNzofWjovWzpAXDopLDslLTswLjs4LztKMDtnMTt/MjuLMzuZNDusNTulNjt1Nzs6WzseLzwkMDxBMTxaMjxuMzyKNDypNTyxNjyaNzxsODw3MD0iMT05Mj1SMz12ND2bNT2uNj2pNz2MOD1aOT0qMT4fMj41Mz5YND59NT6UNj6WNz6GOD5mOT5BOj4kMj8fMz80ND9RNT9nNj9uNz9nOD9cOT9NOj87Oz8nVT8bVj8bL0AbMEAsMUArMkAeM0AaNEAlNUA3NkBIN0BPOEBSOUBROkBJO0A9PEAwPUAiU0AhVEBKVUBpVkBaV0A0WEAfLkEiL0FGMEFgMUFZMkE4M0EaNkEsN0FAOEFLOUFOOkFNO0FNPEFNPUFCPkEqUkE3U0FtVEGSVUGQVkFpV0E/WEEkLUIfLkJHL0J3MEKPMUKDMkJdM0IxN0IpOEI5OUJBOkJJO0JXPEJkPUJjPkJPP0IzUEIlUUJGUkJxU0KOVEKIVUJqVkJEV0IlLEMdLUM8LkNnL0OUMEOnMUOaMkN6M0NQNEMoOEMdOUMrOkNBO0NcPENyPUN3PkNsP0NXQEM6QUMhTUMlTkM/T0NUUENkUUNvUkNxU0NmVENQVUM3VkMdLEQ3LURWLkR5L0SZMESkMUSaMkSGM0RnNEQ/NUQaOkQrO0RGPERfPURuPkRtP0RhQERRQURFQkQySkQbS0Q1TERYTUR7TkSMT0SAUERtUURaUkRHU0QyVEQfK0UsLEVLLUVlLkV9L0WPMEWUMUWPMkWBM0VpNEVGNUUjO0UePEU0PUVLPkVVP0VWQEVbQUVoQkVgQ0VAREUlSEUbSUU1SkVZS0V5TEWLTUWLTkV2T0VUUEU6UUUqUkUaKkYcK0Y8LEZULUZnLkZ4L0aAMEaCMUZ9MkZvM0ZZNEY8NUYgPUYrPkY4P0ZDQEZZQUZ2QkZ7Q0ZoREZIRUYjR0YhSEYySUZHSkZbS0ZhTEZWTUZDTkYtT0YaKkcqK0dGLEdXLUdjLkduL0dyMEdvMUdlMkdVM0dANEcpPkcjP0c3QEdSQUdoQkdpQ0dfREdHRUcmRkcaR0cfSEckSUclSkcjS0cfKUggKkg/K0hSLEhaLUheLkhgL0hfMEhYMUhLMkg7M0gnPkgaP0g2QEhRQUheQkhTQ0g6REgmRUgcKUk0KklWK0liLEljLUlhLklXL0lNMElDMUk1MkkmP0kgQEkzQUlFQklCQ0klKEoaKUpDKkpkK0prLEppLUpjLkpUL0pGMEo6MUoqQkoaKEsiKUtMKktnK0tqLEtnLUtgLktTL0tIMEs7MUsoKEwnKUxOKkxlK0xpLExmLUxcLkxQL0xHMEw7MUwmKE0nKU1NKk1jK01oLE1jLU1WLk1JL01CME05MU0mKE4jKU5KKk5iK05mLE5fLU5QLk5EL05AME48MU4uMk4cKE8gKU9HKk9jK09oLE9eLU9PLk9GL09FME9EMU87Mk8rKFAeKVBEKlBkK1BwLFBnLVBXLlBOL1BNMFBNMVBGMlA4M1AlKFEdKVFFKlFpK1F8LFF5LVFpLlFcL1FZMFFYMVFOMlE/M1EuNFEaPlEbP1EfQFEmQVEvQlEwQ1EnKFIdKVJHKlJxK1KKLFKOLVKALlJvL1JnMFJkMVJaMlJJM1I3NFIhPVIdPlItP1I5QFJHQVJUQlJbQ1JTRFI+RVInKFMcKVNKKlN8K1ObLFOjLVOXLlOFL1N5MFN2MVNvMlNeM1NGNFMsPVMvPlNEP1NUQFNmQVN6QlOGQ1ODRFNwRVNRRlMvKFQbKVRMKlSFK1SqLFS1LVSrLlSYL1SNMFSNMVSLMlR7M1ReNFQ7NVQbPFQpPVRFPlRaP1RqQFR/QVSVQlSkQ1SmRFSWRVR3RlRPR1QqKVVKKlWIK1WxLFW/LVW5LlWrL1WkMFWmMVWmMlWZM1V7NFVONVUlO1UiPFU+PVVbPlVtP1V6QFWNQVWhQlWwQ1W2RFWsRVWTRlVvR1VGSFUgKVZBKlaCK1awLFbCLVbCLla6L1a3MFa6MVa6MlawM1aUNFZkNVYyO1YtPFZLPVZmPlZ2P1aCQFaRQVaiQlaxQ1a5RFa4RVapRlaNR1ZnSFY5KVczKld0K1eoLFe/LVfGLlfDL1fCMFfGMVfIMlfAM1eoNFd4NVdAO1cwPFdMPVdlPld0P1d/QFeNQVeeQletQ1e4RFe8RVe4RlelR1eDSFdUSVclKVgkKlhgK1iaLFi5LVjHLljIL1jHMFjLMVjPMljLM1i2NFiKNVhONlggO1guPFhHPVhdPlhrP1h4QFiGQViVQlimQ1izRFi6RVi+RlizR1iWSFhqSVg3KllMK1mJLFmxLVnELlnKL1nJMFnMMVnRMlnOM1m+NFmYNVleNlkqO1kpPFlCPVlVPlliP1lvQFl+QVmLQlmaQ1mmRFmxRVm5Rlm1R1mdSFl0SVlDSlkaKlo6K1p2LFqkLVq8LlrHL1rHMFrHMVrMMlrNM1rCNFqkNVpvNlo5O1ojPFo7PVpQPlpbP1pmQFpzQVp+QlqHQ1qRRFqcRVqmRlqmR1qUSFpySVpJSloiKlspK1thLFuSLVuwLlu9L1vAMFvAMVvGMlvLM1vFNFuuNVuANltHN1sdPFswPVtGPltUP1tdQFtnQVttQltxQ1t3RFuARVuIRluKR1t/SFtnSVtKSlsrKlwbK1xILFx8LVygLlyxL1y2MFy5MVzBMlzJM1zHNFy0NVyKNlxQN1wgPFwgPVw2PlxFP1xOQFxVQVxaQlxfQ1xjRFxmRVxqRlxrR1xnSFxdSVxMSlwzK10xLF1hLV2LLl2jL12sMF2wMV25Ml3EM13HNF22NV2MNl1QN10ePV0jPl0yP105QF0+QV1FQl1QQ11YRF1aRV1XRl1TR11SSF1TSV1NSl03S10bK14fLF5ILV5zLl6PL16bMF6iMV6sMl69M17ENF61NV6KNl5KPl4fP14iQF4kQV4tQl4+Q15PRF5YRV5TRl5JR15ESF5GSV5GSl40S14aLF84LV9fLl94L1+DMF+NMV+cMl+xM1+8NF+uNV+CNl9CQl8sQ19FRF9URV9TRl9JR18+SF9ASV9KSl9AS18hLGAwLWBNLmBfL2BnMGB0MWCKMmCkM2CxNGCmNWB8NmA+QmAiQ2A8RGBLRWBMRmBER2A8SGBISWBnSmBpS2BAK2EcLGEwLWFBLmFLL2FTMGFjMWF/MmGcM2GqNGGhNWF6NmE/QmEdQ2EzRGFARWFARmE7R2E+SGFbSWGFSmGMS2FkTGEnK2IlLGI2LWJALmJIL2JUMGJnMWKCMmKcM2KpNGKfNWJ5NmJCQ2ImRGIxRWIzRmI2R2JGSGJoSWKGSmKOS2JxTGIxKmMmK2M3LGNELWNPLmNYL2NlMGN4MWOMMmOeM2OmNGOZNWNzNmNARGMeRWMmRmMyR2NGSGNfSWNvSmNwS2NUTGMkKGQdKWQxKmRGK2RXLGRiLWRqLmRvL2R4MGSFMWSQMmSZM2SaNGSLNWRmNmQ5RWQbRmQsR2Q9SGRISWRLSmRCS2QoJ2UqKGVCKWVaKmVvK2V/LGWHLWWGLmWAL2WBMGWHMWWJMmWIM2WDNGVyNWVQNmUrRmUhR2UtSGUuSWUpSmUeJWYdJmY5J2ZYKGZzKWaHKmaXK2ahLGahLWaTLmaCL2Z7MGZ5MWZyMmZnM2ZcNGZMNWYzR2YaJGceJWc/JmdmJ2eIKGeeKWeqKmeyK2ezLGepLWeSLmd6L2dqMGdiMWdVMmdDM2cyNGckI2gcJGg6JWhiJmiJJ2inKGi2KWi5Kmi4K2ixLGifLWiGLmhuL2hbMGhMMWg6MmglQ2gmRGgnRWgaImkdI2k1JGlUJWl4JmmYJ2msKGm0KWmxKmmpK2mbLGmELWlwLmleL2lLMGk4MWkkQmktQ2k5RGk0RWkjIWocImo1I2pNJGplJWp+JmqSJ2qaKGqZKWqRKmqGK2pzLGpdLWpOLmpEL2o0MGojQWoxQmpQQ2pSRGo+RWoqIWsvImtKI2tdJGtsJWt6JmuAJ2t9KGt1KWtpKmtYK2tELGsyLWsnLmshQGsnQWtcQmt+Q2tsRGtHRWswRmsgIGwhIWw+ImxUI2xhJGxoJWxsJmxrJ2xmKGxcKWxLKmw0K2wfQGxFQWyKQmylQ2yGRGxVRWw4RmwqR2weIG0tIW1GIm1WI21dJG1fJW1fJm1cJ21ZKG1PKW07Km0gP20pQG1nQW2pQm25Q22cRG1sRW1IRm03R20rSG0bH24hIG44IW5LIm5VI25ZJG5aJW5ZJm5XJ25TKG5HKW4xP248QG6CQW63Qm6/Q26qRG6ERW5fRm5HR242SG4hH28rIG8+IW9NIm9VI29VJG9UJW9WJm9WJ29QKG9AKW8oPm8aP29OQG+UQW+7Qm+/Q2+yRG+WRW9yRm9VR288SG8jHnAfH3AyIHBCIXBOInBRI3BOJHBNJXBQJnBSJ3BKKHA1KXAcPnAlP3BiQHCgQXC9QnDBQ3C2RHCdRXB6RnBXR3A5SHAfHnElH3E3IHFFIXFOInFMI3FGJHFHJXFIJnFGJ3E7KHElPnE1P3F2QHGqQXG+QnHAQ3GzRHGZRXF2RnFPR3ExHnIrH3I7IHJFIXJJInJFI3I/JHI9JXI7JnI0J3ImPnI8P3KBQHKtQXK1QnKyQ3KlRHKPRXJuRnJIR3IrHXMbHnMvH3M8IHNBIXNBInM+I3M6JHM1JXMtJnMgPnM4P3N4QHOfQXOfQnOYQ3ORRHOBRXNiRnM/R3MmHXQgHnQyH3Q7IHQ9IXQ9InQ9I3Q6JHQyJXQiPnQoP3RhQHSGQXSGQnSAQ3R9RHRvRXRSRnQzR3QdHXUmHnU1H3U8IHU/IXU/InU/I3U9JHUyJXUdP3VFQHVmQXVqQnVqQ3VoRHVZRXVBRnUpHXYnHnY1H3Y9IHZBIXZAInY9I3Y5JHYuP3YoQHZBQXZIQnZNQ3ZNRHZBRXYxRnYgHXciHncxH3c8IHdBIXc9Inc3I3cvJHcjQHceQXcpQncyQ3c1RHcvRXclHXgbHngrH3g4IHg/IXg9IngzI3gnJHgaQngfQ3gmRHglRXgfHnkoH3k4IHlAIXk/Ink3I3krJHkbQ3kfRHkgRXkcHnopH3o8IHpDIXpDIno/I3o0JHoiQ3oeRHofRXoaHnspH3s7IHtDIXtGIntDI3s1JHsfQ3seRHseHnwiH3wxIHw6IXw8Inw2I3wlQ3wbRHwbH30fIH0mIX0nIn0hQYIhQoIiQIMoQYM9QoNDQ4M1RIMdP4QaQIQ5QYRaQoRoQ4RdRIRDRYQnP4UjQIVFQYVpQoV9Q4V9RIVyRYVcRoVCR4UrSIUaP4YtQIZKQYZnQoZ5Q4aDRIaIRYaERoZ1R4ZeSIZESYYuSoYeIYceIocgI4caPociP4cyQIdHQYdbQodpQ4d1RIeBRYeIRoeIR4d9SIdnSYdQSoc/S4cxTIcjIIgtIYg/Iog+I4gzJIggPogkP4gvQIg9QYhKQohWQ4hiRIhsRYh3Roh+R4h8SIhvSYhfSohZS4hdTIhaTYg+H4khIIlPIYlrIolmI4lTJIk8JYkpJokgJ4kgPokdP4kkQIkrQYkyQok7Q4lERIlNRYlYRolgR4lhSIlcSYlUSolTS4lcTIlmTYlmTolDH4ofIIpbIYqJIoqII4pxJIphJYpXJopYJ4poKIpSKYodQoocQ4oiRIooRYouRooyR4o0SIo0SYo1Soo1S4o0TIo8TYpTTopJT4oaH4sbIItgIYuVIouUI4t+JIt6JYt4JotxJ4uGKIt7KYs1TYsaH4waIIxXIYx7Iox1I4xnJIxkJYxeJoxPJ4xTKIxQKYwnII0kIY00Io01I40yJI0uJY0qJo0iJ40d"
      },
      "figure3": {
        "c": 127,
        "r": 130,
        "n": 5439,
        "d": "ZAMjZQMjYwQlZAQvZQQ5ZgREZwQ8ZQUpZgVCZwVMaAU6ZgYtZwY8aAY8aQYyagYuawYzbAYzZwckaActaQc2agc4awc6bAc9bQcuaQg5aghGawhHbAhGbQg3UQkkaQkxaglPawlZbAlXbQlATwpHUAqHUQqQUgpqUwo3aQo0agpbawprbApjbQo7TwuJUAvVUQvOUguuUwuAVAtMVQsuaAspaQtWagt1awt/bAtsbQszTgwqTwyWUAzbUQzZUgzDUwydVAxsVQxRVgw9aAxMaQx+agyPawyObAxubQwsTg0rTw2SUA3SUQ3LUg2sUw2OVA1oVQ1BVg02Vw0mZw0uaA1zaQ2dag2iaw2ZbA1rbQ0lTg43Tw6WUA6+UQ6oUg6NUw6DVA5yVQ5AZw5UaA6YaQ6pag6naw6ZbA5gTg9UTw+kUA+2UQ+mUg+UUw+HVA9+VQ9bZg8pZw95aA+saQ+tag+paw+UbA9RThBrTxChUBCoURCZUhB4UxBeVBBkVRBZVhAjZhBQZxCdaBC6aRC3ahCzaxCSbBBBTRE7ThF4TxGPUBGBURFdUhFFUxFEVBFPVRE/ZhFtZxGyaBHEaRHEahG+axGPbBE3TRJLThJ7TxKLUBJ0URJCUhJEUxJlVBJWVRItWBI0WRInZRIkZhJ8ZxK8aBLJaRLMahK6axJ3bBImTRM0ThNlTxODUBN9URNSUhNNUxNrVBNTVRMqVxMwWBNGZRM2ZhOOZxPBaBPMaRPKahOkaxNSTRRIThRuTxR+UBR8URRmUhRbUxRVVBQ7VRQjWBQoZRRLZhSdZxS/aBTGaRTAahSIaxQ2SxU9TBWCTRWtThW5TxW1UBWjURWCUhVlUxVFVBUrWBUqWRU7WhUlZRVgZhWoZxW6aBW2aRWhahVlaxUkShY3SxahTBbdTRbkThbaTxbOUBayURaAUhZVUxZCVBYxWBY3WRZFWhYlZBY6ZRZ9ZhazZxa2aBagaRZ1ahY9ShdWSxe5TBfaTRfVThfHTxe6UBeqURd8UhdRUxdGVBc1WBc6WRc/WhclYxcrZBdlZRebZhe3ZxetaBeIaRdNShhhSxiVTBi1TRi9ThiqTxieUBivURikUhhwUxhNVBg2VRglVhgnVxg0WBhQWRhUWhhEWxg8XBgxXRglYxhLZBiDZRiqZhi3ZxikaBh8aRg6Rxk9SBlBSRlVShmGSxmaTBm3TRmxThmKTxmCUBmmURm0UhmNUxlfVBlGVRlSVhl0VxmBWBmPWRmZWhmMWxlzXBlnXRlhXhlgXxlPYBklYhk0YxlxZBmeZRmwZhmzZxmkaBl7aRkyPxosQBpRQRpOQhouRRomRhpvRxqgSBqnSRquShq6Sxq+TBq7TRqZThpzTxp8UBqhURqsUhqbUxqBVBpsVRp9VhqeVxqrWBq4WRrDWhq8WxqeXBqQXRqeXhq1Xxq0YBp8YRpBYhpZYxqcZBq9ZRq8Zhq2ZxqlaBpwaRolPhsyPxt2QBuOQRtvQhs6RBskRRt2Rhu2Rxu8SBuySRuyShvASxvGTButTRuNThuGTxufUBuzURuxUhuqUxuiVBubVRunVhu1Vxu8WBvHWRvMWhvHWxu1XBulXRuvXhvIXxvZYBvEYRuKYhuEYxu1ZBvHZRu/ZhuzZxuXaBtUPhxsPxylQByeQRx8QhxGQxwnRBxZRRycRhyeRxyFSBxwSRyDShy5SxzKTByuTRyQThyTTxyrUByuURypUhysUxy1VBzCVRzMVhzKVxzCWBzGWRzRWhzXWxzCXByYXRyGXhyQXxypYBzIYRy/YhyvYxy6ZBy+ZRy1ZhynZxyBaBw3PR01Ph1/Px2HQB14QR11Qh1TQx1BRB1iRR1qRh1RRx0/SB1NSR2RSh3LSx3LTB2yTR2XTh2ITx2OUB2FUR1/Uh2UUx23VB3UVR3dVh3VVx3JWB3HWR3TWh3gWx3QXB2XXR1hXh1SXx2AYB3GYR3UYh3HYx29ZB22ZR2tZh2eZx1vaB0oPR4yPh5LPx4zQB4vQR49Qh49Qx5TRB5kRR5IRh4pRx4mSB5YSR6mSh7OSx7ATB6oTR6YTh6UTx6XUB6BUR5pUh6FUx62VB7WVR7iVh7iVx7cWB7VWR7WWh7WWx7FXB6ZXR5cXh5EXx59YB66YR6/Yh62Yx6sZB6lZR6kZh6UZx5iaB4rPB8jPR87Ph8oQB8zQR8xQh9TQx+KRB+JRR9URh8mSB8+SR93Sh+oSx+tTB+fTR+bTh+nTx+oUB+RUR+IUh+kUx/HVB/ZVR/kVh/pVx/nWB/cWR/PWh/FWx+2XB+cXR94Xh9pXx97YB+MYR+SYh+PYx+GZB+EZR+SZh+ZZx+FaB9taR9fah9Pax8rPCBFPSBkPiBQPyBhQCB9QSB4QiCXQyCkRCB6RSBDSSA1SiBySyCQTCCSTSCWTiCeTyCdUCCjUSC4UiDLUyDYVCDeVSDfViDhVyDeWCDRWSDDWiC6WyCyXCCgXSCOXiCPXyCLYCB/YSB2YiBoYyBRZCBPZSB1ZiCqZyDDaCDCaSC5aiCkayBxbCBAbSAsbiAkcyAidCAxdSAlOyEjPCFWPSGAPiGHPyGXQCGgQSGbQiGWQyF0RCFFRSEkSiFBSyFkTCFsTSF1TiGCTyGRUCGzUSHTUiHgUyHlVCHjVSHYViHKVyG6WCGwWSGyWiGzWyGuXCGXXSGNXiGhXyGuYCGiYSGHYiFhYyE2ZCEkZSFEZiGEZyGwaCHCaSHKaiHKayG8bCGnbSGabiGObyFxcCFHcSEqciEwcyFSdCFfdSFLdiE2OyItPCJSPSJ5PiKOPyKSQCKDQSJ0QiJfQyJARCIjSiIqSyJMTCJYTSJnTiKFTyKlUCLJUSLjUiLsUyLtVCLnVSLUViK0VyKbWCKXWSKYWiKcWyKXXCKHXSKQXiKwXyLFYCK9YSKwYiKSYyJgZCI3ZSIuZiJSZyJ7aCKWaSKlaiKsayKxbCKzbSK1biKybyKbcCJscSJFciJAcyJOdCJMdSJBdiI4dyIjNiMuNyNAOCNKOSNJOiNAOyNJPCNfPSNnPiNoPyNlQCNUQSNDQiMxSiNPSyN3TCN/TSOJTiOjTyO8UCPOUSPbUiPeUyPZVCPTVSPBViOjVyObWCOSWSOCWiN/WyN3XCN1XSOQXiOzXyO4YCOyYSO3YiOsYyOLZCNiZSNEZiNFZyNVaCNcaSNaaiNZayNabCNWbSNUbiNYbyNWcCNFcSMvciMiGyRGHCRCNCQtNSRTNiSCNySfOCSrOSSjOiSOOySTPCSUPSRjPiQ9PyQ2QCQsSSRISiSMSySvTCSvTSSpTiSpTySrUCSrUSSoUiSjUySdVCShVSShViSQVySWWCSOWSSBWiRzWyRnXCRuXSSGXiSdXySPYCSNYSSkYiSpYySXZCR6ZSRkZiRYZyRRaCREaSQ4aiQ1ayQzbCQoGiUkGyVqHCVoHSU6KCUrKSU8KiU/KyU1LCUnLSUjLiUwLyVJMCVfMSVpMiVlMyVnNCV7NSWcNiW6NyXEOCXDOSXEOiXJOyXPPCWvPSVhPiUlRSUsRiVHRyVTSCVmSSWSSiW9SyXFTCWxTSWWTiWETyV7UCV3USVvUiVrUyVuVCWCVSWVViWIVyWIWCWPWSWJWiV/WyV6XCV4XSVzXiVyXyVWYCVXYSV+YiWbYyWXZCWDZSVzZiVoZyVgaCVWaSVLaiVKayVFbCU2bSUlGyZIHCZhHSZjHiZBHyYlICYmISYsIiYtIyYrJCYsJSYyJiY+JyZSKCZwKSaMKiaXKyaPLCZ8LSZ1LiaFLyacMCamMSafMiaPMyaINCaUNSakNiazNya2OCaoOSarOia8OybBPCakPSZ2PiZBRCY9RSZvRiaXRyatSCa5SSbHSibNSya4TCaQTSZnTiZRTyZVUCZjUSZqUiZuUyZwVCZzVSZ7ViaFVyaaWCajWSaRWiaIWyaDXCZ5XSZeXiZEXyYqYCYqYSZUYiZ/YyaBZCZyZSZsZiZqZyZoaCZkaSZhaiZhayZYbCZIbSY3biYiGidDGydBHCdEHSdkHidxHyd0ICeCISeNIieOIyeGJCd5JSdvJidqJyduKCd6KSeLKieVKyeYLCeOLSd/LieALyeAMCdyMSdiMidSMydWNCduNSeFNieYNyeROCd3OSd1OieEOyeGPCd7PSdzPiddPycnQickQydIRCdjRSd4RieSRye3SCfESSe7SiesSyeHTCdXTSc6Tic2TydKUCdpUSd8Uid9Uyd0VCdlVSduVieWVye0WCeuWSeZWieEWyd0XCdpXSdPXicoYSc2YidhYydlZCdaZSdVZidaZydgaCdhaSdjaidhaydZbCdJbScwGShDGihdGyhBHCgsHSg/HihrHyiQICioISi0IiizIyinJCiQJSh2JihfJyhQKChKKShOKihQKyhPLChGLSg4Lig3Lyg5MCg4MSg7MigzMyg9NChbNShxNih1NyhWOCg1OSg0OihMOyhVPChMPShLPihKPygsQig8QyhxRCh/RSh4Rih0RyiLSCiUSSiBSihmSyhFTCgpTSgjTigyTyhKUChjUShzUihyUyhnVChgVShxViiOVyiXWCiJWSh7WihyWyhpXChZXShIXigkYSgmYihLYyhaZChRZShAZihBZyhLaChOaShPaihTayhMbCg1GSlIGilCGykpHCkiHiktHylJICldISllIillIylfJClUJSlGJik2JyknMCkuMSk8Mik8MylENClZNSldNilLNykkOikwOylQPClbPSlUPilKPyk6QCkmQSkpQilTQymCRCmIRSluRilORylASCk4SSkwSiknTSkiTikyTylGUClTUSlaUilZUylYVClfVSlnVilpVyldWClLWSlEWilRWylbXClRXSlbXilGYikzYylEZCk9ZSkrZikqZyk1aCkyaSkzaik+aykyGSokLyomMCo0MSpBMipIMypMNCpNNSo7NiolOiooOypWPCp4PSp+Pip7Pyp+QCp4QSpwQip1Qyp7RCpyRSpaRio2TiomTyosUCo2USpBUipNUypcVCphVSpaVipLVyoyWColWSoyWipIWypVXCpQXSp3XiqDXyo0YyowZCotLysxMCtBMStPMitVMytKNCs0Ois4OytePCt9PSuWPiukPyulQCuUQSuBQitzQytnRCtjRStiRitJUCskUStLUit6UyuQVCuDVStfVis4WCsiWSs3WitBWytLXCtWXSuDXiufXytZYys7ZCs2LiwlLyw8MCxLMSxaMixaMyw9OCwtOSxFOixhOyx0PCyAPSyQPiyiPyylQCyKQSxhQixIQyxIRCxhRSx4RixrRyxCSCw1SSxXSixWSywyTCwmTSwxTiwtTywjUCxFUSyHUiy1Uyy9VCyiVSxnViwyWCwmWSw5Wiw+WyxOXCxrXSyGXiyVXyxjYyw7ZCw0Li0kLy1EMC1QMS1UMi1HMy0lNi0nNy1AOC1gOS10Oi16Oy19PC1+PS2IPi2dPy2xQC2rQS17Qi1FQy1BRC1rRS2ORi2ORy14SC13SS2VSi2RSy1hTC08TS09Ti1QTy1gUC2EUS2oUi20Uy2zVC2UVS1ZVi0wWC0nWS09Wi1PWy1qXC2MXS2OXi2GXy1hYC0lYy0mLy5BMC5PMS48Mi4jNC4jNS4uNi5ENy5gOC52OS54Oi59Oy6FPC6FPS6XPi63Py7IQC7LQS66Qi6TQy6GRC6eRS60Ri61Ry6tSC6rSS6rSi6fSy50TC5JTS5YTi6ETy6TUC6UUS6PUi6DUy5wVC5VVS43Vi4mWC4nWS45Wi5RWy53XC6lXS6tXi6SXy5mYC4zLy8rMC8+MS8oMy8rNC86NS89Ni9INy9kOC93OS90Oi97Oy+DPC+PPS+xPi/OPy/UQC/ZQS/iQi/gQy/VRC/MRS/JRi/CRy+1SC+nSS+TSi+BSy98TC91TS97Ti97Ty9zUC9tUS9YUi9DUy8uVC8kWC8jWS8tWi8+Wy9mXC+jXS/MXi+9Xy+CYC88MjAkMzA1NDA5NTA0NjA0NzBVODB2OTB2OjBvOzB3PDCZPTC8PjDKPzDRQDDgQTDrQjDuQzDmRDDRRTC4RjCsRzCeSDCKSTBxSjBmSzCGTDCeTTCFTjBbTzBFUDAwWTAiWjArWzBGXDCEXTDLXjDgXzCvYDBVMjEzMzE8NDEzNzE+ODFhOTF2OjGDOzGVPDGxPTG5PjG1PzHDQDHaQTHcQjHYQzHVRDG+RTGWRjGQRzGVSDGCSTFuSjFtSzGDTDGUTTF8TjFRTzErWzEzXDFlXTGxXjHiXzHWYDGIYTE3MTIxMjI3MzItNDIiNzIpODJHOTJ1OjKdOzKuPDK5PTKyPjKrPzLAQDLCQTKyQjK7QzLMRDLDRTKfRjKXRzKlSDKaSTKJSjKISzKNTDKGTTJlTjI4WzItXDJQXTKQXjLNXzLiYDK5YTJdMDMxMTNAMjM3ODMyOTNwOjOeOzOqPDOrPTOiPjOlPzO1QDOiQTOaQjO8QzPaRDPhRTPVRjPJRzPKSDPDSTOwSjOfSzOYTDN+TTNOTjMlWzMnXDM/XTNyXjOsXzPOYDPMYTOGYjM0LzQjMDQyMTQ9MjQyODQoOTRoOjSTOzSNPDR+PTR8PjSEPzSOQDSNQTSuQjTQQzTYRDTiRTTwRjTvRzTqSDTnSTTVSjS6SzSqTDSKTTRSTjQmUjQyUzRQVDRPVTQ2XDQwXTRVXjSGXzSmYDS5YTSjYjRWMDUkMTUpODUpOTVhOjV9OzVmPDVYPTVdPjVePzVoQDV+QTWtQjXFQzW/RDXSRTXrRjXyRzX2SDX4STXtSjXVSzXATDWkTTVuTjU3UTUwUjWDUzW0VDWrVTV5VjVBVzUsWDUsWTUmXDUlXTU8XjVmXzWFYDWbYTWhYjVyYzVAZDVMZTV0ZjV9ZzVWODYqOTZiOjZ/OzZuPDZaPTZVPjZXPzZnQDZ+QTaFQjaTQzazRDbXRTbkRjbmRzbzSDb8STb3SjblSzbNTDa2TTaKTjZNUTZGUjacUzbGVDa7VTaGVjZMVzY5WDY/WTY4XTYvXjZVXzZ+YDaXYTaOYjZyYzZaZDZuZTahZjatZzZ8aDY5ODcqOTdmOjeaOzeVPDdpPTdbPjdrPzd8QDd9QTdmQjd/QzfGRDfsRTfkRjfgRzfzSDf+STf8SjftSzfUTDfATTedTjdiTzcuUTc9Ujd0UzeQVDeGVTdgVjdDVzdCWDdPWTdKWjctXDciXTc6XjdmXzeQYDeSYTdzYjdiYzdWZDdIZTdqZjd1ZzdDNTglNjg6NzgmODgqOThwOjiyOzilPDiIPTibPji0Pzi4QDidQTh2QjicQzjhRDj3RTjpRjjkRzj4SDj/STj+Sjj2SzjgTDjITTisTjh2Tzg8UDgkUThKUjh9Uzh+VDhtVThiVjhUVzhMWDhWWThTWjg5WzgnXDgyXThWXjiFXzieYDiHYThiYjheYzhnZDhWZThJZjg+ZzgjNTlRNjlXNzkxODk3OTmBOjmnOzmZPDmwPTnYPjngPznbQDnNQTmyQjnDQznsRDn3RTnxRjnyRzn9SDn/STn/Sjn8SznwTDnXTTm3TjmGTzlKUDkrUTlJUjl1Uzl8VDl4VTlyVjldVzlMWDlUWTlUWjlBWzkzXDlDXTluXjmVXzmiYDmNYTlmYjlgYzlyZDlxZTlFZjkjNDovNTpmNjpWNzozODpIOTp5Ojp8OzqGPDrCPTrkPjrkPzrcQDrdQTrdQjreQzrsRDr0RTr3Rjr8Rzr+SDr+STr+Sjr8Szr3TDrjTTq+TjqRTzpZUDo1UTo8UjpXUzpyVDp+VTpuVjpQVzpDWDpJWTpOWjpHWzo+XDpNXTp2XjqaXzqkYDqUYTpuYjpgYzptZDpwZTpLNDsyNTtQNjs8NzsqODs+OTtaOjtlOzuKPDvHPTvfPjvkPzvjQDviQTvjQjvhQzvpRDv0RTv6Rjv9Rzv8SDv7STv6Sjv0SzvuTDvgTTvATjuZTztnUDs4UTsqUjs/UztnVDt8VTttVjtSVztMWDtSWTtVWjtQWztLXDtbXTuHXjuyXzu6YDuoYTuHYjtxYzt2ZDt6ZTtZNDw5NTxFNjwwODwoOTxVOjyNOzy0PDzRPTzfPjzmPzzrQDznQTzkQjzjQzzmRDzyRTz5Rjz6Rzz5SDz2STzzSjzqSzzfTDzZTTzFTjynTzyEUDxcUTw8Ujw7UzxcVDx5VTx8VjyBVzyZWDyiWTyYWjx9WzxqXDyFXTy7XjzdXzzfYDzLYTyxYjyWYzx5ZDxqZTxJMz0lND1HNT1LNj0vOD0xOT2COj2+Oz3QPD3gPT3pPj3pPz3pQD3iQT3jQj3rQz3sRD3wRT30Rj30Rz3uSD3lST3hSj3aSz3UTD3YTT3YTj3MTz3DUD21UT2NUj1tUz11VD2OVT2iVj24Vz3YWD3gWT3VWj23Wz2eXD2yXT3WXj3fXz3XYD3HYT21Yj2RYz1cZD1BZT0laD03aT09aj0jMz41ND5LNT5INj4tNz4rOD5mOT6xOj7OOz7dPD7tPT7wPj7qPz7iQD7VQT7ZQj7vQz7zRD7vRT7uRj7qRz7ZSD7CST68Sj7DSz7RTD7hTT7vTj7uTz7oUD7cUT66Uj6aUz6PVD6dVT6yVj7CVz7PWD7OWT7LWj7NWz7KXD7BXT6yXj6qXz6oYD6sYT6wYj6NYz5NZD4oZz4naD5waT6Xaj6Daz5GMT8yMj9aMz9lND9cNT9INj80Nz9UOD+XOT++Oj/WOz/tPD/0PT/zPj/uPz/jQD/QQT/TQj/tQz/0RD/xRT/wRj/qRz/WSD+5ST+pSj+6Sz/YTD/sTT/0Tj/vTz/gUD/LUT+zUj+QUz93VD+BVT+XVj+hVz+gWD+hWT+6Wj/ZWz/dXD+4XT+DXj93Xz+LYD+oYT+8Yj+cYz9TZD8oZz8+aD94aT+yaj+9az98bD8pL0ArMEBcMUCTMkCtM0CUNEBqNUBKNkA/N0BrOECiOUDCOkDkO0DxPEDzPUD0PkDzP0DrQEDaQUDVQkDjQ0DrREDrRUDvRkDvR0DjSEDNSUDBSkDSS0DpTEDwTUDuTkDoT0DUUEC6UUCdUkBsU0BRVEBZVUBrVkB0V0B3WECRWUC7WkDTW0DTXEC0XUB9XkBtX0CMYECtYUCwYkCJY0BQZEAxZUA3ZkA/Z0BDaEBHaUBjakB7a0BmbEA2LUEjLkFWL0GPMEG5MUHIMkG5M0GONEFhNUFENkE9N0FqOEGiOUHNOkHlO0HjPEHlPUHsPkHxP0HxQEHoQUHbQkHZQ0HbREHeRUHlRkHoR0HiSEHPSUHISkHhS0HxTEHuTUHlTkHhT0HSUEGuUUF9UkFJU0EwVEE8VUFTVkFpV0GJWEGmWUGoWkGwW0HBXEG7XUGWXkF8X0GUYEGkYUGKYkFhY0E/ZEE5ZUFLZkFJZ0E7aEEna0EnbEEoLEI1LUJ3LkKvL0LIMELIMUKyMkKSM0JqNEJINUIzNkI/N0J+OEK3OULSOkLMO0LFPELTPULhPkLpP0LtQELrQULfQkLRQ0LFRELJRULaRkLjR0LgSELKSUK9SkLWS0LnTELhTULWTkLVT0LTUEKuUUJuUkI6U0IiVEIvVUJIVkJwV0KbWEKXWUKDWkKXW0KzXEK4XUKpXkKRX0KQYEKJYUJiYkI2Y0IkZEI8ZUJXZkJPZ0JIaEIyK0M7LEN9LUOoLkOrL0OgMEOUMUOAMkNjM0NFNEMxNUMxNkNcN0OqOEPTOUPKOkOwO0OwPEPNPUPfPkPgP0PeQEPaQUPOQkPAQ0O8REPBRUPKRkPVR0PUSEPBSUO2SkPIS0PVTEPPTUPGTkPGT0PPUEO7UUN0UkMyVEMpVUNTVkOKV0ObWEOLWUOEWkOOW0OcXEOkXUOmXkOdX0OIYENrYUNBZEMwZUNDZkM/Z0NEaEMtKkQ2K0R3LESYLUSLLkRrL0RVMERPMURIMkQ4M0QoNEQlNUQ4NkR1N0S+OETSOUS+OkSoO0SsPETDPUTJPkTIP0TBQES4QUSyQkSrQ0S5RETBRUSwRkSsR0S3SES0SUSvSkS6S0TDTETBTUS/TkTBT0TIUETDUUSSUkRPU0QoVEQwVURmVkSWV0SgWESjWUSnWkSeW0SGXESAXUSRXkSbX0SIYERcYUQuZUQmZkQkZ0QqbUQqKUUkKkVjK0WKLEWDLUVmLkVCL0UmNUU7NkV7N0WxOEW4OUWpOkWYO0WZPEWePUWcPkWkP0WlQEWiQUWqQkWkQ0WeREWnRUWgRkWYR0WmSEWkSUWaSkWhS0WtTEW0TUW2TkW3T0W3UEW1UUWpUkWRU0VqVEVKVUVTVkVlV0V7WEWXWUWtWkWrW0V2XEVTXUVzXkWTX0WKYEVfYUUubUUnKEYqKUZOKkZvK0Z1LEZrLUZVLkYzNEYoNUZeNkaPN0afOEaUOUZ/OkZzO0Z1PEZ7PUaHPkaZP0ajQEaiQUaqQkamQ0aTREacRUakRkafR0ajSEaRSUZ6SkZ/S0aZTEapTUahTkaaT0aVUEaQUUaOUkaYU0acVEZzVUZGVkY1V0Y9WEZeWUaHWkaqW0aPXEZYXUZmXkaOX0aOYEZ3YUZNJkcpJ0dbKEd4KUd6KkdmK0dTLEdKLUc4NEdcNUeZNkekN0eROEd3OUdkOkdaO0dePEdyPUeDPkeSP0ehQEejQUeoQkeoQ0elREe1RUe0RkeiR0eUSEd6SUdpSkduS0eDTEeSTUeITkd6T0dzUEduUUdkUkdqU0eDVEd1VUdKVkcvWEcoWUdQWkeIW0eYXEd2XUdwXkeIX0eQYEeVYUd1YkcxJkhIJ0iHKEiSKUh2KkhPK0gxM0hFNEiPNUijNkiSN0h6OEhtOUhiOkhUO0hePEhvPUh3PkiIP0iaQEiZQUigQkiwQ0i5REjERUi6RkifR0iISEhvSUhsSkhzS0hwTEhxTUhwTkhpT0hiUEhmUUhgUkhQU0haVEhUVUg0WEgvWUgxWkhDW0hmXEhvXUh0XkiDX0iEYEiKYUh5Ykg9aUgyakhIa0gzJklFJ0lmKElZKUk9KkkkMkkiM0lxNEmeNUmONkl1N0lgOElhOUlcOklYO0liPElhPUlqPkmHP0mhQEmiQUmqQkm/Q0m/REm2RUmeRkmDR0l1SEllSUlrSkl9S0l0TEllTUljTklpT0lrUEl9UUmPUkl2U0ljVElRVUkrVkklV0lRWElzWUlSWkkwW0k+XElRXUlkXkl6X0lyYElmYUlaYkk2Z0k3aElPaUlmaklfa0kyJUomJko9J0o5KEolMkoyM0p+NEqWNUqBNkpnN0pQOEpOOUpVOkpeO0pfPEpgPUp9PkqkP0q/QErBQUrFQkrRQ0rLREq3RUqHRkpeR0piSEpjSUplSkp8S0qBTEpuTUpdTkpuT0qNUEqqUUrGUkq8U0qnVEqOVUptVkpyV0qbWEqqWUqBWkpUW0pIXEpFXUpPXkpjX0pkYEpgYUpRYkosZEoiZUo3ZkpUZ0pjaEpdaUpJakonJEsmJUs4Jks3J0smMksxM0tlNEtyNUtlNktZN0tKOEtJOUtZOktnO0t0PEuLPUuwPkvPP0vcQEvRQUvMQkvUQ0vUREvJRUuaRkthR0trSEuLSUuMSkuUS0ufTEuPTUtsTktzT0ukUEvBUUvLUku9U0umVEuPVUuGVkuXV0unWEugWUt4WktTW0tFXEs7XUszXks6X0tOYEtmYUthYks1Y0siZEsxZUtEZktGZ0s4aEspIkwsI0xBJExIJUw+JkwqMkwoM0xBNExDNUxBNkxEN0xEOExZOUx6OkyXO0y1PEzFPUy7Pky3P0y/QEywQUylQkyuQ0y/REzIRUy0RkyJR0yTSEzGSUzMSkzDS0zHTEy8TUyZTkx9T0yJUEyYUUyQUkxyU0xQVExFVUxbVkxvV0xvWExfWUxCWkwxW0wtX0w6YExdYUxRYkwobUwobkwmIU0yIk1YI011JE1mJU05KE0kKU0iNE0iNU04Nk1IN01fOE2MOU2nOk20O03RPE3iPU3IPk2nP02hQE2WQU2FQk2EQ02WRE2nRU2vRk2oR02uSE3RSU3fSk3ZS03aTE3WTU3ETk2kT02NUE2QUU2JUk1hU00tVE0uVU1XVk1iV01RWE02Wk0mW00vXE0mXU0mXk0nX00wYE1IYU0xbU0wbk0tb00kIE40IU5YIk6HI06aJE5wJU4uNU5KNk5qN06VOE7BOU6/Ok63O07MPE7tPU7qPk7RP07HQE6/QU6iQk6IQ05+RE57RU6LRk6kR06vSE6+SU7PSk7RS07TTE7XTU7VTk7KT066UE7CUU7LUk6tU05kVE5CVU5dVk5gV05LWE4wWk4mW045XE42XU48Xk5AX040YE49YU4ubE4kbU40bk4wb04lH08xIE9YIU+EIk+lI0+hJE9kNE8iNU9uNk+RN0+uOE/OOU/IOk/BO0/VPE/xPU/4Pk/xP0/wQE/uQU/VQk+1Q0+VRE9yRU9uRk+MR0+oSE+1SU/ASk/CS0++TE/GTU/VTk/dT0/cUE/lUU/xUk/nU0+qVE9jVU9dVk9cV09IWE85WU8tWk8zW08/XE8/XU9FXk9OX087YE85YU83bE8ibU8wbk8rHlAjH1BPIFB/IVChIlCnI1CMJFBINFAyNVCLNlCjN1CiOFC5OVC+OlDAO1DePFD1PVD5PlD4P1D6QFD7QVDzQlDgQ1DCRFCgRVCQRlCUR1CkSFCtSVCxSlC2S1CwTFCuTVDBTlDbT1DlUFDuUVD4UlD3U1DWVFCMVVBsVlBpV1BbWFBaWVBhWlBnW1BhXFBOXVBIXlBNX1BDYFBDYVBHYlAiHlE7H1FzIFGWIVGVIlF8I1FONFFMNVGbNlGlN1GZOFGgOVGiOlGzO1HgPFH2PVH3PlH4P1H7QFH9QVH8QlHzQ1HfRFHRRVHSRlHPR1HCSFGuSVGlSlG0S1GzTFGfTVGiTlHFT1HgUFHuUVH4UlH6U1HrVFG0VVGOVlGOV1GDWFF/WVGGWlGOW1GEXFFhXVFPXlFVX1FcYFFsYVF2YlFOHlJcH1KNIFKIIVJeIlI0M1I2NFJxNVKjNlKiN1KZOFKVOVKFOlKaO1LWPFLzPVL2PlL3P1L8QFL+QVL8QlL3Q1LqRFLjRVLsRlLyR1LpSFLNSVK5SlLDS1K8TFKeTVKPTlKkT1LHUFLfUVLyUlL5U1LzVFLQVVKyVlKxV1KmWFKcWVKPWlJwW1JgXFJVXVJXXlJwX1KCYFKYYVKpYlKKY1JHHVM8HlN6H1ONIFNfIVMpM1NCNFN0NVORNlORN1OUOFOSOVN2OlOCO1PKPFPwPVPxPlP1P1P7QFP7QVP3QlPxQ1PpRFPjRVPlRlPqR1PwSFPsSVPhSlPWS1PATFOiTVOLTlOET1OTUFOzUVPYUlPsU1PtVFPaVVPDVlPAV1O8WFO5WVOmWlNsW1NBXFNBXVNaXlOCX1OYYFOnYVO4YlOvY1N7ZFMyHVReHlSKH1RyIFQ1M1Q1NFRoNVR/NlSPN1SkOFSiOVSAOlR1O1SuPFTLPVTLPlTgP1T0QFT1QVTtQlTlQ1ThRFTaRVTQRlTSR1ThSFTwSVTzSlTgS1TBTFSmTVSPTlR1T1RrUFSDUVSpUlTHU1TVVFTQVVTBVlTBV1THWFTMWVTHWlScW1RrXFRXXVRfXlR9X1STYFSfYVStYlS0Y1SaZFRRHFU3HVV4HlWCH1VNIlUkM1UyNFVvNVWQNlWyN1XEOFW6OVWZOlV2O1V9PFWBPVWIPlW0P1XiQFXxQVXtQlXfQ1XTRFXGRVWxRlWuR1XKSFXqSVXySlXjS1XETFWlTVWUTlWBT1VzUFVxUVV+UlWcU1WxVFWyVVWtVlW1V1XEWFXQWVXYWlXEW1WdXFV/XVVtXlVxX1WAYFWJYVWNYlWUY1WLZFVZHFZRHVaEHlZjH1YpL1YnMFYuMVYlM1ZKNFaFNVavNlbKN1bHOFa+OVatOlaJO1Z0PFZqPVZsPlaQP1bHQFbrQVbyQlbhQ1bIRFaxRVaTRlaNR1a9SFbqSVbxSlbmS1bMTFalTVaNTlaKT1aLUFZ7UVZwUlaHU1aTVFaKVVaJVlaZV1awWFbFWVbXWlbRW1a4XFaoXVaRXlZ4X1ZuYFZpYVZmYlZnY1ZiZFZNZVYlHFdcHVdpHlc0Llc8L1ddMFdhMVdQMldJM1dyNFeuNVfONlfPN1e+OFe0OVetOleOO1dzPFdoPVdnPld6P1enQFfXQVfsQlfkQ1fJRFejRVeARlePR1fSSFf1SVf2SlfvS1fbTFewTVeETld+T1eSUFeJUVd1UleDU1eJVFd0VVdrVld5V1eOWFelWVfDWlfFW1euXFevXVezXleaX1dyYFdOYVdKYldQY1dJZFdGZVcuG1gqHFhGHVgwLlgtL1hHMFhQMVhOMlhRM1h1NFi5NVjbNljTN1i9OFipOViaOlh2O1hVPFhQPVhPPlhhP1iMQFi9QVjYQljTQ1jFRFifRVh5RliYR1jcSFj3SVj3SljxS1jlTFjBTViPTlh8T1iPUFiLUVh4UliAU1iMVFh6VVhpVlhsV1hwWFiAWVilWlilW1iEXFiHXVinXliyX1iKYFhJYVg4YlhCY1hEZFhcZVhTG1ksHFknMFkuMVlEMllKM1llNFmxNVnaNlnXN1nFOFmtOVmSOllmO1lBPFlFPVlMPlldP1mBQFmqQVm/Qlm2Q1myRFmlRVmORlmbR1nJSFnqSVnsSlnhS1nVTFm7TVmWTlmHT1mQUFmOUVmAUll/U1mQVFmUVVmLVlmFV1l8WFmAWVmaWlmMW1lgXFlZXVl1XlmVX1mJYFlJYVknYlkrY1k+ZFliZVlbGlooG1orMVo4MlpHM1pqNFqtNVrVNlrYN1rEOFqiOVqAOlpZO1oyPFo0PVpOPlpiP1prQFqIQVqmQlqlQ1qmRFqvRVq6Rlq1R1qzSFrHSVrPSlrCS1qvTFqUTVp6Tlp/T1qLUFqLUVqBUlqBU1qbVFq7VVrGVlq9V1qsWFqfWVqRWlpsW1o8XFoxXVpKXlpjX1plYFo+Y1oqZFo5ZVoqGVskGls3G1slMls9M1txNFulNVvHNlu7N1udOFt6OVtSOlszPVsvPls+P1s2QFtSQVuJQluYQ1uaRFu3RVvaRlvUR1usSFuUSVuVSlubS1uVTFtqTVtQTltlT1t6UFt6UVtyUluFU1uxVFvZVVvqVlviV1vPWFu5WVt+Wls7XVtIXltiX1tSYFsvGVw3Glw1MlwnM1xWNFx7NVyZNlyGN1xoOFxPOVwwQFwxQVxsQlyFQ1yURFzARVzfRlzZR1yzSFx9SVxZSlxnS1x8TFxQTVwsTlxGT1xsUFx2UVxuUlyOU1zCVFzhVVzrVlzkV1zTWFzCWVyFWlw2XFwvXVxgXlx1X1xSYFwuYVwqYlwjGF0wGV09Gl0rM10oNF08NV1QNl1MN104OF0nO10oPF05PV06Pl0sP10nQF1BQV1yQl2bQ12uRF24RV3HRl3QR127SF2ISV1GSl09S11oTF1RTl0lT11YUF2EUV2EUl2PU123VF3RVV3ZVl3VV13MWF3BWV2hWl1qW11GXF1HXV1kXl1qX11VYF1WYV1eYl08FF4tFV43Fl41F140GF44GV4xOF4jOV4nOl4iO14rPF4/PV5MPl5RP15gQF6FQV6tQl67Q16gRF59RV6SRl7DR17ISF6hSV5cSl4/S15sTF5fT15BUF6LUV6eUl6FU16SVF6tVV65Vl67V167WF66WV6sWl6IW15WXF4+XV5HXl5PX15lYF6VYV6ZYl5cY14sFV8zFl81F18sGF8kOF86OV9aOl9RO184PF8/PV9ePl97P1+gQF/EQV/GQl+gQ19iRF81RV9WRl+eR1/BSF+8SV+GSl9aS192TF9jT181UF+HUV+vUl+IU19zVF+GVV+TVl+YV1+eWF+oWV+fWl+FW19fXF9HXV9HXl9LX19+YF+9YV+8Yl9+Y19CFWAoFmAsF2AjOGBDOWB1OmCDO2BiPGBjPWCOPmCuP2DGQGDLQWCvQmB4Q2AzRWAzRmBqR2CfSGC/SWChSmBtS2BvTGBXT2AwUGB7UWC2UmCdU2BrVGBjVWBqVmBvV2B8WGCTWWCSWmB9W2BuXGBrXWBpXmBdX2CNYGDKYWDEYmCJY2BEFWEqFmErF2EnGGEpGWEqOGFEOWFsOmGIO2GFPGGLPWGtPmHFP2HPQGG6QWGUQmFcRWEjRmE3R2FsSGGkSWGeSmFrS2FVTGE9T2EuUGFjUWGlUmGqU2FsVGFKVWFKVmFOV2FdWGF+WWGKWmF0W2FsXGF4XWF4XmFpX2GPYGHBYWGzYmF3Y2E0GWIvGmIzOGI8OWJUOmJzO2KTPGKhPWK2PmLOP2LLQGKgQWJsQmI2R2I5SGJ2SWKJSmJiS2JBTGIpT2I3UGJTUWKAUmKRU2JlVGI4VWInVmItV2I/WGJdWWJ1WmJpW2JlXGJwXWJsXmJkX2KCYGKqYWKWYmJZY2IjGmMmG2MqOGMpOWM3OmNZO2OMPGOoPWPCPmPUP2O4QGN4QWM7SGNJSWNrSmNdS2M8TmMwT2NWUGNdUWNcUmNiU2NaVGM2V2MjWGM0WWNOWmNaW2NkXGNqXWNUXmNLX2NrYGORYWN4YmM7HGQ4HWQ0OWQmOmRDO2R2PGSoPWTOPmTGP2SHQGRDSGQqSWRMSmRSS2Q7TmQ3T2RmUGRjUWRKUmRNU2RfVGRLWWQpWmRGW2RjXGRqXWRDXmQtX2RXYGSJYWRtYmQtHGU+HWVqHmVZH2UsOmUvO2VhPGWoPWXIPmWTP2VASWUxSmU8S2U5TGUmTmUjT2VKUGVTUWVDUmVBU2VUVGVKWmUrW2VOXGVZXWU3X2VNYGWQYWV4YmUsHWZYHmZ9H2ZsIGY9OmYkO2ZiPGapPWaoPmZYSWYiSmYoS2Y3TGY/TWYlT2YiUGYyUWYwUmYsU2Y2VGYwW2YtXGY2XWYmX2ZGYGaPYWZ+YmYqHWckHmdZH2eBIGd4IWdVImc6I2cnOmc2O2d2PGedPWd1PmctS2c0TGdFTWczU2cuVGcrX2c5YGeCYWeCYmcsHmgoH2hVIGh7IWiKImiHI2hxJGhCOWgyOmhpO2iJPGh5PWhDS2g2TGhDTWg5TmgnT2gjUmgiU2g1VGg2X2gvYGhzYWiOYmg8H2kjIGlBIWllImmII2mWJGlyJWkyOGkvOWlyOmmhO2mOPGlSPWkiSmkiS2lFTGlRTWlATmk4T2k/UGk6UWkoUmkmU2k8VGlCVWknWWkiXmkoX2lAYGl1YWmjYmlnIWokImpBI2pbJGpZJWo/JmooN2pMOGqJOWq5Omq5O2p+PGoySmotS2pjTGpxTWpKTmo1T2o+UGo/UWowUmosU2pFVGpMVWouV2opWGovWWomXGolXWokXmozX2pfYGqMYWqzYmqjY2pjZGotJWsrJms3J2s4KGstNWslNmtjN2ugOGvGOWvGOmubO2tTSms4S2tyTGuJTWtiTmswT2smUGs1UWs8Ums3U2tDVGtGVWstVmsnV2syWGsqW2spXGs0XWstXms4X2tkYGuMYWukYmuxY2unZGuBZWtSZmsqJmw0J2xeKGxmKWxUKmw7K2wmNWwuNmxfN2yJOGyTOWx4OmxKSmwoS2xOTGxqTWxfTmw3T2wqUGxQUWxqUmxcU2xeVGxfVWxDVmwyV2wmW2wkXGwoXWwrXmw4X2xHYGxaYWxpYmx5Y2yNZGyWZWyLZmxwZ2xBJ208KG1TKW1dKm1iK21fLG1VLW1DLm0pNW0kNm01N21BOG07OW0mS202TG1TTW1bTm1ST21XUG2EUW2jUm2bU22dVG2IVW1SVm0zYm0oY207ZG1OZW1dZm1nZ21ZaG0qKm5CK25tLG6CLW57Lm5gL25FMG45MW4zMm4pNW4uNm5DN25MOG4/OW4tSG4lSW4rSm5FS25tTG6LTW6VTm6UT26XUG6tUW64Um6oU26RVG5qVW48Vm4pY24jZG4yZW5BZm5LZ25EaG4jK28tLG9WLW96Lm+NL2+UMG+WMW+NMm93M29YNG9CNW9KNm9tN2+LOG+OOW96Om9VO28qRW8mRm8pR28uSG82SW9NSm+AS2+yTG/JTW/FTm+wT2+eUG+dUW+WUm91U29YVG9FVW8zVm8uV28oXW8iXm8vX289YG9KYW9WYm9jY29vZG9xZW9pZm9YZ286LXAoLnBIL3BqMHCIMXCdMnCiM3CKNHBmNXBbNnBrN3CMOHCpOXC0OnCeO3BjPHAnRHA1RXBKRnBTR3BZSHBeSXBvSnCWS3C7THDFTXCxTnCUT3CAUHB1UXBgUnBFU3A/VHBFVXBAVnA6V3A2WHAqW3AjXHAtXXA4XnBPX3BqYHCFYXCfYnCdY3CBZHBeZXA/ZnAmMXE4MnFTM3FeNHFbNXFRNnFBN3FCOHFYOXF8OnGXO3GHPHFWPXEoRHE0RXFGRnFOR3FNSHFMSXFVSnFvS3GSTHGlTXGdTnGRT3GEUHFoUXFCUnEyU3FEVHFXVXFUVnFGV3E3WHEqXHEpXXE+XnFVX3FnYHGKYXGkYnF1Y3ExNHI8NXJLNnI2OXI0OnJYO3KAPHKLPXJlPnIpSXI+SnJnS3KUTHKuTXKxTnKoT3KRUHJmUXI7UnIvU3JGVHJdVXJeVnJNV3I0XHIpXXI1XnJJX3JpYHKYYXKZYnJKNHMmNXNQNnNKN3MuOHMkOXMoOnM8O3NvPHOnPXOrPnNuP3MrSHMzSXNgSnOMS3OvTHO/TXO+TnOxT3ORUHNoUXNFUnM6U3NPVHNhVXNaVnNDV3MqW3M3XHNAXXM5XnNIX3OBYHOxYXOVYnM+NXQ8NnRPN3Q7OHQvOXQxOnRIO3R3PHSpPXTHPnS2P3R8QHREQXQiR3QnSHRVSXSGSnSoS3S4THS8TXS3TnSkT3SDUHRkUXRSUnRRU3ReVHRcVXRFVnQuWXQsWnRBW3RZXHRfXXRIXnRLX3SHYHS3YXSaYnRJNnUnN3UvOHU5OXVJOnVnO3WKPHWiPXW8PnXNP3W8QHWNQXVdQnU1R3VISHWBSXWlSnWuS3WuTHWsTXWdTnWCT3VpUHVhUXVwUnV4U3VhVHVCVXUwVnUsV3U0WHVIWXVdWnVgW3VlXHVsXXVfXnVhX3WPYHW8YXWvYnVrY3UmN3YlOHZFOXZoOnZ9O3Z7PHaCPXahPna9P3bKQHa+QXadQnZqQ3YyRXYpRnZKR3aBSHavSXa0SnamS3amTHaZTXZxTnZTT3ZSUHZyUXafUnaaU3ZiVHY+VXY+VnZMV3ZfWHZ7WXaFWnZ0W3ZqXHZtXXZuXnZ0X3akYHbPYXbEYnaFY3Y7N3coOHdFOXdgOndgO3dNPHdTPXdyPneNP3epQHe/QXe9QnedQ3dnRHdDRXdZRnePR3e2SHe8SXeiSneSS3ehTHeHTXdJTncwT3dJUHeGUXerUneSU3dxVHdqVXdyVneAV3eRWHegWXeZWnd+W3dfXHdQXXdTXndpX3egYHfMYXfAYneBY3c/NHgrNXg4Nng7N3g/OHhGOXhFOnhBO3hEPHhJPXhQPnhTP3hdQHh7QXieQnisQ3igRHiURXimRnjDR3jBSHilSXiESniCS3iWTHh1TXg3TngrT3hSUHiFUXiQUniKU3iaVHisVXiyVni3V3i7WHi5WXidWnhnW3g6XHgzXXhLXnhsX3iMYHigYXiPYnhWY3gnMHklMXk5MnlBM3lWNHl1NXmPNnmLN3l+OHlxOXldOnlZO3ldPHlSPXlLPnlGP3k/QHlWQXmCQnmbQ3mnRHm/RXnWRnnTR3m1SHmaSXmVSnmjS3mmTHl7TXlJTnlKT3loUHl3UXl0UnmKU3m1VHnSVXneVnnbV3nPWHm9WXmKWnlBXHkqXXlfXnmIX3mMYHl7YXlXYnktMHpMMXpqMnpzM3qHNHquNXrLNnrJN3q5OHqjOXqIOnp3O3psPHpjPXpnPnpwP3pzQHqIQXqjQnqpQ3qrRHq4RXrERnrBR3q2SHq8SXrLSnrVS3rLTHqiTXp2TnptT3p1UHp5UXp5UnqEU3qgVHq7VXrIVnrFV3q1WHqmWXqJWnpZW3oxXHo4XXptXnqZX3qgYHp4YXo/YnoiY3okZHorL3tFMHtnMXt8MnuIM3ueNHvENXvbNnvXN3vFOHuwOXubOnuEO3t8PHuIPXuOPnuTP3ukQHu+QXvMQnvIQ3vBRHuxRXucRnunR3vNSHvoSXvvSnvtS3vhTHu9TXuRTnt5T3t7UHuEUXuCUnuBU3uFVHuHVXuJVnuKV3uFWHuKWXucWnuPW3trXHtvXXuXXnu5X3u3YHt6YXs9Yns0Y3s/ZHtTZXtIGXwtGnw2G3wlHnwoH3w8IHxLIXxTInxVI3xRJHxJJXw+JnwyJ3woLXwoLnxEL3xlMHx1MXx3Mnx8M3yYNHzANXzYNnzYN3zIOHy3OXyqOnyaO3yVPHyaPXyaPnyiP3y8QHzZQXznQnzjQ3zXRHzARXyjRnysR3zcSHz2SXz3SnzwS3zdTHy3TXySTnyFT3yMUHyNUXyFUnyFU3yFVHx/VXx+VnyFV3yPWHyhWXy8Wny6W3yjXHyjXXyxXny8X3yqYHxtYXxMYnxPY3xPZHxPZXw5Gn0/G31DHH0/HX1KHn1XH31fIH1tIX14In17I312JH1qJX1eJn1VJ31SKH1YKX1kKn1tK31tLH1lLX1dLn1oL317MH2DMX18Mn15M32MNH2yNX3RNn3hN33eOH3QOX3COn25O325PH20PX2zPn3FP33dQH3tQX3uQn3mQ33dRH3VRX3IRn3KR33lSH34SX34Sn3wS33bTH27TX2iTn2VT32TUH2VUX2YUn2hU32oVH2pVX2oVn2uV327WH3IWX3SWn3DW32oXH2dXX2XXn2VX32IYH1zYX12Yn1+Y310ZH1QG35HHH5ZHX5KHn4zIX4jIn4lI34jJX4iJn4mJ34uKH4+KX5QKn5ZK35WLH5LLX5CLn5HL35YMH5lMX5pMn5wM36ENH6qNX7NNn7fN37mOH7hOX7VOn7SO37gPH7lPX7iPn7qP370QH72QX7xQn7pQ37jRH7fRX7gRn7nR37wSH70SX7ySn7vS37oTH7XTX7ATn6sT36mUH6yUX7FUn7UU37bVH7WVX7KVn7JV37KWH7JWX69Wn6WW351XH52XX6AXn6FX36FYH6UYX6mYn6nY36HZH5IG38jHH8uMn8oM39JNH+DNX+3Nn/FN3/IOH/NOX/JOn/PO3/oPH/4PX/3Pn/4P3/7QH/8QX/6Qn/0Q3/oRH/hRX/lRn/pR3/lSH/WSX/OSn/cS3/lTH/XTX/GTn/JT3/XUH/kUX/wUn/3U3/3VH/sVX/eVn/UV3/CWH+vWX+ZWn93W39mXH9rXX91Xn94X39/YH+VYX+kYn+OY39XNIBONYCWNoCqN4CtOIC7OYC/OoDJO4DlPID3PYD6PoD6P4D8QID9QYD5QoDtQ4DXRIDARYC5RoC8R4C8SICzSYC0SoDHS4DSTIDKTYDEToDUT4DmUIDyUYD6UoD8U4D3VIDrVYDgVoDTV4C4WICZWYB/WoBtW4BjXIBWXYBWXoBbX4BdYIBrYYB0YoBTY4AiNIErNYFxNoGVN4GuOIHIOYHIOoHGO4HbPIH0PYH6PoH3P4H2QIH3QYHsQoHZQ4G9RIGbRYGNRoGZR4GoSIGySYG8SoHDS4HJTIHNTYHRToHVT4HWUIHjUYHzUoHzU4HmVIHYVYHXVoHQV4G7WIGYWYFmWoE/W4E0XIE0XYE/XoFLX4FJYIFUYYFYYoE3"
      }
    };
  }
  function propData(n, sm) {
    const out = new Float32Array(n * 4);
    let i = n - 1;
    const put = (id, x, y, z) => {
      if (i < n * .6) return;
      out.set([id, x, y, z], i * 4);
      i--;
    };
    const G = sm ? 11 : 15;
    for (let k = 0; k < 3; k++) for (let f = 0; f < 6; f++) for (let u = 0; u < G; u++) for (let v = 0; v < G; v++) {
      const a = u / (G - 1) * 2 - 1,
        b = v / (G - 1) * 2 - 1,
        ax = f >> 1,
        sg = f & 1 ? 1 : -1;
      const p = ax === 0 ? [sg, a, b] : ax === 1 ? [a, sg, b] : [a, b, sg];
      put(k + 1, p[0], p[1], p[2]);
    }
    ["figure1", "figure2", "figure3"].forEach((nm, k) => {
      const F = FIGS()[nm],
        d = atob(F.d),
        keep = sm ? k === 2 ? .4 : .6 : 1;
      for (let j = 0; j < d.length; j += 3) {
        if (Math.random() > keep) continue;
        const x = d.charCodeAt(j),
          y = d.charCodeAt(j + 1),
          bb = d.charCodeAt(j + 2) / 255;
        put(4 + k, (x - F.c / 2) / F.r, .5 - y / F.r, bb);
      }
    });
    return out;
  }
  function propLayout() {
    const sm = window.innerWidth < 700;
    return sm ? [[-1.4, 3.4, 12, 1.], [-2.5, -3., 20, .7], [-2.6, 8.5, 30, .8], [-1.4, 3.4, 12, 1.6], [1.1, -.4, -6, 1.8], [2.6, 7.5, 24, 6.]] : [[-3.2, 2.6, 12, 1.3], [4.8, -3.6, 36, .7], [5.6, 5.4, 34, .85], [-3.2, 2.6, 12, 2.], [2.0, -1.25, -5, 2.2], [7.5, 3.5, 24, 7.]];
  }
  const PR = new Float32Array(24);
  const FILM_I = WORKS.map((w, i) => w.film ? i : -1).filter(i => i >= 0);
  const FILM = FILM_I.map(i => ({
    i,
    tex: null,
    vid: null,
    ready: false,
    src: null,
    g: null
  }));
  function filmInit() {
    if (!glOK) return;
    const sm = Math.min(window.innerWidth, window.innerHeight) < 700;
    FILM.forEach(o => {
      const w = WORKS[o.i];
      o.tex = mkTex(new ImageData(2, 2));
      const im = new Image();
      im.onload = () => {
        if (o.ready) return;
        gl.bindTexture(gl.TEXTURE_2D, o.tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      };
      im.src = window.__u(w.film.src + ".jpg");
      const v = document.createElement("video");
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute("playsinline", "");
      v.preload = "none";
      v.src = window.__u(w.film.src + (sm ? "_m.mp4" : "_d.mp4"));
      o.vid = v;
    });
    wTex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, wTex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  filmInit();
  const WAVE = new Uint8Array(256);
  function filmStep(B, t) {
    const sm = Math.min(window.innerWidth, window.innerHeight) < 700,
      cur = Math.round(B.off);
    FILM.forEach((o, j) => {
      const v = o.vid;
      if (!v) return;
      const on = B.film > .02 && (sm ? j === cur : Math.abs(j - B.off) < 2.2);
      if (on) {
        if (v.preload === "none") {
          v.preload = "auto";
          v.load();
        }
        if (v.paused) v.play().catch(() => {});
      } else if (!v.paused) v.pause();
      if (on && v.readyState >= 2 && !v.paused && window.performance.now() - (o.tu || 0) >= 30) {
        o.tu = window.performance.now();
        gl.bindTexture(gl.TEXTURE_2D, o.tex);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
        o.ready = true;
      }
      if (audio.on && audio.ctx) {
        try {
          if (!o.src) {
            o.src = audio.ctx.createMediaElementSource(v);
            o.g = audio.ctx.createGain();
            o.g.gain.value = 0;
            o.src.connect(o.g);
            o.g.connect(audio.master);
          }
          v.muted = false;
          o.g.gain.setTargetAtTime(on && j === cur ? .9 * B.film : 0, audio.ctx.currentTime, .25);
        } catch (e) {}
      }
    });
    let got = false;
    if (audio.on && audio.an) {
      if (!audio.td) audio.td = new Uint8Array(audio.an.fftSize);
      audio.an.getByteTimeDomainData(audio.td);
      for (let i = 0; i < 256; i++) WAVE[i] = audio.td[i * 2];
      got = true;
    }
    if (!got) {
      const env = .45 + .35 * Math.sin(t * .9) * Math.sin(t * 2.3 + 1);
      for (let i = 0; i < 256; i++) {
        const x = i / 256;
        WAVE[i] = 128 + Math.round(120 * env * (.55 * Math.sin(x * 70 + t * 31) + .3 * Math.sin(x * 173 - t * 47) + .15 * Math.sin(x * 11 + t * 5)) * (.6 + .4 * Math.sin(x * 6 + t * 1.3)));
      }
    }
    gl.bindTexture(gl.TEXTURE_2D, wTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, 256, 1, 0, gl.LUMINANCE, gl.UNSIGNED_BYTE, WAVE);
  }
  const SIG = (() => {
    const cv = document.createElement("canvas");
    cv.setAttribute("aria-hidden", "true");
    cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:7;mix-blend-mode:screen;display:none";
    canvas.after(cv);
    const x = cv.getContext("2d"),
      sm = Math.min(window.innerWidth, window.innerHeight) < 700,
      N = sm ? 24 : 46,
      R = rng(77);
    const G = [];
    for (let g = 0; g < 12; g++) {
      const c = document.createElement("canvas");
      c.width = 72;
      c.height = 44;
      const y = c.getContext("2d");
      const r = rng(31 * (g + 1));
      y.shadowColor = "rgba(110,230,255,.95)";
      y.shadowBlur = 9;
      y.fillStyle = "rgba(205,250,255,.95)";
      const cols = 3 + Math.floor(r() * 4),
        rows = 2 + Math.floor(r() * 2);
      for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (r() < .58) y.fillRect(16 + i * 6, 13 + j * 6, 4.5, r() < .3 ? 2 : 4.5);
      y.globalAlpha = .35;
      y.fillRect(8, 13 + rows * 3, 56, 1);
      G.push(c);
    }
    const nodes = [];
    for (let i = 0; i < N; i++) nodes.push({
      x: (R() * 2 - 1) * 2,
      y: (R() * 2 - 1) * 1.05,
      z: .9 + R() * 3.3,
      g: Math.floor(R() * 12),
      ph: R() * 6.28,
      sp: .3 + R() * .8
    });
    let W = 0,
      H = 0,
      dpr = 1;
    const rs = () => {
      dpr = (s => {
        try {
          return window.top.__blCap ? window.top.__blCap(s) : s;
        } catch (e) {
          return s;
        }
      })(Math.min(window.devicePixelRatio || 1, 1.5));
      W = window.innerWidth;
      H = window.innerHeight;
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    };
    rs();
    window.addEventListener("resize", rs);
    return function (t, wgt, s, mx, my) {
      if (wgt < .01) {
        if (cv.style.display !== "none") {
          cv.style.display = "none";
        }
        return;
      }
      cv.style.display = "";
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      const mn = Math.min(W, H),
        f = mn * .62,
        ry = s * .9 + t * .02 + (mx / W - .5) * .3,
        cr = Math.cos(ry),
        sr = Math.sin(ry),
        P = [];
      nodes.forEach((n, i) => {
        const X = n.x * cr + (n.z - 2.2) * sr,
          Z = -n.x * sr + (n.z - 2.2) * cr + 2.2 - s * 2.4,
          Y = n.y + Math.sin(t * n.sp + n.ph) * .05;
        if (Z < .3) return;
        const k = 1 / Z,
          sx = W / 2 + X * k * f,
          sy = H * .46 - Y * k * f,
          al = wgt * Math.min(1, (Z - .3) * 2) * Math.min(1, (5.2 - Z) / 1.5) * (.55 + .45 * Math.sin(t * 1.3 + n.ph));
        if (al <= .01) return;
        const g = Math.sin(Math.floor(t * 9) * 12.9898 + i * 78.233) * 43758.5453,
          gl2 = g - Math.floor(g) > .94 ? (g * 7 % 1 - .5) * 16 : 0;
        const s2 = k * (sm ? 2.4 : 1.9);
        x.globalAlpha = al;
        x.drawImage(G[n.g], sx - 36 * s2 + gl2, sy - 22 * s2, 72 * s2, 44 * s2);
        P.push({
          sx,
          sy,
          X,
          Y,
          Z,
          al
        });
      });
      const near = P.filter(p => Math.hypot(p.sx - mx, p.sy - my) < mn * .3).sort((a, b) => Math.hypot(a.sx - mx, a.sy - my) - Math.hypot(b.sx - mx, b.sy - my)).slice(0, 7);
      x.setLineDash([1.5, 3.5]);
      x.lineWidth = 1;
      x.strokeStyle = "rgba(150,236,255,.9)";
      for (let i = 0; i < near.length; i++) for (let j = i + 1; j < near.length; j++) {
        const a = near[i],
          b = near[j],
          dd = Math.hypot(a.sx - b.sx, a.sy - b.sy);
        if (dd > mn * .26) continue;
        x.globalAlpha = wgt * .55 * Math.min(a.al, b.al) * (1 - dd / (mn * .26));
        x.beginPath();
        x.moveTo(a.sx, a.sy);
        x.lineTo(b.sx, b.sy);
        x.stroke();
      }
      x.setLineDash([]);
      x.font = "9px 'JetBrains Mono','GAON Event Sans',ui-monospace,monospace";
      x.fillStyle = "rgba(170,240,255,1)";
      near.slice(0, 3).forEach(p => {
        x.globalAlpha = wgt * .7 * p.al;
        x.fillText(`${p.X.toFixed(2)} ${p.Y.toFixed(2)} ${p.Z.toFixed(2)}`, p.sx + 10, p.sy - 8);
      });
      x.globalAlpha = 1;
    };
  })();
  resize();
  let last = window.performance.now(),
    frames = 0,
    slow = 0,
    hudT = 0;
  function frame(now) {
    const dt = Math.max(0, Math.min(.05, (now - last) / 1000));
    last = now;
    const t = (now - t0) / 1000 * (reduce ? .4 : 1),
      ts = now / 1000;
    const target = S.ready ? Math.min(1, (now - t0) / 2800) : Math.min(.9, (now - t0) / 3200);
    S.load += (target - S.load) * Math.min(1, dt * 3);
    if (S.ready && S.load > .995) S.load = 1;
    $("pctN").textContent = String(Math.round(S.load * 100));
    if (S.load === 1 && !S.entered) $("enter").classList.remove("off");
    if (S.entered) {
      const k = clamp((ts - S.morphStart) / 2.6, 0, 1);
      S.morph = k;
      if (k > .5 && !S.uiShown) {
        S.uiShown = true;
        ["barL", "barR", "meta", "cap", "world", "rail", "scrim", "band"].forEach(id => $(id).classList.remove("off"));
        $("loader").style.display = "none";
        S.station = 0;
        drawCap(0);
      }
    }
    if (S.goal !== null) {
      const d = S.goal - S.s;
      S.vel = clamp(d * 3.2, -3, 3);
      if (Math.abs(d) < .002) {
        S.s = S.goal;
        S.goal = null;
        S.vel = 0;
      }
    } else {
      const pm = S.s - M * Math.floor(S.s / M),
        seg = pm > .002 && pm < .998;
      if (seg) {
        S.vel = clamp(S.vel, -2.2, 2.2) * Math.pow(.15, dt);
        const dg = S.vel > .01 ? 1 : S.vel < -.01 ? -1 : S.dir >= 0 ? 1 : -1;
        if (Math.abs(S.vel) < .75) S.vel = dg * .75;
      } else {
        S.vel *= Math.pow(.06, dt);
        if (Math.abs(S.vel) < .35) {
          const r = Math.round(S.s);
          S.s += (r - S.s) * (1 - Math.pow(.03, dt));
        }
      }
    }
    {
      const pm = S.s - M * Math.floor(S.s / M);
      S.vk = 1;
      if (pm > .002 && pm < .998) {
        const ac = .85 * ss(.45, .92, pm);
        S.s -= S.vel * dt * (.6 - ac);
        S.vk = (.4 + ac) / .4;
      }
    }
    S.s += S.vel * dt;
    const dirT = S.vel > .05 ? 1 : S.vel < -.05 ? -1 : 0;
    S.dir += (dirT - S.dir) * (1 - Math.pow(.02, dt));
    audio.motion(S.vel);
    const rs = Math.round(S.s),
      st = wrapI(rs),
      off = Math.abs(S.s - rs);
    S.form = 1 - smoothstep(.06, .36, off);
    if (S.uiShown && st !== S.station && off < .3) {
      if (S.station === M - 1 && st === 0 || S.station === 0 && st === M - 1) {
        S.flash = 1;
        pulse(1.2);
        audio.tone(110);
      }
      S.station = st;
      drawCap(st);
    }
    if (S.uiShown) {
      const dd = S.s - rs;
      {
        const pm = S.s - M * Math.floor(S.s / M),
          sg = pm > .002 && pm < .998;
        cap.style.opacity = String(1 - (sg ? smoothstep(.04, .13, off) : smoothstep(.14, .4, off)));
      }
      const cen = cap.classList.contains("center");
      cap.style.transform = (cen ? "translate(-50%,-50%) " : "") + `scale(${(1 + dd * .5).toFixed(3)})`;
      cap.style.filter = off > .02 ? `blur(${(off * 18).toFixed(1)}px)` : "";
      {
        const ct = $("capTop");
        ct.style.opacity = cap.style.opacity;
        ct.style.filter = cap.style.filter;
      }
    }
    const near = STOPS[st];
    S.hue += (near.sig[0] - S.hue) * (1 - Math.pow(.25, dt));
    let pe = S.s - M * Math.floor(S.s / M);
    const endT = pe > M - 1.5 ? smoothstep(M - 1.5, M - .5, pe) : 0;
    S.end += (endT - S.end) * (1 - Math.pow(.05, dt));
    if (S.form > .85 && S.formedAt !== rs) {
      S.formedAt = rs;
      if (S.uiShown) {
        pulse(.7);
        if (near.kind === "work") {
          audio.tone(near.w.root * 2);
          S.ringS = near.w.film ? 0 : .8;
          S.ring = 0;
          if (near.w.orb) {
            const g = orbGeom(0, 0),
              mq = Math.min(canvas.width, canvas.height);
            S.ringC = [canvas.width / 2 + g.cx * mq, canvas.height / 2 + g.cy * mq];
          } else S.ringC = [canvas.width * (window.innerWidth < 700 ? .5 : .5 + .95 * FF / Z0 * Math.min(window.innerWidth, window.innerHeight) / window.innerWidth), canvas.height * .6];
        }
      }
    }
    if (S.form < .3) S.formedAt = -1;
    audio.work(near.kind === "work" ? near.w : null, S.form);
    S.flash = Math.max(0, S.flash - dt * 1.4);
    S.ring += dt;
    S.ringS = Math.max(0, S.ringS - dt * .5);
    const idle = ts - S.lastMove > 10;
    if (idle) {
      S.tx = window.innerWidth * (.5 + .3 * Math.sin(t * .11) + .07 * Math.sin(t * .37 + 1));
      S.ty = window.innerHeight * (.42 + .2 * Math.sin(t * .15 + .6));
    }
    const kk = 1 - Math.pow(.003, dt);
    if (!(Number.isFinite(S.mx) && Number.isFinite(S.my))) {
      S.mx = S.tx || window.innerWidth / 2;
      S.my = S.ty || window.innerHeight / 2;
    }
    if (!(Number.isFinite(S.tilt[0]) && Number.isFinite(S.tilt[1]))) S.tilt = [0, 0];
    if (!Number.isFinite(S.play)) S.play = 1;
    if (S.cam && !(Number.isFinite(S.cam[0]) && Number.isFinite(S.cam[1]))) S.cam = [0, 0];
    S.mx += (S.tx - S.mx) * kk * .85;
    S.my += (S.ty - S.my) * kk * .85;
    S.play += ((idle ? .25 : 1) - S.play) * kk * .3;
    S.tilt[0] += ((S.mx / window.innerWidth - .5) * .9 + (coarse ? Math.sin(t * .4) * .35 : 0) - S.tilt[0]) * kk * .4;
    S.tilt[1] += (-(S.my / window.innerHeight - .5) * .6 - S.tilt[1]) * kk * .4;
    const lv = audio.levels();
    if (lv) {
      S.low += (lv[0] * 1.3 - S.low) * .2;
      S.level += (lv[1] * 4 - S.level) * .15;
    } else {
      const p = .5 + .5 * Math.sin(t * 1.05) * Math.sin(t * .31 + 1);
      S.low += (.25 + .35 * p * p - S.low) * .05;
      S.level += (.2 + .25 * Math.max(0, Math.sin(t * (near.sig[3] * 2 + .5))) - S.level) * .08;
    }
    seisStep(t);
    const env = envelope(ts);
    if (!S.bandDrag) {
      if (S.bandVel) {
        S.bandOff += S.bandVel;
        S.bandVel *= .92;
        if (Math.abs(S.bandVel) < .05) S.bandVel = 0;
      }
    }
    {
      const pp = S.s - M * Math.floor(S.s / M),
        bw = c => 1 - smoothstep(.25, .95, Math.abs(pp - c));
      S.thM = bw(1);
      S.thS = bw(2);
      S.bandHotS = (S.bandHotS || 0) + ((S.bandHover ? .5 : 0) + (S.bandItem ? .5 : 0) - (S.bandHotS || 0)) * Math.min(1, dt * 6);
    }
    const lensT = S.bandHover && S.bandLensT != null ? S.bandLensT : window.innerWidth * (window.innerWidth < 700 ? .5 : .5 + .08 * Math.sin(t * .2));
    S.bandLens += (lensT - S.bandLens) * (1 - Math.pow(.002, dt));
    {
      let cx = (S.mx / window.innerWidth - .5) * 2,
        cy = -(S.my / window.innerHeight - .5) * 2;
      if (S.gyro) {
        cx = clamp(S.gyro[0] / 25, -1, 1);
        cy = clamp(-S.gyro[1] / 25, -1, 1);
      }
      S.cam = S.cam || [0, 0];
      S.cam[0] += (cx - S.cam[0]) * Math.min(1, dt * 2.5);
      S.cam[1] += (cy - S.cam[1]) * Math.min(1, dt * 2.5);
      S.hovP = (S.hovP || 0) + ((S.hovNow || 0) - (S.hovP || 0)) * Math.min(1, dt * 5);
    }
    let pw = S.s - M * Math.floor(S.s / M);
    xcStep(pw);
    const B = bhState(pw);
    XV = B.fv || 0;
    seaStep(B, pw, dt);
    seaOrbLayer(pw, t, dt);
    const G = orbGeom(B.push, B.orbY);
    S.bhNow = B.bh;
    {
      const tg = B.fly,
        on = pw > 0 && pw < 2;
      if (S.fy == null || !on) {
        S.fy = tg;
        S.fyv = 0;
      } else {
        const h = Math.min(dt, .05) / 4;
        for (let i = 0; i < 4; i++) {
          const a = 49 * (tg - S.fy) - 10.5 * S.fyv;
          S.fyv += a * h;
          S.fy += S.fyv * h;
        }
      }
      B.fly = S.fy;
      S.vpo = on ? (B.fly - VPY - .012) * (pw < 1 ? 1 : 1 - ss(0, .6, pw - 1)) : 0;
    }
    S.spin = (S.spin || 0) + dt * (.35 + S.vel * 1.1) * B.spinK;
    S.trv = (S.trv || 0) + S.vel * dt * .9;
    S.cm = (S.cm || 0) + (S.vel * 1.6 + .08) * dt * Math.max(B.cage, .15);
    {
      const I = Math.min(1, Math.abs(S.vel) / 2.2);
      S.I = (S.I || 0) + (I - (S.I || 0)) * Math.min(1, dt * 6);
      if (Math.abs(S.vel) > .7) S.armed = 1;
      if (S.armed && Math.abs(S.vel) < .12) {
        S.ft = 1;
        S.armed = 0;
      }
      S.ft = (S.ft || 0) * Math.pow(.12, dt);
    }
    if (B.cage > .001) {
      propLayout().forEach((v, j) => PR.set(v, j * 4));
      S.ero = (S.ero || 0) + (Math.min(1, Math.abs(S.vel) * .8) - (S.ero || 0)) * Math.min(1, dt * 3);
    }
    if (glOK && (B.film > .001 || B.dust > .001)) filmStep(B, t);
    {
      const mnc = Math.min(window.innerWidth, window.innerHeight);
      const vx = (S.mx - (S.pmx ?? S.mx)) / mnc / Math.max(dt, 1e-3),
        vy = -(S.my - (S.pmy ?? S.my)) / mnc / Math.max(dt, 1e-3);
      S.pmx = S.mx;
      S.pmy = S.my;
      S.hv = S.hv || [0, 0];
      S.hv[0] += (vx - S.hv[0]) * Math.min(1, dt * 10);
      S.hv[1] += (vy - S.hv[1]) * Math.min(1, dt * 10);
    }
    ORB.forEach((o, i) => orbWant(i, B.vid === i && B.vis > 0 || Math.abs(pw - (i + 1)) < .9));
    const OB = B.vid >= 0 ? ORB[B.vid] : null;
    if (OB && OB.vid && OB.vid.readyState >= 2 && !OB.vid.paused && glOK && window.performance.now() - (OB.tu || 0) >= 30) {
      OB.tu = window.performance.now();
      gl.bindTexture(gl.TEXTURE_2D, OB.tex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, OB.vid);
      OB.ready = true;
      OB.va = OB.vid.videoWidth / OB.vid.videoHeight;
    }
    if (glOK && !(SEAF.op >= .999)) {
      const W = canvas.width,
        H = canvas.height,
        mn = Math.min(W, H),
        logoS = Math.min(window.innerWidth < 700 ? .86 : .62, .62 * window.innerHeight / Math.min(window.innerWidth, window.innerHeight));
      const usePost = !!fbo;
      gl.bindFramebuffer(gl.FRAMEBUFFER, usePost ? fbo : null);
      gl.viewport(0, 0, W, H);
      gl.disable(gl.BLEND);
      gl.disable(gl.SCISSOR_TEST);
      gl.disableVertexAttribArray(1);
      gl.enableVertexAttribArray(0);
      gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(PM.p);
      let U = PM.U;
      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texLogo || null);
      gl.uniform1i(U.uLogo, 0);
      gl.uniform2f(U.uRes, W, H);
      gl.uniform2f(U.uMouse, S.mx * scale, (window.innerHeight - S.my) * scale);
      gl.uniform1f(U.uF, FF);
      gl.uniform1f(U.uVpY, VPY + (S.vpo || 0));
      gl.uniform1f(U.uHue, S.hue);
      gl.uniform1f(U.uLogoS, logoS);
      gl.uniform1f(U.uTime, t);
      gl.uniform1f(U.uPx, scale);
      gl.uniform1f(U.uLoad, S.load);
      gl.uniform1f(U.uMorph, S.morph);
      gl.uniform1f(U.uBH, B.bh);
      gl.uniform3f(U.uOrbP, G.cx, G.cy, G.R);
      gl.uniform1f(U.uZc, G.zc);
      gl.uniform1f(U.uMold, B.mold);
      gl.uniform1f(U.uSeaBG, B.seabg);
      S.mono = (S.mono || 0) + ((S.monoT || 0) - (S.mono || 0)) * .07;
      gl.uniform1f(U.uMono, S.mono);
      if (window.__seaTone) window.__seaTone(B.seabg);
      gl.uniform1f(U.uBeam, B.beam);
      gl.uniform1f(U.uFilm, B.film);
      gl.uniform1f(U.uCN, 0);
      {
        const fy = B.fly,
          fx = B.flx;
        if (S.flp == null) S.flp = [fx, fy];
        const vx = (fx - S.flp[0]) / Math.max(dt, 1e-3),
          vy2 = (fy - S.flp[1]) / Math.max(dt, 1e-3);
        S.flp = [fx, fy];
        const vl = Math.hypot(vx, vy2);
        if (vl > .02) S.fld = [vx / vl, vy2 / vl];
        S.fld = S.fld || [0, 1];
        const bt = pw > 0 && pw < 1 ? Math.min(1, Math.abs(S.vel) * .55 + vl * .9) : 0;
        S.flb = (S.flb || 0) + (bt - (S.flb || 0)) * Math.min(1, dt * 4);
        gl.uniform4f(U.uFLm, S.fld[0], S.fld[1], S.flb, 0);
        gl.uniform1f(U.uRG, window.__RG === "g" ? 1 : 0);
      }
      gl.uniform4f(U.uFL, B.flx, B.fly, B.fls, B.fla);
      window.__FL = [B.flx, B.fly];
      window.__SEA = B.sea;
      gl.uniform2f(U.uCam, S.cam[0], S.cam[1]);
      gl.uniform1f(U.uFLv, B.fla > .001 ? ss(.35, 1, S.morph) : 0);
      gl.uniform1f(U.uScr, S.s);
      gl.uniform1f(U.uSurf, B.sea * (1 - B.dive));
      gl.uniform1f(U.uSmL, small0 ? 1 : 3);
      gl.uniform1f(U.uFoc, B.foc * G.zc / 14);
      gl.uniform1f(U.uTravel, S.s * 6);
      gl.uniform1f(U.uDir, XV > .05 ? 1 : S.dir);
      gl.uniform1f(U.uEnd, S.end);
      gl.uniform1f(U.uPulse, env);
      gl.uniform1f(U.uLow, Math.min(S.low, 1.2));
      gl.uniform1f(U.uQuake, S.quake);
      gl.uniform1f(U.uFlare, t - S.flareT);
      gl.uniform1f(U.uPlay, S.play * (S.morph > .9 ? 1 : 0));
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      const lc = OB ? OB.lc : [.9, .92, 1];
      if (OB && B.vis > .001) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(PQ.p);
        const Q = PQ.U;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, OB.tex);
        gl.uniform1i(Q.uVid, 0);
        gl.uniform2f(Q.uRes, W, H);
        gl.uniform3f(Q.uOrb, G.cx, G.cy, G.R);
        gl.uniform3f(Q.uLC, lc[0], lc[1], lc[2]);
        gl.uniform1f(Q.uTime, t);
        gl.uniform1f(Q.uVA, OB.va);
        gl.uniform1f(Q.uOpen, B.open);
        gl.uniform1f(Q.uLit, B.lit || 0);
        gl.uniform1f(Q.uSeaR, B.sear || 0);
        gl.uniform1f(Q.uWo, B.wo || 0);
        gl.uniform1f(Q.uVis, B.vis);
        gl.uniform1f(Q.uPush, B.push);
        const pmq = [(S.mx - window.innerWidth / 2) / Math.min(window.innerWidth, window.innerHeight), -(S.my - window.innerHeight / 2) / Math.min(window.innerWidth, window.innerHeight)];
        const hd = Math.hypot(pmq[0] - G.cx, pmq[1] - G.cy);
        const hov = capMold() ? ss(G.R * 2.3, G.R * .5, hd) * (window.performance.now() / 1000 - S.lastMove < 1.5 ? 1 : 0) : 0;
        const hl = Math.min(1, Math.hypot(S.hv[0], S.hv[1]) * .35 / G.R) * G.R * 1.3,
          hn = Math.hypot(S.hv[0], S.hv[1]) || 1;
        gl.uniform2f(Q.uHv, S.hv[0] / hn * hl * 1.35, S.hv[1] / hn * hl * 1.35);
        gl.uniform1f(Q.uHov, hov);
        S.hovNow = hov * Math.min(1, hl / (G.R * .25 + 1e-4));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.BLEND);
      }
      if (B.film > .001 && FILM.length === 4) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(PF.p);
        const F = PF.U,
          sg = stripGeom();
        ["uV0", "uV1", "uV2", "uV3"].forEach((n, j) => {
          gl.activeTexture(gl.TEXTURE0 + j);
          gl.bindTexture(gl.TEXTURE_2D, FILM[j].tex);
          gl.uniform1i(F[n], j);
        });
        gl.activeTexture(gl.TEXTURE4);
        gl.bindTexture(gl.TEXTURE_2D, wTex);
        gl.uniform1i(F.uWave, 4);
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform2f(F.uRes, W, H);
        gl.uniform1f(F.uTime, t);
        gl.uniform1f(F.uOn, B.film);
        gl.uniform1f(F.uOff, B.off);
        gl.uniform1f(F.uFH, sg.fh);
        gl.uniform1f(F.uCy, sg.cy);
        gl.uniform1f(F.uLit, B.beam);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.BLEND);
      }
      if (pCount) {
        const P = PP.U;
        gl.useProgram(PP.p);
        gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
        gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(1);
        gl.bindBuffer(gl.ARRAY_BUFFER, tBuf);
        gl.vertexAttribPointer(1, 2, gl.FLOAT, false, 0, 0);
        gl.enableVertexAttribArray(2);
        gl.bindBuffer(gl.ARRAY_BUFFER, cBuf);
        gl.vertexAttribPointer(2, 4, gl.FLOAT, false, 0, 0);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.ONE, gl.ONE);
        gl.uniform2f(P.uRes, W, H);
        gl.uniform2f(P.uMouse, S.mx * scale, (window.innerHeight - S.my) * scale);
        gl.uniform2f(P.uTilt, S.tilt[0], S.tilt[1]);
        gl.uniform1f(P.uTime, t);
        gl.uniform1f(P.uTravel, S.s * 6);
        gl.uniform1f(P.uVel, Math.max(S.vel * Math.min(S.vk || 1, 2.6), XV));
        gl.uniform1f(P.uDir, XV > .05 ? 1 : S.dir);
        gl.uniform1f(P.uPx, scale);
        gl.uniform1f(P.uFade, 1 + env * .5);
        gl.uniform1f(P.uLow, Math.min(S.low, 1.2));
        gl.uniform1f(P.uF, FF);
        gl.uniform1f(P.uVpY, VPY + (S.vpo || 0));
        gl.uniform1f(P.uD, 60);
        gl.uniform1f(P.uHue, S.hue);
        gl.uniform1f(P.uMorph, S.morph);
        gl.uniform1f(P.uLoad, S.load);
        gl.uniform1f(P.uQuake, S.quake);
        gl.uniform1f(P.uLogoS, logoS);
        gl.uniform1f(P.uLevel, Math.min(S.level, 1.5));
        gl.uniform1f(P.uBH, B.bh);
        gl.uniform1f(P.uTn, B.tn);
        gl.uniform1f(P.uSpin, S.spin);
        gl.uniform1f(P.uZc, G.zc);
        gl.uniform1f(P.uLens, B.lens);
        gl.uniform1f(P.uOV, B.vis);
        gl.uniform1f(P.uTrv, S.trv);
        {
          const sg = stripGeom(),
            wpu = 20 / (G.R * 14);
          gl.uniform3f(P.uStrip, .5 * window.innerWidth / Math.min(window.innerWidth, window.innerHeight) * wpu * .95, sg.fh * .5 * wpu, 0);
        }
        gl.uniform1f(P.uNar, Math.min(1, window.innerWidth / window.innerHeight / 1.5));
        {
          const tg = pw > .6 && pw < 2 ? 1 : 0,
            cap = pw < 1 ? ss(.6, 1, pw) : 1;
          if (S.cgT == null) S.cgT = 0;
          S.cgT += Math.sign(tg - S.cgT) * Math.min(Math.abs(tg - S.cgT), Math.min(dt, .05) / (tg > S.cgT ? 5 : 1.2));
          S.cgT = Math.min(S.cgT, cap);
        }
        gl.uniform1f(P.uCage, B.cage > .001 ? Math.min(1, S.cgT / Math.max(B.cage, .001)) * B.cage : 0);
        gl.uniform4fv(P.uPr, PR);
        {
          const mnr = Math.min(window.innerWidth, window.innerHeight),
            px = (S.mx - window.innerWidth / 2) / mnr,
            py = -(S.my - window.innerHeight / 2) / mnr,
            h = Math.min(dt, .05) / 4;
          const live = window.performance.now() / 1000 - S.lastMove < 10 ? 1 : 0;
          if (!S.rp) {
            S.rp = [px, py, 0, 0, 0, 0];
          }
          for (let i = 0; i < 4; i++) {
            S.rp[3] += (169 * (px - S.rp[0]) - 18.2 * S.rp[3]) * h;
            S.rp[0] += S.rp[3] * h;
            S.rp[4] += (169 * (py - S.rp[1]) - 18.2 * S.rp[4]) * h;
            S.rp[1] += S.rp[4] * h;
            S.rp[5] += (36 * (live - S.rp[2]) - 5.4 * S.rp[5]) * h;
            S.rp[2] += S.rp[5] * h;
          }
          if (window.__RPF) S.rp = window.__RPF.slice();
          gl.uniform3f(P.uBub, S.bub ? S.bub[0] : 0, S.bub ? S.bub[1] : 0, S.bub ? window.performance.now() / 1000 - S.bub[2] : 99);
          gl.uniform3f(P.uRp, S.rp[0], S.rp[1], S.rp[2]);
        }
        gl.uniform2f(P.uCam, S.cam[0], S.cam[1]);
        gl.uniform1f(P.uEro, S.ero || 0);
        gl.uniform1f(P.uCine, B.cine);
        gl.uniform1f(P.uCM, S.cm);
        gl.uniform1f(P.uSea, B.sea);
        gl.uniform1f(P.uSuck, B.suck || 0);
        gl.uniform1f(P.uSwl, B.spin || 0);
        gl.uniform1f(P.uSwA, B.spA || 0);
        gl.uniform1f(P.uDive, B.dive);
        gl.uniform1f(P.uDeep, B.deep);
        gl.uniform1f(P.uGrow, B.grow);
        gl.uniform1f(P.uDust, B.dust);
        gl.uniform1f(P.uFocus, B.foc * G.zc / 14);
        gl.uniform3f(P.uOrb, G.cx, G.cy, G.R);
        gl.uniform3f(P.uHole, 0, (-.5 * H + navBase() * scale) / mn, 0);
        gl.uniform2f(P.uTheme, S.thM || 0, S.thS || 0);
        gl.uniform3f(P.uLC, lc[0], lc[1], lc[2]);
        if (!S.wkArr) {
          S.wkArr = new Float32Array(M * 4);
          STOPS.forEach((s, j) => S.wkArr.set(s.sig, j * 4));
        }
        gl.uniform4fv(P.uWk, S.wkArr);
        if (S.morph > .3) {
          gl.uniform1f(P.uMirror, -1);
          gl.drawArrays(gl.POINTS, 0, Math.floor(pCount * .5));
        }
        gl.uniform1f(P.uMirror, 1);
        gl.drawArrays(gl.POINTS, 0, pCount);
        gl.disableVertexAttribArray(1);
        gl.disableVertexAttribArray(2);
      }
      gl.bindBuffer(gl.ARRAY_BUFFER, qBuf);
      gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
      if (usePost) {
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.disable(gl.BLEND);
        gl.useProgram(PO.p);
        U = PO.U;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, fboTex);
        gl.uniform1i(U.uScene, 0);
        gl.uniform2f(U.uRes, W, H);
        const ocx = W / 2 + G.cx * mn,
          ocy = H / 2 + G.cy * mn;
        gl.uniform2f(U.uVP, .5 + (ocx / W - .5) * B.bh, .5 + (VPY + (S.vpo || 0)) * mn / H + (ocy / H - .5 - (VPY + (S.vpo || 0)) * mn / H) * B.bh);
        gl.uniform2f(U.uOC, ocx, ocy);
        gl.uniform1f(U.uOR, G.R * mn);
        gl.uniform1f(U.uRay, B.ray);
        gl.uniform1f(U.uOV, OB ? B.vis : 0);
        gl.uniform1f(U.uPushP, B.push);
        gl.uniform3f(U.uLC, lc[0], lc[1], lc[2]);
        gl.uniform1f(U.uVel, Math.max(S.vel * Math.min(S.vk || 1, 2.6), XV));
        gl.uniform1f(U.uDir, XV > .05 ? 1 : S.dir);
        gl.uniform1f(U.uPulse, env);
        gl.uniform1f(U.uFlash, Math.max(S.flash * S.flash, B.fl * .9));
        gl.uniform1f(U.uWh, B.wh || 0);
        gl.uniform1f(U.uDisc, B.disc || 0);
        gl.uniform1f(U.uDR, B.dr || 1);
        {
          const T = B.tun || 0,
            tu = tunU(T);
          gl.uniform1f(U.uEH, B.eh || 0);
          gl.uniform1f(U.uGl, B.gl || 0);
          gl.uniform1f(U.uIri, B.iri || 0);
          gl.uniform1f(U.uTun, T);
          gl.uniform1f(U.uTunZ, tu[0]);
          gl.uniform1f(U.uTunA, tu[1]);
          gl.uniform1f(U.uTunR, T > 0 ? Math.max(tu[2], G.R * mn / H * .85) : 0);
          gl.uniform1f(U.uTunB, tu[3]);
          gl.uniform1f(U.uTunL, tu[4]);
          const zc = B.zc || 0,
            px = B.zpx == null ? .5 : B.zpx,
            py = B.zpy == null ? .3 : B.zpy;
          gl.uniform1f(U.uZk, B.zk == null ? 1 : B.zk);
          gl.uniform1f(U.uZr, B.zr || 0);
          gl.uniform1f(U.uZm, B.zm == null ? 9 : B.zm);
          gl.uniform1f(U.uZw, B.zw || 0);
          gl.uniform2f(U.uPP, ocx + (px * W - ocx) * zc, ocy + ((1 - py) * H - ocy) * zc);
          gl.uniform1f(U.uPt, B.pt || 0);
          gl.uniform1f(U.uPR, (B.pr || .005) * (1 + .12 * Math.sin(t * 23.) * (1 - ss(.6, .65, B.tunT || 0))));
        }
        gl.uniform1f(U.uTime, t);
        gl.uniform1f(U.uRing, S.ring);
        gl.uniform1f(U.uRingS, S.ringS);
        gl.uniform2f(U.uRingC, S.ringC[0], S.ringC[1]);
        gl.uniform1f(U.uPx, scale);
        gl.uniform1f(U.uTaps, small0 ? 4 : 8);
        gl.uniform1f(U.uMold, B.mold);
        gl.uniform1f(U.uI, (reduce ? .4 : 1) * Math.max(S.I || 0, B.cine * .95));
        gl.uniform1f(U.uCine, B.cine);
        gl.uniform1f(U.uHovP, S.hovP || 0);
        gl.uniform1f(U.uWarp, B.warp || 0);
        gl.uniform1f(U.uEye, B.eye || 0);
        gl.uniform1f(U.uMonoP, S.mono || 0);
        {
          const sp = Math.min(Math.abs(S.vel) * Math.min(S.vk || 1, 2.6), 3),
            am = B.cine * ss(.3, 2.2, sp) * .0032 * (reduce ? .3 : 1),
            tt = t;
          gl.uniform2f(U.uShk, am * (Math.sin(tt * 31.7) * .6 + Math.sin(tt * 53.1 + 1.3) * .3 + Math.sin(tt * 17.3 + 2.) * .4) / (W / H), am * (Math.sin(tt * 27.9 + .7) * .6 + Math.sin(tt * 47.3 + 2.1) * .3 + Math.sin(tt * 13.1 + .4) * .4));
        }
        {
          const on = XC.t > 0 && XMODE !== "p";
          gl.uniform2f(U.uFC, on ? ocx : W / 2 + B.flx * mn, on ? ocy : H / 2 + B.fly * mn);
        }
        gl.uniform1f(U.uFT, S.ft || 0);
        gl.uniform1f(U.uSeaP, B.seabg * .9 + B.sea * B.dive * .1 * (1 - B.film));
        gl.uniform1f(U.uFilmP, B.film);
        gl.uniform1f(U.uGR, B.mold * (.25 + .75 * B.vis) * (B.vid === 0 ? 1 : 0));
        gl.uniform1f(U.uGS, small0 ? 12 : 28);
        gl.uniform1f(U.uDiveF, Math.exp(-Math.pow((B.dive - .5) * 7, 2)) * B.sea * (1 - B.deep));
        gl.uniform1f(U.uFlT, small0 ? 4 : 8);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (false && S.uiShown && texBand) {
        const bh = Math.round((navBase() + holeR() * 3.2) * scale),
          sb = 0;
        gl.enable(gl.SCISSOR_TEST);
        gl.scissor(0, sb, W, bh);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.useProgram(PB.p);
        U = PB.U;
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, texBand);
        gl.uniform1i(U.uTex, 0);
        gl.uniform4f(U.uRect, 0, sb, W, bh);
        gl.uniform1f(U.uOff, S.bandOff);
        gl.uniform1f(U.uAW, atlas.w);
        gl.uniform1f(U.uAH, atlas.h);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, fboTex);
        gl.uniform1i(U.uScene, 1);
        gl.uniform2f(U.uRes, W, H);
        gl.uniform1f(U.uBase, navBase() * scale);
        gl.uniform1f(U.uTop, (navBase() + holeR() * 3.2) * scale);
        gl.uniform1f(U.uR, holeR() * scale);
        gl.uniform1f(U.uTH, holeTH() * scale);
        gl.uniform2f(U.uTheme, S.thM || 0, S.thS || 0);
        gl.activeTexture(gl.TEXTURE0);
        gl.uniform1f(U.uTime, t);
        gl.uniform1f(U.uPx, scale);
        gl.uniform1f(U.uOn, clamp((S.morph - .5) * 3, 0, 1));
        gl.uniform1f(U.uHot, S.bandHotS || 0);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        gl.disable(gl.SCISSOR_TEST);
        gl.disable(gl.BLEND);
      }
    }
    if (S.uiShown) {
      updateWorld();
      updateRail();
    }
    if (V.open) drawViewer(ts, dt);
    hudT += dt;
    if (hudT > .06 && S.uiShown) {
      hudT = 0;
      drawSeis();
      const s = Math.floor(t),
        f = Math.floor(t % 1 * 24);
      $("tc").textContent = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60, f].map(v => String(v).padStart(2, "0")).join(":");
    }
    if (!S.qI) {
      let q = null;
      try {
        q = window.sessionStorage.getItem('blSeaQ');
      } catch (_) {}
      if (q != null && !coarse) {
        S.qI = 1;
        const v = +q;
        if (v >= 5) {
          S.qual = .6;
          resize();
        } else if (v >= 4) {
          S.qual = .72;
          resize();
        }
      }
    }
    let busy = SEAF.el && SEAF.run && SEAF.op < .999;
    if (!busy) {
      try {
        busy = window.top.__blLoadBusy && window.top.__blLoadBusy();
      } catch (_) {}
    }
    if (busy) {
      frames = 0;
      slow = 0;
    } else {
      frames++;
      slow += dt > .04 ? 1 : 0;
    }
    if (frames === 120) {
      const q = S.qual || 1;
      if (slow > 60 && q > .55) {
        S.qfail = Math.max(S.qfail || 0, q);
        S.qual = q * .8;
        S.qok = 0;
        resize();
      } else if (slow < 8 && q < 1) {
        S.qok = (S.qok || 0) + 1;
        const free = q / .8 < (S.qfail || 9) - .01,
          wait = S.qwait || 12;
        if (free || S.qok >= wait) {
          if (!free) {
            S.qfail = 0;
            S.qwait = wait * 2;
          }
          S.qual = Math.min(1, q / .8);
          S.qok = 0;
          resize();
        }
      } else S.qok = 0;
      frames = 0;
      slow = 0;
    }
    window.requestAnimationFrame(frame);
  }
  window.__LV = "b";
  window.__RG = "g";
  (() => {
    const b = document.createElement('div');
    S.monoT = /blue/.test(window.location.hash) ? 0 : 1;
    S.mono = S.monoT;
    b.inert = true; // 원본에서도 보이지 않는 색 고르기라 초점이 가지 않게 합니다.
    b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);z-index:80;display:flex;gap:2px;padding:3px;border-radius:99px;background:rgba(8,12,16,.55);border:1px solid rgba(255,255,255,.16);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);font:500 12px/1 Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.06em;transition:opacity .4s;opacity:0;pointer-events:none';
    const L = [['BLUE', ''], ['B&W', '']];
    const bs = L.map((l, i) => {
      const s = document.createElement('button');
      s.textContent = l[0] + ' · ' + l[1];
      s.style.cssText = 'all:unset;cursor:pointer;padding:7px 13px;border-radius:99px;transition:background .3s,color .3s';
      s.onclick = e => {
        e.stopPropagation();
        S.monoT = i;
        up();
      };
      b.appendChild(s);
      return s;
    });
    function up() {
      bs.forEach((s, i) => {
        s.style.background = i === S.monoT ? 'rgba(255,255,255,.92)' : 'transparent';
        s.style.color = i === S.monoT ? '#05080a' : 'rgba(225,240,245,.85)';
      });
    }
    up();
    document.body.appendChild(b);
    let vis = -1;
    window.__seaTone = k => {
      const v = 0;
      b.style.top = window.innerWidth < 700 ? '64px' : '20px';
      if (v !== vis) {
        vis = v;
        b.style.opacity = v;
        b.style.pointerEvents = v ? 'auto' : 'none';
      }
    };
  })();
  (() => {
    const NAV = [["WORKS", null], ["STUDIO", "studio"], ["TEACHING", "teaching"], ["AWARDS", "honors"], ["CONTACT", "contact"]];
    const KINDS = [["FILM & TV", "film"], ["GAMES", "game"], ["THEATER", "theater"], ["SPATIAL AUDIO", "spatial"], ["MUSIC", "music"], ["SOUND ARTS", "arts"], ["AUDIO TECH", "ai"]];
    const cv = document.createElement('canvas');
    cv.id = 'nmc';
    cv.setAttribute('aria-hidden', 'true');
    cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:14;pointer-events:none;opacity:0;transition:opacity 1.2s';
    document.body.appendChild(cv);
    const x = cv.getContext('2d');
    let W = 0,
      H = 0,
      dpr = 1,
      phone = false;
    const H1 = n => {
      n = Math.sin(n * 127.1) * 43758.5453;
      return n - Math.floor(n);
    };
    const cl = (v, a, b) => v < a ? a : v > b ? b : v,
      sst = (a, b, v) => {
        const t = cl((v - a) / (b - a), 0, 1);
        return t * t * (3 - 2 * t);
      };
    const FONT = '"Inter","GAON Event Sans","Helvetica Neue",Arial,sans-serif',
      MONO = '"JetBrains Mono","GAON Event Sans",ui-monospace,Menlo,monospace';
    function size() {
      dpr = Math.max(1, (s => {
        try {
          return window.top.__blCap ? window.top.__blCap(s) : s;
        } catch (e) {
          return s;
        }
      })(Math.min(window.devicePixelRatio || 1, 2)));
      W = window.innerWidth;
      H = window.innerHeight;
      phone = W < 700;
      cv.width = W * dpr;
      cv.height = H * dpr;
      TC.clear();
    }
    const TC = new Map();
    function tsprite(t, px, ls) {
      const k = t + '|' + px;
      if (TC.has(k)) return TC.get(k);
      const f = `800 ${px}px ${FONT}`,
        m = document.createElement('canvas').getContext('2d');
      m.font = f;
      if ('letterSpacing' in m) m.letterSpacing = ls + 'em';
      const w = Math.ceil(m.measureText(t).width) + 8,
        h = Math.ceil(px * 1.5);
      const c = document.createElement('canvas');
      c.width = w * dpr;
      c.height = h * dpr;
      const g = c.getContext('2d');
      g.scale(dpr, dpr);
      g.font = f;
      if ('letterSpacing' in g) g.letterSpacing = ls + 'em';
      g.textBaseline = 'middle';
      g.fillStyle = '#fff';
      g.fillText(t, 2, h / 2);
      const o = {
        c,
        w,
        h
      };
      if (TC.size > 80) TC.clear();
      TC.set(k, o);
      return o;
    }
    function nword(t, px, X, Y, a, beam, reveal) {
      if (a < .02) return 0;
      const s = tsprite(t, px, phone ? .24 : .32),
        y0 = Y - s.h / 2;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      const rw = s.w * (reveal ?? 1);
      if (rw < 1) return s.w;
      x.save();
      x.beginPath();
      x.rect(X - 2, y0 - 4, rw + 2, s.h + 8);
      x.clip();
      x.globalCompositeOperation = 'lighter';
      x.globalAlpha = a * .32;
      x.shadowColor = 'rgba(150,195,255,.9)';
      x.shadowBlur = 12;
      x.drawImage(s.c, X, y0, s.w, s.h);
      x.shadowBlur = 0;
      x.globalCompositeOperation = 'source-over';
      x.globalAlpha = a * (beam ? .82 : .9);
      x.drawImage(s.c, X, y0, s.w, s.h);
      if (beam) {
        const {
            bx,
            bw,
            k
          } = beam,
          sl = .55;
        x.save();
        x.beginPath();
        x.moveTo(bx - bw / 2 - sl * s.h / 2, y0 + s.h);
        x.lineTo(bx + bw / 2 - sl * s.h / 2, y0 + s.h);
        x.lineTo(bx + bw / 2 + sl * s.h / 2, y0);
        x.lineTo(bx - bw / 2 + sl * s.h / 2, y0);
        x.closePath();
        x.clip();
        x.globalCompositeOperation = 'lighter';
        x.globalAlpha = a * k;
        x.drawImage(s.c, X + 3 * k, y0 - 1, s.w, s.h);
        x.globalAlpha = a * k * .6;
        x.drawImage(s.c, X - 2 * k, y0 + 1, s.w, s.h);
        x.restore();
      }
      x.restore();
      if (beam) {
        const {
          bx,
          bw,
          k
        } = beam;
        x.save();
        x.globalCompositeOperation = 'lighter';
        x.translate(bx, Y);
        x.rotate(Math.atan(.55));
        const L = phone ? 150 : 260,
          g = x.createLinearGradient(-bw * 1.6, 0, bw * 1.6, 0);
        g.addColorStop(0, 'rgba(120,180,255,0)');
        g.addColorStop(.5, `rgba(235,245,255,${.85 * k * a})`);
        g.addColorStop(1, 'rgba(120,180,255,0)');
        x.fillStyle = g;
        x.fillRect(-bw * 1.6, -L / 2, bw * 3.2, L);
        const g2 = x.createLinearGradient(-bw * 4, 0, bw * 4, 0);
        g2.addColorStop(0, 'rgba(60,120,255,0)');
        g2.addColorStop(.5, `rgba(110,170,255,${.32 * k * a})`);
        g2.addColorStop(1, 'rgba(60,120,255,0)');
        x.fillStyle = g2;
        x.fillRect(-bw * 4, -L * .7, bw * 8, L * 1.4);
        x.restore();
      }
      x.globalCompositeOperation = 'source-over';
      x.globalAlpha = 1;
      return s.w;
    }
    function smoke(x0, y0, w, h, a) {
      if (a < .02) return;
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.globalCompositeOperation = 'source-over';
      const d = x.createLinearGradient(0, 0, x0 + w, 0);
      d.addColorStop(0, `rgba(2,4,12,${.72 * a})`);
      d.addColorStop(1, 'rgba(2,4,12,0)');
      x.fillStyle = d;
      x.fillRect(0, 0, x0 + w, y0 + h);
      for (let i = 0; i < 7; i++) {
        const cx = x0 + w * (.15 + .7 * H1(i * 3.1) + .08 * Math.sin(T * .3 + i)),
          cy = y0 + h * (.15 + .7 * H1(i * 5.3) + .08 * Math.cos(T * .25 + i * 1.7)),
          r = Math.max(w, h) * (.35 + .3 * H1(i * 7.7));
        const g = x.createRadialGradient(cx, cy, 0, cx, cy, r);
        g.addColorStop(0, `rgba(${40 + i * 8},${80 + i * 10},${140 + i * 10},${.42 * a})`);
        g.addColorStop(1, 'rgba(10,20,40,0)');
        x.fillStyle = g;
        x.fillRect(cx - r, cy - r, r * 2, r * 2);
      }
      x.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 3; i++) {
        const p = (T * .07 + i * .37) % 1,
          bx = x0 + w * (-.2 + 1.4 * p);
        x.save();
        x.translate(bx, y0 + h * .5);
        x.rotate(.5 + i * .15);
        const g = x.createLinearGradient(-30, 0, 30, 0);
        g.addColorStop(0, 'rgba(140,190,255,0)');
        g.addColorStop(.5, `rgba(190,220,255,${.22 * a})`);
        g.addColorStop(1, 'rgba(140,190,255,0)');
        x.fillStyle = g;
        x.fillRect(-30, -h, 60, h * 2);
        x.restore();
      }
      x.globalCompositeOperation = 'source-over';
    }
    const OF = [];
    for (const sx of [1, -1]) for (const sy of [1, -1]) for (const sz of [1, -1]) OF.push([[sx, 0, 0], [0, sy, 0], [0, 0, sz], [sx, sy, sz]]);
    let rotA = 0,
      rotSpd = .5,
      glitch = 0;
    function ascii(cx, cy, S, hot, al) {
      const c = phone ? 3.6 : 4.4,
        n = Math.floor(S / c),
        ay = rotA,
        ax = .16 + .1 * Math.sin(T * .4),
        cy_ = Math.cos(ay),
        sy_ = Math.sin(ay),
        cx_ = Math.cos(ax),
        sx_ = Math.sin(ax);
      const rot = v => {
        let [a, b, d] = v;
        const X = a * cy_ + d * sy_,
          Z = -a * sy_ + d * cy_;
        return [X, b * cx_ - Z * sx_, b * sx_ + Z * cx_];
      };
      const L = [-.4, -.45, .8],
        Ln = Math.hypot(...L);
      const faces = OF.map(f => {
        const p = f.slice(0, 3).map(rot),
          nn = rot(f[3]),
          ln = Math.hypot(...nn);
        return {
          p,
          n: nn.map(v => v / ln)
        };
      }).filter(f => f.n[2] > 0);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.globalCompositeOperation = 'lighter';
      const sc = S * .5;
      for (let j = 0; j < n; j++) {
        const gy = Math.floor(j / 3),
          gsh = glitch > 0 && H1(gy * 7.3 + Math.floor(T * 20)) > .75 ? (H1(gy + Math.floor(T * 20)) - .5) * S * .5 * glitch : 0;
        for (let i = 0; i < n; i++) {
          const u = (i + .5) / n * 2 - 1,
            v = (j + .5) / n * 2 - 1;
          let best = null,
            bz = -9;
          for (const f of faces) {
            const [A, B, C] = f.p;
            const d = (B[1] - C[1]) * (A[0] - C[0]) + (C[0] - B[0]) * (A[1] - C[1]);
            if (Math.abs(d) < 1e-6) continue;
            const w1 = ((B[1] - C[1]) * (u - C[0]) + (C[0] - B[0]) * (-v - C[1])) / d,
              w2 = ((C[1] - A[1]) * (u - C[0]) + (A[0] - C[0]) * (-v - C[1])) / d,
              w3 = 1 - w1 - w2;
            if (w1 >= 0 && w2 >= 0 && w3 >= 0) {
              const z = w1 * A[2] + w2 * B[2] + w3 * C[2];
              if (z > bz) {
                bz = z;
                best = f;
              }
            }
          }
          if (!best) continue;
          const nn = best.n,
            dif = Math.max(0, -(nn[0] * L[0] + nn[1] * L[1] + nn[2] * L[2]) / Ln),
            rim = Math.pow(1 - nn[2], 2),
            lum = cl(.36 + .85 * dif + .3 * rim, 0, 1);
          x.fillStyle = `rgba(${Math.round(110 + 145 * lum)},${Math.round(110 + 120 * lum * lum)},${Math.round(200 + 55 * lum)},${(.18 + .82 * lum) * (hot ? 1 : .92) * al})`;
          x.beginPath();
          x.arc(cx + u * sc + gsh, cy + v * sc, c * (.2 + .26 * lum), 0, 6.2832);
          x.fill();
        }
      }
      const g = x.createRadialGradient(cx, cy, 0, cx, cy, S * .75);
      g.addColorStop(0, `rgba(160,170,255,${(hot ? .16 : .1) * al})`);
      g.addColorStop(1, 'rgba(120,140,255,0)');
      x.fillStyle = g;
      x.fillRect(cx - S, cy - S, S * 2, S * 2);
      x.globalCompositeOperation = 'source-over';
      x.font = `500 ${phone ? 9.5 : 10.5}px ${MONO}`;
      if ('letterSpacing' in x) x.letterSpacing = '0.12em';
      x.textBaseline = 'middle';
      const a1 = x.measureText('AI').width,
        a2 = x.measureText('sk Bo').width,
        lx = cx - (a1 + a2) / 2,
        ly = cy + S * .5 + (phone ? 14 : 18);
      x.textAlign = 'left';
      x.globalAlpha = al;
      x.shadowColor = 'rgba(150,170,255,.95)';
      x.shadowBlur = 10;
      x.fillStyle = '#fff';
      x.fillText('AI', lx, ly);
      x.shadowBlur = hot ? 6 : 0;
      x.fillStyle = hot ? 'rgba(225,230,255,.95)' : 'rgba(180,190,240,.62)';
      x.fillText('sk Bo', lx + a1, ly);
      x.shadowBlur = 0;
      x.globalAlpha = 1;
      if ('letterSpacing' in x) x.letterSpacing = '0px';
    }
    let T = 0,
      last = window.performance.now(),
      open = 0,
      openT = 0,
      wk = 0,
      wkT = 0,
      mx = -1,
      my = -1,
      lastIn = -9,
      HITS = [],
      pinned = false,
      sweepT = 0,
      shown = 0;
    const menuGeo = () => {
      const r = $("barL").getBoundingClientRect();
      return {
        x0: Math.round(r.right + (phone ? 14 : 22)),
        y0: Math.round(r.top + r.height / 2),
        px: phone ? 14 : 17,
        lh: phone ? 34 : 40,
        spx: phone ? 10.5 : 12,
        slh: phone ? 26 : 28
      };
    };
    function act(id) {
      pinned = false;
      lastIn = -9;
      wkT = 0;
      try {
        audio.tick(.8, 1700);
      } catch (_) {}
      openPage(id);
    }
    function nm(now) {
      const dt = Math.max(0, Math.min(.05, (now - last) / 1000));
      last = now;
      T += dt;
      HITS = [];
      const on = S.uiShown && !anyOpen();
      shown += ((on ? 1 : 0) - shown) * Math.min(1, dt * 3);
      cv.style.opacity = S.uiShown ? '1' : '0';
      x.setTransform(1, 0, 0, 1, 0, 0);
      x.clearRect(0, 0, cv.width, cv.height);
      if (shown < .01) {
        pinned = false;
        open = 0;
        window.requestAnimationFrame(nm);
        return;
      }
      const m = menuGeo();
      const zoneW = phone ? 220 : 300,
        zoneH = m.y0 + m.lh * (NAV.length + 1) + (wkT ? m.slh * (KINDS.length + 1) : 0) + 20;
      const inZone = !phone && mx >= 0 && mx < m.x0 + zoneW && my < zoneH;
      if (inZone && on) lastIn = T;
      openT = on && (pinned || T - lastIn < .5) ? 1 : 0;
      if (!openT) wkT = 0;
      open += (openT - open) * Math.min(1, dt * (openT ? 3.2 : 2.2));
      wk += (wkT - wk) * Math.min(1, dt * 3);
      window.__nmOpen = open > .05;
      smoke(m.x0 - 30, m.y0 - 30, phone ? 240 : 340, m.lh * (NAV.length + 1.4) + wk * m.slh * (KINDS.length + 1) + 40, open * shown);
      sweepT += dt;
      const sp = sweepT % 5 / 1.1,
        idleBeam = sp < 1 ? {
          bx: m.x0 - 20 + sp * (phone ? 120 : 150),
          bw: phone ? 6 : 8,
          k: sst(0, .2, sp) * (1 - sst(.8, 1, sp))
        } : null;
      const hm = mx >= 0 && my < m.y0 + m.lh * .5 && mx < m.x0 + (phone ? 110 : 140) && mx > m.x0 - 12;
      const mw = nword(open > .5 ? 'CLOSE' : 'MENU', m.px * .82, m.x0, m.y0, .95 * shown, hm ? {
        bx: mx,
        bw: phone ? 7 : 9,
        k: 1
      } : idleBeam, 1);
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.globalAlpha = shown;
      x.translate(m.x0 + mw + (phone ? 12 : 16), m.y0);
      x.rotate(open * Math.PI / 4);
      x.strokeStyle = 'rgba(225,236,255,.9)';
      x.lineWidth = 1.6;
      x.beginPath();
      x.moveTo(-5, 0);
      x.lineTo(5, 0);
      x.moveTo(0, -5);
      x.lineTo(0, 5);
      x.stroke();
      x.globalAlpha = 1;
      HITS.push({
        x0: m.x0 - 10,
        y0: m.y0 - m.lh / 2,
        x1: m.x0 + mw + 40,
        y1: m.y0 + m.lh / 2,
        f: () => {
          pinned = !pinned;
          if (!pinned) lastIn = -9;
        }
      });
      let Y = m.y0 + m.lh * 1.25;
      NAV.forEach(([t, id], i) => {
        const rv = sst(i * .09, i * .09 + .55, open),
          hot = mx >= 0 && Math.abs(my - Y) < m.lh * .45 && mx < m.x0 + (phone ? 240 : 320) && open > .9;
        const beam = hot ? {
          bx: mx,
          bw: phone ? 9 : 13,
          k: 1
        } : rv > 0 && rv < 1 ? {
          bx: m.x0 + tsprite(t, m.px, phone ? .24 : .32).w * rv,
          bw: phone ? 6 : 8,
          k: .9
        } : null;
        const w = nword(t, m.px, m.x0, Y, rv, beam, rv);
        if (!id && rv > .5) {
          x.setTransform(dpr, 0, 0, dpr, 0, 0);
          x.globalAlpha = rv;
          x.fillStyle = 'rgba(200,220,255,.8)';
          x.font = `500 ${phone ? 10 : 11}px ${MONO}`;
          x.textAlign = 'left';
          x.textBaseline = 'middle';
          x.fillText(wkT ? '−' : '+', m.x0 + w + 10, Y);
          x.globalAlpha = 1;
        }
        const yy = Y;
        if (rv > .9) HITS.push({
          x0: m.x0 - 10,
          y0: yy - m.lh / 2,
          x1: m.x0 + w + 30,
          y1: yy + m.lh / 2,
          f: () => {
            if (!id) wkT = wkT ? 0 : 1;else act(id);
          }
        });
        Y += m.lh;
        if (!id && wk > .01) {
          const ix = m.x0 + (phone ? 14 : 18);
          x.setTransform(dpr, 0, 0, dpr, 0, 0);
          x.globalAlpha = sst(0, .4, wk) * rv;
          x.font = `500 ${phone ? 8 : 9}px ${MONO}`;
          if ('letterSpacing' in x) x.letterSpacing = '0.18em';
          x.fillStyle = 'rgba(150,185,255,.8)';
          x.textAlign = 'left';
          x.fillText('SOUND DESIGN', ix, Y - m.slh * .15);
          if ('letterSpacing' in x) x.letterSpacing = '0px';
          x.fillStyle = 'rgba(140,170,255,.35)';
          x.fillRect(ix - 8, Y + m.slh * .3, 1, m.slh * 3 - 6);
          x.globalAlpha = 1;
          Y += m.slh * .55 * wk;
          KINDS.forEach(([s, pid], j) => {
            const r2 = sst(j * .07, j * .07 + .5, wk),
              hot2 = mx >= 0 && Math.abs(my - Y) < m.slh * .45 && mx < m.x0 + (phone ? 240 : 320) && open > .9,
              ox = j < 3 ? ix : ix - 8;
            const b2 = hot2 ? {
              bx: mx,
              bw: 6,
              k: 1
            } : r2 > 0 && r2 < 1 ? {
              bx: ox + tsprite(s, m.spx, phone ? .24 : .32).w * r2,
              bw: 5,
              k: .9
            } : null;
            const w2 = nword(s, m.spx, ox, Y, r2 * rv * .92, b2, r2);
            const y2 = Y;
            if (r2 > .9) HITS.push({
              x0: ox - 10,
              y0: y2 - m.slh / 2,
              x1: ox + w2 + 20,
              y1: y2 + m.slh / 2,
              f: () => act(pid)
            });
            Y += m.slh * wk;
            if (j === 2) Y += m.slh * .3 * wk;
          });
          Y += m.lh * .2 * wk;
        }
      });
      const Sz = phone ? 72 : 96,
        acx = W / 2,
        acy = H - (phone ? 74 : 78) - (parseFloat(window.getComputedStyle(document.documentElement).getPropertyValue('--sab')) || 0),
        hot = mx >= 0 && Math.hypot(mx - acx, my - acy) < Sz * .7;
      rotSpd += ((hot ? 1.8 : .5) - rotSpd) * Math.min(1, dt * 2);
      rotA += rotSpd * dt;
      glitch = Math.max(glitch - dt * 2, hot && H1(Math.floor(T * 3)) > .6 ? 1 : 0, H1(Math.floor(T * .7)) > .93 ? .6 : 0);
      ascii(acx, acy, Sz, hot, shown * (1 - .6 * open));
      HITS.push({
        x0: acx - Sz * .7,
        y0: acy - Sz * .7,
        x1: acx + Sz * .7,
        y1: acy + Sz * .7 + 24,
        f: () => act('dialogue')
      });
      window.requestAnimationFrame(nm);
    }
    const hit = e => {
      return null;
      if (shown < .5 || anyOpen()) return null;
      for (const h of HITS) if (e.clientX >= h.x0 && e.clientX <= h.x1 && e.clientY >= h.y0 && e.clientY <= h.y1) return h;
      return null;
    };
    const inMenu = e => false;
    window.addEventListener('pointermove', e => {
      mx = e.clientX;
      my = e.clientY;
      const h = hit(e);
      document.body.style.cursor = h ? 'pointer' : '';
    }, {
      passive: true
    });
    window.addEventListener('pointerdown', e => {
      mx = e.clientX;
      my = e.clientY;
      if (hit(e) || inMenu(e)) {
        e.stopPropagation();
      }
    }, true);
    window.addEventListener('pointerup', e => {
      const h = hit(e);
      if (h) {
        e.stopPropagation();
        e.preventDefault();
        h.f();
      } else if (phone && pinned && !inMenu(e)) {
        pinned = false;
      }
      if (e.pointerType !== 'mouse') {
        mx = -1;
        my = -1;
      }
    }, true);
    window.addEventListener('click', e => {
      if (hit(e) || inMenu(e)) {
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);
    window.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        pinned = false;
        lastIn = -9;
      }
    });
    window.__nmOpen = false;
    window.__nm = w => {
      pinned = true;
      open = 1;
      if (w) {
        wkT = 1;
        wk = 1;
      }
    };
    window.addEventListener('resize', size);
    size();
    (document.fonts && document.fonts.ready || Promise.resolve()).then(() => TC.clear());
    window.requestAnimationFrame(nm);
  })();
  (() => {
    const rb = $("enterSound"),
      p1 = $("rsPath"),
      p2 = $("rsPath2"),
      touch = window.matchMedia("(hover: none)").matches;
    let near = 0,
      nearT = 0,
      pluck = 0;
    window.addEventListener("pointermove", e => {
      const r = rb.getBoundingClientRect();
      if (!r.width) return;
      const d = Math.hypot(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2));
      nearT = Math.max(0, 1 - d / 300);
    }, {
      passive: true
    });
    rb.addEventListener("pointerdown", () => {
      pluck = 1;
    });
    function pill(w, h, amp, t, ph) {
      const r = h / 2,
        st = w - h,
        L = 2 * st + 2 * Math.PI * r,
        N = 220;
      let d = "";
      for (let i = 0; i <= N; i++) {
        const s = i / N * L;
        let x, y, nx, ny;
        if (s < st) {
          x = r + s;
          y = 0;
          nx = 0;
          ny = -1;
        } else if (s < st + Math.PI * r) {
          const a = -Math.PI / 2 + (s - st) / r;
          x = w - r + Math.cos(a) * r;
          y = r + Math.sin(a) * r;
          nx = Math.cos(a);
          ny = Math.sin(a);
        } else if (s < 2 * st + Math.PI * r) {
          const u = s - st - Math.PI * r;
          x = w - r - u;
          y = h;
          nx = 0;
          ny = 1;
        } else {
          const a = Math.PI / 2 + (s - 2 * st - Math.PI * r) / r;
          x = r + Math.cos(a) * r;
          y = r + Math.sin(a) * r;
          nx = Math.cos(a);
          ny = Math.sin(a);
        }
        const u = s / L * Math.PI * 2,
          o = amp * (Math.sin(u * 9 + t * 7 + ph) * .6 + Math.sin(u * 23 - t * 11 + ph) * .4) * (.6 + .4 * Math.sin(u * 2 + t));
        d += (i ? "L" : "M") + (x + nx * o + 14).toFixed(1) + " " + (y + ny * o + 14).toFixed(1);
      }
      return d + "Z";
    }
    function loop(now) {
      if ($("loader").style.display === "none") return;
      const t = now / 1000;
      if (touch) {
        nearT = .35 + .35 * Math.sin(t * 1.2);
        if (Math.sin(t * 1.2) > .995) pluck = 1;
      }
      near += (nearT - near) * .08;
      pluck *= .93;
      const w = rb.clientWidth,
        h = rb.clientHeight,
        amp = 1.2 + near * 5 + pluck * 11;
      if (w) {
        p1.setAttribute("d", pill(w, h, amp, t, 0));
        p2.setAttribute("d", pill(w, h, amp * .7, t * 1.3, 2.1));
      }
      window.requestAnimationFrame(loop);
    }
    window.requestAnimationFrame(loop);
  })();
  window.__S = S;
  window.requestAnimationFrame(frame);
})();
;
(() => {
  const $ = s => document.querySelector(s);
  const ss = (a, b, v) => {
    const t = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return t * t * (3 - 2 * t);
  };
  let rs = 11;
  const R = () => (rs = rs * 16807 % 2147483647) / 2147483647;
  const P = new Uint8Array(512);
  for (let i = 0; i < 256; i++) P[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(R() * (i + 1));
    [P[i], P[j]] = [P[j], P[i]];
  }
  for (let i = 0; i < 256; i++) P[i + 256] = P[i];
  const hs = (x, y) => P[P[x & 255] + (y & 255)] / 255,
    sm = t => t * t * (3 - 2 * t);
  function vn(x, y) {
    const xi = Math.floor(x),
      yi = Math.floor(y),
      xf = sm(x - xi),
      yf = sm(y - yi);
    const a = hs(xi, yi),
      b = hs(xi + 1, yi),
      c = hs(xi, yi + 1),
      d = hs(xi + 1, yi + 1);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf;
  }
  function fbm(x, y, o = 5) {
    let s = 0,
      a = .5;
    for (let i = 0; i < o; i++) {
      s += a * vn(x, y);
      x = x * 2.03 + 17.1;
      y = y * 2.03 + 3.7;
      a *= .5;
    }
    return s;
  }
  const ui = window.BoliUI.mount({
    act: 0,
    title: '',
    prompt: 'start',
    onPrompt: () => {
      const S = window.__S;
      if (!S) return;
      S.goal = Math.round(S.goal ?? S.s) + 1;
      S.vel = 0;
    }
  });
  ui.el.style.opacity = 0;
  ui.el.style.transition = 'opacity 1.4s';
  let actNow = 0;
  window.__ui = ui;
  window.__introFrom = pts => {
    window.__introPts = pts;
    T_MF = .02;
  };
  const Z = () => document.getElementById('bl-ui').classList.contains('ko');
  const mk = (z, blend) => {
    const c = document.createElement('canvas');
    c.style.cssText = `position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:${z};${blend ? 'mix-blend-mode:screen;' : ''}`;
    document.body.appendChild(c);
    return c;
  };
  const cf = mk(11, true),
    ct = mk(12, false),
    gf = cf.getContext('2d'),
    gt = ct.getContext('2d');
  let W,
    H,
    D,
    ph,
    cx,
    nameY,
    fs,
    FL = [window.innerWidth / 2, window.innerHeight * .77];
  const NAME = 'GAON',
    FONT = () => `400 ${fs}px Cinzel, "Cormorant Garamond","GAON Event Serif", Georgia, serif`;
  let nameCv = null,
    nameBox = null,
    OG = null,
    targets = [];
  function layout() {
    D = Math.max(1, (s => {
      try {
        return window.top.__blCap ? window.top.__blCap(s) : s;
      } catch (e) {
        return s;
      }
    })(Math.min(2, window.devicePixelRatio || 1)));
    W = window.innerWidth;
    H = window.innerHeight;
    ph = W < 700;
    const DF = (s => {
      try {
        return window.top.__blCap ? window.top.__blCap(s) : s;
      } catch (e) {
        return s;
      }
    })(ph ? 1 : D);
    cf.width = W * DF;
    cf.height = H * DF;
    ct.width = W * D;
    ct.height = H * D;
    gf.setTransform(DF, 0, 0, DF, 0, 0);
    gt.setTransform(D, 0, 0, D, 0, 0);
    cx = W / 2;
    nameY = ph ? H * .34 : H * .33;
    fs = ph ? Math.min(64, W * .155) : Math.min(118, W * .082);
    buildName();
    buildFog();
    placeText();
  }
  function buildName() {
    const ls = fs * .35,
      x = document.createElement('canvas').getContext('2d');
    x.font = FONT();
    x.letterSpacing = ls + 'px';
    const tw = x.measureText(NAME).width,
      pad = fs * .6;
    const w = Math.ceil(tw + pad * 2),
      h = Math.ceil(fs * 2);
    const mask = document.createElement('canvas');
    mask.width = w * D;
    mask.height = h * D;
    const m = mask.getContext('2d');
    m.setTransform(D, 0, 0, D, 0, 0);
    m.font = FONT();
    m.letterSpacing = ls + 'px';
    m.textBaseline = 'middle';
    m.fillStyle = '#fff';
    m.fillText(NAME, pad + ls / 2, h / 2);
    const out = document.createElement('canvas');
    out.width = w * D;
    out.height = h * D;
    const o = out.getContext('2d');
    const tint = (col, dx, al, blur) => {
      const t = document.createElement('canvas');
      t.width = out.width;
      t.height = out.height;
      const q = t.getContext('2d');
      q.drawImage(mask, 0, 0);
      q.globalCompositeOperation = 'source-in';
      q.fillStyle = col;
      q.fillRect(0, 0, t.width, t.height);
      o.save();
      o.globalCompositeOperation = 'lighter';
      o.globalAlpha = al;
      if (blur) o.filter = `blur(${blur * D}px)`;
      o.drawImage(t, dx * D, 0);
      o.restore();
    };
    const ca = ph ? 1.1 : 1.7;
    tint('rgb(120,170,225)', 0, .28, 12);
    tint('rgb(255,95,70)', -ca, .5, 0);
    tint('rgb(70,255,180)', 0, .5, 0);
    tint('rgb(80,120,255)', ca, .55, 0);
    nameCv = {
      cv: out,
      mask,
      w,
      h,
      pad
    };
    nameBox = {
      x: cx - w / 2,
      y: nameY - h / 2
    };
    x.letterSpacing = '0px';
    const bw = x.measureText('GA').width,
      ow = x.measureText('O').width;
    const left = nameBox.x + pad + ls / 2;
    const ocx = left + bw + ls * 2 + ow / 2;
    OG = {
      x: ocx,
      y: nameY - .131 * fs,
      rx: .271 * fs,
      ry: .305 * fs
    };
    const d = m.getImageData(0, 0, mask.width, mask.height).data;
    targets = [];
    const st = Math.max(1, Math.round(2 * D));
    for (let y = 0; y < mask.height; y += st) for (let xx = 0; xx < mask.width; xx += st) if (d[(y * mask.width + xx) * 4 + 3] > 120) targets.push([nameBox.x + xx / D, nameBox.y + y / D]);
    for (let i = targets.length - 1; i > 0; i--) {
      const j = Math.floor(R() * (i + 1));
      [targets[i], targets[j]] = [targets[j], targets[i]];
    }
    {
      const MW = mask.width,
        MH = mask.height,
        col = new Uint8Array(MW);
      for (let xx = 0; xx < MW; xx++) for (let y = 0; y < MH; y++) if (d[(y * MW + xx) * 4 + 3] > 60) {
        col[xx] = 1;
        break;
      }
      const runs = [];
      let st0 = -1;
      for (let xx = 0; xx <= MW; xx++) {
        const on = xx < MW && col[xx];
        if (on && st0 < 0) st0 = xx;
        if (!on && st0 >= 0) {
          runs.push([st0, xx - 1]);
          st0 = -1;
        }
      }
      if (runs.length >= 3) {
        const [x0, x1] = runs[2];
        let y0 = MH,
          y1 = 0;
        for (let y = 0; y < MH; y++) for (let xx = x0; xx <= x1; xx++) if (d[(y * MW + xx) * 4 + 3] > 60) {
          if (y < y0) y0 = y;
          if (y > y1) y1 = y;
        }
        const w_ = (x1 - x0) / D,
          h_ = (y1 - y0) / D;
        OG = {
          x: nameBox.x + (x0 + x1) / 2 / D,
          y: nameBox.y + (y0 + y1) / 2 / D,
          rx: w_ * .33,
          ry: h_ * .36
        };
      }
    }
  }
  const tx = document.createElement('div');
  tx.id = 'ivTx';
  document.body.appendChild(tx);
  const css = document.createElement('style');
  css.textContent = `
#ivTx{position:fixed;inset:0;pointer-events:none;z-index:13;opacity:0;transition:opacity 1.6s}
#ivTx .ti{position:absolute;left:0;right:0;text-align:center;font:400 17px/1.5 "Cormorant Garamond","GAON Event Serif",Georgia,serif;letter-spacing:.32em;color:rgba(233,237,243,.86);text-shadow:0 0 8px rgba(0,0,0,.9)}
#ivTx .fn{position:absolute;left:0;right:0;text-align:center;font:300 11px/1.6 "JetBrains Mono","GAON Event Sans",monospace;letter-spacing:.2em;color:rgba(196,210,226,.66);text-shadow:0 0 6px rgba(0,0,0,.9)}
#ivTx.ko .ti{letter-spacing:.4em;font-family:"GAON Event Serif",serif;font-size:15px}
#ivTx.ko .fn{letter-spacing:.25em}
#ivTx .cr{position:absolute;left:50%;transform:translateX(-50%);width:min(920px,88vw);text-align:center;color:rgba(233,237,243,.84);text-shadow:0 0 10px rgba(0,0,0,.95),0 0 3px rgba(0,0,0,.85);opacity:0;transition:opacity 2.4s ease}
#ivTx .cr.on{opacity:1}#ivTx .cr p{margin:0}#ivTx .cr .h{margin:0 0 6px;color:rgba(214,224,238,.62)}
#ivTx.ko .cr{font:300 clamp(12.5px,1.05vw,16px)/1.72 "GAON Event Serif",serif;letter-spacing:.14em}#ivTx.ko .cr .h{letter-spacing:.6em;margin-right:-.6em}
#ivTx:not(.ko) .cr{font:400 clamp(14px,1.2vw,18px)/1.42 "Cormorant Garamond","GAON Event Serif",Georgia,serif;letter-spacing:.03em}#ivTx:not(.ko) .cr .h{font-size:clamp(11px,.9vw,13px);letter-spacing:.52em;margin-right:-.52em}
@media (max-height:640px) and (min-width:700px){#ivTx.ko .cr{font-size:11.5px;line-height:1.5}#ivTx:not(.ko) .cr{font-size:12.5px;line-height:1.25}#ivTx .cr .h{margin-bottom:2px}}
@media (max-width:699px){#ivTx .cr{width:calc(100vw - 24px);text-wrap:balance}#ivTx.ko .cr{font-size:11.5px;letter-spacing:.04em;line-height:1.55}#ivTx:not(.ko) .cr{font-size:12px;line-height:1.18;letter-spacing:0}#ivTx .cr .h{margin-bottom:2px;color:rgba(233,237,243,.82)}#ivTx:not(.ko) .cr .h{font-size:10px}}
@media (max-width:699px){#ivTx .ti{font-size:13px;letter-spacing:.26em;padding:0 20px}#ivTx .fn{font-size:9px;letter-spacing:.12em;padding:0 28px}}
@media (min-width:700px) and (min-height:641px){#ivTx .cr .h{margin:0 0 14px;line-height:1;color:rgba(214,224,238,.5)}#ivTx.ko .cr{font:300 clamp(11.5px,.88vw,13.5px)/1.75 "GAON Event Serif",serif;letter-spacing:.12em}#ivTx:not(.ko) .cr{font:400 clamp(12.5px,.96vw,14.5px)/1.62 "Cormorant Garamond","GAON Event Serif",Georgia,serif;letter-spacing:.03em}#ivTx:not(.ko) .cr .h{font-size:clamp(9.5px,.68vw,10.5px)}}
#barL,#barR,#meta,#rail,#nmc,#band{display:none!important}`;
  document.head.appendChild(css);
  const CR = document.createElement('div');
  CR.className = 'cr';
  let crL = null,
    crT = null;
  const CRT = window.GaonEvent.content.CREDO;
  function placeText() {
    const ko = Z();
    tx.className = ko ? 'ko' : '';
    tx.innerHTML = `<div class="ti">${ko ? "같은 노래, 두 가지 소리" : "ONE SONG, TWO SOUNDS"}</div><div class="fn">${ko ? "[ 일반 음질과 원음을 나란히 두고 듣는 방 ]" : "[ A ROOM FOR HEARING EVERYDAY AND ORIGINAL SIDE BY SIDE ]"}</div>`;
    const tiT = nameY + fs * (ph ? .72 : .78);
    tx.querySelector('.ti').style.top = tiT + 'px';
    const pr = document.querySelector('#bl-ui .bl-prompt');
    const pt = pr ? pr.getBoundingClientRect().top : H * .8;
    const fnT = tiT + (ph ? ko ? 30 : 52 : 36);
    tx.querySelector('.fn').style.top = fnT + 'px';
    {
      const l = ko ? 'ko' : 'en';
      if (l !== crL) {
        crL = l;
        const T = CRT[l];
        CR.innerHTML = '<p class="h">' + T[0] + '</p>' + T.slice(1).map(x => '<p>' + x + '</p>').join('');
      }
      CR.remove();
      if (0) CR.style.top = (ph ? H * .626 : Math.max(fnT + 27, Math.min(fnT + 70, H * .735 - CR.offsetHeight))) + 'px';
    }
  }
  new MutationObserver(() => placeText()).observe(document.getElementById('bl-ui'), {
    attributes: true,
    attributeFilter: ['class']
  });
  let fogL = [];
  function buildFog() {
    fogL = [];
    const cfg = [{
      sc: 3.2,
      th: .53,
      col: [70, 88, 124],
      amp: 1,
      per: 53,
      ph: .2,
      dr: [.004, .0012],
      z: .9,
      r0: .30
    }, {
      sc: 5,
      th: .56,
      col: [90, 94, 130],
      amp: .75,
      per: 71,
      ph: 2.1,
      dr: [-.003, .001],
      z: 1.5,
      r0: .22
    }, {
      sc: 8,
      th: .6,
      col: [104, 96, 116],
      amp: .8,
      per: 41,
      ph: 4,
      dr: [.002, -.0008],
      z: 2.4,
      r0: .15
    }, {
      sc: 13,
      th: .6,
      col: [84, 92, 126],
      amp: .75,
      per: 63,
      ph: 5.2,
      dr: [.001, 0],
      z: 3.2,
      r0: .11
    }];
    const w = ph ? 120 : 240,
      h = Math.round(w * H / W);
    for (const L of cfg) {
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const x = c.getContext('2d'),
        im = x.createImageData(w, h),
        a = im.data,
        o = R() * 50;
      for (let y = 0; y < h; y++) for (let i = 0; i < w; i++) {
        const u = i / w * L.sc * (W / H) + o,
          v = y / h * L.sc + o * .7;
        const q = fbm(u + 1.7 * fbm(u + 4, v), v + 1.7 * fbm(u, v + 7), 5);
        const dn = Math.max(0, (q - L.th) / (1 - L.th));
        const ax = Math.abs(i / w - .5) * (ph ? .8 : 1);
        const side = ss(L.r0, L.r0 + .12, ax) * (1 - ss(L.r0 + .22, L.r0 + .36, ax) * (L.r0 < .2 ? .8 : 0)) * (1 - ss(.12, .02, ax)) + (ph ? Math.max(0, .3 - y / h) * 2 * ss(.12, .2, ax) : 0);
        const v_ = Math.pow(dn, 1.35) * side * (.6 + .8 * fbm(u * 3, v * 3, 3));
        const k = (y * w + i) * 4;
        a[k] = L.col[0] * v_;
        a[k + 1] = L.col[1] * v_;
        a[k + 2] = L.col[2] * v_;
        a[k + 3] = 255;
      }
      x.putImageData(im, 0, 0);
      fogL.push({
        c,
        ...L
      });
    }
  }
  function drawFog(t, al) {
    gf.clearRect(0, 0, W, H);
    if (al <= 0) return;
    gf.save();
    gf.globalCompositeOperation = 'lighter';
    gf.filter = 'blur(10px)';
    for (const L of fogL) {
      const e = .5 + .5 * Math.pow(.5 + .5 * Math.sin(2 * Math.PI * (t / L.per) + L.ph), 1.6);
      const grow = 1 + .03 * L.z * (1 + Math.sin(2 * Math.PI * t / (L.per * 1.7) + L.ph));
      const dx = Math.sin(t * L.dr[0] * 6) * W * .04,
        dy = Math.sin(t * L.dr[1] * 9 + L.ph) * H * .025;
      gf.globalAlpha = al * e * L.amp * (ph ? .8 : .62);
      gf.save();
      gf.translate(W / 2 + dx, H / 2 + dy);
      gf.scale(grow, grow);
      gf.drawImage(L.c, -W * .62, -H * .62, W * 1.24, H * 1.24);
      gf.restore();
    }
    gf.restore();
    gf.filter = 'none';
    const sx = FL[0],
      sy = FL[1],
      BW = 256,
      BH = 40;
    if (!window.__bandC) {
      const c = document.createElement('canvas');
      c.width = BW;
      c.height = BH;
      window.__bandC = c;
    }
    const bc = window.__bandC,
      bx = bc.getContext('2d'),
      im = bx.createImageData(BW, BH),
      A = im.data;
    for (let i = 0; i < BW; i++) {
      const dx = (i / BW - .5) * 2,
        fall = Math.exp(-dx * dx * (ph ? 5 : 4));
      const br = fall * (.82 + .1 * Math.sin(t * .21 + dx * 2.3) + .08 * Math.sin(t * .13 - dx * 4.1 + 1.7));
      for (let j = 0; j < BH; j++) {
        const v = (j / (BH - 1) - .5) * 2,
          g0 = Math.exp(-v * v * 30),
          g1 = Math.exp(-v * v * 6);
        const up = v < 0 ? 1 : 0;
        const wr = up ? [255, 170, 95] : [90, 190, 255],
          wr2 = up ? [255, 95, 80] : [85, 110, 255];
        const m2 = Math.min(1, Math.abs(v) * 1.6);
        const r = 150 * g0 + (wr[0] * (1 - m2) + wr2[0] * m2) * g1 * .5,
          g_ = 148 * g0 + (wr[1] * (1 - m2) + wr2[1] * m2) * g1 * .5,
          bb = 145 * g0 + (wr[2] * (1 - m2) + wr2[2] * m2) * g1 * .5;
        const k = (j * BW + i) * 4;
        A[k] = r * br;
        A[k + 1] = g_ * br;
        A[k + 2] = bb * br;
        A[k + 3] = 255;
      }
    }
    bx.putImageData(im, 0, 0);
    gf.save();
    gf.globalCompositeOperation = 'lighter';
    gf.globalAlpha = .3 * al;
    gf.imageSmoothingEnabled = true;
    const bh = ph ? 18 : 26;
    gf.drawImage(bc, sx - W * .75, sy - bh / 2, W * 1.5, bh);
    gf.restore();
  }
  const STR = [{
    col: '232,242,255',
    a: .42,
    amp: .34,
    k: [3.1, 5.3, 9.7],
    sp: [.55, -.35, .9],
    ph: 0,
    w: 1.1
  }, {
    col: '140,222,240',
    a: .3,
    amp: .28,
    k: [2.3, 7.1, 11.3],
    sp: [.4, .7, -.5],
    ph: 1.7,
    w: .9
  }, {
    col: '255,200,140',
    a: .16,
    amp: .22,
    k: [4.2, 6.4, 13.1],
    sp: [-.3, .5, .8],
    ph: 3.1,
    w: .8
  }];
  let slip = {
    t: -9,
    y: 0,
    h: 0,
    dx: 0
  };
  function drawO(t, al) {
    if (!OG || al <= 0) return;
    const {
      x: OX,
      y: OY,
      rx: RX,
      ry: RY
    } = OG;
    if (t - slip.t > 3.5 + t * 7 % 3) slip = {
      t,
      y: Math.sin(t * 13) * .4 * RY,
      h: 2 + Math.abs(Math.sin(t * 5)) * 4,
      dx: (Math.sin(t * 31) > 0 ? 1 : -1) * (2 + 2 * Math.abs(Math.sin(t * 3)))
    };
    const gA = Math.max(0, 1 - (t - slip.t) / .16),
      fk = hovO * (.7 + .3 * Math.sin(t * 23) * Math.sin(t * 7.3)),
      br = (.75 + .25 * Math.sin(t * .9)) * (1 + .45 * hovO);
    gt.save();
    gt.beginPath();
    gt.ellipse(OX, OY, RX * .96, RY * .96, 0, 0, 6.2832);
    gt.clip();
    gt.globalCompositeOperation = 'lighter';
    for (const S of STR) for (let pass = 0; pass < (gA > 0 ? 3 : 1); pass++) {
      const col = pass === 0 ? S.col : pass === 1 ? '255,90,80' : '80,140,255',
        dp = pass === 0 ? 0 : (pass === 1 ? -1.2 : 1.2) * gA;
      gt.beginPath();
      for (let i = 0; i <= 96; i++) {
        const u = i / 96,
          x = OX + (u * 2 - 1) * RX * .7,
          env = Math.pow(Math.sin(Math.PI * u), 2.4);
        let y = 0;
        for (let j = 0; j < 3; j++) y += Math.sin(S.k[j] * u * 6.2832 - t * S.sp[j] * 2 + S.ph + j) * (j ? .45 / j : 1);
        y = OY + y * RY * S.amp * env * br * .55;
        let xx = x + dp;
        if (gA > 0 && Math.abs(y - OY - slip.y) < slip.h) xx += slip.dx * gA;
        i ? gt.lineTo(xx, y) : gt.moveTo(xx, y);
      }
      const g = gt.createLinearGradient(OX - RX * .7, 0, OX + RX * .7, 0);
      const a = Math.min(1, (pass ? .3 * gA : S.a) * (1 + 2.2 * fk)) * al;
      g.addColorStop(0, `rgba(${col},0)`);
      g.addColorStop(.3, `rgba(${col},${a})`);
      g.addColorStop(.7, `rgba(${col},${a})`);
      g.addColorStop(1, `rgba(${col},0)`);
      gt.strokeStyle = g;
      gt.lineWidth = S.w * (1 + .4 * hovO);
      gt.shadowColor = `rgba(${col},.8)`;
      gt.shadowBlur = pass ? 0 : 4;
      gt.stroke();
    }
    gt.restore();
  }
  let t0 = null,
    parts = null;
  let T_MF = .9;
  const T_FLY = 2.4;
  function spawn() {
    spawnFrom(window.__introPts);
    return;
  }
  function spawnFrom(pts) {
    let src = pts && pts.length ? pts : null;
    const hid = !src;
    if (!src) {
      src = [];
      for (let i = 0; i < 3000; i++) {
        const r = Math.pow(R(), 1.6) * 5,
          a = R() * 6.2832;
        src.push([FL[0] + Math.cos(a) * r, FL[1] + Math.sin(a) * r]);
      }
    }
    let x0 = 1e9,
      x1 = -1e9;
    for (const p of src) {
      if (p[0] < x0) x0 = p[0];
      if (p[0] > x1) x1 = p[0];
    }
    const n = Math.min(ph ? 2200 : 4200, targets.length);
    parts = [];
    const cols = ['225,236,250', '225,236,250', '140,222,240', '190,165,255', '255,205,140'];
    for (let i = 0; i < n; i++) {
      const a = src[Math.floor(R() * src.length)],
        b = targets[i % targets.length];
      parts.push({
        a: [a[0], a[1]],
        b,
        d: .08 + .32 * ((a[0] - x0) / Math.max(1, x1 - x0)) + .1 * R(),
        ang: (.7 + R() * .6) * (a[0] < cx ? -1 : 1),
        ci: 1 + Math.floor(R() * 4) * 0 + [0, 0, 1, 2, 3][Math.floor(R() * 5)],
        s: .7 + R() * .9,
        hid
      });
    }
  }
  function spawnOld() {
    const el = document.querySelector('#bl-ui .bl-mft');
    if (!el) return;
    const host = document.querySelector('#bl-ui .bl-mf');
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const x = c.getContext('2d');
    x.textBaseline = 'alphabetic';
    x.fillStyle = '#fff';
    const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let nd,
      box = [1e9, 1e9, -1e9, -1e9];
    while (nd = tw.nextNode()) {
      const cs = window.getComputedStyle(nd.parentElement);
      x.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
      x.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
      const txt = nd.textContent,
        re = /\S+/g;
      let m;
      while (m = re.exec(txt)) {
        const r = document.createRange();
        r.setStart(nd, m.index);
        r.setEnd(nd, m.index + m[0].length);
        const rc = r.getBoundingClientRect();
        if (!rc.width) continue;
        const fm = x.measureText(m[0]);
        const base = rc.top + (rc.height - (fm.fontBoundingBoxAscent + fm.fontBoundingBoxDescent)) / 2 + fm.fontBoundingBoxAscent;
        x.fillText(m[0], rc.left, base);
        box = [Math.min(box[0], rc.left), Math.min(box[1], rc.top), Math.max(box[2], rc.right), Math.max(box[3], rc.bottom)];
      }
    }
    const d = x.getImageData(0, 0, W, H).data,
      src = [];
    for (let y = Math.max(0, box[1] - 4 | 0); y < Math.min(H, box[3] + 4); y += 1) for (let xx = Math.max(0, box[0] - 4 | 0); xx < Math.min(W, box[2] + 4); xx += 1) if (d[(y * W + xx) * 4 + 3] > 140) src.push([xx, y]);
    for (let i = src.length - 1; i > 0; i--) {
      const j = Math.floor(R() * (i + 1));
      [src[i], src[j]] = [src[j], src[i]];
    }
    const n = Math.min(ph ? 2200 : 4200, targets.length, src.length || 1e9);
    parts = [];
    const cols = ['225,236,250', '225,236,250', '140,222,240', '190,165,255', '255,205,140'];
    for (let i = 0; i < n; i++) {
      const a = src.length ? src[i % src.length] : [cx, H / 2],
        b = targets[i % targets.length];
      parts.push({
        a,
        b,
        d: .08 + .32 * ((a[0] - box[0]) / Math.max(1, box[2] - box[0])) + .1 * R(),
        ang: (.7 + R() * .6) * (a[0] < cx ? -1 : 1),
        c: cols[Math.floor(R() * cols.length)],
        s: .7 + R() * .9
      });
    }
    if (host) {
      host.style.transition = 'opacity .6s';
      host.style.opacity = '0';
      window.setTimeout(() => {
        host.style.opacity = '';
        host.style.transition = '';
      }, 6000);
    }
  }
  const PB_COL = ['235,240,248', '225,236,250', '140,222,240', '190,165,255', '255,205,140'],
    PB_F = 6,
    PB_S = 3,
    PB_N = PB_COL.length * PB_F * PB_S;
  const PB_L = Array.from({
      length: PB_N
    }, () => []),
    PB_R = Array.from({
      length: PB_N
    }, () => []);
  function drawParts(u) {
    if (!parts) return;
    gt.save();
    gt.globalCompositeOperation = 'lighter';
    for (let i = 0; i < PB_N; i++) {
      PB_L[i].length = 0;
      PB_R[i].length = 0;
    }
    const ca = Math.cos,
      sa = Math.sin,
      pi = Math.PI;
    for (let i = 0; i < parts.length; i++) {
      const p = parts[i],
        sb = i % PB_S,
        v = Math.min(1, Math.max(0, (u - p.d) / (1 - .5)));
      if (v <= 0) {
        if (!p.hid) PB_R[(PB_F - 1) * PB_S + sb].push(p.a[0] - .6, p.a[1] - .6, 1.2);
        continue;
      }
      const e = v * v * (3 - 2 * v);
      const ax = p.a[0],
        ay = p.a[1],
        bx = p.b[0],
        by = p.b[1],
        mx = (ax + bx) / 2,
        my = (ay + by) / 2 - 40,
        w0 = Math.max(0, e - .05);
      const s1 = sa(pi * e) * p.ang,
        c1 = ca(s1),
        n1 = sa(s1),
        s0 = sa(pi * w0) * p.ang,
        c0 = ca(s0),
        n0 = sa(s0);
      const x1 = ax + (bx - ax) * e - mx,
        y1 = ay + (by - ay) * e - my,
        x0 = ax + (bx - ax) * w0 - mx,
        y0 = ay + (by - ay) * w0 - my;
      const qx = mx + x1 * c1 - y1 * n1,
        qy = my + x1 * n1 + y1 * c1,
        q0x = mx + x0 * c0 - y0 * n0,
        q0y = my + x0 * n0 + y0 * c0;
      const fade = (1 - ss(.85, 1, v) * .85) * (p.hid ? ss(0, .45, v) : 1);
      if (fade < .05) continue;
      const fi = Math.min(PB_F - 1, Math.floor(fade * PB_F)),
        ci = e < .15 ? 0 : p.ci,
        k = (ci * PB_F + fi) * PB_S + sb;
      PB_L[k].push(q0x, q0y, qx, qy);
      PB_R[k].push(qx - p.s / 2, qy - p.s / 2, p.s);
    }
    gt.lineWidth = .8;
    for (let k = 0; k < PB_N; k++) {
      const L = PB_L[k],
        Q = PB_R[k];
      if (!L.length && !Q.length) continue;
      const fi = Math.floor(k / PB_S) % PB_F,
        col = PB_COL[Math.floor(k / PB_S / PB_F)],
        fd = (fi + 1) / PB_F;
      if (L.length) {
        gt.strokeStyle = `rgba(${col},${.2 * fd})`;
        gt.beginPath();
        for (let i = 0; i < L.length; i += 4) {
          gt.moveTo(L[i], L[i + 1]);
          gt.lineTo(L[i + 2], L[i + 3]);
        }
        gt.stroke();
      }
      if (Q.length) {
        gt.fillStyle = `rgba(${col},${.85 * fd})`;
        gt.beginPath();
        for (let i = 0; i < Q.length; i += 3) gt.rect(Q[i], Q[i + 1], Q[i + 2], Q[i + 2]);
        gt.fill();
      }
    }
    gt.restore();
  }
  let pX = -1e4,
    pY = -1e4,
    hovO = 0,
    hovP = 0;
  window.addEventListener('pointermove', e => {
    pX = e.clientX;
    pY = e.clientY;
  }, {
    passive: true
  });
  window.addEventListener('pointerdown', e => {
    pX = e.clientX;
    pY = e.clientY;
  }, {
    passive: true
  });
  let seen = false,
    last = 0;
  function frame(now) {
    window.requestAnimationFrame(frame);
    const t = now / 1000;
    const S = window.__S;
    if (!S || !S.entered) {
      return;
    }
    ui.el.style.opacity = t0 === null && S.s < .5 ? 0 : 1;
    const an = S.s < .5 ? 0 : window.__SEA > .5 ? 2 : 1;
    if (an !== actNow) {
      actNow = an;
      ui.set({
        act: an
      });
    }
    if (window.__FL) {
      const mn = Math.min(W, H);
      FL = [W / 2 + window.__FL[0] * mn, H / 2 - window.__FL[1] * mn];
    }
    const vis = 1 - ss(.03, .3, Math.abs(S.s));
    cf.style.opacity = vis;
    ct.style.opacity = vis;
    cf.style.visibility = ct.style.visibility = vis <= .001 ? 'hidden' : '';
    if (vis <= 0.001) {
      tx.style.opacity = 0;
      return;
    }
    if (t0 === null && S.s < .05 && t - S.morphStart > 1.4) {
      t0 = t;
      ui.enter();
    }
    const KF = new URLSearchParams(window.location.search).get('ik');
    const k = t0 === null ? -1 : KF != null ? +KF : t - t0;
    drawFog(t, t0 === null ? 0 : ss(0, 4, k));
    if (OG) {
      const dx = (pX - OG.x) / (OG.rx * 1.5),
        dy = (pY - OG.y) / (OG.ry * 1.4);
      hovO += ((dx * dx + dy * dy < 1 ? 1 : 0) - hovO) * .12;
    }
    {
      const pr = document.querySelector('#bl-ui .bl-prompt');
      if (pr) {
        const r = pr.getBoundingClientRect();
        const inP = pX > r.left - 14 && pX < r.right + 14 && pY > r.top - 14 && pY < r.bottom + 14 ? 1 : 0;
        hovP += (inP - hovP) * .12;
        window.__pAmp = 1 + 1.1 * hovP;
        pr.style.filter = hovP > .02 ? `brightness(${1 + .9 * hovP}) drop-shadow(0 0 ${6 * hovP}px rgba(200,230,255,.8))` : '';
        if (hovP > .02) pr.style.opacity = (.72 + .28 * hovP).toFixed(2);
      }
    }
    gt.clearRect(0, 0, W, H);
    if (k < 0) return;
    if (k > T_MF && !parts && !seen) spawn();
    const flyU = (k - T_MF) / T_FLY;
    if (parts && !seen) {
      drawParts(flyU);
      if (flyU > 1.15) {
        parts = null;
        seen = true;
      }
    }
    const nameA = seen ? 1 : ss(.55, 1.05, flyU);
    if (nameA > 0) {
      gt.globalAlpha = .75 * nameA;
      gt.drawImage(nameCv.cv, nameBox.x, nameBox.y, nameCv.w, nameCv.h);
      gt.globalAlpha = 1;
      if (hovO > .01 && OG) {
        const fk = .75 + .25 * Math.sin(t * 19) * Math.sin(t * 6.1);
        gt.save();
        gt.beginPath();
        gt.ellipse(OG.x, OG.y, OG.rx * 1.75, OG.ry * 1.6, 0, 0, 6.2832);
        gt.clip();
        gt.globalCompositeOperation = 'lighter';
        gt.globalAlpha = .55 * hovO * fk * nameA;
        gt.drawImage(nameCv.cv, nameBox.x, nameBox.y, nameCv.w, nameCv.h);
        gt.filter = `blur(${6}px)`;
        gt.globalAlpha = .4 * hovO * fk * nameA;
        gt.drawImage(nameCv.cv, nameBox.x, nameBox.y, nameCv.w, nameCv.h);
        gt.restore();
      }
      drawO(t, nameA);
    }
    tx.style.opacity = seen || flyU > .8 ? vis : 0;
    if (seen && !crT) crT = window.setTimeout(() => CR.classList.add('on'), 1500);
  }
  if (seen && !window.__pShown) {
    window.__pShown = 1;
    ui.showPrompt();
  }
  let lastW = window.innerWidth,
    lastH = window.innerHeight;
  window.addEventListener('resize', () => {
    const same = window.innerWidth === lastW && Math.abs(window.innerHeight - lastH) < 160 && window.matchMedia('(pointer: coarse)').matches;
    if (same) return;
    lastW = window.innerWidth;
    lastH = window.innerHeight;
    layout();
    parts = null;
  });
  document.fonts.load(`400 40px Cinzel`).then(() => document.fonts.load('400 16px "Cormorant Garamond"')).then(() => {
    layout();
    window.requestAnimationFrame(frame);
  });
})();
;
(() => {
  const css = document.createElement('style');
  css.textContent = `
#barL,#barR,#meta,#rail,#nmc,#band,#cap,#capTop,#viewer,#closeBtn,#scrim,#modeT,#pvWrap{display:none!important}
#mc{position:absolute;left:var(--bl-safe-x);bottom:var(--bl-safe-b);width:min(380px,29vw);display:grid;gap:16px;pointer-events:none}
#mc .ttl{font-family:'Antonio',sans-serif;font-weight:200;font-size:clamp(52px,5.4vw,80px);line-height:1;letter-spacing:.32em;margin-right:-.32em;color:#f2f6fa;text-shadow:0 0 18px rgba(143,219,232,.5),0 0 2px #fff}
#mc .rl,#sc .rl{font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:11px;letter-spacing:.15em;text-transform:uppercase;color:rgba(233,237,243,.7);line-height:1.6}
#mc .bl-awards{margin-top:6px}
#mc .vw,#sc .dv{justify-self:start;margin-top:8px;pointer-events:auto;text-decoration:none;font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:#e9edf3;padding:12px 20px;border:1px solid rgba(233,237,243,.3);border-radius:12px;background:rgba(8,10,14,.28);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);display:flex;align-items:center;gap:10px;transition:border-color .3s}
#mc .vw:hover,#sc .dv:hover{border-color:rgba(233,237,243,.75)}
#mc .vw svg,#sc .dv svg{width:10px;height:10px}
#mc .ttl,#mc .rl,#mc .bl-awards .tx,#mc .bl-kicker{text-shadow:0 0 10px #000,0 0 22px rgba(0,0,0,.85),0 1px 2px #000}
#mc::before,#sc::before{content:"";position:absolute;z-index:-1;left:-90px;right:-120px;top:-70px;bottom:-60px;background:radial-gradient(closest-side,rgba(2,3,6,.62),rgba(2,3,6,.35) 60%,rgba(2,3,6,0));pointer-events:none}
#mt,#st{display:none}
#sc{position:absolute;left:var(--bl-safe-x);bottom:var(--bl-safe-b);width:min(440px,34vw);display:grid;gap:14px;pointer-events:none}
#sc .bl-kicker{font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:11px;letter-spacing:.2em;color:rgba(233,237,243,.55)}
#sc .ttl{font-family:'Antonio','GAON Event Serif',sans-serif;font-weight:200;font-size:clamp(44px,4.4vw,68px);line-height:1.08;letter-spacing:.26em;margin-right:-.26em;color:#f2f6fa;text-shadow:0 0 18px rgba(143,219,232,.5),0 0 2px #fff}
#sc .ttl.ko{font-family:'GAON Event Serif',serif;font-weight:300;letter-spacing:.18em;font-size:clamp(36px,3.4vw,52px)}
#sc .nt{font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:11px;letter-spacing:.12em;color:rgba(233,237,243,.55);line-height:1.7;display:flex;gap:10px;align-items:baseline}
#sc .nt i{font-style:normal;color:#ffe9b0;text-shadow:0 0 8px rgba(255,220,150,.6)}
#sc .ttl,#sc .rl,#sc .nt,#sc .bl-count,#sc .bl-kicker{text-shadow:0 0 10px #000,0 0 22px rgba(0,0,0,.85),0 1px 2px #000}
#sc::before{left:-110px;right:-140px;top:-80px;bottom:-70px}
html.bl-ph #bl-ui .bl-prompt{white-space:normal;width:min(330px,86vw);line-height:1.7}
#mc,#mt,#sc,#st{transition:opacity 1.4s ease;opacity:0;pointer-events:none!important}
#mc.on,#mt.on,#sc.on,#st.on{opacity:1}
#mc.on .vw,#sc.on .dv{pointer-events:auto}
/* a hidden scene's button never catches a click meant for the scene on screen (MOLD's View work sat under the sea's link) */
#mc:not(.on) .vw,#sc:not(.on) .dv,#mc.out .vw,#sc.out .dv{pointer-events:none!important}
#bl-ui.view #mc,#bl-ui.view #mt,#bl-ui.menu #mc,#bl-ui.menu #mt,#bl-ui.mf #mc,#bl-ui.mf #mt,
#bl-ui.view #sc,#bl-ui.view #st,#bl-ui.menu #sc,#bl-ui.menu #st,#bl-ui.mf #sc,#bl-ui.mf #st{opacity:0!important}
#bl-ui.view .vw,#bl-ui.mf .vw,#bl-ui.view .dv,#bl-ui.mf .dv{pointer-events:none!important}
html.bl-ph #mc{bottom:calc(var(--bl-safe-b) + 26px);width:auto;right:var(--bl-safe-x);gap:12px}
html.bl-ph #mc .ttl{font-size:44px;letter-spacing:.24em;margin-right:-.24em}
html.bl-ph #mc .rl,html.bl-ph #sc .rl{font-size:9.5px}
html.bl-ph #mc .aw{display:none}
html.bl-ph #mt{display:block;position:absolute;left:var(--bl-safe-x);right:var(--bl-safe-x);top:calc(86px + env(safe-area-inset-top,0px))}
html.bl-ph #mt .bl-awards .tx{text-shadow:0 0 10px #000,0 1px 2px #000}
html.bl-ph #sc{width:auto;right:var(--bl-safe-x);gap:11px;bottom:calc(var(--bl-safe-b) + 26px)}
html.bl-ph #sc .ttl{font-size:40px;letter-spacing:.2em;margin-right:-.2em}
html.bl-ph #sc .ttl.ko{font-size:34px}
html.bl-ph #sc .nt{display:none}
@media (max-height:640px){html.bl-ph #mc .bl-kicker,html.bl-ph #sc .bl-kicker{display:none}html.bl-ph #mc,html.bl-ph #sc{bottom:calc(var(--bl-safe-b) + 6px)}}/* se_mold.py */
html.bl-ph #st{display:flex;position:absolute;left:var(--bl-safe-x);right:var(--bl-safe-x);top:calc(86px + env(safe-area-inset-top,0px));font-family:'JetBrains Mono','GAON Event Sans',monospace;font-weight:300;font-size:10px;letter-spacing:.12em;color:rgba(233,237,243,.62);line-height:1.7;gap:10px;align-items:baseline;text-shadow:0 0 10px #000,0 1px 2px #000}
html.bl-ph #st i{font-style:normal;color:#ffe9b0}
html.bl-ph #st::before{content:"";position:absolute;z-index:-1;left:calc(-1 * var(--bl-safe-x));right:calc(-1 * var(--bl-safe-x));top:-90px;bottom:-60px;background:linear-gradient(180deg,rgba(2,3,6,.85),rgba(2,3,6,.66) 55%,rgba(2,3,6,0));pointer-events:none}
#mc::before,#sc::before,html.bl-ph #st::before{opacity:0;transition:opacity 1.8s ease}
#mc.sh::before,#sc.sh::before,html.bl-ph #st.sh::before{opacity:1}
#mc,#mt,#sc,#st{transition:opacity 1.4s ease,filter 1.4s ease}
#mc.out,#mt.out,#sc.out,#st.out{opacity:0!important;filter:blur(8px);transition:opacity .7s ease,filter .7s ease}
`;
  document.head.appendChild(css);
  const MOLD = window.GaonEvent.content.eye();
  const SEA = window.GaonEvent.content.sea();
  const OUT = '<svg viewBox="0 0 10 10"><path d="M2 8L8 2M3.5 2H8v4.5" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>';
  const post = m => {
    try {
      window.parent.postMessage(Object.assign({
        bl: 1
      }, m), '*');
    } catch (e) {}
  };
  (function boot() {
    const ui = window.__ui,
      S = window.__S;
    if (!ui || !S) {
      window.requestAnimationFrame(boot);
      return;
    }
    const ko = () => ui.lang === 'ko';
    const mk = id => {
      const d = document.createElement('div');
      d.id = id;
      d.className = 'bl-scene-text';
      ui.el.append(d);
      return d;
    };
    const mc = mk('mc'),
      mt = mk('mt'),
      sc = mk('sc'),
      st = mk('st');
    const actName = a => {
      const A = window.BoliUI.ACTS[a];
      return ko() ? A.ko : A.k;
    };
    function draw() {
      const Z = ko();
      mc.innerHTML = `<span class="bl-kicker">${actName(1)}</span><div class="ttl">${MOLD.title}</div><div class="rl">${Z ? MOLD.roleKo : MOLD.role}</div>
   <div class="aw">${ui.awards(MOLD.awards)}</div>
   <button class="vw"><svg viewBox="0 0 10 10"><path d="M1 0l9 5-9 5z" fill="currentColor"/></svg>${Z ? "견줘 듣기" : "Compare"}</button>`;
      mt.innerHTML = ui.awards(MOLD.awards);
      sc.innerHTML = `<span class="bl-kicker">${actName(2)}</span>${ui.count(SEA.i, SEA.n)}<div class="ttl${Z ? ' ko' : ''}">${Z ? SEA.titleKo : SEA.title}</div><div class="rl">${Z ? SEA.roleKo : SEA.role}</div>
   <div class="nt"><i>★</i><span>${Z ? SEA.noteKo : SEA.note}</span></div>
   <button type="button" class="dv"><svg viewBox="0 0 10 10"><path d="M1 0l9 5-9 5z" fill="currentColor"/></svg>${Z ? SEA.goKo : SEA.go}</button>`;
      st.innerHTML = `<i>★</i><span>${Z ? SEA.noteKo : SEA.note}</span>`;
    }
    // 보이지 않는 동안에는 안의 단추에 초점이 가지 않게 합니다.
    [mc, mt, sc, st].forEach(d => {
      d.inert = true;
      new MutationObserver(() => {
        const off = !d.classList.contains('on');
        if (d.inert !== off) d.inert = off;
      }).observe(d, { attributes: true, attributeFilter: ['class'] });
    });
    sc.addEventListener('click', e => {
      if (!e.target.closest('.dv')) return;
      e.stopPropagation();
      window.GaonEvent.compare(SEA.track);
    });
    mc.addEventListener('click', e => {
      if (e.target.closest('.vw')) {
        e.stopPropagation();
        window.GaonEvent.compare(MOLD.track);
      }
    });
    draw();
    let lastZ = ko();
    window.setInterval(() => {
      if (ko() !== lastZ) {
        lastZ = ko();
        draw();
      }
    }, 400);
    let settled = -1,
      mfSeen = false,
      arriveT = 0,
      lastEdge = 0,
      quick = false,
      leaving = false,
      shT = 0;
    const edge = d => {
      const n = window.performance.now();
      if (n - lastEdge < 900) return;
      lastEdge = n;
      post({
        edge: d
      });
    };
    window.__seg = {
      boot() {
        if (S.entered) return true;
        if (!S.ready) return false;
        window.__t.enter(false);
        S.morphStart -= 2.8;
        S.load = 1;
        return true;
      },
      start() {
        leaving = false;
        window.__warp = 1;
        S.s = -.75;
        S.goal = 0;
        S.vel = 0;
        window.setTimeout(() => {
          window.__warp = 0;
        }, 3500);
        if (window.__pShown) {
          ui.set({
            act: 0,
            prompt: 'start'
          });
          ui.enter();
        }
      },
      end() {
        window.__TT = 1;
        S.s = 2;
        S.goal = null;
        S.vel = 0;
        quick = true;
        leaving = false;
        window.setTimeout(() => {
          window.__TT = null;
        }, 400);
      },
      leave() {
        leaving = true;
      },
      go(a) {
        leaving = false;
        S.goal = Math.max(0, Math.min(2, a));
        S.vel = 0;
      },
      warpOut() {
        leaving = false;
        window.__warp = 1;
        S.goal = -.75;
        S.vel = 0;
      }
    };
    function loop() {
      window.requestAnimationFrame(loop);
      if (!S.entered) return;
      if (S.goal != null && S.goal > 2) {
        S.goal = 2;
        edge(1);
      }
      if (S.goal != null && S.goal < 0 && !window.__warp) {
        S.goal = 0;
        edge(-1);
      }
      if (S.s > 2) {
        S.s = 2;
        if (S.vel > 0) S.vel = 0;
      }
      if (S.s < 0 && !window.__warp) {
        S.s = 0;
        if (S.vel < 0) S.vel = 0;
      }
      window.__rp = Math.max(0, Math.min(2, S.s)) / 2;
      const r = Math.round(S.s),
        here = S.goal == null && Math.abs(S.s - r) < .012 ? r : -1;
      if (here !== settled) {
        settled = here;
        if (here === 1 || here === 2) {
          ui.set({
            act: here,
            prompt: 'one'
          });
          ui.enter();
          mfSeen = false;
          arriveT = window.performance.now();
        } else if (here === 0) ui.set({
          prompt: 'start'
        });
      }
      const mf = ui.el.classList.contains('mf');
      if (mf) mfSeen = true;
      const wait = settled === 2 && !quick ? 2900 : 500,
        el = window.performance.now() - arriveT;
      const ready = !leaving && el > wait;
      const m = settled === 1 && ready,
        s = settled === 2 && ready,
        sh = ready && el > wait + 1300;
      if (settled !== 2) quick = false;
      mc.classList.toggle('on', m);
      mt.classList.toggle('on', m);
      sc.classList.toggle('on', s);
      st.classList.toggle('on', s);
      [mc, sc, st].forEach(e => e.classList.toggle('sh', sh));
      [mc, mt, sc, st].forEach(e => e.classList.toggle('out', leaving));
    }
    loop();
  })();
})();
  },
});
