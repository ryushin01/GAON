GaonEvent.page("F/index", {
  uses: [],
  flip: true,
  lang: "ko",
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


:root{--fg:#e9e4dc;--dim:rgba(233,228,220,.55);--bg:#000;--chip:rgba(255,255,255,.06);--chipon:rgba(255,255,255,.88);--line:rgba(255,255,255,.18);--ink:#000;color-scheme:dark}
html,body{margin:0;height:100%;background:var(--bg);overflow:hidden;color:var(--fg);font-family:Inter,system-ui,sans-serif}
canvas{position:fixed;inset:0;width:100%;height:100%;display:block}
#ui{position:fixed;top:calc(14px + env(safe-area-inset-top,0px));right:max(16px,env(safe-area-inset-right,0px));display:flex;gap:6px;z-index:5;flex-wrap:wrap;justify-content:flex-end}
#ui button{font:500 12px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.06em;color:var(--fg);background:var(--chip);border:1px solid var(--line);border-radius:999px;padding:7px 13px;cursor:pointer;backdrop-filter:blur(6px)}
#ui button.on{background:var(--chipon);color:var(--ink)}
#ui button:focus-visible{outline:2px solid var(--fg);outline-offset:2px}
#hint{position:fixed;left:0;right:0;bottom:calc(18px + env(safe-area-inset-bottom,0px));text-align:center;font:500 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.14em;color:var(--dim);z-index:3;transition:opacity .8s;pointer-events:none;padding-inline:16px}
@media (orientation:portrait){#ui{display:none}}
#lang{position:fixed;z-index:5;top:calc(14px + env(safe-area-inset-top,0px));right:max(78px,env(safe-area-inset-right,0px));font:500 12px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.06em;color:var(--fg);background:var(--chip);border:1px solid var(--line);border-radius:999px;padding:7px 12px;cursor:pointer;backdrop-filter:blur(6px)}
@media (orientation:portrait){#lang{right:16px}}
html[lang=ko] #info,html[lang=ko] #ext,html[lang=ko] #player{font-family:"GAON Event Sans",Inter,system-ui,sans-serif}html[lang=ko] #info .role,html[lang=ko] #info .aw{letter-spacing:.12em}html[lang=ko] #info h2{letter-spacing:.02em}
#pv{position:fixed;inset:0;z-index:4;background:#0b0b0c;display:none;place-items:center}
#pv.on{display:grid}
#pv iframe{width:390px;height:844px;border:0;border-radius:36px;box-shadow:0 0 0 10px #1c1c1e,0 0 0 11px #3a3a3c,0 30px 80px rgba(0,0,0,.6);transform-origin:center;background:#000}
#info{position:fixed;z-index:3;left:calc(50% + 23vh);right:max(24px,4vw);top:50%;transform:translateY(-50%);max-width:440px;opacity:0;pointer-events:none;transition:opacity .3s;color:var(--fg)}
#info.on{opacity:1;pointer-events:auto;transition:opacity .7s .15s}
#info .x{position:absolute;top:-52px;right:0;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.04);cursor:pointer;padding:0;backdrop-filter:blur(8px);transition:background .25s,border-color .25s,transform .25s}
#info .x::before,#info .x::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:1.3px;background:#fff;border-radius:1px}
#info .x::before{transform:translate(-50%,-50%) rotate(45deg)}#info .x::after{transform:translate(-50%,-50%) rotate(-45deg)}
#info .x:hover{background:rgba(255,255,255,.14);border-color:#fff;transform:rotate(90deg)}
#info .x:focus-visible{outline:2px solid #fff;outline-offset:3px}
#info button.x{position:relative;top:auto;right:auto;float:right;margin:0 0 10px 14px}
#info::before{content:"";position:absolute;inset:-60px -40px;z-index:-1;background:radial-gradient(closest-side,rgba(0,0,0,.6),rgba(0,0,0,.35) 60%,transparent)}
#info .role{font:600 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.32em;color:#f2c879;text-shadow:0 0 12px rgba(242,180,90,.6)}
#info h2{font:700 clamp(34px,4.4vw,58px)/.95 "Big Shoulders Display","GAON Event Sans",Impact,sans-serif;letter-spacing:.03em;margin:.35em 0 .25em;text-shadow:0 0 18px rgba(255,240,210,.35)}
#info .aw{font:600 12px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.12em;color:#f2c879;margin-bottom:1.1em;line-height:1.6}
#info p{font:500 14px/1.65 Inter, "GAON Event Sans",system-ui,sans-serif;color:var(--dim);margin:0 0 .8em}
#info .meta{font:500 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.14em;color:var(--dim);border-top:1px solid var(--line);padding-top:.9em;margin-top:1.1em}
#info ul{list-style:none;margin:.2em 0 .9em;padding:0}#info li{font:500 12px/1.5 Inter, "GAON Event Sans",system-ui,sans-serif;color:var(--dim);padding:.28em 0 .28em 14px;position:relative}
#info li::before{content:"";position:absolute;left:0;top:.95em;width:5px;height:1px;background:#f2c879}#info li.etc{color:#f2c879;letter-spacing:.14em}#info li.etc::before{display:none}
#info .bt{display:flex;flex-wrap:wrap;gap:10px;margin:1em 0 .2em}
#info .go{font:600 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.22em;color:#1a1206;background:linear-gradient(#f6d79a,#e2ad5c);border:0;border-radius:22px;padding:12px 20px;cursor:pointer;box-shadow:0 0 18px rgba(242,180,90,.35)}
#info .go.ln{background:transparent;color:#f2c879;border:1px solid rgba(242,200,121,.6);box-shadow:none}
#info .go:hover{filter:brightness(1.08)}#info .go:focus-visible{outline:2px solid #fff;outline-offset:3px}
#player,#ext{position:fixed;inset:0;z-index:6;display:grid;place-items:center;opacity:0;pointer-events:none;transition:opacity .45s;background:rgba(4,4,6,.62);backdrop-filter:blur(18px) brightness(.6);-webkit-backdrop-filter:blur(18px) brightness(.6);padding:16px}
#player.on,#ext.on{opacity:1;pointer-events:auto}
#player,#ext{visibility:hidden;transition:opacity .45s,visibility 0s .45s}#player.on,#ext.on{visibility:visible;transition:opacity .45s}
#player .box{position:relative;width:min(1100px,100%,calc((100vh - 140px)*16/9))}
#player .fr{aspect-ratio:16/9;background:#000;border-radius:10px;overflow:hidden;box-shadow:0 30px 90px rgba(0,0,0,.7),0 0 0 1px rgba(242,200,121,.18)}
#player iframe,#player video{width:100%;height:100%;border:0;display:block;object-fit:cover;background:#000}
#player .fr{position:relative}#player video.crop{transform:scale(1.28);transform-origin:50% 0}#player.lp .alt{display:none}#player .full{position:absolute;left:50%;bottom:22px;transform:translateX(-50%);font:600 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.2em;color:#1a1206;background:linear-gradient(#f6d79a,#e2ad5c);border:0;border-radius:22px;padding:12px 20px;cursor:pointer;white-space:nowrap;box-shadow:0 0 24px rgba(0,0,0,.5)}
@media (max-width:600px){#player .full{font-size:9.5px;letter-spacing:.12em;padding:10px 14px}}
#player .px{position:absolute;top:-46px;right:0;width:32px;height:32px;border-radius:50%;border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.04);cursor:pointer}
#player .px::before,#player .px::after{content:"";position:absolute;left:50%;top:50%;width:12px;height:1.5px;background:#fff}
#player .px::before{transform:translate(-50%,-50%) rotate(45deg)}#player .px::after{transform:translate(-50%,-50%) rotate(-45deg)}
#player .alt{margin-top:14px;background:none;border:0;color:#f2c879;font:600 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.2em;cursor:pointer;padding:6px 0}
#ext{z-index:7}#ext .card{max-width:420px;width:100%;background:rgba(20,18,16,.92);border:1px solid rgba(242,200,121,.3);border-radius:14px;padding:26px 24px;color:var(--fg);box-shadow:0 30px 80px rgba(0,0,0,.6)}
#ext .t{font:500 15px/1.5 Inter, "GAON Event Sans",system-ui,sans-serif}#ext .u{font:500 12px/1.5 Inter, "GAON Event Sans",system-ui,sans-serif;color:var(--dim);margin:.6em 0 1.4em;word-break:break-all}
#ext .row{display:flex;gap:10px;justify-content:flex-end}#ext button{font:600 11px Inter, "GAON Event Sans",system-ui,sans-serif;letter-spacing:.2em;border-radius:20px;padding:11px 18px;cursor:pointer;border:1px solid rgba(255,255,255,.3);background:none;color:var(--fg)}
#ext .ok{background:linear-gradient(#f6d79a,#e2ad5c);color:#1a1206;border:0}
@media (orientation:portrait){#info{left:16px;right:16px;top:calc(36vh + 8px);transform:none;max-width:none;max-height:calc(64vh - 24px);overflow-y:auto;padding:16px 16px 8px;background:rgba(8,7,6,.74);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);border-radius:14px}#info h2{font-size:38px}#info p{font-size:13px}#info .x{position:absolute;top:10px;right:10px;width:30px;height:30px}#info .x::before,#info .x::after{width:11px}#info .role{padding-right:40px}#info li{font-size:11.5px}}
`,
  html: `<canvas id="c"></canvas>
<div id="ui"><button id="pvb"></button></div>
<div id="pv"><v-frame id="pvf" title=""></v-frame></div>
<aside id="info" aria-live="polite"></aside>
<div id="player" role="dialog" aria-label="Video"><div class="box"><button class="px" aria-label="Close"></button><div class="fr"></div><button class="alt"></button></div></div>
<div id="ext" role="dialog" aria-label="External link"><div class="card"><div class="t"></div><div class="u"></div><div class="row"><button class="no"></button><button class="ok"></button></div></div></div>
<div id="hint">SCROLL TO ATTUNE</div><button id="lang" aria-label="Language"></button>`,
  run(window, document) {
const WORKS = window.GaonEvent.content.signs();
const VM = id => ({
    kind: 'vimeo',
    id
  }),
  YT = id => ({
    kind: 'yt',
    id
  });
const NOTES = window.GaonEvent.content.notes();
const LANG = (() => {
  const q = new URLSearchParams(window.location.search).get('lang');
  if (q === 'ko' || q === 'en') return q;
  try {
    const m = window.window.GaonEvent.lang;
    if (m) return m;
  } catch (e) {}
  try {
    const c = /(?:^|; )bl_cc=([A-Z]{2})/.exec(document.cookie);
    if (c) return /^KR$/.test(c[1]) ? 'ko' : 'en';
  } catch (e) {}
  const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  return /^ko/i.test(navigator.language || '') || /Seoul/.test(tz) ? 'ko' : 'en';
})();
const T = (en, ko) => LANG === 'ko' ? ko : en;
const info = document.getElementById('info');
const CN_WATCH = {};
function fillInfo(k) {
  const w = WORKS[k],
    n = NOTES[k];
  info.dataset.k = k;
  const li = n.list ? `<ul>${n.list.map(t => `<li>${t}</li>`).join('')}${n.etc ? `<li class="etc">${T("etc.", "등")}</li>` : ''}</ul>` : '';
  const bt = (n.watch ? `<button class="go" data-w="${k}">&#9654;&nbsp; ${T("COMPARE", "견줘 듣기")}</button>` : '') + (CN_WATCH[k] ? `<button class="go ln" data-c="${k}">${T("", "")} &#8599;</button>` : '') + (n.ext ? `<button class="go ln" data-e="${k}">${n.ext.label} &#8599;</button>` : '');
  info.innerHTML = `<button class="x" aria-label=""></button><div class="role">${n.role}</div><h2>${w.t}</h2><div class="aw">${n.aw}</div><p>${n.p}</p>${li}${bt ? `<div class="bt">${bt}</div>` : ''}<div class="meta">${n.meta}</div>`;
}
const player = document.getElementById('player'),
  extd = document.getElementById('ext');
const modalOn = () => document.body.classList.contains('modal');
const EMBED = true;
function openPlayer(k) {
  window.GaonEvent.compare(NOTES[k].watch);
}
function closePlayer() {
  player.classList.remove('on');
  player.querySelector('.fr').innerHTML = '';
  document.body.classList.remove('modal');
  if (active >= 0) vids[active].play().catch(() => {});
}
function askExt(href) {
  extd.querySelector('.t').textContent = T("", "");
  extd.querySelector('.no').textContent = T("CANCEL", "취소");
  extd.querySelector('.ok').textContent = T("CONTINUE ↗", "계속 ↗");
  extd.dataset.href = href;
  extd.querySelector('.u').textContent = href.replace(/^https?:\/\//, '').replace(/\/$/, '');
  document.body.classList.add('modal');
  extd.classList.add('on');
}
function closeExt() {
  extd.classList.remove('on');
  if (!player.classList.contains('on')) document.body.classList.remove('modal');
}
document.addEventListener('click', e => {
  const w = e.target.closest('[data-w]');
  if (w) {
    e.stopPropagation();
    openPlayer(+w.dataset.w);
    return;
  }
  const cn = e.target.closest('[data-c]');
  if (cn) {
    e.stopPropagation();
    askExt(CN_WATCH[+cn.dataset.c]);
    return;
  }
  const x = e.target.closest('[data-e]');
  if (x) {
    e.stopPropagation();
    askExt(NOTES[+x.dataset.e].ext.href);
    return;
  }
  const al = e.target.closest('#player .alt,#player .full');
  if (al) {
    e.stopPropagation();
    askExt(al.dataset.href);
    return;
  }
  if (e.target.closest('#player .px') || e.target === player) {
    e.stopPropagation();
    closePlayer();
    return;
  }
  if (e.target.closest('#ext .ok')) {
    e.stopPropagation();
    window.open(extd.dataset.href, '_blank', 'noopener');
    closeExt();
    return;
  }
  if (e.target.closest('#ext .no') || e.target === extd) {
    e.stopPropagation();
    closeExt();
    return;
  }
}, true);
document.getElementById('hint').textContent = T("SCROLL TO THE NEXT LIGHT", "굴려서 다음 불빛으로");
{
  const lb = document.getElementById('lang');
  lb.textContent = LANG === 'ko' ? 'EN' : '';
  lb.onclick = e => {
    e.stopPropagation();
    try {
      window.window.GaonEvent.lang = LANG === 'ko' ? 'en' : 'ko';
    } catch (_) {}
    const u = new URL(window.location.href);
    u.searchParams.delete('lang');
    window.location.href = u.href;
  };
}
const cv = document.getElementById('c');
const VIDF = (q => !q.has('rec') && (q.has('vid') || (() => {
  try {
    return false;
  } catch (e) {
    return false;
  }
})()))(new URLSearchParams(window.location.search));
function fakeGL() {
  const C = {},
    num = n => C[n] || (C[n] = Object.keys(C).length + 1),
    o = () => ({});
  const R = {
    getUniformLocation: o,
    getAttribLocation: () => 0,
    getShaderParameter: () => true,
    getProgramParameter: () => true,
    getShaderInfoLog: () => '',
    getProgramInfoLog: () => '',
    getExtension: () => null,
    getParameter: () => 4096,
    isContextLost: () => false,
    checkFramebufferStatus: () => num('FRAMEBUFFER_COMPLETE'),
    getError: () => 0,
    canvas: cv,
    drawingBufferWidth: 1,
    drawingBufferHeight: 1,
    createShader: o,
    createProgram: o,
    createTexture: o,
    createBuffer: o,
    createFramebuffer: o,
    createRenderbuffer: o,
    createVertexArray: o,
    getContextAttributes: o
  };
  return new Proxy({}, {
    get: (t, p) => p in R ? R[p] : typeof p === 'string' && /^[A-Z0-9_]+$/.test(p) ? num(p) : () => {}
  });
}
const gl = VIDF ? fakeGL() : cv.getContext('webgl2', {
  antialias: false,
  alpha: false,
  preserveDrawingBuffer: /[?&]rec\b/.test(window.location.search)
});
const FV = VIDF ? (() => {
  cv.style.display = 'none';
  const box = document.createElement('div');
  box.id = 'fvid';
  box.style.cssText = 'position:fixed;inset:0;z-index:0;background:#000;pointer-events:none;overflow:hidden';
  document.body.prepend(box);
  const dim = document.createElement('i');
  dim.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;z-index:100000';
  box.appendChild(dim);
  const mk = () => {
    const v = document.createElement('video');
    v.muted = true;
    v.playsInline = true;
    v.setAttribute('playsinline', '');
    v.preload = 'auto';
    v.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0';
    box.appendChild(v);
    return v;
  };
  const VA = mk(),
    VB = mk(),
    VT = mk();
  let z = 1,
    front = VA,
    back = VB,
    state = '',
    busyLoop = false;
  const ASP = () => {
    const r = window.innerWidth / window.innerHeight;
    return r < .6 ? 'port' : r < 1 ? 'tabp' : r < 1.55 ? 'tabl' : 'land';
  };
  const src = n => '../T/film/' + n + '_' + ASP() + (LANG === 'en' ? '_en' : '') + '.mp4';
  const load = (v, n, rate) => {
    if (v.__n !== n) {
      v.__n = n;
      v.src = src(n);
    }
    try {
      v.currentTime = 0;
    } catch (e) {}
    v.playbackRate = rate || 1;
    const p = v.play();
    p && p.catch(() => {});
  };
  const over = (v, ms, done, maxW, skip) => {
    v.style.zIndex = ++z;
    v.style.transition = 'none';
    v.style.opacity = 0;
    let gone = false;
    const go = () => {
      if (gone) return;
      gone = true;
      v.style.transition = 'opacity ' + ms + 'ms linear';
      v.style.opacity = 1;
      window.setTimeout(() => {
        [VA, VB, VT].forEach(x => {
          if (x !== v) {
            x.style.transition = 'none';
            x.style.opacity = 0;
            if (x !== VT) x.pause();
          }
        });
        done && done(true);
      }, ms + 30);
    };
    const t0 = window.performance.now();
    if (v.requestVideoFrameCallback) try {
      v.requestVideoFrameCallback(() => window.requestAnimationFrame(go));
    } catch (e) {}
    const wt = () => {
      if (gone) return;
      if (v.readyState >= 3 && v.currentTime > .04) {
        window.requestAnimationFrame(go);
        return;
      }
      if (window.performance.now() - t0 > (maxW || 3000)) {
        if (skip) {
          gone = true;
          v.style.zIndex = 1;
          done && done(false);
        } else go();
        return;
      }
      window.requestAnimationFrame(wt);
    };
    window.requestAnimationFrame(wt);
  };
  const rest = (k, ms) => {
    const b = back;
    back = front;
    front = b;
    load(front, 'r' + k);
    over(front, ms, () => {
      const nx = 't' + k + (k + 1);
      if (!tr && k + 1 < ORDER.length && VT.__n !== nx) {
        VT.__n = nx;
        VT.src = src(nx);
        VT.preload = 'auto';
      }
    }, 9000);
  };
  Object.defineProperty(window, '__visReady', {
    get: () => front.readyState >= 2,
    configurable: true
  });
  return {
    sync() {
      {
        const fo = focus >= 0 ? st[focus].f : 0;
        dim.style.opacity = (fo * .5).toFixed(3);
        box.style.transform = !mob() && fo > .001 ? 'translateX(' + (-fo * 8).toFixed(2) + 'vw) scale(' + (1 + fo * .18).toFixed(3) + ')' : '';
      }
      const want = tr ? 't' + Math.min(tr.from, tr.to) + Math.max(tr.from, tr.to) + (tr.to < tr.from ? 'r' : '') : 'r' + cur;
      if (want !== state) {
        const was = state;
        state = want;
        if (tr) {
          load(VT, want, 1 / (tr.fk || 1));
          over(VT, 120, null, 1200, true);
        } else rest(cur, was ? was[0] === 't' ? 150 : 400 : 10);
      } else if (!tr && !busyLoop && front.duration && front.currentTime > front.duration - 1.05) {
        busyLoop = true;
        rest(cur, 900);
        window.setTimeout(() => {
          busyLoop = false;
        }, 1000);
      }
    }
  };
})() : null;
const VS = `#version 300 es
in vec2 a;void main(){gl_Position=vec4(a,0,1);}`;
const FS = `#version 300 es
precision highp float;
uniform float uTime;
#define uTF 1.
#define uM 1.
#define PSL 0.5
#define uTs (uTime*PSL)
#define SAT0 0.08
#define SATR 0.3
#define PGD 0.6
#define PGL 0.0
#define MBK 0.38333
#define MGL 1.6167
#define MFG 0.16
#define MZ0 3.0
#define TFS 1.65
#define TFB 1.35
#define LB 0.98333
#define LC 3.15
#define FF1 12.0
#define FF2 2.5
#define GC1 vec3(1.,0.82,0.75)
#define BC1 vec3(0.014,0.024,0.038667)
#define BC2 vec3(0.028,0.052667,0.077333)
#define SX 2.4333
#define SY 2.3
#define WA 1.85
#define NC 22.333
#define KL 18.667
#define BODY 0.11333
#define LINE 2.15
#define GK 0.85
#define CK 16.667
#define CA 0.23333
#define FQ 2.9667
#define GP 193.33
#define GI 1.9667
#define TW 0.27333
#define DE 0.095
#define DL 0.14
#define BC 0.0081667
#define BP 0.13667
#define BS 0.44
#define BI 0.0
#define BM 0.89333
#define FB 1.9333
#define SG 0.36
#define FZ 45.0
#define H1 1.0
#define H2 1.75
#define SH 0.76
#define LT vec3(1.,0.92,0.85)
#define FA 0.08
#define OP 1.35
#define IQ 0.75
#define IG 2.6
#define IK 1.8
#define IH 3.6
#define IR 2.5667
#define PC 0.38667
#define FR 0.92667
#define ST 1.15
#define ZF 0.65
#define ZF2 2.7
#define ZB 0.41333
#define FS 4.5
#define FP 2.4333
#define FK 1.2167
#define FEw 56.0
#define FEI 0.60667
#define GA 1.75
#define GB 1.2933
#define GW 25.333
#define GL 0.70667
#define VX 44.333
#define VY 2.5
#define VP 3.5333
#define VK 0.44
#define RM 0.59333
#define PBZ 0.4
#define PRI 1.3333
#define PSH 0.1
#define PRF 0.4
#define PRK 10.0
#define MBL 0.3333

float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float swH1(float x){return fract(sin(x*127.1+.3)*43758.5453);}
float swN2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float swF3(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*swN2(p);p=mat2(1.6,1.2,-1.2,1.6)*p+vec2(1.7,9.2);a*=.5;}return v;}
vec3 swHolo(float t){t=fract(t)*6.;
  vec3 c0=vec3(0.,.92,1.),c1=vec3(1.,.88,.05),c2=vec3(1.,.32,.02),c3=vec3(1.,.08,.65),c4=vec3(.45,.1,1.),c5=vec3(.02,.42,1.);
  float f=fract(t);f=f*f*(3.-2.*f);
  return t<1.?mix(c0,c1,f):t<2.?mix(c1,c2,f):t<3.?mix(c2,c3,f):t<4.?mix(c3,c4,f):t<5.?mix(c4,c5,f):mix(c5,c0,f);}
vec3 swOilPal(float t){t=fract(t)*6.;
  vec3 c0=vec3(.05,.45,1.),c1=vec3(.55,.15,1.),c2=vec3(1.,.18,.62),c3=vec3(1.,.45,.08),c4=vec3(1.,.92,.35),c5=vec3(.0,.88,.95);
  float f=fract(t);f=f*f*(3.-2.*f);
  return t<1.?mix(c0,c1,f):t<2.?mix(c1,c2,f):t<3.?mix(c2,c3,f):t<4.?mix(c3,c4,f):t<5.?mix(c4,c5,f):mix(c5,c0,f);}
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
  return c;
}
vec3 swSurfD(vec2 q,vec2 S,float ys,float sc,out float a){
  float a1,a2;vec3 c2=swSheet(q,S,ys,sc,H2,1.,a2);
  vec3 c1=swSheet(q,S,ys,sc,H1,0.,a1);
  vec3 c=c2*a2*(1.-SH*smoothstep(0.,1.,a1));
  c=c*(1.-a1)+c1*a1;
  a=max(a1,a2);
  return c/max(a,1e-3);
}

uniform vec2 uR,uMs;uniform float uT,uCam,uHy,uWet,uMode,uFl,uNL;uniform vec4 uCm;uniform float uRS,uFH;
uniform vec4 uM4[8];
uniform vec4 uRg;
uniform vec2 uVl;
uniform vec4 uA[8];
uniform float uRc;
uniform vec3 uVc;
uniform float uTxF;uniform float uSpr;   // unify_film v1
uniform float uSun;
uniform vec2 uVe;
vec2 picUV(vec2 p,vec2 c){return vec2(.5+(p.x-c.x)/(2.*uRc*1.7778),.5+(p.y-c.y)/(2.*uRc));}
uniform sampler2D uAt,uPo,uVid,uHi;uniform int uVi;uniform float uVr,uHo;
out vec4 o;
#define PI 3.14159265
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}
float fb3(vec2 p){float s=0.,a=.5;for(int i=0;i<3;i++){s+=a*vn(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return s;}

vec2 lightPos(){return vec2(0.,uHy+.004+uSun*.03);}
vec3 lightCol(){return vec3(1.,.72,.42);}
vec3 lightColAt(vec2 p){float r=length((p-lightPos())*vec2(.8,1.));
  vec3 core=mix(mix(vec3(.42,1.,.62),vec3(1.,.82,.45),smoothstep(0.,.45,uSun)),vec3(1.,.55,.16),smoothstep(.4,1.,uSun));
  vec3 y=mix(core,mix(vec3(1.,.82,.34),vec3(1.,.5,.14),uSun),smoothstep(.015,.14,r));
  return mix(y,mix(vec3(1.,.58,.26),vec3(1.,.42,.12),uSun),smoothstep(.2,.7,r));}
float shaftAt(vec2 p){vec2 L=lightPos();float ang=atan(p.y-L.y,p.x-L.x);
  return fb3(vec2(cos(ang),sin(ang))*4.+vec2(uT*.06,0.))*.75+.25*vn(vec2(cos(ang),sin(ang))*12.+vec2(0.,uT*.09));}

// ---------------- sky: Milky Way, stars, floating twilight bands & large green-flash sun ----------------
float starL(vec2 p,float cell,float th,float seed){
  vec2 g=p/cell,i=floor(g),f=fract(g)-.5;float h=h21(i+seed);
  if(h<th)return 0.;
  vec2 o2=(vec2(h21(i+seed+3.),h21(i+seed+7.))-.5)*.7;
  float r=length(f-o2)*cell*uR.y;
  float m=pow((h-th)/(1.-th),3.);
  float tw=.75+.25*sin(uT*(1.+3.*h21(i+seed+2.))+h*80.);
  return m*tw*(exp(-r*r/1.1)+.12*exp(-r/2.2));
}
float ridge(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){float n=1.-abs(vn(p)*2.-1.);v+=a*n*n;p=p*2.1+vec2(3.1,1.7);a*=.5;}return v;}
vec3 sky(vec2 p){
  float el=p.y-uHy, az=p.x;
  vec3 c=vec3(.006,.005,.012);
  vec2 bd=normalize(vec2(-.38,1.)); vec2 o0=vec2(.22,uHy);
  float along=dot(p-o0,bd); float b=dot(p-o0,vec2(bd.y,-bd.x));
  b+=.05*(fbm(vec2(along*1.5,1.))-.5);
  float wd=.16+.04*sin(along*2.);
  float band=exp(-b*b/(wd*wd)), core=exp(-b*b/(wd*wd*.25));
  float bulge=exp(-pow(along-.33,2.)/.03)*exp(-b*b/(wd*wd*.6));
  float neb=fbm(vec2(along*4.,b*7.)+3.)*.6+fbm(vec2(along*12.,b*18.))*.4;
  float clumps=pow(fbm(vec2(along*22.,b*30.)+9.),2.);
  float lane=smoothstep(.55,.85,ridge(vec2(along*6.,b*9.)+2.))*(core*.9+.3*band);
  float lane2=smoothstep(.62,.9,ridge(vec2(along*14.+5.,b*20.)))*band;
  float dark=1.-.85*clamp(lane+lane2*.6,0.,1.);
  vec3 wing=vec3(.36,.32,.62), mid=vec3(.62,.55,.66), warm=vec3(1.,.8,.55);
  vec3 mw=(wing*band*(.3+.8*neb)+mid*core*(.3+1.2*clumps)+warm*bulge*(.6+1.2*clumps))*dark;
  float fogUp=smoothstep(.0,.35,el);
  c+=mw*.24*fogUp;
  c+=vec3(.08,.06,.14)*exp(-b*b/(wd*wd*6.))*.25*fogUp;
  float s=starL(p,.022,.985,1.)*2.2
         +starL(p,.011,.96-.08*band,7.)*.9
         +starL(p,.0055,.93-.25*band,13.)*.55*dark
         +starL(p,.003,.9-.45*band,19.)*.45*dark;
  s*=smoothstep(.02,.3,el);
  float tint=h21(floor(p/.0055)+5.);
  c+=s*mix(vec3(.7,.8,1.),vec3(1.,.86,.7),tint)*(.6+.5*band);

  float el0=el; el+=.032*(fbm(vec2(az*1.6-uT*.12,uT*.09))-.5)+.01*sin(az*3.+uT*.45);
  float flow=fbm(vec2(az*2.5-uT*.08,el*18.+uT*.05));
  float sl=.7+.3*sin(el*240.+flow*6.+uT*.4);
  float w=exp(-az*az*.07);
  c+=vec3(1.,.42,.14)*.24*(1.+.7*uSun)*exp(-max(el,0.)*15.)*exp(-az*az*1.4)*(.5+.8*flow);
  c+=vec3(1.,.72,.25)*.22*exp(-max(el,0.)*8.5)*exp(-az*az*.65)*(.6+.6*flow);
  c+=vec3(.25,.88,.55)*.19*(1.-.6*uSun)*exp(-pow(max(el,0.)-.018,2.)/.00038)*w*(.45+.9*flow)*sl;
  c+=vec3(.3,1.,.6)*.14*exp(-max(el,0.)/.0065)*exp(-az*az*.045)*(.6+.6*fbm(vec2(az*3.-uT*.05,uT*.03)));
  c+=vec3(.12,.3,.75)*.09*exp(-pow(max(el,0.)-.07,2.)/.003)*exp(-az*az*.3)*(.5+.8*fbm(vec2(az*1.5+uT*.02,el*6.)));
  el=el0;
  {// blue-hour glow along the whole horizon, stronger with every page: orange band, deep blue above
   float P=uSun, e2=max(el,0.);
   float wideX=exp(-az*az*.08);
   c+=vec3(1.,.48,.16)*(.04+.3*P)*exp(-e2/(.02+.02*P))*wideX;
   c+=vec3(1.,.66,.3)*(.02+.12*P)*exp(-e2/(.06+.04*P))*wideX;
   c+=vec3(.12,.26,.62)*.22*P*exp(-pow((e2-.13)/.11,2.))*wideX;
  }
  {
    float sr=.038, e0=-.024+uSun*.03+.002*sin(uT*.07);
    float es=el+.0018*sin(el*600.+uT*.5+fb3(vec2(az*40.,uT*.2))*3.);
    vec3 lift=vec3(0.,.0045,.008),dsc;
    for(int k=0;k<3;k++){float dd=length(vec2(az,es-(e0+lift[k])));dsc[k]=smoothstep(sr,sr-.002,dd)*mix(1.,.6+.4*sqrt(max(0.,1.-dd*dd/(sr*sr))),uRS);}   // limb darkening
    float above=smoothstep(-.0005,.001,el);
    float bands=.8+.2*smoothstep(-.4,.4,sin(el*1500.+uT*.4));
    vec3 sun=vec3(dsc.r*1.45,dsc.g*mix(1.25,.62,uSun),dsc.b*mix(.45,.14,uSun))*above*bands;
    float sa=az/.022, sb=(es-(e0+sr+lift.g+.007))/.0016; sun+=vec3(.3,1.,.5)*exp(-sa*sa-sb*sb)*1.2*(1.-uSun);
    vec2 d=p-mix(lightPos(),vec2(0.,uHy+e0),uRS); float r=length(d);
    float glare=exp(-r/.035)*2.1+exp(-r/.20)*1.08+exp(-r/.72)*.38;
    float streak=(exp(-abs(d.y)/.004)*exp(-abs(d.x)/2.0)*.85+exp(-abs(d.y)/.03)*exp(-abs(d.x)/1.1)*.18)*(1.-uRS);
    // real sunset: a bright aureole (forward scattering in haze, wider along the horizon where the air is thickest),
    // then layered afterglow along the horizon: orange low, rose above it, a violet belt higher still
    {float rh=length(d*vec2(.72,1.));float au=exp(-rh/.022)*1.7+exp(-rh/.09)*.75+exp(-rh/.35)*.32;
     glare=mix(glare,au,uRS);
     float e3=max(el,0.);
     c+=uRS*(vec3(1.,.5,.2)*.22*exp(-e3/.035)*exp(-az*az*.35)+vec3(1.,.48,.52)*.11*exp(-pow((e3-.07)/.06,2.))*exp(-az*az*.12)
            +vec3(.52,.4,.78)*.08*exp(-pow((e3-.16)/.09,2.))*exp(-az*az*.06))*step(0.,el+.004);}
    float ang=atan(d.y,d.x); float star=0.;
    float lightOn=1.;
    vec3 gc=mix(mix(mix(vec3(.7,1.,.78),vec3(1.,.86,.55),smoothstep(0.,.45,uSun)),vec3(1.,.6,.25),smoothstep(.4,1.,uSun)),mix(vec3(1.,.82,.45),vec3(1.,.55,.2),uSun),smoothstep(.0,.07,r));
    c+=sun*2.2+(gc*glare+vec3(1.,.9,.75)*streak+vec3(1.,.95,.85)*star)*lightOn*step(0.,el+.004);
    c+=vec3(.4,.95,.45)*.07*(1.-.8*uSun)*exp(-length(vec2(az*.65,el*2.4))/.055);
    c=mix(c,c*vec3(1.08,.8,.52),uSun*exp(-r/.5)*.7);                     // juicy orange by the last page
  }
  return c;
}

float fogB(){return smoothstep(.25,.75,fb3(vec2(uT*.07,7.3)));}
float fogD(vec2 p,float z){
  vec2 q=p+uMs*vec2(.03,.015)/z;
  vec2 b=vec2(q.x*.55/z+uT*.034*(3.6-z),q.y*1.5/z-uT*.003)+z*7.;
  vec2 w=vec2(fb3(b*.5+vec2(uT*.006,1.3)),fb3(b*.5+vec2(4.1,-uT*.005)));
  float f=fb3(b+w*1.2)*.85+.15*vn(q*5./z+vec2(uT*.04,0.));
  f=mix(.5,1.12,smoothstep(.22,.72,f));
  float h=q.y-uHy;
  return f*(.75+.25*exp(-max(h,0.)/(.42+.12*z)))*smoothstep(-.02,.06,h+.02*z);
}
float fogDc(vec2 p,float z){
  vec2 q=p+uMs*vec2(.03,.015)/z;
  float f=fb3(vec2(q.x*1.1/z+uT*.03*(3.2-z),q.y*2.2/z-uT*.008)+z*7.);
  f=mix(.55,1.,smoothstep(.12,.78,f));
  float h=q.y-uHy;
  return f*(.75+.25*exp(-max(h,0.)/(.42+.12*z)))*smoothstep(-.02,.06,h+.02*z);
}
vec3 fogLight(vec2 p){
  vec2 L=lightPos(); float r=length((p-L)*vec2(.7,1.));
  float hg=exp(-r/.3)*1.2+exp(-r/1.1)*.4+exp(-r/2.2)*.25;
  return vec3(.085,.09,.1)+lightColAt(p)*hg*.1*.5;
}

// ---------------- 4 Crazy Prismatic Glitch Transitions (strictly inside areaMask) ----------------
float areaMask(vec2 p){
  vec2 d=(p-uVc.xy)/uVe; float E=length(d);
  E+=.38*(fb3(d*1.7+vec2(uT*.12,-uT*.07))-.5)+.16*(fb3(d*4.5-vec2(uT*.22,uT*.1))-.5);
  float m=smoothstep(1.,.45,E);
  float veil=fogDc(p*1.3+vec2(uT*.03,0.),1.2)*smoothstep(.25,.95,E);
  return m*(1.-.85*veil);
}
float glk(){float ph=uVl.x; return ph<.001?0.:pow(sin(3.14159*ph),.6);}
vec2 tearAt(vec2 p){
  float g=glk(); if(g<.001)return vec2(0);
  vec2 dn=(p-uVc.xy)/uVe; float st=floor(uT*22.), m=uVl.y; vec2 o=vec2(0);
  if(m<.5){
    float nb=mix(5.,34.,h21(vec2(st,1.)));
    float band=floor(dn.y*nb+h21(vec2(st,3.))*3.);
    o.x=(h21(vec2(band,st))-.5)*step(.35,h21(vec2(band+7.,st)))*1.8*g*g;
    o.x+=step(.8,h21(vec2(floor(dn.y*3.+h21(vec2(st,5.))*2.),st+9.)))*(h21(vec2(st,band+2.))-.5)*1.1*g;
  }else if(m<1.5){
    float nc=mix(8.,40.,h21(vec2(st,2.)));
    float col=floor(dn.x*nc+h21(vec2(st,4.))*2.);
    float hc=h21(vec2(col,st));
    o.y=step(.45,hc)*(.2+1.2*h21(vec2(col+3.,st)))*g*g;
    vec2 bc=floor(dn*vec2(6.,4.)+h21(vec2(st,6.))*2.);
    o+=step(.82,h21(bc+st))*(vec2(h21(bc+st+1.),h21(bc+st+2.))-.5)*vec2(1.2,.8)*g;
  }else if(m<2.5){
    float roll=fract(uT*1.7)*2.-1.;
    o.y=roll*.35*g*g*step(.5,h21(vec2(floor(uT*6.),1.)));
    float line=floor(dn.y*90.);
    o.x=(mod(line,2.)-.5)*.06*g+(h21(vec2(floor(dn.y*12.),st))-.5)*.5*g*g*step(.6,h21(vec2(st,8.)));
    o.x+=.08*g*sin(uT*45.+dn.y*6.);
  }else{
    vec2 cel=floor(dn*mix(4.,12.,h21(vec2(st,3.)))+st);
    float hc=h21(cel);
    o=(vec2(h21(cel+1.),h21(cel+2.))-.5)*step(.3,hc)*1.4*g*g;
  }
  return o*uVe*areaMask(p);
}
vec2 morph(vec2 p){ return p+tearAt(p); }
vec3 morphLight(vec2 p){
  float g=glk(); if(g<.001)return vec3(0);
  vec2 dn=(p-uVc.xy)/uVe; float ph=uVl.x, m=uVl.y;
  vec3 sp=.5+.5*cos(6.2832*(dn.x*.6+dn.y*.3+uT*.5+vec3(0.,.33,.67)));
  float fl=exp(-pow((ph-.5)/.07,2.));
  float line=exp(-abs(dn.y-.1*sin(uT*5.))/(.02+.08*fl))*smoothstep(1.3,0.,abs(dn.x));
  if(m>.5&&m<1.5)line=exp(-abs(dn.x-.2*sin(uT*4.))/(.02+.06*fl))*smoothstep(1.3,0.,abs(dn.y));
  vec2 t0=tearAt(p), t1=tearAt(p+vec2(.004,.004));
  float edge=smoothstep(.0,.015,length(t0-t1))*g;
  vec3 c=sp*(line*fl*2.6+edge*1.3)+vec3(1.,.95,.85)*line*fl;
  if(m>2.5)c+=vec3(1.)*fl*1.6*smoothstep(1.2,0.,length(dn))*step(.5,h21(vec2(floor(uT*20.),2.)));
  if(m>1.5&&m<2.5)c+=sp*.1*g*step(.5,fract(dn.y*45.+uT*20.));
  return c;
}

// ---------------- Mirage Work Window & Golden Award Text ----------------
vec2 Vp(){return vec2(uMs.x*.06,uHy+.02);}
vec3 blockImg(int i,vec2 uv,float lod,float k){
  uv=clamp(uv,0.,1.);
  if(i==1||i==7)uv=(uv-vec2(.5,1.))*.78+vec2(.5,1.);                     
  vec3 c;
  if(i==uVi&&uVr>0.){
    if(k<.5)c=textureLod(uVid,vec2(uv.x,1.-uv.y),lod).rgb;
    else{float f=mod(uHo-floor(k),4.);vec2 cell=vec2(mod(f,2.),floor(f/2.));
      c=textureLod(uHi,(cell+vec2(uv.x,1.-uv.y))/2.,lod).rgb;}
    vec3 st=textureLod(uPo,(vec2(mod(float(i),2.),floor(float(i)/2.))+vec2(uv.x,1.-uv.y))/vec2(2.,4.),lod).rgb;
    c=mix(st,c,uVr);
  }else c=textureLod(uPo,(vec2(mod(float(i),2.),floor(float(i)/2.))+vec2(uv.x,1.-uv.y))/vec2(2.,4.),lod).rgb;
  return c;
}
vec4 block(int i,vec2 p){
  vec4 M=uM4[i],A=uA[i]; if(A.x<.003)return vec4(0);
  float fi=float(i), w=M.z, h=w*.5625, foc=A.w, hov=A.y;
  vec2 C=vec2(M.x,M.y+h*.5);
  vec3 col=vec3(0); float cov=0.;
  float rc=mix(uRc,h*.62,foc), dc=length(p-C);
  vec2 uv=foc>.5?vec2((p.x-(M.x-w*.5))/w,(p.y-M.y)/h):picUV(p,C);
  if(dc<rc*1.3){
    float e=smoothstep(rc*1.12,0.,dc+rc*.3*(fb3((p-C)/rc*2.5+uT*.05+fi)-.5)); e=e*e*(3.-2.*e);
    float rev=max(max(hov,foc),smoothstep(.62,.86,shaftAt(p))*.6);
    col+=blockImg(i,uv,1.,0.)*e*(.3+.7*rev); cov=e;
  }
  float haze=.55+.45*fb3(p*vec2(3.,6.)+vec2(uT*.03,fi));
  col*=mix(haze,1.,max(hov,foc))*mix(.75,1.,foc);
  {
    vec2 q=p; float u=(q.x-(M.x-w*.5))/w, vt=(q.y-(M.y+h*.5-w*.25))/(w*.5);
    if(u>0.&&u<1.&&vt>0.&&vt<1.){
      vec2 cell=vec2(mod(fi,2.),floor(fi/2.));
      vec2 tuv=(cell+vec2(u,1.-vt))/vec2(2.,4.);
      vec3 tT; float tA;
      float smr=uVl.x>0.?exp(-pow((uVl.x-.5)/.11,2.)):0.;                  // peaks at the swap
      if(smr>.02){
        float colL=(.35+.65*h21(vec2(floor(u*70.),floor(uT*12.))))*smr;     // every column smears a different length
        float wob=.012*sin(vt*20.+uT*30.)*smr;
        vec2 acc=vec2(0.);
        for(int k=0;k<9;k++){float fk=float(k)/8.-.35;
          vec2 o=vec2(wob,fk*colL*.32)/vec2(2.,4.);
          acc+=textureLod(uAt,tuv+o,1.+2.5*smr).rg;}
        acc/=9.; tT=vec3(acc.g); tA=acc.r;
        tuv.y+=.03*smr;
      }else{tT=vec3(0.); tA=textureLod(uAt,tuv,0.).r;}
      if(smr>.02)tT=vec3(0.);tA*=uTxF;tT*=uTxF;
      float ef=smoothstep(0.,.1,u)*smoothstep(1.,.9,u)*smoothstep(0.,.14,vt)*smoothstep(1.,.86,vt);
      vec3 gw=textureLod(uAt,tuv,0.).rgb; vec2 hl=vec2(gw.b,0.)*ef, hl2=vec2(gw.g,0.)*ef;      // pre-blurred halos: smooth, no stair steps
      float pulse=.8+.2*sin(uT*.7+fi*1.3);
      vec3 title=vec3(1.,.8,.48)*(tT.g*1.45+hl.g*.8*pulse+hl2.g*.45*pulse)+vec3(1.,.96,.85)*tT.g*tT.g*.6;
      vec3 gold=vec3(1.,.74,.32)*(tA*1.7+hl.r*1.3*pulse+hl2.r*.8*pulse)+vec3(1.,.95,.8)*tA*tA*.9;
      float tvis=smoothstep(0.,1.,A.z);                                      // title visibility, eased; driven from JS
      float dim=.15+.2*(1.-dot(col,vec3(.33)));
      col=mix(col,col*dim,tvis*smoothstep(.05,.4,hl.r+hl.g+tA+tT.g))+(title+gold)*tvis*1.4;
    }
  }
  return vec4(col*A.x,cov*A.x);
}
vec3 blockLite(vec2 s){
  vec3 c=vec3(0);
  for(int i=0;i<8;i++){vec4 M=uM4[i];float w=M.z,h=w*.5625;if(uA[i].x<.01)continue;
    vec2 uv=vec2((s.x-(M.x-w*.5))/w,(s.y-M.y)/h);
    if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){float e=smoothstep(0.,.1,uv.x)*smoothstep(1.,.9,uv.x)*smoothstep(0.,.1,uv.y)*smoothstep(1.,.9,uv.y);
      vec2 tl=textureLod(uAt,(vec2(mod(float(i),2.),floor(float(i)/2.))+vec2(uv.x,1.-uv.y))/vec2(2.,4.),3.).rg;
      c+=(blockImg(i,uv,3.,0.)*.8+vec3(1.,.74,.32)*tl.r*.6+vec3(.9)*tl.g*.4)*e*uA[i].x;}}
  return c;
}
vec3 through(vec2 s){
  vec3 t=vec3(1.);
  for(int i=0;i<8;i++){vec4 M=uM4[i];float w=M.z,h=w*.5625;if(uA[i].x<.01)continue;
    vec2 uv=vec2((s.x-(M.x-w*.5))/w,(s.y-M.y)/h);
    if(uv.x>0.&&uv.x<1.&&uv.y>0.&&uv.y<1.){vec3 im=blockImg(i,uv,4.,0.);t*=mix(vec3(1.),im*1.6+.05,.85*uA[i].x);}}
  return t;
}
vec3 rays(vec2 p){
  vec2 L=lightPos(); vec2 dv=L-p; float dl=length(dv);
  float gaps=.08+.92*pow(smoothstep(.35,.85,shaftAt(p)),1.5);
  vec3 acc=vec3(0);
  const int N=10;
  float j0=h21(gl_FragCoord.xy+fract(uT));
  for(int j=0;j<N;j++){
    float f=(float(j)+j0)/float(N);
    vec2 s=p+dv*f;
    acc+=fogDc(s,1.5)*through(s);
  }
  acc/=float(N);
  float fall=exp(-dl/1.3)*smoothstep(.0,.05,dl);
  float up=smoothstep(-.01,.03,p.y-uHy);
  float k=.02;
  return acc*gaps*fall*up*lightColAt(p)*k;
}

// ---------------- Sea World Dark Obsidian Diamond Water ----------------
// ---------------- Sea + beach on one ground plane ----------------
// Camera height CH above flat ground; a pixel below the horizon hits the ground at depth Z=CH/dz, across X=x*Z.
// The shoreline is a curve on that ground; dS(X,Z) is the signed distance from it (>0 sand, <0 sea).
// Every wave crest is a line of equal dS, so all swell rolls the same way: straight at the beach.
uniform float uBV;uniform float uFG;
bool FG(float k){return abs(6.-k)<.5;}   // dead_switches v1
bool fMount(){return true;}
bool fPier(){return false;}
bool fMirror(){return false;}
bool fFig(){return true;}
#define CH .3
float dS(vec2 G){
  float hw=.5*uR.x/uR.y, Zb=CH/(uHy+.5);
    float Zs=2.1+.22*sin(G.x*1.1+.7)+.05*G.x*G.x; return Zs-G.y;
}
float seaH0(vec2 G,float d);
float seaH(vec2 G,float d){return seaH0(G,d);}
float seaH0(vec2 G,float d){
  float s=G.x*.7+G.y*.3;                       // a coordinate running along the shore, to break up the crests
  float h=0.;
  h+=.009*sin(d*6.0 +uT*1.30+1.2*fb3(vec2(s*.8,1.)));
  h+=.006*sin(d*10.5+uT*1.75+2.0*fb3(vec2(s*1.6,4.)));
  h+=.003*sin(d*19. +uT*2.4 +3.*fb3(vec2(s*3.,7.)));
  h+=.004*(fb3(G*vec2(7.,5.)+vec2(uT*.3,-uT*.2))-.5)+.0015*(fb3(G*vec2(22.,16.)-vec2(uT*.5,uT*.3))-.5);   // small chop
  return h;
}
// Sea World's dark diamond surface, projected onto the sea plane (from the approved Sea chapter)
vec3 swSea(vec2 p0){
  vec3 dv=normalize(vec3(p0.x,p0.y-uHy,1.)); float t=.32/max(-dv.y,.004); vec2 X=dv.xz*t;
  float hh=0.; vec2 g=vec2(0); float lam=3.4;
  for(int i=0;i<5;i++){float fi=float(i);float an=(h21(vec2(fi,2.3))-.5)*.9;vec2 dr=vec2(sin(an),cos(an));
    float k=6.2832/lam,om=sqrt(9.8*k)*.38,A=.05*lam/6.2832*(1.-.1*fi);
    float ph=k*dot(dr,X)+om*uT+h21(vec2(fi,5.1))*6.28;hh+=A*sin(ph);g+=A*k*cos(ph)*dr;lam*=.66;}
  float fd=exp(-t*.045);
  vec3 n=normalize(vec3(-g.x*fd,1.,-g.y*fd));
  vec2 p=vec2(p0.x,p0.y+hh*fd/t*.9);
  float mn=min(uR.x,uR.y),kk=uR.y/mn;vec2 q=p*kk;float top=.5*uR.y/mn;
  float hz=.34,sc=2.*top*2.*hz/.9,ys=top-hz*2.*top,hq=uHy*kk;
  float dz=hq-q.y;
  vec2 qs=vec2(q.x,ys+dz*3.2);
  vec2 S=vec2(0.,ys+.05*sc);
  float a;vec3 c=swSurfD(qs,S,ys,sc,a);
  c=c*a;
  c=mix(vec3(dot(c,vec3(.3,.5,.2))),c,mix(1.,.3,smoothstep(.05,.13,uHy-p0.y)));   // no oily rings up close
  vec3 rr=reflect(dv,n); vec3 Ls=normalize(vec3(0.,.025,1.));
  float sp=max(dot(rr,Ls),0.);
  float crest=smoothstep(-.035,.045,hh); float cr2=crest*crest;
  c*=(.06+.94*cr2)*(.4+1.9*pow(sp,25.));
  vec2 Y=vec2(X.x,X.y*.32)+g*3.; float tt=uT*.25;
  float r1=vn(vec2(Y.x*9.+tt,Y.y*55.-tt*2.)), r2=vn(vec2(Y.x*21.-tt,Y.y*120.+tt*3.));
  float strand=pow(1.-abs(r1*2.-1.),10.)*.7+pow(1.-abs(r2*2.-1.),14.)*.5;
  float path=exp(-abs(p0.x)/(.12+.5*(uHy-p0.y)))*1.2+.25;
  vec3 lc=lightColAt(vec2(p0.x*.5,uHy+.03));
  float off=smoothstep(.1,.9,abs(p0.x)/(.12+.5*(uHy-p0.y)))*smoothstep(.8,3.5,t);
  vec3 holo=swHolo(Y.x*1.1+Y.y*.35+hh*22.+tt*.15+.3*r1);
  vec3 scol=mix(mix(lc,vec3(1.),.3),holo*1.25,.25+.6*off);
  c+=scol*strand*(.3+.7*path)*(.1+.9*cr2)*fd*1.25;
  float edgeS=pow(1.-abs(r2*2.-1.),24.);                                        // thin rainbow edges, a few very saturated
  c+=swHolo(Y.x*2.3-Y.y*.6+tt*.2)*smoothstep(.6,2.5,t)*edgeS*(.15+.85*cr2)*fd*.55*(.4+.6*off);
  return c;
}
// steady sparkles of glassy black sand: screen-space cells so every grain stays a round point
float sandGrain(vec2 p0,float dens){
  vec2 g=p0*uR.y/7., i=floor(g), f=fract(g)-.5; float h=h21(i+.37);
  vec2 o=f-(vec2(h21(i+3.1),h21(i+7.7))-.5)*.6; float r=length(o)*7.;      // in pixels
  float on=step(1.-dens,h), b=.45+.55*h21(i+1.3);
  b*=.85+.15*sin(uT*(.6+h*1.5)+h*40.);                                          // barely breathing, not flashing
  return on*b*(exp(-r*r/1.4)+.18*exp(-r/2.2)*step(.97,h21(i+2.2)));
}
// height of the spray mist above a ground point (world units) and its density there
vec2 spray(vec2 g,float y){
  float dz=uHy-y; if(dz<.002)return vec2(0.);
  float Z=CH/dz; vec2 G=vec2(g.x*Z,Z); float d=dS(G); float along=G.x*.7+G.y*.3;
  float ph=uT*.45+G.x*.25+G.y*.1+.5*fb3(vec2(along*.5,uT*.05));
  float sw=.5+.5*sin(ph); sw=sw*sw*(3.-2.*sw);
  float run=-.05+.42*sw+.06*(fb3(G*vec2(1.8,.9)+uT*.04)-.5);
  float lag=.5+.5*sin(ph-1.1);                                   // the spray lingers after the surge
  float zone=smoothstep(-.9,-.25,d-run)*smoothstep(.12,-.02,d-run);
  float h=(.05+.16*lag)*zone*(.55+.9*fb3(vec2(along*2.2-uT*.06,uT*.12)));
  return vec2(h,Z);}
vec3 sprayMist(vec2 p0,vec3 c){
  float acc=0.;
  for(int i=0;i<7;i++){float s=float(i)*.009+.002;               // ground points below this pixel, nearer the camera
    vec2 hz=spray(p0,p0.y-s); if(hz.y<=0.)continue;
    float top=hz.x/hz.y;                                          // the mist column's height on screen
    if(s<top){float v=s/max(top,1e-4);
      float n=fb3(vec2(p0.x*14.+uT*.05,(p0.y-uT*.012)*26.))*.7+fb3(vec2(p0.x*37.-uT*.08,(p0.y-uT*.02)*60.))*.3;   // wisps drifting up
      acc+=(1.-v)*(1.-v)*smoothstep(.25,.75,n)*exp(-hz.y*.05);}}
  acc=clamp(acc*.45,0.,.7);
  vec3 mc=fogLight(vec2(p0.x,uHy+.02))*1.25+vec3(.012,.014,.016);
  return mix(c,mc,acc);}
vec3 water(vec2 p0){
  float dz=uHy-p0.y; dz=max(dz,.0015);
  float Z=CH/dz; vec2 G=vec2(p0.x*Z,Z);
  float d=dS(G);
  vec3 fogH=fogLight(vec2(p0.x,uHy+.015));
  float aer=1.-exp(-Z*.06);
  vec2 L=lightPos();
  vec3 v=normalize(vec3(p0.x,-dz,1.)), sd=normalize(vec3(L.x,L.y-uHy,1.));
  float along=G.x*.7+G.y*.3;
  // ---------------- black glassy sand ----------------
  float ph=uT*.45+G.x*.25+G.y*.1+.5*fb3(vec2(along*.5,uT*.05));
  float sw=.5+.5*sin(ph); sw=sw*sw*(3.-2.*sw);
  float run=-.05+.42*sw+.06*(fb3(G*vec2(1.8,.9)+uT*.04)-.5);
  vec2 Gw=G+.25*vec2(fb3(G*1.3),fb3(G*1.3+4.));
  float rp=dot(Gw,vec2(9.,22.));                                           // wind ripples on the sand
  float ridgeL=pow(1.-abs(sin(rp)),14.), shadeS=.5+.5*sin(rp+.9);
  float sh0=fb3(G*vec2(1.1,.7)), ee=.03;
  float sgx=(fb3((G+vec2(ee,0.))*vec2(1.1,.7))-sh0)/ee, sgz=(fb3((G+vec2(0.,ee))*vec2(1.1,.7))-sh0)/ee;
  vec3 sn=normalize(vec3(-sgx*.35,1.,-sgz*.35));
  float lam=max(dot(sn,normalize(vec3(sd.x,.25,1.))),0.);                  // low light from the sun side
  float shn=pow(max(dot(reflect(v,sn),sd),0.),24.);                        // glassy sheen on the dune faces
  vec3 sand=vec3(.006,.006,.007)*(.6+.8*shadeS)*(.4+1.4*lam);
  sand+=fogH*shn*.6*exp(-Z*.12)+lightColAt(vec2(p0.x,uHy))*shn*.08;
  sand+=fogH*ridgeL*.35*exp(-Z*.15);                                       // crests catch the dawn light: clear contours
  float far=exp(-max(Z-1.,0.)*.25);
  float gr=sandGrain(p0,.02*far)*smoothstep(.5,1.4,Z);   // nearest sand is out of focus: no grains
  sand+=mix(vec3(1.,.97,.92),swHolo(h21(floor(p0*uR.y/7.))*3.),.25)*gr*.75;
  float wet=smoothstep(run+.3,run,d);
  vec3 skyR=fogLight(vec2(p0.x,uHy+dz*.6+.01));
  sand=mix(sand,sand*.5+skyR*.35,wet*.8);
  sand+=lightColAt(vec2(p0.x,uHy))*pow(max(dot(reflect(v,vec3(0,1,0)),sd),0.),200.)*wet*1.2;
  // the last wave as a sheet of glass, with a bright diamond edge
  float sheet=smoothstep(run+.01,run-.03,d);
  sand=mix(sand,sand*.4+skyR*.5,sheet*.7);
  float lipD=d-run;
  float lip=exp(-abs(lipD)/.01)*(.5+.5*fb3(vec2(along*9.,uT*.3)));
  float lipS=pow(1.-abs(sin(along*70.+fb3(vec2(along*6.,uT*.2))*5.)),6.);
  sand+=(vec3(1.,.98,.95)*.55+swHolo(along*1.7+uT*.05)*.25*lipS)*lip*(.5+.8*lipS);
  // lace foam: a net of bubbles with holes of wet black sand, thickest at the white leading edge
  vec2 Lg=vec2(G.x*10.,(d-run*.9)*7.5); Lg+=1.1*vec2(fb3(Lg*.35+3.),fb3(Lg*.35+8.))-.55;
  vec2 fa1=swFacet(Lg), fa2=swFacet(Lg*2.3+5.1), fa3=swFacet(Lg*5.+11.);
  float toLip=clamp((run-d)/1.4,0.,1.);                                     // 0 at the edge, 1 back toward the sea
  float rimW=.04+.1*(1.-toLip);
  float net=max(smoothstep(rimW+.04,rimW-.02,fa1.y), .7*smoothstep(.1,.03,fa2.y)*smoothstep(.25,.6,fa1.y));
  net=max(net,.5*smoothstep(.12,.03,fa3.y)*smoothstep(.5,.9,fa1.y));       // tiny bubbles inside the holes
  float lzone=smoothstep(run+.012,run-.006,d)*smoothstep(-1.6,-.5,d-run)*smoothstep(.85,.0,toLip+.25*fb3(G*4.+uT*.05));
  float lace=net*lzone;
  float bub=fa2.x;                                                          // per-bubble glint
  vec3 laceC=vec3(.95,.97,1.)*(.55+.45*smoothstep(.04,.0,fa2.y))+swHolo(bub*2.+along)*.18;
  laceC+=vec3(1.)*pow(smoothstep(.06,.0,fa3.y),3.)*step(.86,fa3.x)*.6;
  float lfar=exp(-max(Z-1.2,0.)*.15);
  vec3 laceCol=laceC*(.75+.25*far); float laceA=min(lace*1.1*lfar,.95);
  float edge=exp(-abs(d-run)/.012)*(.8+.2*fb3(vec2(along*14.,uT*.4)));      // soft white leading edge
  float edgeA=edge*.85*lfar;
  // ---------------- dark diamond sea ----------------
  vec3 sea=swSea(p0)*1.15;
  sea+=swBokehG(p0*1.3,.006,.35*exp(-Z*.05),.08,.5)*.7*smoothstep(-.3,-1.2,d);   // scattered prismatic glints
  float e=.01, h0=seaH(G,d);
  float hx=(seaH(G+vec2(e,0.),dS(G+vec2(e,0.)))-h0)/e, hz=(seaH(G+vec2(0.,e),dS(G+vec2(0.,e)))-h0)/e;
  float fd=exp(-Z*.04);
  vec3 n=normalize(vec3(-hx*fd,1.,-hz*fd));
  vec3 r=reflect(v,n); r.y=abs(r.y);
  float wide=mix(1.,.42,smoothstep(.6,1.5,uR.x/uR.y));
  vec3 rw=normalize(vec3(r.x*wide,r.y,r.z)), sdw=normalize(vec3(sd.x*wide,sd.y,sd.z));
  float sp=max(dot(rw,sdw),0.);
  sea+=lightColAt(vec2(p0.x*.4,uHy+.02))*(pow(sp,900.)*5.+pow(sp,120.)*.25)*fd;   // the green sun on the water
  // ---------------- diamond surf rolling up the beach ----------------
  float zone=smoothstep(-1.3,-.4,d)*smoothstep(.04,-.02,d-run);
  // white water: foam fields left behind by each breaker, drifting toward the sand
  float ww=fb3(vec2(along*4.,d*7.-uT*.85))*.7+fb3(vec2(along*11.,d*18.-uT*1.3))*.3;
  float wwm=smoothstep(.45,.72,ww)*smoothstep(-.75,-.08,d)*smoothstep(.03,-.02,d-run);
  vec3 surf=vec3(0.); float sa=0.;
  for(int l=0;l<3;l++){float fl=float(l);
    float k=d*6.+uT*1.3+1.2*fb3(vec2(along*.8,1.))-fl*2.1;
    float cr=pow(.5+.5*sin(k+1.4),6.-1.5*fl);
    float lipW=smoothstep(.82,.97,.5+.5*sin(k+1.75));                       // the curling lip: a thick white band
    float brk=smoothstep(.25,.6,fb3(vec2(along*2.5+fl*3.,floor((k+1.4)/6.2832)*1.7)));
    float a=max(cr*brk,lipW*brk*1.2);
    float st=pow(1.-abs(sin(along*18.+d*30.+fb3(vec2(along*3.,d*5.+fl))*7.)),4.)*(.5+.5*fb3(vec2(along*8.,d*12.+uT*.3)));       // glassy strands along the crest
    vec3 col=vec3(.95,.97,1.)*(.5+.9*st)+swHolo(along*2.+d*3.+fl)*.35*st*smoothstep(.4,.9,cr);
    surf=surf*(1.-a*.6)+col*a*(1.-.25*fl); sa=max(sa,a);}
  float bm=clamp(sa*2.,0.,1.);
  vec3 bk=swBokehG(p0,.0065,bm*.8,.1,.35)*1.3+swBokehG(p0*1.37+.013,.0045,bm*.65,.07,.2)+swBokehG(p0*.71+.031,.01,bm*.4,.12,.6)*.8;
  surf+=bk*2.;
  vec3 foamC=vec3(.92,.94,.97)*(.55+.6*fb3(vec2(along*20.,d*40.)))+swHolo(along*3.+d*5.)*.12;
  surf=mix(surf,foamC,wwm*.85); sa=max(sa,wwm);
  // spray: bright droplets just above the crests
  float spr=sandGrain(p0+vec2(0.,.004),.12*bm);
  surf+=vec3(1.)*spr*1.2;
  sea=mix(sea,surf,clamp(sa*1.3,0.,1.)*zone*.95*fd)+bk*zone*1.2*fd;
  // ---------------- combine ----------------
  float isSand=smoothstep(-.02,.02,d);
  vec3 c=mix(sea,sand,isSand);
  c=mix(c,laceCol,laceA); c=mix(c,vec3(.92,.94,.98),edgeA);
  vec2 pr=vec2(p0.x,2.*uHy-p0.y);
  // (no blurry reflection of the title card: it showed up as blocks under the sun)
  c=mix(c,fogH*.9,aer*.85);
  if(uSpr>.5)c=sprayMist(p0,c);
  return c;
}
vec3 under(vec2 p){
  float mn=min(uR.x,uR.y),kk=uR.y/mn;vec2 q=p*kk;float top=.5*uR.y/mn;
  float hz=.34,sc=2.*top*2.*hz/.9,ys=top-hz*2.*top;
  q.y-=.32*(-uCam)-.05;
  vec2 S=vec2(0.,top-.13*sc);
  float a;vec3 c=swSurfD(q,S,ys,sc,a);
  return c*a+vec3(.002,.012,.02)*(1.-a);
}
vec3 dust(vec2 p,bool und){
  vec3 c=vec3(0);
  for(int l=0;l<3;l++){
    float z=1.+float(l)*1.2, scl=7.*z;
    vec2 q=p*scl+vec2(uT*.05*(1.+float(l)),uCam*9./z-uT*.08*(und?-1.:.3))+uMs*.4/z;
    vec2 id=floor(q),f=fract(q)-.5;
    float h=h21(id+float(l)*17.);
    if(h<.8)continue;
    vec2 o2=vec2(h21(id+3.)-.5,h21(id+9.)-.5)*.7;
    float r=length(f-o2), sz=.025+.05/z;
    float a=smoothstep(sz,0.,r)*(.5+.5*sin(uT*(1.+h*3.)+h*40.));
    vec3 lc=und?vec3(.3,.55,.6):.2+fogLight(p)*1.5;
    c+=a*lc*(.06+.1/z);
  }
  return c;
}
float mist(vec2 p){
  float h=p.y-uHy, m=0.;
  for(int l=0;l<3;l++){float fl=float(l), z=1.+fl*.8;
    vec2 q=vec2(p.x*1.6/z+uT*(.05-.012*fl)+uMs.x*.04/z+fl*3.7,h*(14.-3.*fl));
    vec2 wq=vec2(fb3(q*.7+vec2(uT*.02,fl)),fb3(q*.7+vec2(5.2,uT*.015)));
    float f=fb3(q+wq*1.6)*.8+.2*vn(q*3.-vec2(uT*.1,0.));
    float th=exp(-abs(h-.012*fl)/(h>0.?.045+.02*fl:.09));
    m=max(m,smoothstep(.32,.78,f)*th*(1.-.2*fl));}
  vec2 v=vec2(p.x*9.+.6*sin(h*14.+uT*.3),h*3.2-uT*.12);
  float col=fb3(v+vec2(0.,fb3(v*.5+uT*.05)*1.5));
  float rise=smoothstep(-.015,.01,h)*exp(-max(h,0.)/.07);
  m=max(m,smoothstep(.5,.8,col)*rise*.85);
  return m;
}

// ---------------- 1. Distant Low-Frequency Lightning in Deep Fog ----------------
vec2 lightning(vec2 p,out vec2 ctr){
  float per=13., tt=uT/per, id=floor(tt), ts=fract(tt)*per;
  float s0=2.+h21(vec2(id,1.))*8.;
  float hw0=.5*uR.x/uR.y, sg=h21(vec2(id,3.))<.5?-1.:1.;
  float x0=sg*hw0*(.45+.4*h21(vec2(id,2.)));               // always behind one of the side mountains
  ctr=vec2(x0,uHy+.012);
  float e=ts-s0; if(e<0.||e>1.2||h21(vec2(id,7.))<.1)return vec2(0);
  float fl=exp(-e*14.)+.7*exp(-max(e-.11,0.)*18.)*step(.11,e)+.45*exp(-max(e-.29,0.)*10.)*step(.29,e);
  float top=uHy+.13+.04*h21(vec2(id,5.)), y=p.y;
  float bx=x0+(fbm(vec2(y*14.,id*4.7))-.5)*.05+(vn(vec2(y*80.,id*2.3))-.5)*.008;
  float dist=abs(p.x-bx);
  float bolt=(exp(-dist/.0006)+.3*exp(-dist/.003))*smoothstep(top,top-.02,y)*step(uHy-.01,y);
  float by0=top-.035, sgn=sign(h21(vec2(id,4.))-.5);
  float bx2=bx+(y-by0)*.5*sgn+.006*sin(y*110.);
  float br=y<by0?exp(-abs(p.x-bx2)/.0005)*smoothstep(by0,by0-.01,y)*smoothstep(by0-.06,by0-.03,y)*.5:0.;
  return vec2(fl,(bolt+br)*fl);
}

// ---------------- Beach: thin diagonal strip lower right, true ground-plane perspective ----------------
// Ground plane: depth Z=.3/(horizon-y), across X=x*Z. Shoreline is a straight line on the ground,
// X=a+b*Z, so in the picture it runs diagonally toward a vanishing point on the horizon.
// Swell, foam and swash all travel along d (distance from shore), i.e. toward the sand.
vec2 shoreAB(){float hw=.5*uR.x/uR.y; float b=.80*hw, xb=.46*hw; float Zb=.3/(uHy+.5); return vec2((xb-b)*Zb,b);}
void beach(vec2 p,inout vec3 c){
  float dz=uHy-p.y; if(dz<.002)return;
  float Z=.3/dz, X=p.x*Z; vec2 ab=shoreAB();
  float d=X-(ab.x+ab.y*Z);                // >0 sand, <0 sea (ground units)
  d+=.025*(fb3(vec2(Z*.9,3.1))-.5);       // gently uneven shoreline
  if(d<-.9)return;
  float far=exp(-max(Z-1.,0.)*.09);        // detail fades with distance
  float bf=smoothstep(.0,.035,dz);         // melts into the horizon mist
  vec3 c0=c; vec3 lc=lightColAt(vec2(p.x*.5,uHy+.03));
  // swash: uprush and backwash, a little out of phase along the shore
  float ph=uT*.42+Z*.35+.6*fb3(vec2(Z*.6,uT*.05));
  float sw=.5+.5*sin(ph); sw=sw*sw*(3.-2.*sw);
  float edge=-.01+.13*sw+.05*(fb3(vec2(Z*3.,uT*.07))-.5);                  // where the thin water sheet ends on the sand
  // ---- sand (black, a few crystal glints, faint ripples for layers) ----
  if(d>-.02){
    vec2 G=vec2(X,Z);
    float rip=.5+.5*sin(d*55.+3.*fb3(G*vec2(4.,1.5)));
    vec3 fl0=fogLight(vec2(p.x*.6,uHy+.02));
    vec3 sand=fl0*(.75+.2*rip+.3*fb3(G*6.));
    float wetZone=smoothstep(.2,.0,d-edge)*step(edge-.02,d)+step(d,edge);
    vec3 refl=fogLight(vec2(p.x*.5,uHy+.02))*.35*(.6+.4*fb3(G*vec2(2.,6.)));
    sand=mix(sand,sand*.45+refl*1.4,wetZone*.85);
    sand=mix(sand,fl0*.75,1.-exp(-max(Z-1.,0.)*.12));
    float gl=swGlit(G*vec2(1.,2.2),95.,.955)*(.25+.75*wetZone)*far;
    sand+=mix(vec3(1.,.93,.8),swHolo(h21(floor(G*209.))),.25)*gl*.9;
    // thin sheet of water running up the sand
    float sheet=smoothstep(edge+.004,edge-.01,d);
    vec3 film=refl*1.1+lc*.25*pow(.5+.5*sin(d*90.-uT*2.+fb3(G*3.)*5.),6.)*far;
    sand=mix(sand,film,sheet*.85);
    // bright lip where the sheet stops
    float lip=exp(-abs(d-edge)/.006)*(.5+.6*fb3(vec2(Z*8.,uT*.4)));
    sand+=mix(vec3(1.,.96,.9),swHolo(Z*1.3+uT*.05),.35)*lip*.3*far;
    c=mix(c,sand,smoothstep(-.02,.01,d));
  }
  // ---- surf zone: lines of broken water rolling toward the sand ----
  if(d<.02){
    float zone=smoothstep(-.9,-.15,d)*smoothstep(.02,-.01,d);
    float k=d*7.-uT*.55+.8*fb3(vec2(Z*1.2,d*2.));
    float crest=pow(.5+.5*cos(6.2832*k),5.);
    float br=smoothstep(.35,.7,fb3(vec2(Z*2.5+floor(k)*3.,d*3.)));       // breaks in each wave line
    float strands=pow(1.-abs(sin(d*60.+fb3(vec2(Z*4.,d*6.))*6.-uT*.8)),10.);
    float glt=swGlit(vec2(X,Z)*vec2(1.,2.),70.,.9)*crest;
    vec3 surf=lc*(crest*br*.35+strands*crest*.45)*far
             +swHolo(d*3.+Z*.4+uT*.04)*strands*crest*br*.25*far
             +vec3(1.,.92,.75)*glt*.9*far;
    c+=surf*zone;
  }
  c=mix(c0,c,bf);
}

// ---------------- Rocks: two or three plain dark shapes far out near the horizon ----------------
void rocks(vec2 p,inout vec3 c){
  if(fMount())return;
  float y=p.y-uHy; if(y>.06||y<-.02)return;
  float hw=.5*uR.x/uR.y;
  vec4 RKS[3]=vec4[3](vec4(-.70,.105,.034,0.),vec4(-.53,.05,.016,1.),vec4(-.43,.022,.008,2.));
  for(int k=0;k<3;k++){
    vec4 Q=RKS[k]; float x0=Q.x*hw*1.25, sc=min(1.,hw/.8), wd=Q.y*sc, H=Q.z*(.5+.5*sc);
    float u=(p.x-x0)/wd; if(abs(u)>1.)continue;
    float top=H*pow(1.-u*u,.45)*(1.+.08*sin(u*3.+Q.w*2.));   // one smooth weathered stack
    float body=smoothstep(.0015,-.0015,y-top)*step(-.0005,y);
    vec3 fogc=fogLight(p);
    c=mix(c,fogc*.38,body*.75);
    float rim=exp(-max(top-y,0.)/.0016)*body*smoothstep(.6,-.2,u);   // faint sunlit edge
    c+=lightColAt(p)*rim*.12;
    float refl=smoothstep(-.0005,.0,-y)*smoothstep(-top*.9,0.,y)*smoothstep(1.,.6,abs(u));  // dim reflection
    c=mix(c,fogc*.5,refl*.35);
  }
}

float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float sdRC(vec2 p,vec2 a,vec2 b,float r1,float r2){        // round cone (tapered capsule)
  vec2 ba=b-a; float l2=dot(ba,ba), rr=r1-r2, a2=l2-rr*rr, il2=1./l2;
  vec2 pa=p-a; float y=dot(pa,ba), z=y-l2; vec2 xv=pa*l2-ba*y; float x2=dot(xv,xv), y2=y*y*l2, z2=z*z*l2;
  float k=sign(rr)*rr*rr*x2;
  if(sign(z)*a2*z2>k)return sqrt(x2+z2)*il2-r2;
  if(sign(y)*a2*y2<k)return sqrt(x2+y2)*il2-r1;
  return (sqrt(x2*a2*il2)+y*rr)*il2-r1;}
uniform float uPose,uFp,uFh,uFx;uniform vec2 uFm;
float headSDF(vec2 q,vec2 hc){
  float ang=atan(q.y-hc.y,q.x-hc.x);
  float skull=length((q-hc)/vec2(.05,.058))*.052-.052;
  vec2 hq=q-hc-vec2(-.002,.01);
  float hairV=length(hq/vec2(.061,.062))*.061-.061;
  hairV=max(hairV,-(q.y-(hc.y-.04)));
  float tufts=.004*vn(vec2(ang*7.,2.))+.003*vn(vec2(ang*17.,5.));
  float ears=min(length((q-hc-vec2(-.05,-.008))/vec2(.012,.02))-1.,length((q-hc-vec2(.052,-.006))/vec2(.012,.02))-1.)*.012;
  return smin(smin(skull,hairV-tufts*smoothstep(-.4,.8,sin(ang)),.014),ears,.01);
}
// One person seen from behind, posed by joint positions (same body as before: soft blended limbs).
// st = how much the upper body sinks (an older, stooped figure); hx = head turned/offset sideways.
float person(vec2 q,float st,float hx,vec2 eL,vec2 hL,vec2 eR,vec2 hR,vec2 kL,vec2 fL,vec2 kR,vec2 fR){
  float head=headSDF(q,vec2(.01+hx,.925-st*1.25));
  float neck=sdRC(q,vec2(.004,.80-st),vec2(.008+hx*.5,.88-st*1.2),.045,.036);   // thick enough that no light shows between head and shoulders
  float torso=sdRC(q,vec2(.01,.52),vec2(.0,.70-st),.07,.088);
  vec2 sL=vec2(-.105,.775-st), sR=vec2(.107,.782-st);
  float trL=sdRC(q,vec2(-.02,.83-st),sL+vec2(.007,-.003),.03,.036), trR=sdRC(q,vec2(.024,.835-st),sR+vec2(-.007,0.),.03,.036);
  torso=smin(torso,min(trL,trR),.05);
  float hips=sdRC(q,vec2(-.03,.475),vec2(.055,.485),.058,.058);
  torso=smin(torso,hips,.06);
  float body=smin(torso,neck,.035);
  float aL=smin(sdRC(q,sL,eL,.034,.028),sdRC(q,eL,hL,.028,.022),.02);
  float aR=smin(sdRC(q,sR,eR,.034,.028),sdRC(q,eR,hR,.028,.022),.02);
  // arms that hang down melt into the torso so no sea shows between arm and body; raised arms stay crisp
  float kAL=.018+.06*clamp((sL.y-eL.y)/.1,0.,1.), kAR=.018+.06*clamp((sR.y-eR.y)/.1,0.,1.);
  body=smin(smin(body,aL,kAL),aR,kAR);
  float lL=smin(sdRC(q,vec2(-.03,.47),kL,.053,.039),sdRC(q,kL,fL,.038,.027),.02);
  float lR=smin(sdRC(q,vec2(.045,.47),kR,.054,.04),sdRC(q,kR,fR,.039,.028),.02);
  float legs=smin(lL,lR,.025);
  float feet=min(sdRC(q,fR+vec2(-.002,-.015),fR+vec2(.012,-.028),.026,.018),sdRC(q,fL+vec2(-.002,-.016),fL+vec2(-.015,-.028),.025,.017));
  legs=smin(legs,feet,.02);
  return smin(smin(body,legs,.03),head,.035);
}
float pocket(vec2 q){return person(q,0.,0.,vec2(-.138,.615),vec2(-.07,.5),vec2(.14,.62),vec2(.085,.5),vec2(-.058,.265),vec2(-.085,.05),vec2(.05,.26),vec2(.048,.04));}
float rabbit(vec2 q){                      // a small rabbit sitting up on the sand, ears raised
  float b=length((q-vec2(0.,.07))/vec2(.075,.075))*.075-.075;
  float hd=length(q-vec2(-.012,.165))-.046;
  float e1=sdRC(q,vec2(-.03,.19),vec2(-.055,.31),.016,.01), e2=sdRC(q,vec2(-.005,.2),vec2(.012,.315),.016,.01);
  return smin(smin(b,hd,.025),min(e1,e2),.012);
}
uniform sampler2D uFig;
// distance to the figure's outline and its direction, read from the picture (4 x 2 poses, 512 x 480 each)
vec3 figTex(vec2 q){
  if(textureSize(uFig,0).x<2048)return vec3(1.,0.,1.);   // picture not loaded yet: no figure
  int k=int(uPose+.5);if(k<0||k>6)k=7;
  vec2 lo=vec2(-.8,-.2),hi=vec2(.8,1.3);
  vec2 qc=clamp(q,lo,hi);
  vec2 t=clamp((qc-lo)/(hi-lo)*vec2(512.,480.)-.5,vec2(0.),vec2(510.999,478.999));
  vec2 i=floor(t),f=t-i;
  ivec2 o=ivec2((k%4)*512,(k/4)*480+479),a=ivec2(i);
  vec3 s00=texelFetch(uFig,o+ivec2(a.x,-a.y),0).rgb,s10=texelFetch(uFig,o+ivec2(a.x+1,-a.y),0).rgb;
  vec3 s01=texelFetch(uFig,o+ivec2(a.x,-a.y-1),0).rgb,s11=texelFetch(uFig,o+ivec2(a.x+1,-a.y-1),0).rgb;
  vec3 s=mix(mix(s00,s10,f.x),mix(s01,s11,f.x),f.y);
  float ox=length(q-qc);
  return vec3((s.r-.5)*.2+ox,ox>0.?(q-qc)/ox:s.gb*2.-1.);
}
float figSDF(vec2 q){return figTex(q).x;}
vec3 aboveScene(vec2 p){
  vec3 c; float mM=0.;
  vec2 lc0; vec2 lt=lightning(p,lc0);
  if(p.y<uHy){c=water(p);}
  else{
    c=sky(p);
    vec2 lcT=vec2(lc0.x,uHy+.09);
    c+=vec3(.6,.68,.9)*lt.x*(exp(-length((p-lcT)*vec2(.55,1.3))/.1)*.7+exp(-length((p-lcT)*vec2(.4,1.))/.4)*.15);   // the cloud lights up
    c+=vec3(.85,.9,1.)*lt.y*1.5;                                                // the bolt itself, thin and distant
    float ramp=smoothstep(.03,.42,p.y-uHy);
    float fa=fogD(p,3.); c=mix(c,fogLight(p)*.9,min(fa*mix(.45,1.25,ramp),1.));
    float Hm=0.;
    {
      // distant ranges revealed one by one as the pages advance (page 1 = nearest, page 5 = the far snow peaks).
      // Black bodies, only the lit ridge line shows; the last page lights the far peaks orange.
      float hw=.5*uR.x/uR.y, ax=abs(p.x)/hw, P5=uSun*5.;
      float y=p.y-uHy, px=1.5/uR.y;
      for(int j=5;j>=1;j--){float fj=float(j);
        float vis=smoothstep(fj-1.,fj-.15,P5+.15);
        if(vis<.003)continue;
        float open=mix(.18,1.,smoothstep(.03,.3+.03*fj,ax));               // lower in the middle so the sun stays clear
        float fr=1.25+.55*fj;
        float pk=fbm(vec2(p.x*fr+fj*13.1,fj*2.7));
        pk=smoothstep(.15,.9,.55*pk+.45*ridge(vec2(p.x*fr*.8+fj*5.3,fj*1.9)));
        float H=(.016+.015*fj)*(.3+1.*pk)*open*mix(.6,1.,smoothstep(.6,1.4,uR.x/uR.y));
        H*=vis;
        float sf=px*(2.+.7*fj)+.002*fj;
        float m=smoothstep(sf,-sf,y-H)*smoothstep(.0008,.004,H);
        vec3 body=mix(vec3(.003,.003,.005),fogLight(p)*.5,.04+.085*fj);         // farther = a touch paler in the haze
        body=mix(fogLight(p)*.7,body,smoothstep(.0,.03,y));
        c=mix(c,body,m*vis);
        float rimL=exp(-abs(H-y)/(.0016+.0004*fj))*smoothstep(.002,.01,H)*vis;
        vec3 rc=mix(lightColAt(vec2(p.x*.5,uHy+.02)),vec3(1.,.5,.15),uSun);
        float face=.35+.65*exp(-abs(p.x)*.9);
        c+=rc*rimL*.8*face;
        // alpenglow on the far peaks at the end
        float glowTop=smoothstep(.45,1.,pk)*exp(-max(H-y,0.)/.012)*m*smoothstep(3.5,5.,P5)*smoothstep(3.,5.,fj);
        c+=vec3(1.,.45,.16)*glowTop*.35;
        Hm=max(Hm,H*vis); mM=max(mM,m*vis);
      }
    }
    {
      float hw=.5*uR.x/uR.y, ax=abs(p.x)/hw;
      for(int k=3;k>=0;k--){float fk=float(k);
        float side=smoothstep(.12+.06*fk,.55+.1*fk,ax);
        float H=(.03+.026*fk)*mix(.5,1.,smoothstep(.6,1.4,uR.x/uR.y))*side*(.15+1.15*smoothstep(.12,.92,.6*ridge(vec2(p.x*(4.6-.6*fk)+fk*7.3,fk))+.4*fbm(vec2(p.x*(2.2-.3*fk)+fk*3.1,fk*1.7))));   // hills and soft summits all the way out
        H+=.006*vn(vec2(p.x*30.,fk))*side; Hm=max(Hm,H);           // no stray bumps in front of the sun
        float y=p.y-uHy, px=1.5/uR.y;
        float sf=px*(3.+3.*fk)+.004+.003*fk;
        float m=smoothstep(sf,-sf,y-H)*smoothstep(.001,.006,H);
        vec3 mc=vec3(.004,.004,.005)+fogLight(p)*.05*fk;
        mc=mix(fogLight(p)*.75,mc,smoothstep(.0,.035+.01*fk,y));
        mc=mix(mc,fogLight(p)*.6,.16*fk);                                     // far layers sink into the fog
        mc=mix(mc,fogLight(p)*(.75+.2*fk),.3*exp(-max(H-y,0.)/(.01+.004*fk)));   // tops dissolve into the glowing haze
        c=mix(c,mc,m);
        mM=max(mM,m);
      }
      float y=p.y-uHy;
      float rim=(exp(-abs(Hm-y)/.004)*.6+exp(-abs(Hm-y)/.016)*.3)*smoothstep(.004,.014,Hm);
      vec3 gold=mix(vec3(1.,.76,.45),lightColAt(p),.4);
      c+=gold*rim*.5*exp(-abs(p.x)*.6);
      float yy=y-Hm;
      if(yy>0.){
        float sx=p.x/(.25+yy*1.5);                                            // shafts fan out slightly from the sun
        float shaft=pow(vn(vec2(sx*38.,uT*.06)),2.2)*.75+pow(vn(vec2(sx*95.+3.,uT*.1)),3.)*.45;
        float flick=.65+.35*fb3(vec2(sx*4.,uT*.18));
        float rise=exp(-yy/(.035+.11*shaft))*smoothstep(.0,.006,yy);
        float toSun=.25+.75*exp(-abs(p.x)*1.4);
        c+=gold*rise*shaft*flick*toSun*(.055+.03*uSun)*smoothstep(.003,.02,Hm+.01);
        c+=gold*exp(-yy/(.025+.03*uSun))*(.06+.16*uSun)*mix(toSun,1.,.5*uSun);   // the glow over the ridges grows page by page                                      // soft glow just above the ridge
      }
    }
    {
      float yy=p.y-uHy-Hm;                                     // height above the ridge line
      vec2 sq=vec2(p.x*7.+.6*sin(yy*25.+uT*.2),yy*16.-uT*.22);   // rises slowly, curls a little
      float smk=fb3(sq+vec2(fb3(sq*.6+vec2(0.,uT*.05))*1.6,0.));
      smk=smoothstep(.35,.85,smk);
      float br=.8+.2*sin(uT*.35)*fb3(vec2(uT*.08,2.))+.1*(fb3(vec2(p.x*2.-uT*.03,uT*.05))-.5);
      float band=exp(-max(yy,0.)/.06)*smoothstep(-.004,.004,yy);
      vec3 gold=mix(vec3(1.,.72,.38),lightColAt(p),.35);
      c+=gold*band*(.06+.22*smk)*br*exp(-abs(p.x)*.4);
    }
  }
  float air=mix(.3,1.,smoothstep(-.07,.06,p.y-uHy));
  float fbr=mix(.2,1.4,fogB());
  float hr=smoothstep(.05,.36,p.y-uHy);                 // fog thin at the horizon, very thick higher up
  float fn=min(fogD(p,2.)*1.15*air*fbr*mix(.5,1.9,hr),1.)*(1.-.9*mM)*smoothstep(-.01,.03,p.y-uHy); c=mix(c,fogLight(p)*mix(.8,1.35,hr),fn);
  float mi=mist(p)*mix(.5,1.25,fogB())*(1.-.8*mM)*mix(.35,1.,smoothstep(-.03,.01,p.y-uHy)); c=mix(c*(1.-.3*mi),fogLight(p)*1.45+vec3(.02),mi*.85);

  vec2 pw=p+vec2(.0005*sin(p.y*62.+uT*2.1+3.*vn(vec2(p.x*9.,uT*.4))),.0004*sin(p.x*48.-uT*1.6));
  // (old prism glitch on the work removed: the title now changes with a vertical smear)
  vec3 bl=vec3(0);float cov=0.,fc=0.;
  float gk=0.;
  for(int i=0;i<8;i++){vec4 b=block(i,pw);
    bl+=b.rgb;cov=max(cov,b.a);fc=max(fc,b.a*uA[i].w);}
  c*=1.-.18*cov;
  // Volumetric cloud-to-fog illumination when distant lightning strikes
  c+=vec3(.5,.56,.72)*lt.x*exp(-length((p-vec2(lc0.x,uHy+.09))*vec2(.45,1.1))/.28)*.9*smoothstep(-.01,.03,p.y-uHy);   // flash glows through the fog in front
  float f1=min(fogD(p,1.)*.9*air*fbr*mix(.6,1.6,hr),1.)*(1.-.85*fc)*(1.-.45*cov); c=mix(c,fogLight(p)*mix(.8,1.3,hr),f1*(1.-.9*mM)*smoothstep(-.01,.03,p.y-uHy));
  {float bil=fogD(p*vec2(.55,1.1),2.4);                                     // big billows drifting right to left
   float veil=hr*(.78+.22*fogD(p*vec2(.8,1.),1.6))*(1.-.85*fc);           // the thick bank: almost nothing behind it shows
   c=mix(c,fogLight(p)*(1.35+1.4*bil*bil)+vec3(.024),min(veil*.985,.985));}
  {float h=p.y-uHy;                                                         // low banks of fog drifting slowly right to left
   for(int l=0;l<3;l++){float fl=float(l);
     vec2 q=vec2(p.x*(1.1+.5*fl)+uT*(.06+.03*fl)+fl*5.3,h*(7.+3.*fl)-uT*.05);
     float w=fb3(q+vec2(fb3(q*.5+vec2(fl,uT*.01))*1.4,0.));
     float band=exp(-pow((h-(.045-.015*fl))/(.045+.012*fl),2.));
     float a=smoothstep(.45,.8,w)*band*(.55-.12*fl)*(1.-.75*fc);
     c=mix(c,fogLight(p)*(1.2+.3*w)+vec3(.012),a);}}
  {// three strata of fog, each with its own soft rolling top edge: far = high, pale and sunlit,
   // near = low, darker and closer, so they separate in depth like layered mist in valleys
   for(int l=0;l<3;l++){float fl=float(l);
     float sp=.03+.035*fl, fr=2.2-.6*fl;
     float top=uHy+(.085-.03*fl)+(.035+.012*fl)*(fbm(vec2((p.x+uT*sp)*fr+fl*7.,fl*3.+uT*.06))-.5)*2.;
     float thick=.06+.035*fl;
     float y=p.y;
     float edgeS=.012+.008*fl;
     float wisp=fb3(vec2((p.x+uT*sp*1.3)*fr*3.,(y-top)*30.+fl+uT*.15));
     float dens=smoothstep(top+edgeS*(.6+wisp),top-edgeS,y)*smoothstep(top-thick-.04,top-thick+.02,y);
     float pulse=smoothstep(.2,.7,fb3(vec2(uT*.07+fl*9.,(p.x+uT*sp)*.35+fl*2.)));       // thickens and thins, ~15 s
     float a=dens*(.5+.5*pulse)*(.62-.05*fl)*(1.-.75*fc)*(1.-.45*mM)*mix(.4,1.,smoothstep(.02,.3,abs(p.x)));   // keep the sun showing through
     vec3 tone=fogLight(p)*mix(2.,.55,fl*.5)+mix(vec3(.03,.024,.015),vec3(.004,.006,.01),fl*.5);
     tone+=lightColAt(p)*.1*exp(-max(y-top+.01,0.)/.02)*(1.-fl*.4)*exp(-abs(p.x)*.8);   // sunlit top edge
     c=mix(c,tone,a);}}
  {// big clouds of fog sliding right to left across the sky, bright crests and darker gaps so the motion reads
   float hs=smoothstep(.01,.18,p.y-uHy);
   vec2 q=vec2((p.x+uT*.055)*1.7,p.y*2.4);
   vec2 wq=vec2(fb3(q*.7+vec2(uT*.03,2.)),fb3(q*.7+vec2(5.,-uT*.025)));
   float cl=fbm(q+wq*1.3);
   float br=smoothstep(.38,.78,cl);
   c*=1.-.12*(1.-br)*hs*(1.-.7*fc);
   c=mix(c,fogLight(p)*1.8+vec3(.03),br*.5*hs*(1.-.7*fc));
   vec2 q2=vec2((p.x+uT*.11)*3.2,p.y*5.+uT*.02);                       // thinner, quicker wisps in front
   float wv=fb3(q2+vec2(fb3(q2*.5+uT*.05)*1.5,0.));
   c=mix(c,fogLight(p)*1.6+vec3(.025),smoothstep(.5,.85,wv)*.3*smoothstep(-.02,.1,p.y-uHy)*(1.-.7*fc));}
  float lit=0.;
  for(int i=0;i<8;i++){
    vec4 M=uM4[i];float al=uA[i].x;if(al<.01)continue;float w=M.z,h=w*.5625,fi=float(i);
    vec2 C=vec2(M.x,M.y+h*.5)+vec2(.04*(vn(vec2(uT*.07,fi))-.5),.0)*w;
    vec2 d=pw-C; float r=length(d/vec2(1.,1.1))/w, an=atan(d.y,d.x);
    vec3 Tin=vec3(1.); float Ts=1.;
    for(int k=0;k<4;k++){vec2 sp=mix(pw,C,float(k)/4.);
      vec2 Cb=vec2(M.x,M.y+h*.5); vec2 uv=picUV(sp,Cb); float dc=length(sp-Cb);
      if(dc<uRc*1.2){
        float e=smoothstep(uRc*1.2,0.,dc)*smoothstep(uHy+.03,uHy+.16,sp.y);   // never print the picture onto the sun at the horizon
        vec3 im=blockImg(i,uv,k==0?1.5:3.5,0.); float lu=dot(im,vec3(.3,.5,.2));
        if(k==0)Tin=mix(vec3(1.),mix(vec3(lu),im,.35)*1.7+.04,e*.75);
        else Ts*=mix(1.,smoothstep(.04,.45,lu)*.8+.2,e*.5);}}
    float core=(exp(-r/.12)*.6+exp(-r/.35)*.5+exp(-r/1.2)*.2)*mix(1.,Ts,.4);
    // sunlight from the horizon sun grazing the picture's edge: shafts start at the rim tangents and
    // fan out away from the sun, so they follow the picture wherever it moves
    vec2 Lp=lightPos(); vec2 vc=C-Lp, vp=pw-Lp; float dC=length(vc), dP=length(vp);
    float rcE=mix(uRc,h*.62,uA[i].w)*.82; float sA=clamp(rcE/dC,0.,.97);
    float alp=asin(sA), tng=dC*sqrt(1.-sA*sA);
    float th=acos(clamp(dot(vc,vp)/(dC*dP+1e-5),-1.,1.));
    float sAn=atan(vp.y,vp.x);
    float streak=.35+.65*pow(vn(vec2(sAn*90.,uT*.05)),2.);
    float lob=exp(-pow((th-alp)/.15,2.))*streak*smoothstep(tng*.85,tng*1.05,dP)*exp(-max(dP-tng,0.)/.3);
    lob*=.1*(.8+.2*sin(uT*.4+fi));
    float shade=smoothstep(alp,alp-.08,th)*smoothstep(tng,tng*1.15,dP);
    c*=1.-.12*shade*al*(1.-uA[i].w);
    core=((exp(-r/.12)*.6+exp(-r/.35)*.5)*mix(1.,Ts,.4)+exp(-r/1.2)*.12*smoothstep(uRc*1.6,uRc*.5,r*w))*.6;
    vec3 T=Tin;
    float fl=.75+.25*smoothstep(.25,.75,fb3(vec2(uT*.11,fi*5.3)));
    fl=mix(fl,1.,max(uA[i].y,uA[i].w));
    vec3 lc=vec3(1.,.97,.93);
    c+=lc*(core+lob)*T*al*fl*(1.-.75*uA[i].w);
    {float rr=r, ag=an;
     float ray=pow(vn(vec2(cos(ag)*6.+fi*3.,sin(ag)*6.+uT*.18)),3.)*.8+pow(vn(vec2(cos(ag)*17.-uT*.12,sin(ag)*17.+fi)),4.)*.6;
     ray*=.6+.4*sin(uT*.5+fi*2.+ag*3.);                                         // slowly breathing
     float fall=smoothstep(.3,.55,rr)*exp(-max(rr-.5,0.)/.8);
     c+=lc*ray*fall*.045*al*fl*(1.-.6*uA[i].w)*(.6+.4*fogD(pw,1.4));}
    lit+=(lob*4.+core*.25)*al*(1.-uA[i].w);
  }
  c+=bl;
  

  vec3 cF0=c;
  if(uFH<.999){
    float hw=.5*uR.x/uR.y;
    float Zf=2.0, ht=.2, Xf=(.22*hw)*Zf;
    vec2 f0=vec2(Xf/Zf,uHy-CH/Zf); float sc=ht/Zf;
    vec2 q=(p-f0)/sc;
    if(abs(q.x)<2.&&q.y>-1.1&&q.y<2.2){
      float burst=uFp>0.?pow(sin(3.14159*uFp),.6):0.;          // only when the pose changes: slices tear sideways
      float st=floor(uT*14.);
      float band=floor(q.y*30.);
      float sh=(h21(vec2(band,st))-.5)*.35*burst*step(.5,h21(vec2(band+5.,st)));
      float fh=smoothstep(0.,1.,uFh);
      float pz=uFx*fh;                                                  // prism: slices tear while the echoes spread
      sh+=(h21(vec2(band,st+3.))-.5)*.12*pz*step(.7,h21(vec2(band+9.,st)));
      vec2 qg=q+vec2(sh,0.);
      // prism echoes: the outline repeats outward in layers, each split into red / green / blue
      if(pz>.001){vec2 cn=vec2(0.,.5);
        for(int j=1;j<6;j++){float fj=float(j),sj=1.+.17*fj*pz;
          for(int ch=0;ch<3;ch++){float o=(float(ch)-1.)*.035*fj*pz;
            vec2 qj=(qg-cn-uFm*.09*fj*pz)/(sj+o)+cn; /* each layer leans further toward the pointer */ float dj=figSDF(qj)*(sj+o);
            float pj=1.6/(uR.y*sc);
            float ring=smoothstep(1.3*pj,0.,abs(dj))*(1.-fj/6.5)*pz;
            vec3 cc=ch==0?vec3(1.,.35,.25):(ch==1?vec3(.35,1.,.45):vec3(.35,.5,1.));
            c+=cc*ring*.42;}}}
      float d=figSDF(qg);
      float px=1.6/(uR.y*sc);
      float m=smoothstep(px,-px,d);
      vec3 bodyC=vec3(.0015,.0015,.002);                                          // solid black; only the outline catches light
      float keep=1.-fh*(uFx>.5?.55:1.);                               // fade: gone; prism: the body turns half see-through
      m*=keep;
      c=mix(c,bodyC,m);
      // strong backlit rim: hair and shoulders glow, catching the sun and the sea glitter
      vec2 gN=figTex(qg).yz; gN/=max(length(gN),1e-5);
      float facing=pow(clamp(dot(gN,normalize(vec2(-f0.x*.8,1.))),0.,1.),1.5);
      float rim=smoothstep(1.,.0,abs(d)/px)*smoothstep(-1.2,.2,d/px);       // a 1-2 pixel band right on the outline, never inside the body
      float hairK=smoothstep(.84,.97,qg.y);
      vec3 rc=mix(lightColAt(p),vec3(1.,.97,.9),.5);
      c+=rc*rim*(.03+.97*facing)*.7*(.85+.3*vn(vec2(qg.y*90.,uT*.5)))*(1.-fh)+rc*rim*.9*pz;
      // reflection on the wet sand
      float dr=figSDF(vec2(q.x+.02*sin(q.y*40.+uT*2.),-q.y*1.05));
      c=mix(c,c*.45,smoothstep(px*3.,-px*3.,dr)*.5*step(q.y,0.)*smoothstep(-.6,0.,q.y)*keep);
    }
  }
  c=mix(c,cF0,uFH);   // the figure goes transparent so the stretch of the flight does not show on him
  // Floating dust motes illuminated inside the Tyndall beams
  for(int l=0;l<2;l++){float fl=float(l), sc=uR.y/(9.+fl*7.);
    vec2 q=p*sc+vec2(uT*(.6+fl*.4),-uT*(.25+fl*.2))+vec2(fl*31.,0.);
    vec2 gi=floor(q); float gh=h21(gi+fl*5.);
    vec2 o2=vec2(h21(gi+2.),h21(gi+7.))*.6+.2+.15*vec2(sin(uT*.7+gh*20.),cos(uT*.5+gh*30.));
    float dt=smoothstep(.12+.08*fl,.0,length(fract(q)-o2))*step(.82,gh)*(.55+.45*sin(uT*(1.+2.*gh)+gh*40.));
    c+=vec3(1.,.88,.66)*dt*min(lit,1.6)*(.9-.3*fl);}
  return c;
}

vec3 scene(vec2 p,out bool und){
  float ly=uCam+(p.y-uHy)*.45;
  float wl=.014*sin(p.x*6.+uT*1.3)+.007*sin(p.x*15.-uT*2.1)+.004*sin(p.x*31.+uT*3.);
  und=ly<wl;
  vec3 c=aboveScene(p);
  c+=dust(p,und);
  float dl=ly-wl;
  float m=exp(-abs(dl)/.006)*(.6+.4*vn(vec2(p.x*30.,uT*2.)));
  vec3 rb=.5+.5*cos(6.28*(p.x*.8+dl*30.+vec3(0.,.33,.67)));
  c+=m*(vec3(.75,.82,.86)*.35+rb*.08)*smoothstep(.6,.0,abs(uCam));
  return c;
}

void main(){
  vec2 p=(gl_FragCoord.xy-.5*uR)/uR.y;
  // camera: pan, focal length about the horizon centre, then a dolly forward over the water.
  // The ground is the plane seen at depth Z=1/(hy-y); moving the camera forward by D means a pixel that now
  // sees depth Z saw Z+D before, so we look the colour up there (sky and far hills sit at infinity).
  p-=uCm.zw; p=vec2(0.,uHy)+(p-vec2(0.,uHy))/uCm.y;
  if(uCm.x>0.&&p.y<uHy){float Zc=1./(uHy-p.y),Zo=Zc+uCm.x;p=vec2(p.x*Zc/Zo,uHy-1./Zo);}
  bool und; vec3 c=scene(p,und);
  // shrink_film v1
  c=pow(max(c,0.),vec3(1.05)); c=1.-exp(-c*1.5);
  vec2 v=gl_FragCoord.xy/uR-.5; c*=1.-.5*dot(v,v)*1.6;
  c+=(h21(gl_FragCoord.xy+fract(uT)*100.)-.5)*.01;
  o=vec4(c,1.);
}`;
function sh(t, s) {
  const x = gl.createShader(t);
  gl.shaderSource(x, s);
  gl.compileShader(x);
  if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) {
    console.error(gl.getShaderInfoLog(x));
    throw gl.getShaderInfoLog(x);
  }
  return x;
}
const pr = gl.createProgram();
gl.attachShader(pr, sh(gl.VERTEX_SHADER, VS));
gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
gl.linkProgram(pr);
gl.useProgram(pr);
gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
const U = {};
['uTime', 'uR', 'uMs', 'uT', 'uCam', 'uHy', 'uWet', 'uMode', 'uFl', 'uNL', 'uM4', 'uA', 'uAt', 'uPo', 'uVid', 'uHi', 'uVi', 'uVr', 'uHo', 'uRg', 'uVl', 'uRc', 'uVc', 'uVe', 'uSun', 'uBV', 'uFG', 'uPose', 'uTxF', 'uFp', 'uFh', 'uFx', 'uFm'].forEach(n => U[n] = gl.getUniformLocation(pr, n));
function mkTex(unit) {
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([0, 0, 0, 255]));
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
function up(unit, tex, src) {
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, src);
  gl.generateMipmap(gl.TEXTURE_2D);
}
const tAt = mkTex(0),
  tPo = mkTex(1),
  tVid = mkTex(2),
  tHi = mkTex(3);
gl.uniform1i(U.uAt, 0);
gl.uniform1i(U.uPo, 1);
gl.uniform1i(U.uVid, 2);
gl.uniform1i(U.uHi, 3);
{
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE5);
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.NEAREST);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([255, 128, 128, 255]));
  gl.uniform1i(gl.getUniformLocation(pr, 'uFig'), 5);
  gl.uniform4f(gl.getUniformLocation(pr, 'uCm'), 0, 1, 0, 0);
  gl.activeTexture(gl.TEXTURE0);
  const im = new Image();
  im.onload = () => {
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
    try {
      const w = im.width,
        h = im.height,
        c2 = document.createElement('canvas');
      c2.width = w;
      c2.height = h;
      const x2 = c2.getContext('2d', {
        willReadFrequently: true
      });
      x2.drawImage(im, 0, 0);
      const D = x2.getImageData(0, 0, w, h).data;
      const fb = gl.createFramebuffer();
      gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      let dm = 0;
      const px = new Uint8Array(4);
      for (let n = 0; n < 32; n++) {
        const X = (n * 331 + 97) % w,
          Y = (n * 173 + 41) % h;
        gl.readPixels(X, Y, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, px);
        const j = (Y * w + X) * 4;
        dm = Math.max(dm, Math.abs(px[0] - D[j]), Math.abs(px[1] - D[j + 1]), Math.abs(px[2] - D[j + 2]));
      }
      gl.bindFramebuffer(gl.FRAMEBUFFER, null);
      gl.deleteFramebuffer(fb);
      if (dm > 2) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, D);
      try {
        window.top.__blEv && window.top.__blEv.push((window.top.performance.now() / 1000).toFixed(1) + 's  ' + dm);
      } catch (e) {}
    } catch (e) {}
    gl.activeTexture(gl.TEXTURE0);
  };
  im.src = window.__u('../kit/fig_sdf.png');
}
const at = document.createElement('canvas');
at.width = 2048;
at.height = 2048;
function laurel(x, cx, cy, R, side) {
  x.save();
  x.lineWidth = 3;
  x.beginPath();
  for (let k = 0; k <= 40; k++) {
    const s = .12 * Math.PI + k / 40 * .74 * Math.PI;
    const px = cx + side * R * .5 * Math.sin(s),
      py = cy + R * Math.cos(s);
    k ? x.lineTo(px, py) : x.moveTo(px, py);
  }
  x.stroke();
  for (let k = 0; k < 9; k++) {
    const s = .16 * Math.PI + k / 8 * .68 * Math.PI;
    const px = cx + side * R * .5 * Math.sin(s),
      py = cy + R * Math.cos(s);
    const a = Math.atan2(-R * Math.sin(s), side * R * .5 * Math.cos(s));
    for (const o of [-1, 1]) {
      x.save();
      x.translate(px, py);
      x.rotate(a + o * .6);
      x.beginPath();
      const L = 40 - k * 2;
      x.ellipse(L * .5, 0, L * .55, L * .2, 0, 0, Math.PI * 2);
      x.fill();
      x.restore();
    }
  }
  x.restore();
}
const LOGO = {};
function logoMask(src, useAlpha) {
  const im = new Image();
  im.onload = () => {
    const c = document.createElement('canvas');
    c.width = im.width;
    c.height = im.height;
    const x = c.getContext('2d');
    x.drawImage(im, 0, 0);
    const d = x.getImageData(0, 0, c.width, c.height);
    for (let k = 0; k < d.data.length; k += 4) {
      const l = useAlpha ? d.data[k + 3] : Math.min(255, (d.data[k] * .3 + d.data[k + 1] * .5 + d.data[k + 2] * .2) * 1.4);
      d.data[k] = l;
      d.data[k + 1] = 0;
      d.data[k + 2] = 0;
      d.data[k + 3] = 255;
    }
    x.putImageData(d, 0, 0);
    LOGO[src.slice(src.indexOf('film/'))] = c;
    drawAtlas();
    if (Q.has('still')) window.requestAnimationFrame(frame);
  };
  im.src = src;
}
for (const n of ['north', 'neon', 'orbit', 'garden', 'salt']) logoMask(window.__u('@@/film/' + n + '.png'), true);
function drawAtlas() {
  const x = at.getContext('2d');
  x.globalCompositeOperation = 'source-over';
  x.fillStyle = '#000';
  x.fillRect(0, 0, 2048, 2048);
  x.globalCompositeOperation = 'lighter';
  WORKS.forEach((w, i) => {
    x.save();
    x.translate(i % 2 * 1024, Math.floor(i / 2) * 512);
    x.textAlign = 'center';
    x.textBaseline = 'middle';
    const AW = w.gold ? '#f00' : '#0f0';
    x.fillStyle = AW;
    x.strokeStyle = AW;
    const fit = (t, f, max) => {
      x.font = f;
      const m = x.measureText(t).width;
      if (m > max) x.font = f.replace(/(\d+)px/, (a, n) => Math.floor(n * max / m) + 'px');
    };
    if (w.badge) {
      const bw = 470,
        bh = 230,
        bx = 512 - bw / 2,
        by = 40;
      x.beginPath();
      x.roundRect(bx, by, bw, bh, 34);
      x.fill();
      x.globalCompositeOperation = 'source-over';
      x.fillStyle = '#000';
      x.letterSpacing = '0px';
      x.font = '900 178px "Big Shoulders Display","GAON Event Sans", Impact, sans-serif';
      x.fillText(w.badge, 512, by + bh / 2 + 8);
      x.globalCompositeOperation = 'lighter';
      x.fillStyle = AW;
      x.letterSpacing = '6px';
      fit(w.cap, '600 34px Inter, "GAON Event Sans", system-ui, sans-serif', 900);
      x.fillText(w.cap, 512, w.capY);
    } else if (w.logo && !LOGO[w.logo]) {} else if (w.logo) {
      const L = LOGO[w.logo],
        hh = w.logoH,
        ww = L.width * hh / L.height;
      x.drawImage(L, 512 - ww / 2, w.logoY, ww, hh);
      x.letterSpacing = '4px';
      fit(w.cap, '600 34px Inter, "GAON Event Sans", system-ui, sans-serif', 900);
      x.fillText(w.cap, 512, w.capY);
    } else if (w.multi) {
      const n = w.multi.length,
        sp = 1000 / n;
      w.multi.forEach((m, j) => {
        const cx = 12 + sp * (j + .5);
        if (j > 0) x.fillRect(12 + sp * j - 1, 96, 2, 100);
        x.letterSpacing = '2px';
        fit(m[0], '600 20px Inter, "GAON Event Sans", system-ui, sans-serif', sp * .84);
        x.fillText(m[0], cx, 118);
        x.letterSpacing = '1px';
        fit(m[1], '700 50px "Big Shoulders Display","GAON Event Sans", Impact, sans-serif', sp * .86);
        x.fillText(m[1], cx, 168);
      });
      x.letterSpacing = '5px';
      x.font = '500 30px Inter, "GAON Event Sans", system-ui, sans-serif';
      x.globalAlpha = .85;
      x.fillText(w.sub, 512, 262);
      x.globalAlpha = 1;
      x.fillRect(512 - 200, 306, 400, 3);
    } else {
      x.letterSpacing = '4px';
      fit(w.org, '600 38px Inter, "GAON Event Sans", system-ui, sans-serif', 700);
      const ow = x.measureText(w.org).width;
      x.fillText(w.org, 512, 70);
      x.letterSpacing = '3px';
      fit(w.aw, '700 150px "Big Shoulders Display","GAON Event Sans", Impact, sans-serif', 720);
      x.fillText(w.aw, 512, 180);
      const aw = Math.max(ow, x.measureText(w.aw).width);
      x.letterSpacing = '5px';
      x.font = '500 32px Inter, "GAON Event Sans", system-ui, sans-serif';
      x.globalAlpha = .8;
      x.fillText(w.sub, 512, 284);
      x.globalAlpha = 1;
      if (w.laurel) {
        laurel(x, 512 - Math.min(370, Math.max(300, aw / 2 + 70)), 178, 128, -1);
        laurel(x, 512 + Math.min(370, Math.max(300, aw / 2 + 70)), 178, 128, 1);
      } else x.fillRect(512 - 200, 330, 400, 3);
    }
    x.fillStyle = AW;
    x.letterSpacing = '4px';
    fit(w.t, '700 ' + (w.tF || 92) + 'px "Big Shoulders Display","GAON Event Sans", Impact, sans-serif', 700);
    x.fillText(w.t, 512, w.tY || (w.logo ? 418 : 394));
    x.letterSpacing = '12px';
    x.font = '600 36px Inter, "GAON Event Sans", system-ui, sans-serif';
    fit(w.role, '600 36px Inter, "GAON Event Sans", system-ui, sans-serif', 820);
    x.fillText(w.role, 517, w.sY || (w.logo ? 484 : 462));
    x.restore();
  });
  x.globalCompositeOperation = 'source-over';
  {
    const d = x.getImageData(0, 0, 2048, 2048),
      q = d.data;
    const M = document.createElement('canvas');
    M.width = M.height = 2048;
    const mc = M.getContext('2d'),
      o = mc.createImageData(2048, 2048),
      p = o.data;
    for (let k = 0; k < q.length; k += 4) {
      p[k] = p[k + 1] = p[k + 2] = 255;
      p[k + 3] = q[k];
      q[k + 1] = 0;
      q[k + 2] = 0;
    }
    mc.putImageData(o, 0, 0);
    x.putImageData(d, 0, 0);
    const glow = (rad, col, gain) => {
      const T = document.createElement('canvas');
      T.width = T.height = 2048;
      const tc = T.getContext('2d');
      tc.filter = `blur(${rad}px)`;
      tc.drawImage(M, 0, 0);
      tc.filter = 'none';
      tc.globalCompositeOperation = 'source-in';
      tc.fillStyle = col;
      tc.fillRect(0, 0, 2048, 2048);
      x.globalCompositeOperation = 'lighter';
      for (let g = 0; g < gain; g++) x.drawImage(T, 0, 0);
    };
    glow(9, '#00f', 2);
    glow(30, '#0f0', 3);
    x.globalCompositeOperation = 'source-over';
  }
  up(0, tAt, at);
}
drawAtlas();
Promise.all([document.fonts.load('700 80px "Big Shoulders Display"'), document.fonts.load('600 30px Inter')]).then(drawAtlas).catch(() => {});
const po = document.createElement('canvas');
po.width = 1280;
po.height = 1440;
const pctx = po.getContext('2d');
pctx.fillStyle = '#000';
pctx.fillRect(0, 0, 1280, 1440);
WORKS.forEach((w, i) => {
  if (!w.v) return;
  const im = new Image();
  im.onload = () => {
    pctx.drawImage(im, i % 2 * 640, Math.floor(i / 2) * 360, 640, 360);
    up(1, tPo, po);
  };
  im.src = window.__u('@@/film/' + w.v + '.jpg');
});
up(1, tPo, po);
const hc = document.createElement('canvas');
hc.width = 768;
hc.height = 432;
const hctx = hc.getContext('2d');
let hoIdx = 0,
  hoT = 0,
  vUp = 0;
const mob = () => window.innerWidth < window.innerHeight;
function layout() {
  if (!mob()) return {
    hy: -.26,
    one: [0, -.07, .73],
    focus: [-.2, -.06, .8]
  };
  return {
    hy: -.25,
    one: [0, .06, .40],
    focus: [0, .2, .46]
  };
}
const ORDER = [1, 0, 3, 2, 6, 4, 7, 5];
let cur = 0,
  tr = null,
  ph = 0,
  arrT = -1e9;
const TRS = () => tr && tr.fk ? 1.35 * tr.fk : 1.35;
const FDL = 0.3,
  FDU = 1.35;
let fig = {
  from: 0,
  to: 0,
  t0: -1e9
};
let pendGo = null;
function go(n) {
  if (tr || pendGo || R < .98 || modalOn()) return false;
  const to = cur + n;
  if (to < 0 || to >= ORDER.length) return false;
  if (focus >= 0) {
    closeK();
    pendGo = {
      n,
      t: window.performance.now() + 650
    };
    return true;
  }
  hover = -1;
  tr = {
    from: cur,
    to,
    t0: window.performance.now(),
    dir: n,
    fk: window.__fast || 1
  };
  window.setTimeout(() => {
    try {
      window.top !== window && window.top.__filmGl && window.top.__filmGl();
    } catch (e) {}
  }, Math.round(300 * (window.__fast || 1)));
  {
    const nw = window.performance.now();
    const fk = window.__fast || 1;
    fig = {
      from: fig.to,
      to,
      t0: Math.max(nw + FDL * fk * 1000, fig.t0 + (fig.du || FDU) * 1000),
      du: FDU * fk
    };
  }
  return true;
}
function turn(n) {
  go(n);
}
const shownK = () => ORDER[tr ? ph < .5 ? tr.from : tr.to : cur];
let W = 0,
  H = 0,
  dpr = 1;
const FSC = [.6, .7, .85, 1, 1.25, 1.5],
  FQ = (() => {
    try {
      return new URLSearchParams(window.top.location.search).get('fq');
    } catch (e) {
      return null;
    }
  })();
let fI = (() => {
    try {
      const v = window.sessionStorage.getItem('blFilmI');
      if (v != null) return +v;
    } catch (e) {}
    return 3;
  })(),
  fAcc = 0,
  fN = 0,
  fT = 0,
  fFail = 99;
let fSync = 0,
  fUp = 0;
function fPace(now) {
  if (FQ || window.__fDpr || Q.has('still') || Q.has('rec')) return;
  if (!mob() && (fSync = (fSync + 1) % 30) === 1) {
    try {
      const v = window.sessionStorage.getItem('blFilmI'),
        sq = +window.sessionStorage.getItem('blSeaQ');
      const t = v != null ? +v : sq >= 4 ? 1 : fI;
      if (t !== fI) {
        fI = t;
        size();
        if (typeof sizeFb === 'function') sizeFb();
      }
    } catch (e) {}
  }
  const d = now - last;
  if (d < 250) {
    fAcc += d;
    fN++;
  }
  if (now - fT < 2000 || fN < 10) return;
  const ms = fAcc / fN;
  fAcc = fN = 0;
  fT = now;
  try {
    if (window.top.__blLoadBusy && window.top.__blLoadBusy()) return;
  } catch (e) {}
  const top_ = Math.min(FSC.length - 1, mob() ? 3 : 5);
  if (ms > 40 && fI > 0) {
    fFail = Math.min(fFail, fI);
    fI--;
    fUp = 0;
  } else if (fUp && ms > 21 && fI > 0) {
    fFail = Math.min(fFail, fI);
    fI--;
    fUp = 0;
  } else if (ms < 18.5 && fI < top_ && fI + 1 < fFail && FSC[fI + 1] <= (window.devicePixelRatio || 1)) {
    fI++;
    fUp = 1;
  } else {
    fUp = 0;
    return;
  }
  try {
    window.sessionStorage.setItem('blFilmI', fI);
  } catch (e) {}
  try {
    window.top.__blEv && window.top.__blEv.push((window.top.performance.now() / 1000).toFixed(1) + 's  ' + FSC[fI]);
  } catch (e) {}
  size();
  if (typeof sizeFb === 'function') sizeFb();
}
function size() {
  dpr = (s => {
    try {
      return window.top.__blCap ? window.top.__blCap(s) : s;
    } catch (e) {
      return s;
    }
  })(Math.min(window.devicePixelRatio || 1, window.__fDpr || (FQ === 'hi' ? 1.25 : FQ === 'low' ? .8 : FSC[fI])));
  window.__fSize = size;
  W = cv.width = Math.round(window.innerWidth * dpr);
  H = cv.height = Math.round(window.innerHeight * dpr);
  gl.viewport(0, 0, W, H);
}
const PFS = `#version 300 es
precision highp float;uniform sampler2D uS;uniform vec2 uR;uniform float uK;out vec4 o;
void main(){vec2 uv=gl_FragCoord.xy/uR; vec2 q=(uv-.5)*vec2(uR.x/uR.y,1.);
  float e=length(q*vec2(.78,1.2)); float b=smoothstep(.3,.9,e)*uK;
  vec3 c=texture(uS,uv).rgb;
  if(b>.005){float l=b*3.4; vec3 a=vec3(0.); vec2 px=exp2(l)*1.6/uR;
    for(int i=0;i<10;i++){float fi=float(i),an=fi*2.39996+.7,r=sqrt((fi+.5)/10.);
      vec2 o2=vec2(cos(an),sin(an))*r*px;
      vec2 ca=(uv-.5)*b*.006;                                  // a touch of lens fringing at the edges
      a+=vec3(textureLod(uS,uv+o2+ca,l*.75).r,textureLod(uS,uv+o2,l*.75).g,textureLod(uS,uv+o2-ca,l*.75).b);}
    c=mix(c,a/10.,smoothstep(0.,.3,b));}
  o=vec4(c,1.);}`;
const pp = gl.createProgram();
gl.attachShader(pp, sh(gl.VERTEX_SHADER, VS));
gl.attachShader(pp, sh(gl.FRAGMENT_SHADER, PFS));
gl.bindAttribLocation(pp, 0, 'a');
gl.linkProgram(pp);
const PU = {
  S: gl.getUniformLocation(pp, 'uS'),
  R: gl.getUniformLocation(pp, 'uR'),
  K: gl.getUniformLocation(pp, 'uK')
};
const sTex = gl.createTexture(),
  sFb = gl.createFramebuffer();
function sizeFb() {
  gl.activeTexture(gl.TEXTURE7);
  gl.bindTexture(gl.TEXTURE_2D, sTex);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, sFb);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sTex, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
window.addEventListener('resize', () => {
  size();
  sizeFb();
});
size();
sizeFb();
const st = WORKS.map(() => ({
  a: 0,
  h: 0,
  f: 0
}));
let hover = -1,
  focus = -1,
  mx = 0,
  my = 0,
  smx = 0,
  smy = 0;
let R = 0,
  Rt = 1,
  auto = true,
  t0 = window.performance.now(),
  wet = 0,
  lastCam = null;
let mode = 0,
  flashT = -9;
const vids = WORKS.map(w => {
  const v = document.createElement('video');
  if (!w.v || w.novid) return v;
  v.muted = true;
  v.loop = true;
  v.playsInline = true;
  v.preload = 'auto';
  v.src = window.__u('@@/film/' + w.v + (mob() ? '_m' : '_d') + '.mp4');
  return v;
});
let active = -1,
  vr = 0;
function boxes() {
  const L = layout(),
    O = L.one,
    sc = 1;
  return WORKS.map((w, i) => {
    const s = st[i],
      dep = 1;
    let ww = O[2] * sc,
      cx = O[0] + smx * .03,
      by = O[1] + O[2] * .5625 * (1 - sc) * .5 + smy * .015;
    if (i === focus) {
      cx += (L.focus[0] - cx) * s.f;
      by += (L.focus[1] - by) * s.f;
      ww += (L.focus[2] - ww) * s.f;
    }
    return [cx, by, ww, dep];
  });
}
function pick(px, py) {
  const p = [(px * dpr - .5 * W) / H, (.5 * H - py * dpr) / H];
  const B = boxes();
  let best = -1,
    bd = 1e9;
  B.forEach((b, i) => {
    if (i !== shownK()) return;
    if (p[0] > b[0] - b[2] / 2 && p[0] < b[0] + b[2] / 2 && p[1] > b[1] && p[1] < b[1] + b[2] * .5625 && b[3] < bd) {
      bd = b[3];
      best = i;
    }
  });
  return best;
}
function setActive(k) {
  if (k === active) return;
  if (active >= 0) vids[active].pause();
  active = k;
  vr = 0;
  if (k >= 0) vids[k].play().catch(() => {});
}
let shut = -1;
function openK(k) {
  focus = k;
  hover = -1;
  setActive(k);
}
function closeK() {
  if (focus < 0) return;
  shut = focus;
  st[focus].hold = window.performance.now() + 380;
  focus = -1;
  setActive(-1);
}
let figH = 0,
  figHit = false,
  fmx = 0,
  fmy = 0;
const FX = new URLSearchParams(window.location.search).get('fx') === 'fade' ? 0 : 1;
function onFig(cx, cy) {
  const p = [(cx - window.innerWidth / 2) / window.innerHeight, (window.innerHeight / 2 - cy) / window.innerHeight],
    hw = .5 * window.innerWidth / window.innerHeight,
    fx = .22 * hw,
    fy = layout().hy - .3 / 2;
  return Math.abs(p[0] - fx) < .045 && p[1] > fy - .005 && p[1] < fy + .11;
}
window.addEventListener('pointerdown', e => {
  if (e.pointerType === 'touch') figHit = onFig(e.clientX, e.clientY);
});
window.addEventListener('pointerup', e => {
  if (e.pointerType === 'touch') figHit = false;
});
window.addEventListener('pointercancel', () => {
  figHit = false;
});
window.addEventListener('pointermove', e => {
  if (e.pointerType !== 'touch') figHit = onFig(e.clientX, e.clientY);
  mx = e.clientX / window.innerWidth * 2 - 1;
  my = -(e.clientY / window.innerHeight * 2 - 1);
  if (e.pointerType === 'touch') return;
  const k = pick(e.clientX, e.clientY);
  cv.style.cursor = k >= 0 && focus < 0 ? 'pointer' : 'default';
});
window.addEventListener('click', e => {
  if (e.target.closest('#lang') || e.target.closest('#ui') || e.target.closest('#pv') || e.target.closest('#player') || e.target.closest('#ext') || modalOn()) return;
  if (e.target.closest('#info .x')) {
    closeK();
    return;
  }
  if (e.target.closest('#info')) return;
  if (R < .85 || tr) return;
  const k = pick(e.clientX, e.clientY);
  if (k >= 0 && focus < 0) openK(k);else if (focus >= 0) closeK();
});
window.addEventListener('keydown', e => {
  if (modalOn()) {
    if (e.key === 'Escape') {
      closeExt();
      if (!extd.classList.contains('on')) closePlayer();
    }
    return;
  }
  if (e.key === 'ArrowRight') turn(1);
  if (e.key === 'ArrowLeft') turn(-1);
  if (e.key === 'Escape') closeK();
  if (e.key === 'a') setMode(0);
  if (e.key === 'b') setMode(1);
});
let wx = 0,
  wy = 0;
window.addEventListener('wheel', e => {
  if (modalOn()) return;
  if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
    wx += e.deltaX;
    if (Math.abs(wx) > 80) {
      turn(Math.sign(wx));
      wx = 0;
    }
    return;
  }
  if (Rt >= 1 && R > .98 && (e.deltaY > 0 || cur > 0 || tr)) {
    wy += e.deltaY;
    if (Math.abs(wy) > 70) {
      go(Math.sign(wy));
      wy = 0;
    }
    return;
  }
  auto = false;
}, {
  passive: true
});
let ty0 = null,
  tx0 = null,
  tx1 = null,
  tyS = null,
  tyE = null;
