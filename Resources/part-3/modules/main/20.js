20: [ function(e, t) {
var i = e("safe-buffer").Buffer;
function r(e) {
i.isBuffer(e) || (e = i.from(e));
for (var t = e.length / 4 | 0, r = new Array(t), n = 0; n < t; n++) r[n] = e.readUInt32BE(4 * n);
return r;
}
function n(e) {
for (;0 < e.length; e++) e[0] = 0;
}
function a(e, t, i, r, n) {
for (var a, s, o, c, f = i[0], h = i[1], u = i[2], d = i[3], l = e[0] ^ t[0], p = e[1] ^ t[1], b = e[2] ^ t[2], g = e[3] ^ t[3], m = 4, v = 1; v < n; v++) {
a = f[l >>> 24] ^ h[p >>> 16 & 255] ^ u[b >>> 8 & 255] ^ d[255 & g] ^ t[m++];
s = f[p >>> 24] ^ h[b >>> 16 & 255] ^ u[g >>> 8 & 255] ^ d[255 & l] ^ t[m++];
o = f[b >>> 24] ^ h[g >>> 16 & 255] ^ u[l >>> 8 & 255] ^ d[255 & p] ^ t[m++];
c = f[g >>> 24] ^ h[l >>> 16 & 255] ^ u[p >>> 8 & 255] ^ d[255 & b] ^ t[m++];
l = a;
p = s;
b = o;
g = c;
}
a = (r[l >>> 24] << 24 | r[p >>> 16 & 255] << 16 | r[b >>> 8 & 255] << 8 | r[255 & g]) ^ t[m++];
s = (r[p >>> 24] << 24 | r[b >>> 16 & 255] << 16 | r[g >>> 8 & 255] << 8 | r[255 & l]) ^ t[m++];
o = (r[b >>> 24] << 24 | r[g >>> 16 & 255] << 16 | r[l >>> 8 & 255] << 8 | r[255 & p]) ^ t[m++];
c = (r[g >>> 24] << 24 | r[l >>> 16 & 255] << 16 | r[p >>> 8 & 255] << 8 | r[255 & b]) ^ t[m++];
return [ a >>>= 0, s >>>= 0, o >>>= 0, c >>>= 0 ];
}
var s = [ 0, 1, 2, 4, 8, 16, 32, 64, 128, 27, 54 ], o = function() {
for (var e = new Array(256), t = 0; t < 256; t++) e[t] = t < 128 ? t << 1 : t << 1 ^ 283;
for (var i = [], r = [], n = [ [], [], [], [] ], a = [ [], [], [], [] ], s = 0, o = 0, c = 0; c < 256; ++c) {
var f = o ^ o << 1 ^ o << 2 ^ o << 3 ^ o << 4;
f = f >>> 8 ^ 255 & f ^ 99;
i[s] = f;
r[f] = s;
var h = e[s], u = e[h], d = e[u], l = 257 * e[f] ^ 16843008 * f;
n[0][s] = l << 24 | l >>> 8;
n[1][s] = l << 16 | l >>> 16;
n[2][s] = l << 8 | l >>> 24;
n[3][s] = l;
l = 16843009 * d ^ 65537 * u ^ 257 * h ^ 16843008 * s;
a[0][f] = l << 24 | l >>> 8;
a[1][f] = l << 16 | l >>> 16;
a[2][f] = l << 8 | l >>> 24;
a[3][f] = l;
if (0 === s) s = o = 1; else {
s = h ^ e[e[e[d ^ h]]];
o ^= e[e[o]];
}
}
return {
SBOX: i,
INV_SBOX: r,
SUB_MIX: n,
INV_SUB_MIX: a
};
}();
function c(e) {
this._key = r(e);
this._reset();
}
c.blockSize = 16;
c.keySize = 32;
c.prototype.blockSize = c.blockSize;
c.prototype.keySize = c.keySize;
c.prototype._reset = function() {
for (var e = this._key, t = e.length, i = t + 6, r = 4 * (i + 1), n = [], a = 0; a < t; a++) n[a] = e[a];
for (a = t; a < r; a++) {
var c = n[a - 1];
if (a % t == 0) {
c = c << 8 | c >>> 24;
c = o.SBOX[c >>> 24] << 24 | o.SBOX[c >>> 16 & 255] << 16 | o.SBOX[c >>> 8 & 255] << 8 | o.SBOX[255 & c];
c ^= s[a / t | 0] << 24;
} else t > 6 && a % t == 4 && (c = o.SBOX[c >>> 24] << 24 | o.SBOX[c >>> 16 & 255] << 16 | o.SBOX[c >>> 8 & 255] << 8 | o.SBOX[255 & c]);
n[a] = n[a - t] ^ c;
}
for (var f = [], h = 0; h < r; h++) {
var u = r - h, d = n[u - (h % 4 ? 0 : 4)];
f[h] = h < 4 || u <= 4 ? d : o.INV_SUB_MIX[0][o.SBOX[d >>> 24]] ^ o.INV_SUB_MIX[1][o.SBOX[d >>> 16 & 255]] ^ o.INV_SUB_MIX[2][o.SBOX[d >>> 8 & 255]] ^ o.INV_SUB_MIX[3][o.SBOX[255 & d]];
}
this._nRounds = i;
this._keySchedule = n;
this._invKeySchedule = f;
};
c.prototype.encryptBlockRaw = function(e) {
return a(e = r(e), this._keySchedule, o.SUB_MIX, o.SBOX, this._nRounds);
};
c.prototype.encryptBlock = function(e) {
var t = this.encryptBlockRaw(e), r = i.allocUnsafe(16);
r.writeUInt32BE(t[0], 0);
r.writeUInt32BE(t[1], 4);
r.writeUInt32BE(t[2], 8);
r.writeUInt32BE(t[3], 12);
return r;
};
c.prototype.decryptBlock = function(e) {
var t = (e = r(e))[1];
e[1] = e[3];
e[3] = t;
var n = a(e, this._invKeySchedule, o.INV_SUB_MIX, o.INV_SBOX, this._nRounds), s = i.allocUnsafe(16);
s.writeUInt32BE(n[0], 0);
s.writeUInt32BE(n[3], 4);
s.writeUInt32BE(n[2], 8);
s.writeUInt32BE(n[1], 12);
return s;
};
c.prototype.scrub = function() {
n(this._keySchedule);
n(this._invKeySchedule);
n(this._key);
};
t.exports.AES = c;
}, {
"safe-buffer": 182
} ],