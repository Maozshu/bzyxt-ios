143: [ function(e, t, i) {
"use strict";
var r = i;
r.toArray = function(e, t) {
if (Array.isArray(e)) return e.slice();
if (!e) return [];
var i = [];
if ("string" != typeof e) {
for (var r = 0; r < e.length; r++) i[r] = 0 | e[r];
return i;
}
if ("hex" === t) {
(e = e.replace(/[^a-z0-9]+/gi, "")).length % 2 != 0 && (e = "0" + e);
for (r = 0; r < e.length; r += 2) i.push(parseInt(e[r] + e[r + 1], 16));
} else for (r = 0; r < e.length; r++) {
var n = e.charCodeAt(r), a = n >> 8, s = 255 & n;
a ? i.push(a, s) : i.push(s);
}
return i;
};
function n(e) {
return 1 === e.length ? "0" + e : e;
}
r.zero2 = n;
function a(e) {
for (var t = "", i = 0; i < e.length; i++) t += n(e[i].toString(16));
return t;
}
r.toHex = a;
r.encode = function(e, t) {
return "hex" === t ? a(e) : e;
};
}, {} ],