window.addEventListener('touchstart', e => {
  ty0 = tyS = tyE = e.touches[0].clientY;
  tx0 = tx1 = e.touches[0].clientX;
}, {
  passive: true
});
window.addEventListener('touchend', () => {
  if (tx0 != null && Math.abs(tx1 - tx0) > 50 && Math.abs(tx1 - tx0) > Math.abs(tyE - tyS)) turn(tx1 < tx0 ? 1 : -1);else if (tyS != null && Rt >= 1 && R > .98 && Math.abs(tyE - tyS) > 60) go(tyE > tyS ? 1 : -1);
  tx0 = tyS = null;
}, {
  passive: true
});
window.addEventListener('touchmove', e => {
  if (ty0 == null) return;
  tx1 = e.touches[0].clientX;
  tyE = e.touches[0].clientY;
  if (Math.abs(tx1 - tx0) > 30) return;
  const y = e.touches[0].clientY;
  if (Rt >= 1 && R > .98 && (y >= ty0 || cur > 0)) {
    ty0 = y;
    return;
  }
  auto = false;
  ty0 = y;
}, {
  passive: true
});
function setMode(m) {
  mode = m;
  flashT = window.performance.now();
}
const Q = new URLSearchParams(window.location.search);
{
  const b = document.getElementById('pvb'),
    pv = document.getElementById('pv'),
    fr = document.getElementById('pvf');
  if (Q.has('pv')) b.parentNode.remove();else {
    const fit = () => {
      fr.style.transform = 'scale(' + Math.min(1, (window.innerHeight - 40) / 864, (window.innerWidth - 40) / 410) + ')';
    };
    b.onclick = () => {
      const on = !pv.classList.contains('on');
      pv.classList.toggle('on', on);
      b.textContent = on ? '' : '';
      b.classList.toggle('on', on);
      if (on && !fr.src) fr.src = window.location.pathname + '?pv=1';
      fit();
    };
    window.addEventListener('resize', fit);
  }
}
if (Q.has('m')) setMode(+Q.get('m'));
if (Q.has('r')) {
  R = Rt = +Q.get('r');
  auto = false;
}
if (Q.has('k')) {
  cur = +Q.get('k');
  fig.from = fig.to = cur;
}
if (Q.has('v')) tr = {
  from: +Q.get('k') || 0,
  to: (+Q.get('k') || 0) + 1,
  t0: window.performance.now() - +Q.get('v') * TRS() * 1000,
  dir: 1
}, ph = +Q.get('v');
if (Q.has('f')) {
  focus = +Q.get('f');
  setActive(focus);
}
if (Q.has('h')) {
  hover = +Q.get('h');
  setActive(hover);
}
let last = window.performance.now(),
  T0 = window.performance.now(),
  arrived = false;
