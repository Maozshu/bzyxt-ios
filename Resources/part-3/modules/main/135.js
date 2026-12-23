135: [ function(e, t, i) {
"use strict";
var r = e("minimalistic-assert"), n = e("inherits");
i.inherits = n;
function a(e, t) {
return 55296 == (64512 & e.charCodeAt(t)) && !(t < 0 || t + 1 >= e.length) && 56320 == (64512 & e.charCodeAt(t + 1));
}
i.toArray = function(e, t) {
if (Array.isArray(e)) return e.slice();
if (!e) return [];
var i = [];
if ("string" == typeof e) if (t) {
if ("hex" === t) {
(e = e.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0 && (e = "0" + e);
for (n = 0; n < e.length; n += 2) i.push(parseInt(e[n] + e[n + 1], 16));
}
} else for (var r = 0, n = 0; n < e.length; n++) {
var s = e.charCodeAt(n);
if (s < 128) i[r++] = s; else if (s < 2048) {
i[r++] = s >> 6 | 192;
i[r++] = 63 & s | 128;
} else if (a(e, n)) {
s = 65536 + ((1023 & s) << 10) + (1023 & e.charCodeAt(++n));
i[r++] = s >> 18 | 240;
i[r++] = s >> 12 & 63 | 128;
i[r++] = s >> 6 & 63 | 128;
i[r++] = 63 & s | 128;
} else {
i[r++] = s >> 12 | 224;
i[r++] = s >> 6 & 63 | 128;
i[r++] = 63 & s | 128;
}
} else for (n = 0; n < e.length; n++) i[n] = 0 | e[n];
return i;
};
i.toHex = function(e) {
for (var t = "", i = 0; i < e.length; i++) t += o(e[i].toString(16));
return t;
};
function s(e) {
return (e >>> 24 | e >>> 8 & 65280 | e << 8 & 16711680 | (255 & e) << 24) >>> 0;
}
i.htonl = s;
i.toHex32 = function(e, t) {
for (var i = "", r = 0; r < e.length; r++) {
var n = e[r];
"little" === t && (n = s(n));
i += c(n.toString(16));
}
return i;
};
function o(e) {
return 1 === e.length ? "0" + e : e;
}
i.zero2 = o;
function c(e) {
return 7 === e.length ? "0" + e : 6 === e.length ? "00" + e : 5 === e.length ? "000" + e : 4 === e.length ? "0000" + e : 3 === e.length ? "00000" + e : 2 === e.length ? "000000" + e : 1 === e.length ? "0000000" + e : e;
}
i.zero8 = c;
i.join32 = function(e, t, i, n) {
var a = i - t;
r(a % 4 == 0);
for (var s = new Array(a / 4), o = 0, c = t; o < s.length; o++, c += 4) {
var f;
f = "big" === n ? e[c] << 24 | e[c + 1] << 16 | e[c + 2] << 8 | e[c + 3] : e[c + 3] << 24 | e[c + 2] << 16 | e[c + 1] << 8 | e[c];
s[o] = f >>> 0;
}
return s;
};
i.split32 = function(e, t) {
for (var i = new Array(4 * e.length), r = 0, n = 0; r < e.length; r++, n += 4) {
var a = e[r];
if ("big" === t) {
i[n] = a >>> 24;
i[n + 1] = a >>> 16 & 255;
i[n + 2] = a >>> 8 & 255;
i[n + 3] = 255 & a;
} else {
i[n + 3] = a >>> 24;
i[n + 2] = a >>> 16 & 255;
i[n + 1] = a >>> 8 & 255;
i[n] = 255 & a;
}
}
return i;
};
i.rotr32 = function(e, t) {
return e >>> t | e << 32 - t;
};
i.rotl32 = function(e, t) {
return e << t | e >>> 32 - t;
};
i.sum32 = function(e, t) {
return e + t >>> 0;
};
i.sum32_3 = function(e, t, i) {
return e + t + i >>> 0;
};
i.sum32_4 = function(e, t, i, r) {
return e + t + i + r >>> 0;
};
i.sum32_5 = function(e, t, i, r, n) {
return e + t + i + r + n >>> 0;
};
i.sum64 = function(e, t, i, r) {
var n = e[t], a = r + e[t + 1] >>> 0, s = (a < r ? 1 : 0) + i + n;
e[t] = s >>> 0;
e[t + 1] = a;
};
i.sum64_hi = function(e, t, i, r) {
return (t + r >>> 0 < t ? 1 : 0) + e + i >>> 0;
};
i.sum64_lo = function(e, t, i, r) {
return t + r >>> 0;
};
i.sum64_4_hi = function(e, t, i, r, n, a, s, o) {
var c = 0, f = t;
c += (f = f + r >>> 0) < t ? 1 : 0;
c += (f = f + a >>> 0) < a ? 1 : 0;
return e + i + n + s + (c += (f = f + o >>> 0) < o ? 1 : 0) >>> 0;
};
i.sum64_4_lo = function(e, t, i, r, n, a, s, o) {
return t + r + a + o >>> 0;
};
i.sum64_5_hi = function(e, t, i, r, n, a, s, o, c, f) {
var h = 0, u = t;
h += (u = u + r >>> 0) < t ? 1 : 0;
h += (u = u + a >>> 0) < a ? 1 : 0;
h += (u = u + o >>> 0) < o ? 1 : 0;
return e + i + n + s + c + (h += (u = u + f >>> 0) < f ? 1 : 0) >>> 0;
};
i.sum64_5_lo = function(e, t, i, r, n, a, s, o, c, f) {
return t + r + a + o + f >>> 0;
};
i.rotr64_hi = function(e, t, i) {
return (t << 32 - i | e >>> i) >>> 0;
};
i.rotr64_lo = function(e, t, i) {
return (e << 32 - i | t >>> i) >>> 0;
};
i.shr64_hi = function(e, t, i) {
return e >>> i;
};
i.shr64_lo = function(e, t, i) {
return (e << 32 - i | t >>> i) >>> 0;
};
}, {
inherits: 138,
"minimalistic-assert": 142
} ],