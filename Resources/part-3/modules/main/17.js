17: [ function(e, t) {
(function(t, i) {
"use strict";
function r(e, t) {
if (!e) throw new Error(t || "Assertion failed");
}
function n(e, t) {
e.super_ = t;
var i = function() {};
i.prototype = t.prototype;
e.prototype = new i();
e.prototype.constructor = e;
}
function a(e, t, i) {
if (a.isBN(e)) return e;
this.negative = 0;
this.words = null;
this.length = 0;
this.red = null;
if (null !== e) {
if ("le" === t || "be" === t) {
i = t;
t = 10;
}
this._init(e || 0, t || 10, i || "be");
}
}
"object" == typeof t ? t.exports = a : i.BN = a;
a.BN = a;
a.wordSize = 26;
var s;
try {
s = "undefined" != typeof window && "undefined" != typeof window.Buffer ? window.Buffer : e("buffer").Buffer;
} catch (e) {}
a.isBN = function(e) {
return e instanceof a || null !== e && "object" == typeof e && e.constructor.wordSize === a.wordSize && Array.isArray(e.words);
};
a.max = function(e, t) {
return e.cmp(t) > 0 ? e : t;
};
a.min = function(e, t) {
return e.cmp(t) < 0 ? e : t;
};
a.prototype._init = function(e, t, i) {
if ("number" == typeof e) return this._initNumber(e, t, i);
if ("object" == typeof e) return this._initArray(e, t, i);
"hex" === t && (t = 16);
r(t === (0 | t) && t >= 2 && t <= 36);
var n = 0;
if ("-" === (e = e.toString().replace(/\s+/g, ""))[0]) {
n++;
this.negative = 1;
}
if (n < e.length) if (16 === t) this._parseHex(e, n, i); else {
this._parseBase(e, t, n);
"le" === i && this._initArray(this.toArray(), t, i);
}
};
a.prototype._initNumber = function(e, t, i) {
if (e < 0) {
this.negative = 1;
e = -e;
}
if (e < 67108864) {
this.words = [ 67108863 & e ];
this.length = 1;
} else if (e < 4503599627370496) {
this.words = [ 67108863 & e, e / 67108864 & 67108863 ];
this.length = 2;
} else {
r(e < 9007199254740992);
this.words = [ 67108863 & e, e / 67108864 & 67108863, 1 ];
this.length = 3;
}
"le" === i && this._initArray(this.toArray(), t, i);
};
a.prototype._initArray = function(e, t, i) {
r("number" == typeof e.length);
if (e.length <= 0) {
this.words = [ 0 ];
this.length = 1;
return this;
}
this.length = Math.ceil(e.length / 3);
this.words = new Array(this.length);
for (var n = 0; n < this.length; n++) this.words[n] = 0;
var a, s, o = 0;
if ("be" === i) for (n = e.length - 1, a = 0; n >= 0; n -= 3) {
s = e[n] | e[n - 1] << 8 | e[n - 2] << 16;
this.words[a] |= s << o & 67108863;
this.words[a + 1] = s >>> 26 - o & 67108863;
if ((o += 24) >= 26) {
o -= 26;
a++;
}
} else if ("le" === i) for (n = 0, a = 0; n < e.length; n += 3) {
s = e[n] | e[n + 1] << 8 | e[n + 2] << 16;
this.words[a] |= s << o & 67108863;
this.words[a + 1] = s >>> 26 - o & 67108863;
if ((o += 24) >= 26) {
o -= 26;
a++;
}
}
return this._strip();
};
function o(e, t) {
var i = e.charCodeAt(t);
if (i >= 48 && i <= 57) return i - 48;
if (i >= 65 && i <= 70) return i - 55;
if (i >= 97 && i <= 102) return i - 87;
r(!1, "Invalid character in " + e);
}
function c(e, t, i) {
var r = o(e, i);
i - 1 >= t && (r |= o(e, i - 1) << 4);
return r;
}
a.prototype._parseHex = function(e, t, i) {
this.length = Math.ceil((e.length - t) / 6);
this.words = new Array(this.length);
for (var r = 0; r < this.length; r++) this.words[r] = 0;
var n, a = 0, s = 0;
if ("be" === i) for (r = e.length - 1; r >= t; r -= 2) {
n = c(e, t, r) << a;
this.words[s] |= 67108863 & n;
if (a >= 18) {
a -= 18;
s += 1;
this.words[s] |= n >>> 26;
} else a += 8;
} else for (r = (e.length - t) % 2 == 0 ? t + 1 : t; r < e.length; r += 2) {
n = c(e, t, r) << a;
this.words[s] |= 67108863 & n;
if (a >= 18) {
a -= 18;
s += 1;
this.words[s] |= n >>> 26;
} else a += 8;
}
this._strip();
};
function f(e, t, i, n) {
for (var a = 0, s = 0, o = Math.min(e.length, i), c = t; c < o; c++) {
var f = e.charCodeAt(c) - 48;
a *= n;
s = f >= 49 ? f - 49 + 10 : f >= 17 ? f - 17 + 10 : f;
r(f >= 0 && s < n, "Invalid character");
a += s;
}
return a;
}
a.prototype._parseBase = function(e, t, i) {
this.words = [ 0 ];
this.length = 1;
for (var r = 0, n = 1; n <= 67108863; n *= t) r++;
r--;
n = n / t | 0;
for (var a = e.length - i, s = a % r, o = Math.min(a, a - s) + i, c = 0, h = i; h < o; h += r) {
c = f(e, h, h + r, t);
this.imuln(n);
this.words[0] + c < 67108864 ? this.words[0] += c : this._iaddn(c);
}
if (0 !== s) {
var u = 1;
c = f(e, h, e.length, t);
for (h = 0; h < s; h++) u *= t;
this.imuln(u);
this.words[0] + c < 67108864 ? this.words[0] += c : this._iaddn(c);
}
this._strip();
};
a.prototype.copy = function(e) {
e.words = new Array(this.length);
for (var t = 0; t < this.length; t++) e.words[t] = this.words[t];
e.length = this.length;
e.negative = this.negative;
e.red = this.red;
};
function h(e, t) {
e.words = t.words;
e.length = t.length;
e.negative = t.negative;
e.red = t.red;
}
a.prototype._move = function(e) {
h(e, this);
};
a.prototype.clone = function() {
var e = new a(null);
this.copy(e);
return e;
};
a.prototype._expand = function(e) {
for (;this.length < e; ) this.words[this.length++] = 0;
return this;
};
a.prototype._strip = function() {
for (;this.length > 1 && 0 === this.words[this.length - 1]; ) this.length--;
return this._normSign();
};
a.prototype._normSign = function() {
1 === this.length && 0 === this.words[0] && (this.negative = 0);
return this;
};
if ("undefined" != typeof Symbol && "function" == typeof Symbol.for) try {
a.prototype[Symbol.for("nodejs.util.inspect.custom")] = u;
} catch (e) {
a.prototype.inspect = u;
} else a.prototype.inspect = u;
function u() {
return (this.red ? "<BN-R: " : "<BN: ") + this.toString(16) + ">";
}
var d = [ "", "0", "00", "000", "0000", "00000", "000000", "0000000", "00000000", "000000000", "0000000000", "00000000000", "000000000000", "0000000000000", "00000000000000", "000000000000000", "0000000000000000", "00000000000000000", "000000000000000000", "0000000000000000000", "00000000000000000000", "000000000000000000000", "0000000000000000000000", "00000000000000000000000", "000000000000000000000000", "0000000000000000000000000" ], l = [ 0, 0, 25, 16, 12, 11, 10, 9, 8, 8, 7, 7, 7, 7, 6, 6, 6, 6, 6, 6, 6, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5, 5 ], p = [ 0, 0, 33554432, 43046721, 16777216, 48828125, 60466176, 40353607, 16777216, 43046721, 1e7, 19487171, 35831808, 62748517, 7529536, 11390625, 16777216, 24137569, 34012224, 47045881, 64e6, 4084101, 5153632, 6436343, 7962624, 9765625, 11881376, 14348907, 17210368, 20511149, 243e5, 28629151, 33554432, 39135393, 45435424, 52521875, 60466176 ];
a.prototype.toString = function(e, t) {
t = 0 | t || 1;
var i;
if (16 === (e = e || 10) || "hex" === e) {
i = "";
for (var n = 0, a = 0, s = 0; s < this.length; s++) {
var o = this.words[s], c = (16777215 & (o << n | a)).toString(16);
i = 0 != (a = o >>> 24 - n & 16777215) || s !== this.length - 1 ? d[6 - c.length] + c + i : c + i;
if ((n += 2) >= 26) {
n -= 26;
s--;
}
}
0 !== a && (i = a.toString(16) + i);
for (;i.length % t != 0; ) i = "0" + i;
0 !== this.negative && (i = "-" + i);
return i;
}
if (e === (0 | e) && e >= 2 && e <= 36) {
var f = l[e], h = p[e];
i = "";
var u = this.clone();
u.negative = 0;
for (;!u.isZero(); ) {
var b = u.modrn(h).toString(e);
i = (u = u.idivn(h)).isZero() ? b + i : d[f - b.length] + b + i;
}
this.isZero() && (i = "0" + i);
for (;i.length % t != 0; ) i = "0" + i;
0 !== this.negative && (i = "-" + i);
return i;
}
r(!1, "Base should be between 2 and 36");
};
a.prototype.toNumber = function() {
var e = this.words[0];
2 === this.length ? e += 67108864 * this.words[1] : 3 === this.length && 1 === this.words[2] ? e += 4503599627370496 + 67108864 * this.words[1] : this.length > 2 && r(!1, "Number can only safely store up to 53 bits");
return 0 !== this.negative ? -e : e;
};
a.prototype.toJSON = function() {
return this.toString(16, 2);
};
s && (a.prototype.toBuffer = function(e, t) {
return this.toArrayLike(s, e, t);
});
a.prototype.toArray = function(e, t) {
return this.toArrayLike(Array, e, t);
};
var b = function(e, t) {
return e.allocUnsafe ? e.allocUnsafe(t) : new e(t);
};
a.prototype.toArrayLike = function(e, t, i) {
this._strip();
var n = this.byteLength(), a = i || Math.max(1, n);
r(n <= a, "byte array longer than desired length");
r(a > 0, "Requested array length <= 0");
var s = b(e, a);
this["_toArrayLike" + ("le" === t ? "LE" : "BE")](s, n);
return s;
};
a.prototype._toArrayLikeLE = function(e) {
for (var t = 0, i = 0, r = 0, n = 0; r < this.length; r++) {
var a = this.words[r] << n | i;
e[t++] = 255 & a;
t < e.length && (e[t++] = a >> 8 & 255);
t < e.length && (e[t++] = a >> 16 & 255);
if (6 === n) {
t < e.length && (e[t++] = a >> 24 & 255);
i = 0;
n = 0;
} else {
i = a >>> 24;
n += 2;
}
}
if (t < e.length) {
e[t++] = i;
for (;t < e.length; ) e[t++] = 0;
}
};
a.prototype._toArrayLikeBE = function(e) {
for (var t = e.length - 1, i = 0, r = 0, n = 0; r < this.length; r++) {
var a = this.words[r] << n | i;
e[t--] = 255 & a;
t >= 0 && (e[t--] = a >> 8 & 255);
t >= 0 && (e[t--] = a >> 16 & 255);
if (6 === n) {
t >= 0 && (e[t--] = a >> 24 & 255);
i = 0;
n = 0;
} else {
i = a >>> 24;
n += 2;
}
}
if (t >= 0) {
e[t--] = i;
for (;t >= 0; ) e[t--] = 0;
}
};
Math.clz32 ? a.prototype._countBits = function(e) {
return 32 - Math.clz32(e);
} : a.prototype._countBits = function(e) {
var t = e, i = 0;
if (t >= 4096) {
i += 13;
t >>>= 13;
}
if (t >= 64) {
i += 7;
t >>>= 7;
}
if (t >= 8) {
i += 4;
t >>>= 4;
}
if (t >= 2) {
i += 2;
t >>>= 2;
}
return i + t;
};
a.prototype._zeroBits = function(e) {
if (0 === e) return 26;
var t = e, i = 0;
if (0 == (8191 & t)) {
i += 13;
t >>>= 13;
}
if (0 == (127 & t)) {
i += 7;
t >>>= 7;
}
if (0 == (15 & t)) {
i += 4;
t >>>= 4;
}
if (0 == (3 & t)) {
i += 2;
t >>>= 2;
}
0 == (1 & t) && i++;
return i;
};
a.prototype.bitLength = function() {
var e = this.words[this.length - 1], t = this._countBits(e);
return 26 * (this.length - 1) + t;
};
function g(e) {
for (var t = new Array(e.bitLength()), i = 0; i < t.length; i++) {
var r = i / 26 | 0, n = i % 26;
t[i] = e.words[r] >>> n & 1;
}
return t;
}
a.prototype.zeroBits = function() {
if (this.isZero()) return 0;
for (var e = 0, t = 0; t < this.length; t++) {
var i = this._zeroBits(this.words[t]);
e += i;
if (26 !== i) break;
}
return e;
};
a.prototype.byteLength = function() {
return Math.ceil(this.bitLength() / 8);
};
a.prototype.toTwos = function(e) {
return 0 !== this.negative ? this.abs().inotn(e).iaddn(1) : this.clone();
};
a.prototype.fromTwos = function(e) {
return this.testn(e - 1) ? this.notn(e).iaddn(1).ineg() : this.clone();
};
a.prototype.isNeg = function() {
return 0 !== this.negative;
};
a.prototype.neg = function() {
return this.clone().ineg();
};
a.prototype.ineg = function() {
this.isZero() || (this.negative ^= 1);
return this;
};
a.prototype.iuor = function(e) {
for (;this.length < e.length; ) this.words[this.length++] = 0;
for (var t = 0; t < e.length; t++) this.words[t] = this.words[t] | e.words[t];
return this._strip();
};
a.prototype.ior = function(e) {
r(0 == (this.negative | e.negative));
return this.iuor(e);
};
a.prototype.or = function(e) {
return this.length > e.length ? this.clone().ior(e) : e.clone().ior(this);
};
a.prototype.uor = function(e) {
return this.length > e.length ? this.clone().iuor(e) : e.clone().iuor(this);
};
a.prototype.iuand = function(e) {
var t;
t = this.length > e.length ? e : this;
for (var i = 0; i < t.length; i++) this.words[i] = this.words[i] & e.words[i];
this.length = t.length;
return this._strip();
};
a.prototype.iand = function(e) {
r(0 == (this.negative | e.negative));
return this.iuand(e);
};
a.prototype.and = function(e) {
return this.length > e.length ? this.clone().iand(e) : e.clone().iand(this);
};
a.prototype.uand = function(e) {
return this.length > e.length ? this.clone().iuand(e) : e.clone().iuand(this);
};
a.prototype.iuxor = function(e) {
var t, i;
if (this.length > e.length) {
t = this;
i = e;
} else {
t = e;
i = this;
}
for (var r = 0; r < i.length; r++) this.words[r] = t.words[r] ^ i.words[r];
if (this !== t) for (;r < t.length; r++) this.words[r] = t.words[r];
this.length = t.length;
return this._strip();
};
a.prototype.ixor = function(e) {
r(0 == (this.negative | e.negative));
return this.iuxor(e);
};
a.prototype.xor = function(e) {
return this.length > e.length ? this.clone().ixor(e) : e.clone().ixor(this);
};
a.prototype.uxor = function(e) {
return this.length > e.length ? this.clone().iuxor(e) : e.clone().iuxor(this);
};
a.prototype.inotn = function(e) {
r("number" == typeof e && e >= 0);
var t = 0 | Math.ceil(e / 26), i = e % 26;
this._expand(t);
i > 0 && t--;
for (var n = 0; n < t; n++) this.words[n] = 67108863 & ~this.words[n];
i > 0 && (this.words[n] = ~this.words[n] & 67108863 >> 26 - i);
return this._strip();
};
a.prototype.notn = function(e) {
return this.clone().inotn(e);
};
a.prototype.setn = function(e, t) {
r("number" == typeof e && e >= 0);
var i = e / 26 | 0, n = e % 26;
this._expand(i + 1);
this.words[i] = t ? this.words[i] | 1 << n : this.words[i] & ~(1 << n);
return this._strip();
};
a.prototype.iadd = function(e) {
var t, i, r;
if (0 !== this.negative && 0 === e.negative) {
this.negative = 0;
t = this.isub(e);
this.negative ^= 1;
return this._normSign();
}
if (0 === this.negative && 0 !== e.negative) {
e.negative = 0;
t = this.isub(e);
e.negative = 1;
return t._normSign();
}
if (this.length > e.length) {
i = this;
r = e;
} else {
i = e;
r = this;
}
for (var n = 0, a = 0; a < r.length; a++) {
t = (0 | i.words[a]) + (0 | r.words[a]) + n;
this.words[a] = 67108863 & t;
n = t >>> 26;
}
for (;0 !== n && a < i.length; a++) {
t = (0 | i.words[a]) + n;
this.words[a] = 67108863 & t;
n = t >>> 26;
}
this.length = i.length;
if (0 !== n) {
this.words[this.length] = n;
this.length++;
} else if (i !== this) for (;a < i.length; a++) this.words[a] = i.words[a];
return this;
};
a.prototype.add = function(e) {
var t;
if (0 !== e.negative && 0 === this.negative) {
e.negative = 0;
t = this.sub(e);
e.negative ^= 1;
return t;
}
if (0 === e.negative && 0 !== this.negative) {
this.negative = 0;
t = e.sub(this);
this.negative = 1;
return t;
}
return this.length > e.length ? this.clone().iadd(e) : e.clone().iadd(this);
};
a.prototype.isub = function(e) {
if (0 !== e.negative) {
e.negative = 0;
var t = this.iadd(e);
e.negative = 1;
return t._normSign();
}
if (0 !== this.negative) {
this.negative = 0;
this.iadd(e);
this.negative = 1;
return this._normSign();
}
var i, r, n = this.cmp(e);
if (0 === n) {
this.negative = 0;
this.length = 1;
this.words[0] = 0;
return this;
}
if (n > 0) {
i = this;
r = e;
} else {
i = e;
r = this;
}
for (var a = 0, s = 0; s < r.length; s++) {
a = (t = (0 | i.words[s]) - (0 | r.words[s]) + a) >> 26;
this.words[s] = 67108863 & t;
}
for (;0 !== a && s < i.length; s++) {
a = (t = (0 | i.words[s]) + a) >> 26;
this.words[s] = 67108863 & t;
}
if (0 === a && s < i.length && i !== this) for (;s < i.length; s++) this.words[s] = i.words[s];
this.length = Math.max(this.length, s);
i !== this && (this.negative = 1);
return this._strip();
};
a.prototype.sub = function(e) {
return this.clone().isub(e);
};
function m(e, t, i) {
i.negative = t.negative ^ e.negative;
var r = e.length + t.length | 0;
i.length = r;
r = r - 1 | 0;
var n = 0 | e.words[0], a = 0 | t.words[0], s = n * a, o = 67108863 & s, c = s / 67108864 | 0;
i.words[0] = o;
for (var f = 1; f < r; f++) {
for (var h = c >>> 26, u = 67108863 & c, d = Math.min(f, t.length - 1), l = Math.max(0, f - e.length + 1); l <= d; l++) {
var p = f - l | 0;
h += (s = (n = 0 | e.words[p]) * (a = 0 | t.words[l]) + u) / 67108864 | 0;
u = 67108863 & s;
}
i.words[f] = 0 | u;
c = 0 | h;
}
0 !== c ? i.words[f] = 0 | c : i.length--;
return i._strip();
}
var v = function(e, t, i) {
var r, n, a, s = e.words, o = t.words, c = i.words, f = 0, h = 0 | s[0], u = 8191 & h, d = h >>> 13, l = 0 | s[1], p = 8191 & l, b = l >>> 13, g = 0 | s[2], m = 8191 & g, v = g >>> 13, y = 0 | s[3], _ = 8191 & y, w = y >>> 13, S = 0 | s[4], k = 8191 & S, M = S >>> 13, A = 0 | s[5], I = 8191 & A, E = A >>> 13, P = 0 | s[6], C = 8191 & P, x = P >>> 13, O = 0 | s[7], N = 8191 & O, T = O >>> 13, j = 0 | s[8], R = 8191 & j, D = j >>> 13, B = 0 | s[9], L = 8191 & B, U = B >>> 13, q = 0 | o[0], F = 8191 & q, z = q >>> 13, H = 0 | o[1], J = 8191 & H, K = H >>> 13, W = 0 | o[2], V = 8191 & W, G = W >>> 13, Y = 0 | o[3], X = 8191 & Y, Z = Y >>> 13, Q = 0 | o[4], $ = 8191 & Q, ee = Q >>> 13, te = 0 | o[5], ie = 8191 & te, re = te >>> 13, ne = 0 | o[6], ae = 8191 & ne, se = ne >>> 13, oe = 0 | o[7], ce = 8191 & oe, fe = oe >>> 13, he = 0 | o[8], ue = 8191 & he, de = he >>> 13, le = 0 | o[9], pe = 8191 & le, be = le >>> 13;
i.negative = e.negative ^ t.negative;
i.length = 19;
var ge = (f + (r = Math.imul(u, F)) | 0) + ((8191 & (n = (n = Math.imul(u, z)) + Math.imul(d, F) | 0)) << 13) | 0;
f = ((a = Math.imul(d, z)) + (n >>> 13) | 0) + (ge >>> 26) | 0;
ge &= 67108863;
r = Math.imul(p, F);
n = (n = Math.imul(p, z)) + Math.imul(b, F) | 0;
a = Math.imul(b, z);
var me = (f + (r = r + Math.imul(u, J) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, K) | 0) + Math.imul(d, J) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, K) | 0) + (n >>> 13) | 0) + (me >>> 26) | 0;
me &= 67108863;
r = Math.imul(m, F);
n = (n = Math.imul(m, z)) + Math.imul(v, F) | 0;
a = Math.imul(v, z);
r = r + Math.imul(p, J) | 0;
n = (n = n + Math.imul(p, K) | 0) + Math.imul(b, J) | 0;
a = a + Math.imul(b, K) | 0;
var ve = (f + (r = r + Math.imul(u, V) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, G) | 0) + Math.imul(d, V) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, G) | 0) + (n >>> 13) | 0) + (ve >>> 26) | 0;
ve &= 67108863;
r = Math.imul(_, F);
n = (n = Math.imul(_, z)) + Math.imul(w, F) | 0;
a = Math.imul(w, z);
r = r + Math.imul(m, J) | 0;
n = (n = n + Math.imul(m, K) | 0) + Math.imul(v, J) | 0;
a = a + Math.imul(v, K) | 0;
r = r + Math.imul(p, V) | 0;
n = (n = n + Math.imul(p, G) | 0) + Math.imul(b, V) | 0;
a = a + Math.imul(b, G) | 0;
var ye = (f + (r = r + Math.imul(u, X) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, Z) | 0) + Math.imul(d, X) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, Z) | 0) + (n >>> 13) | 0) + (ye >>> 26) | 0;
ye &= 67108863;
r = Math.imul(k, F);
n = (n = Math.imul(k, z)) + Math.imul(M, F) | 0;
a = Math.imul(M, z);
r = r + Math.imul(_, J) | 0;
n = (n = n + Math.imul(_, K) | 0) + Math.imul(w, J) | 0;
a = a + Math.imul(w, K) | 0;
r = r + Math.imul(m, V) | 0;
n = (n = n + Math.imul(m, G) | 0) + Math.imul(v, V) | 0;
a = a + Math.imul(v, G) | 0;
r = r + Math.imul(p, X) | 0;
n = (n = n + Math.imul(p, Z) | 0) + Math.imul(b, X) | 0;
a = a + Math.imul(b, Z) | 0;
var _e = (f + (r = r + Math.imul(u, $) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, ee) | 0) + Math.imul(d, $) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, ee) | 0) + (n >>> 13) | 0) + (_e >>> 26) | 0;
_e &= 67108863;
r = Math.imul(I, F);
n = (n = Math.imul(I, z)) + Math.imul(E, F) | 0;
a = Math.imul(E, z);
r = r + Math.imul(k, J) | 0;
n = (n = n + Math.imul(k, K) | 0) + Math.imul(M, J) | 0;
a = a + Math.imul(M, K) | 0;
r = r + Math.imul(_, V) | 0;
n = (n = n + Math.imul(_, G) | 0) + Math.imul(w, V) | 0;
a = a + Math.imul(w, G) | 0;
r = r + Math.imul(m, X) | 0;
n = (n = n + Math.imul(m, Z) | 0) + Math.imul(v, X) | 0;
a = a + Math.imul(v, Z) | 0;
r = r + Math.imul(p, $) | 0;
n = (n = n + Math.imul(p, ee) | 0) + Math.imul(b, $) | 0;
a = a + Math.imul(b, ee) | 0;
var we = (f + (r = r + Math.imul(u, ie) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, re) | 0) + Math.imul(d, ie) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, re) | 0) + (n >>> 13) | 0) + (we >>> 26) | 0;
we &= 67108863;
r = Math.imul(C, F);
n = (n = Math.imul(C, z)) + Math.imul(x, F) | 0;
a = Math.imul(x, z);
r = r + Math.imul(I, J) | 0;
n = (n = n + Math.imul(I, K) | 0) + Math.imul(E, J) | 0;
a = a + Math.imul(E, K) | 0;
r = r + Math.imul(k, V) | 0;
n = (n = n + Math.imul(k, G) | 0) + Math.imul(M, V) | 0;
a = a + Math.imul(M, G) | 0;
r = r + Math.imul(_, X) | 0;
n = (n = n + Math.imul(_, Z) | 0) + Math.imul(w, X) | 0;
a = a + Math.imul(w, Z) | 0;
r = r + Math.imul(m, $) | 0;
n = (n = n + Math.imul(m, ee) | 0) + Math.imul(v, $) | 0;
a = a + Math.imul(v, ee) | 0;
r = r + Math.imul(p, ie) | 0;
n = (n = n + Math.imul(p, re) | 0) + Math.imul(b, ie) | 0;
a = a + Math.imul(b, re) | 0;
var Se = (f + (r = r + Math.imul(u, ae) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, se) | 0) + Math.imul(d, ae) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, se) | 0) + (n >>> 13) | 0) + (Se >>> 26) | 0;
Se &= 67108863;
r = Math.imul(N, F);
n = (n = Math.imul(N, z)) + Math.imul(T, F) | 0;
a = Math.imul(T, z);
r = r + Math.imul(C, J) | 0;
n = (n = n + Math.imul(C, K) | 0) + Math.imul(x, J) | 0;
a = a + Math.imul(x, K) | 0;
r = r + Math.imul(I, V) | 0;
n = (n = n + Math.imul(I, G) | 0) + Math.imul(E, V) | 0;
a = a + Math.imul(E, G) | 0;
r = r + Math.imul(k, X) | 0;
n = (n = n + Math.imul(k, Z) | 0) + Math.imul(M, X) | 0;
a = a + Math.imul(M, Z) | 0;
r = r + Math.imul(_, $) | 0;
n = (n = n + Math.imul(_, ee) | 0) + Math.imul(w, $) | 0;
a = a + Math.imul(w, ee) | 0;
r = r + Math.imul(m, ie) | 0;
n = (n = n + Math.imul(m, re) | 0) + Math.imul(v, ie) | 0;
a = a + Math.imul(v, re) | 0;
r = r + Math.imul(p, ae) | 0;
n = (n = n + Math.imul(p, se) | 0) + Math.imul(b, ae) | 0;
a = a + Math.imul(b, se) | 0;
var ke = (f + (r = r + Math.imul(u, ce) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, fe) | 0) + Math.imul(d, ce) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, fe) | 0) + (n >>> 13) | 0) + (ke >>> 26) | 0;
ke &= 67108863;
r = Math.imul(R, F);
n = (n = Math.imul(R, z)) + Math.imul(D, F) | 0;
a = Math.imul(D, z);
r = r + Math.imul(N, J) | 0;
n = (n = n + Math.imul(N, K) | 0) + Math.imul(T, J) | 0;
a = a + Math.imul(T, K) | 0;
r = r + Math.imul(C, V) | 0;
n = (n = n + Math.imul(C, G) | 0) + Math.imul(x, V) | 0;
a = a + Math.imul(x, G) | 0;
r = r + Math.imul(I, X) | 0;
n = (n = n + Math.imul(I, Z) | 0) + Math.imul(E, X) | 0;
a = a + Math.imul(E, Z) | 0;
r = r + Math.imul(k, $) | 0;
n = (n = n + Math.imul(k, ee) | 0) + Math.imul(M, $) | 0;
a = a + Math.imul(M, ee) | 0;
r = r + Math.imul(_, ie) | 0;
n = (n = n + Math.imul(_, re) | 0) + Math.imul(w, ie) | 0;
a = a + Math.imul(w, re) | 0;
r = r + Math.imul(m, ae) | 0;
n = (n = n + Math.imul(m, se) | 0) + Math.imul(v, ae) | 0;
a = a + Math.imul(v, se) | 0;
r = r + Math.imul(p, ce) | 0;
n = (n = n + Math.imul(p, fe) | 0) + Math.imul(b, ce) | 0;
a = a + Math.imul(b, fe) | 0;
var Me = (f + (r = r + Math.imul(u, ue) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, de) | 0) + Math.imul(d, ue) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, de) | 0) + (n >>> 13) | 0) + (Me >>> 26) | 0;
Me &= 67108863;
r = Math.imul(L, F);
n = (n = Math.imul(L, z)) + Math.imul(U, F) | 0;
a = Math.imul(U, z);
r = r + Math.imul(R, J) | 0;
n = (n = n + Math.imul(R, K) | 0) + Math.imul(D, J) | 0;
a = a + Math.imul(D, K) | 0;
r = r + Math.imul(N, V) | 0;
n = (n = n + Math.imul(N, G) | 0) + Math.imul(T, V) | 0;
a = a + Math.imul(T, G) | 0;
r = r + Math.imul(C, X) | 0;
n = (n = n + Math.imul(C, Z) | 0) + Math.imul(x, X) | 0;
a = a + Math.imul(x, Z) | 0;
r = r + Math.imul(I, $) | 0;
n = (n = n + Math.imul(I, ee) | 0) + Math.imul(E, $) | 0;
a = a + Math.imul(E, ee) | 0;
r = r + Math.imul(k, ie) | 0;
n = (n = n + Math.imul(k, re) | 0) + Math.imul(M, ie) | 0;
a = a + Math.imul(M, re) | 0;
r = r + Math.imul(_, ae) | 0;
n = (n = n + Math.imul(_, se) | 0) + Math.imul(w, ae) | 0;
a = a + Math.imul(w, se) | 0;
r = r + Math.imul(m, ce) | 0;
n = (n = n + Math.imul(m, fe) | 0) + Math.imul(v, ce) | 0;
a = a + Math.imul(v, fe) | 0;
r = r + Math.imul(p, ue) | 0;
n = (n = n + Math.imul(p, de) | 0) + Math.imul(b, ue) | 0;
a = a + Math.imul(b, de) | 0;
var Ae = (f + (r = r + Math.imul(u, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(u, be) | 0) + Math.imul(d, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(d, be) | 0) + (n >>> 13) | 0) + (Ae >>> 26) | 0;
Ae &= 67108863;
r = Math.imul(L, J);
n = (n = Math.imul(L, K)) + Math.imul(U, J) | 0;
a = Math.imul(U, K);
r = r + Math.imul(R, V) | 0;
n = (n = n + Math.imul(R, G) | 0) + Math.imul(D, V) | 0;
a = a + Math.imul(D, G) | 0;
r = r + Math.imul(N, X) | 0;
n = (n = n + Math.imul(N, Z) | 0) + Math.imul(T, X) | 0;
a = a + Math.imul(T, Z) | 0;
r = r + Math.imul(C, $) | 0;
n = (n = n + Math.imul(C, ee) | 0) + Math.imul(x, $) | 0;
a = a + Math.imul(x, ee) | 0;
r = r + Math.imul(I, ie) | 0;
n = (n = n + Math.imul(I, re) | 0) + Math.imul(E, ie) | 0;
a = a + Math.imul(E, re) | 0;
r = r + Math.imul(k, ae) | 0;
n = (n = n + Math.imul(k, se) | 0) + Math.imul(M, ae) | 0;
a = a + Math.imul(M, se) | 0;
r = r + Math.imul(_, ce) | 0;
n = (n = n + Math.imul(_, fe) | 0) + Math.imul(w, ce) | 0;
a = a + Math.imul(w, fe) | 0;
r = r + Math.imul(m, ue) | 0;
n = (n = n + Math.imul(m, de) | 0) + Math.imul(v, ue) | 0;
a = a + Math.imul(v, de) | 0;
var Ie = (f + (r = r + Math.imul(p, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(p, be) | 0) + Math.imul(b, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(b, be) | 0) + (n >>> 13) | 0) + (Ie >>> 26) | 0;
Ie &= 67108863;
r = Math.imul(L, V);
n = (n = Math.imul(L, G)) + Math.imul(U, V) | 0;
a = Math.imul(U, G);
r = r + Math.imul(R, X) | 0;
n = (n = n + Math.imul(R, Z) | 0) + Math.imul(D, X) | 0;
a = a + Math.imul(D, Z) | 0;
r = r + Math.imul(N, $) | 0;
n = (n = n + Math.imul(N, ee) | 0) + Math.imul(T, $) | 0;
a = a + Math.imul(T, ee) | 0;
r = r + Math.imul(C, ie) | 0;
n = (n = n + Math.imul(C, re) | 0) + Math.imul(x, ie) | 0;
a = a + Math.imul(x, re) | 0;
r = r + Math.imul(I, ae) | 0;
n = (n = n + Math.imul(I, se) | 0) + Math.imul(E, ae) | 0;
a = a + Math.imul(E, se) | 0;
r = r + Math.imul(k, ce) | 0;
n = (n = n + Math.imul(k, fe) | 0) + Math.imul(M, ce) | 0;
a = a + Math.imul(M, fe) | 0;
r = r + Math.imul(_, ue) | 0;
n = (n = n + Math.imul(_, de) | 0) + Math.imul(w, ue) | 0;
a = a + Math.imul(w, de) | 0;
var Ee = (f + (r = r + Math.imul(m, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(m, be) | 0) + Math.imul(v, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(v, be) | 0) + (n >>> 13) | 0) + (Ee >>> 26) | 0;
Ee &= 67108863;
r = Math.imul(L, X);
n = (n = Math.imul(L, Z)) + Math.imul(U, X) | 0;
a = Math.imul(U, Z);
r = r + Math.imul(R, $) | 0;
n = (n = n + Math.imul(R, ee) | 0) + Math.imul(D, $) | 0;
a = a + Math.imul(D, ee) | 0;
r = r + Math.imul(N, ie) | 0;
n = (n = n + Math.imul(N, re) | 0) + Math.imul(T, ie) | 0;
a = a + Math.imul(T, re) | 0;
r = r + Math.imul(C, ae) | 0;
n = (n = n + Math.imul(C, se) | 0) + Math.imul(x, ae) | 0;
a = a + Math.imul(x, se) | 0;
r = r + Math.imul(I, ce) | 0;
n = (n = n + Math.imul(I, fe) | 0) + Math.imul(E, ce) | 0;
a = a + Math.imul(E, fe) | 0;
r = r + Math.imul(k, ue) | 0;
n = (n = n + Math.imul(k, de) | 0) + Math.imul(M, ue) | 0;
a = a + Math.imul(M, de) | 0;
var Pe = (f + (r = r + Math.imul(_, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(_, be) | 0) + Math.imul(w, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(w, be) | 0) + (n >>> 13) | 0) + (Pe >>> 26) | 0;
Pe &= 67108863;
r = Math.imul(L, $);
n = (n = Math.imul(L, ee)) + Math.imul(U, $) | 0;
a = Math.imul(U, ee);
r = r + Math.imul(R, ie) | 0;
n = (n = n + Math.imul(R, re) | 0) + Math.imul(D, ie) | 0;
a = a + Math.imul(D, re) | 0;
r = r + Math.imul(N, ae) | 0;
n = (n = n + Math.imul(N, se) | 0) + Math.imul(T, ae) | 0;
a = a + Math.imul(T, se) | 0;
r = r + Math.imul(C, ce) | 0;
n = (n = n + Math.imul(C, fe) | 0) + Math.imul(x, ce) | 0;
a = a + Math.imul(x, fe) | 0;
r = r + Math.imul(I, ue) | 0;
n = (n = n + Math.imul(I, de) | 0) + Math.imul(E, ue) | 0;
a = a + Math.imul(E, de) | 0;
var Ce = (f + (r = r + Math.imul(k, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(k, be) | 0) + Math.imul(M, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(M, be) | 0) + (n >>> 13) | 0) + (Ce >>> 26) | 0;
Ce &= 67108863;
r = Math.imul(L, ie);
n = (n = Math.imul(L, re)) + Math.imul(U, ie) | 0;
a = Math.imul(U, re);
r = r + Math.imul(R, ae) | 0;
n = (n = n + Math.imul(R, se) | 0) + Math.imul(D, ae) | 0;
a = a + Math.imul(D, se) | 0;
r = r + Math.imul(N, ce) | 0;
n = (n = n + Math.imul(N, fe) | 0) + Math.imul(T, ce) | 0;
a = a + Math.imul(T, fe) | 0;
r = r + Math.imul(C, ue) | 0;
n = (n = n + Math.imul(C, de) | 0) + Math.imul(x, ue) | 0;
a = a + Math.imul(x, de) | 0;
var xe = (f + (r = r + Math.imul(I, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(I, be) | 0) + Math.imul(E, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(E, be) | 0) + (n >>> 13) | 0) + (xe >>> 26) | 0;
xe &= 67108863;
r = Math.imul(L, ae);
n = (n = Math.imul(L, se)) + Math.imul(U, ae) | 0;
a = Math.imul(U, se);
r = r + Math.imul(R, ce) | 0;
n = (n = n + Math.imul(R, fe) | 0) + Math.imul(D, ce) | 0;
a = a + Math.imul(D, fe) | 0;
r = r + Math.imul(N, ue) | 0;
n = (n = n + Math.imul(N, de) | 0) + Math.imul(T, ue) | 0;
a = a + Math.imul(T, de) | 0;
var Oe = (f + (r = r + Math.imul(C, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(C, be) | 0) + Math.imul(x, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(x, be) | 0) + (n >>> 13) | 0) + (Oe >>> 26) | 0;
Oe &= 67108863;
r = Math.imul(L, ce);
n = (n = Math.imul(L, fe)) + Math.imul(U, ce) | 0;
a = Math.imul(U, fe);
r = r + Math.imul(R, ue) | 0;
n = (n = n + Math.imul(R, de) | 0) + Math.imul(D, ue) | 0;
a = a + Math.imul(D, de) | 0;
var Ne = (f + (r = r + Math.imul(N, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(N, be) | 0) + Math.imul(T, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(T, be) | 0) + (n >>> 13) | 0) + (Ne >>> 26) | 0;
Ne &= 67108863;
r = Math.imul(L, ue);
n = (n = Math.imul(L, de)) + Math.imul(U, ue) | 0;
a = Math.imul(U, de);
var Te = (f + (r = r + Math.imul(R, pe) | 0) | 0) + ((8191 & (n = (n = n + Math.imul(R, be) | 0) + Math.imul(D, pe) | 0)) << 13) | 0;
f = ((a = a + Math.imul(D, be) | 0) + (n >>> 13) | 0) + (Te >>> 26) | 0;
Te &= 67108863;
var je = (f + (r = Math.imul(L, pe)) | 0) + ((8191 & (n = (n = Math.imul(L, be)) + Math.imul(U, pe) | 0)) << 13) | 0;
f = ((a = Math.imul(U, be)) + (n >>> 13) | 0) + (je >>> 26) | 0;
je &= 67108863;
c[0] = ge;
c[1] = me;
c[2] = ve;
c[3] = ye;
c[4] = _e;
c[5] = we;
c[6] = Se;
c[7] = ke;
c[8] = Me;
c[9] = Ae;
c[10] = Ie;
c[11] = Ee;
c[12] = Pe;
c[13] = Ce;
c[14] = xe;
c[15] = Oe;
c[16] = Ne;
c[17] = Te;
c[18] = je;
if (0 !== f) {
c[19] = f;
i.length++;
}
return i;
};
Math.imul || (v = m);
function y(e, t, i) {
i.negative = t.negative ^ e.negative;
i.length = e.length + t.length;
for (var r = 0, n = 0, a = 0; a < i.length - 1; a++) {
var s = n;
n = 0;
for (var o = 67108863 & r, c = Math.min(a, t.length - 1), f = Math.max(0, a - e.length + 1); f <= c; f++) {
var h = a - f, u = (0 | e.words[h]) * (0 | t.words[f]), d = 67108863 & u;
o = 67108863 & (d = d + o | 0);
n += (s = (s = s + (u / 67108864 | 0) | 0) + (d >>> 26) | 0) >>> 26;
s &= 67108863;
}
i.words[a] = o;
r = s;
s = n;
}
0 !== r ? i.words[a] = r : i.length--;
return i._strip();
}
function _(e, t, i) {
return y(e, t, i);
}
a.prototype.mulTo = function(e, t) {
var i = this.length + e.length;
return 10 === this.length && 10 === e.length ? v(this, e, t) : i < 63 ? m(this, e, t) : i < 1024 ? y(this, e, t) : _(this, e, t);
};
function w(e, t) {
this.x = e;
this.y = t;
}
w.prototype.makeRBT = function(e) {
for (var t = new Array(e), i = a.prototype._countBits(e) - 1, r = 0; r < e; r++) t[r] = this.revBin(r, i, e);
return t;
};
w.prototype.revBin = function(e, t, i) {
if (0 === e || e === i - 1) return e;
for (var r = 0, n = 0; n < t; n++) {
r |= (1 & e) << t - n - 1;
e >>= 1;
}
return r;
};
w.prototype.permute = function(e, t, i, r, n, a) {
for (var s = 0; s < a; s++) {
r[s] = t[e[s]];
n[s] = i[e[s]];
}
};
w.prototype.transform = function(e, t, i, r, n, a) {
this.permute(a, e, t, i, r, n);
for (var s = 1; s < n; s <<= 1) for (var o = s << 1, c = Math.cos(2 * Math.PI / o), f = Math.sin(2 * Math.PI / o), h = 0; h < n; h += o) for (var u = c, d = f, l = 0; l < s; l++) {
var p = i[h + l], b = r[h + l], g = i[h + l + s], m = r[h + l + s], v = u * g - d * m;
m = u * m + d * g;
g = v;
i[h + l] = p + g;
r[h + l] = b + m;
i[h + l + s] = p - g;
r[h + l + s] = b - m;
if (l !== o) {
v = c * u - f * d;
d = c * d + f * u;
u = v;
}
}
};
w.prototype.guessLen13b = function(e, t) {
var i = 1 | Math.max(t, e), r = 1 & i, n = 0;
for (i = i / 2 | 0; i; i >>>= 1) n++;
return 1 << n + 1 + r;
};
w.prototype.conjugate = function(e, t, i) {
if (!(i <= 1)) for (var r = 0; r < i / 2; r++) {
var n = e[r];
e[r] = e[i - r - 1];
e[i - r - 1] = n;
n = t[r];
t[r] = -t[i - r - 1];
t[i - r - 1] = -n;
}
};
w.prototype.normalize13b = function(e, t) {
for (var i = 0, r = 0; r < t / 2; r++) {
var n = 8192 * Math.round(e[2 * r + 1] / t) + Math.round(e[2 * r] / t) + i;
e[r] = 67108863 & n;
i = n < 67108864 ? 0 : n / 67108864 | 0;
}
return e;
};
w.prototype.convert13b = function(e, t, i, n) {
for (var a = 0, s = 0; s < t; s++) {
a += 0 | e[s];
i[2 * s] = 8191 & a;
a >>>= 13;
i[2 * s + 1] = 8191 & a;
a >>>= 13;
}
for (s = 2 * t; s < n; ++s) i[s] = 0;
r(0 === a);
r(0 == (-8192 & a));
};
w.prototype.stub = function(e) {
for (var t = new Array(e), i = 0; i < e; i++) t[i] = 0;
return t;
};
w.prototype.mulp = function(e, t, i) {
var r = 2 * this.guessLen13b(e.length, t.length), n = this.makeRBT(r), a = this.stub(r), s = new Array(r), o = new Array(r), c = new Array(r), f = new Array(r), h = new Array(r), u = new Array(r), d = i.words;
d.length = r;
this.convert13b(e.words, e.length, s, r);
this.convert13b(t.words, t.length, f, r);
this.transform(s, a, o, c, r, n);
this.transform(f, a, h, u, r, n);
for (var l = 0; l < r; l++) {
var p = o[l] * h[l] - c[l] * u[l];
c[l] = o[l] * u[l] + c[l] * h[l];
o[l] = p;
}
this.conjugate(o, c, r);
this.transform(o, c, d, a, r, n);
this.conjugate(d, a, r);
this.normalize13b(d, r);
i.negative = e.negative ^ t.negative;
i.length = e.length + t.length;
return i._strip();
};
a.prototype.mul = function(e) {
var t = new a(null);
t.words = new Array(this.length + e.length);
return this.mulTo(e, t);
};
a.prototype.mulf = function(e) {
var t = new a(null);
t.words = new Array(this.length + e.length);
return _(this, e, t);
};
a.prototype.imul = function(e) {
return this.clone().mulTo(e, this);
};
a.prototype.imuln = function(e) {
var t = e < 0;
t && (e = -e);
r("number" == typeof e);
r(e < 67108864);
for (var i = 0, n = 0; n < this.length; n++) {
var a = (0 | this.words[n]) * e, s = (67108863 & a) + (67108863 & i);
i >>= 26;
i += a / 67108864 | 0;
i += s >>> 26;
this.words[n] = 67108863 & s;
}
if (0 !== i) {
this.words[n] = i;
this.length++;
}
return t ? this.ineg() : this;
};
a.prototype.muln = function(e) {
return this.clone().imuln(e);
};
a.prototype.sqr = function() {
return this.mul(this);
};
a.prototype.isqr = function() {
return this.imul(this.clone());
};
a.prototype.pow = function(e) {
var t = g(e);
if (0 === t.length) return new a(1);
for (var i = this, r = 0; r < t.length && 0 === t[r]; r++, i = i.sqr()) ;
if (++r < t.length) for (var n = i.sqr(); r < t.length; r++, n = n.sqr()) 0 !== t[r] && (i = i.mul(n));
return i;
};
a.prototype.iushln = function(e) {
r("number" == typeof e && e >= 0);
var t, i = e % 26, n = (e - i) / 26, a = 67108863 >>> 26 - i << 26 - i;
if (0 !== i) {
var s = 0;
for (t = 0; t < this.length; t++) {
var o = this.words[t] & a, c = (0 | this.words[t]) - o << i;
this.words[t] = c | s;
s = o >>> 26 - i;
}
if (s) {
this.words[t] = s;
this.length++;
}
}
if (0 !== n) {
for (t = this.length - 1; t >= 0; t--) this.words[t + n] = this.words[t];
for (t = 0; t < n; t++) this.words[t] = 0;
this.length += n;
}
return this._strip();
};
a.prototype.ishln = function(e) {
r(0 === this.negative);
return this.iushln(e);
};
a.prototype.iushrn = function(e, t, i) {
r("number" == typeof e && e >= 0);
var n;
n = t ? (t - t % 26) / 26 : 0;
var a = e % 26, s = Math.min((e - a) / 26, this.length), o = 67108863 ^ 67108863 >>> a << a, c = i;
n -= s;
n = Math.max(0, n);
if (c) {
for (var f = 0; f < s; f++) c.words[f] = this.words[f];
c.length = s;
}
if (0 === s) ; else if (this.length > s) {
this.length -= s;
for (f = 0; f < this.length; f++) this.words[f] = this.words[f + s];
} else {
this.words[0] = 0;
this.length = 1;
}
var h = 0;
for (f = this.length - 1; f >= 0 && (0 !== h || f >= n); f--) {
var u = 0 | this.words[f];
this.words[f] = h << 26 - a | u >>> a;
h = u & o;
}
c && 0 !== h && (c.words[c.length++] = h);
if (0 === this.length) {
this.words[0] = 0;
this.length = 1;
}
return this._strip();
};
a.prototype.ishrn = function(e, t, i) {
r(0 === this.negative);
return this.iushrn(e, t, i);
};
a.prototype.shln = function(e) {
return this.clone().ishln(e);
};
a.prototype.ushln = function(e) {
return this.clone().iushln(e);
};
a.prototype.shrn = function(e) {
return this.clone().ishrn(e);
};
a.prototype.ushrn = function(e) {
return this.clone().iushrn(e);
};
a.prototype.testn = function(e) {
r("number" == typeof e && e >= 0);
var t = e % 26, i = (e - t) / 26, n = 1 << t;
return !(this.length <= i || !(this.words[i] & n));
};
a.prototype.imaskn = function(e) {
r("number" == typeof e && e >= 0);
var t = e % 26, i = (e - t) / 26;
r(0 === this.negative, "imaskn works only with positive numbers");
if (this.length <= i) return this;
0 !== t && i++;
this.length = Math.min(i, this.length);
if (0 !== t) {
var n = 67108863 ^ 67108863 >>> t << t;
this.words[this.length - 1] &= n;
}
return this._strip();
};
a.prototype.maskn = function(e) {
return this.clone().imaskn(e);
};
a.prototype.iaddn = function(e) {
r("number" == typeof e);
r(e < 67108864);
if (e < 0) return this.isubn(-e);
if (0 !== this.negative) {
if (1 === this.length && (0 | this.words[0]) <= e) {
this.words[0] = e - (0 | this.words[0]);
this.negative = 0;
return this;
}
this.negative = 0;
this.isubn(e);
this.negative = 1;
return this;
}
return this._iaddn(e);
};
a.prototype._iaddn = function(e) {
this.words[0] += e;
for (var t = 0; t < this.length && this.words[t] >= 67108864; t++) {
this.words[t] -= 67108864;
t === this.length - 1 ? this.words[t + 1] = 1 : this.words[t + 1]++;
}
this.length = Math.max(this.length, t + 1);
return this;
};
a.prototype.isubn = function(e) {
r("number" == typeof e);
r(e < 67108864);
if (e < 0) return this.iaddn(-e);
if (0 !== this.negative) {
this.negative = 0;
this.iaddn(e);
this.negative = 1;
return this;
}
this.words[0] -= e;
if (1 === this.length && this.words[0] < 0) {
this.words[0] = -this.words[0];
this.negative = 1;
} else for (var t = 0; t < this.length && this.words[t] < 0; t++) {
this.words[t] += 67108864;
this.words[t + 1] -= 1;
}
return this._strip();
};
a.prototype.addn = function(e) {
return this.clone().iaddn(e);
};
a.prototype.subn = function(e) {
return this.clone().isubn(e);
};
a.prototype.iabs = function() {
this.negative = 0;
return this;
};
a.prototype.abs = function() {
return this.clone().iabs();
};
a.prototype._ishlnsubmul = function(e, t, i) {
var n, a, s = e.length + i;
this._expand(s);
var o = 0;
for (n = 0; n < e.length; n++) {
a = (0 | this.words[n + i]) + o;
var c = (0 | e.words[n]) * t;
o = ((a -= 67108863 & c) >> 26) - (c / 67108864 | 0);
this.words[n + i] = 67108863 & a;
}
for (;n < this.length - i; n++) {
o = (a = (0 | this.words[n + i]) + o) >> 26;
this.words[n + i] = 67108863 & a;
}
if (0 === o) return this._strip();
r(-1 === o);
o = 0;
for (n = 0; n < this.length; n++) {
o = (a = -(0 | this.words[n]) + o) >> 26;
this.words[n] = 67108863 & a;
}
this.negative = 1;
return this._strip();
};
a.prototype._wordDiv = function(e, t) {
var i = (this.length, e.length), r = this.clone(), n = e, s = 0 | n.words[n.length - 1];
if (0 != (i = 26 - this._countBits(s))) {
n = n.ushln(i);
r.iushln(i);
s = 0 | n.words[n.length - 1];
}
var o, c = r.length - n.length;
if ("mod" !== t) {
(o = new a(null)).length = c + 1;
o.words = new Array(o.length);
for (var f = 0; f < o.length; f++) o.words[f] = 0;
}
var h = r.clone()._ishlnsubmul(n, 1, c);
if (0 === h.negative) {
r = h;
o && (o.words[c] = 1);
}
for (var u = c - 1; u >= 0; u--) {
var d = 67108864 * (0 | r.words[n.length + u]) + (0 | r.words[n.length + u - 1]);
d = Math.min(d / s | 0, 67108863);
r._ishlnsubmul(n, d, u);
for (;0 !== r.negative; ) {
d--;
r.negative = 0;
r._ishlnsubmul(n, 1, u);
r.isZero() || (r.negative ^= 1);
}
o && (o.words[u] = d);
}
o && o._strip();
r._strip();
"div" !== t && 0 !== i && r.iushrn(i);
return {
div: o || null,
mod: r
};
};
a.prototype.divmod = function(e, t, i) {
r(!e.isZero());
if (this.isZero()) return {
div: new a(0),
mod: new a(0)
};
var n, s, o;
if (0 !== this.negative && 0 === e.negative) {
o = this.neg().divmod(e, t);
"mod" !== t && (n = o.div.neg());
if ("div" !== t) {
s = o.mod.neg();
i && 0 !== s.negative && s.iadd(e);
}
return {
div: n,
mod: s
};
}
if (0 === this.negative && 0 !== e.negative) {
o = this.divmod(e.neg(), t);
"mod" !== t && (n = o.div.neg());
return {
div: n,
mod: o.mod
};
}
if (0 != (this.negative & e.negative)) {
o = this.neg().divmod(e.neg(), t);
if ("div" !== t) {
s = o.mod.neg();
i && 0 !== s.negative && s.isub(e);
}
return {
div: o.div,
mod: s
};
}
return e.length > this.length || this.cmp(e) < 0 ? {
div: new a(0),
mod: this
} : 1 === e.length ? "div" === t ? {
div: this.divn(e.words[0]),
mod: null
} : "mod" === t ? {
div: null,
mod: new a(this.modrn(e.words[0]))
} : {
div: this.divn(e.words[0]),
mod: new a(this.modrn(e.words[0]))
} : this._wordDiv(e, t);
};
a.prototype.div = function(e) {
return this.divmod(e, "div", !1).div;
};
a.prototype.mod = function(e) {
return this.divmod(e, "mod", !1).mod;
};
a.prototype.umod = function(e) {
return this.divmod(e, "mod", !0).mod;
};
a.prototype.divRound = function(e) {
var t = this.divmod(e);
if (t.mod.isZero()) return t.div;
var i = 0 !== t.div.negative ? t.mod.isub(e) : t.mod, r = e.ushrn(1), n = e.andln(1), a = i.cmp(r);
return a < 0 || 1 === n && 0 === a ? t.div : 0 !== t.div.negative ? t.div.isubn(1) : t.div.iaddn(1);
};
a.prototype.modrn = function(e) {
var t = e < 0;
t && (e = -e);
r(e <= 67108863);
for (var i = (1 << 26) % e, n = 0, a = this.length - 1; a >= 0; a--) n = (i * n + (0 | this.words[a])) % e;
return t ? -n : n;
};
a.prototype.modn = function(e) {
return this.modrn(e);
};
a.prototype.idivn = function(e) {
var t = e < 0;
t && (e = -e);
r(e <= 67108863);
for (var i = 0, n = this.length - 1; n >= 0; n--) {
var a = (0 | this.words[n]) + 67108864 * i;
this.words[n] = a / e | 0;
i = a % e;
}
this._strip();
return t ? this.ineg() : this;
};
a.prototype.divn = function(e) {
return this.clone().idivn(e);
};
a.prototype.egcd = function(e) {
r(0 === e.negative);
r(!e.isZero());
var t = this, i = e.clone();
t = 0 !== t.negative ? t.umod(e) : t.clone();
for (var n = new a(1), s = new a(0), o = new a(0), c = new a(1), f = 0; t.isEven() && i.isEven(); ) {
t.iushrn(1);
i.iushrn(1);
++f;
}
for (var h = i.clone(), u = t.clone(); !t.isZero(); ) {
for (var d = 0, l = 1; 0 == (t.words[0] & l) && d < 26; ++d, l <<= 1) ;
if (d > 0) {
t.iushrn(d);
for (;d-- > 0; ) {
if (n.isOdd() || s.isOdd()) {
n.iadd(h);
s.isub(u);
}
n.iushrn(1);
s.iushrn(1);
}
}
for (var p = 0, b = 1; 0 == (i.words[0] & b) && p < 26; ++p, b <<= 1) ;
if (p > 0) {
i.iushrn(p);
for (;p-- > 0; ) {
if (o.isOdd() || c.isOdd()) {
o.iadd(h);
c.isub(u);
}
o.iushrn(1);
c.iushrn(1);
}
}
if (t.cmp(i) >= 0) {
t.isub(i);
n.isub(o);
s.isub(c);
} else {
i.isub(t);
o.isub(n);
c.isub(s);
}
}
return {
a: o,
b: c,
gcd: i.iushln(f)
};
};
a.prototype._invmp = function(e) {
r(0 === e.negative);
r(!e.isZero());
var t = this, i = e.clone();
t = 0 !== t.negative ? t.umod(e) : t.clone();
for (var n, s = new a(1), o = new a(0), c = i.clone(); t.cmpn(1) > 0 && i.cmpn(1) > 0; ) {
for (var f = 0, h = 1; 0 == (t.words[0] & h) && f < 26; ++f, h <<= 1) ;
if (f > 0) {
t.iushrn(f);
for (;f-- > 0; ) {
s.isOdd() && s.iadd(c);
s.iushrn(1);
}
}
for (var u = 0, d = 1; 0 == (i.words[0] & d) && u < 26; ++u, d <<= 1) ;
if (u > 0) {
i.iushrn(u);
for (;u-- > 0; ) {
o.isOdd() && o.iadd(c);
o.iushrn(1);
}
}
if (t.cmp(i) >= 0) {
t.isub(i);
s.isub(o);
} else {
i.isub(t);
o.isub(s);
}
}
(n = 0 === t.cmpn(1) ? s : o).cmpn(0) < 0 && n.iadd(e);
return n;
};
a.prototype.gcd = function(e) {
if (this.isZero()) return e.abs();
if (e.isZero()) return this.abs();
var t = this.clone(), i = e.clone();
t.negative = 0;
i.negative = 0;
for (var r = 0; t.isEven() && i.isEven(); r++) {
t.iushrn(1);
i.iushrn(1);
}
for (;;) {
for (;t.isEven(); ) t.iushrn(1);
for (;i.isEven(); ) i.iushrn(1);
var n = t.cmp(i);
if (n < 0) {
var a = t;
t = i;
i = a;
} else if (0 === n || 0 === i.cmpn(1)) break;
t.isub(i);
}
return i.iushln(r);
};
a.prototype.invm = function(e) {
return this.egcd(e).a.umod(e);
};
a.prototype.isEven = function() {
return 0 == (1 & this.words[0]);
};
a.prototype.isOdd = function() {
return 1 == (1 & this.words[0]);
};
a.prototype.andln = function(e) {
return this.words[0] & e;
};
a.prototype.bincn = function(e) {
r("number" == typeof e);
var t = e % 26, i = (e - t) / 26, n = 1 << t;
if (this.length <= i) {
this._expand(i + 1);
this.words[i] |= n;
return this;
}
for (var a = n, s = i; 0 !== a && s < this.length; s++) {
var o = 0 | this.words[s];
a = (o += a) >>> 26;
o &= 67108863;
this.words[s] = o;
}
if (0 !== a) {
this.words[s] = a;
this.length++;
}
return this;
};
a.prototype.isZero = function() {
return 1 === this.length && 0 === this.words[0];
};
a.prototype.cmpn = function(e) {
var t, i = e < 0;
if (0 !== this.negative && !i) return -1;
if (0 === this.negative && i) return 1;
this._strip();
if (this.length > 1) t = 1; else {
i && (e = -e);
r(e <= 67108863, "Number is too big");
var n = 0 | this.words[0];
t = n === e ? 0 : n < e ? -1 : 1;
}
return 0 !== this.negative ? 0 | -t : t;
};
a.prototype.cmp = function(e) {
if (0 !== this.negative && 0 === e.negative) return -1;
if (0 === this.negative && 0 !== e.negative) return 1;
var t = this.ucmp(e);
return 0 !== this.negative ? 0 | -t : t;
};
a.prototype.ucmp = function(e) {
if (this.length > e.length) return 1;
if (this.length < e.length) return -1;
for (var t = 0, i = this.length - 1; i >= 0; i--) {
var r = 0 | this.words[i], n = 0 | e.words[i];
if (r !== n) {
r < n ? t = -1 : r > n && (t = 1);
break;
}
}
return t;
};
a.prototype.gtn = function(e) {
return 1 === this.cmpn(e);
};
a.prototype.gt = function(e) {
return 1 === this.cmp(e);
};
a.prototype.gten = function(e) {
return this.cmpn(e) >= 0;
};
a.prototype.gte = function(e) {
return this.cmp(e) >= 0;
};
a.prototype.ltn = function(e) {
return -1 === this.cmpn(e);
};
a.prototype.lt = function(e) {
return -1 === this.cmp(e);
};
a.prototype.lten = function(e) {
return this.cmpn(e) <= 0;
};
a.prototype.lte = function(e) {
return this.cmp(e) <= 0;
};
a.prototype.eqn = function(e) {
return 0 === this.cmpn(e);
};
a.prototype.eq = function(e) {
return 0 === this.cmp(e);
};
a.red = function(e) {
return new P(e);
};
a.prototype.toRed = function(e) {
r(!this.red, "Already a number in reduction context");
r(0 === this.negative, "red works only with positives");
return e.convertTo(this)._forceRed(e);
};
a.prototype.fromRed = function() {
r(this.red, "fromRed works only with numbers in reduction context");
return this.red.convertFrom(this);
};
a.prototype._forceRed = function(e) {
this.red = e;
return this;
};
a.prototype.forceRed = function(e) {
r(!this.red, "Already a number in reduction context");
return this._forceRed(e);
};
a.prototype.redAdd = function(e) {
r(this.red, "redAdd works only with red numbers");
return this.red.add(this, e);
};
a.prototype.redIAdd = function(e) {
r(this.red, "redIAdd works only with red numbers");
return this.red.iadd(this, e);
};
a.prototype.redSub = function(e) {
r(this.red, "redSub works only with red numbers");
return this.red.sub(this, e);
};
a.prototype.redISub = function(e) {
r(this.red, "redISub works only with red numbers");
return this.red.isub(this, e);
};
a.prototype.redShl = function(e) {
r(this.red, "redShl works only with red numbers");
return this.red.shl(this, e);
};
a.prototype.redMul = function(e) {
r(this.red, "redMul works only with red numbers");
this.red._verify2(this, e);
return this.red.mul(this, e);
};
a.prototype.redIMul = function(e) {
r(this.red, "redMul works only with red numbers");
this.red._verify2(this, e);
return this.red.imul(this, e);
};
a.prototype.redSqr = function() {
r(this.red, "redSqr works only with red numbers");
this.red._verify1(this);
return this.red.sqr(this);
};
a.prototype.redISqr = function() {
r(this.red, "redISqr works only with red numbers");
this.red._verify1(this);
return this.red.isqr(this);
};
a.prototype.redSqrt = function() {
r(this.red, "redSqrt works only with red numbers");
this.red._verify1(this);
return this.red.sqrt(this);
};
a.prototype.redInvm = function() {
r(this.red, "redInvm works only with red numbers");
this.red._verify1(this);
return this.red.invm(this);
};
a.prototype.redNeg = function() {
r(this.red, "redNeg works only with red numbers");
this.red._verify1(this);
return this.red.neg(this);
};
a.prototype.redPow = function(e) {
r(this.red && !e.red, "redPow(normalNum)");
this.red._verify1(this);
return this.red.pow(this, e);
};
var S = {
k256: null,
p224: null,
p192: null,
p25519: null
};
function k(e, t) {
this.name = e;
this.p = new a(t, 16);
this.n = this.p.bitLength();
this.k = new a(1).iushln(this.n).isub(this.p);
this.tmp = this._tmp();
}
k.prototype._tmp = function() {
var e = new a(null);
e.words = new Array(Math.ceil(this.n / 13));
return e;
};
k.prototype.ireduce = function(e) {
var t, i = e;
do {
this.split(i, this.tmp);
t = (i = (i = this.imulK(i)).iadd(this.tmp)).bitLength();
} while (t > this.n);
var r = t < this.n ? -1 : i.ucmp(this.p);
if (0 === r) {
i.words[0] = 0;
i.length = 1;
} else r > 0 ? i.isub(this.p) : void 0 !== i.strip ? i.strip() : i._strip();
return i;
};
k.prototype.split = function(e, t) {
e.iushrn(this.n, 0, t);
};
k.prototype.imulK = function(e) {
return e.imul(this.k);
};
function M() {
k.call(this, "k256", "ffffffff ffffffff ffffffff ffffffff ffffffff ffffffff fffffffe fffffc2f");
}
n(M, k);
M.prototype.split = function(e, t) {
for (var i = Math.min(e.length, 9), r = 0; r < i; r++) t.words[r] = e.words[r];
t.length = i;
if (e.length <= 9) {
e.words[0] = 0;
e.length = 1;
} else {
var n = e.words[9];
t.words[t.length++] = 4194303 & n;
for (r = 10; r < e.length; r++) {
var a = 0 | e.words[r];
e.words[r - 10] = (4194303 & a) << 4 | n >>> 22;
n = a;
}
n >>>= 22;
e.words[r - 10] = n;
0 === n && e.length > 10 ? e.length -= 10 : e.length -= 9;
}
};
M.prototype.imulK = function(e) {
e.words[e.length] = 0;
e.words[e.length + 1] = 0;
e.length += 2;
for (var t = 0, i = 0; i < e.length; i++) {
var r = 0 | e.words[i];
t += 977 * r;
e.words[i] = 67108863 & t;
t = 64 * r + (t / 67108864 | 0);
}
if (0 === e.words[e.length - 1]) {
e.length--;
0 === e.words[e.length - 1] && e.length--;
}
return e;
};
function A() {
k.call(this, "p224", "ffffffff ffffffff ffffffff ffffffff 00000000 00000000 00000001");
}
n(A, k);
function I() {
k.call(this, "p192", "ffffffff ffffffff ffffffff fffffffe ffffffff ffffffff");
}
n(I, k);
function E() {
k.call(this, "25519", "7fffffffffffffff ffffffffffffffff ffffffffffffffff ffffffffffffffed");
}
n(E, k);
E.prototype.imulK = function(e) {
for (var t = 0, i = 0; i < e.length; i++) {
var r = 19 * (0 | e.words[i]) + t, n = 67108863 & r;
r >>>= 26;
e.words[i] = n;
t = r;
}
0 !== t && (e.words[e.length++] = t);
return e;
};
a._prime = function(e) {
if (S[e]) return S[e];
var t;
if ("k256" === e) t = new M(); else if ("p224" === e) t = new A(); else if ("p192" === e) t = new I(); else {
if ("p25519" !== e) throw new Error("Unknown prime " + e);
t = new E();
}
S[e] = t;
return t;
};
function P(e) {
if ("string" == typeof e) {
var t = a._prime(e);
this.m = t.p;
this.prime = t;
} else {
r(e.gtn(1), "modulus must be greater than 1");
this.m = e;
this.prime = null;
}
}
P.prototype._verify1 = function(e) {
r(0 === e.negative, "red works only with positives");
r(e.red, "red works only with red numbers");
};
P.prototype._verify2 = function(e, t) {
r(0 == (e.negative | t.negative), "red works only with positives");
r(e.red && e.red === t.red, "red works only with red numbers");
};
P.prototype.imod = function(e) {
if (this.prime) return this.prime.ireduce(e)._forceRed(this);
h(e, e.umod(this.m)._forceRed(this));
return e;
};
P.prototype.neg = function(e) {
return e.isZero() ? e.clone() : this.m.sub(e)._forceRed(this);
};
P.prototype.add = function(e, t) {
this._verify2(e, t);
var i = e.add(t);
i.cmp(this.m) >= 0 && i.isub(this.m);
return i._forceRed(this);
};
P.prototype.iadd = function(e, t) {
this._verify2(e, t);
var i = e.iadd(t);
i.cmp(this.m) >= 0 && i.isub(this.m);
return i;
};
P.prototype.sub = function(e, t) {
this._verify2(e, t);
var i = e.sub(t);
i.cmpn(0) < 0 && i.iadd(this.m);
return i._forceRed(this);
};
P.prototype.isub = function(e, t) {
this._verify2(e, t);
var i = e.isub(t);
i.cmpn(0) < 0 && i.iadd(this.m);
return i;
};
P.prototype.shl = function(e, t) {
this._verify1(e);
return this.imod(e.ushln(t));
};
P.prototype.imul = function(e, t) {
this._verify2(e, t);
return this.imod(e.imul(t));
};
P.prototype.mul = function(e, t) {
this._verify2(e, t);
return this.imod(e.mul(t));
};
P.prototype.isqr = function(e) {
return this.imul(e, e.clone());
};
P.prototype.sqr = function(e) {
return this.mul(e, e);
};
P.prototype.sqrt = function(e) {
if (e.isZero()) return e.clone();
var t = this.m.andln(3);
r(t % 2 == 1);
if (3 === t) {
var i = this.m.add(new a(1)).iushrn(2);
return this.pow(e, i);
}
for (var n = this.m.subn(1), s = 0; !n.isZero() && 0 === n.andln(1); ) {
s++;
n.iushrn(1);
}
r(!n.isZero());
var o = new a(1).toRed(this), c = o.redNeg(), f = this.m.subn(1).iushrn(1), h = this.m.bitLength();
h = new a(2 * h * h).toRed(this);
for (;0 !== this.pow(h, f).cmp(c); ) h.redIAdd(c);
for (var u = this.pow(h, n), d = this.pow(e, n.addn(1).iushrn(1)), l = this.pow(e, n), p = s; 0 !== l.cmp(o); ) {
for (var b = l, g = 0; 0 !== b.cmp(o); g++) b = b.redSqr();
r(g < p);
var m = this.pow(u, new a(1).iushln(p - g - 1));
d = d.redMul(m);
u = m.redSqr();
l = l.redMul(u);
p = g;
}
return d;
};
P.prototype.invm = function(e) {
var t = e._invmp(this.m);
if (0 !== t.negative) {
t.negative = 0;
return this.imod(t).redNeg();
}
return this.imod(t);
};
P.prototype.pow = function(e, t) {
if (t.isZero()) return new a(1).toRed(this);
if (0 === t.cmpn(1)) return e.clone();
var i = new Array(16);
i[0] = new a(1).toRed(this);
i[1] = e;
for (var r = 2; r < i.length; r++) i[r] = this.mul(i[r - 1], e);
var n = i[0], s = 0, o = 0, c = t.bitLength() % 26;
0 === c && (c = 26);
for (r = t.length - 1; r >= 0; r--) {
for (var f = t.words[r], h = c - 1; h >= 0; h--) {
var u = f >> h & 1;
n !== i[0] && (n = this.sqr(n));
if (0 !== u || 0 !== s) {
s <<= 1;
s |= u;
if (4 == ++o || 0 === r && 0 === h) {
n = this.mul(n, i[s]);
o = 0;
s = 0;
}
} else o = 0;
}
c = 26;
}
return n;
};
P.prototype.convertTo = function(e) {
var t = e.umod(this.m);
return t === e ? t.clone() : t;
};
P.prototype.convertFrom = function(e) {
var t = e.clone();
t.red = null;
return t;
};
a.mont = function(e) {
return new C(e);
};
function C(e) {
P.call(this, e);
this.shift = this.m.bitLength();
this.shift % 26 != 0 && (this.shift += 26 - this.shift % 26);
this.r = new a(1).iushln(this.shift);
this.r2 = this.imod(this.r.sqr());
this.rinv = this.r._invmp(this.m);
this.minv = this.rinv.mul(this.r).isubn(1).div(this.m);
this.minv = this.minv.umod(this.r);
this.minv = this.r.sub(this.minv);
}
n(C, P);
C.prototype.convertTo = function(e) {
return this.imod(e.ushln(this.shift));
};
C.prototype.convertFrom = function(e) {
var t = this.imod(e.mul(this.rinv));
t.red = null;
return t;
};
C.prototype.imul = function(e, t) {
if (e.isZero() || t.isZero()) {
e.words[0] = 0;
e.length = 1;
return e;
}
var i = e.imul(t), r = i.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m), n = i.isub(r).iushrn(this.shift), a = n;
n.cmp(this.m) >= 0 ? a = n.isub(this.m) : n.cmpn(0) < 0 && (a = n.iadd(this.m));
return a._forceRed(this);
};
C.prototype.mul = function(e, t) {
if (e.isZero() || t.isZero()) return new a(0)._forceRed(this);
var i = e.mul(t), r = i.maskn(this.shift).mul(this.minv).imaskn(this.shift).mul(this.m), n = i.isub(r).iushrn(this.shift), s = n;
n.cmp(this.m) >= 0 ? s = n.isub(this.m) : n.cmpn(0) < 0 && (s = n.iadd(this.m));
return s._forceRed(this);
};
C.prototype.invm = function(e) {
return this.imod(e._invmp(this.m).mul(this.r2))._forceRed(this);
};
})("undefined" == typeof t || t, this);
}, {
buffer: 19
} ],