window.__fT = () => (window.performance.now() - T0) / 1000;
window.__fSet = v => {
  T0 = window.performance.now() - v * 1000;
};
const ease = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
let skipF = false,
  vidF = false;
function frame(now) {
  if (mob() && !Q.has('still') && !Q.has('rec') && now - last < 28) {
    window.requestAnimationFrame(frame);
    return;
  }
  try {
    window.top.__blDraw = (window.top.__blDraw || 0) + 1;
  } catch (e) {}
  fPace(now);
  gl.useProgram(pr);
  gl.bindFramebuffer(gl.FRAMEBUFFER, sFb);
  const dt = Math.min(.05, (now - last) / 1000);
  last = now;
  const T = (now - T0) / 1000 + (+Q.get('t') || 0);
  if (auto) R = Math.min(1, (now - t0) / 1000 / 7);else R += (Rt - R) * (1 - Math.exp(-dt * 4));
  const L = layout(),
    snap = Q.has('r');
  const cam = -1.5 + 1.8 * ease(R);
  if (lastCam !== null && lastCam < 0 && cam >= 0) wet = 1;
  if (cam < 0) wet = 0;
  lastCam = cam;
  wet = Math.max(0, wet - dt / 3.2);
  if (!arrived && R > .8) {
    arrived = true;
    flashT = now;
    arrT = snap ? now - 1e5 : now;
  }
  if (R < .6) arrived = false;
  smx += (mx - smx) * (1 - Math.exp(-dt * 2));
  smy += (my - smy) * (1 - Math.exp(-dt * 2));
  const show = Math.min(1, Math.max(0, (R - .5) / .35));
  st.forEach((s, i) => {
    const app = Math.min(1, Math.max(0, (now - arrT) / 1000 / 1.4));
    let ta = i === ORDER[cur] && !tr ? show * app : 0;
    if (tr) {
      const e0 = .32,
        e1 = .68;
      let x = Math.min(1, Math.max(0, (ph - e0) / (e1 - e0)));
      if (x > 0 && x < 1) x = Math.floor(now / 33) * 7919 % 13 / 12 < x ? 1 : 0;
      if (i === ORDER[tr.from]) ta = show * (1 - x);
      if (i === ORDER[tr.to]) ta = show * x;
    }
    s.a += (ta - s.a) * (snap || tr ? 1 : 1 - Math.exp(-dt * 2.5));
    s.h += (((hover === i || Q.has('h') && +Q.get('h') === i) && focus < 0 ? 1 : 0) - s.h) * (snap ? 1 : 1 - Math.exp(-dt * 4));
    s.f += ((focus === i ? 1 : 0) - s.f) * (snap ? 1 : 1 - Math.exp(-dt * 2.2));
    {
      const tg = focus === i || now < (s.hold || 0) ? 0 : 1;
      if (s.tv === undefined || snap) s.tv = tg;else s.tv += Math.max(-dt / 1.1, Math.min(dt / 1.1, tg - s.tv));
    }
    s.k = focus === i ? s.f : now < (s.hold || 0) ? Math.max(s.k || 0, s.f) : (s.k || 0) * Math.exp(-dt * 3.2);
  });
  if (active >= 0 && vids[active].readyState >= 2) {
    if (now - vUp >= 30) {
      vUp = now;
      up(2, tVid, vids[active]);
    }
    if (now - hoT > 110) {
      hoT = now;
      hoIdx = (hoIdx + 1) % 4;
      hctx.drawImage(vids[active], hoIdx % 2 * 384, Math.floor(hoIdx / 2) * 216, 384, 216);
      up(3, tHi, hc);
    }
    vr = Math.min(1, vr + dt * 2.5);
  } else vr = Math.max(0, vr - dt * 3);
  if (pendGo && now >= pendGo.t) {
    const n = pendGo.n;
    pendGo = null;
    go(n);
  }
  if (tr) {
    ph = Q.has('v') ? +Q.get('v') : (now - tr.t0) / 1000 / TRS();
    if (ph >= 1) {
      cur = tr.to;
      tr = null;
      ph = 0;
    }
  }
  if (FV) {
    FV.sync();
    info.classList.toggle('on', focus >= 0 && st[focus].f > .6);
    if (focus >= 0 && info.dataset.k != String(focus)) fillInfo(focus);
    document.getElementById('hint').style.opacity = R > .95 && focus < 0 || R < .05 ? 1 : 0;
    window.requestAnimationFrame(frame);
    return;
  }
  const veil = tr ? Math.max(.001, ph) : 0;
  gl.uniform1f(U.uRc, mob() ? .255 : .40);
  {
    const g = window.__tfT == null ? 1 : window.__tfT,
      c = window.__TF == null ? 1 : window.__TF;
    window.__TF = c + (g - c) * .045;
    gl.uniform1f(U.uTxF, window.__TF);
  }
  gl.uniform1f(U.uBV, +(Q.get('bv') || 1));
  gl.uniform1f(U.uFG, +(Q.get('fg') || 6));
  {
    let fp = Q.has('fv') ? +Q.get('fv') : (now - fig.t0) / 1000 / (fig.du || FDU);
    if (!(fp > 0 && fp < 1)) fp = 0;
    if (Q.has('fv')) {
      fig.from = +Q.get('k') || 0;
      fig.to = fig.from + 1;
    }
    const pz = fp > 0 ? fp < .5 ? fig.from : fig.to : now < fig.t0 ? fig.from : fig.to;
    gl.uniform1f(U.uPose, Q.has('pose') ? +Q.get('pose') : pz);
    gl.uniform1f(U.uFp, fp);
  }
  {
    const tg = figHit ? 1 : 0;
    figH = Q.has('fh') ? +Q.get('fh') : Math.max(0, Math.min(1, figH + Math.sign(tg - figH) * Math.min(Math.abs(tg - figH), dt / 1.5)));
    gl.uniform1f(U.uFh, figH);
    gl.uniform1f(U.uFx, FX);
    {
      const hy = layout().hy,
        cx = .22 * .5 * window.innerWidth / window.innerHeight,
        cy = hy - .15 + .05;
      let ox = (mx * window.innerWidth / 2 / window.innerHeight - cx) / .1,
        oy = (my / 2 - cy) / .1;
      if (Q.has('fm')) {
        const v = Q.get('fm').split(',');
        ox = +v[0];
        oy = +v[1];
      }
      const l = Math.hypot(ox, oy);
      if (l > 1) {
        ox /= l;
        oy /= l;
      }
      fmx += (ox - fmx) * (snap ? 1 : 1 - Math.exp(-dt * 4));
      fmy += (oy - fmy) * (snap ? 1 : 1 - Math.exp(-dt * 4));
      gl.uniform2f(U.uFm, fmx, fmy);
    }
  }
  const B = boxes(),
    M = new Float32Array(32),
    A = new Float32Array(32);
  B.forEach((b, i) => {
    M.set(b, i * 4);
    const s = st[i];
    A.set([s.a, s.h, s.tv, s.f], i * 4);
  });
  const ft = (now - flashT) / 1000;
  const fl = ft < 0 || ft > 30 ? 0 : (ft < .04 ? ft / .04 : Math.exp(-(ft - .04) / .18)) * 2.2 + Math.min(1, ft / .04);
  gl.uniform1f(U.uTime, T * .55);
  gl.uniform2f(U.uR, W, H);
  gl.uniform2f(U.uMs, smx, smy);
  gl.uniform1f(U.uT, T);
  gl.uniform1f(U.uCam, cam);
  gl.uniform1f(U.uHy, L.hy);
  gl.uniform1f(U.uWet, wet);
  gl.uniform1f(U.uMode, mode);
  gl.uniform1f(U.uFl, mode === 1 ? snap ? 1 : fl : 1);
  gl.uniform1f(U.uNL, mob() ? 4 : 6);
  gl.uniform4f(U.uRg, 0, 0, 1, 1);
  gl.uniform2f(U.uVl, veil, tr ? Math.min(tr.from, tr.to) : +(Q.get('gm') || 0));
  {
    const tg = (tr ? tr.from + (tr.to - tr.from) * ease(ph) : cur) / (ORDER.length - 1);
    sunS += snap ? tg - sunS : (tg - sunS) * (1 - Math.exp(-dt * 3));
    gl.uniform1f(U.uSun, sunS);
  }
  {
    const b = B[ORDER[tr ? tr.from : cur]];
    gl.uniform3f(U.uVc, b[0], b[1] + b[2] * .5625 * .5, mob() ? .255 : .40);
    gl.uniform2f(U.uVe, b[2] * .56, b[2] * .33);
  }
  gl.uniform4fv(U.uM4, M);
  gl.uniform4fv(U.uA, A);
  gl.uniform1i(U.uVi, active);
  gl.uniform1f(U.uVr, vr);
  gl.uniform1f(U.uHo, hoIdx);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.useProgram(pp);
  gl.activeTexture(gl.TEXTURE7);
  gl.bindTexture(gl.TEXTURE_2D, sTex);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.uniform1i(PU.S, 7);
  gl.uniform2f(PU.R, W, H);
  gl.uniform1f(PU.K, Q.has('blur') ? +Q.get('blur') : 1);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  info.classList.toggle('on', focus >= 0 && st[focus].f > .6);
  if (focus >= 0 && info.dataset.k != String(focus)) fillInfo(focus);
  document.getElementById('hint').style.opacity = R > .95 && focus < 0 || R < .05 ? 1 : 0;
  if (!Q.has('rec') && !(Q.has('still') && ++nF > +(Q.get('still') || 4))) window.requestAnimationFrame(frame);
}
let nF = 0,
  sunS = +(Q.get('k') || 0) / (ORDER.length - 1);
window.__film = {
  get cur() {
    return cur;
  },
  get busy() {
    return !!tr || R < .98;
  },
  n: ORDER.length,
  go,
  set(k) {
    cur = k;
    fig.from = fig.to = k;
    tr = null;
    sunS = k / (ORDER.length - 1);
  },
  get modal() {
    return modalOn();
  }
};
window.requestAnimationFrame(frame);
window.__step = t => {
  last = T0 + t * 1000 - 1000 / 15;
  frame(T0 + t * 1000);
};
window.__def({ fillInfo: () => fillInfo, openPlayer: () => openPlayer, closePlayer: () => closePlayer, askExt: () => askExt, closeExt: () => closeExt, fakeGL: () => fakeGL, sh: () => sh, mkTex: () => mkTex, up: () => up, laurel: () => laurel, logoMask: () => logoMask, drawAtlas: () => drawAtlas, layout: () => layout, go: () => go, turn: () => turn, fPace: () => fPace, size: () => size, sizeFb: () => sizeFb, boxes: () => boxes, pick: () => pick, setActive: () => setActive, openK: () => openK, closeK: () => closeK, onFig: () => onFig, setMode: () => setMode, frame: () => frame });
  },
});
