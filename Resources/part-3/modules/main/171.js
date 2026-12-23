171: [ function(e, t) {
(function(i, r) {
"use strict";
var n = e("process-nextick-args");
t.exports = v;
function a(e) {
var t = this;
this.next = null;
this.entry = null;
this.finish = function() {
R(t, e);
};
}
var s, o = !i.browser && [ "v0.10", "v0.9." ].indexOf(i.version.slice(0, 5)) > -1 ? setImmediate : n.nextTick;
v.WritableState = m;
var c = Object.create(e("core-util-is"));
c.inherits = e("inherits");
var f = {
deprecate: e("util-deprecate")
}, h = e("./internal/streams/stream"), u = e("safe-buffer").Buffer, d = r.Uint8Array || function() {};
function l(e) {
return u.from(e);
}
var p, b = e("./internal/streams/destroy");
c.inherits(v, h);
function g() {}
function m(t, i) {
s = s || e("./_stream_duplex");
t = t || {};
var r = i instanceof s;
this.objectMode = !!t.objectMode;
r && (this.objectMode = this.objectMode || !!t.writableObjectMode);
var n = t.highWaterMark, o = t.writableHighWaterMark, c = this.objectMode ? 16 : 16384;
this.highWaterMark = n || 0 === n ? n : r && (o || 0 === o) ? o : c;
this.highWaterMark = Math.floor(this.highWaterMark);
this.finalCalled = !1;
this.needDrain = !1;
this.ending = !1;
this.ended = !1;
this.finished = !1;
this.destroyed = !1;
var f = !1 === t.decodeStrings;
this.decodeStrings = !f;
this.defaultEncoding = t.defaultEncoding || "utf8";
this.length = 0;
this.writing = !1;
this.corked = 0;
this.sync = !0;
this.bufferProcessing = !1;
this.onwrite = function(e) {
I(i, e);
};
this.writecb = null;
this.writelen = 0;
this.bufferedRequest = null;
this.lastBufferedRequest = null;
this.pendingcb = 0;
this.prefinished = !1;
this.errorEmitted = !1;
this.bufferedRequestCount = 0;
this.corkedRequestsFree = new a(this);
}
m.prototype.getBuffer = function() {
for (var e = this.bufferedRequest, t = []; e; ) {
t.push(e);
e = e.next;
}
return t;
};
(function() {
try {
Object.defineProperty(m.prototype, "buffer", {
get: f.deprecate(function() {
return this.getBuffer();
}, "_writableState.buffer is deprecated. Use _writableState.getBuffer instead.", "DEP0003")
});
} catch (e) {}
})();
if ("function" == typeof Symbol && Symbol.hasInstance && "function" == typeof Function.prototype[Symbol.hasInstance]) {
p = Function.prototype[Symbol.hasInstance];
Object.defineProperty(v, Symbol.hasInstance, {
value: function(e) {
return !!p.call(this, e) || this === v && e && e._writableState instanceof m;
}
});
} else p = function(e) {
return e instanceof this;
};
function v(t) {
s = s || e("./_stream_duplex");
if (!(p.call(v, this) || this instanceof s)) return new v(t);
this._writableState = new m(t, this);
this.writable = !0;
if (t) {
"function" == typeof t.write && (this._write = t.write);
"function" == typeof t.writev && (this._writev = t.writev);
"function" == typeof t.destroy && (this._destroy = t.destroy);
"function" == typeof t.final && (this._final = t.final);
}
h.call(this);
}
v.prototype.pipe = function() {
this.emit("error", new Error("Cannot pipe, not readable"));
};
function y(e, t) {
var i = new Error("write after end");
e.emit("error", i);
n.nextTick(t, i);
}
function _(e, t, i, r) {
var a = !0, s = !1;
null === i ? s = new TypeError("May not write null values to stream") : "string" == typeof i || void 0 === i || t.objectMode || (s = new TypeError("Invalid non-string/buffer chunk"));
if (s) {
e.emit("error", s);
n.nextTick(r, s);
a = !1;
}
return a;
}
v.prototype.write = function(e, t, i) {
var r, n = this._writableState, a = !1, s = !n.objectMode && (r = e, u.isBuffer(r) || r instanceof d);
s && !u.isBuffer(e) && (e = l(e));
if ("function" == typeof t) {
i = t;
t = null;
}
s ? t = "buffer" : t || (t = n.defaultEncoding);
"function" != typeof i && (i = g);
if (n.ended) y(this, i); else if (s || _(this, n, e, i)) {
n.pendingcb++;
a = S(this, n, s, e, t, i);
}
return a;
};
v.prototype.cork = function() {
this._writableState.corked++;
};
v.prototype.uncork = function() {
var e = this._writableState;
if (e.corked) {
e.corked--;
e.writing || e.corked || e.finished || e.bufferProcessing || !e.bufferedRequest || C(this, e);
}
};
v.prototype.setDefaultEncoding = function(e) {
"string" == typeof e && (e = e.toLowerCase());
if (!([ "hex", "utf8", "utf-8", "ascii", "binary", "base64", "ucs2", "ucs-2", "utf16le", "utf-16le", "raw" ].indexOf((e + "").toLowerCase()) > -1)) throw new TypeError("Unknown encoding: " + e);
this._writableState.defaultEncoding = e;
return this;
};
function w(e, t, i) {
e.objectMode || !1 === e.decodeStrings || "string" != typeof t || (t = u.from(t, i));
return t;
}
Object.defineProperty(v.prototype, "writableHighWaterMark", {
enumerable: !1,
get: function() {
return this._writableState.highWaterMark;
}
});
function S(e, t, i, r, n, a) {
if (!i) {
var s = w(t, r, n);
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
} else k(e, t, !1, o, r, n, a);
return c;
}
function k(e, t, i, r, n, a, s) {
t.writelen = r;
t.writecb = s;
t.writing = !0;
t.sync = !0;
i ? e._writev(n, t.onwrite) : e._write(n, a, t.onwrite);
t.sync = !1;
}
function M(e, t, i, r, a) {
--t.pendingcb;
if (i) {
n.nextTick(a, r);
n.nextTick(T, e, t);
e._writableState.errorEmitted = !0;
e.emit("error", r);
} else {
a(r);
e._writableState.errorEmitted = !0;
e.emit("error", r);
T(e, t);
}
}
function A(e) {
e.writing = !1;
e.writecb = null;
e.length -= e.writelen;
e.writelen = 0;
}
function I(e, t) {
var i = e._writableState, r = i.sync, n = i.writecb;
A(i);
if (t) M(e, i, r, t, n); else {
var a = x(i);
a || i.corked || i.bufferProcessing || !i.bufferedRequest || C(e, i);
r ? o(E, e, i, a, n) : E(e, i, a, n);
}
}
function E(e, t, i, r) {
i || P(e, t);
t.pendingcb--;
r();
T(e, t);
}
function P(e, t) {
if (0 === t.length && t.needDrain) {
t.needDrain = !1;
e.emit("drain");
}
}
function C(e, t) {
t.bufferProcessing = !0;
var i = t.bufferedRequest;
if (e._writev && i && i.next) {
var r = t.bufferedRequestCount, n = new Array(r), s = t.corkedRequestsFree;
s.entry = i;
for (var o = 0, c = !0; i; ) {
n[o] = i;
i.isBuf || (c = !1);
i = i.next;
o += 1;
}
n.allBuffers = c;
k(e, t, !0, t.length, n, "", s.finish);
t.pendingcb++;
t.lastBufferedRequest = null;
if (s.next) {
t.corkedRequestsFree = s.next;
s.next = null;
} else t.corkedRequestsFree = new a(t);
t.bufferedRequestCount = 0;
} else {
for (;i; ) {
var f = i.chunk, h = i.encoding, u = i.callback;
k(e, t, !1, t.objectMode ? 1 : f.length, f, h, u);
i = i.next;
t.bufferedRequestCount--;
if (t.writing) break;
}
null === i && (t.lastBufferedRequest = null);
}
t.bufferedRequest = i;
t.bufferProcessing = !1;
}
v.prototype._write = function(e, t, i) {
i(new Error("_write() is not implemented"));
};
v.prototype._writev = null;
v.prototype.end = function(e, t, i) {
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
r.ending || r.finished || j(this, r, i);
};
function x(e) {
return e.ending && 0 === e.length && null === e.bufferedRequest && !e.finished && !e.writing;
}
function O(e, t) {
e._final(function(i) {
t.pendingcb--;
i && e.emit("error", i);
t.prefinished = !0;
e.emit("prefinish");
T(e, t);
});
}
function N(e, t) {
if (!t.prefinished && !t.finalCalled) if ("function" == typeof e._final) {
t.pendingcb++;
t.finalCalled = !0;
n.nextTick(O, e, t);
} else {
t.prefinished = !0;
e.emit("prefinish");
}
}
function T(e, t) {
var i = x(t);
if (i) {
N(e, t);
if (0 === t.pendingcb) {
t.finished = !0;
e.emit("finish");
}
}
return i;
}
function j(e, t, i) {
t.ending = !0;
T(e, t);
i && (t.finished ? n.nextTick(i) : e.once("finish", i));
t.ended = !0;
e.writable = !1;
}
function R(e, t, i) {
var r = e.entry;
e.entry = null;
for (;r; ) {
var n = r.callback;
t.pendingcb--;
n(i);
r = r.next;
}
t.corkedRequestsFree ? t.corkedRequestsFree.next = e : t.corkedRequestsFree = e;
}
Object.defineProperty(v.prototype, "destroyed", {
get: function() {
return void 0 !== this._writableState && this._writableState.destroyed;
},
set: function(e) {
this._writableState && (this._writableState.destroyed = e);
}
});
v.prototype.destroy = b.destroy;
v.prototype._undestroy = b.undestroy;
v.prototype._destroy = function(e, t) {
this.end();
t(e);
};
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
"./_stream_duplex": 167,
"./internal/streams/destroy": 173,
"./internal/streams/stream": 174,
_process: 156,
"core-util-is": 68,
inherits: 138,
"process-nextick-args": 155,
"safe-buffer": 182,
"util-deprecate": 194
} ],