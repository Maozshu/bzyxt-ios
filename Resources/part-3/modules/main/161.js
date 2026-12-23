161: [ function(e, t) {
var i = e("parse-asn1"), r = e("randombytes"), n = e("create-hash"), a = e("./mgf"), s = e("./xor"), o = e("bn.js"), c = e("./withPublic"), f = e("browserify-rsa"), h = e("safe-buffer").Buffer;
t.exports = function(e, t, r) {
var n;
n = e.padding ? e.padding : r ? 1 : 4;
var a, s = i(e);
if (4 === n) a = u(s, t); else if (1 === n) a = d(s, t, r); else {
if (3 !== n) throw new Error("unknown padding");
if ((a = new o(t)).cmp(s.modulus) >= 0) throw new Error("data too long for modulus");
}
return r ? f(a, s) : c(a, s);
};
function u(e, t) {
var i = e.modulus.byteLength(), c = t.length, f = n("sha1").update(h.alloc(0)).digest(), u = f.length, d = 2 * u;
if (c > i - d - 2) throw new Error("message too long");
var l = h.alloc(i - c - d - 2), p = i - u - 1, b = r(u), g = s(h.concat([ f, l, h.alloc(1, 1), t ], p), a(b, p)), m = s(b, a(g, u));
return new o(h.concat([ h.alloc(1), m, g ], i));
}
function d(e, t, i) {
var r, n = t.length, a = e.modulus.byteLength();
if (n > a - 11) throw new Error("message too long");
r = i ? h.alloc(a - n - 3, 255) : l(a - n - 3);
return new o(h.concat([ h.from([ 0, i ? 1 : 2 ]), r, h.alloc(1), t ], a));
}
function l(e) {
for (var t, i = h.allocUnsafe(e), n = 0, a = r(2 * e), s = 0; n < e; ) {
if (s === a.length) {
a = r(2 * e);
s = 0;
}
(t = a[s++]) && (i[n++] = t);
}
return i;
}
}, {
"./mgf": 158,
"./withPublic": 162,
"./xor": 163,
"bn.js": 159,
"browserify-rsa": 40,
"create-hash": 71,
"parse-asn1": 148,
randombytes: 164,
"safe-buffer": 182
} ],