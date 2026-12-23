189: [ function(e, t) {
var i = e("inherits"), r = e("./hash"), n = e("safe-buffer").Buffer, a = [ 1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298 ], s = new Array(64);
function o() {
this.init();
this._w = s;
r.call(this, 64, 56);
}
i(o, r);
o.prototype.init = function() {
this._a = 1779033703;
this._b = 3144134277;
this._c = 1013904242;
this._d = 2773480762;
this._e = 1359893119;
this._f = 2600822924;
this._g = 528734635;
this._h = 1541459225;
return this;
};
function c(e, t, i) {
return i ^ e & (t ^ i);
}
function f(e, t, i) {
return e & t | i & (e | t);
}
function h(e) {
return (e >>> 2 | e << 30) ^ (e >>> 13 | e << 19) ^ (e >>> 22 | e << 10);
}
function u(e) {
return (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7);
}
function d(e) {
return (e >>> 7 | e << 25) ^ (e >>> 18 | e << 14) ^ e >>> 3;
}
o.prototype._update = function(e) {
for (var t, i = this._w, r = 0 | this._a, n = 0 | this._b, s = 0 | this._c, o = 0 | this._d, l = 0 | this._e, p = 0 | this._f, b = 0 | this._g, g = 0 | this._h, m = 0; m < 16; ++m) i[m] = e.readInt32BE(4 * m);
for (;m < 64; ++m) i[m] = (((t = i[m - 2]) >>> 17 | t << 15) ^ (t >>> 19 | t << 13) ^ t >>> 10) + i[m - 7] + d(i[m - 15]) + i[m - 16] | 0;
for (var v = 0; v < 64; ++v) {
var y = g + u(l) + c(l, p, b) + a[v] + i[v] | 0, _ = h(r) + f(r, n, s) | 0;
g = b;
b = p;
p = l;
l = o + y | 0;
o = s;
s = n;
n = r;
r = y + _ | 0;
}
this._a = r + this._a | 0;
this._b = n + this._b | 0;
this._c = s + this._c | 0;
this._d = o + this._d | 0;
this._e = l + this._e | 0;
this._f = p + this._f | 0;
this._g = b + this._g | 0;
this._h = g + this._h | 0;
};
o.prototype._hash = function() {
var e = n.allocUnsafe(32);
e.writeInt32BE(this._a, 0);
e.writeInt32BE(this._b, 4);
e.writeInt32BE(this._c, 8);
e.writeInt32BE(this._d, 12);
e.writeInt32BE(this._e, 16);
e.writeInt32BE(this._f, 20);
e.writeInt32BE(this._g, 24);
e.writeInt32BE(this._h, 28);
return e;
};
t.exports = o;
}, {
"./hash": 184,
inherits: 138,
"safe-buffer": 182
} ],