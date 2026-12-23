88: [ function(e, t) {
"use strict";
var i = e("bn.js"), r = e("../utils"), n = r.getNAF, a = r.getJSF, s = r.assert;
function o(e, t) {
this.type = e;
this.p = new i(t.p, 16);
this.red = t.prime ? i.red(t.prime) : i.mont(this.p);
this.zero = new i(0).toRed(this.red);
this.one = new i(1).toRed(this.red);
this.two = new i(2).toRed(this.red);
this.n = t.n && new i(t.n, 16);
this.g = t.g && this.pointFromJSON(t.g, t.gRed);
this._wnafT1 = new Array(4);
this._wnafT2 = new Array(4);
this._wnafT3 = new Array(4);
this._wnafT4 = new Array(4);
this._bitLength = this.n ? this.n.bitLength() : 0;
var r = this.n && this.p.div(this.n);
if (!r || r.cmpn(100) > 0) this.redN = null; else {
this._maxwellTrick = !0;
this.redN = this.n.toRed(this.red);
}
}
t.exports = o;
o.prototype.point = function() {
throw new Error("Not implemented");
};
o.prototype.validate = function() {
throw new Error("Not implemented");
};
o.prototype._fixedNafMul = function(e, t) {
s(e.precomputed);
var i = e._getDoubles(), r = n(t, 1, this._bitLength), a = (1 << i.step + 1) - (i.step % 2 == 0 ? 2 : 1);
a /= 3;
var o, c, f = [];
for (o = 0; o < r.length; o += i.step) {
c = 0;
for (var h = o + i.step - 1; h >= o; h--) c = (c << 1) + r[h];
f.push(c);
}
for (var u = this.jpoint(null, null, null), d = this.jpoint(null, null, null), l = a; l > 0; l--) {
for (o = 0; o < f.length; o++) (c = f[o]) === l ? d = d.mixedAdd(i.points[o]) : c === -l && (d = d.mixedAdd(i.points[o].neg()));
u = u.add(d);
}
return u.toP();
};
o.prototype._wnafMul = function(e, t) {
var i = 4, r = e._getNAFPoints(i);
i = r.wnd;
for (var a = r.points, o = n(t, i, this._bitLength), c = this.jpoint(null, null, null), f = o.length - 1; f >= 0; f--) {
for (var h = 0; f >= 0 && 0 === o[f]; f--) h++;
f >= 0 && h++;
c = c.dblp(h);
if (f < 0) break;
var u = o[f];
s(0 !== u);
c = "affine" === e.type ? u > 0 ? c.mixedAdd(a[u - 1 >> 1]) : c.mixedAdd(a[-u - 1 >> 1].neg()) : u > 0 ? c.add(a[u - 1 >> 1]) : c.add(a[-u - 1 >> 1].neg());
}
return "affine" === e.type ? c.toP() : c;
};
o.prototype._wnafMulAdd = function(e, t, i, r, s) {
var o, c, f, h = this._wnafT1, u = this._wnafT2, d = this._wnafT3, l = 0;
for (o = 0; o < r; o++) {
var p = (f = t[o])._getNAFPoints(e);
h[o] = p.wnd;
u[o] = p.points;
}
for (o = r - 1; o >= 1; o -= 2) {
var b = o - 1, g = o;
if (1 === h[b] && 1 === h[g]) {
var m = [ t[b], null, null, t[g] ];
if (0 === t[b].y.cmp(t[g].y)) {
m[1] = t[b].add(t[g]);
m[2] = t[b].toJ().mixedAdd(t[g].neg());
} else if (0 === t[b].y.cmp(t[g].y.redNeg())) {
m[1] = t[b].toJ().mixedAdd(t[g]);
m[2] = t[b].add(t[g].neg());
} else {
m[1] = t[b].toJ().mixedAdd(t[g]);
m[2] = t[b].toJ().mixedAdd(t[g].neg());
}
var v = [ -3, -1, -5, -7, 0, 7, 5, 1, 3 ], y = a(i[b], i[g]);
l = Math.max(y[0].length, l);
d[b] = new Array(l);
d[g] = new Array(l);
for (c = 0; c < l; c++) {
var _ = 0 | y[0][c], w = 0 | y[1][c];
d[b][c] = v[3 * (_ + 1) + (w + 1)];
d[g][c] = 0;
u[b] = m;
}
} else {
d[b] = n(i[b], h[b], this._bitLength);
d[g] = n(i[g], h[g], this._bitLength);
l = Math.max(d[b].length, l);
l = Math.max(d[g].length, l);
}
}
var S = this.jpoint(null, null, null), k = this._wnafT4;
for (o = l; o >= 0; o--) {
for (var M = 0; o >= 0; ) {
var A = !0;
for (c = 0; c < r; c++) {
k[c] = 0 | d[c][o];
0 !== k[c] && (A = !1);
}
if (!A) break;
M++;
o--;
}
o >= 0 && M++;
S = S.dblp(M);
if (o < 0) break;
for (c = 0; c < r; c++) {
var I = k[c];
if (0 !== I) {
I > 0 ? f = u[c][I - 1 >> 1] : I < 0 && (f = u[c][-I - 1 >> 1].neg());
S = "affine" === f.type ? S.mixedAdd(f) : S.add(f);
}
}
}
for (o = 0; o < r; o++) u[o] = null;
return s ? S : S.toP();
};
function c(e, t) {
this.curve = e;
this.type = t;
this.precomputed = null;
}
o.BasePoint = c;
c.prototype.eq = function() {
throw new Error("Not implemented");
};
c.prototype.validate = function() {
return this.curve.validate(this);
};
o.prototype.decodePoint = function(e, t) {
e = r.toArray(e, t);
var i = this.p.byteLength();
if ((4 === e[0] || 6 === e[0] || 7 === e[0]) && e.length - 1 == 2 * i) {
6 === e[0] ? s(e[e.length - 1] % 2 == 0) : 7 === e[0] && s(e[e.length - 1] % 2 == 1);
return this.point(e.slice(1, 1 + i), e.slice(1 + i, 1 + 2 * i));
}
if ((2 === e[0] || 3 === e[0]) && e.length - 1 === i) return this.pointFromX(e.slice(1, 1 + i), 3 === e[0]);
throw new Error("Unknown point format");
};
c.prototype.encodeCompressed = function(e) {
return this.encode(e, !0);
};
c.prototype._encode = function(e) {
var t = this.curve.p.byteLength(), i = this.getX().toArray("be", t);
return e ? [ this.getY().isEven() ? 2 : 3 ].concat(i) : [ 4 ].concat(i, this.getY().toArray("be", t));
};
c.prototype.encode = function(e, t) {
return r.encode(this._encode(t), e);
};
c.prototype.precompute = function(e) {
if (this.precomputed) return this;
var t = {
doubles: null,
naf: null,
beta: null
};
t.naf = this._getNAFPoints(8);
t.doubles = this._getDoubles(4, e);
t.beta = this._getBeta();
this.precomputed = t;
return this;
};
c.prototype._hasDoubles = function(e) {
if (!this.precomputed) return !1;
var t = this.precomputed.doubles;
return !!t && t.points.length >= Math.ceil((e.bitLength() + 1) / t.step);
};
c.prototype._getDoubles = function(e, t) {
if (this.precomputed && this.precomputed.doubles) return this.precomputed.doubles;
for (var i = [ this ], r = this, n = 0; n < t; n += e) {
for (var a = 0; a < e; a++) r = r.dbl();
i.push(r);
}
return {
step: e,
points: i
};
};
c.prototype._getNAFPoints = function(e) {
if (this.precomputed && this.precomputed.naf) return this.precomputed.naf;
for (var t = [ this ], i = (1 << e) - 1, r = 1 === i ? null : this.dbl(), n = 1; n < i; n++) t[n] = t[n - 1].add(r);
return {
wnd: e,
points: t
};
};
c.prototype._getBeta = function() {
return null;
};
c.prototype.dblp = function(e) {
for (var t = this, i = 0; i < e; i++) t = t.dbl();
return t;
};
}, {
"../utils": 101,
"bn.js": 102
} ],