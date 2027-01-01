GaonEvent.page("G/index", {
  uses: [],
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


html,body{margin:0;background:#000;overflow:hidden;height:100%;color:#eef1f7;font-family:Inter,"GAON Event Sans",system-ui,sans-serif}
canvas{display:block;position:absolute;left:0;top:0;width:100vw;height:100vh}
#ui{position:absolute;top:12px;right:12px;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:6px;z-index:5;max-width:calc(100vw - 24px)}
@media (max-width:520px){#ui button{padding:5px 7px;font-size:10px;letter-spacing:.04em}}
#ui button{font:11px "JetBrains Mono","GAON Event Sans",monospace;letter-spacing:.1em;background:rgba(0,0,0,.45);color:#cfd5e2;border:1px solid rgba(255,255,255,.18);padding:6px 10px;border-radius:2px;cursor:pointer}
#ui button.on{color:#000;background:#e8ecf5}#ui button.off{opacity:.45;text-decoration:line-through}
#ov{mix-blend-mode:screen}
#info{position:absolute;left:50%;bottom:7vh;transform:translate(-50%,12px);width:min(560px,calc(100vw - 32px));box-sizing:border-box;padding:22px 26px 20px;background:rgba(6,6,8,.62);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.12);opacity:0;pointer-events:none;transition:opacity .45s,transform .45s;z-index:6}
@media (max-aspect-ratio:1/1){#info{bottom:4vh}}
#info.on{opacity:1;transform:translate(-50%,0);pointer-events:auto}
#info{visibility:hidden;transition:opacity .45s,transform .45s,visibility 0s .45s}#info.on{visibility:visible;transition:opacity .45s,transform .45s}
#info .k{font:11px "JetBrains Mono","GAON Event Sans",monospace;letter-spacing:.14em;opacity:.7}
#info h3{font:600 38px/1 "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif;letter-spacing:.03em;margin:8px 0 10px}
#info p{margin:0 0 14px;color:#aab1be;font-size:14px;line-height:1.6}
#info a{color:#fff;font-size:14px;text-decoration:none;border-bottom:1px solid rgba(255,255,255,.4)}
#info{max-height:86vh;overflow:auto}#info h3 sup{font-size:.36em;letter-spacing:.06em;margin-left:.12em;vertical-align:top;line-height:1;position:relative;top:.22em;opacity:.85}
#info .aw{color:#e6dcc4;font-size:13px;letter-spacing:.02em}#info .aw:before{content:"";display:inline-block;width:14px;height:1px;background:currentColor;vertical-align:middle;margin-right:8px;opacity:.6}
#info .ft{display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap}#info .ft span{color:#aab1be;font-size:13px;font-style:italic}
#il{display:flex;gap:16px;align-items:center}#il img{opacity:.72}
#ie iframe{width:100%;height:20px;border:0;margin:0 0 14px;display:block}
@media (max-width:520px){#info{padding:18px 18px 16px}#info h3{font-size:30px}#info p{font-size:13px}#il img{zoom:.8}}
#x{position:absolute;right:12px;top:10px;width:28px;height:28px;cursor:pointer}
#x:before,#x:after{content:"";position:absolute;left:5px;top:13px;width:18px;height:1.5px;background:#fff;transform:rotate(45deg)}#x:after{transform:rotate(-45deg)}
#pv{position:absolute;inset:0;background:rgba(0,0,0,.85);display:none;align-items:center;justify-content:center;z-index:9}
#pv iframe{width:390px;height:844px;max-height:92vh;border:1px solid #333;background:#000}
#ik{padding-right:30px}#x:after{content:'';position:absolute;inset:-18px}


#x{right:8px;top:8px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.08);box-shadow:inset 0 0 0 1px rgba(255,255,255,.24);z-index:3;-webkit-tap-highlight-color:transparent;transition:background .2s}
#x:hover,#x:active{background:rgba(255,255,255,.18)}
#x:before,#x:after{content:"";position:absolute;inset:auto;left:50%;top:50%;width:16px;height:1.5px;margin:-.75px 0 0 -8px;background:#fff;border-radius:1px;transform:rotate(45deg)}
#x:after{transform:rotate(-45deg)}
#ik{padding-right:46px}
`,
  html: `<canvas id="c"></canvas><canvas id="sc" style="pointer-events:none"></canvas><canvas id="ov" style="pointer-events:none"></canvas>
<div id="ui"><button id="pb">PHONE</button></div>
<div id="info"><div id="x"></div><div class="k" id="ik"></div><h3 id="ih"></h3><p id="ip"></p><p class="aw" id="iw"></p><div id="ie"></div><div class="ft"><a href="#" id="ia" target="_blank" rel="noopener"></a><div id="il"></div></div></div>
<div id="pv"></div>`,
  run(window, document) {
const P = new URLSearchParams(window.location.search),
  FRZ = P.has('t');
let THM = +(P.get('theme') ?? (() => {
  try {
    return window.localStorage.getItem('c4dTheme3');
  } catch (e) {
    return null;
  }
})() ?? 3);
THM = 1;
let LAY = +(P.get('lay') ?? (() => {
  try {
    return window.localStorage.getItem('c4dLay');
  } catch (e) {
    return null;
  }
})() ?? 0) ? 1 : 0;
let DVV = +(P.get('dv') ?? 2);
const TMV = +(P.get('tm') ?? 4);
let LPV = +(P.get('lp') ?? 4);
let BGV = +(P.get('bv') ?? 2);
if (BGV < 1 || BGV > 2) BGV = 2;
const FX = {
  kal: false,
  lines: false,
  flow: P.get('flow') != '0',
  par: P.get('par') != '0'
};
const c = document.getElementById('c'),
  ov = document.getElementById('ov'),
  O = ov.getContext('2d'),
  sc = document.getElementById('sc'),
  SC = sc.getContext('2d');
let RS = 1;
const DPR0 = (s => {
  try {
    return window.top.__blCap ? window.top.__blCap(s) : s;
  } catch (e) {
    return s;
  }
})(Math.min(1.5, window.devicePixelRatio || 1));
let DPR = DPR0,
  W,
  H;
const VIDG = (q => q.has('vid') || (() => {
  try {
    return false;
  } catch (e) {
    return false;
  }
})())(new URLSearchParams(window.location.search));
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
    canvas: c,
    drawingBufferWidth: 1,
    drawingBufferHeight: 1,
    createShader: o,
    createProgram: o,
    createTexture: o,
    createBuffer: o,
    createFramebuffer: o,
    createRenderbuffer: o,
    getContextAttributes: o
  };
  return new Proxy({}, {
    get: (t, p) => p in R ? R[p] : typeof p === 'string' && /^[A-Z0-9_]+$/.test(p) ? num(p) : () => {}
  });
}
const gl = VIDG ? fakeGL() : c.getContext('webgl', {
  preserveDrawingBuffer: true,
  antialias: false
});
const GV = VIDG ? (() => {
  c.style.opacity = 0;
  ov.style.display = 'none';
  sc.style.display = 'none';
  const box = document.createElement('div');
  box.style.cssText = 'position:fixed;inset:0;z-index:0;background:#000;pointer-events:none;overflow:hidden';
  c.parentNode.insertBefore(box, c);
  const dim = document.createElement('i');
  dim.style.cssText = 'position:absolute;inset:0;background:#000;opacity:0;z-index:100000;transition:opacity .6s';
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
  const A = mk(),
    B = mk();
  let z = 1,
    front = A,
    back = B,
    looping = false;
  const lang = (() => {
    try {
      const q = new URLSearchParams(window.location.search).get('lang');
      if (q) return q;
      return window.window.GaonEvent.lang || 'en';
    } catch (e) {
      return 'en';
    }
  })();
  const ASP = () => {
    const r = window.innerWidth / window.innerHeight;
    return r < .51 ? 'port' : r < .6 ? 'ports' : r < 1 ? 'tabp' : r < 1.55 ? 'tabl' : 'land';
  };
  const src = () => '../T/dim/g_' + ASP() + (lang === 'ko' ? '' : '_en') + '.mp4?v=3';
  const load = v => {
    const s = src();
    if (v.__s !== s) {
      v.__s = s;
      v.src = s;
    }
    try {
      v.currentTime = 0;
    } catch (e) {}
    const p = v.play();
    p && p.catch(() => {});
  };
  const over = (v, ms, done) => {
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
        [A, B].forEach(x => {
          if (x !== v) {
            x.style.transition = 'none';
            x.style.opacity = 0;
            x.pause();
          }
        });
        done && done();
      }, ms + 30);
    };
    const t0 = window.performance.now();
    if (v.requestVideoFrameCallback) try {
      v.requestVideoFrameCallback(() => window.requestAnimationFrame(go));
    } catch (e) {}
    const wt = () => {
      if (gone) return;
      if (v.readyState >= 3 && v.currentTime > .04 || window.performance.now() - t0 > 4000) {
        window.requestAnimationFrame(go);
        return;
      }
      window.requestAnimationFrame(wt);
    };
    window.requestAnimationFrame(wt);
  };
  load(A);
  over(A, 10);
  Object.defineProperty(window, '__visReady', {
    get: () => front.readyState >= 2,
    configurable: true
  });
  return {
    sync() {
      dim.style.opacity = S.ck >= 0 ? .5 : 0;
      if (!looping && front.duration && front.currentTime > front.duration - 1.25) {
        looping = true;
        const f = back;
        back = front;
        front = f;
        load(front);
        over(front, 1100, () => {
          looping = false;
        });
      }
    }
  };
})() : null;
const PAN = [[-.52, -.4, 1, 1, 0], [-.37, -.25, 0, .8, 0], [-.21, -.15, 0, .6, 0], [-.095, -.035, 0, 1.1, 1], [-.028, -.012, .5, 1.2, 1], [.03, .085, 1, .55, 1], [.12, .2, 1, .95, 2], [.23, .33, 1, 1.05, 2], [.37, .52, 1, 1.1, 2]];
const GS = [0, 1, 2].map(g => {
  let a = 9,
    b = -9;
  PAN.forEach(p => {
    if (p[4] == g) {
      a = Math.min(a, p[0]);
      b = Math.max(b, p[1]);
    }
  });
  return [a, b];
});
const Y0 = -.28,
  Y1 = .3;
let { NM, SUP, KD, RL, RF, TX, AW, LK, LT, CTA, LG, TAP2 } = window.GaonEvent.content.measures();
const LCV = { pcm: .3, flac: .3, hires: .3, aac: .3, wave: .3 };
function lgH(n, iw, ih) {
  return Math.min(1.9, Math.max(.55, Math.pow(iw / ih * LCV[n], -.5)));
}
const LGI = {};
for (const n of ['pcm', 'flac', 'hires', 'aac', 'wave']) {
  const im = new Image();
  im.src = window.__u('@@/G/' + n + '.png');
  LGI[n] = im;
}
const THEMES = [{
  a: [.95, .58, .24],
  b: [1, .84, .55],
  e: .8,
  n: [255, 214, 150]
}, {
  a: [.3, .95, .82],
  b: [.72, .5, 1],
  e: 1,
  n: [170, 240, 225]
}, {
  a: [.86, .9, 1],
  b: [1, 1, 1],
  e: 1.4,
  n: [225, 230, 242]
}, {
  a: [.9, .8, .62],
  b: [.74, .6, 1],
  e: 1.3,
  n: [225, 235, 245]
}, {
  a: [.76, .9, .88],
  b: [.86, .83, .98],
  e: .9,
  n: [226, 234, 240]
}];
const vs = `attribute vec2 p;void main(){gl_Position=vec4(p,0,1);}`;
const fs1 = `precision highp float;
uniform vec2 uR;uniform float ROT;vec2 R;uniform float T,M,HY,DZ,TM;uniform vec4 PA[9];uniform vec2 GS[3];uniform sampler2D A0,A1;
uniform vec3 CA,CB;uniform float EG,AUR,TRI,DF,LN;uniform vec2 MP;uniform vec3 NR;uniform float BGM,SIL,BGV,DV;uniform vec2 FG,FT,FO;uniform float FS;uniform vec3 HV,SP,FL,FR;uniform vec4 CK;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
vec3 atl(sampler2D A,float co,float ro,float f,vec2 uv){f=mod(floor(f),co*ro);vec2 cell=vec2(mod(f,co),floor(f/co));
 uv=clamp(uv,.01,.99);return texture2D(A,(cell+vec2(uv.x,uv.y))/vec2(co,ro)).rgb;}
vec3 work(int g,vec2 uv,float asp){
 // cover-crop the 16:9 frame into this window's shape
 vec2 q=uv;if(asp<16./9.)q.x=.5+(q.x-.5)*asp/(16./9.);else q.y=.5+(q.y-.5)*(16./9.)/asp;
 if(g==0)return atl(A0,12.,12.,FR.x,q);
 if(g==1)return atl(A1,9.,8.,FR.y,q);
 // Darkness Is Coming has no picture, only sound
 if(DV<.5){vec2 d=(q-.5)*vec2(1.,1.6);float r=length(d);float ring=pow(.5+.5*sin(r*60.-T*1.5),6.)*exp(-r*2.2);return hue(r*1.5+T*.03)*ring*1.4+vec3(.02);}
 if(DV<1.5){// aurora curtain: soft folds drifting sideways, brightest low, fading up into the dark
  float x=q.x,y=q.y;float f=x*7.+1.6*sin(x*2.3+T*.13)+.8*sin(x*5.1-T*.09+y*1.5);
  float fold=pow(.5+.5*sin(f),2.)*.7+.3*pow(.5+.5*sin(f*2.7+T*.2),4.);
  float ray=.6+.4*sin(x*90.+sin(x*7.+T*.3)*4.);
  float v=smoothstep(.05,.55,y)*exp(-pow((y-.62)/.32,2.))*1.3;return vec3(fold*ray*v+.015);}
 if(DV<2.5){// sound objects (Atmos): a few soft lights orbiting the listener in 3D, nearer = bigger and brighter
  vec3 c=vec3(.015);vec2 p=(q-.5)*vec2(1.,1.5);
  for(int i=0;i<7;i++){float fi=float(i);float a=T*(.07+.03*h1(fi))+fi*2.4;float e=.35+.5*h1(fi+3.);
   vec3 o=vec3(cos(a)*.42,sin(a*.7+fi)*.18*e,sin(a)*.42);float z=1.6+o.z;vec2 sp=o.xy/z*1.6;float sz=.03/z;
   float g=exp(-dot(p-sp,p-sp)/(sz*sz))+.25*exp(-length(p-sp)/(sz*6.));
   c+=vec3(g*(1.5-o.z)*.8);}
  return c;}
 // dark tide: sparse dust slowly drawn inward from the edges, the middle stays darkest
 vec2 p=(q-.5)*vec2(1.,1.6);float r=length(p);vec3 c=vec3(0.);
 for(int k=0;k<3;k++){float fk=float(k);float sc=18.+fk*14.;float rr=r*(1.+fract(T*.03+fk*.33)*.6);
  vec2 g=vec2(atan(p.y,p.x)*sc/6.2832,rr*sc);vec2 id=floor(g),f=fract(g)-.5;float h=h1(dot(id,vec2(7.1,13.7))+fk*31.);
  float st=step(.8,h)*exp(-dot(f,f)*30.)*(.5+.5*sin(T*1.3+h*40.));c+=vec3(st)*smoothstep(.05,.35,r);}
 return c*2.4+vec3(.01)*smoothstep(.5,.1,r);}
vec3 fieldLines(vec2 px,vec2 C){
 // reverse.mov: uniform vertical flow + a counter-rotating vortex pair on the sides -> hourglass waist in the middle, loops left and right
 vec2 q=(px-C-MP*R.y*.025)/R.y;float ax=max(M*.72,R.y*.55)/R.y;
 vec2 v1=vec2(-ax,0.),v2=vec2(ax,0.);vec2 d1=q-v1,d2=q-v2;float r1=dot(d1,d1)+.004,r2=dot(d2,d2)+.004;
 float U=.9,G=-.36;
 float psi=U*q.x+G*.5*log(r1/r2);vec2 gp=vec2(U,0.)+G*(d1/r1-d2/r2);
 float N=34.,f=psi*N;float dl=abs(fract(f)-.5)/(N*max(length(gp),.05))*R.y;
 float idx=floor(f+.5);float line=exp(-dl*dl*.9)*(.35+.65*h1(idx*3.7));
 // glints flowing along the lines (integer angular multiples, no seam)
 float th1=atan(d1.y,d1.x),th2=atan(d2.y,d2.x);
 float phi=U*q.y*9.+(sin(3.*th1-T*.25)-sin(3.*th2+T*.25));float gl=pow(.5+.5*sin(phi*3.+idx*1.7-T*.6),10.);
 float k=q.x/ax;vec3 tint=TRI>.5?(k<0.?mix(vec3(.95,.97,1.),CA,smoothstep(.05,.6,-k)):mix(vec3(.95,.97,1.),CB,smoothstep(.05,.6,k))):mix(CA,CB,clamp(.5+k*.5,0.,1.));
 vec3 c=tint*line*(.26+1.3*gl)+hue(idx*.07+q.y*.6+T*.02)*line*gl*.5;
 // keep the corridor's black gaps clean: lines live above, below and beside it
 vec2 bx=vec2(.53*M,(.3+.04)*HY)/R.y;vec2 e=abs(q)-bx;float out1=smoothstep(-.01,.06,max(e.x,e.y));
 return c*out1*(.55+.45*smoothstep(.0,.25,abs(q.y)));}
uniform float EX[18];
vec3 slatTint(vec2 px,vec2 C){float k;vec3 t;
 if(TRI>.5){k=(px.x-C.x)/(M*.5);t=k<0.?mix(vec3(.84,.95,1.),CA,smoothstep(0.,1.,-k)):mix(vec3(.84,.95,1.),CB,smoothstep(0.,1.,k));}
 else{k=clamp(px.x/R.x+.15*sin(T*.08+px.y/R.y*2.),0.,1.);t=mix(CA,CB,k);}
 if(SIL>.5)t=mix(t,vec3(.9,.92,.95),.45)+hue(px.x/R.x*.8+px.y/R.y*.5+T*.02)*.1;   // pale aurora: mostly silver, a thin rainbow sheen
 return t;}
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
vec3 fillSlats(vec2 px,vec2 C){
 // the blades carry on past the corridor: endless columns of the same brushed light, each with its own soft-ended height
 float cw=M*.034;float xs=px.x-C.x+T*cw*.04*sign(px.x-C.x);float xi=floor(xs/cw),fu=fract(xs/cw);
 float h=h1(xi*1.7+3.),h2=h1(xi*5.1+1.),h3=h1(xi*2.3+7.);
 float wd=.35+.55*h2;if(fu>wd||h<.18)return vec3(0.);
 float top=(.26+.36*h3)*R.y,bot=(.28+.36*h1(xi*3.9))*R.y;float y=px.y-C.y;
 float v=y<0.?-y/top:y/bot;float ve=smoothstep(1.,.35,v);if(ve<=0.)return vec3(0.);
 float gu=fract(xs/(M*.42)),gv=clamp(.5+y/(R.y*.9),0.,1.);int g=int(mod(floor(xs/(M*.42)),3.));if(g<0)g+=3;
 vec3 wk=work(g,vec2(gu,gv),1.4);float lum=dot(wk,vec3(.3,.55,.15));
 vec3 t=slatTint(px,C);
 vec3 c=t*(.2+1.1*lum)*(.5+.75*h)*ve;c*=.82+.18*h1(floor(fu*12.)+xi);
 // fades in from the corridor with a wide, rounded, invisible edge
 float d=sdRB(px-C-vec2(0.,.01*HY),vec2(.53*M,.31*HY),.12*M);
 return c*smoothstep(-.02*M,.2*M,d)*(.55+.45*smoothstep(R.x*.6,R.x*.1,abs(px.x-C.x)));}
float wrapA(float a){return mod(a+3.1416,6.2832)-3.1416;}
vec3 tunnel(vec2 px,vec2 C){
 // the corridor is a tunnel: every blade edge lies on a ray from the vanishing point, so beyond the blades
 // those rays carry on toward us as light lines, curving away as space bends near the camera (reverse.mov hourglass)
 vec2 q=(px-C)/R.y;float rho=length(q);float ph=atan(q.y,q.x);
 float yt=-.28*HY/R.y,yb=.3*HY/R.y;
 vec3 acc=vec3(0.);float k=clamp(q.x/(M*.55/R.y),-1.,1.);
 vec3 tint=TRI>.5?(k<0.?mix(vec3(.95,.97,1.),CA,smoothstep(.05,.6,-k)):mix(vec3(.95,.97,1.),CB,smoothstep(.05,.6,k))):mix(CA,CB,.5+.5*k);
 for(int i=0;i<18;i++){float ex=EX[i]*M/R.y;
  for(int s=0;s<2;s++){float yy=s==0?yt:yb;vec2 cn=vec2(ex,yy);float r0=length(cn);if(rho<r0*.98)continue;
   float sg=sign(ex+1e-4)*(s==0?1.:-1.);
   float g=rho-r0;float tw=sg*(1.1*g*g+.25*g)*(1.+.15*sin(T*.07+float(i)));   // bends more the closer it gets to us
   float da=wrapA(ph-atan(cn.y,cn.x)-tw);float dl=abs(da)*rho*R.y;
   float ln=exp(-dl*dl*.3)*smoothstep(r0*.98,r0*1.06,rho)*1.7;
   float ph2=log(rho)*22.+T*1.6+float(i)*1.3;float gl=pow(.5+.5*sin(ph2),14.);   // glints flow inward along the line
   acc+=tint*ln*(.3+1.5*gl)*exp(-g*1.6)+hue(float(i)*.06+g)*ln*gl*.4*exp(-g*1.6);}}
 // the walls of the tunnel beside the corridor: fainter twisted rays
 float N=64.;float tw2=.5*log(.35/max(rho,.01)+.6);float f=(ph+tw2+.03*sin(T*.1))*N/6.2832;float idx=floor(f+.5);
 float dl2=abs(fract(f)-.5)*6.2832/N*rho*R.y;float ln2=exp(-dl2*dl2*.7)*(.25+.75*h1(mod(idx,N)*3.1));
 float gl2=pow(.5+.5*sin(log(rho)*18.+T*1.2+h1(mod(idx,N))*30.),12.);
 vec2 bx=vec2(.53*M,(.3+.03)*HY)/R.y;vec2 e=abs(q)-bx;float side=smoothstep(.0,.06,e.x)*smoothstep(.0,.08,-e.y+.05);
 acc+=tint*ln2*(.08+.6*gl2)*side*smoothstep(.0,.15,rho);
 float out1=smoothstep(-.005,.02,max(e.x,e.y));
 return acc*out1;}
void main(){R=ROT>.5?uR.yx:uR;vec2 p0=vec2(gl_FragCoord.x,uR.y-gl_FragCoord.y);vec2 px=ROT>.5?p0.yx:p0;px=FG+(px-FT)/FS;vec2 C=R*.5;vec3 col=vec3(0.);float FGC=0.,COV=0.;vec3 TH=vec3(0.);
 if(BGV>.5&&BGV<1.5)col+=fillSlats(px,C);
 if(LN>.5)col+=(BGM>.5?tunnel(px,C):fieldLines(px,C))*(CK.x>1.5?1.-CK.y*.8:1.);
 for(int di=0;di<11;di++){float de=8.-float(di)-DZ;if(de<-1.6||de>6.5)continue;
  float kL=8.-float(di);if(kL>=1.)de-=DF;if(de<-1.6||de>6.5)continue;
  float sc=de<0.?pow(.8,de):pow(.6,de);vec2 off=MP*(1.-min(sc,1.))*R.y*.13;float al=de<0.?mix(1.,.14,clamp(-de,0.,1.))*smoothstep(-1.6,-1.1,de):pow(.7,de);
  if(de>5.)al*=6.5-de;if(kL>=1.)al*=smoothstep(.05,.6,de+DZ);
  for(int i=0;i<9;i++){vec4 pa=PA[i];float g=floor(pa.w/4.);float tsl=mod(pa.w,4.)/2.;int gi=int(g);
   float a=pa.x,b=pa.y,br=pa.z;
   float hv=gi==0?HV.x:gi==1?HV.y:HV.z;float sp=gi==0?SP.x:gi==1?SP.y:SP.z;float fl=gi==0?FL.x:gi==1?FL.y:FL.z;
   vec2 gs=gi==0?GS[0]:gi==1?GS[1]:GS[2];
   float y0=Y0c(),y1=0.;
   y0=-.28;y1=.3;
   // click: Audior = level meters on every blade, then its window pops forward
   float pop=1.;
   if(CK.x>.5&&CK.x<1.5){float env=sin(3.1416*clamp(CK.y,0.,1.));float lv=.3+.7*abs(sin(T*7.+float(i)*2.3+de*1.7)*sin(T*3.1+float(i)*.7));
    float m=mix(1.,lv,env);float yc=(y0+y1)*.5;y0=yc+(y0-yc)*m;y1=yc+(y1-yc)*m;if(gi==1&&abs(de)<.5)pop=1.+.32*smoothstep(.2,.9,CK.y);}
   float s2=sc*pop;
   float x0=C.x+off.x+a*M*s2,x1=C.x+off.x+b*M*s2,yy0=C.y+off.y+y0*HY*s2,yy1=C.y+off.y+y1*HY*s2;
   {float ty=px.y<yy0?yy0-px.y:px.y-yy1;if(ty>0.&&de>-.6&&de<4.5){float ex=min(abs(px.x-x0),abs(px.x-x1));
     float kk=(px.x-C.x)/(M*.5);vec3 tc=kk<0.?mix(vec3(.84,.95,1.),CA,smoothstep(0.,1.,-kk)):mix(vec3(.84,.95,1.),CB,smoothstep(0.,1.,kk));
     float thr=exp(-ex*ex/(.9*max(sc,.35)))*exp(-ty/(.42*HY*max(sc,.2)))*min(1.,br*al)*.55;
     float sp=pow(.5+.5*sin(ty/(HY*sc)*40.-T*3.+float(i)*2.1),12.);
     TH+=tc*thr*(.5+1.5*sp)*(CK.x>1.5&&gi!=2?1.-CK.y:1.);}}
   if(px.x<x0||px.x>x1||px.y<yy0||px.y>yy1)continue;
   float w=x1-x0,mx=(x0+x1)*.5;float u=(px.x-x0)/w,v=(px.y-yy0)/(yy1-yy0);
   // hover: the blade spins about its own vertical axis (louvre); side face is a bright strip
   float face=1.,side=0.;
   if(abs(de)<.5&&hv>.001){float cp=cos(sp),sn=abs(sin(sp));float hw=.5*w*abs(cp),th=w*.18*sn;
    float fx0=mx-hw-th*.5,fx1=mx+hw-th*.5;
    if(px.x>=fx0&&px.x<=fx1){u=(px.x-fx0)/max(1.,fx1-fx0);if(cp<0.)u=1.-u;}
    else if(px.x>fx1&&px.x<=fx1+th){face=0.;side=1.;}
    else continue;}
   float gu=(mix(a,b,u)-gs.x)/(gs.y-gs.x);float asp=(gs.y-gs.x)*M/((.58)*HY);
   vec3 wk=ROT>.5?work(gi,vec2(v,gu),1./asp):work(gi,vec2(gu,v),asp);
   // grade to the corridor: mostly monochrome, tinted, lifted into light
   vec3 tint=mix(CA,CB,tsl);
   if(TRI>.5){float k=(px.x-C.x)/(M*.5)+.06*sin(T*.07+px.y/R.y*2.);tint=k<0.?mix(vec3(.84,.95,1.),CA,smoothstep(0.,1.,-k)):mix(vec3(.84,.95,1.),CB,smoothstep(0.,1.,k));if(tsl>.4&&tsl<.6)tint=mix(tint,vec3(1.),.6);}
   else if(AUR>.5){tint=slatTint(px,C);if(tsl>.4&&tsl<.6)tint=mix(tint,vec3(1.),.5);}
   float lum=dot(wk,vec3(.3,.55,.15));vec3 w2=mix(vec3(lum),wk,.18)*tint;
   float nr=gi==0?NR.x:gi==1?NR.y:NR.z;float lift=mix(.34,.12,hv*step(abs(de),.5));float bb=br*(1.+(.4*hv+.25*nr)*step(abs(de),.5));
   vec3 cc=1.-(1.-w2)*(1.-tint*lift*bb*.95);
   cc*=.82+.18*h1(floor((px.x-x0)/max(1.,2.*sc)));
   cc*=1.-.62*clamp(max(HV.x,max(HV.y,HV.z))-hv,0.,1.);
   cc*=mix(.03,1.,smoothstep(0.,.42,v))*mix(.03,1.,smoothstep(1.,.58,v));
   if(side>.5)cc=mix(tint,vec3(1.),.6)*1.3*smoothstep(0.,.2,v)*smoothstep(1.,.8,v);
   cc*=1.+fl*2.5;
   // Darkness Is Coming: everything but its own window goes out, from the screen edges inwards
   float a2=min(1.,br*al);if(de<0.){float rx=abs(px.x-C.x)/(.53*M*sc),ry=abs(px.y-C.y)/(.3*HY*sc);a2*=smoothstep(1.02,.45,rx)*smoothstep(1.02,.6,ry);}
   if(CK.x>1.5){float ed=min(px.x,R.x-px.x)/(R.x*.5);float pr=clamp(CK.y,0.,1.)*1.25;if(gi!=2)a2*=smoothstep(pr-.12,pr,ed)*(1.-.0)+0.;if(gi!=2)a2*=1.-smoothstep(.85,1.,CK.y)*.9;}
   if(FO.x>-.5&&abs(float(gi)-FO.x)>.1){cc*=1.-.86*FO.y;a2*=1.-.5*FO.y;}
   a2*=smoothstep(0.,.38,v)*smoothstep(1.,.62,v);          // blade ends dissolve instead of cutting a dark edge into what is behind
   col=mix(col,cc,a2);COV=max(COV,a2*face);
   // prism edges
   float e0=(px.x-x0)/max(.6,sc),e1=(x1-px.x)/max(.6,sc);float ev=smoothstep(0.,.42,v)*smoothstep(1.,.58,v)*face;
   col+=ev*EG*(vec3(1.,.47,.47)*.25*step(e0,1.2)+vec3(.5)*step(1.5,e0)*step(e0,2.7)+vec3(.47,.63,1.)*.25*step(3.,e0)*step(e0,4.2)
     +vec3(1.,.78,.55)*.25*step(3.,e1)*step(e1,4.2)+vec3(.45)*step(1.5,e1)*step(e1,2.7))*(de<0.?.4:1.);
  }}
 // Tyndall: soft shafts fanning out of the hovered window (integer angular frequencies, so no seam)
 for(int g=0;g<3;g++){float hv=g==0?HV.x:g==1?HV.y:HV.z;if(hv<.01)continue;vec2 gs=g==0?GS[0]:g==1?GS[1]:GS[2];
  vec2 o=vec2(C.x+(gs.x+gs.y)*.5*M,C.y+.01*HY);vec2 d=px-o;float r=length(d)/R.y;vec2 n=d/max(1.,length(d));
  float ang=atan(n.y,n.x);float ray=pow(.5+.5*sin(13.*ang+T*.3)*sin(29.*ang-T*.2),3.)+.5*pow(.5+.5*sin(47.*ang+T*.5),8.);
  vec3 tc=mix(CA,CB,.6);col+=tc*ray*exp(-r*2.)*smoothstep(.05,.25,r)*.22*hv;}
 col+=TH;gl_FragColor=vec4(col,clamp(1.-COV*.9,0.,1.));}`.replace('float y0=Y0c(),y1=0.;', 'float y0,y1;');
const fs3 = `precision highp float;uniform sampler2D B,HT;uniform vec2 R,SPC,WIN,MP,MF,MW;uniform float BGV,ZP,ZC,HC,T,FPC;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
vec3 hist(float k,vec2 uv){float sl=mod(HC-k+60.,6.);uv=clamp(uv,.003,.997);return texture2D(HT,(vec2(mod(sl,3.),floor(sl/3.))+uv)/vec2(3.,2.)).rgb;}
void main(){vec2 p=gl_FragCoord.xy,c=R*.5;vec4 b0=texture2D(B,p/R);vec3 col=b0.rgb;
 if(BGV>1.5&&BGV<2.5){
  // the whole corridor, copied endlessly: a brick wall of copies around it and a smaller, dimmer wall further back
  // straight, square walls of copies: the near wall around the corridor, then smaller, dimmer walls further back
  // that show through wherever the nearer ones leave a gap (each layer is hidden behind what is in front of it)
  vec2 cw0=(p-c)/WIN;float occ=exp(-pow(dot(cw0,cw0),1.3))*.9;
  for(int L=0;L<4;L++){float s=L==0?1.:L==1?.55:L==2?.32:.19;float dim=L==0?1.3:L==1?.95:L==2?.72:.56;
   vec2 q=(p-c-MP*R.y*(.02+.018*float(L)))/s;vec3 lb=vec3(0.);float lw=0.;
   float j0=floor(q.y/SPC.y+.5);
   for(int dj=-1;dj<=1;dj++){float j=j0+float(dj);float of=mod(j,2.)*.5;float i0=floor(q.x/SPC.x-of+.5);
    for(int di=-1;di<=1;di++){float i=i0+float(di);if(L==0&&i==0.&&j==0.)continue;
     vec2 o=vec2((i+of)*SPC.x,j*SPC.y);vec2 lc=q-o;
     if(mod(i+j,2.)>.5)lc.x=-lc.x;                      // every other copy mirrored, like facing glass
     vec2 w=lc/WIN;float wn=exp(-pow(dot(w,w),1.3));if(wn<.002)continue;
     vec3 sm=texture2D(B,(c+lc)/R).rgb;float dd=length(vec2(i+of,j))*s;
     lb+=sm*wn*exp(-dd*.25);lw+=wn;}}
   col+=lb*dim*(1.-occ)*(1.-.8*FPC);occ=min(1.,occ+min(1.,lw)*.85*(1.-occ));}}
 if(BGV>2.5){
  // Droste-like spiral: walls of copies nested one inside the next (scale .62 and a quarter turn per level, i.e. a log spiral),
  // drifting slowly toward us forever; deeper walls are older frames (time slices) and lag behind the mouse (shear)
  vec3 bg=vec3(0.);
  for(int k=0;k<6;k++){float d=float(k)+1.-ZP;float sc=pow(.62,d);
   float fade=smoothstep(.15,.9,d)*smoothstep(6.,4.6,d);if(fade<.01)continue;
   float id=float(k)-ZC;                                    // a wall keeps its identity while it flies in
   vec2 lag=mix(MF,MW,clamp(d/4.,0.,1.));                     // near walls follow the mouse fast, deep walls slowly
   float ang=d*.27+(MF.x-MW.x)*d*.22+.04*sin(T*.05+id);
   vec2 q=p-c-lag*R.y*(.05+.05*d);q=mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*q/sc;
   float j0=floor(q.y/SPC.y+.5);vec3 lb=vec3(0.);
   for(int dj=-1;dj<=1;dj++){float j=j0+float(dj);float of=h1(j*3.1+id*7.3);   // every row slides by its own amount: no fixed grid
    float i0=floor(q.x/SPC.x-of+.5);
    for(int di=-1;di<=1;di++){float i=i0+float(di);
     vec2 o=vec2((i+of)*SPC.x,j*SPC.y);vec2 lc=q-o;float hh=h1(i*1.7+j*9.1+id*3.3);
     if(hh>.5)lc.x=-lc.x;
     vec2 w=lc/(WIN*vec2(1.,1.15));float wn=exp(-pow(dot(w,w),2.));if(wn<.003)continue;
     float dl=clamp(floor(d+hh*.8),0.,5.);
     lb+=hist(dl,(c+lc)/R)*wn*(.55+.5*hh);}}
   bg+=lb*fade*exp(-(d-1.)*.42);}
  vec2 cw=(p-c)/(WIN*vec2(1.05,1.));float cm=exp(-pow(dot(cw,cw),1.6));
  bg=bg*.5;bg=bg*bg/(bg+.06);                               // deepen the darks so the walls read as separate planes
  col=col+bg*(.3+.7*b0.a)*(1.-.55*cm);}
 gl_FragColor=vec4(col,b0.a);}`;
const fsH = `precision highp float;uniform sampler2D B;uniform vec2 R,O;void main(){gl_FragColor=texture2D(B,(gl_FragCoord.xy-O)/R);}`;
const fs2 = `precision highp float;uniform sampler2D B;uniform vec2 R;uniform float T,KK,SEAM,PRI,ROT,LPV;uniform vec4 LM;uniform vec3 CA,CB;uniform sampler2D LT;uniform vec4 HB;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
void main(){vec2 uv=gl_FragCoord.xy/R,c=vec2(.5),d=uv-c;
 float K=KK;if(HB.z>0.)K*=mix(.1,1.,smoothstep(HB.z*.5,HB.z*1.3,length((uv-HB.xy)*vec2(R.x/R.y,1.))));
 vec3 acc=vec3(0.);float ws=0.;
 for(int i=0;i<40;i++){float t=float(i)/39.;float wgt=1.-t*.75;vec3 s;
  s.r=texture2D(B,c+d*(1.-K*t)).r;s.g=texture2D(B,c+d*(1.-K*t*1.06)).g;s.b=texture2D(B,c+d*(1.-K*t*1.13)).b;acc+=s*wgt;ws+=wgt;}
 vec3 col=acc/ws;col=mix(col,texture2D(B,uv).rgb,.22);
 // soft glow
 vec3 gw=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.785;gw+=texture2D(B,uv+vec2(cos(a),sin(a))*vec2(R.y/R.x,1.)*.03).rgb;}col+=gw/8.*.35;
 col*=1.5;
 float ang=atan(d.y*R.y,d.x*R.x);float fib=h1(floor(ang*700.))*.6+h1(floor(ang*1900.))*.4;col*=.82+.36*fib*smoothstep(.0,.25,length(d));
 vec2 px=1./R;float l0=dot(texture2D(B,uv).rgb,vec3(.33)),lx=dot(texture2D(B,uv+vec2(px.x*2.,0.)).rgb,vec3(.33)),ly=dot(texture2D(B,uv+vec2(0.,px.y*2.)).rgb,vec3(.33));
 col+=hue(uv.x*1.3+uv.y*.7+T*.05)*smoothstep(.25,.6,length(vec2(lx-l0,ly-l0))*3.)*(.08+PRI*.3*exp(-pow((ROT>.5?(uv.y-.5):(uv.x-.5)*R.x/R.y)/.2,2.)));
 // diagonal prism streaks across the bright centre (Cube.mov)
 if(PRI>.5){float dg=(uv.x-.5)*R.x/R.y+(uv.y-.5)*.9;float st=pow(max(0.,sin(dg*9.+T*.05)),40.)*exp(-pow((uv.x-.5)*R.x/R.y/.18,2.));col+=hue(dg*3.+T*.03)*st*.18*dot(col,vec3(.33));}
 float sx=ROT>.5?abs(uv.y-.5):abs(uv.x-.5)*R.x/R.y;col*=mix(mix(.25,.8,SEAM),1.,smoothstep(.0,.035,sx));col*=1.-mix(.4,.1,SEAM)*exp(-pow(length((uv-.5)*vec2(R.x/R.y,1.))/.07,2.));
 col+=texture2D(LT,uv).rgb*texture2D(B,uv).a;
 col+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233))+T)*43758.5453)-.5)*.04;
 vec2 q=uv;col*=.4+.6*pow(16.*q.x*q.y*(1.-q.x)*(1.-q.y),.3);
 // the light point at the centre, after Intro's star: a hot pinpoint with crisp spikes, no fog; colours from the corridor
 // (cyan-white core, teal on Shawn's side, violet on Darkness' side); the long after-glow runs along the seam
 if(LPV>.5){vec2 q=(uv-.5)*vec2(R.x/R.y,1.)-LM.xy;q.x+=q.y*LM.z;q.y-=q.x*LM.w;vec2 a=ROT<.5?q.yx:q;   // a.x = along the seam, a.y = across it
  float side=ROT<.5?q.x:-q.y;                                        // which side of the seam (Shawn's < 0 < Darkness')
  float br=.7+.18*sin(T*.8)+.08*sin(T*2.1+1.)+.05*sin(T*5.3)*sin(T*.41);
  vec3 cw=vec3(.86,.96,1.);float r=length(q);
  vec3 lp=cw*(exp(-r*r/.000022)*2.4+exp(-r/.008)*.45);              // pinpoint core, tiny halo
  float ln=exp(-abs(a.y)/.0022)*exp(-abs(a.x)/(.22+.08*br))*smoothstep(.48,.05,abs(a.x));   // hairline along the seam
  if(LPV>3.5){/* 4/5 line along the seam (vertical on desktop, horizontal on phone); its colour is sampled from the corridor lines right beside it */
   float x=abs(a.x);float w=(.0008+.0014*exp(-x/.018))*(.9+.1*br);
   vec2 ac=ROT<.5?vec2(1.,0.):vec2(0.,1.);vec3 tc=vec3(0.);
   for(int i=1;i<=4;i++){float o=float(i)*.012;tc+=texture2D(B,uv+ac*o).rgb+texture2D(B,uv-ac*o).rgb;}
   tc/=8.;tc=tc/max(max(tc.r,max(tc.g,tc.b)),.05);
   float fall=smoothstep(.5,.0,x)*(.3+.7*exp(-x/.15));
   float k=LPV>4.5?1.25:.8;
   lp=tc*exp(-a.y*a.y/(w*w))*fall*k;}
  else if(LPV<1.5){// 1 star: four long spikes on the seam axes, four short diagonals, all tapering to nothing
   lp+=cw*ln*1.7;
   float c1=exp(-abs(a.x)/.0024)*exp(-abs(a.y)/(.14*br));lp+=cw*c1*1.2;   // short spike across the seam
   vec2 d=mat2(.7071,-.7071,.7071,.7071)*q;float dg=exp(-abs(d.x)/.0022)*exp(-abs(d.y)/(.1*br))+exp(-abs(d.y)/.0022)*exp(-abs(d.x)/(.1*br));
   lp+=mix(CA,CB,step(0.,side))*dg*1.1;}
  else if(LPV<2.5){// 2 split line: the hairline splits into a teal line and a violet line, one on each side of the seam
   lp+=cw*ln*1.5;
   float sp=.003+.006*smoothstep(0.,.3,abs(a.x));
   lp+=CA*exp(-abs(a.y+sp)/.0024)*exp(-abs(a.x)/(.13+.05*br))*smoothstep(.45,.04,abs(a.x))*1.2;
   lp+=CB*exp(-abs(a.y-sp)/.0024)*exp(-abs(a.x)/(.13+.05*br))*smoothstep(.45,.04,abs(a.x))*1.2;
   lp+=cw*exp(-abs(a.x)/.0024)*exp(-abs(a.y)/(.1*br))*1.1;}
  else{// 3 star + colour bands: short crisp star, and two thin flat bands hugging the line, teal one side, violet the other
   lp+=cw*ln*1.4;
   lp+=cw*exp(-abs(a.x)/.0024)*exp(-abs(a.y)/(.12*br))*1.2;
   vec2 d=mat2(.7071,-.7071,.7071,.7071)*q;lp+=cw*(exp(-abs(d.x)/.002)*exp(-abs(d.y)/(.08*br))+exp(-abs(d.y)/.002)*exp(-abs(d.x)/(.08*br)))*.8;
   float band=smoothstep(.006,.004,abs(abs(a.y)-.01))*exp(-abs(a.x)/(.2+.06*br))*smoothstep(.5,.06,abs(a.x));
   lp+=mix(CA,CB,step(0.,a.y*(ROT<.5?1.:-1.)))*band*.55;}
  col+=lp*br*1.3;}
 col=col/(1.+col*.15);gl_FragColor=vec4(pow(col,vec3(.95)),1.);}`;
function sh(t, s) {
  const x = gl.createShader(t);
  gl.shaderSource(x, s);
  gl.compileShader(x);
  if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x));
  return x;
}
function prog(f) {
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, vs));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, f));
  gl.bindAttribLocation(p, 0, 'p');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {};
  return {
    p,
    u: n => u[n] ?? (u[n] = gl.getUniformLocation(p, n))
  };
}
const P1 = prog(fs1),
  P2 = prog(fs2),
  P3 = prog(fs3),
  PH = prog(fsH);
const FSB = gl.createBuffer();
gl.bindBuffer(gl.ARRAY_BUFFER, FSB);
gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
gl.enableVertexAttribArray(0);
gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
function tex(unit, img) {
  const t = gl.createTexture();
  gl.activeTexture(gl.TEXTURE0 + unit);
  gl.bindTexture(gl.TEXTURE_2D, t);
  if (img) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}
let FB,
  FT,
  FB2,
  FT2,
  HFB,
  HTX,
  HW,
  HH,
  HC = 0,
  HN = -1,
  HL = -9;
function size() {
  DPR = DPR0 * RS;
  W = Math.round(window.innerWidth * DPR);
  H = Math.round(window.innerHeight * DPR);
  c.width = W;
  c.height = H;
  ov.width = W;
  ov.height = H;
  sc.width = W;
  sc.height = H;
  FT = tex(2, null);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  FB = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, FT, 0);
  FT2 = tex(4, null);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  FB2 = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB2);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, FT2, 0);
  HW = Math.max(2, W >> 1);
  HH = Math.max(2, H >> 1);
  HTX = tex(5, null);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, HW * 3, HH * 2, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  HFB = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, HFB);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, HTX, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  HN = -1;
}
size();
window.addEventListener('resize', size);
const geo = () => {
  const rot = W < H;
  if (rot) {
    const SW = H,
      SH = W;
    return {
      ph: true,
      rot,
      M: SW * (window.innerHeight < 640 ? .62 : .74),
      HY: SH * 1.22,
      cx: SW / 2,
      cy: SH / 2
    };
  }
  const M = Math.min(W, H);
  return {
    ph: false,
    rot,
    M,
    HY: M,
    cx: W / 2,
    cy: H / 2
  };
};
const toS = (x, y) => geo().rot ? [y, x] : [x, y];
const LVS = `attribute vec3 P,Dn,Q;uniform vec2 uR,SC;uniform float ROT,Dc,FD,KC,MK;uniform mat3 RM;
varying float vU,vS,vI,vK,vW,vZ;
vec2 proj(vec3 p,out float d){d=Dc-p.z;return SC*.5+vec2(p.x,-p.y)*Dc/max(d,.05)*SC.y*.5;}
void main(){vec3 a=RM*P,b=RM*(P+Dn);float da,db;vec2 sa=proj(a,da),sb=proj(b,db);
 vec2 dir=normalize(sb-sa+vec2(1e-5,0.));vec2 nr=vec2(-dir.y,dir.x);
 float coc=abs(da-FD)/da*KC*SC.y;float w=.8+coc;          // circle of confusion: out of focus = wider
 vec2 s=sa+nr*Q.x*w*2.4;vec2 scr=ROT>.5?s.yx:s;
 gl_Position=vec4(scr.x/uR.x*2.-1.,1.-scr.y/uR.y*2.,da<.25?2.:0.,1.);
 vU=Q.x*2.4;vS=Q.y;vI=Q.z;vW=w;vK=(sa.x-SC.x*.5)/MK;vZ=da;}`;
const LFS = `precision highp float;varying float vU,vS,vI,vK,vW,vZ;uniform float T;uniform vec3 CA,CB;
float h1(float x){return fract(sin(x*127.1)*43758.5453);}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
void main(){float prof=exp(-vU*vU*1.1);float I=1.25/vW;
 // glints racing along the line, each one twinkling
 float g=pow(.5+.5*sin(vS*70.-T*2.4+vI*7.),20.)*(.25+.75*pow(.5+.5*sin(T*7.+vI*13.+vS*31.),4.));
 float k=clamp(vK,-1.,1.);vec3 cw=vec3(.84,.95,1.);vec3 tint=k<0.?mix(cw,CA,smoothstep(0.,1.,-k)):mix(cw,CB,smoothstep(0.,1.,k));
 float fog=exp(-max(0.,vZ-2.6)*.35);
 vec3 c=tint*(.16+2.2*g)+hue(vI*.137+vS*3.+T*.04)*g*1.1;
 gl_FragColor=vec4(c*prof*I*fog*(.45+.55*h1(vI*3.1)),1.);}`;
const PL = (() => {
  const p = gl.createProgram();
  gl.attachShader(p, sh(gl.VERTEX_SHADER, LVS));
  gl.attachShader(p, sh(gl.FRAGMENT_SHADER, LFS));
  gl.bindAttribLocation(p, 0, 'P');
  gl.bindAttribLocation(p, 1, 'Dn');
  gl.bindAttribLocation(p, 2, 'Q');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
  const u = {};
  return {
    p,
    u: n => u[n] ?? (u[n] = gl.getUniformLocation(p, n))
  };
})();
const LB = gl.createBuffer();
let LN1 = 0,
  LN2 = 0,
  LKEY = '';
function buildLines() {
  const g = geo(),
    Hs = g.cy * 2,
    u = Hs / 2,
    key = [g.M, g.HY, Hs].join();
  if (key == LKEY) return;
  LKEY = key;
  const out = [];
  let id = 0;
  const line = (L, ph) => {
    const rmin = .2,
      s0 = Math.asin(Math.min(1, Math.sqrt(rmin / L)));
    const n = 90;
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const th = s0 + (Math.PI - 2 * s0) * i / n,
        r = L * Math.sin(th) ** 2;
      pts.push([r * Math.sin(th) * Math.cos(ph), r * Math.cos(th), r * Math.sin(th) * Math.sin(ph)]);
    }
    for (let i = 0; i < n; i++) {
      const a = pts[i],
        b = pts[i + 1],
        d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      for (const [pp, sd, ss] of [[a, -1, i / n], [a, 1, i / n], [b, -1, (i + 1) / n], [a, 1, i / n], [b, 1, (i + 1) / n], [b, -1, (i + 1) / n]]) out.push(pp[0], pp[1], pp[2], d[0], d[1], d[2], sd, ss, id);
    }
    id++;
  };
  const yt = -Y0 * g.HY / u;
  for (const p of PAN) for (const ex of [p[0], p[1]]) {
    const x = ex * g.M / u;
    if (Math.abs(x) < .05) continue;
    const r = Math.hypot(x, yt),
      L = r ** 3 / (x * x);
    line(L, x > 0 ? 0 : Math.PI);
  }
  LN1 = out.length / 9;
  for (let i = 0; i < 22; i++) {
    const L = .7 + i * .22 + Math.random() * .1;
    for (let j = 0; j < 14; j++) line(L, (j + .5) / 14 * Math.PI * 2 + i * .37);
  }
  LN2 = out.length / 9 - LN1;
  gl.bindBuffer(gl.ARRAY_BUFFER, LB);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(out), gl.STATIC_DRAW);
}
let LFB, LTX;
function lineTarget() {
  LTX = tex(3, null);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, W, H, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
  LFB = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, LFB);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, LTX, 0);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
}
lineTarget();
window.addEventListener('resize', lineTarget);
function rotM(yaw, pitch, roll) {
  const cy = Math.cos(yaw),
    sy = Math.sin(yaw),
    cp = Math.cos(pitch),
    sp = Math.sin(pitch),
    cr = Math.cos(roll),
    sr = Math.sin(roll);
  const Ry = [cy, 0, -sy, 0, 1, 0, sy, 0, cy],
    Rx = [1, 0, 0, 0, cp, sp, 0, -sp, cp],
    Rz = [cr, sr, 0, -sr, cr, 0, 0, 0, 1];
  const mul = (A, B) => {
    const C = new Array(9).fill(0);
    for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) C[c * 3 + r] += A[k * 3 + r] * B[c * 3 + k];
    return C;
  };
  return mul(Rz, mul(Rx, Ry));
}
function drawLines(T) {
  buildLines();
  const g = geo();
  gl.bindFramebuffer(gl.FRAMEBUFFER, LFB);
  gl.viewport(0, 0, W, H);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  if (!FX.lines) {
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    return;
  }
  gl.useProgram(PL.p);
  const u = PL.u;
  const th = THEMES[THM];
  gl.uniform2f(u('uR'), W, H);
  gl.uniform2f(u('SC'), g.cx * 2, g.cy * 2);
  gl.uniform1f(u('ROT'), g.rot ? 1 : 0);
  gl.uniform1f(u('Dc'), 3.2);
  gl.uniform1f(u('FD'), 2.5);
  gl.uniform1f(u('KC'), .022);
  gl.uniform1f(u('MK'), g.M * .55);
  gl.uniform1f(u('T'), T);
  gl.uniform3fv(u('CA'), th.a);
  gl.uniform3fv(u('CB'), th.b);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.bindBuffer(gl.ARRAY_BUFFER, LB);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 36, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 36, 12);
  gl.enableVertexAttribArray(2);
  gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 36, 24);
  const m = FX.par ? MPs : [0, 0],
    v = FX.par ? MPv : [0, 0];
  const yaw = m[0] * .55 + v[0] * .05,
    pitch = -m[1] * .35 - v[1] * .04,
    roll = m[0] * .1 + v[0] * .02;
  gl.uniformMatrix3fv(u('RM'), false, rotM(yaw, pitch, roll));
  gl.drawArrays(gl.TRIANGLES, 0, LN1);
  gl.uniformMatrix3fv(u('RM'), false, rotM(yaw + T * .035, pitch, roll));
  gl.drawArrays(gl.TRIANGLES, LN1, LN2);
  gl.disable(gl.BLEND);
  gl.disableVertexAttribArray(1);
  gl.disableVertexAttribArray(2);
  gl.bindBuffer(gl.ARRAY_BUFFER, FSB);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
}
const BFS = `precision highp float;uniform vec2 R;uniform float T,ROT,KAL;uniform vec2 MP,MV;uniform sampler2D A0,A1;uniform vec3 CA,CB;uniform float MK;
const float Cc=3.2;
uniform float LAY,HV;
float h11(float x){return fract(sin(x*127.1)*43758.5453);}
vec3 h33(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}
mat3 rY(float a){float c=cos(a),s=sin(a);return mat3(c,0.,-s,0.,1.,0.,s,0.,c);}
mat3 rX(float a){float c=cos(a),s=sin(a);return mat3(1.,0.,0.,0.,c,s,0.,-s,c);}
// one cube per cell, always fully inside its own cell: cubes never touch each other or the camera path
void cube(vec3 id,out vec3 o,out float sz,out mat3 M,out float on){vec3 h=h33(id);float hh=h11(dot(id,vec3(1.3,7.1,3.7)));
 float fl=HV*.22*sin(T*1.1+hh*6.3);                      // hover: cubes start to float
 if(LAY>.5){sz=.5;o=vec3(0.,fl,0.);M=rY(.05*sin(T*.04+hh*6.)+HV*.35*sin(T*.7+hh*5.))*rX(.04*sin(T*.03+hh*4.)+HV*.25*sin(T*.6+hh*3.));on=1.;}
 else{bool path=abs(id.x+.5)<1.&&abs(id.y+.5)<1.;            // cells next to the camera line stay empty: nothing sits in front of the blades
  on=step(.22,hh)*(path?0.:1.);sz=.26+.4*h.x;float r=sz*1.74+.12,m=Cc*.5-r;
  o=(h-.5)*2.*m*(path?.4:1.)+vec3(0.,fl,0.);
  M=rY(hh*6.28+.04*T*(hh-.5)+HV*.4*sin(T*.7+hh*5.))*rX(h.z*6.28+.03*T*(h.y-.5)+HV*.3*sin(T*.6+hh*3.));}}
