139: [ function(e, t) {
"use strict";
var i = e("inherits"), r = e("hash-base"), n = e("safe-buffer").Buffer, a = new Array(16);
function s() {
r.call(this, 64);
this._a = 1732584193;
this._b = 4023233417;
this._c = 2562383102;
this._d = 271733878;
}
i(s, r);
s.prototype._update = function() {
for (var e = a, t = 0; t < 16; ++t) e[t] = this._block.readInt32LE(4 * t);
var i = this._a, r = this._b, n = this._c, s = this._d;
i = c(i, r, n, s, e[0], 3614090360, 7);
s = c(s, i, r, n, e[1], 3905402710, 12);
n = c(n, s, i, r, e[2], 606105819, 17);
r = c(r, n, s, i, e[3], 3250441966, 22);
i = c(i, r, n, s, e[4], 4118548399, 7);
s = c(s, i, r, n, e[5], 1200080426, 12);
n = c(n, s, i, r, e[6], 2821735955, 17);
r = c(r, n, s, i, e[7], 4249261313, 22);
i = c(i, r, n, s, e[8], 1770035416, 7);
s = c(s, i, r, n, e[9], 2336552879, 12);
n = c(n, s, i, r, e[10], 4294925233, 17);
r = c(r, n, s, i, e[11], 2304563134, 22);
i = c(i, r, n, s, e[12], 1804603682, 7);
s = c(s, i, r, n, e[13], 4254626195, 12);
n = c(n, s, i, r, e[14], 2792965006, 17);
i = f(i, r = c(r, n, s, i, e[15], 1236535329, 22), n, s, e[1], 4129170786, 5);
s = f(s, i, r, n, e[6], 3225465664, 9);
n = f(n, s, i, r, e[11], 643717713, 14);
r = f(r, n, s, i, e[0], 3921069994, 20);
i = f(i, r, n, s, e[5], 3593408605, 5);
s = f(s, i, r, n, e[10], 38016083, 9);
n = f(n, s, i, r, e[15], 3634488961, 14);
r = f(r, n, s, i, e[4], 3889429448, 20);
i = f(i, r, n, s, e[9], 568446438, 5);
s = f(s, i, r, n, e[14], 3275163606, 9);
n = f(n, s, i, r, e[3], 4107603335, 14);
r = f(r, n, s, i, e[8], 1163531501, 20);
i = f(i, r, n, s, e[13], 2850285829, 5);
s = f(s, i, r, n, e[2], 4243563512, 9);
n = f(n, s, i, r, e[7], 1735328473, 14);
i = h(i, r = f(r, n, s, i, e[12], 2368359562, 20), n, s, e[5], 4294588738, 4);
s = h(s, i, r, n, e[8], 2272392833, 11);
n = h(n, s, i, r, e[11], 1839030562, 16);
r = h(r, n, s, i, e[14], 4259657740, 23);
i = h(i, r, n, s, e[1], 2763975236, 4);
s = h(s, i, r, n, e[4], 1272893353, 11);
n = h(n, s, i, r, e[7], 4139469664, 16);
r = h(r, n, s, i, e[10], 3200236656, 23);
i = h(i, r, n, s, e[13], 681279174, 4);
s = h(s, i, r, n, e[0], 3936430074, 11);
n = h(n, s, i, r, e[3], 3572445317, 16);
r = h(r, n, s, i, e[6], 76029189, 23);
i = h(i, r, n, s, e[9], 3654602809, 4);
s = h(s, i, r, n, e[12], 3873151461, 11);
n = h(n, s, i, r, e[15], 530742520, 16);
i = u(i, r = h(r, n, s, i, e[2], 3299628645, 23), n, s, e[0], 4096336452, 6);
s = u(s, i, r, n, e[7], 1126891415, 10);
n = u(n, s, i, r, e[14], 2878612391, 15);
r = u(r, n, s, i, e[5], 4237533241, 21);
i = u(i, r, n, s, e[12], 1700485571, 6);
s = u(s, i, r, n, e[3], 2399980690, 10);
n = u(n, s, i, r, e[10], 4293915773, 15);
r = u(r, n, s, i, e[1], 2240044497, 21);
i = u(i, r, n, s, e[8], 1873313359, 6);
s = u(s, i, r, n, e[15], 4264355552, 10);
n = u(n, s, i, r, e[6], 2734768916, 15);
r = u(r, n, s, i, e[13], 1309151649, 21);
i = u(i, r, n, s, e[4], 4149444226, 6);
s = u(s, i, r, n, e[11], 3174756917, 10);
n = u(n, s, i, r, e[2], 718787259, 15);
r = u(r, n, s, i, e[9], 3951481745, 21);
this._a = this._a + i | 0;
this._b = this._b + r | 0;
this._c = this._c + n | 0;
this._d = this._d + s | 0;
};
s.prototype._digest = function() {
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
var e = n.allocUnsafe(16);
e.writeInt32LE(this._a, 0);
e.writeInt32LE(this._b, 4);
e.writeInt32LE(this._c, 8);
e.writeInt32LE(this._d, 12);
return e;
};
function o(e, t) {
return e << t | e >>> 32 - t;
}
function c(e, t, i, r, n, a, s) {
return o(e + (t & i | ~t & r) + n + a | 0, s) + t | 0;
}
function f(e, t, i, r, n, a, s) {
return o(e + (t & r | i & ~r) + n + a | 0, s) + t | 0;
}
function h(e, t, i, r, n, a, s) {
return o(e + (t ^ i ^ r) + n + a | 0, s) + t | 0;
}
function u(e, t, i, r, n, a, s) {
return o(e + (i ^ (t | ~r)) + n + a | 0, s) + t | 0;
}
t.exports = s;
}, {
"hash-base": 106,
inherits: 138,
"safe-buffer": 182
} ],