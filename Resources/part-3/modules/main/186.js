186: [ function(e, t) {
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
return e << 30 | e >>> 2;
}
function f(e, t, i, r) {
return 0 === e ? t & i | ~t & r : 2 === e ? t & i | t & r | i & r : t ^ i ^ r;
}
o.prototype._update = function(e) {
for (var t, i = this._w, r = 0 | this._a, n = 0 | this._b, s = 0 | this._c, o = 0 | this._d, h = 0 | this._e, u = 0; u < 16; ++u) i[u] = e.readInt32BE(4 * u);
for (;u < 80; ++u) i[u] = i[u - 3] ^ i[u - 8] ^ i[u - 14] ^ i[u - 16];
for (var d = 0; d < 80; ++d) {
var l = ~~(d / 20), p = ((t = r) << 5 | t >>> 27) + f(l, n, s, o) + h + i[d] + a[l] | 0;
h = o;
o = s;
s = c(n);
n = r;
r = p;
}
this._a = r + this._a | 0;
this._b = n + this._b | 0;
this._c = s + this._c | 0;
this._d = o + this._d | 0;
this._e = h + this._e | 0;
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