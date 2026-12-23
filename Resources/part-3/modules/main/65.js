65: [ function(e, t, i) {
(function(t) {
"use strict";
var r = e("base64-js"), n = e("ieee754"), a = e("isarray");
i.Buffer = c;
i.SlowBuffer = function(e) {
+e != e && (e = 0);
return c.alloc(+e);
};
i.INSPECT_MAX_BYTES = 50;
c.TYPED_ARRAY_SUPPORT = void 0 !== t.TYPED_ARRAY_SUPPORT ? t.TYPED_ARRAY_SUPPORT : function() {
try {
var e = new Uint8Array(1);
e.__proto__ = {
__proto__: Uint8Array.prototype,
foo: function() {
return 42;
}
};
return 42 === e.foo() && "function" == typeof e.subarray && 0 === e.subarray(1, 1).byteLength;
} catch (e) {
return !1;
}
}();
i.kMaxLength = s();
function s() {
return c.TYPED_ARRAY_SUPPORT ? 2147483647 : 1073741823;
}
function o(e, t) {
if (s() < t) throw new RangeError("Invalid typed array length");
if (c.TYPED_ARRAY_SUPPORT) (e = new Uint8Array(t)).__proto__ = c.prototype; else {
null === e && (e = new c(t));
e.length = t;
}
return e;
}
function c(e, t, i) {
if (!(c.TYPED_ARRAY_SUPPORT || this instanceof c)) return new c(e, t, i);
if ("number" == typeof e) {
if ("string" == typeof t) throw new Error("If encoding is specified then the first argument must be a string");
return d(this, e);
}
return f(this, e, t, i);
}
c.poolSize = 8192;
c._augment = function(e) {
e.__proto__ = c.prototype;
return e;
};
function f(e, t, i, r) {
if ("number" == typeof t) throw new TypeError('"value" argument must not be a number');
return "undefined" != typeof ArrayBuffer && t instanceof ArrayBuffer ? b(e, t, i, r) : "string" == typeof t ? l(e, t, i) : g(e, t);
}
c.from = function(e, t, i) {
return f(null, e, t, i);
};
if (c.TYPED_ARRAY_SUPPORT) {
c.prototype.__proto__ = Uint8Array.prototype;
c.__proto__ = Uint8Array;
"undefined" != typeof Symbol && Symbol.species && c[Symbol.species] === c && Object.defineProperty(c, Symbol.species, {
value: null,
configurable: !0
});
}
function h(e) {
if ("number" != typeof e) throw new TypeError('"size" argument must be a number');
if (e < 0) throw new RangeError('"size" argument must not be negative');
}
function u(e, t, i, r) {
h(t);
return t <= 0 ? o(e, t) : void 0 !== i ? "string" == typeof r ? o(e, t).fill(i, r) : o(e, t).fill(i) : o(e, t);
}
c.alloc = function(e, t, i) {
return u(null, e, t, i);
};
function d(e, t) {
h(t);
e = o(e, t < 0 ? 0 : 0 | m(t));
if (!c.TYPED_ARRAY_SUPPORT) for (var i = 0; i < t; ++i) e[i] = 0;
return e;
}
c.allocUnsafe = function(e) {
return d(null, e);
};
c.allocUnsafeSlow = function(e) {
return d(null, e);
};
function l(e, t, i) {
"string" == typeof i && "" !== i || (i = "utf8");
if (!c.isEncoding(i)) throw new TypeError('"encoding" must be a valid string encoding');
var r = 0 | v(t, i), n = (e = o(e, r)).write(t, i);
n !== r && (e = e.slice(0, n));
return e;
}
function p(e, t) {
var i = t.length < 0 ? 0 : 0 | m(t.length);
e = o(e, i);
for (var r = 0; r < i; r += 1) e[r] = 255 & t[r];
return e;
}
function b(e, t, i, r) {
t.byteLength;
if (i < 0 || t.byteLength < i) throw new RangeError("'offset' is out of bounds");
if (t.byteLength < i + (r || 0)) throw new RangeError("'length' is out of bounds");
t = void 0 === i && void 0 === r ? new Uint8Array(t) : void 0 === r ? new Uint8Array(t, i) : new Uint8Array(t, i, r);
c.TYPED_ARRAY_SUPPORT ? (e = t).__proto__ = c.prototype : e = p(e, t);
return e;
}
function g(e, t) {
if (c.isBuffer(t)) {
var i = 0 | m(t.length);
if (0 === (e = o(e, i)).length) return e;
t.copy(e, 0, 0, i);
return e;
}
if (t) {
if ("undefined" != typeof ArrayBuffer && t.buffer instanceof ArrayBuffer || "length" in t) return "number" != typeof t.length || (r = t.length) != r ? o(e, 0) : p(e, t);
if ("Buffer" === t.type && a(t.data)) return p(e, t.data);
}
var r;
throw new TypeError("First argument must be a string, Buffer, ArrayBuffer, Array, or array-like object.");
}
function m(e) {
if (e >= s()) throw new RangeError("Attempt to allocate Buffer larger than maximum size: 0x" + s().toString(16) + " bytes");
return 0 | e;
}
c.isBuffer = function(e) {
return !(null == e || !e._isBuffer);
};
c.compare = function(e, t) {
if (!c.isBuffer(e) || !c.isBuffer(t)) throw new TypeError("Arguments must be Buffers");
if (e === t) return 0;
for (var i = e.length, r = t.length, n = 0, a = Math.min(i, r); n < a; ++n) if (e[n] !== t[n]) {
i = e[n];
r = t[n];
break;
}
return i < r ? -1 : r < i ? 1 : 0;
};
c.isEncoding = function(e) {
switch (String(e).toLowerCase()) {
case "hex":
case "utf8":
case "utf-8":
case "ascii":
case "latin1":
case "binary":
case "base64":
case "ucs2":
case "ucs-2":
case "utf16le":
case "utf-16le":
return !0;

default:
return !1;
}
};
c.concat = function(e, t) {
if (!a(e)) throw new TypeError('"list" argument must be an Array of Buffers');
if (0 === e.length) return c.alloc(0);
var i;
if (void 0 === t) {
t = 0;
for (i = 0; i < e.length; ++i) t += e[i].length;
}
var r = c.allocUnsafe(t), n = 0;
for (i = 0; i < e.length; ++i) {
var s = e[i];
if (!c.isBuffer(s)) throw new TypeError('"list" argument must be an Array of Buffers');
s.copy(r, n);
n += s.length;
}
return r;
};
function v(e, t) {
if (c.isBuffer(e)) return e.length;
if ("undefined" != typeof ArrayBuffer && "function" == typeof ArrayBuffer.isView && (ArrayBuffer.isView(e) || e instanceof ArrayBuffer)) return e.byteLength;
"string" != typeof e && (e = "" + e);
var i = e.length;
if (0 === i) return 0;
for (var r = !1; ;) switch (t) {
case "ascii":
case "latin1":
case "binary":
return i;

case "utf8":
case "utf-8":
case void 0:
return V(e).length;

case "ucs2":
case "ucs-2":
case "utf16le":
case "utf-16le":
return 2 * i;

case "hex":
return i >>> 1;

case "base64":
return X(e).length;

default:
if (r) return V(e).length;
t = ("" + t).toLowerCase();
r = !0;
}
}
c.byteLength = v;
function y(e, t, i) {
var r = !1;
(void 0 === t || t < 0) && (t = 0);
if (t > this.length) return "";
(void 0 === i || i > this.length) && (i = this.length);
if (i <= 0) return "";
if ((i >>>= 0) <= (t >>>= 0)) return "";
e || (e = "utf8");
for (;;) switch (e) {
case "hex":
return R(this, t, i);

case "utf8":
case "utf-8":
return x(this, t, i);

case "ascii":
return T(this, t, i);

case "latin1":
case "binary":
return j(this, t, i);

case "base64":
return C(this, t, i);

case "ucs2":
case "ucs-2":
case "utf16le":
case "utf-16le":
return D(this, t, i);

default:
if (r) throw new TypeError("Unknown encoding: " + e);
e = (e + "").toLowerCase();
r = !0;
}
}
c.prototype._isBuffer = !0;
function _(e, t, i) {
var r = e[t];
e[t] = e[i];
e[i] = r;
}
c.prototype.swap16 = function() {
var e = this.length;
if (e % 2 != 0) throw new RangeError("Buffer size must be a multiple of 16-bits");
for (var t = 0; t < e; t += 2) _(this, t, t + 1);
return this;
};
c.prototype.swap32 = function() {
var e = this.length;
if (e % 4 != 0) throw new RangeError("Buffer size must be a multiple of 32-bits");
for (var t = 0; t < e; t += 4) {
_(this, t, t + 3);
_(this, t + 1, t + 2);
}
return this;
};
c.prototype.swap64 = function() {
var e = this.length;
if (e % 8 != 0) throw new RangeError("Buffer size must be a multiple of 64-bits");
for (var t = 0; t < e; t += 8) {
_(this, t, t + 7);
_(this, t + 1, t + 6);
_(this, t + 2, t + 5);
_(this, t + 3, t + 4);
}
return this;
};
c.prototype.toString = function() {
var e = 0 | this.length;
return 0 === e ? "" : 0 === arguments.length ? x(this, 0, e) : y.apply(this, arguments);
};
c.prototype.equals = function(e) {
if (!c.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
return this === e || 0 === c.compare(this, e);
};
c.prototype.inspect = function() {
var e = "", t = i.INSPECT_MAX_BYTES;
if (this.length > 0) {
e = this.toString("hex", 0, t).match(/.{2}/g).join(" ");
this.length > t && (e += " ... ");
}
return "<Buffer " + e + ">";
};
c.prototype.compare = function(e, t, i, r, n) {
if (!c.isBuffer(e)) throw new TypeError("Argument must be a Buffer");
void 0 === t && (t = 0);
void 0 === i && (i = e ? e.length : 0);
void 0 === r && (r = 0);
void 0 === n && (n = this.length);
if (t < 0 || i > e.length || r < 0 || n > this.length) throw new RangeError("out of range index");
if (r >= n && t >= i) return 0;
if (r >= n) return -1;
if (t >= i) return 1;
if (this === e) return 0;
for (var a = (n >>>= 0) - (r >>>= 0), s = (i >>>= 0) - (t >>>= 0), o = Math.min(a, s), f = this.slice(r, n), h = e.slice(t, i), u = 0; u < o; ++u) if (f[u] !== h[u]) {
a = f[u];
s = h[u];
break;
}
return a < s ? -1 : s < a ? 1 : 0;
};
function w(e, t, i, r, n) {
if (0 === e.length) return -1;
if ("string" == typeof i) {
r = i;
i = 0;
} else i > 2147483647 ? i = 2147483647 : i < -2147483648 && (i = -2147483648);
i = +i;
isNaN(i) && (i = n ? 0 : e.length - 1);
i < 0 && (i = e.length + i);
if (i >= e.length) {
if (n) return -1;
i = e.length - 1;
} else if (i < 0) {
if (!n) return -1;
i = 0;
}
"string" == typeof t && (t = c.from(t, r));
if (c.isBuffer(t)) return 0 === t.length ? -1 : S(e, t, i, r, n);
if ("number" == typeof t) {
t &= 255;
return c.TYPED_ARRAY_SUPPORT && "function" == typeof Uint8Array.prototype.indexOf ? n ? Uint8Array.prototype.indexOf.call(e, t, i) : Uint8Array.prototype.lastIndexOf.call(e, t, i) : S(e, [ t ], i, r, n);
}
throw new TypeError("val must be string, number or Buffer");
}
function S(e, t, i, r, n) {
var a, s = 1, o = e.length, c = t.length;
if (void 0 !== r && ("ucs2" === (r = String(r).toLowerCase()) || "ucs-2" === r || "utf16le" === r || "utf-16le" === r)) {
if (e.length < 2 || t.length < 2) return -1;
s = 2;
o /= 2;
c /= 2;
i /= 2;
}
function f(e, t) {
return 1 === s ? e[t] : e.readUInt16BE(t * s);
}
if (n) {
var h = -1;
for (a = i; a < o; a++) if (f(e, a) === f(t, -1 === h ? 0 : a - h)) {
-1 === h && (h = a);
if (a - h + 1 === c) return h * s;
} else {
-1 !== h && (a -= a - h);
h = -1;
}
} else {
i + c > o && (i = o - c);
for (a = i; a >= 0; a--) {
for (var u = !0, d = 0; d < c; d++) if (f(e, a + d) !== f(t, d)) {
u = !1;
break;
}
if (u) return a;
}
}
return -1;
}
c.prototype.includes = function(e, t, i) {
return -1 !== this.indexOf(e, t, i);
};
c.prototype.indexOf = function(e, t, i) {
return w(this, e, t, i, !0);
};
c.prototype.lastIndexOf = function(e, t, i) {
return w(this, e, t, i, !1);
};
function k(e, t, i, r) {
i = Number(i) || 0;
var n = e.length - i;
r ? (r = Number(r)) > n && (r = n) : r = n;
var a = t.length;
if (a % 2 != 0) throw new TypeError("Invalid hex string");
r > a / 2 && (r = a / 2);
for (var s = 0; s < r; ++s) {
var o = parseInt(t.substr(2 * s, 2), 16);
if (isNaN(o)) return s;
e[i + s] = o;
}
return s;
}
function M(e, t, i, r) {
return Z(V(t, e.length - i), e, i, r);
}
function A(e, t, i, r) {
return Z(G(t), e, i, r);
}
function I(e, t, i, r) {
return A(e, t, i, r);
}
function E(e, t, i, r) {
return Z(X(t), e, i, r);
}
function P(e, t, i, r) {
return Z(Y(t, e.length - i), e, i, r);
}
c.prototype.write = function(e, t, i, r) {
if (void 0 === t) {
r = "utf8";
i = this.length;
t = 0;
} else if (void 0 === i && "string" == typeof t) {
r = t;
i = this.length;
t = 0;
} else {
if (!isFinite(t)) throw new Error("Buffer.write(string, encoding, offset[, length]) is no longer supported");
t |= 0;
if (isFinite(i)) {
i |= 0;
void 0 === r && (r = "utf8");
} else {
r = i;
i = void 0;
}
}
var n = this.length - t;
(void 0 === i || i > n) && (i = n);
if (e.length > 0 && (i < 0 || t < 0) || t > this.length) throw new RangeError("Attempt to write outside buffer bounds");
r || (r = "utf8");
for (var a = !1; ;) switch (r) {
case "hex":
return k(this, e, t, i);

case "utf8":
case "utf-8":
return M(this, e, t, i);

case "ascii":
return A(this, e, t, i);

case "latin1":
case "binary":
return I(this, e, t, i);

case "base64":
return E(this, e, t, i);

case "ucs2":
case "ucs-2":
case "utf16le":
case "utf-16le":
return P(this, e, t, i);

default:
if (a) throw new TypeError("Unknown encoding: " + r);
r = ("" + r).toLowerCase();
a = !0;
}
};
c.prototype.toJSON = function() {
return {
type: "Buffer",
data: Array.prototype.slice.call(this._arr || this, 0)
};
};
function C(e, t, i) {
return 0 === t && i === e.length ? r.fromByteArray(e) : r.fromByteArray(e.slice(t, i));
}
function x(e, t, i) {
i = Math.min(e.length, i);
for (var r = [], n = t; n < i; ) {
var a = e[n], s = null, o = a > 239 ? 4 : a > 223 ? 3 : a > 191 ? 2 : 1;
if (n + o <= i) {
var c, f, h, u;
switch (o) {
case 1:
a < 128 && (s = a);
break;

case 2:
128 == (192 & (c = e[n + 1])) && (u = (31 & a) << 6 | 63 & c) > 127 && (s = u);
break;

case 3:
c = e[n + 1];
f = e[n + 2];
128 == (192 & c) && 128 == (192 & f) && (u = (15 & a) << 12 | (63 & c) << 6 | 63 & f) > 2047 && (u < 55296 || u > 57343) && (s = u);
break;

case 4:
c = e[n + 1];
f = e[n + 2];
h = e[n + 3];
128 == (192 & c) && 128 == (192 & f) && 128 == (192 & h) && (u = (15 & a) << 18 | (63 & c) << 12 | (63 & f) << 6 | 63 & h) > 65535 && u < 1114112 && (s = u);
}
}
if (null === s) {
s = 65533;
o = 1;
} else if (s > 65535) {
s -= 65536;
r.push(s >>> 10 & 1023 | 55296);
s = 56320 | 1023 & s;
}
r.push(s);
n += o;
}
return N(r);
}
var O = 4096;
function N(e) {
var t = e.length;
if (t <= O) return String.fromCharCode.apply(String, e);
for (var i = "", r = 0; r < t; ) i += String.fromCharCode.apply(String, e.slice(r, r += O));
return i;
}
function T(e, t, i) {
var r = "";
i = Math.min(e.length, i);
for (var n = t; n < i; ++n) r += String.fromCharCode(127 & e[n]);
return r;
}
function j(e, t, i) {
var r = "";
i = Math.min(e.length, i);
for (var n = t; n < i; ++n) r += String.fromCharCode(e[n]);
return r;
}
function R(e, t, i) {
var r, n = e.length;
(!t || t < 0) && (t = 0);
(!i || i < 0 || i > n) && (i = n);
for (var a = "", s = t; s < i; ++s) a += (r = e[s]) < 16 ? "0" + r.toString(16) : r.toString(16);
return a;
}
function D(e, t, i) {
for (var r = e.slice(t, i), n = "", a = 0; a < r.length; a += 2) n += String.fromCharCode(r[a] + 256 * r[a + 1]);
return n;
}
c.prototype.slice = function(e, t) {
var i, r = this.length;
(e = ~~e) < 0 ? (e += r) < 0 && (e = 0) : e > r && (e = r);
(t = void 0 === t ? r : ~~t) < 0 ? (t += r) < 0 && (t = 0) : t > r && (t = r);
t < e && (t = e);
if (c.TYPED_ARRAY_SUPPORT) (i = this.subarray(e, t)).__proto__ = c.prototype; else {
var n = t - e;
i = new c(n, void 0);
for (var a = 0; a < n; ++a) i[a] = this[a + e];
}
return i;
};
function B(e, t, i) {
if (e % 1 != 0 || e < 0) throw new RangeError("offset is not uint");
if (e + t > i) throw new RangeError("Trying to access beyond buffer length");
}
c.prototype.readUIntLE = function(e, t, i) {
e |= 0;
t |= 0;
i || B(e, t, this.length);
for (var r = this[e], n = 1, a = 0; ++a < t && (n *= 256); ) r += this[e + a] * n;
return r;
};
c.prototype.readUIntBE = function(e, t, i) {
e |= 0;
t |= 0;
i || B(e, t, this.length);
for (var r = this[e + --t], n = 1; t > 0 && (n *= 256); ) r += this[e + --t] * n;
return r;
};
c.prototype.readUInt8 = function(e, t) {
t || B(e, 1, this.length);
return this[e];
};
c.prototype.readUInt16LE = function(e, t) {
t || B(e, 2, this.length);
return this[e] | this[e + 1] << 8;
};
c.prototype.readUInt16BE = function(e, t) {
t || B(e, 2, this.length);
return this[e] << 8 | this[e + 1];
};
c.prototype.readUInt32LE = function(e, t) {
t || B(e, 4, this.length);
return (this[e] | this[e + 1] << 8 | this[e + 2] << 16) + 16777216 * this[e + 3];
};
c.prototype.readUInt32BE = function(e, t) {
t || B(e, 4, this.length);
return 16777216 * this[e] + (this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3]);
};
c.prototype.readIntLE = function(e, t, i) {
e |= 0;
t |= 0;
i || B(e, t, this.length);
for (var r = this[e], n = 1, a = 0; ++a < t && (n *= 256); ) r += this[e + a] * n;
r >= (n *= 128) && (r -= Math.pow(2, 8 * t));
return r;
};
c.prototype.readIntBE = function(e, t, i) {
e |= 0;
t |= 0;
i || B(e, t, this.length);
for (var r = t, n = 1, a = this[e + --r]; r > 0 && (n *= 256); ) a += this[e + --r] * n;
a >= (n *= 128) && (a -= Math.pow(2, 8 * t));
return a;
};
c.prototype.readInt8 = function(e, t) {
t || B(e, 1, this.length);
return 128 & this[e] ? -1 * (255 - this[e] + 1) : this[e];
};
c.prototype.readInt16LE = function(e, t) {
t || B(e, 2, this.length);
var i = this[e] | this[e + 1] << 8;
return 32768 & i ? 4294901760 | i : i;
};
c.prototype.readInt16BE = function(e, t) {
t || B(e, 2, this.length);
var i = this[e + 1] | this[e] << 8;
return 32768 & i ? 4294901760 | i : i;
};
c.prototype.readInt32LE = function(e, t) {
t || B(e, 4, this.length);
return this[e] | this[e + 1] << 8 | this[e + 2] << 16 | this[e + 3] << 24;
};
c.prototype.readInt32BE = function(e, t) {
t || B(e, 4, this.length);
return this[e] << 24 | this[e + 1] << 16 | this[e + 2] << 8 | this[e + 3];
};
c.prototype.readFloatLE = function(e, t) {
t || B(e, 4, this.length);
return n.read(this, e, !0, 23, 4);
};
c.prototype.readFloatBE = function(e, t) {
t || B(e, 4, this.length);
return n.read(this, e, !1, 23, 4);
};
c.prototype.readDoubleLE = function(e, t) {
t || B(e, 8, this.length);
return n.read(this, e, !0, 52, 8);
};
c.prototype.readDoubleBE = function(e, t) {
t || B(e, 8, this.length);
return n.read(this, e, !1, 52, 8);
};
function L(e, t, i, r, n, a) {
if (!c.isBuffer(e)) throw new TypeError('"buffer" argument must be a Buffer instance');
if (t > n || t < a) throw new RangeError('"value" argument is out of bounds');
if (i + r > e.length) throw new RangeError("Index out of range");
}
c.prototype.writeUIntLE = function(e, t, i, r) {
e = +e;
t |= 0;
i |= 0;
r || L(this, e, t, i, Math.pow(2, 8 * i) - 1, 0);
var n = 1, a = 0;
this[t] = 255 & e;
for (;++a < i && (n *= 256); ) this[t + a] = e / n & 255;
return t + i;
};
c.prototype.writeUIntBE = function(e, t, i, r) {
e = +e;
t |= 0;
i |= 0;
r || L(this, e, t, i, Math.pow(2, 8 * i) - 1, 0);
var n = i - 1, a = 1;
this[t + n] = 255 & e;
for (;--n >= 0 && (a *= 256); ) this[t + n] = e / a & 255;
return t + i;
};
c.prototype.writeUInt8 = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 1, 255, 0);
c.TYPED_ARRAY_SUPPORT || (e = Math.floor(e));
this[t] = 255 & e;
return t + 1;
};
function U(e, t, i, r) {
t < 0 && (t = 65535 + t + 1);
for (var n = 0, a = Math.min(e.length - i, 2); n < a; ++n) e[i + n] = (t & 255 << 8 * (r ? n : 1 - n)) >>> 8 * (r ? n : 1 - n);
}
c.prototype.writeUInt16LE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 2, 65535, 0);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = 255 & e;
this[t + 1] = e >>> 8;
} else U(this, e, t, !0);
return t + 2;
};
c.prototype.writeUInt16BE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 2, 65535, 0);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = e >>> 8;
this[t + 1] = 255 & e;
} else U(this, e, t, !1);
return t + 2;
};
function q(e, t, i, r) {
t < 0 && (t = 4294967295 + t + 1);
for (var n = 0, a = Math.min(e.length - i, 4); n < a; ++n) e[i + n] = t >>> 8 * (r ? n : 3 - n) & 255;
}
c.prototype.writeUInt32LE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 4, 4294967295, 0);
if (c.TYPED_ARRAY_SUPPORT) {
this[t + 3] = e >>> 24;
this[t + 2] = e >>> 16;
this[t + 1] = e >>> 8;
this[t] = 255 & e;
} else q(this, e, t, !0);
return t + 4;
};
c.prototype.writeUInt32BE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 4, 4294967295, 0);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = e >>> 24;
this[t + 1] = e >>> 16;
this[t + 2] = e >>> 8;
this[t + 3] = 255 & e;
} else q(this, e, t, !1);
return t + 4;
};
c.prototype.writeIntLE = function(e, t, i, r) {
e = +e;
t |= 0;
if (!r) {
var n = Math.pow(2, 8 * i - 1);
L(this, e, t, i, n - 1, -n);
}
var a = 0, s = 1, o = 0;
this[t] = 255 & e;
for (;++a < i && (s *= 256); ) {
e < 0 && 0 === o && 0 !== this[t + a - 1] && (o = 1);
this[t + a] = (e / s >> 0) - o & 255;
}
return t + i;
};
c.prototype.writeIntBE = function(e, t, i, r) {
e = +e;
t |= 0;
if (!r) {
var n = Math.pow(2, 8 * i - 1);
L(this, e, t, i, n - 1, -n);
}
var a = i - 1, s = 1, o = 0;
this[t + a] = 255 & e;
for (;--a >= 0 && (s *= 256); ) {
e < 0 && 0 === o && 0 !== this[t + a + 1] && (o = 1);
this[t + a] = (e / s >> 0) - o & 255;
}
return t + i;
};
c.prototype.writeInt8 = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 1, 127, -128);
c.TYPED_ARRAY_SUPPORT || (e = Math.floor(e));
e < 0 && (e = 255 + e + 1);
this[t] = 255 & e;
return t + 1;
};
c.prototype.writeInt16LE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 2, 32767, -32768);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = 255 & e;
this[t + 1] = e >>> 8;
} else U(this, e, t, !0);
return t + 2;
};
c.prototype.writeInt16BE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 2, 32767, -32768);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = e >>> 8;
this[t + 1] = 255 & e;
} else U(this, e, t, !1);
return t + 2;
};
c.prototype.writeInt32LE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 4, 2147483647, -2147483648);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = 255 & e;
this[t + 1] = e >>> 8;
this[t + 2] = e >>> 16;
this[t + 3] = e >>> 24;
} else q(this, e, t, !0);
return t + 4;
};
c.prototype.writeInt32BE = function(e, t, i) {
e = +e;
t |= 0;
i || L(this, e, t, 4, 2147483647, -2147483648);
e < 0 && (e = 4294967295 + e + 1);
if (c.TYPED_ARRAY_SUPPORT) {
this[t] = e >>> 24;
this[t + 1] = e >>> 16;
this[t + 2] = e >>> 8;
this[t + 3] = 255 & e;
} else q(this, e, t, !1);
return t + 4;
};
function F(e, t, i, r) {
if (i + r > e.length) throw new RangeError("Index out of range");
if (i < 0) throw new RangeError("Index out of range");
}
function z(e, t, i, r, a) {
a || F(e, 0, i, 4);
n.write(e, t, i, r, 23, 4);
return i + 4;
}
c.prototype.writeFloatLE = function(e, t, i) {
return z(this, e, t, !0, i);
};
c.prototype.writeFloatBE = function(e, t, i) {
return z(this, e, t, !1, i);
};
function H(e, t, i, r, a) {
a || F(e, 0, i, 8);
n.write(e, t, i, r, 52, 8);
return i + 8;
}
c.prototype.writeDoubleLE = function(e, t, i) {
return H(this, e, t, !0, i);
};
c.prototype.writeDoubleBE = function(e, t, i) {
return H(this, e, t, !1, i);
};
c.prototype.copy = function(e, t, i, r) {
i || (i = 0);
r || 0 === r || (r = this.length);
t >= e.length && (t = e.length);
t || (t = 0);
r > 0 && r < i && (r = i);
if (r === i) return 0;
if (0 === e.length || 0 === this.length) return 0;
if (t < 0) throw new RangeError("targetStart out of bounds");
if (i < 0 || i >= this.length) throw new RangeError("sourceStart out of bounds");
if (r < 0) throw new RangeError("sourceEnd out of bounds");
r > this.length && (r = this.length);
e.length - t < r - i && (r = e.length - t + i);
var n, a = r - i;
if (this === e && i < t && t < r) for (n = a - 1; n >= 0; --n) e[n + t] = this[n + i]; else if (a < 1e3 || !c.TYPED_ARRAY_SUPPORT) for (n = 0; n < a; ++n) e[n + t] = this[n + i]; else Uint8Array.prototype.set.call(e, this.subarray(i, i + a), t);
return a;
};
c.prototype.fill = function(e, t, i, r) {
if ("string" == typeof e) {
if ("string" == typeof t) {
r = t;
t = 0;
i = this.length;
} else if ("string" == typeof i) {
r = i;
i = this.length;
}
if (1 === e.length) {
var n = e.charCodeAt(0);
n < 256 && (e = n);
}
if (void 0 !== r && "string" != typeof r) throw new TypeError("encoding must be a string");
if ("string" == typeof r && !c.isEncoding(r)) throw new TypeError("Unknown encoding: " + r);
} else "number" == typeof e && (e &= 255);
if (t < 0 || this.length < t || this.length < i) throw new RangeError("Out of range index");
if (i <= t) return this;
t >>>= 0;
i = void 0 === i ? this.length : i >>> 0;
e || (e = 0);
var a;
if ("number" == typeof e) for (a = t; a < i; ++a) this[a] = e; else {
var s = c.isBuffer(e) ? e : V(new c(e, r).toString()), o = s.length;
for (a = 0; a < i - t; ++a) this[a + t] = s[a % o];
}
return this;
};
var J = /[^+\/0-9A-Za-z-_]/g;
function K(e) {
if ((e = W(e).replace(J, "")).length < 2) return "";
for (;e.length % 4 != 0; ) e += "=";
return e;
}
function W(e) {
return e.trim ? e.trim() : e.replace(/^\s+|\s+$/g, "");
}
function V(e, t) {
t = t || Infinity;
for (var i, r = e.length, n = null, a = [], s = 0; s < r; ++s) {
if ((i = e.charCodeAt(s)) > 55295 && i < 57344) {
if (!n) {
if (i > 56319) {
(t -= 3) > -1 && a.push(239, 191, 189);
continue;
}
if (s + 1 === r) {
(t -= 3) > -1 && a.push(239, 191, 189);
continue;
}
n = i;
continue;
}
if (i < 56320) {
(t -= 3) > -1 && a.push(239, 191, 189);
n = i;
continue;
}
i = 65536 + (n - 55296 << 10 | i - 56320);
} else n && (t -= 3) > -1 && a.push(239, 191, 189);
n = null;
if (i < 128) {
if ((t -= 1) < 0) break;
a.push(i);
} else if (i < 2048) {
if ((t -= 2) < 0) break;
a.push(i >> 6 | 192, 63 & i | 128);
} else if (i < 65536) {
if ((t -= 3) < 0) break;
a.push(i >> 12 | 224, i >> 6 & 63 | 128, 63 & i | 128);
} else {
if (!(i < 1114112)) throw new Error("Invalid code point");
if ((t -= 4) < 0) break;
a.push(i >> 18 | 240, i >> 12 & 63 | 128, i >> 6 & 63 | 128, 63 & i | 128);
}
}
return a;
}
function G(e) {
for (var t = [], i = 0; i < e.length; ++i) t.push(255 & e.charCodeAt(i));
return t;
}
function Y(e, t) {
for (var i, r, n, a = [], s = 0; s < e.length && !((t -= 2) < 0); ++s) {
r = (i = e.charCodeAt(s)) >> 8;
n = i % 256;
a.push(n);
a.push(r);
}
return a;
}
function X(e) {
return r.toByteArray(K(e));
}
function Z(e, t, i, r) {
for (var n = 0; n < r && !(n + i >= t.length || n >= e.length); ++n) t[n + i] = e[n];
return n;
}
}).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
"base64-js": 16,
ieee754: 137,
isarray: 66
} ],