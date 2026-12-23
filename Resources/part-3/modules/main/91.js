91: [ function(e, t) {
"use strict";
var i = e("bn.js"), r = e("inherits"), n = e("./base"), a = e("../utils");
function s(e) {
n.call(this, "mont", e);
this.a = new i(e.a, 16).toRed(this.red);
this.b = new i(e.b, 16).toRed(this.red);
this.i4 = new i(4).toRed(this.red).redInvm();
this.two = new i(2).toRed(this.red);
this.a24 = this.i4.redMul(this.a.redAdd(this.two));
}
r(s, n);
t.exports = s;
s.prototype.validate = function(e) {
var t = e.normalize().x, i = t.redSqr(), r = i.redMul(t).redAdd(i.redMul(this.a)).redAdd(t);
return 0 === r.redSqrt().redSqr().cmp(r);
};
function o(e, t, r) {
n.BasePoint.call(this, e, "projective");
if (null === t && null === r) {
this.x = this.curve.one;
this.z = this.curve.zero;
} else {
this.x = new i(t, 16);
this.z = new i(r, 16);
this.x.red || (this.x = this.x.toRed(this.curve.red));
this.z.red || (this.z = this.z.toRed(this.curve.red));
}
}
r(o, n.BasePoint);
s.prototype.decodePoint = function(e, t) {
return this.point(a.toArray(e, t), 1);
};
s.prototype.point = function(e, t) {
return new o(this, e, t);
};
s.prototype.pointFromJSON = function(e) {
return o.fromJSON(this, e);
};
o.prototype.precompute = function() {};
o.prototype._encode = function() {
return this.getX().toArray("be", this.curve.p.byteLength());
};
o.fromJSON = function(e, t) {
return new o(e, t[0], t[1] || e.one);
};
o.prototype.inspect = function() {
return this.isInfinity() ? "<EC Point Infinity>" : "<EC Point x: " + this.x.fromRed().toString(16, 2) + " z: " + this.z.fromRed().toString(16, 2) + ">";
};
o.prototype.isInfinity = function() {
return 0 === this.z.cmpn(0);
};
o.prototype.dbl = function() {
var e = this.x.redAdd(this.z).redSqr(), t = this.x.redSub(this.z).redSqr(), i = e.redSub(t), r = e.redMul(t), n = i.redMul(t.redAdd(this.curve.a24.redMul(i)));
return this.curve.point(r, n);
};
o.prototype.add = function() {
throw new Error("Not supported on Montgomery curve");
};
o.prototype.diffAdd = function(e, t) {
var i = this.x.redAdd(this.z), r = this.x.redSub(this.z), n = e.x.redAdd(e.z), a = e.x.redSub(e.z).redMul(i), s = n.redMul(r), o = t.z.redMul(a.redAdd(s).redSqr()), c = t.x.redMul(a.redISub(s).redSqr());
return this.curve.point(o, c);
};
o.prototype.mul = function(e) {
for (var t = e.clone(), i = this, r = this.curve.point(null, null), n = []; 0 !== t.cmpn(0); t.iushrn(1)) n.push(t.andln(1));
for (var a = n.length - 1; a >= 0; a--) if (0 === n[a]) {
i = i.diffAdd(r, this);
r = r.dbl();
} else {
r = i.diffAdd(r, this);
i = i.dbl();
}
return r;
};
o.prototype.mulAdd = function() {
throw new Error("Not supported on Montgomery curve");
};
o.prototype.jumlAdd = function() {
throw new Error("Not supported on Montgomery curve");
};
o.prototype.eq = function(e) {
return 0 === this.getX().cmp(e.getX());
};
o.prototype.normalize = function() {
this.x = this.x.redMul(this.z.redInvm());
this.z = this.curve.one;
return this;
};
o.prototype.getX = function() {
this.normalize();
return this.x.fromRed();
};
}, {
"../utils": 101,
"./base": 88,
"bn.js": 102,
inherits: 138
} ],