140: [ function(e, t) {
var i = e("bn.js"), r = e("brorand");
function n(e) {
this.rand = e || new r.Rand();
}
t.exports = n;
n.create = function(e) {
return new n(e);
};
n.prototype._randbelow = function(e) {
var t = e.bitLength(), r = Math.ceil(t / 8);
do {
var n = new i(this.rand.generate(r));
} while (n.cmp(e) >= 0);
return n;
};
n.prototype._randrange = function(e, t) {
var i = t.sub(e);
return e.add(this._randbelow(i));
};
n.prototype.test = function(e, t, r) {
var n = e.bitLength(), a = i.mont(e), s = new i(1).toRed(a);
t || (t = Math.max(1, n / 48 | 0));
for (var o = e.subn(1), c = 0; !o.testn(c); c++) ;
for (var f = e.shrn(c), h = o.toRed(a); t > 0; t--) {
var u = this._randrange(new i(2), o);
r && r(u);
var d = u.toRed(a).redPow(f);
if (0 !== d.cmp(s) && 0 !== d.cmp(h)) {
for (var l = 1; l < c; l++) {
if (0 === (d = d.redSqr()).cmp(s)) return !1;
if (0 === d.cmp(h)) break;
}
if (l === c) return !1;
}
}
return !0;
};
n.prototype.getDivisor = function(e, t) {
var r = e.bitLength(), n = i.mont(e), a = new i(1).toRed(n);
t || (t = Math.max(1, r / 48 | 0));
for (var s = e.subn(1), o = 0; !s.testn(o); o++) ;
for (var c = e.shrn(o), f = s.toRed(n); t > 0; t--) {
var h = this._randrange(new i(2), s), u = e.gcd(h);
if (0 !== u.cmpn(1)) return u;
var d = h.toRed(n).redPow(c);
if (0 !== d.cmp(a) && 0 !== d.cmp(f)) {
for (var l = 1; l < o; l++) {
if (0 === (d = d.redSqr()).cmp(a)) return d.fromRed().subn(1).gcd(e);
if (0 === d.cmp(f)) break;
}
if (l === o) return (d = d.redSqr()).fromRed().subn(1).gcd(e);
}
}
return !1;
};
}, {
"bn.js": 141,
brorand: 18
} ],