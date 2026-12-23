181: [ function(e, t) {
"use strict";
var i = e("buffer").Buffer, r = e("inherits"), n = e("hash-base"), a = new Array(16), s = [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 7, 4, 13, 1, 10, 6, 15, 3, 12, 0, 9, 5, 2, 14, 11, 8, 3, 10, 14, 4, 9, 15, 8, 1, 2, 7, 0, 6, 13, 11, 5, 12, 1, 9, 11, 10, 0, 8, 12, 4, 13, 3, 7, 15, 14, 5, 6, 2, 4, 0, 5, 9, 7, 12, 2, 10, 14, 1, 3, 8, 11, 6, 15, 13 ], o = [ 5, 14, 7, 0, 9, 2, 11, 4, 13, 6, 15, 8, 1, 10, 3, 12, 6, 11, 3, 7, 0, 13, 5, 10, 14, 15, 8, 12, 4, 9, 1, 2, 15, 5, 1, 3, 7, 14, 6, 9, 11, 8, 12, 2, 10, 0, 4, 13, 8, 6, 4, 1, 3, 11, 15, 0, 5, 12, 2, 13, 9, 7, 10, 14, 12, 15, 10, 4, 1, 5, 8, 7, 6, 2, 13, 14, 0, 3, 9, 11 ], c = [ 11, 14, 15, 12, 5, 8, 7, 9, 11, 13, 14, 15, 6, 7, 9, 8, 7, 6, 8, 13, 11, 9, 7, 15, 7, 12, 15, 9, 11, 7, 13, 12, 11, 13, 6, 7, 14, 9, 13, 15, 14, 8, 13, 6, 5, 12, 7, 5, 11, 12, 14, 15, 14, 15, 9, 8, 9, 14, 5, 6, 8, 6, 5, 12, 9, 15, 5, 11, 6, 8, 13, 12, 5, 12, 13, 14, 11, 8, 5, 6 ], f = [ 8, 9, 9, 11, 13, 15, 15, 5, 7, 7, 8, 11, 14, 14, 12, 6, 9, 13, 15, 7, 12, 8, 9, 11, 7, 7, 12, 7, 6, 15, 13, 11, 9, 7, 15, 11, 8, 6, 6, 14, 12, 13, 5, 14, 13, 13, 7, 5, 15, 5, 8, 11, 14, 14, 6, 14, 6, 9, 12, 9, 12, 5, 15, 8, 8, 5, 12, 9, 12, 5, 14, 6, 8, 13, 6, 5, 15, 13, 11, 11 ], h = [ 0, 1518500249, 1859775393, 2400959708, 2840853838 ], u = [ 1352829926, 1548603684, 1836072691, 2053994217, 0 ];
function d() {
n.call(this, 64);
this._a = 1732584193;
this._b = 4023233417;
this._c = 2562383102;
this._d = 271733878;
this._e = 3285377520;
}
r(d, n);
d.prototype._update = function() {
for (var e = a, t = 0; t < 16; ++t) e[t] = this._block.readInt32LE(4 * t);
for (var i = 0 | this._a, r = 0 | this._b, n = 0 | this._c, d = 0 | this._d, y = 0 | this._e, _ = 0 | this._a, w = 0 | this._b, S = 0 | this._c, k = 0 | this._d, M = 0 | this._e, A = 0; A < 80; A += 1) {
var I, E;
if (A < 16) {
I = p(i, r, n, d, y, e[s[A]], h[0], c[A]);
E = v(_, w, S, k, M, e[o[A]], u[0], f[A]);
} else if (A < 32) {
I = b(i, r, n, d, y, e[s[A]], h[1], c[A]);
E = m(_, w, S, k, M, e[o[A]], u[1], f[A]);
} else if (A < 48) {
I = g(i, r, n, d, y, e[s[A]], h[2], c[A]);
E = g(_, w, S, k, M, e[o[A]], u[2], f[A]);
} else if (A < 64) {
I = m(i, r, n, d, y, e[s[A]], h[3], c[A]);
E = b(_, w, S, k, M, e[o[A]], u[3], f[A]);
} else {
I = v(i, r, n, d, y, e[s[A]], h[4], c[A]);
E = p(_, w, S, k, M, e[o[A]], u[4], f[A]);
}
i = y;
y = d;
d = l(n, 10);
n = r;
r = I;
_ = M;
M = k;
k = l(S, 10);
S = w;
w = E;
}
var P = this._b + n + k | 0;
this._b = this._c + d + M | 0;
this._c = this._d + y + _ | 0;
this._d = this._e + i + w | 0;
this._e = this._a + r + S | 0;
this._a = P;
};
d.prototype._digest = function() {
this._block[this._blockOffset++] = 128;
if (this._blockOffset > 56) {
this._block.fill(0, this._blockOffset, 64);
this._update();
this._blockOffset = 0;
}
this._block.fill(0, this._blockOffset, 56);
this._block.writeUInt32LE(this._length[0], 56);
this._block.writeUInt32LE(this._length[1], 60);
this._update();
var e = i.alloc ? i.alloc(20) : new i(20);
e.writeInt32LE(this._a, 0);
e.writeInt32LE(this._b, 4);
e.writeInt32LE(this._c, 8);
e.writeInt32LE(this._d, 12);
e.writeInt32LE(this._e, 16);
return e;
};
function l(e, t) {
return e << t | e >>> 32 - t;
}
function p(e, t, i, r, n, a, s, o) {
return l(e + (t ^ i ^ r) + a + s | 0, o) + n | 0;
}
function b(e, t, i, r, n, a, s, o) {
return l(e + (t & i | ~t & r) + a + s | 0, o) + n | 0;
}
function g(e, t, i, r, n, a, s, o) {
return l(e + ((t | ~i) ^ r) + a + s | 0, o) + n | 0;
}
function m(e, t, i, r, n, a, s, o) {
return l(e + (t & r | i & ~r) + a + s | 0, o) + n | 0;
}
function v(e, t, i, r, n, a, s, o) {
return l(e + (t ^ (i | ~r)) + a + s | 0, o) + n | 0;
}
t.exports = d;
}, {
buffer: 65,
"hash-base": 106,
inherits: 138
} ],