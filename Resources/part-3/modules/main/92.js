92: [ function(e, t) {
"use strict";
var i = e("../utils"), r = e("bn.js"), n = e("inherits"), a = e("./base"), s = i.assert;
function o(e) {
a.call(this, "short", e);
this.a = new r(e.a, 16).toRed(this.red);
this.b = new r(e.b, 16).toRed(this.red);
this.tinv = this.two.redInvm();
this.zeroA = 0 === this.a.fromRed().cmpn(0);
this.threeA = 0 === this.a.fromRed().sub(this.p).cmpn(-3);
this.endo = this._getEndomorphism(e);
this._endoWnafT1 = new Array(4);
this._endoWnafT2 = new Array(4);
}
n(o, a);
t.exports = o;
o.prototype._getEndomorphism = function(e) {
if (this.zeroA && this.g && this.n && 1 === this.p.modn(3)) {
var t, i;
if (e.beta) t = new r(e.beta, 16).toRed(this.red); else {
var n = this._getEndoRoots(this.p);
t = (t = n[0].cmp(n[1]) < 0 ? n[0] : n[1]).toRed(this.red);
}
if (e.lambda) i = new r(e.lambda, 16); else {
var a = this._getEndoRoots(this.n);
if (0 === this.g.mul(a[0]).x.cmp(this.g.x.redMul(t))) i = a[0]; else {
i = a[1];
s(0 === this.g.mul(i).x.cmp(this.g.x.redMul(t)));
}
}
return {
beta: t,
lambda: i,
basis: e.basis ? e.basis.map(function(e) {
return {
a: new r(e.a, 16),
b: new r(e.b, 16)
};
}) : this._getEndoBasis(i)
};
}
};
o.prototype._getEndoRoots = function(e) {
var t = e === this.p ? this.red : r.mont(e), i = new r(2).toRed(t).redInvm(), n = i.redNeg(), a = new r(3).toRed(t).redNeg().redSqrt().redMul(i);
return [ n.redAdd(a).fromRed(), n.redSub(a).fromRed() ];
};
o.prototype._getEndoBasis = function(e) {
for (var t, i, n, a, s, o, c, f, h, u = this.n.ushrn(Math.floor(this.n.bitLength() / 2)), d = e, l = this.n.clone(), p = new r(1), b = new r(0), g = new r(0), m = new r(1), v = 0; 0 !== d.cmpn(0); ) {
var y = l.div(d);
f = l.sub(y.mul(d));
h = g.sub(y.mul(p));
var _ = m.sub(y.mul(b));
if (!n && f.cmp(u) < 0) {
t = c.neg();
i = p;
n = f.neg();
a = h;
} else if (n && 2 == ++v) break;
c = f;
l = d;
d = f;
g = p;
p = h;
m = b;
b = _;
}
s = f.neg();
o = h;
var w = n.sqr().add(a.sqr());
if (s.sqr().add(o.sqr()).cmp(w) >= 0) {
s = t;
o = i;
}
if (n.negative) {
n = n.neg();
a = a.neg();
}
if (s.negative) {
s = s.neg();
o = o.neg();
}
return [ {
a: n,
b: a
}, {
a: s,
b: o
} ];
};
o.prototype._endoSplit = function(e) {
var t = this.endo.basis, i = t[0], r = t[1], n = r.b.mul(e).divRound(this.n), a = i.b.neg().mul(e).divRound(this.n), s = n.mul(i.a), o = a.mul(r.a), c = n.mul(i.b), f = a.mul(r.b);
return {
k1: e.sub(s).sub(o),
k2: c.add(f).neg()
};
};
o.prototype.pointFromX = function(e, t) {
(e = new r(e, 16)).red || (e = e.toRed(this.red));
var i = e.redSqr().redMul(e).redIAdd(e.redMul(this.a)).redIAdd(this.b), n = i.redSqrt();
if (0 !== n.redSqr().redSub(i).cmp(this.zero)) throw new Error("invalid point");
var a = n.fromRed().isOdd();
(t && !a || !t && a) && (n = n.redNeg());
return this.point(e, n);
};
o.prototype.validate = function(e) {
if (e.inf) return !0;
var t = e.x, i = e.y, r = this.a.redMul(t), n = t.redSqr().redMul(t).redIAdd(r).redIAdd(this.b);
return 0 === i.redSqr().redISub(n).cmpn(0);
};
o.prototype._endoWnafMulAdd = function(e, t, i) {
for (var r = this._endoWnafT1, n = this._endoWnafT2, a = 0; a < e.length; a++) {
var s = this._endoSplit(t[a]), o = e[a], c = o._getBeta();
if (s.k1.negative) {
s.k1.ineg();
o = o.neg(!0);
}
if (s.k2.negative) {
s.k2.ineg();
c = c.neg(!0);
}
r[2 * a] = o;
r[2 * a + 1] = c;
n[2 * a] = s.k1;
n[2 * a + 1] = s.k2;
}
for (var f = this._wnafMulAdd(1, r, n, 2 * a, i), h = 0; h < 2 * a; h++) {
r[h] = null;
n[h] = null;
}
return f;
};
function c(e, t, i, n) {
a.BasePoint.call(this, e, "affine");
if (null === t && null === i) {
this.x = null;
this.y = null;
this.inf = !0;
} else {
this.x = new r(t, 16);
this.y = new r(i, 16);
if (n) {
this.x.forceRed(this.curve.red);
this.y.forceRed(this.curve.red);
}
this.x.red || (this.x = this.x.toRed(this.curve.red));
this.y.red || (this.y = this.y.toRed(this.curve.red));
this.inf = !1;
}
}
n(c, a.BasePoint);
o.prototype.point = function(e, t, i) {
return new c(this, e, t, i);
};
o.prototype.pointFromJSON = function(e, t) {
return c.fromJSON(this, e, t);
};
c.prototype._getBeta = function() {
if (this.curve.endo) {
var e = this.precomputed;
if (e && e.beta) return e.beta;
var t = this.curve.point(this.x.redMul(this.curve.endo.beta), this.y);
if (e) {
var i = this.curve, r = function(e) {
return i.point(e.x.redMul(i.endo.beta), e.y);
};
e.beta = t;
t.precomputed = {
beta: null,
naf: e.naf && {
wnd: e.naf.wnd,
points: e.naf.points.map(r)
},
doubles: e.doubles && {
step: e.doubles.step,
points: e.doubles.points.map(r)
}
};
}
return t;
}
};
c.prototype.toJSON = function() {
return this.precomputed ? [ this.x, this.y, this.precomputed && {
doubles: this.precomputed.doubles && {
step: this.precomputed.doubles.step,
points: this.precomputed.doubles.points.slice(1)
},
naf: this.precomputed.naf && {
wnd: this.precomputed.naf.wnd,
points: this.precomputed.naf.points.slice(1)
}
} ] : [ this.x, this.y ];
};
c.fromJSON = function(e, t, i) {
"string" == typeof t && (t = JSON.parse(t));
var r = e.point(t[0], t[1], i);
if (!t[2]) return r;
function n(t) {
return e.point(t[0], t[1], i);
}
var a = t[2];
r.precomputed = {
beta: null,
doubles: a.doubles && {
step: a.doubles.step,
points: [ r ].concat(a.doubles.points.map(n))
},
naf: a.naf && {
wnd: a.naf.wnd,
points: [ r ].concat(a.naf.points.map(n))
}
};
return r;
};
c.prototype.inspect = function() {
return this.isInfinity() ? "<EC Point Infinity>" : "<EC Point x: " + this.x.fromRed().toString(16, 2) + " y: " + this.y.fromRed().toString(16, 2) + ">";
};
c.prototype.isInfinity = function() {
return this.inf;
};
c.prototype.add = function(e) {
if (this.inf) return e;
if (e.inf) return this;
if (this.eq(e)) return this.dbl();
if (this.neg().eq(e)) return this.curve.point(null, null);
if (0 === this.x.cmp(e.x)) return this.curve.point(null, null);
var t = this.y.redSub(e.y);
0 !== t.cmpn(0) && (t = t.redMul(this.x.redSub(e.x).redInvm()));
var i = t.redSqr().redISub(this.x).redISub(e.x), r = t.redMul(this.x.redSub(i)).redISub(this.y);
return this.curve.point(i, r);
};
c.prototype.dbl = function() {
if (this.inf) return this;
var e = this.y.redAdd(this.y);
if (0 === e.cmpn(0)) return this.curve.point(null, null);
var t = this.curve.a, i = this.x.redSqr(), r = e.redInvm(), n = i.redAdd(i).redIAdd(i).redIAdd(t).redMul(r), a = n.redSqr().redISub(this.x.redAdd(this.x)), s = n.redMul(this.x.redSub(a)).redISub(this.y);
return this.curve.point(a, s);
};
c.prototype.getX = function() {
return this.x.fromRed();
};
c.prototype.getY = function() {
return this.y.fromRed();
};
c.prototype.mul = function(e) {
e = new r(e, 16);
return this.isInfinity() ? this : this._hasDoubles(e) ? this.curve._fixedNafMul(this, e) : this.curve.endo ? this.curve._endoWnafMulAdd([ this ], [ e ]) : this.curve._wnafMul(this, e);
};
c.prototype.mulAdd = function(e, t, i) {
var r = [ this, t ], n = [ e, i ];
return this.curve.endo ? this.curve._endoWnafMulAdd(r, n) : this.curve._wnafMulAdd(1, r, n, 2);
};
c.prototype.jmulAdd = function(e, t, i) {
var r = [ this, t ], n = [ e, i ];
return this.curve.endo ? this.curve._endoWnafMulAdd(r, n, !0) : this.curve._wnafMulAdd(1, r, n, 2, !0);
};
c.prototype.eq = function(e) {
return this === e || this.inf === e.inf && (this.inf || 0 === this.x.cmp(e.x) && 0 === this.y.cmp(e.y));
};
c.prototype.neg = function(e) {
if (this.inf) return this;
var t = this.curve.point(this.x, this.y.redNeg());
if (e && this.precomputed) {
var i = this.precomputed, r = function(e) {
return e.neg();
};
t.precomputed = {
naf: i.naf && {
wnd: i.naf.wnd,
points: i.naf.points.map(r)
},
doubles: i.doubles && {
step: i.doubles.step,
points: i.doubles.points.map(r)
}
};
}
return t;
};
c.prototype.toJ = function() {
return this.inf ? this.curve.jpoint(null, null, null) : this.curve.jpoint(this.x, this.y, this.curve.one);
};
function f(e, t, i, n) {
a.BasePoint.call(this, e, "jacobian");
if (null === t && null === i && null === n) {
this.x = this.curve.one;
this.y = this.curve.one;
this.z = new r(0);
} else {
this.x = new r(t, 16);
this.y = new r(i, 16);
this.z = new r(n, 16);
}
this.x.red || (this.x = this.x.toRed(this.curve.red));
this.y.red || (this.y = this.y.toRed(this.curve.red));
this.z.red || (this.z = this.z.toRed(this.curve.red));
this.zOne = this.z === this.curve.one;
}
n(f, a.BasePoint);
o.prototype.jpoint = function(e, t, i) {
return new f(this, e, t, i);
};
f.prototype.toP = function() {
if (this.isInfinity()) return this.curve.point(null, null);
var e = this.z.redInvm(), t = e.redSqr(), i = this.x.redMul(t), r = this.y.redMul(t).redMul(e);
return this.curve.point(i, r);
};
f.prototype.neg = function() {
return this.curve.jpoint(this.x, this.y.redNeg(), this.z);
};
f.prototype.add = function(e) {
if (this.isInfinity()) return e;
if (e.isInfinity()) return this;
var t = e.z.redSqr(), i = this.z.redSqr(), r = this.x.redMul(t), n = e.x.redMul(i), a = this.y.redMul(t.redMul(e.z)), s = e.y.redMul(i.redMul(this.z)), o = r.redSub(n), c = a.redSub(s);
if (0 === o.cmpn(0)) return 0 !== c.cmpn(0) ? this.curve.jpoint(null, null, null) : this.dbl();
var f = o.redSqr(), h = f.redMul(o), u = r.redMul(f), d = c.redSqr().redIAdd(h).redISub(u).redISub(u), l = c.redMul(u.redISub(d)).redISub(a.redMul(h)), p = this.z.redMul(e.z).redMul(o);
return this.curve.jpoint(d, l, p);
};
f.prototype.mixedAdd = function(e) {
if (this.isInfinity()) return e.toJ();
if (e.isInfinity()) return this;
var t = this.z.redSqr(), i = this.x, r = e.x.redMul(t), n = this.y, a = e.y.redMul(t).redMul(this.z), s = i.redSub(r), o = n.redSub(a);
if (0 === s.cmpn(0)) return 0 !== o.cmpn(0) ? this.curve.jpoint(null, null, null) : this.dbl();
var c = s.redSqr(), f = c.redMul(s), h = i.redMul(c), u = o.redSqr().redIAdd(f).redISub(h).redISub(h), d = o.redMul(h.redISub(u)).redISub(n.redMul(f)), l = this.z.redMul(s);
return this.curve.jpoint(u, d, l);
};
f.prototype.dblp = function(e) {
if (0 === e) return this;
if (this.isInfinity()) return this;
if (!e) return this.dbl();
var t;
if (this.curve.zeroA || this.curve.threeA) {
var i = this;
for (t = 0; t < e; t++) i = i.dbl();
return i;
}
var r = this.curve.a, n = this.curve.tinv, a = this.x, s = this.y, o = this.z, c = o.redSqr().redSqr(), f = s.redAdd(s);
for (t = 0; t < e; t++) {
var h = a.redSqr(), u = f.redSqr(), d = u.redSqr(), l = h.redAdd(h).redIAdd(h).redIAdd(r.redMul(c)), p = a.redMul(u), b = l.redSqr().redISub(p.redAdd(p)), g = p.redISub(b), m = l.redMul(g);
m = m.redIAdd(m).redISub(d);
var v = f.redMul(o);
t + 1 < e && (c = c.redMul(d));
a = b;
o = v;
f = m;
}
return this.curve.jpoint(a, f.redMul(n), o);
};
f.prototype.dbl = function() {
return this.isInfinity() ? this : this.curve.zeroA ? this._zeroDbl() : this.curve.threeA ? this._threeDbl() : this._dbl();
};
f.prototype._zeroDbl = function() {
var e, t, i;
if (this.zOne) {
var r = this.x.redSqr(), n = this.y.redSqr(), a = n.redSqr(), s = this.x.redAdd(n).redSqr().redISub(r).redISub(a);
s = s.redIAdd(s);
var o = r.redAdd(r).redIAdd(r), c = o.redSqr().redISub(s).redISub(s), f = a.redIAdd(a);
f = (f = f.redIAdd(f)).redIAdd(f);
e = c;
t = o.redMul(s.redISub(c)).redISub(f);
i = this.y.redAdd(this.y);
} else {
var h = this.x.redSqr(), u = this.y.redSqr(), d = u.redSqr(), l = this.x.redAdd(u).redSqr().redISub(h).redISub(d);
l = l.redIAdd(l);
var p = h.redAdd(h).redIAdd(h), b = p.redSqr(), g = d.redIAdd(d);
g = (g = g.redIAdd(g)).redIAdd(g);
e = b.redISub(l).redISub(l);
t = p.redMul(l.redISub(e)).redISub(g);
i = (i = this.y.redMul(this.z)).redIAdd(i);
}
return this.curve.jpoint(e, t, i);
};
f.prototype._threeDbl = function() {
var e, t, i;
if (this.zOne) {
var r = this.x.redSqr(), n = this.y.redSqr(), a = n.redSqr(), s = this.x.redAdd(n).redSqr().redISub(r).redISub(a);
s = s.redIAdd(s);
var o = r.redAdd(r).redIAdd(r).redIAdd(this.curve.a), c = o.redSqr().redISub(s).redISub(s);
e = c;
var f = a.redIAdd(a);
f = (f = f.redIAdd(f)).redIAdd(f);
t = o.redMul(s.redISub(c)).redISub(f);
i = this.y.redAdd(this.y);
} else {
var h = this.z.redSqr(), u = this.y.redSqr(), d = this.x.redMul(u), l = this.x.redSub(h).redMul(this.x.redAdd(h));
l = l.redAdd(l).redIAdd(l);
var p = d.redIAdd(d), b = (p = p.redIAdd(p)).redAdd(p);
e = l.redSqr().redISub(b);
i = this.y.redAdd(this.z).redSqr().redISub(u).redISub(h);
var g = u.redSqr();
g = (g = (g = g.redIAdd(g)).redIAdd(g)).redIAdd(g);
t = l.redMul(p.redISub(e)).redISub(g);
}
return this.curve.jpoint(e, t, i);
};
f.prototype._dbl = function() {
var e = this.curve.a, t = this.x, i = this.y, r = this.z, n = r.redSqr().redSqr(), a = t.redSqr(), s = i.redSqr(), o = a.redAdd(a).redIAdd(a).redIAdd(e.redMul(n)), c = t.redAdd(t), f = (c = c.redIAdd(c)).redMul(s), h = o.redSqr().redISub(f.redAdd(f)), u = f.redISub(h), d = s.redSqr();
d = (d = (d = d.redIAdd(d)).redIAdd(d)).redIAdd(d);
var l = o.redMul(u).redISub(d), p = i.redAdd(i).redMul(r);
return this.curve.jpoint(h, l, p);
};
f.prototype.trpl = function() {
if (!this.curve.zeroA) return this.dbl().add(this);
var e = this.x.redSqr(), t = this.y.redSqr(), i = this.z.redSqr(), r = t.redSqr(), n = e.redAdd(e).redIAdd(e), a = n.redSqr(), s = this.x.redAdd(t).redSqr().redISub(e).redISub(r), o = (s = (s = (s = s.redIAdd(s)).redAdd(s).redIAdd(s)).redISub(a)).redSqr(), c = r.redIAdd(r);
c = (c = (c = c.redIAdd(c)).redIAdd(c)).redIAdd(c);
var f = n.redIAdd(s).redSqr().redISub(a).redISub(o).redISub(c), h = t.redMul(f);
h = (h = h.redIAdd(h)).redIAdd(h);
var u = this.x.redMul(o).redISub(h);
u = (u = u.redIAdd(u)).redIAdd(u);
var d = this.y.redMul(f.redMul(c.redISub(f)).redISub(s.redMul(o)));
d = (d = (d = d.redIAdd(d)).redIAdd(d)).redIAdd(d);
var l = this.z.redAdd(s).redSqr().redISub(i).redISub(o);
return this.curve.jpoint(u, d, l);
};
f.prototype.mul = function(e, t) {
e = new r(e, t);
return this.curve._wnafMul(this, e);
};
f.prototype.eq = function(e) {
if ("affine" === e.type) return this.eq(e.toJ());
if (this === e) return !0;
var t = this.z.redSqr(), i = e.z.redSqr();
if (0 !== this.x.redMul(i).redISub(e.x.redMul(t)).cmpn(0)) return !1;
var r = t.redMul(this.z), n = i.redMul(e.z);
return 0 === this.y.redMul(n).redISub(e.y.redMul(r)).cmpn(0);
};
f.prototype.eqXToP = function(e) {
var t = this.z.redSqr(), i = e.toRed(this.curve.red).redMul(t);
if (0 === this.x.cmp(i)) return !0;
for (var r = e.clone(), n = this.curve.redN.redMul(t); ;) {
r.iadd(this.curve.n);
if (r.cmp(this.curve.p) >= 0) return !1;
i.redIAdd(n);
if (0 === this.x.cmp(i)) return !0;
}
};
f.prototype.inspect = function() {
return this.isInfinity() ? "<EC JPoint Infinity>" : "<EC JPoint x: " + this.x.toString(16, 2) + " y: " + this.y.toString(16, 2) + " z: " + this.z.toString(16, 2) + ">";
};
f.prototype.isInfinity = function() {
return 0 === this.z.cmpn(0);
};
}, {
"../utils": 101,
"./base": 88,
"bn.js": 102,
inherits: 138
} ],