89: [ function(e, t) {
"use strict";
var i = e("../utils"), r = e("bn.js"), n = e("inherits"), a = e("./base"), s = i.assert;
function o(e) {
this.twisted = 1 != (0 | e.a);
this.mOneA = this.twisted && -1 == (0 | e.a);
this.extended = this.mOneA;
a.call(this, "edwards", e);
this.a = new r(e.a, 16).umod(this.red.m);
this.a = this.a.toRed(this.red);
this.c = new r(e.c, 16).toRed(this.red);
this.c2 = this.c.redSqr();
this.d = new r(e.d, 16).toRed(this.red);
this.dd = this.d.redAdd(this.d);
s(!this.twisted || 0 === this.c.fromRed().cmpn(1));
this.oneC = 1 == (0 | e.c);
}
n(o, a);
t.exports = o;
o.prototype._mulA = function(e) {
return this.mOneA ? e.redNeg() : this.a.redMul(e);
};
o.prototype._mulC = function(e) {
return this.oneC ? e : this.c.redMul(e);
};
o.prototype.jpoint = function(e, t, i, r) {
return this.point(e, t, i, r);
};
o.prototype.pointFromX = function(e, t) {
(e = new r(e, 16)).red || (e = e.toRed(this.red));
var i = e.redSqr(), n = this.c2.redSub(this.a.redMul(i)), a = this.one.redSub(this.c2.redMul(this.d).redMul(i)), s = n.redMul(a.redInvm()), o = s.redSqrt();
if (0 !== o.redSqr().redSub(s).cmp(this.zero)) throw new Error("invalid point");
var c = o.fromRed().isOdd();
(t && !c || !t && c) && (o = o.redNeg());
return this.point(e, o);
};
o.prototype.pointFromY = function(e, t) {
(e = new r(e, 16)).red || (e = e.toRed(this.red));
var i = e.redSqr(), n = i.redSub(this.c2), a = i.redMul(this.d).redMul(this.c2).redSub(this.a), s = n.redMul(a.redInvm());
if (0 === s.cmp(this.zero)) {
if (t) throw new Error("invalid point");
return this.point(this.zero, e);
}
var o = s.redSqrt();
if (0 !== o.redSqr().redSub(s).cmp(this.zero)) throw new Error("invalid point");
o.fromRed().isOdd() !== t && (o = o.redNeg());
return this.point(o, e);
};
o.prototype.validate = function(e) {
if (e.isInfinity()) return !0;
e.normalize();
var t = e.x.redSqr(), i = e.y.redSqr(), r = t.redMul(this.a).redAdd(i), n = this.c2.redMul(this.one.redAdd(this.d.redMul(t).redMul(i)));
return 0 === r.cmp(n);
};
function c(e, t, i, n, s) {
a.BasePoint.call(this, e, "projective");
if (null === t && null === i && null === n) {
this.x = this.curve.zero;
this.y = this.curve.one;
this.z = this.curve.one;
this.t = this.curve.zero;
this.zOne = !0;
} else {
this.x = new r(t, 16);
this.y = new r(i, 16);
this.z = n ? new r(n, 16) : this.curve.one;
this.t = s && new r(s, 16);
this.x.red || (this.x = this.x.toRed(this.curve.red));
this.y.red || (this.y = this.y.toRed(this.curve.red));
this.z.red || (this.z = this.z.toRed(this.curve.red));
this.t && !this.t.red && (this.t = this.t.toRed(this.curve.red));
this.zOne = this.z === this.curve.one;
if (this.curve.extended && !this.t) {
this.t = this.x.redMul(this.y);
this.zOne || (this.t = this.t.redMul(this.z.redInvm()));
}
}
}
n(c, a.BasePoint);
o.prototype.pointFromJSON = function(e) {
return c.fromJSON(this, e);
};
o.prototype.point = function(e, t, i, r) {
return new c(this, e, t, i, r);
};
c.fromJSON = function(e, t) {
return new c(e, t[0], t[1], t[2]);
};
c.prototype.inspect = function() {
return this.isInfinity() ? "<EC Point Infinity>" : "<EC Point x: " + this.x.fromRed().toString(16, 2) + " y: " + this.y.fromRed().toString(16, 2) + " z: " + this.z.fromRed().toString(16, 2) + ">";
};
c.prototype.isInfinity = function() {
return 0 === this.x.cmpn(0) && (0 === this.y.cmp(this.z) || this.zOne && 0 === this.y.cmp(this.curve.c));
};
c.prototype._extDbl = function() {
var e = this.x.redSqr(), t = this.y.redSqr(), i = this.z.redSqr();
i = i.redIAdd(i);
var r = this.curve._mulA(e), n = this.x.redAdd(this.y).redSqr().redISub(e).redISub(t), a = r.redAdd(t), s = a.redSub(i), o = r.redSub(t), c = n.redMul(s), f = a.redMul(o), h = n.redMul(o), u = s.redMul(a);
return this.curve.point(c, f, u, h);
};
c.prototype._projDbl = function() {
var e, t, i, r, n, a, s = this.x.redAdd(this.y).redSqr(), o = this.x.redSqr(), c = this.y.redSqr();
if (this.curve.twisted) {
var f = (r = this.curve._mulA(o)).redAdd(c);
if (this.zOne) {
e = s.redSub(o).redSub(c).redMul(f.redSub(this.curve.two));
t = f.redMul(r.redSub(c));
i = f.redSqr().redSub(f).redSub(f);
} else {
n = this.z.redSqr();
a = f.redSub(n).redISub(n);
e = s.redSub(o).redISub(c).redMul(a);
t = f.redMul(r.redSub(c));
i = f.redMul(a);
}
} else {
r = o.redAdd(c);
n = this.curve._mulC(this.z).redSqr();
a = r.redSub(n).redSub(n);
e = this.curve._mulC(s.redISub(r)).redMul(a);
t = this.curve._mulC(r).redMul(o.redISub(c));
i = r.redMul(a);
}
return this.curve.point(e, t, i);
};
c.prototype.dbl = function() {
return this.isInfinity() ? this : this.curve.extended ? this._extDbl() : this._projDbl();
};
c.prototype._extAdd = function(e) {
var t = this.y.redSub(this.x).redMul(e.y.redSub(e.x)), i = this.y.redAdd(this.x).redMul(e.y.redAdd(e.x)), r = this.t.redMul(this.curve.dd).redMul(e.t), n = this.z.redMul(e.z.redAdd(e.z)), a = i.redSub(t), s = n.redSub(r), o = n.redAdd(r), c = i.redAdd(t), f = a.redMul(s), h = o.redMul(c), u = a.redMul(c), d = s.redMul(o);
return this.curve.point(f, h, d, u);
};
c.prototype._projAdd = function(e) {
var t, i, r = this.z.redMul(e.z), n = r.redSqr(), a = this.x.redMul(e.x), s = this.y.redMul(e.y), o = this.curve.d.redMul(a).redMul(s), c = n.redSub(o), f = n.redAdd(o), h = this.x.redAdd(this.y).redMul(e.x.redAdd(e.y)).redISub(a).redISub(s), u = r.redMul(c).redMul(h);
if (this.curve.twisted) {
t = r.redMul(f).redMul(s.redSub(this.curve._mulA(a)));
i = c.redMul(f);
} else {
t = r.redMul(f).redMul(s.redSub(a));
i = this.curve._mulC(c).redMul(f);
}
return this.curve.point(u, t, i);
};
c.prototype.add = function(e) {
return this.isInfinity() ? e : e.isInfinity() ? this : this.curve.extended ? this._extAdd(e) : this._projAdd(e);
};
c.prototype.mul = function(e) {
return this._hasDoubles(e) ? this.curve._fixedNafMul(this, e) : this.curve._wnafMul(this, e);
};
c.prototype.mulAdd = function(e, t, i) {
return this.curve._wnafMulAdd(1, [ this, t ], [ e, i ], 2, !1);
};
c.prototype.jmulAdd = function(e, t, i) {
return this.curve._wnafMulAdd(1, [ this, t ], [ e, i ], 2, !0);
};
c.prototype.normalize = function() {
if (this.zOne) return this;
var e = this.z.redInvm();
this.x = this.x.redMul(e);
this.y = this.y.redMul(e);
this.t && (this.t = this.t.redMul(e));
this.z = this.curve.one;
this.zOne = !0;
return this;
};
c.prototype.neg = function() {
return this.curve.point(this.x.redNeg(), this.y, this.z, this.t && this.t.redNeg());
};
c.prototype.getX = function() {
this.normalize();
return this.x.fromRed();
};
c.prototype.getY = function() {
this.normalize();
return this.y.fromRed();
};
c.prototype.eq = function(e) {
return this === e || 0 === this.getX().cmp(e.getX()) && 0 === this.getY().cmp(e.getY());
};
c.prototype.eqXToP = function(e) {
var t = e.toRed(this.curve.red).redMul(this.z);
if (0 === this.x.cmp(t)) return !0;
for (var i = e.clone(), r = this.curve.redN.redMul(this.z); ;) {
i.iadd(this.curve.n);
if (i.cmp(this.curve.p) >= 0) return !1;
t.redIAdd(r);
if (0 === this.x.cmp(t)) return !0;
}
};
c.prototype.toP = c.prototype.normalize;
c.prototype.mixedAdd = c.prototype.add;
}, {
"../utils": 101,
"./base": 88,
"bn.js": 102,
inherits: 138
} ],