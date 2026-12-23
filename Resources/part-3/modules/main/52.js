52: [ function(e, t) {
(function(i, r) {
"use strict";
t.exports = I;
function n(e) {
var t = this;
this.next = null;
this.entry = null;
this.finish = function() {
H(t, e);
};
}
var a;
I.WritableState = A;
var s = {
deprecate: e("util-deprecate")
}, o = e("./internal/streams/stream"), c = e("buffer").Buffer, f = r.Uint8Array || function() {};
function h(e) {
return c.from(e);
}
var u, d = e("./internal/streams/destroy"), l = e("./internal/streams/state").getHighWaterMark, p = e("../errors").codes, b = p.ERR_INVALID_ARG_TYPE, g = p.ERR_METHOD_NOT_IMPLEMENTED, m = p.ERR_MULTIPLE_CALLBACK, v = p.ERR_STREAM_CANNOT_PIPE, y = p.ERR_STREAM_DESTROYED, _ = p.ERR_STREAM_NULL_VALUES, w = p.ERR_STREAM_WRITE_AFTER_END, S = p.ERR_UNKNOWN_ENCODING, k = d.errorOrDestroy;
e("inherits")(I, o);
function M() {}
function A(t, i, r) {
a = a || e("./_stream_duplex");
t = t || {};
"boolean" != typeof r && (r = i instanceof a);
this.objectMode = !!t.objectMode;
r && (this.objectMode = this.objectMode || !!t.writableObjectMode);
this.highWaterMark = l(this, t, "writableHighWaterMark", r);
this.finalCalled = !1;
this.needDrain = !1;
this.ending = !1;
this.ended = !1;
this.finished = !1;
this.destroyed = !1;
var s = !1 === t.decodeStrings;
this.decodeStrings = !s;
this.defaultEncoding = t.defaultEncoding || "utf8";
this.length = 0;
this.writing = !1;
this.corked = 0;
this.sync = !0;
this.bufferProcessing = !1;
this.onwrite = function(e) {
j(i, e);
};
this.writecb = null;
this.writelen = 0;
this.bufferedRequest = null;
this.lastBufferedRequest = null;
this.pendingcb = 0;
this.prefinished = !1;
this.errorEmitted = !1;
this.emitClose = !1 !== t.emitClose;
this.autoDestroy = !!t.autoDestroy;
this.bufferedRequestCount = 0;
this.corkedRequestsFree = new n(this);
}
A.prototype.getBuffer = function() {
for (var e = this.bufferedRequest, t = []; e; ) {
t.push(e);
e = e.next;
}
return t;
};
(function() {
try {
Object.defineProperty(A.prototype, "buffer", {
get: s.deprecate(function() {
return this.getBuffer();
}, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
});
} catch (e) {}
})();
if ("function" == typeof Symbol && Symbol.hasInstance && "function" == typeof Function.prototype[Symbol.hasInstance]) {
u = Function.prototype[Symbol.hasInstance];
Object.defineProperty(I, Symbol.hasInstance, {
value: function(e) {
return !!u.call(this, e) || this === I && e && e._writableState instanceof A;
}
});
} else u = function(e) {
return e instanceof this;
};
function I(t) {
var i = this instanceof (a = a || e("./_stream_duplex"));
if (!i && !u.call(I, this)) return new I(t);
this._writableState = new A(t, this, i);
this.writable = !0;
if (t) {
"function" == typeof t.write && (this._write = t.write);
"function" == typeof t.writev && (this._writev = t.writev);
"function" == typeof t.destroy && (this._destroy = t.destroy);
"function" == typeof t.final && (this._final = t.final);
}
o.call(this);
}
I.prototype.pipe = function() {
k(this, new v());
};
function E(e, t) {
var r = new w();
k(e, r);
i.nextTick(t, r);
}
function P(e, t, r, n) {
var a;
null === r ? a = new _() : "string" == typeof r || t.objectMode || (a = new b("chunk", [ "string", "Buffer" ], r));
if (a) {
k(e, a);
i.nextTick(n, a);
return !1;
}
return !0;
}
I.prototype.write = function(e, t, i) {
var r, n = this._writableState, a = !1, s = !n.objectMode && (r = e, c.isBuffer(r) || r instanceof f);
s && !c.isBuffer(e) && (e = h(e));
if ("function" == typeof t) {
i = t;
t = null;
}
s ? t = "buffer" : t || (t = n.defaultEncoding);
"function" != typeof i && (i = M);
if (n.ending) E(this, i); else if (s || P(this, n, e, i)) {
n.pendingcb++;
a = x(this, n, s, e, t, i);
}
return a;
};
I.prototype.cork = function() {
this._writableState.corked++;
};
I.prototype.uncork = function() {
var e = this._writableState;
if (e.corked) {
e.corked--;
e.writing || e.corked || e.bufferProcessing || !e.bufferedRequest || B(this, e);
}
};
I.prototype.setDefaultEncoding = function(e) {
"string" == typeof e && (e = e.toLowerCase());
if (!([ "hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw" ].indexOf((e + "").toLowerCase()) > -1)) throw new S(e);
this._writableState.defaultEncoding = e;
return this;
};
Object.defineProperty(I.prototype, "writableBuffer", {
enumerable: !1,
get: function() {
return this._writableState && this._writableState.getBuffer();
}
});
function C(e, t, i) {
e.objectMode || !1 === e.decodeStrings || "string" != typeof t || (t = c.from(t, i));
return t;
}
Object.defineProperty(I.prototype, "writableHighWaterMark", {
enumerable: !1,
get: function() {
return this._writableState.highWaterMark;
}
});
function x(e, t, i, r, n, a) {
if (!i) {
var s = C(t, r, n);
if (r !== s) {
i = !0;
n = "buffer";
r = s;
}
}
var o = t.objectMode ? 1 : r.length;
t.length += o;
var c = t.length < t.highWaterMark;
c || (t.needDrain = !0);
if (t.writing || t.corked) {
var f = t.lastBufferedRequest;
t.lastBufferedRequest = {
chunk: r,
encoding: n,
isBuf: i,
callback: a,
next: null
};
f ? f.next = t.lastBufferedRequest : t.bufferedRequest = t.lastBufferedRequest;
t.bufferedRequestCount += 1;
} else O(e, t, !1, o, r, n, a);
return c;
}
function O(e, t, i, r, n, a, s) {
t.writelen = r;
t.writecb = s;
t.writing = !0;
t.sync = !0;
t.destroyed ? t.onwrite(new y("write")) : i ? e._writev(n, t.onwrite) : e._write(n, a, t.onwrite);
t.sync = !1;
}
function N(e, t, r, n, a) {
--t.pendingcb;
if (r) {
i.nextTick(a, n);
i.nextTick(F, e, t);
e._writableState.errorEmitted = !0;
k(e, n);
} else {
a(n);
e._writableState.errorEmitted = !0;
k(e, n);
F(e, t);
}
}
function T(e) {
e.writing = !1;
e.writecb = null;
e.length -= e.writelen;
e.writelen = 0;
}
function j(e, t) {
var r = e._writableState, n = r.sync, a = r.writecb;
if ("function" != typeof a) throw new m();
T(r);
if (t) N(e, r, n, t, a); else {
var s = L(r) || e.destroyed;
s || r.corked || r.bufferProcessing || !r.bufferedRequest || B(e, r);
n ? i.nextTick(R, e, r, s, a) : R(e, r, s, a);
}
}
function R(e, t, i, r) {
i || D(e, t);
t.pendingcb--;
r();
F(e, t);
}
function D(e, t) {
if (0 === t.length && t.needDrain) {
t.needDrain = !1;
e.emit("drain");
}
}
function B(e, t) {
t.bufferProcessing = !0;
var i = t.bufferedRequest;
if (e._writev && i && i.next) {
var r = t.bufferedRequestCount, a = new Array(r), s = t.corkedRequestsFree;
s.entry = i;
for (var o = 0, c = !0; i; ) {
a[o] = i;
i.isBuf || (c = !1);
i = i.next;
o += 1;
}
a.allBuffers = c;
O(e, t, !0, t.length, a, "", s.finish);
t.pendingcb++;
t.lastBufferedRequest = null;
if (s.next) {
t.corkedRequestsFree = s.next;
s.next = null;
} else t.corkedRequestsFree = new n(t);
t.bufferedRequestCount = 0;
} else {
for (;i; ) {
var f = i.chunk, h = i.encoding, u = i.callback;
O(e, t, !1, t.objectMode ? 1 : f.length, f, h, u);
i = i.next;
t.bufferedRequestCount--;
if (t.writing) break;
}
null === i && (t.lastBufferedRequest = null);
}
t.bufferedRequest = i;
t.bufferProcessing = !1;
}
I.prototype._write = function(e, t, i) {
i(new g("_write()"));
};
I.prototype._writev = null;
I.prototype.end = function(e, t, i) {
var r = this._writableState;
if ("function" == typeof e) {
i = e;
e = null;
t = null;
} else if ("function" == typeof t) {
i = t;
t = null;
}
null != e && this.write(e, t);
if (r.corked) {
r.corked = 1;
this.uncork();
}
r.ending || z(this, r, i);
return this;
};
Object.defineProperty(I.prototype, "writableLength", {
enumerable: !1,
get: function() {
return this._writableState.length;
}
});
function L(e) {
return e.ending && 0 === e.length && null === e.bufferedRequest && !e.finished && !e.writing;
}
function U(e, t) {
e._final(function(i) {
t.pendingcb--;
i && k(e, i);
t.prefinished = !0;
e.emit("prefinish");
F(e, t);
});
}
function q(e, t) {
if (!t.prefinished && !t.finalCalled) if ("function" != typeof e._final || t.destroyed) {
t.prefinished = !0;
e.emit("prefinish");
} else {
t.pendingcb++;
t.finalCalled = !0;
i.nextTick(U, e, t);
}
}
function F(e, t) {
var i = L(t);
if (i) {
q(e, t);
if (0 === t.pendingcb) {
t.finished = !0;
e.emit("finish");
if (t.autoDestroy) {
var r = e._readableState;
(!r || r.autoDestroy && r.endEmitted) && e.destroy();
}
}
}
return i;
}
function z(e, t, r) {
t.ending = !0;
F(e, t);
r && (t.finished ? i.nextTick(r) : e.once("finish", r));
t.ended = !0;
e.writable = !1;
}
function H(e, t, i) {
var r = e.entry;
e.entry = null;
for (;r; ) {
var n = r.callback;
t.pendingcb--;
n(i);
r = r.next;
}
t.corkedRequestsFree.next = e;
}
Object.defineProperty(I.prototype, "destroyed", {
enumerable: !1,
get: function() {
return void 0 !== this._writableState && this._writableState.destroyed;
},
set: function(e) {
this._writableState && (this._writableState.destroyed = e);
}
});
I.prototype.destroy = d.destroy;
I.prototype._undestroy = d.undestroy;
I.prototype._destroy = function(e, t) {
t(e);
};
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
"../errors": 47,
"./_stream_duplex": 48,
"./internal/streams/destroy": 55,
"./internal/streams/state": 59,
"./internal/streams/stream": 60,
_process: 156,
buffer: 65,
inherits: 138,
"util-deprecate": 194
} ],