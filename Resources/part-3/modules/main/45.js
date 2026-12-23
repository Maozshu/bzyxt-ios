45: [ function(e, t) {
var i = e("safe-buffer").Buffer, r = e("create-hmac"), n = e("browserify-rsa"), a = e("elliptic").ec, s = e("bn.js"), o = e("parse-asn1"), c = e("./curves.json");
function f(e, t) {
var r = c[t.curve.join(".")];
if (!r) throw new Error("unknown curve " + t.curve.join("."));
var n = new a(r).keyFromPrivate(t.privateKey).sign(e);
return i.from(n.toDER());
}
function h(e, t, i) {
for (var r, n = t.params.priv_key, a = t.params.p, o = t.params.q, c = t.params.g, f = new s(0), h = l(e, o).mod(o), p = !1, m = d(n, o, e, i); !1 === p; ) {
f = g(c, r = b(o, m, i), a, o);
if (0 === (p = r.invm(o).imul(h.add(n.mul(f))).mod(o)).cmpn(0)) {
p = !1;
f = new s(0);
}
}
return u(f, p);
}
function u(e, t) {
e = e.toArray();
t = t.toArray();
128 & e[0] && (e = [ 0 ].concat(e));
128 & t[0] && (t = [ 0 ].concat(t));
var r = [ 48, e.length + t.length + 4, 2, e.length ];
r = r.concat(e, [ 2, t.length ], t);
return i.from(r);
}
function d(e, t, n, a) {
if ((e = i.from(e.toArray())).length < t.byteLength()) {
var s = i.alloc(t.byteLength() - e.length);
e = i.concat([ s, e ]);
}
var o = n.length, c = p(n, t), f = i.alloc(o);
f.fill(1);
var h = i.alloc(o);
h = r(a, h).update(f).update(i.from([ 0 ])).update(e).update(c).digest();
f = r(a, h).update(f).digest();
return {
k: h = r(a, h).update(f).update(i.from([ 1 ])).update(e).update(c).digest(),
v: f = r(a, h).update(f).digest()
};
}
function l(e, t) {
var i = new s(e), r = (e.length << 3) - t.bitLength();
r > 0 && i.ishrn(r);
return i;
}
function p(e, t) {
e = (e = l(e, t)).mod(t);
var r = i.from(e.toArray());
if (r.length < t.byteLength()) {
var n = i.alloc(t.byteLength() - r.length);
r = i.concat([ n, r ]);
}
return r;
}
function b(e, t, n) {
var a, s;
do {
a = i.alloc(0);
for (;8 * a.length < e.bitLength(); ) {
t.v = r(n, t.k).update(t.v).digest();
a = i.concat([ a, t.v ]);
}
s = l(a, e);
t.k = r(n, t.k).update(t.v).update(i.from([ 0 ])).digest();
t.v = r(n, t.k).update(t.v).digest();
} while (-1 !== s.cmp(e));
return s;
}
function g(e, t, i, r) {
return e.toRed(s.mont(i)).redPow(t).fromRed().mod(r);
}
t.exports = function(e, t, r, a, s) {
var c = o(t);
if (c.curve) {
if ("ecdsa" !== a && "ecdsa/rsa" !== a) throw new Error("wrong private key type");
return f(e, c);
}
if ("dsa" === c.type) {
if ("dsa" !== a) throw new Error("wrong private key type");
return h(e, c, r);
}
if ("rsa" !== a && "ecdsa/rsa" !== a) throw new Error("wrong private key type");
e = i.concat([ s, e ]);
for (var u = c.modulus.byteLength(), d = [ 0, 1 ]; e.length + d.length + 1 < u; ) d.push(255);
d.push(0);
for (var l = -1; ++l < e.length; ) d.push(e[l]);
return n(d, c);
};
t.exports.getKey = d;
t.exports.makeKey = b;
}, {
"./curves.json": 43,
"bn.js": 17,
"browserify-rsa": 40,
"create-hmac": 73,
elliptic: 87,
"parse-asn1": 148,
"safe-buffer": 62
} ],