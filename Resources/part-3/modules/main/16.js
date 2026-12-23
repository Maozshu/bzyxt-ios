16: [ function(e, t, i) {
"use strict";
i.byteLength = function(e) {
var t = f(e), i = t[0], r = t[1];
return 3 * (i + r) / 4 - r;
};
i.toByteArray = function(e) {
var t, i, r = f(e), s = r[0], o = r[1], c = new a(h(0, s, o)), u = 0, d = o > 0 ? s - 4 : s;
for (i = 0; i < d; i += 4) {
t = n[e.charCodeAt(i)] << 18 | n[e.charCodeAt(i + 1)] << 12 | n[e.charCodeAt(i + 2)] << 6 | n[e.charCodeAt(i + 3)];
c[u++] = t >> 16 & 255;
c[u++] = t >> 8 & 255;
c[u++] = 255 & t;
}
if (2 === o) {
t = n[e.charCodeAt(i)] << 2 | n[e.charCodeAt(i + 1)] >> 4;
c[u++] = 255 & t;
}
if (1 === o) {
t = n[e.charCodeAt(i)] << 10 | n[e.charCodeAt(i + 1)] << 4 | n[e.charCodeAt(i + 2)] >> 2;
c[u++] = t >> 8 & 255;
c[u++] = 255 & t;
}
return c;
};
i.fromByteArray = function(e) {
for (var t, i = e.length, n = i % 3, a = [], s = 0, o = i - n; s < o; s += 16383) a.push(u(e, s, s + 16383 > o ? o : s + 16383));
if (1 === n) {
t = e[i - 1];
a.push(r[t >> 2] + r[t << 4 & 63] + "==");
} else if (2 === n) {
t = (e[i - 2] << 8) + e[i - 1];
a.push(r[t >> 10] + r[t >> 4 & 63] + r[t << 2 & 63] + "=");
}
return a.join("");
};
for (var r = [], n = [], a = "undefined" != typeof Uint8Array ? Uint8Array : Array, s = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/", o = 0, c = s.length; o < c; ++o) {
r[o] = s[o];
n[s.charCodeAt(o)] = o;
}
n["-".charCodeAt(0)] = 62;
n["_".charCodeAt(0)] = 63;
function f(e) {
var t = e.length;
if (t % 4 > 0) throw new Error("Invalid string. Length must be a multiple of 4");
var i = e.indexOf("=");
-1 === i && (i = t);
return [ i, i === t ? 0 : 4 - i % 4 ];
}
function h(e, t, i) {
return 3 * (t + i) / 4 - i;
}
function u(e, t, i) {
for (var n, a, s = [], o = t; o < i; o += 3) {
n = (e[o] << 16 & 16711680) + (e[o + 1] << 8 & 65280) + (255 & e[o + 2]);
s.push(r[(a = n) >> 18 & 63] + r[a >> 12 & 63] + r[a >> 6 & 63] + r[63 & a]);
}
return s.join("");
}
}, {} ],