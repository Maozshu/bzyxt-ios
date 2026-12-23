46: [ function(e, t) {
var i = e("safe-buffer").Buffer, r = e("bn.js"), n = e("elliptic").ec, a = e("parse-asn1"), s = e("./curves.json");
function o(e, t, i) {
var r = s[i.data.algorithm.curve.join(".")];
if (!r) throw new Error("unknown curve " + i.data.algorithm.curve.join("."));
var a = new n(r), o = i.data.subjectPrivateKey.data;
return a.verify(t, e, o);
}
function c(e, t, i) {
var n = i.data.p, s = i.data.q, o = i.data.g, c = i.data.pub_key, h = a.signature.decode(e, "der"), u = h.s, d = h.r;
f(u, s);
f(d, s);
var l = r.mont(n), p = u.invm(s);
return 0 === o.toRed(l).redPow(new r(t).mul(p).mod(s)).fromRed().mul(c.toRed(l).redPow(d.mul(p).mod(s)).fromRed()).mod(n).mod(s).cmp(d);
}
function f(e, t) {
if (e.cmpn(0) <= 0) throw new Error("invalid sig");
if (e.cmp(t) >= t) throw new Error("invalid sig");
}
t.exports = function(e, t, n, s, f) {
var h = a(n);
if ("ec" === h.type) {
if ("ecdsa" !== s && "ecdsa/rsa" !== s) throw new Error("wrong public key type");
return o(e, t, h);
}
if ("dsa" === h.type) {
if ("dsa" !== s) throw new Error("wrong public key type");
return c(e, t, h);
}
if ("rsa" !== s && "ecdsa/rsa" !== s) throw new Error("wrong public key type");
t = i.concat([ f, t ]);
for (var u = h.modulus.byteLength(), d = [ 1 ], l = 0; t.length + d.length + 2 < u; ) {
d.push(255);
l++;
}
d.push(0);
for (var p = -1; ++p < t.length; ) d.push(t[p]);
d = i.from(d);
var b = r.mont(h.modulus);
e = (e = new r(e).toRed(b)).redPow(new r(h.publicExponent));
e = i.from(e.fromRed().toArray());
var g = l < 8 ? 1 : 0;
u = Math.min(e.length, d.length);
e.length !== d.length && (g = 1);
p = -1;
for (;++p < u; ) g |= e[p] ^ d[p];
return 0 === g;
};
}, {
"./curves.json": 43,
"bn.js": 17,
elliptic: 87,
"parse-asn1": 148,
"safe-buffer": 62
} ],