float sdb(vec3 p,float s){vec3 q=abs(p)-s+.025;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-.025;}
float map(vec3 p){vec3 id=floor(p/Cc),lc=p-(id+.5)*Cc;vec3 o;float sz,on;mat3 M;cube(id,o,sz,M,on);
 vec3 bd=Cc*.5-abs(lc);float db=min(bd.x,min(bd.y,bd.z))+.04;
 return on>.5?min(sdb(M*(lc-o),sz),db):db;}
vec3 hue(float h){return clamp(abs(mod(h*6.+vec3(0,4,2),6.)-3.)-1.,0.,1.);}
vec3 atl(sampler2D A,float co,float ro,float fr,vec2 uv){fr=mod(floor(fr),co*ro);return texture2D(A,(vec2(mod(fr,co),floor(fr/co))+clamp(uv,.02,.98))/vec2(co,ro)).rgb;}
vec3 pal(float k){k=clamp(k,-1.,1.);vec3 cw=vec3(.84,.95,1.);return k<0.?mix(cw,CA,smoothstep(0.,1.,-k)):mix(cw,CB,smoothstep(0.,1.,k));}
void main(){vec2 sp=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);vec2 sc=ROT>.5?sp.yx:sp;vec2 RS=ROT>.5?R.yx:R;
 vec2 uv=(sc-.5*RS)/RS.y;float kx=(sc.x-.5*RS.x)/MK;
 vec2 u2=uv;if(KAL>.5)u2=abs(uv);                    // kaleidoscope: mirrored like the corridor
 vec3 ro=vec3(0.,0.,T*.045);
 vec3 rd=normalize(vec3(u2*vec2(1.,-1.)+MV*.04,1.15));
 float sw=MP.x*.35+.03*sin(T*.05);rd.xy=mat2(cos(sw),-sin(sw),sin(sw),cos(sw))*rd.xy;
 rd.yz=mat2(cos(MP.y*.2),-sin(MP.y*.2),sin(MP.y*.2),cos(MP.y*.2))*rd.yz;
 float t=.05,d;int hit=0;float st=0.;
 for(int i=0;i<130;i++){d=map(ro+rd*t);if(d<.0015*t){hit=1;break;}t+=d;st+=1.;if(t>48.)break;}
 vec3 col=vec3(0.);
 if(hit==1){vec3 p=ro+rd*t;vec3 id=floor(p/Cc),lc=p-(id+.5)*Cc;vec3 o;float sz,on;mat3 M;cube(id,o,sz,M,on);
  vec3 pl=M*(lc-o)/sz,ap=abs(pl);vec2 tu;float e2;vec3 nl;
  if(ap.x>=ap.y&&ap.x>=ap.z){tu=pl.zy;e2=max(ap.y,ap.z);nl=vec3(sign(pl.x),0.,0.);}else if(ap.y>=ap.z){tu=pl.xz;e2=max(ap.x,ap.z);nl=vec3(0.,sign(pl.y),0.);}else{tu=pl.xy;e2=max(ap.x,ap.y);nl=vec3(0.,0.,sign(pl.z));}
  vec3 nw=nl*M;tu=tu*.5+.5;float hh=h11(dot(id,vec3(1.3,7.1,3.7)));
  vec3 tx=hh<.69?atl(A0,12.,12.,hh*144.+T*.5,tu):atl(A1,9.,8.,hh*72.+T*.5,tu);
  float lum=dot(tx,vec3(.3,.59,.11));
  // same brushed light as the blades: monochrome picture, palette tint, fine vertical fibres, bright edges
  float fib=.5+.5*h11(floor(tu.x*38.)+hh*31.);fib*=.75+.25*h11(floor(tu.x*110.)+hh*7.);
  vec3 tint=pal(kx+(hh-.5)*.5);
  float fr=pow(1.-abs(dot(nw,rd)),2.);
  float face=.55+.45*abs(nw.y)+.25*max(nw.x,0.);
  col=tint*(.05+pow(lum,1.2)*1.3)*fib*face;
  float edge=smoothstep(.86,1.,e2);
  float gl=pow(.5+.5*sin((tu.x+tu.y)*4.-T*.6+hh*40.),24.)*edge;
  col+=tint*(edge*.55+fr*.12)+hue(hh+T*.01)*gl*.5;
  col*=1.-st/170.;}
 float fg=1.-exp(-t*.06);col=mix(col,vec3(0.),fg);
 col+=pal(kx)*exp(-length(uv)*4.)*.5;
 gl_FragColor=vec4(col*1.15,1.);}`;
const PBG = prog(BFS);
let LW = 0,
  LH = 0;
function drawLattice(T) {
  const w = Math.max(2, W >> 1),
    h = Math.max(2, H >> 1);
  if (w != LW || h != LH) {
    LW = w;
    LH = h;
    LTX = tex(3, null);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, null);
    LFB = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, LFB);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, LTX, 0);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, LFB);
  gl.viewport(0, 0, w, h);
  gl.clearColor(0, 0, 0, 1);
  gl.clear(gl.COLOR_BUFFER_BIT);
  if (!FX.lines) return;
  const g = geo(),
    th = THEMES[THM],
    u = PBG.u;
  gl.useProgram(PBG.p);
  gl.uniform2f(u('R'), w, h);
  gl.uniform1f(u('T'), T);
  gl.uniform1f(u('ROT'), g.rot ? 1 : 0);
  gl.uniform1f(u('KAL'), FX.kal ? 1 : 0);
  gl.uniform1f(u('LAY'), LAY);
  gl.uniform1f(u('HV'), Math.max(...S.hv));
  const m = FX.par ? MPs : [0, 0],
    v = FX.par ? MPv : [0, 0];
  gl.uniform2f(u('MP'), m[0], m[1]);
  gl.uniform2f(u('MV'), v[0], v[1]);
  gl.uniform1i(u('A0'), 0);
  gl.uniform1i(u('A1'), 1);
  gl.uniform3fv(u('CA'), th.a);
  gl.uniform3fv(u('CB'), th.b);
  gl.uniform1f(u('MK'), g.M * .5 / 2);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
const S = {
  hov: -1,
  hv: [0, 0, 0],
  sp: [0, 0, 0],
  t0: [-9, -9, -9],
  fr: [0, 0, 0],
  ck: -1,
  cp: 0,
  cdir: 0,
  T: 0
};
window.__g = S;
if (P.has('hov')) {
  S.hov = +P.get('hov');
  S.hv[S.hov] = 1;
}
if (P.has('clk')) {
  S.ck = +P.get('clk');
  S.cp = +(P.get('cp') ?? 1);
  S.hov = S.ck;
  S.hv[S.ck] = 1;
}
if (P.has('sp') && S.hov >= 0) S.sp[S.hov] = +P.get('sp') * Math.PI / 180;
function hit(mx, my) {
  const {
      rot,
      M,
      HY,
      cx,
      cy
    } = geo(),
    fs = sharedFs(rot, M, HY),
    pad = 10 * DPR,
    hh = Math.max(fs * .7, 22 * DPR);
  if (rot) {
    let best = -1,
      bd = 1e9;
    for (let g = 0; g < 3; g++) {
      const [a, b] = GS[g];
      const [bx, by] = toS(cx + (a + b) / 2 * M, cy + (Y0 + Y1) / 2 * HY);
      const d = Math.abs(my - by);
      if (d < bd && Math.abs(mx - bx) < W * .48) {
        bd = d;
        best = g;
      }
    }
    return bd < M * .22 ? best : -1;
  }
  O.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
  for (let g = 0; g < 3; g++) {
    const [a, b] = GS[g];
    const [bx, by] = toS(cx + (a + b) / 2 * M, cy + (Y0 + Y1) / 2 * HY),
      hw = nmW(g) / 2 + pad;
    if (Math.abs(mx - bx) < hw && Math.abs(my - by) < hh) return g;
  }
  return -1;
}
const info = document.getElementById('info');
function openInfo(g) {
  document.getElementById('ik').textContent = RF[g];
  const ih = document.getElementById('ih');
  ih.textContent = NM[g];
  if (SUP[g]) {
    const su = document.createElement('sup');
    su.textContent = SUP[g];
    ih.appendChild(su);
  }
  document.getElementById('ip').textContent = TX[g];
  document.getElementById('iw').textContent = AW[g];
  const ie = document.getElementById('ie');
  ie.innerHTML = '';
  const ft = document.querySelector('#info .ft');
  let ia = document.getElementById('ia');
  if (ia.tagName !== 'BUTTON') {
    const n = document.createElement('button');
    n.id = 'ia';
    n.type = 'button';
    ia.replaceWith(n);
    ia = n;
  }
  ia.onclick = e => {
    e.stopPropagation();
    window.GaonEvent.compare(LK[g]);
  };
  ia.textContent = LT[g];
  document.getElementById('il').innerHTML = LG[g].map(n => `<img src="${window.__u('@@/G/' + n + '.png')}" alt="${n}" style="height:${(22 * lgH(n, LGI[n].naturalWidth || 1, LGI[n].naturalHeight || 1)).toFixed(1)}px">`).join('');
  info.classList.add('on');
}
function closeInfo() {
  info.classList.remove('on');
  S.cdir = -1;
  S.hov = -1;
  document.getElementById('ie').innerHTML = '';
}
document.getElementById('x').onclick = e => {
  e.stopPropagation();
  closeInfo();
};
let touch = window.matchMedia('(hover:none)').matches;
const MPt = [0, 0],
  MPs = [0, 0],
  MPv = [0, 0],
  MPw = [0, 0],
  NRs = [0, 0, 0];
let MX = -1e4,
  MY = -1e4;
c.parentNode.addEventListener('pointermove', e => {
  MPt[0] = e.clientX / window.innerWidth * 2 - 1;
  MPt[1] = e.clientY / window.innerHeight * 2 - 1;
  MX = e.clientX * DPR;
  MY = e.clientY * DPR;
  if (touch || S.ck >= 0) return;
  setHov(hit(e.clientX * DPR, e.clientY * DPR));
});
function setHov(g) {
  if (g == S.hov) return;
  S.hov = g;
  if (g >= 0) {
    S.t0[g] = S.T;
  }
}
c.addEventListener('click', e => {
  const g = hit(e.clientX * DPR, e.clientY * DPR);
  if (S.ck >= 0) {
    if (g != S.ck) closeInfo();
    return;
  }
  if (g < 0) {
    setHov(-1);
    return;
  }
  if (touch && S.hov != g) {
    setHov(g);
  }
  S.ck = g;
  S.cp = 0;
  S.cdir = 1;
});
document.querySelectorAll('#ui [data-t]').forEach(b => {
  b.onclick = () => {
    THM = +b.dataset.t;
    try {
      window.localStorage.setItem('c4dTheme3', THM);
    } catch (e) {}
    mark();
  };
});
document.querySelectorAll('#ui [data-d]').forEach(b => {
  b.onclick = () => {
    DVV = +b.dataset.d;
    try {
      window.localStorage.setItem('c4dDv', DVV);
    } catch (e) {}
    mark();
  };
});
document.querySelectorAll('#ui [data-p]').forEach(b => {
  b.onclick = () => {
    LPV = +b.dataset.p;
    mark();
  };
});
document.querySelectorAll('#ui [data-v]').forEach(b => {
  b.onclick = () => {
    BGV = +b.dataset.v;
    try {
      window.localStorage.setItem('c4dBgv3', BGV);
    } catch (e) {}
    mark();
  };
});
document.querySelectorAll('#ui [data-f]').forEach(b => {
  b.onclick = () => {
    FX[b.dataset.f] = !FX[b.dataset.f];
    mark();
  };
});
function mark() {
  document.querySelectorAll('#ui [data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p == LPV));
  document.querySelectorAll('#ui [data-d]').forEach(b => b.classList.toggle('on', +b.dataset.d == DVV));
  document.querySelectorAll('#ui [data-v]').forEach(b => b.classList.toggle('on', +b.dataset.v == BGV));
  document.querySelectorAll('#ui [data-t]').forEach(b => b.classList.toggle('on', +b.dataset.t == THM));
  document.querySelectorAll('#ui [data-f]').forEach(b => b.classList.toggle('off', !FX[b.dataset.f]));
}
mark();
const pb = document.getElementById('pb'),
  pv = document.getElementById('pv');
if (P.has('pv') || window.innerWidth < window.innerHeight) pb.style.display = 'none';
pb.onclick = () => {
  pv.style.display = 'flex';
  pv.innerHTML = `<iframe src="${window.location.pathname}?pv=1&theme=${THM}&lines=${+FX.lines}&kal=${+FX.kal}&flow=${+FX.flow}&par=${+FX.par}"></iframe>`;
};
pv.onclick = e => {
  if (e.target == pv) {
    pv.style.display = 'none';
    pv.innerHTML = '';
  }
};
const NC = {};
function nameCanvas(g, fs) {
  const k = g + '_' + (fs | 0) + '_' + THM;
  if (NC[k]) return NC[k];
  const cv = document.createElement('canvas');
  const x = cv.getContext('2d');
  x.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
  const w = Math.ceil(x.measureText(NM[g]).width) + fs;
  cv.width = w;
  cv.height = Math.ceil(fs * 1.6);
  x.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
  x.textAlign = 'center';
  x.textBaseline = 'middle';
  x.fillStyle = '#fff';
  x.fillText(NM[g], w / 2, cv.height / 2);
  return NC[k] = cv;
}
function hash(n) {
  return Math.sin(n * 127.1) * 43758.5453 % 1;
}
function gcol(g) {
  if (THM == 4) return [[214, 232, 230], [228, 232, 242], [226, 220, 246]][g];
  if (THM == 3) return [[232, 214, 180], [215, 240, 255], [205, 185, 255]][g];
  return [[150, 235, 215], [255, 214, 160], [205, 175, 255]][g];
}
let NOC = null,
  NMC = null,
  FPV = 0;
function focusXf() {
  const g = geo();
  if (!g.rot || S.ck < 0) return null;
  const e = smooth(0, 1, S.cp),
    [a, b] = GS[S.ck];
  const gx = g.cx + (a + b) / 2 * g.M,
    gy = g.cy;
  const s = 1 + .25 * e,
    tx = gx + (H * .4 - gx) * e;
  return {
    e,
    s,
    G: [gx, gy],
    T: [tx, gy]
  };
}
function xfOf(f) {
  if (!f) return [1, 0, 0, 1, 0, 0];
  const [gx, gy] = toS(f.G[0], f.G[1]),
    [tx, ty] = toS(f.T[0], f.T[1]);
  return [f.s, 0, 0, f.s, tx - gx * f.s, ty - gy * f.s];
}
function nmW(g) {
  return O.measureText(NM[g]).width + (SUP[g] ? O.measureText(SUP[g]).width * .42 + 4 : 0);
}
function sharedFs(rot, M, HY) {
  const hh = (Y1 - Y0) * HY;
  let fs = rot ? Math.min(.27 * M * .55, hh * .16) : hh * .2;
  O.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
  let k = 1;
  for (let g = 0; g < 3; g++) {
    const [a, b] = GS[g];
    const lim = rot ? hh * .86 : (b - a) * M * .95;
    k = Math.min(k, lim / nmW(g));
  }
  return Math.round(fs * k);
}
function nmText(x, g, tx, ty, fs) {
  x.fillText(NM[g], tx, ty);
  if (!SUP[g]) return;
  const w = x.measureText(NM[g]).width,
    f0 = x.font,
    al = x.textAlign;
  x.textAlign = 'left';
  const top = ty - x.measureText(NM[g]).actualBoundingBoxAscent;
  x.font = `600 ${Math.round(fs * .38)}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
  x.fillText(SUP[g], tx + w / 2 + fs * .06, top + x.measureText(SUP[g]).actualBoundingBoxAscent);
  x.font = f0;
  x.textAlign = al;
}
function names() {
  O.setTransform(1, 0, 0, 1, 0, 0);
  O.clearRect(0, 0, W, H);
  SC.setTransform(1, 0, 0, 1, 0, 0);
  SC.clearRect(0, 0, W, H);
  const {
    ph,
    rot,
    M,
    HY,
    cx,
    cy
  } = geo();
  const FX0 = focusXf(),
    XF = xfOf(FX0);
  O.setTransform(...XF);
  SC.setTransform(...XF);
  for (let g = 0; g < 3; g++) {
    const hv = S.hv[g],
      nr = NRs[g];
    let vis = 1;
    if (FX0) {
      vis = g == S.ck ? 1 : 1 - FX0.e;
    } else {
      if (S.ck == 0) vis = 1 - Math.min(1, Math.sin(Math.PI * Math.min(1, S.cp)) * 2.5);
      if (S.ck == 2 && g != 2) vis = 1 - Math.min(1, S.cp * 1.6);
      if (S.ck == 1) vis = 1 - Math.sin(Math.PI * Math.min(1, S.cp)) * .8;
      if (S.ck < 0) vis *= 1 - .6 * Math.max(0, Math.max(...S.hv) - hv);
    }
    if (vis < .02) continue;
    const [a, b] = GS[g],
      pop = !FX0 && S.ck == 1 && g == 1 ? 1 + .32 * smooth(.2, .9, S.cp) : 1;
    const x0 = cx + a * M * pop,
      x1 = cx + b * M * pop,
      y0 = cy + Y0 * HY * pop,
      hh = (Y1 - Y0) * HY * pop;
    let fs = sharedFs(rot, M, HY) * pop;
    const c0 = gcol(g),
      k = Math.min(1, hv),
      col = c0.map(v => Math.round(v + (255 - v) * k));
    {
      const [bx, by] = toS((x0 + x1) / 2, y0 + hh / 2),
        f2 = Math.max(9, (ph ? 10 : 11.5) * DPR);
      O.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
      const top = by - fs * .75,
        bot = by + fs * .9 + f2 * 10,
        rx = nmW(g) * .62 + fs * .7,
        ry = (bot - top) * .62,
        a = (.44 * vis).toFixed(3);
      SC.save();
      SC.translate(bx, (top + bot) / 2);
      SC.scale(rx, ry);
      const sg = SC.createRadialGradient(0, 0, 0, 0, 0, 1);
      sg.addColorStop(0, `rgba(0,0,0,${a})`);
      sg.addColorStop(.55, `rgba(0,0,0,${(a * .82).toFixed(3)})`);
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      SC.fillStyle = sg;
      SC.fillRect(-1, -1, 2, 2);
      SC.restore();
    }
    if (TMV == 4 && hv > .01) {
      const [bx, by] = toS((x0 + x1) / 2, y0 + hh / 2);
      const bw = (rot ? hh : x1 - x0) * .62,
        bh = fs * 1.25;
      const gr = O.createLinearGradient(bx - bw, 0, bx + bw, 0);
      const ba = (.22 * hv).toFixed(3);
      gr.addColorStop(0, `rgba(${col},0)`);
      gr.addColorStop(.25, `rgba(${col},${ba})`);
      gr.addColorStop(.75, `rgba(${col},${ba})`);
      gr.addColorStop(1, `rgba(${col},0)`);
      O.fillStyle = gr;
      O.filter = `blur(${Math.round(fs * .25)}px)`;
      O.fillRect(bx - bw, by - bh / 2, bw * 2, bh);
      O.filter = 'none';
      O.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
      O.textAlign = 'center';
      O.textBaseline = 'middle';
      O.fillStyle = `rgba(${col},${(.32 * hv * vis).toFixed(3)})`;
      nmText(O, g, bx, by, fs);
      O.textBaseline = 'alphabetic';
    }
    if (TMV == 4) {
      const oc = NOC || (NOC = document.createElement('canvas'));
      if (oc.width != W || oc.height != H) {
        oc.width = W;
        oc.height = H;
      }
      const ox = oc.getContext('2d');
      ox.globalCompositeOperation = 'source-over';
      ox.setTransform(1, 0, 0, 1, 0, 0);
      ox.clearRect(0, 0, W, H);
      ox.setTransform(...XF);
      ox.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
      ox.textAlign = 'center';
      ox.textBaseline = 'middle';
      const al = vis * (.34 + .2 * nr + .42 * hv);
      ox.shadowColor = `rgba(${col},${Math.min(1, al * 1.2)})`;
      ox.shadowBlur = fs * (.15 + .3 * hv);
      ox.fillStyle = `rgba(${col},${al})`;
      const [tx0, ty0] = toS((x0 + x1) / 2, y0 + hh / 2);
      nmText(ox, g, tx0, ty0, fs);
      if (hv > .3) {
        ox.globalAlpha = hv * .35;
        nmText(ox, g, tx0, ty0, fs);
        ox.globalAlpha = 1;
      }
      ox.shadowBlur = 0;
      const mc = NMC || (NMC = document.createElement('canvas'));
      if (mc.width != W || mc.height != H) {
        mc.width = W;
        mc.height = H;
      }
      const mx = mc.getContext('2d');
      mx.setTransform(1, 0, 0, 1, 0, 0);
      mx.clearRect(0, 0, W, H);
      if (rot) {
        mx.fillStyle = 'rgba(255,255,255,.6)';
        mx.fillRect(0, 0, W, H);
      }
      mx.setTransform(...XF);
      mx.filter = `blur(${Math.max(1, Math.round(fs * .06))}px)`;
      mx.fillStyle = '#fff';
      for (const p of PAN) {
        if (p[4] != g) continue;
        let px0 = cx + p[0] * M * pop,
          px1 = cx + p[1] * M * pop;
        if (hv > .001) {
          const cp = Math.cos(S.sp[g]),
            hw = (px1 - px0) / 2 * Math.abs(cp),
            tk = (px1 - px0) * .18 * Math.abs(Math.sin(S.sp[g])),
            m = (px0 + px1) / 2;
          px0 = m - hw - tk / 2;
          px1 = m + hw - tk / 2;
        }
        if (rot) mx.fillRect(y0 - fs, px0, hh + fs * 2, Math.max(0, px1 - px0));else mx.fillRect(px0, y0 - fs, Math.max(0, px1 - px0), hh + fs * 2);
      }
      mx.filter = 'none';
      ox.setTransform(1, 0, 0, 1, 0, 0);
      mx.setTransform(1, 0, 0, 1, 0, 0);
      ox.globalCompositeOperation = 'destination-in';
      ox.drawImage(mc, 0, 0);
      ox.globalCompositeOperation = 'source-over';
      O.setTransform(1, 0, 0, 1, 0, 0);
      O.drawImage(oc, 0, 0);
      O.setTransform(...XF);
      O.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
      O.textAlign = 'center';
      O.textBaseline = 'middle';
      O.fillStyle = `rgba(${col},${(.17 * vis * (1 - .5 * hv)).toFixed(3)})`;
      nmText(O, g, tx0, ty0, fs);
      O.textBaseline = 'alphabetic';
    } else {
      O.save();
      O.beginPath();
      if (TMV != 0 && TMV != 4) {
        O.rect(0, 0, W, H);
      } else for (const p of PAN) {
        if (p[4] != g) continue;
        let px0 = cx + p[0] * M * pop,
          px1 = cx + p[1] * M * pop;
        if (hv > .001) {
          const cp = Math.cos(S.sp[g]),
            hw = (px1 - px0) / 2 * Math.abs(cp),
            tk = (px1 - px0) * .18 * Math.abs(Math.sin(S.sp[g])),
            m = (px0 + px1) / 2;
          px0 = m - hw - tk / 2;
          px1 = m + hw - tk / 2;
        }
        if (rot) O.rect(y0, px0, hh, Math.max(0, px1 - px0));else O.rect(px0, y0, Math.max(0, px1 - px0), hh);
      }
      O.clip();
      if (TMV == 2) fs *= .62;
      if (TMV == 3) {
        const [bx, by] = toS((x0 + x1) / 2, y0 + hh / 2);
        const bw = (rot ? hh : x1 - x0) * .62,
          bh = fs * 1.25;
        const gr = O.createLinearGradient(bx - bw, 0, bx + bw, 0);
        gr.addColorStop(0, `rgba(${col},0)`);
        gr.addColorStop(.25, `rgba(${col},${.07 + .08 * hv})`);
        gr.addColorStop(.75, `rgba(${col},${.07 + .08 * hv})`);
        gr.addColorStop(1, `rgba(${col},0)`);
        O.fillStyle = gr;
        O.filter = `blur(${Math.round(fs * .25)}px)`;
        O.fillRect(bx - bw, by - bh / 2, bw * 2, bh);
        O.filter = 'none';
      }
      O.font = `600 ${fs}px "Big Shoulders Display","GAON Event Sans","Arial Narrow",sans-serif`;
      O.textAlign = 'center';
      O.textBaseline = 'middle';
      const al = vis * (TMV == 0 || TMV == 4 ? .2 + .22 * nr + .6 * hv : TMV == 2 ? .35 + .2 * nr + .45 * hv : .3 + .2 * nr + .5 * hv);
      O.shadowColor = `rgba(${col},${Math.min(1, al * 1.4)})`;
      O.shadowBlur = fs * (.15 + .35 * hv);
      O.fillStyle = `rgba(${col},${al})`;
      const [tx0, ty0] = TMV == 2 && rot ? toS(x1 + fs * .9, y0 + hh / 2) : toS((x0 + x1) / 2, TMV == 2 ? y0 + hh + fs * .75 : y0 + hh / 2);
      O.fillText(NM[g], tx0, ty0);
      if (hv > .3) {
        O.globalAlpha = hv * .5;
        O.fillText(NM[g], tx0, ty0);
      }
      O.restore();
      O.globalAlpha = 1;
      O.textBaseline = 'alphabetic';
    }
    if (S.ck < 0 && !touch) {
      const f2 = Math.max(8, (ph ? 9 + hv : 10 + 1.5 * hv) * DPR),
        lc = c0.map(v => Math.round(v + (255 - v) * k * (.45 + .55 * k)));
      O.textAlign = 'center';
      const lines = [[KD[g], `${f2}px "JetBrains Mono","GAON Event Sans",monospace`, .36 + .2 * nr + (.31 + .1 * nr) * hv], [RL[g], `${f2 * .92}px "JetBrains Mono","GAON Event Sans",monospace`, .08 * nr + (.75 + .02 * nr) * hv], [g == 0 ? CTA[0] : touch ? TAP2 : CTA[g], `${f2 * (1.05 + .1 * hv)}px Inter, "GAON Event Sans",sans-serif`, .85 * hv]];
      let yy = rot ? (x0 + x1) / 2 + fs * .8 + f2 * 1.2 : TMV == 2 ? y0 + hh + f2 * 2.4 + fs * 1.3 : Math.min(y0 + hh, toS((x0 + x1) / 2, y0 + hh / 2)[1] + fs * .9) + f2 * 2.4;
      const xc = rot ? W / 2 : (x0 + x1) / 2;
      let fit = 2;
      {
        let lim = H * .86;
        try {
          const pe = window.parent !== window && window.parent.document.querySelector('#bl-ui .bl-prompt');
          const r = pe && pe.getBoundingClientRect();
          if (r && r.height) lim = Math.min(lim, (r.top - 12) * DPR);
        } catch (e) {}
        const ny = toS((x0 + x1) / 2, y0 + hh / 2)[1],
          nb = ny + fs * .62 + f2,
          nt = ny - fs * .62,
          row = f2 * 1.8,
          hs = [row * 3 + f2 * 1.6, row * 3, row];
        if (yy + hs[0] > lim) {
          if (rot && nt - hs[0] - f2 * .4 > H / 2 + fs * .75) yy = nt - hs[0] - f2 * .9;else {
            fit = -1;
            for (let L = 0; L < 3; L++) {
              const y2 = Math.max(nb, lim - hs[L]);
              if (y2 + hs[L] <= lim) {
                yy = y2;
                fit = 2 - L;
                break;
              }
            }
          }
        }
      }
      for (const [t, f, a2] of lines.slice(0, fit > 0 ? 3 : fit == 0 ? 1 : 0)) {
        if (a2 > .01) {
          O.font = f;
          O.fillStyle = `rgba(${lc},${Math.min(1, a2) * vis})`;
          let iw = O.measureText(t).width;
          if (iw > W - 24 * DPR) {
            O.font = f.replace(/^[\d.]+px/, m => (parseFloat(m) * (W - 24 * DPR) / iw).toFixed(1) + 'px');
            iw = O.measureText(t).width;
          }
          O.fillText(t, Math.max(iw / 2 + 10, Math.min(W - iw / 2 - 10, xc)), yy);
        }
        yy += f2 * 1.8;
      }
      if (fit > 1) {
        const lh = Math.round(f2 * (1.15 + .2 * hv)),
          ims = LG[g].map(n => LGI[n]).filter(i => i.complete && i.naturalWidth);
        if (ims.length) {
          const gap = lh * .9,
            hs = ims.map((i, k) => lh * 1.05 * lgH(LG[g][k], i.naturalWidth, i.naturalHeight)),
            ws = ims.map((i, k) => i.naturalWidth / i.naturalHeight * hs[k]),
            tot = ws.reduce((p, q) => p + q, 0) + gap * (ims.length - 1);
          let lx = Math.max(10, Math.min(W - tot - 10, xc - tot / 2));
          O.globalAlpha = Math.min(1, (.3 + .1 * nr + (.36 + .04 * nr) * hv) * vis);
          for (let i = 0; i < ims.length; i++) {
            O.drawImage(ims[i], lx, yy + lh * .3 - hs[i] / 2, ws[i], hs[i]);
            lx += ws[i] + gap;
          }
          O.globalAlpha = 1;
        }
      }
    }
  }
}
const TC = {};
function tint(nc, pre) {
  const k = nc.width + '_' + nc.height + pre;
  if (TC[k]) return TC[k];
  const cv = document.createElement('canvas');
  cv.width = nc.width;
  cv.height = nc.height;
  const x = cv.getContext('2d');
  x.drawImage(nc, 0, 0);
  x.globalCompositeOperation = 'source-in';
  x.fillStyle = pre + '1)';
  x.fillRect(0, 0, cv.width, cv.height);
  return TC[k] = cv;
}
function white(nc, hv, n) {
  return hv > .6 ? nc : tint(nc, `rgba(${Math.round(n[0] + (255 - n[0]) * hv)},${Math.round(n[1] + (255 - n[1]) * hv)},${Math.round(n[2] + (255 - n[2]) * hv)},`);
}
const smooth = (a, b, x) => {
  x = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return x * x * (3 - 2 * x);
};
const A = [];
let last = 0;
let acc = 0,
  nf = 0;
