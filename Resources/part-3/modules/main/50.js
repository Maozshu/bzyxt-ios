50: [ function(e, t) {
(function(i, r) {
"use strict";
t.exports = E;
var n;
E.ReadableState = I;
e("events").EventEmitter;
var a = function(e, t) {
return e.listeners(t).length;
}, s = e("./internal/streams/stream"), o = e("buffer").Buffer, c = r.Uint8Array || function() {};
function f(e) {
return o.from(e);
}
var h, u = e("util");
h = u && u.debuglog ? u.debuglog("stream") : function() {};
var d, l, p, b = e("./internal/streams/buffer_list"), g = e("./internal/streams/destroy"), m = e("./internal/streams/state").getHighWaterMark, v = e("../errors").codes, y = v.ERR_INVALID_ARG_TYPE, _ = v.ERR_STREAM_PUSH_AFTER_EOF, w = v.ERR_METHOD_NOT_IMPLEMENTED, S = v.ERR_STREAM_UNSHIFT_AFTER_END_EVENT;
e("inherits")(E, s);
var k = g.errorOrDestroy, M = [ "error", "close", "destroy", "pause", "resume" ];
function A(e, t, i) {
if ("function" == typeof e.prependListener) return e.prependListener(t, i);
e._events && e._events[t] ? Array.isArray(e._events[t]) ? e._events[t].unshift(i) : e._events[t] = [ i, e._events[t] ] : e.on(t, i);
}
function I(t, i, r) {
n = n || e("./_stream_duplex");
t = t || {};
"boolean" != typeof r && (r = i instanceof n);
this.objectMode = !!t.objectMode;
r && (this.objectMode = this.objectMode || !!t.readableObjectMode);
this.highWaterMark = m(this, t, "readableHighWaterMark", r);
this.buffer = new b();
this.length = 0;
this.pipes = null;
this.pipesCount = 0;
this.flowing = null;
this.ended = !1;
this.endEmitted = !1;
this.reading = !1;
this.sync = !0;
this.needReadable = !1;
this.emittedReadable = !1;
this.readableListening = !1;
this.resumeScheduled = !1;
this.paused = !0;
this.emitClose = !1 !== t.emitClose;
this.autoDestroy = !!t.autoDestroy;
this.destroyed = !1;
this.defaultEncoding = t.defaultEncoding || "utf8";
this.awaitDrain = 0;
this.readingMore = !1;
this.decoder = null;
this.encoding = null;
if (t.encoding) {
d || (d = e("string_decoder/").StringDecoder);
this.decoder = new d(t.encoding);
this.encoding = t.encoding;
}
}
function E(t) {
n = n || e("./_stream_duplex");
if (!(this instanceof E)) return new E(t);
var i = this instanceof n;
this._readableState = new I(t, this, i);
this.readable = !0;
if (t) {
"function" == typeof t.read && (this._read = t.read);
"function" == typeof t.destroy && (this._destroy = t.destroy);
}
s.call(this);
}
Object.defineProperty(E.prototype, "destroyed", {
enumerable: !1,
get: function() {
return void 0 !== this._readableState && this._readableState.destroyed;
},
set: function(e) {
this._readableState && (this._readableState.destroyed = e);
}
});
E.prototype.destroy = g.destroy;
E.prototype._undestroy = g.undestroy;
E.prototype._destroy = function(e, t) {
t(e);
};
E.prototype.push = function(e, t) {
var i, r = this._readableState;
if (r.objectMode) i = !0; else if ("string" == typeof e) {
if ((t = t || r.defaultEncoding) !== r.encoding) {
e = o.from(e, t);
t = "";
}
i = !0;
}
return P(this, e, t, !1, i);
};
E.prototype.unshift = function(e) {
return P(this, e, null, !0, !1);
};
function P(e, t, i, r, n) {
h("readableAddChunk", t);
var a = e._readableState;
if (null === t) {
a.reading = !1;
j(e, a);
} else {
var s;
n || (s = x(a, t));
if (s) k(e, s); else if (a.objectMode || t && t.length > 0) {
"string" == typeof t || a.objectMode || Object.getPrototypeOf(t) === o.prototype || (t = f(t));
if (r) a.endEmitted ? k(e, new S()) : C(e, a, t, !0); else if (a.ended) k(e, new _()); else {
if (a.destroyed) return !1;
a.reading = !1;
if (a.decoder && !i) {
t = a.decoder.write(t);
a.objectMode || 0 !== t.length ? C(e, a, t, !1) : B(e, a);
} else C(e, a, t, !1);
}
} else if (!r) {
a.reading = !1;
B(e, a);
}
}
return !a.ended && (a.length < a.highWaterMark || 0 === a.length);
}
function C(e, t, i, r) {
if (t.flowing && 0 === t.length && !t.sync) {
t.awaitDrain = 0;
e.emit("data", i);
} else {
t.length += t.objectMode ? 1 : i.length;
r ? t.buffer.unshift(i) : t.buffer.push(i);
t.needReadable && R(e);
}
B(e, t);
}
function x(e, t) {
var i, r;
(r = t, o.isBuffer(r) || r instanceof c) || "string" == typeof t || void 0 === t || e.objectMode || (i = new y("chunk", [ "string", "Buffer", "Uint8Array" ], t));
return i;
}
E.prototype.isPaused = function() {
return !1 === this._readableState.flowing;
};
E.prototype.setEncoding = function(t) {
d || (d = e("string_decoder/").StringDecoder);
var i = new d(t);
this._readableState.decoder = i;
this._readableState.encoding = this._readableState.decoder.encoding;
for (var r = this._readableState.buffer.head, n = ""; null !== r; ) {
n += i.write(r.data);
r = r.next;
}
this._readableState.buffer.clear();
"" !== n && this._readableState.buffer.push(n);
this._readableState.length = n.length;
return this;
};
var O = 1073741824;
function N(e) {
if (e >= O) e = O; else {
e--;
e |= e >>> 1;
e |= e >>> 2;
e |= e >>> 4;
e |= e >>> 8;
e |= e >>> 16;
e++;
}
return e;
}
function T(e, t) {
if (e <= 0 || 0 === t.length && t.ended) return 0;
if (t.objectMode) return 1;
if (e != e) return t.flowing && t.length ? t.buffer.head.data.length : t.length;
e > t.highWaterMark && (t.highWaterMark = N(e));
if (e <= t.length) return e;
if (!t.ended) {
t.needReadable = !0;
return 0;
}
return t.length;
}
E.prototype.read = function(e) {
h("read", e);
e = parseInt(e, 10);
var t = this._readableState, i = e;
0 !== e && (t.emittedReadable = !1);
if (0 === e && t.needReadable && ((0 !== t.highWaterMark ? t.length >= t.highWaterMark : t.length > 0) || t.ended)) {
h("read: emitReadable", t.length, t.ended);
0 === t.length && t.ended ? W(this) : R(this);
return null;
}
if (0 === (e = T(e, t)) && t.ended) {
0 === t.length && W(this);
return null;
}
var r, n = t.needReadable;
h("need readable", n);
(0 === t.length || t.length - e < t.highWaterMark) && h("length less than watermark", n = !0);
if (t.ended || t.reading) h("reading or ended", n = !1); else if (n) {
h("do read");
t.reading = !0;
t.sync = !0;
0 === t.length && (t.needReadable = !0);
this._read(t.highWaterMark);
t.sync = !1;
t.reading || (e = T(i, t));
}
if (null === (r = e > 0 ? K(e, t) : null)) {
t.needReadable = t.length <= t.highWaterMark;
e = 0;
} else {
t.length -= e;
t.awaitDrain = 0;
}
if (0 === t.length) {
t.ended || (t.needReadable = !0);
i !== e && t.ended && W(this);
}
null !== r && this.emit("data", r);
return r;
};
function j(e, t) {
h("onEofChunk");
if (!t.ended) {
if (t.decoder) {
var i = t.decoder.end();
if (i && i.length) {
t.buffer.push(i);
t.length += t.objectMode ? 1 : i.length;
}
}
t.ended = !0;
if (t.sync) R(e); else {
t.needReadable = !1;
if (!t.emittedReadable) {
t.emittedReadable = !0;
D(e);
}
}
}
}
function R(e) {
var t = e._readableState;
h("emitReadable", t.needReadable, t.emittedReadable);
t.needReadable = !1;
if (!t.emittedReadable) {
h("emitReadable", t.flowing);
t.emittedReadable = !0;
i.nextTick(D, e);
}
}
function D(e) {
var t = e._readableState;
h("emitReadable_", t.destroyed, t.length, t.ended);
if (!t.destroyed && (t.length || t.ended)) {
e.emit("readable");
t.emittedReadable = !1;
}
t.needReadable = !t.flowing && !t.ended && t.length <= t.highWaterMark;
J(e);
}
function B(e, t) {
if (!t.readingMore) {
t.readingMore = !0;
i.nextTick(L, e, t);
}
}
function L(e, t) {
for (;!t.reading && !t.ended && (t.length < t.highWaterMark || t.flowing && 0 === t.length); ) {
var i = t.length;
h("maybeReadMore read 0");
e.read(0);
if (i === t.length) break;
}
t.readingMore = !1;
}
E.prototype._read = function() {
k(this, new w("_read()"));
};
E.prototype.pipe = function(e, t) {
var r = this, n = this._readableState;
switch (n.pipesCount) {
case 0:
n.pipes = e;
break;

case 1:
n.pipes = [ n.pipes, e ];
break;

default:
n.pipes.push(e);
}
n.pipesCount += 1;
h("pipe count=%d opts=%j", n.pipesCount, t);
var s = t && !1 === t.end || e === i.stdout || e === i.stderr ? m : c;
n.endEmitted ? i.nextTick(s) : r.once("end", s);
e.on("unpipe", o);
function o(e, t) {
h("onunpipe");
if (e === r && t && !1 === t.hasUnpiped) {
t.hasUnpiped = !0;
d();
}
}
function c() {
h("onend");
e.end();
}
var f = U(r);
e.on("drain", f);
var u = !1;
function d() {
h("cleanup");
e.removeListener("close", b);
e.removeListener("finish", g);
e.removeListener("drain", f);
e.removeListener("error", p);
e.removeListener("unpipe", o);
r.removeListener("end", c);
r.removeListener("end", m);
r.removeListener("data", l);
u = !0;
!n.awaitDrain || e._writableState && !e._writableState.needDrain || f();
}
r.on("data", l);
function l(t) {
h("ondata");
var i = e.write(t);
h("dest.write", i);
if (!1 === i) {
if ((1 === n.pipesCount && n.pipes === e || n.pipesCount > 1 && -1 !== G(n.pipes, e)) && !u) {
h("false write response, pause", n.awaitDrain);
n.awaitDrain++;
}
r.pause();
}
}
function p(t) {
h("onerror", t);
m();
e.removeListener("error", p);
0 === a(e, "error") && k(e, t);
}
A(e, "error", p);
function b() {
e.removeListener("finish", g);
m();
}
e.once("close", b);
function g() {
h("onfinish");
e.removeListener("close", b);
m();
}
e.once("finish", g);
function m() {
h("unpipe");
r.unpipe(e);
}
e.emit("pipe", r);
if (!n.flowing) {
h("pipe resume");
r.resume();
}
return e;
};
function U(e) {
return function() {
var t = e._readableState;
h("pipeOnDrain", t.awaitDrain);
t.awaitDrain && t.awaitDrain--;
if (0 === t.awaitDrain && a(e, "data")) {
t.flowing = !0;
J(e);
}
};
}
E.prototype.unpipe = function(e) {
var t = this._readableState, i = {
hasUnpiped: !1
};
if (0 === t.pipesCount) return this;
if (1 === t.pipesCount) {
if (e && e !== t.pipes) return this;
e || (e = t.pipes);
t.pipes = null;
t.pipesCount = 0;
t.flowing = !1;
e && e.emit("unpipe", this, i);
return this;
}
if (!e) {
var r = t.pipes, n = t.pipesCount;
t.pipes = null;
t.pipesCount = 0;
t.flowing = !1;
for (var a = 0; a < n; a++) r[a].emit("unpipe", this, {
hasUnpiped: !1
});
return this;
}
var s = G(t.pipes, e);
if (-1 === s) return this;
t.pipes.splice(s, 1);
t.pipesCount -= 1;
1 === t.pipesCount && (t.pipes = t.pipes[0]);
e.emit("unpipe", this, i);
return this;
};
E.prototype.on = function(e, t) {
var r = s.prototype.on.call(this, e, t), n = this._readableState;
if ("data" === e) {
n.readableListening = this.listenerCount("readable") > 0;
!1 !== n.flowing && this.resume();
} else if ("readable" === e && !n.endEmitted && !n.readableListening) {
n.readableListening = n.needReadable = !0;
n.flowing = !1;
n.emittedReadable = !1;
h("on readable", n.length, n.reading);
n.length ? R(this) : n.reading || i.nextTick(F, this);
}
return r;
};
E.prototype.addListener = E.prototype.on;
E.prototype.removeListener = function(e, t) {
var r = s.prototype.removeListener.call(this, e, t);
"readable" === e && i.nextTick(q, this);
return r;
};
E.prototype.removeAllListeners = function(e) {
var t = s.prototype.removeAllListeners.apply(this, arguments);
"readable" !== e && void 0 !== e || i.nextTick(q, this);
return t;
};
function q(e) {
var t = e._readableState;
t.readableListening = e.listenerCount("readable") > 0;
t.resumeScheduled && !t.paused ? t.flowing = !0 : e.listenerCount("data") > 0 && e.resume();
}
function F(e) {
h("readable nexttick read 0");
e.read(0);
}
E.prototype.resume = function() {
var e = this._readableState;
if (!e.flowing) {
h("resume");
e.flowing = !e.readableListening;
z(this, e);
}
e.paused = !1;
return this;
};
function z(e, t) {
if (!t.resumeScheduled) {
t.resumeScheduled = !0;
i.nextTick(H, e, t);
}
}
function H(e, t) {
h("resume", t.reading);
t.reading || e.read(0);
t.resumeScheduled = !1;
e.emit("resume");
J(e);
t.flowing && !t.reading && e.read(0);
}
E.prototype.pause = function() {
h("call pause flowing=%j", this._readableState.flowing);
if (!1 !== this._readableState.flowing) {
h("pause");
this._readableState.flowing = !1;
this.emit("pause");
}
this._readableState.paused = !0;
return this;
};
function J(e) {
var t = e._readableState;
h("flow", t.flowing);
for (;t.flowing && null !== e.read(); ) ;
}
E.prototype.wrap = function(e) {
var t = this, i = this._readableState, r = !1;
e.on("end", function() {
h("wrapped end");
if (i.decoder && !i.ended) {
var e = i.decoder.end();
e && e.length && t.push(e);
}
t.push(null);
});
e.on("data", function(n) {
h("wrapped data");
i.decoder && (n = i.decoder.write(n));
if ((!i.objectMode || null != n) && (i.objectMode || n && n.length) && !t.push(n)) {
r = !0;
e.pause();
}
});
for (var n in e) void 0 === this[n] && "function" == typeof e[n] && (this[n] = function(t) {
return function() {
return e[t].apply(e, arguments);
};
}(n));
for (var a = 0; a < M.length; a++) e.on(M[a], this.emit.bind(this, M[a]));
this._read = function(t) {
h("wrapped _read", t);
if (r) {
r = !1;
e.resume();
}
};
return this;
};
"function" == typeof Symbol && (E.prototype[Symbol.asyncIterator] = function() {
void 0 === l && (l = e("./internal/streams/async_iterator"));
return l(this);
});
Object.defineProperty(E.prototype, "readableHighWaterMark", {
enumerable: !1,
get: function() {
return this._readableState.highWaterMark;
}
});
Object.defineProperty(E.prototype, "readableBuffer", {
enumerable: !1,
get: function() {
return this._readableState && this._readableState.buffer;
}
});
Object.defineProperty(E.prototype, "readableFlowing", {
enumerable: !1,
get: function() {
return this._readableState.flowing;
},
set: function(e) {
this._readableState && (this._readableState.flowing = e);
}
});
E._fromList = K;
Object.defineProperty(E.prototype, "readableLength", {
enumerable: !1,
get: function() {
return this._readableState.length;
}
});
function K(e, t) {
if (0 === t.length) return null;
var i;
if (t.objectMode) i = t.buffer.shift(); else if (!e || e >= t.length) {
i = t.decoder ? t.buffer.join("") : 1 === t.buffer.length ? t.buffer.first() : t.buffer.concat(t.length);
t.buffer.clear();
} else i = t.buffer.consume(e, t.decoder);
return i;
}
function W(e) {
var t = e._readableState;
h("endReadable", t.endEmitted);
if (!t.endEmitted) {
t.ended = !0;
i.nextTick(V, t, e);
}
}
function V(e, t) {
h("endReadableNT", e.endEmitted, e.length);
if (!e.endEmitted && 0 === e.length) {
e.endEmitted = !0;
t.readable = !1;
t.emit("end");
if (e.autoDestroy) {
var i = t._writableState;
(!i || i.autoDestroy && i.finished) && t.destroy();
}
}
}
"function" == typeof Symbol && (E.from = function(t, i) {
void 0 === p && (p = e("./internal/streams/from"));
return p(E, t, i);
});
function G(e, t) {
for (var i = 0, r = e.length; i < r; i++) if (e[i] === t) return i;
return -1;
}
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
"../errors": 47,
"./_stream_duplex": 48,
"./internal/streams/async_iterator": 53,
"./internal/streams/buffer_list": 54,
"./internal/streams/destroy": 55,
"./internal/streams/from": 57,
"./internal/streams/state": 59,
"./internal/streams/stream": 60,
_process: 156,
buffer: 65,
events: 104,
inherits: 138,
"string_decoder/": 63,
util: 19
} ],