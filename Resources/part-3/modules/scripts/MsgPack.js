msgpack: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "66fd8txC5BEpqtyEaBfKgR9", "msgpack");
void 0, i = function() {
return function() {
var t = {
d: function(e, o) {
for (var i in o) t.o(o, i) && !t.o(e, i) && Object.defineProperty(e, i, {
enumerable: !0,
get: o[i]
});
},
o: function(t, e) {
return Object.prototype.hasOwnProperty.call(t, e);
},
r: function(t) {
"undefined" != typeof Symbol && Symbol.toStringTag && Object.defineProperty(t, Symbol.toStringTag, {
value: "Module"
});
Object.defineProperty(t, "__esModule", {
value: !0
});
}
}, e = {};
t.r(e);
t.d(e, {
DataViewIndexOutOfBoundsError: function() {
return $;
},
DecodeError: function() {
return I;
},
Decoder: function() {
return ot;
},
EXT_TIMESTAMP: function() {
return E;
},
Encoder: function() {
return x;
},
ExtData: function() {
return S;
},
ExtensionCodec: function() {
return P;
},
decode: function() {
return nt;
},
decodeArrayStream: function() {
return gt;
},
decodeAsync: function() {
return dt;
},
decodeMulti: function() {
return rt;
},
decodeMultiStream: function() {
return mt;
},
decodeStream: function() {
return yt;
},
decodeTimestampExtension: function() {
return R;
},
decodeTimestampToTimeSpec: function() {
return N;
},
encode: function() {
return H;
},
encodeDateToTimeSpec: function() {
return A;
},
encodeTimeSpecToTimestamp: function() {
return C;
},
encodeTimestampExtension: function() {
return k;
}
});
var o = 4294967295;
function i(t, e, o) {
var i = o / 4294967296, n = o;
t.setUint32(e, i);
t.setUint32(e + 4, n);
}
function n(t, e, o) {
var i = Math.floor(o / 4294967296), n = o;
t.setUint32(e, i);
t.setUint32(e + 4, n);
}
function r(t, e) {
return 4294967296 * t.getInt32(e) + t.getUint32(e + 4);
}
var a = function(t, e) {
var o = "function" == typeof Symbol && t[Symbol.iterator];
if (!o) return t;
var i, n, r = o.call(t), a = [];
try {
for (;(void 0 === e || e-- > 0) && !(i = r.next()).done; ) a.push(i.value);
} catch (t) {
n = {
error: t
};
} finally {
try {
i && !i.done && (o = r.return) && o.call(r);
} finally {
if (n) throw n.error;
}
}
return a;
}, s = function(t, e) {
for (var o = 0, i = e.length, n = t.length; o < i; o++, n++) t[n] = e[o];
return t;
}, l = "undefined" != typeof TextEncoder && "undefined" != typeof TextDecoder;
function c(t) {
for (var e = t.length, o = 0, i = 0; i < e; ) {
var n = t.charCodeAt(i++);
if (0 != (4294967168 & n)) if (0 == (4294965248 & n)) o += 2; else {
if (n >= 55296 && n <= 56319 && i < e) {
var r = t.charCodeAt(i);
if (56320 == (64512 & r)) {
++i;
n = ((1023 & n) << 10) + (1023 & r) + 65536;
}
}
o += 0 == (4294901760 & n) ? 3 : 4;
} else o++;
}
return o;
}
function p(t, e, o) {
for (var i = t.length, n = o, r = 0; r < i; ) {
var a = t.charCodeAt(r++);
if (0 != (4294967168 & a)) {
if (0 == (4294965248 & a)) e[n++] = a >> 6 & 31 | 192; else {
if (a >= 55296 && a <= 56319 && r < i) {
var s = t.charCodeAt(r);
if (56320 == (64512 & s)) {
++r;
a = ((1023 & a) << 10) + (1023 & s) + 65536;
}
}
if (0 == (4294901760 & a)) {
e[n++] = a >> 12 & 15 | 224;
e[n++] = a >> 6 & 63 | 128;
} else {
e[n++] = a >> 18 & 7 | 240;
e[n++] = a >> 12 & 63 | 128;
e[n++] = a >> 6 & 63 | 128;
}
}
e[n++] = 63 & a | 128;
} else e[n++] = a;
}
}
var h = l ? new TextEncoder() : void 0, u = l ? 0 : o, f = (null == h ? void 0 : h.encodeInto) ? function(t, e, o) {
h.encodeInto(t, e.subarray(o));
} : function(t, e, o) {
e.set(h.encode(t), o);
}, d = 4096;
function g(t, e, o) {
for (var i = e, n = i + o, r = [], l = ""; i < n; ) {
var c = t[i++];
if (0 == (128 & c)) r.push(c); else if (192 == (224 & c)) {
var p = 63 & t[i++];
r.push((31 & c) << 6 | p);
} else if (224 == (240 & c)) {
p = 63 & t[i++];
var h = 63 & t[i++];
r.push((31 & c) << 12 | p << 6 | h);
} else if (240 == (248 & c)) {
var u = (7 & c) << 18 | (p = 63 & t[i++]) << 12 | (h = 63 & t[i++]) << 6 | 63 & t[i++];
if (u > 65535) {
u -= 65536;
r.push(u >>> 10 & 1023 | 55296);
u = 56320 | 1023 & u;
}
r.push(u);
} else r.push(c);
if (r.length >= d) {
l += String.fromCharCode.apply(String, s([], a(r)));
r.length = 0;
}
}
r.length > 0 && (l += String.fromCharCode.apply(String, s([], a(r))));
return l;
}
var m = l ? new TextDecoder() : null, y = l ? 0 : o;
function v(t, e, o) {
var i = t.subarray(e, e + o);
return m.decode(i);
}
var _, S = function(t, e) {
this.type = t;
this.data = e;
}, M = (_ = function(t, e) {
return (_ = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
if ("function" != typeof e && null !== e) throw new TypeError("Class extends value " + String(e) + " is not a constructor or null");
_(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), I = function(t) {
M(e, t);
function e(o) {
var i = t.call(this, o) || this, n = Object.create(e.prototype);
Object.setPrototypeOf(i, n);
Object.defineProperty(i, "name", {
configurable: !0,
enumerable: !1,
value: e.name
});
return i;
}
return e;
}(Error), E = -1, T = 4294967295, b = 17179869183;
function C(t) {
var e, o = t.sec, i = t.nsec;
if (o >= 0 && i >= 0 && o <= b) {
if (0 === i && o <= T) {
var r = new Uint8Array(4);
(e = new DataView(r.buffer)).setUint32(0, o);
return r;
}
var a = o / 4294967296, s = 4294967295 & o;
r = new Uint8Array(8);
(e = new DataView(r.buffer)).setUint32(0, i << 2 | 3 & a);
e.setUint32(4, s);
return r;
}
r = new Uint8Array(12);
(e = new DataView(r.buffer)).setUint32(0, i);
n(e, 4, o);
return r;
}
function A(t) {
var e = t.getTime(), o = Math.floor(e / 1e3), i = 1e6 * (e - 1e3 * o), n = Math.floor(i / 1e9);
return {
sec: o + n,
nsec: i - 1e9 * n
};
}
function k(t) {
return t instanceof Date ? C(A(t)) : null;
}
function N(t) {
var e = new DataView(t.buffer, t.byteOffset, t.byteLength);
switch (t.byteLength) {
case 4:
return {
sec: e.getUint32(0),
nsec: 0
};

case 8:
var o = e.getUint32(0);
return {
sec: 4294967296 * (3 & o) + e.getUint32(4),
nsec: o >>> 2
};

case 12:
return {
sec: r(e, 4),
nsec: e.getUint32(0)
};

default:
throw new I("Unrecognized data size for timestamp (expected 4, 8, or 12): " + t.length);
}
}
function R(t) {
var e = N(t);
return new Date(1e3 * e.sec + e.nsec / 1e6);
}
var D = {
type: E,
encode: k,
decode: R
}, P = function() {
function t() {
this.builtInEncoders = [];
this.builtInDecoders = [];
this.encoders = [];
this.decoders = [];
this.register(D);
}
t.prototype.register = function(t) {
var e = t.type, o = t.encode, i = t.decode;
if (e >= 0) {
this.encoders[e] = o;
this.decoders[e] = i;
} else {
var n = 1 + e;
this.builtInEncoders[n] = o;
this.builtInDecoders[n] = i;
}
};
t.prototype.tryToEncode = function(t, e) {
for (var o = 0; o < this.builtInEncoders.length; o++) if (null != (i = this.builtInEncoders[o]) && null != (n = i(t, e))) return new S(-1 - o, n);
for (o = 0; o < this.encoders.length; o++) {
var i;
if (null != (i = this.encoders[o])) {
var n;
if (null != (n = i(t, e))) return new S(o, n);
}
}
return t instanceof S ? t : null;
};
t.prototype.decode = function(t, e, o) {
var i = e < 0 ? this.builtInDecoders[-1 - e] : this.decoders[e];
return i ? i(t, e, o) : new S(e, t);
};
t.defaultCodec = new t();
return t;
}();
function O(t) {
return t instanceof Uint8Array ? t : ArrayBuffer.isView(t) ? new Uint8Array(t.buffer, t.byteOffset, t.byteLength) : t instanceof ArrayBuffer ? new Uint8Array(t) : Uint8Array.from(t);
}
function B(t) {
if (t instanceof ArrayBuffer) return new DataView(t);
var e = O(t);
return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
var w = function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, o = e && t[e], i = 0;
if (o) return o.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && i >= t.length && (t = void 0);
return {
value: t && t[i++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, L = 100, U = 2048, x = function() {
function t(t, e, o, i, n, r, a, s) {
void 0 === t && (t = P.defaultCodec);
void 0 === e && (e = void 0);
void 0 === o && (o = L);
void 0 === i && (i = U);
void 0 === n && (n = !1);
void 0 === r && (r = !1);
void 0 === a && (a = !1);
void 0 === s && (s = !1);
this.extensionCodec = t;
this.context = e;
this.maxDepth = o;
this.initialBufferSize = i;
this.sortKeys = n;
this.forceFloat32 = r;
this.ignoreUndefined = a;
this.forceIntegerToFloat = s;
this.pos = 0;
this.view = new DataView(new ArrayBuffer(this.initialBufferSize));
this.bytes = new Uint8Array(this.view.buffer);
}
t.prototype.getUint8Array = function() {
return this.bytes.subarray(0, this.pos);
};
t.prototype.reinitializeState = function() {
this.pos = 0;
};
t.prototype.encode = function(t) {
this.reinitializeState();
this.doEncode(t, 1);
return this.getUint8Array();
};
t.prototype.doEncode = function(t, e) {
if (e > this.maxDepth) throw new Error("Too deep objects in depth " + e);
null == t ? this.encodeNil() : "boolean" == typeof t ? this.encodeBoolean(t) : "number" == typeof t ? this.encodeNumber(t) : "string" == typeof t ? this.encodeString(t) : this.encodeObject(t, e);
};
t.prototype.ensureBufferSizeToWrite = function(t) {
var e = this.pos + t;
this.view.byteLength < e && this.resizeBuffer(2 * e);
};
t.prototype.resizeBuffer = function(t) {
var e = new ArrayBuffer(t), o = new Uint8Array(e), i = new DataView(e);
o.set(this.bytes);
this.view = i;
this.bytes = o;
};
t.prototype.encodeNil = function() {
this.writeU8(192);
};
t.prototype.encodeBoolean = function(t) {
!1 === t ? this.writeU8(194) : this.writeU8(195);
};
t.prototype.encodeNumber = function(t) {
if (Number.isSafeInteger(t) && !this.forceIntegerToFloat) if (t >= 0) if (t < 128) this.writeU8(t); else if (t < 256) {
this.writeU8(204);
this.writeU8(t);
} else if (t < 65536) {
this.writeU8(205);
this.writeU16(t);
} else if (t < 4294967296) {
this.writeU8(206);
this.writeU32(t);
} else {
this.writeU8(207);
this.writeU64(t);
} else if (t >= -32) this.writeU8(224 | t + 32); else if (t >= -128) {
this.writeU8(208);
this.writeI8(t);
} else if (t >= -32768) {
this.writeU8(209);
this.writeI16(t);
} else if (t >= -2147483648) {
this.writeU8(210);
this.writeI32(t);
} else {
this.writeU8(211);
this.writeI64(t);
} else if (this.forceFloat32) {
this.writeU8(202);
this.writeF32(t);
} else {
this.writeU8(203);
this.writeF64(t);
}
};
t.prototype.writeStringHeader = function(t) {
if (t < 32) this.writeU8(160 + t); else if (t < 256) {
this.writeU8(217);
this.writeU8(t);
} else if (t < 65536) {
this.writeU8(218);
this.writeU16(t);
} else {
if (!(t < 4294967296)) throw new Error("Too long string: " + t + " bytes in UTF-8");
this.writeU8(219);
this.writeU32(t);
}
};
t.prototype.encodeString = function(t) {
if (t.length > u) {
var e = c(t);
this.ensureBufferSizeToWrite(5 + e);
this.writeStringHeader(e);
f(t, this.bytes, this.pos);
this.pos += e;
} else {
e = c(t);
this.ensureBufferSizeToWrite(5 + e);
this.writeStringHeader(e);
p(t, this.bytes, this.pos);
this.pos += e;
}
};
t.prototype.encodeObject = function(t, e) {
var o = this.extensionCodec.tryToEncode(t, this.context);
if (null != o) this.encodeExtension(o); else if (Array.isArray(t)) this.encodeArray(t, e); else if (ArrayBuffer.isView(t)) this.encodeBinary(t); else {
if ("object" != typeof t) throw new Error("Unrecognized object: " + Object.prototype.toString.apply(t));
this.encodeMap(t, e);
}
};
t.prototype.encodeBinary = function(t) {
var e = t.byteLength;
if (e < 256) {
this.writeU8(196);
this.writeU8(e);
} else if (e < 65536) {
this.writeU8(197);
this.writeU16(e);
} else {
if (!(e < 4294967296)) throw new Error("Too large binary: " + e);
this.writeU8(198);
this.writeU32(e);
}
var o = O(t);
this.writeU8a(o);
};
t.prototype.encodeArray = function(t, e) {
var o, i, n = t.length;
if (n < 16) this.writeU8(144 + n); else if (n < 65536) {
this.writeU8(220);
this.writeU16(n);
} else {
if (!(n < 4294967296)) throw new Error("Too large array: " + n);
this.writeU8(221);
this.writeU32(n);
}
try {
for (var r = w(t), a = r.next(); !a.done; a = r.next()) {
var s = a.value;
this.doEncode(s, e + 1);
}
} catch (t) {
o = {
error: t
};
} finally {
try {
a && !a.done && (i = r.return) && i.call(r);
} finally {
if (o) throw o.error;
}
}
};
t.prototype.countWithoutUndefined = function(t, e) {
var o, i, n = 0;
try {
for (var r = w(e), a = r.next(); !a.done; a = r.next()) void 0 !== t[a.value] && n++;
} catch (t) {
o = {
error: t
};
} finally {
try {
a && !a.done && (i = r.return) && i.call(r);
} finally {
if (o) throw o.error;
}
}
return n;
};
t.prototype.encodeMap = function(t, e) {
var o, i, n = Object.keys(t);
this.sortKeys && n.sort();
var r = this.ignoreUndefined ? this.countWithoutUndefined(t, n) : n.length;
if (r < 16) this.writeU8(128 + r); else if (r < 65536) {
this.writeU8(222);
this.writeU16(r);
} else {
if (!(r < 4294967296)) throw new Error("Too large map object: " + r);
this.writeU8(223);
this.writeU32(r);
}
try {
for (var a = w(n), s = a.next(); !s.done; s = a.next()) {
var l = s.value, c = t[l];
if (!this.ignoreUndefined || void 0 !== c) {
this.encodeString(l);
this.doEncode(c, e + 1);
}
}
} catch (t) {
o = {
error: t
};
} finally {
try {
s && !s.done && (i = a.return) && i.call(a);
} finally {
if (o) throw o.error;
}
}
};
t.prototype.encodeExtension = function(t) {
var e = t.data.length;
if (1 === e) this.writeU8(212); else if (2 === e) this.writeU8(213); else if (4 === e) this.writeU8(214); else if (8 === e) this.writeU8(215); else if (16 === e) this.writeU8(216); else if (e < 256) {
this.writeU8(199);
this.writeU8(e);
} else if (e < 65536) {
this.writeU8(200);
this.writeU16(e);
} else {
if (!(e < 4294967296)) throw new Error("Too large extension object: " + e);
this.writeU8(201);
this.writeU32(e);
}
this.writeI8(t.type);
this.writeU8a(t.data);
};
t.prototype.writeU8 = function(t) {
this.ensureBufferSizeToWrite(1);
this.view.setUint8(this.pos, t);
this.pos++;
};
t.prototype.writeU8a = function(t) {
var e = t.length;
this.ensureBufferSizeToWrite(e);
this.bytes.set(t, this.pos);
this.pos += e;
};
t.prototype.writeI8 = function(t) {
this.ensureBufferSizeToWrite(1);
this.view.setInt8(this.pos, t);
this.pos++;
};
t.prototype.writeU16 = function(t) {
this.ensureBufferSizeToWrite(2);
this.view.setUint16(this.pos, t);
this.pos += 2;
};
t.prototype.writeI16 = function(t) {
this.ensureBufferSizeToWrite(2);
this.view.setInt16(this.pos, t);
this.pos += 2;
};
t.prototype.writeU32 = function(t) {
this.ensureBufferSizeToWrite(4);
this.view.setUint32(this.pos, t);
this.pos += 4;
};
t.prototype.writeI32 = function(t) {
this.ensureBufferSizeToWrite(4);
this.view.setInt32(this.pos, t);
this.pos += 4;
};
t.prototype.writeF32 = function(t) {
this.ensureBufferSizeToWrite(4);
this.view.setFloat32(this.pos, t);
this.pos += 4;
};
t.prototype.writeF64 = function(t) {
this.ensureBufferSizeToWrite(8);
this.view.setFloat64(this.pos, t);
this.pos += 8;
};
t.prototype.writeU64 = function(t) {
this.ensureBufferSizeToWrite(8);
i(this.view, this.pos, t);
this.pos += 8;
};
t.prototype.writeI64 = function(t) {
this.ensureBufferSizeToWrite(8);
n(this.view, this.pos, t);
this.pos += 8;
};
return t;
}(), F = {};
function H(t, e) {
void 0 === e && (e = F);
return new x(e.extensionCodec, e.context, e.maxDepth, e.initialBufferSize, e.sortKeys, e.forceFloat32, e.ignoreUndefined, e.forceIntegerToFloat).encode(t);
}
function j(t) {
return (t < 0 ? "-" : "") + "0x" + Math.abs(t).toString(16).padStart(2, "0");
}
var G = function(t) {
var e = "function" == typeof Symbol && Symbol.iterator, o = e && t[e], i = 0;
if (o) return o.call(t);
if (t && "number" == typeof t.length) return {
next: function() {
t && i >= t.length && (t = void 0);
return {
value: t && t[i++],
done: !t
};
}
};
throw new TypeError(e ? "Object is not iterable." : "Symbol.iterator is not defined.");
}, q = 16, V = 16, W = function() {
function t(t, e) {
void 0 === t && (t = q);
void 0 === e && (e = V);
this.maxKeyLength = t;
this.maxLengthPerKey = e;
this.hit = 0;
this.miss = 0;
this.caches = [];
for (var o = 0; o < this.maxKeyLength; o++) this.caches.push([]);
}
t.prototype.canBeCached = function(t) {
return t > 0 && t <= this.maxKeyLength;
};
t.prototype.find = function(t, e, o) {
var i, n, r = this.caches[o - 1];
try {
t: for (var a = G(r), s = a.next(); !s.done; s = a.next()) {
for (var l = s.value, c = l.bytes, p = 0; p < o; p++) if (c[p] !== t[e + p]) continue t;
return l.str;
}
} catch (t) {
i = {
error: t
};
} finally {
try {
s && !s.done && (n = a.return) && n.call(a);
} finally {
if (i) throw i.error;
}
}
return null;
};
t.prototype.store = function(t, e) {
var o = this.caches[t.length - 1], i = {
bytes: t,
str: e
};
o.length >= this.maxLengthPerKey ? o[Math.random() * o.length | 0] = i : o.push(i);
};
t.prototype.decode = function(t, e, o) {
var i = this.find(t, e, o);
if (null != i) {
this.hit++;
return i;
}
this.miss++;
var n = g(t, e, o), r = Uint8Array.prototype.slice.call(t, e, e + o);
this.store(r, n);
return n;
};
return t;
}(), K = function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
}, Y = function(t) {
if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
var e, o = t[Symbol.asyncIterator];
return o ? o.call(t) : (t = "function" == typeof __values ? __values(t) : t[Symbol.iterator](), 
e = {}, i("next"), i("throw"), i("return"), e[Symbol.asyncIterator] = function() {
return this;
}, e);
function i(o) {
e[o] = t[o] && function(e) {
return new Promise(function(i, r) {
n(i, r, (e = t[o](e)).done, e.value);
});
};
}
function n(t, e, o, i) {
Promise.resolve(i).then(function(e) {
t({
value: e,
done: o
});
}, e);
}
}, Q = function(t) {
return this instanceof Q ? (this.v = t, this) : new Q(t);
}, J = function(t, e, o) {
if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
var i, n = o.apply(t, e || []), r = [];
return i = {}, a("next"), a("throw"), a("return"), i[Symbol.asyncIterator] = function() {
return this;
}, i;
function a(t) {
n[t] && (i[t] = function(e) {
return new Promise(function(o, i) {
r.push([ t, e, o, i ]) > 1 || s(t, e);
});
});
}
function s(t, e) {
try {
(o = n[t](e)).value instanceof Q ? Promise.resolve(o.value.v).then(l, c) : p(r[0][2], o);
} catch (t) {
p(r[0][3], t);
}
var o;
}
function l(t) {
s("next", t);
}
function c(t) {
s("throw", t);
}
function p(t, e) {
(t(e), r.shift(), r.length) && s(r[0][0], r[0][1]);
}
}, z = -1, X = new DataView(new ArrayBuffer(0)), Z = new Uint8Array(X.buffer), $ = function() {
try {
X.getInt8(0);
} catch (t) {
return t.constructor;
}
throw new Error("never reached");
}(), tt = new $("Insufficient data"), et = new W(), ot = function() {
function t(t, e, i, n, r, a, s, l) {
void 0 === t && (t = P.defaultCodec);
void 0 === e && (e = void 0);
void 0 === i && (i = o);
void 0 === n && (n = o);
void 0 === r && (r = o);
void 0 === a && (a = o);
void 0 === s && (s = o);
void 0 === l && (l = et);
this.extensionCodec = t;
this.context = e;
this.maxStrLength = i;
this.maxBinLength = n;
this.maxArrayLength = r;
this.maxMapLength = a;
this.maxExtLength = s;
this.keyDecoder = l;
this.totalPos = 0;
this.pos = 0;
this.view = X;
this.bytes = Z;
this.headByte = z;
this.stack = [];
}
t.prototype.reinitializeState = function() {
this.totalPos = 0;
this.headByte = z;
this.stack.length = 0;
};
t.prototype.setBuffer = function(t) {
this.bytes = O(t);
this.view = B(this.bytes);
this.pos = 0;
};
t.prototype.appendBuffer = function(t) {
if (this.headByte !== z || this.hasRemaining(1)) {
var e = this.bytes.subarray(this.pos), o = O(t), i = new Uint8Array(e.length + o.length);
i.set(e);
i.set(o, e.length);
this.setBuffer(i);
} else this.setBuffer(t);
};
t.prototype.hasRemaining = function(t) {
return this.view.byteLength - this.pos >= t;
};
t.prototype.createExtraByteError = function(t) {
var e = this.view, o = this.pos;
return new RangeError("Extra " + (e.byteLength - o) + " of " + e.byteLength + " byte(s) found at buffer[" + t + "]");
};
t.prototype.decode = function(t) {
this.reinitializeState();
this.setBuffer(t);
var e = this.doDecodeSync();
if (this.hasRemaining(1)) throw this.createExtraByteError(this.pos);
return e;
};
t.prototype.decodeMulti = function(t) {
return K(this, function(e) {
switch (e.label) {
case 0:
this.reinitializeState();
this.setBuffer(t);
e.label = 1;

case 1:
return this.hasRemaining(1) ? [ 4, this.doDecodeSync() ] : [ 3, 3 ];

case 2:
e.sent();
return [ 3, 1 ];

case 3:
return [ 2 ];
}
});
};
t.prototype.decodeAsync = function(t) {
var e, o, i, n, r, a, s, l;
return r = this, a = void 0, l = function() {
var r, a, s, l, c, p, h, u;
return K(this, function(f) {
switch (f.label) {
case 0:
r = !1;
f.label = 1;

case 1:
f.trys.push([ 1, 6, 7, 12 ]);
e = Y(t);
f.label = 2;

case 2:
return [ 4, e.next() ];

case 3:
if (!(o = f.sent(), !o.done)) return [ 3, 5 ];
s = o.value;
if (r) throw this.createExtraByteError(this.totalPos);
this.appendBuffer(s);
try {
a = this.doDecodeSync();
r = !0;
} catch (t) {
if (!(t instanceof $)) throw t;
}
this.totalPos += this.pos;
f.label = 4;

case 4:
return [ 3, 2 ];

case 5:
return [ 3, 12 ];

case 6:
l = f.sent();
i = {
error: l
};
return [ 3, 12 ];

case 7:
f.trys.push([ 7, , 10, 11 ]);
return o && !o.done && (n = e.return) ? [ 4, n.call(e) ] : [ 3, 9 ];

case 8:
f.sent();
f.label = 9;

case 9:
return [ 3, 11 ];

case 10:
if (i) throw i.error;
return [ 7 ];

case 11:
return [ 7 ];

case 12:
if (r) {
if (this.hasRemaining(1)) throw this.createExtraByteError(this.totalPos);
return [ 2, a ];
}
p = (c = this).headByte, h = c.pos, u = c.totalPos;
throw new RangeError("Insufficient data in parsing " + j(p) + " at " + u + " (" + h + " in the current buffer)");
}
});
}, new ((s = void 0) || (s = Promise))(function(t, e) {
function o(t) {
try {
n(l.next(t));
} catch (t) {
e(t);
}
}
function i(t) {
try {
n(l.throw(t));
} catch (t) {
e(t);
}
}
function n(e) {
e.done ? t(e.value) : (n = e.value, n instanceof s ? n : new s(function(t) {
t(n);
})).then(o, i);
var n;
}
n((l = l.apply(r, a || [])).next());
});
};
t.prototype.decodeArrayStream = function(t) {
return this.decodeMultiAsync(t, !0);
};
t.prototype.decodeStream = function(t) {
return this.decodeMultiAsync(t, !1);
};
t.prototype.decodeMultiAsync = function(t, e) {
return J(this, arguments, function() {
var o, i, n, r, a, s, l, c, p;
return K(this, function(h) {
switch (h.label) {
case 0:
o = e;
i = -1;
h.label = 1;

case 1:
h.trys.push([ 1, 13, 14, 19 ]);
n = Y(t);
h.label = 2;

case 2:
return [ 4, Q(n.next()) ];

case 3:
if (!(r = h.sent(), !r.done)) return [ 3, 12 ];
a = r.value;
if (e && 0 === i) throw this.createExtraByteError(this.totalPos);
this.appendBuffer(a);
if (o) {
i = this.readArraySize();
o = !1;
this.complete();
}
h.label = 4;

case 4:
h.trys.push([ 4, 9, , 10 ]);
h.label = 5;

case 5:
return [ 4, Q(this.doDecodeSync()) ];

case 6:
return [ 4, h.sent() ];

case 7:
h.sent();
return 0 == --i ? [ 3, 8 ] : [ 3, 5 ];

case 8:
return [ 3, 10 ];

case 9:
if (!((s = h.sent()) instanceof $)) throw s;
return [ 3, 10 ];

case 10:
this.totalPos += this.pos;
h.label = 11;

case 11:
return [ 3, 2 ];

case 12:
return [ 3, 19 ];

case 13:
l = h.sent();
c = {
error: l
};
return [ 3, 19 ];

case 14:
h.trys.push([ 14, , 17, 18 ]);
return r && !r.done && (p = n.return) ? [ 4, Q(p.call(n)) ] : [ 3, 16 ];

case 15:
h.sent();
h.label = 16;

case 16:
return [ 3, 18 ];

case 17:
if (c) throw c.error;
return [ 7 ];

case 18:
return [ 7 ];

case 19:
return [ 2 ];
}
});
});
};
t.prototype.doDecodeSync = function() {
t: for (;;) {
var t = this.readHeadByte(), e = void 0;
if (t >= 224) e = t - 256; else if (t < 192) if (t < 128) e = t; else if (t < 144) {
if (0 != (i = t - 128)) {
this.pushMapState(i);
this.complete();
continue t;
}
e = {};
} else if (t < 160) {
if (0 != (i = t - 144)) {
this.pushArrayState(i);
this.complete();
continue t;
}
e = [];
} else {
var o = t - 160;
e = this.decodeUtf8String(o, 0);
} else if (192 === t) e = null; else if (194 === t) e = !1; else if (195 === t) e = !0; else if (202 === t) e = this.readF32(); else if (203 === t) e = this.readF64(); else if (204 === t) e = this.readU8(); else if (205 === t) e = this.readU16(); else if (206 === t) e = this.readU32(); else if (207 === t) e = this.readU64(); else if (208 === t) e = this.readI8(); else if (209 === t) e = this.readI16(); else if (210 === t) e = this.readI32(); else if (211 === t) e = this.readI64(); else if (217 === t) {
o = this.lookU8();
e = this.decodeUtf8String(o, 1);
} else if (218 === t) {
o = this.lookU16();
e = this.decodeUtf8String(o, 2);
} else if (219 === t) {
o = this.lookU32();
e = this.decodeUtf8String(o, 4);
} else if (220 === t) {
if (0 !== (i = this.readU16())) {
this.pushArrayState(i);
this.complete();
continue t;
}
e = [];
} else if (221 === t) {
if (0 !== (i = this.readU32())) {
this.pushArrayState(i);
this.complete();
continue t;
}
e = [];
} else if (222 === t) {
if (0 !== (i = this.readU16())) {
this.pushMapState(i);
this.complete();
continue t;
}
e = {};
} else if (223 === t) {
if (0 !== (i = this.readU32())) {
this.pushMapState(i);
this.complete();
continue t;
}
e = {};
} else if (196 === t) {
var i = this.lookU8();
e = this.decodeBinary(i, 1);
} else if (197 === t) {
i = this.lookU16();
e = this.decodeBinary(i, 2);
} else if (198 === t) {
i = this.lookU32();
e = this.decodeBinary(i, 4);
} else if (212 === t) e = this.decodeExtension(1, 0); else if (213 === t) e = this.decodeExtension(2, 0); else if (214 === t) e = this.decodeExtension(4, 0); else if (215 === t) e = this.decodeExtension(8, 0); else if (216 === t) e = this.decodeExtension(16, 0); else if (199 === t) {
i = this.lookU8();
e = this.decodeExtension(i, 1);
} else if (200 === t) {
i = this.lookU16();
e = this.decodeExtension(i, 2);
} else {
if (201 !== t) throw new I("Unrecognized type byte: " + j(t));
i = this.lookU32();
e = this.decodeExtension(i, 4);
}
this.complete();
for (var n = this.stack; n.length > 0; ) {
var r = n[n.length - 1];
if (0 === r.type) {
r.array[r.position] = e;
r.position++;
if (r.position !== r.size) continue t;
n.pop();
e = r.array;
} else {
if (1 === r.type) {
if (!(a = e, void 0, s = typeof a, "string" === s || "number" === s)) throw new I("The type of key must be string or number but " + typeof e);
if ("__proto__" === e) throw new I("The key __proto__ is not allowed");
r.key = e;
r.type = 2;
continue t;
}
r.map[r.key] = e;
r.readCount++;
if (r.readCount !== r.size) {
r.key = null;
r.type = 1;
continue t;
}
n.pop();
e = r.map;
}
}
return e;
}
var a, s;
};
t.prototype.readHeadByte = function() {
this.headByte === z && (this.headByte = this.readU8());
return this.headByte;
};
t.prototype.complete = function() {
this.headByte = z;
};
t.prototype.readArraySize = function() {
var t = this.readHeadByte();
switch (t) {
case 220:
return this.readU16();

case 221:
return this.readU32();

default:
if (t < 160) return t - 144;
throw new I("Unrecognized array type byte: " + j(t));
}
};
t.prototype.pushMapState = function(t) {
if (t > this.maxMapLength) throw new I("Max length exceeded: map length (" + t + ") > maxMapLengthLength (" + this.maxMapLength + ")");
this.stack.push({
type: 1,
size: t,
key: null,
readCount: 0,
map: {}
});
};
t.prototype.pushArrayState = function(t) {
if (t > this.maxArrayLength) throw new I("Max length exceeded: array length (" + t + ") > maxArrayLength (" + this.maxArrayLength + ")");
this.stack.push({
type: 0,
size: t,
array: new Array(t),
position: 0
});
};
t.prototype.decodeUtf8String = function(t, e) {
var o;
if (t > this.maxStrLength) throw new I("Max length exceeded: UTF-8 byte length (" + t + ") > maxStrLength (" + this.maxStrLength + ")");
if (this.bytes.byteLength < this.pos + e + t) throw tt;
var i, n = this.pos + e;
i = this.stateIsMapKey() && (null === (o = this.keyDecoder) || void 0 === o ? void 0 : o.canBeCached(t)) ? this.keyDecoder.decode(this.bytes, n, t) : t > y ? v(this.bytes, n, t) : g(this.bytes, n, t);
this.pos += e + t;
return i;
};
t.prototype.stateIsMapKey = function() {
return this.stack.length > 0 && 1 === this.stack[this.stack.length - 1].type;
};
t.prototype.decodeBinary = function(t, e) {
if (t > this.maxBinLength) throw new I("Max length exceeded: bin length (" + t + ") > maxBinLength (" + this.maxBinLength + ")");
if (!this.hasRemaining(t + e)) throw tt;
var o = this.pos + e, i = this.bytes.subarray(o, o + t);
this.pos += e + t;
return i;
};
t.prototype.decodeExtension = function(t, e) {
if (t > this.maxExtLength) throw new I("Max length exceeded: ext length (" + t + ") > maxExtLength (" + this.maxExtLength + ")");
var o = this.view.getInt8(this.pos + e), i = this.decodeBinary(t, e + 1);
return this.extensionCodec.decode(i, o, this.context);
};
t.prototype.lookU8 = function() {
return this.view.getUint8(this.pos);
};
t.prototype.lookU16 = function() {
return this.view.getUint16(this.pos);
};
t.prototype.lookU32 = function() {
return this.view.getUint32(this.pos);
};
t.prototype.readU8 = function() {
var t = this.view.getUint8(this.pos);
this.pos++;
return t;
};
t.prototype.readI8 = function() {
var t = this.view.getInt8(this.pos);
this.pos++;
return t;
};
t.prototype.readU16 = function() {
var t = this.view.getUint16(this.pos);
this.pos += 2;
return t;
};
t.prototype.readI16 = function() {
var t = this.view.getInt16(this.pos);
this.pos += 2;
return t;
};
t.prototype.readU32 = function() {
var t = this.view.getUint32(this.pos);
this.pos += 4;
return t;
};
t.prototype.readI32 = function() {
var t = this.view.getInt32(this.pos);
this.pos += 4;
return t;
};
t.prototype.readU64 = function() {
var t, e, o = (t = this.view, e = this.pos, 4294967296 * t.getUint32(e) + t.getUint32(e + 4));
this.pos += 8;
return o;
};
t.prototype.readI64 = function() {
var t = r(this.view, this.pos);
this.pos += 8;
return t;
};
t.prototype.readF32 = function() {
var t = this.view.getFloat32(this.pos);
this.pos += 4;
return t;
};
t.prototype.readF64 = function() {
var t = this.view.getFloat64(this.pos);
this.pos += 8;
return t;
};
return t;
}(), it = {};
function nt(t, e) {
void 0 === e && (e = it);
return new ot(e.extensionCodec, e.context, e.maxStrLength, e.maxBinLength, e.maxArrayLength, e.maxMapLength, e.maxExtLength).decode(t);
}
function rt(t, e) {
void 0 === e && (e = it);
return new ot(e.extensionCodec, e.context, e.maxStrLength, e.maxBinLength, e.maxArrayLength, e.maxMapLength, e.maxExtLength).decodeMulti(t);
}
var at = function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
}, st = function(t) {
return this instanceof st ? (this.v = t, this) : new st(t);
}, lt = function(t, e, o) {
if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
var i, n = o.apply(t, e || []), r = [];
return i = {}, a("next"), a("throw"), a("return"), i[Symbol.asyncIterator] = function() {
return this;
}, i;
function a(t) {
n[t] && (i[t] = function(e) {
return new Promise(function(o, i) {
r.push([ t, e, o, i ]) > 1 || s(t, e);
});
});
}
function s(t, e) {
try {
(o = n[t](e)).value instanceof st ? Promise.resolve(o.value.v).then(l, c) : p(r[0][2], o);
} catch (t) {
p(r[0][3], t);
}
var o;
}
function l(t) {
s("next", t);
}
function c(t) {
s("throw", t);
}
function p(t, e) {
(t(e), r.shift(), r.length) && s(r[0][0], r[0][1]);
}
};
function ct(t) {
if (null == t) throw new Error("Assertion Failure: value must not be null nor undefined");
}
function pt(t) {
return lt(this, arguments, function() {
var e, o, i, n;
return at(this, function(r) {
switch (r.label) {
case 0:
e = t.getReader();
r.label = 1;

case 1:
r.trys.push([ 1, , 9, 10 ]);
r.label = 2;

case 2:
return [ 4, st(e.read()) ];

case 3:
o = r.sent(), i = o.done, n = o.value;
return i ? [ 4, st(void 0) ] : [ 3, 5 ];

case 4:
return [ 2, r.sent() ];

case 5:
ct(n);
return [ 4, st(n) ];

case 6:
return [ 4, r.sent() ];

case 7:
r.sent();
return [ 3, 2 ];

case 8:
return [ 3, 10 ];

case 9:
e.releaseLock();
return [ 7 ];

case 10:
return [ 2 ];
}
});
});
}
function ht(t) {
return null != t[Symbol.asyncIterator] ? t : pt(t);
}
var ut = function(t, e, o, i) {
return new (o || (o = Promise))(function(n, r) {
function a(t) {
try {
l(i.next(t));
} catch (t) {
r(t);
}
}
function s(t) {
try {
l(i.throw(t));
} catch (t) {
r(t);
}
}
function l(t) {
t.done ? n(t.value) : (e = t.value, e instanceof o ? e : new o(function(t) {
t(e);
})).then(a, s);
var e;
}
l((i = i.apply(t, e || [])).next());
});
}, ft = function(t, e) {
var o, i, n, r, a = {
label: 0,
sent: function() {
if (1 & n[0]) throw n[1];
return n[1];
},
trys: [],
ops: []
};
return r = {
next: s(0),
throw: s(1),
return: s(2)
}, "function" == typeof Symbol && (r[Symbol.iterator] = function() {
return this;
}), r;
function s(t) {
return function(e) {
return l([ t, e ]);
};
}
function l(r) {
if (o) throw new TypeError("Generator is already executing.");
for (;a; ) try {
if (o = 1, i && (n = 2 & r[0] ? i.return : r[0] ? i.throw || ((n = i.return) && n.call(i), 
0) : i.next) && !(n = n.call(i, r[1])).done) return n;
(i = 0, n) && (r = [ 2 & r[0], n.value ]);
switch (r[0]) {
case 0:
case 1:
n = r;
break;

case 4:
a.label++;
return {
value: r[1],
done: !1
};

case 5:
a.label++;
i = r[1];
r = [ 0 ];
continue;

case 7:
r = a.ops.pop();
a.trys.pop();
continue;

default:
if (!(n = a.trys, n = n.length > 0 && n[n.length - 1]) && (6 === r[0] || 2 === r[0])) {
a = 0;
continue;
}
if (3 === r[0] && (!n || r[1] > n[0] && r[1] < n[3])) {
a.label = r[1];
break;
}
if (6 === r[0] && a.label < n[1]) {
a.label = n[1];
n = r;
break;
}
if (n && a.label < n[2]) {
a.label = n[2];
a.ops.push(r);
break;
}
n[2] && a.ops.pop();
a.trys.pop();
continue;
}
r = e.call(t, a);
} catch (t) {
r = [ 6, t ];
i = 0;
} finally {
o = n = 0;
}
if (5 & r[0]) throw r[1];
return {
value: r[0] ? r[1] : void 0,
done: !0
};
}
};
function dt(t, e) {
void 0 === e && (e = it);
return ut(this, void 0, void 0, function() {
var o;
return ft(this, function() {
o = ht(t);
return [ 2, new ot(e.extensionCodec, e.context, e.maxStrLength, e.maxBinLength, e.maxArrayLength, e.maxMapLength, e.maxExtLength).decodeAsync(o) ];
});
});
}
function gt(t, e) {
void 0 === e && (e = it);
var o = ht(t);
return new ot(e.extensionCodec, e.context, e.maxStrLength, e.maxBinLength, e.maxArrayLength, e.maxMapLength, e.maxExtLength).decodeArrayStream(o);
}
function mt(t, e) {
void 0 === e && (e = it);
var o = ht(t);
return new ot(e.extensionCodec, e.context, e.maxStrLength, e.maxBinLength, e.maxArrayLength, e.maxMapLength, e.maxExtLength).decodeStream(o);
}
function yt(t, e) {
void 0 === e && (e = it);
return mt(t, e);
}
return e;
}();
}, "object" == typeof o && "object" == typeof e ? e.exports = i() : "function" == typeof define && define.amd ? define([], i) : "object" == typeof o ? o.MessagePack = i() : (void 0).MessagePack = i();
var i;
cc._RF.pop();
}, {} ],