function draw(now) {
  const dt = FRZ ? 0 : Math.min(.05, (now - last) / 1000 || 0);
  last = now;
  if (!FRZ && dt > 0) {
    acc += dt;
    nf++;
    if (nf == 40) {
      if (acc / nf > 1 / 38 && RS > .56) {
        RS *= .75;
        size();
      }
      acc = 0;
      nf = 0;
    }
  }
  S.T = FRZ ? +P.get('t') : S.T + dt;
  const T = S.T;
  for (let g = 0; g < 3; g++) {
    const tgt = g == S.hov || g == S.ck ? 1 : 0;
    if (!FRZ) S.hv[g] += (tgt - S.hv[g]) * Math.min(1, dt * 6);
    const st = (T - S.t0[g]) / .7;
    if (!FRZ || !P.has('sp')) S.sp[g] = st >= 0 && st < 1 ? Math.PI * 2 * (1 - Math.pow(1 - st, 3)) : 0;
    if (FRZ && P.has('sp') && g == S.hov) S.sp[g] = +P.get('sp') * Math.PI / 180;
    S.fr[g] += dt * (2 + 10 * S.hv[g]);
  }
  {
    const tx = touch ? Math.sin(T * .13) * .6 : MPt[0],
      ty = touch ? Math.sin(T * .09) * .3 : MPt[1];
    for (let i = 0; i < 2; i++) {
      const tg = i ? ty : tx;
      MPv[i] += ((tg - MPs[i]) * 55 - MPv[i] * 6.5) * dt;
      MPs[i] += MPv[i] * dt;
      MPw[i] += (MPs[i] - MPw[i]) * Math.min(1, dt * 1.4);
    }
    const {
      M,
      HY,
      cx,
      cy
    } = geo();
    for (let g = 0; g < 3; g++) {
      const [a, b] = GS[g];
      const [SX, SY] = toS(MX, MY);
      const gx = cx + (a + b) / 2 * M,
        dx = Math.max(0, Math.abs(SX - gx) - (b - a) * M / 2),
        dy = Math.max(0, Math.abs(SY - cy) - (Y1 - Y0) * HY / 2);
      const t2 = Math.exp(-Math.hypot(dx, dy) / (M * .12));
      NRs[g] += (t2 - NRs[g]) * Math.min(1, dt * 4);
    }
  }
  if (FRZ && P.has('mx')) {
    MPs[0] = +P.get('mx');
    MPs[1] = +(P.get('my') || 0);
    MPv[0] = +(P.get('mv') || 0);
    MPw[0] = +(P.get('mw') ?? MPs[0]);
    MPw[1] = +(P.get('mwy') ?? MPs[1]);
  }
  if (FRZ && P.has('near')) {
    NRs[+P.get('near')] = 1;
  }
  if (FRZ) for (let g = 0; g < 3; g++) S.fr[g] = (g == 0 ? 70 : 30) + T * (2 + 10 * S.hv[g]);
  if (GV && S.ck >= 0 && S.cdir > 0) S.cp = .999;
  if (S.ck >= 0 && !FRZ) {
    S.cp += S.cdir * dt / (S.cdir > 0 ? 1.6 : .9);
    if (S.cp >= 1 && S.cdir > 0) {
      S.cp = 1;
      S.cdir = 0;
      openInfo(S.ck);
    }
    if (S.cp <= 0 && S.cdir < 0) {
      S.cp = 0;
      S.cdir = 0;
      S.ck = -1;
    }
  }
  if (GV) {
    GV.sync();
    window.requestAnimationFrame(draw);
    return;
  }
  const {
    M,
    HY
  } = geo();
  const th = THEMES[THM];
  let DZ = 0,
    KK = P.has('kk') ? +P.get('kk') : .3;
  const PHF = geo().rot;
  if (S.ck == 0 && !PHF) {
    const e = smooth(0, 1, S.cp);
    DZ = e * 3;
    KK = .3 + .45 * Math.sin(Math.PI * S.cp);
  }
  if (S.ck == 2 && !PHF) KK = .3 - .12 * S.cp;
  drawLattice(T);
  gl.bindFramebuffer(gl.FRAMEBUFFER, FB);
  gl.viewport(0, 0, W, H);
  gl.useProgram(P1.p);
  const u = P1.u;
  gl.uniform2f(u('uR'), W, H);
  gl.uniform1f(u('ROT'), geo().rot ? 1 : 0);
  gl.uniform1f(u('T'), T);
  gl.uniform1f(u('M'), M);
  gl.uniform1f(u('HY'), HY);
  gl.uniform1f(u('DZ'), DZ);
  {
    const f = focusXf();
    gl.uniform2fv(u('FG'), f ? f.G : [0, 0]);
    gl.uniform2fv(u('FT'), f ? f.T : [0, 0]);
    gl.uniform1f(u('FS'), f ? f.s : 1);
    gl.uniform2f(u('FO'), f ? S.ck : -1, f ? f.e : 0);
    FPV = f ? f.e : 0;
  }
  gl.uniform4fv(u('PA[0]'), PAN.flatMap(p => [p[0], p[1], p[3], p[4] * 4 + p[2] * 2]));
  gl.uniform2fv(u('GS[0]'), GS.flat());
  gl.uniform1i(u('A0'), 0);
  gl.uniform1i(u('A1'), 1);
  gl.uniform3fv(u('CA'), th.a);
  gl.uniform3fv(u('CB'), th.b);
  gl.uniform1f(u('EG'), th.e);
  gl.uniform1f(u('AUR'), THM == 1 || THM == 4 ? 1 : 0);
  gl.uniform1f(u('SIL'), THM == 4 ? 1 : 0);
  gl.uniform1f(u('BGV'), BGV);
  gl.uniform1f(u('DV'), DVV);
  gl.uniform1f(u('TRI'), THM == 3 ? 1 : 0);
  gl.uniform1f(u('LN'), 0);
  gl.uniform1f(u('BGM'), P.get('bg') == '0' ? 0 : 1);
  gl.uniform1fv(u('EX[0]'), PAN.flatMap(p => [p[0], p[1]]));
  gl.uniform1f(u('DF'), FX.flow ? FRZ ? +(P.get('df') || 0) : T / 45 % 1 : 0);
  gl.uniform2f(u('MP'), FX.par ? MPs[0] : 0, FX.par ? MPs[1] : 0);
  gl.uniform3fv(u('NR'), NRs);
  const fl = [0, 1, 2].map(g => {
    const s = T - S.t0[g];
    return s >= 0 && s < 1.2 ? Math.exp(-s / .18) * .6 + Math.exp(-Math.pow((s - .35) / .08, 2)) * .5 : 0;
  });
  gl.uniform3fv(u('HV'), S.hv);
  gl.uniform3fv(u('SP'), S.sp);
  gl.uniform3fv(u('FL'), fl);
  gl.uniform3fv(u('FR'), S.fr);
  gl.uniform4f(u('CK'), geo().rot ? -1 : S.ck + 1 > 0 ? S.ck + (S.ck == 0 ? 0 : 0) : -1, S.cp, 0, 0);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  if (BGV == 3 && (HN < 0 || T - HL > .3 || FRZ)) {
    const fill = HN < 0 || FRZ;
    for (let k = 0; k < (fill ? 6 : 1); k++) {
      HC = fill ? k : (HC + 1) % 6;
      gl.bindFramebuffer(gl.FRAMEBUFFER, HFB);
      gl.viewport(HC % 3 * HW, Math.floor(HC / 3) * HH, HW, HH);
      gl.useProgram(PH.p);
      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, FT);
      gl.uniform1i(PH.u('B'), 2);
      gl.uniform2f(PH.u('R'), HW, HH);
      gl.uniform2f(PH.u('O'), HC % 3 * HW, Math.floor(HC / 3) * HH);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    HN = 1;
    HL = T;
  }
  {
    const ro = geo().rot,
      w = P3.u;
    gl.useProgram(P3.p);
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, HTX);
    gl.uniform1i(w('HT'), 5);
    gl.uniform1f(w('HC'), HC);
    gl.uniform1f(w('T'), T);
    const zt = T * .04;
    gl.uniform1f(w('ZP'), zt % 1);
    gl.uniform1f(w('ZC'), Math.floor(zt));
    const sw = a => ro ? [-a[1], a[0]] : [a[0], -a[1]];
    const mf = FX.par ? MPs : [0, 0],
      mw = FX.par ? MPw : [0, 0];
    gl.uniform2fv(w('MF'), sw(mf));
    gl.uniform2fv(w('MW'), sw(mw));
    gl.bindFramebuffer(gl.FRAMEBUFFER, FB2);
    gl.viewport(0, 0, W, H);
    gl.useProgram(P3.p);
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, FT);
    gl.uniform1i(w('B'), 2);
    gl.uniform2f(w('R'), W, H);
    gl.uniform1f(w('BGV'), BGV);
    gl.uniform1f(w('FPC'), FPV);
    const sx = 1.06 * M,
      sy = .5 * HY,
      wx = .56 * M,
      wy = .34 * HY;
    gl.uniform2f(w('SPC'), ro ? sy : sx, ro ? sx : sy);
    gl.uniform2f(w('WIN'), ro ? wy : wx, ro ? wx : wy);
    const mp = FX.par ? MPs : [0, 0];
    gl.uniform2f(w('MP'), ro ? -mp[1] : mp[0], ro ? mp[0] : -mp[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  gl.useProgram(P2.p);
  const v = P2.u;
  gl.activeTexture(gl.TEXTURE2);
  gl.bindTexture(gl.TEXTURE_2D, FT2);
  gl.uniform1i(v('B'), 2);
  gl.activeTexture(gl.TEXTURE3);
  gl.bindTexture(gl.TEXTURE_2D, LTX);
  gl.uniform1i(v('LT'), 3);
  gl.uniform2f(v('R'), W, H);
  gl.uniform1f(v('T'), T);
  gl.uniform1f(v('KK'), KK);
  gl.uniform1f(v('SEAM'), S.hv[1]);
  gl.uniform1f(v('LPV'), LPV);
  {
    const m = FX.par ? MPs : [0, 0],
      w2 = FX.par ? MPw : [0, 0],
      ro = geo().rot,
      dx = m[0] - w2[0],
      dy = m[1] - w2[1];
    gl.uniform4f(v('LM'), ro ? 0 : m[0] * .025, ro ? -m[1] * .025 : 0, ro ? 0 : dx * .06, ro ? -dy * .06 : 0);
  }
  gl.uniform3fv(v('CA'), THEMES[THM].a);
  gl.uniform3fv(v('CB'), THEMES[THM].b);
  gl.uniform1f(v('PRI'), THM == 3 || THM == 4 ? 1 : 0);
  gl.uniform1f(v('ROT'), geo().rot ? 1 : 0);
  let hb = [0, 0, -1, 0];
  const g = S.hov >= 0 ? S.hov : S.ck;
  if (g >= 0 && S.ck != 0 && !geo().rot) {
    const {
      cx,
      cy
    } = geo();
    const [a, b] = GS[g];
    const [hx, hy] = toS(cx + (a + b) / 2 * M, cy);
    hb = [hx / W, 1 - hy / H, Math.max((b - a) * M / 2, (Y1 - Y0) * HY / 2) / H * 1.1 * S.hv[g], 0];
  }
  gl.uniform4fv(v('HB'), hb);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  names();
  if (FRZ) {
    gl.finish();
    window.__done = 1;
    return;
  }
  window.requestAnimationFrame(draw);
}
let n = 0;
[[window.__u('@@/G/wave.jpg'), 0], [window.__u('@@/G/spec.jpg'), 1]].forEach(([s, k]) => {
  const im = new Image();
  im.onload = () => {
    tex(k, im);
    if (++n == 2) start();
  };
  im.src = s;
});
function start() {
  Promise.race([document.fonts.load('600 40px "Big Shoulders Display"'), new Promise(r => window.setTimeout(r, 3000))]).then(() => {
    if (FRZ) {
      info.style.transition = 'none';
      if (S.ck >= 0 && S.cp >= 1) openInfo(S.ck);
    }
    window.requestAnimationFrame(draw);
  });
}
window.__def({ fakeGL: () => fakeGL, lgH: () => lgH, sh: () => sh, prog: () => prog, tex: () => tex, size: () => size, buildLines: () => buildLines, lineTarget: () => lineTarget, rotM: () => rotM, drawLines: () => drawLines, drawLattice: () => drawLattice, hit: () => hit, openInfo: () => openInfo, closeInfo: () => closeInfo, setHov: () => setHov, mark: () => mark, nameCanvas: () => nameCanvas, hash: () => hash, gcol: () => gcol, focusXf: () => focusXf, xfOf: () => xfOf, nmW: () => nmW, sharedFs: () => sharedFs, nmText: () => nmText, names: () => names, tint: () => tint, white: () => white, draw: () => draw, start: () => start });
  },
});
