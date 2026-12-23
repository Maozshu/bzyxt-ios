187: [ function(e, t) {
var i = e("inherits"), r = e("./hash"), n = e("safe-buffer").Buffer, a = [ 1518500249, 1859775393, -1894007588, -899497514 ], s = new Array(80);
function o() {
this.init();
this._w = s;
r.call(this, 64, 56);
}
i(o, r);
o.prototype.init = function() {
this._a = 1732584193;
this._b = 4023233417;
this._c = 2562383102;
this._d = 271733878;
this._e = 3285377520;
return this;
};
function c(e) {
return e << 5 | e >>> 27;
}
function f(e) {
return e << 30 | e >>> 2;
}
function h(e, t, i, r) {
return 0 === e ? t & i | ~t & r : 2 === e ? t & i | t & r | i & r : t ^ i ^ r;
}
o.prototype._update = function(e) {
for (var t, i = this._w, r = 0 | this._a, n = 0 | this._b, s = 0 | this._c, o = 0 | this._d, u = 0 | this._e, d = 0; d < 16; ++d) i[d] = e.readInt32BE(4 * d);
for (;d < 80; ++d) i[d] = (t = i[d - 3] ^ i[d - 8] ^ i[d - 14] ^ i[d - 16]) << 1 | t >>> 31;
for (var l = 0; l < 80; ++l) {
var p = ~~(l / 20), b = c(r) + h(p, n, s, o) + u + i[l] + a[p] | 0;
u = o;
o = s;
s = f(n);
n = r;
r = b;
}
this._a = r + this._a | 0;
this._b = n + this._b | 0;
this._c = s + this._c | 0;
this._d = o + this._d | 0;
this._e = u + this._e | 0;
};
o.prototype._hash = function() {
var e = n.allocUnsafe(20);
e.writeInt32BE(0 | this._a, 0);
e.writeInt32BE(0 | this._b, 4);
e.writeInt32BE(0 | this._c, 8);
e.writeInt32BE(0 | this._d, 12);
e.writeInt32BE(0 | this._e, 16);
return e;
};
t.exports = o;
}, {
"./hash": 184,
inherits: 138,
"safe-buffer": 182
} ],