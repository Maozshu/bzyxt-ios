94: [ function(e, t) {
"use strict";
var i = e("bn.js"), r = e("hmac-drbg"), n = e("../utils"), a = e("../curves"), s = e("brorand"), o = n.assert, c = e("./key"), f = e("./signature");
function h(e) {
if (!(this instanceof h)) return new h(e);
if ("string" == typeof e) {
o(Object.prototype.hasOwnProperty.call(a, e), "Unknown curve " + e);
e = a[e];
}
e instanceof a.PresetCurve && (e = {
curve: e
});
this.curve = e.curve.curve;
this.n = this.curve.n;
this.nh = this.n.ushrn(1);
this.g = this.curve.g;
this.g = e.curve.g;
this.g.precompute(e.curve.n.bitLength() + 1);
this.hash = e.hash || e.curve.hash;
}
t.exports = h;
h.prototype.keyPair = function(e) {
return new c(this, e);
};
h.prototype.keyFromPrivate = function(e, t) {
return c.fromPrivate(this, e, t);
};
h.prototype.keyFromPublic = function(e, t) {
return c.fromPublic(this, e, t);
};
h.prototype.genKeyPair = function(e) {
e || (e = {});
for (var t = new r({
hash: this.hash,
pers: e.pers,
persEnc: e.persEnc || "utf8",
entropy: e.entropy || s(this.hash.hmacStrength),
entropyEnc: e.entropy && e.entropyEnc || "utf8",
nonce: this.n.toArray()
}), n = this.n.byteLength(), a = this.n.sub(new i(2)); ;) {
var o = new i(t.generate(n));
if (!(o.cmp(a) > 0)) {
o.iaddn(1);
return this.keyFromPrivate(o);
}
}
};
h.prototype._truncateToN = function(e, t) {
var i = 8 * e.byteLength() - this.n.bitLength();
i > 0 && (e = e.ushrn(i));
return !t && e.cmp(this.n) >= 0 ? e.sub(this.n) : e;
};
h.prototype.sign = function(e, t, n, a) {
if ("object" == typeof n) {
a = n;
n = null;
}
a || (a = {});
t = this.keyFromPrivate(t, n);
e = this._truncateToN(new i(e, 16));
for (var s = this.n.byteLength(), o = t.getPrivate().toArray("be", s), c = e.toArray("be", s), h = new r({
hash: this.hash,
entropy: o,
nonce: c,
pers: a.pers,
persEnc: a.persEnc || "utf8"
}), u = this.n.sub(new i(1)), d = 0; ;d++) {
var l = a.k ? a.k(d) : new i(h.generate(this.n.byteLength()));
if (!((l = this._truncateToN(l, !0)).cmpn(1) <= 0 || l.cmp(u) >= 0)) {
var p = this.g.mul(l);
if (!p.isInfinity()) {
var b = p.getX(), g = b.umod(this.n);
if (0 !== g.cmpn(0)) {
var m = l.invm(this.n).mul(g.mul(t.getPrivate()).iadd(e));
if (0 !== (m = m.umod(this.n)).cmpn(0)) {
var v = (p.getY().isOdd() ? 1 : 0) | (0 !== b.cmp(g) ? 2 : 0);
if (a.canonical && m.cmp(this.nh) > 0) {
m = this.n.sub(m);
v ^= 1;
}
return new f({
r: g,
s: m,
recoveryParam: v
});
}
}
}
}
}
};
h.prototype.verify = function(e, t, r, n) {
e = this._truncateToN(new i(e, 16));
r = this.keyFromPublic(r, n);
var a = (t = new f(t, "hex")).r, s = t.s;
if (a.cmpn(1) < 0 || a.cmp(this.n) >= 0) return !1;
if (s.cmpn(1) < 0 || s.cmp(this.n) >= 0) return !1;
var o, c = s.invm(this.n), h = c.mul(e).umod(this.n), u = c.mul(a).umod(this.n);
return this.curve._maxwellTrick ? !(o = this.g.jmulAdd(h, r.getPublic(), u)).isInfinity() && o.eqXToP(a) : !(o = this.g.mulAdd(h, r.getPublic(), u)).isInfinity() && 0 === o.getX().umod(this.n).cmp(a);
};
h.prototype.recoverPubKey = function(e, t, r, n) {
o((3 & r) === r, "The recovery param is more than two bits");
t = new f(t, n);
var a = this.n, s = new i(e), c = t.r, h = t.s, u = 1 & r, d = r >> 1;
if (c.cmp(this.curve.p.umod(this.curve.n)) >= 0 && d) throw new Error("Unable to find sencond key candinate");
c = d ? this.curve.pointFromX(c.add(this.curve.n), u) : this.curve.pointFromX(c, u);
var l = t.r.invm(a), p = a.sub(s).mul(l).umod(a), b = h.mul(l).umod(a);
return this.g.mulAdd(p, c, b);
};
h.prototype.getKeyRecoveryParam = function(e, t, i, r) {
if (null !== (t = new f(t, r)).recoveryParam) return t.recoveryParam;
for (var n = 0; n < 4; n++) {
var a;
try {
a = this.recoverPubKey(e, t, n);
} catch (e) {
continue;
}
if (a.eq(i)) return n;
}
throw new Error("Unable to find valid recovery factor");
};
}, {
"../curves": 93,
"../utils": 101,
"./key": 95,
"./signature": 96,
"bn.js": 102,
brorand: 18,
"hmac-drbg": 136
} ],