169: [ function(e, t) {
(function(i, r) {
"use strict";
var n = e("process-nextick-args");
t.exports = w;
var a, s = e("isarray");
w.ReadableState = _;
e("events").EventEmitter;
var o = function(e, t) {
return e.listeners(t).length;
}, c = e("./internal/streams/stream"), f = e("safe-buffer").Buffer, h = r.Uint8Array || function() {};
function u(e) {
return f.from(e);
}
var d = Object.create(e("core-util-is"));
d.inherits = e("inherits");
var l = e("util"), p = void 0;
p = l && l.debuglog ? l.debuglog("stream") : function() {};
var b, g = e("./internal/streams/BufferList"), m = e("./internal/streams/destroy");
d.inherits(w, c);
var v = [ "error", "close", "destroy", "pause", "resume" ];
function y(e, t, i) {
if ("function" == typeof e.prependListener) return e.prependListener(t, i);
e._events && e._events[t] ? s(e._events[t]) ? e._events[t].unshift(i) : e._events[t] = [ i, e._events[t] ] : e.on(t, i);
}
function _(t, i) {
t = t || {};
var r = i instanceof (a = a || e("./_stream_duplex"));
this.objectMode = !!t.objectMode;
r && (this.objectMode = this.objectMode || !!t.readableObjectMode);
var n = t.highWaterMark, s = t.readableHighWaterMark, o = this.objectMode ? 16 : 16384;
this.highWaterMark = n || 0 === n ? n : r && (s || 0 === s) ? s : o;
this.highWaterMark = Math.floor(this.highWaterMark);
this.buffer = new g();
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
this.destroyed = !1;
this.defaultEncoding = t.defaultEncoding || "utf8";
this.awaitDrain = 0;
this.readingMore = !1;
this.decoder = null;
this.encoding = null;
if (t.encoding) {
b || (b = e("string_decoder/").StringDecoder);
this.decoder = new b(t.encoding);
this.encoding = t.encoding;
}
}
function w(t) {
a = a || e("./_stream_duplex");
if (!(this instanceof w)) return new w(t);
this._readableState = new _(t, this);
this.readable = !0;
if (t) {
"function" == typeof t.read && (this._read = t.read);
"function" == typeof t.destroy && (this._destroy = t.destroy);
}
c.call(this);
}
Object.defineProperty(w.prototype, "destroyed", {
get: function() {
return void 0 !== this._readableState && this._readableState.destroyed;
},
set: function(e) {
this._readableState && (this._readableState.destroyed = e);
}
});
w.prototype.destroy = m.destroy;
w.prototype._undestroy = m.undestroy;
w.prototype._destroy = function(e, t) {
this.push(null);
t(e);
};
w.prototype.push = function(e, t) {
var i, r = this._readableState;
if (r.objectMode) i = !0; else if ("string" == typeof e) {
if ((t = t || r.defaultEncoding) !== r.encoding) {
e = f.from(e, t);
t = "";
}
i = !0;
}
return S(this, e, t, !1, i);
};
w.prototype.unshift = function(e) {
return S(this, e, null, !0, !1);
};
function S(e, t, i, r, n) {
var a = e._readableState;
if (null === t) {
a.reading = !1;
C(e, a);
} else {
var s;
n || (s = M(a, t));
if (s) e.emit("error", s); else if (a.objectMode || t && t.length > 0) {
"string" == typeof t || a.objectMode || Object.getPrototypeOf(t) === f.prototype || (t = u(t));
if (r) a.endEmitted ? e.emit("error", new Error("stream.unshift() after end event")) : k(e, a, t, !0); else if (a.ended) e.emit("error", new Error("stream.push() after EOF")); else {
a.reading = !1;
if (a.decoder && !i) {
t = a.decoder.write(t);
a.objectMode || 0 !== t.length ? k(e, a, t, !1) : N(e, a);
} else k(e, a, t, !1);
}
} else r || (a.reading = !1);
}
return A(a);
}
function k(e, t, i, r) {
if (t.flowing && 0 === t.length && !t.sync) {
e.emit("data", i);
e.read(0);
} else {
t.length += t.objectMode ? 1 : i.length;
r ? t.buffer.unshift(i) : t.buffer.push(i);
t.needReadable && x(e);
}
N(e, t);
}
function M(e, t) {
var i, r;
(r = t, f.isBuffer(r) || r instanceof h) || "string" == typeof t || void 0 === t || e.objectMode || (i = new TypeError("Invalid non-string/buffer chunk"));
return i;
}
function A(e) {
return !e.ended && (e.needReadable || e.length < e.highWaterMark || 0 === e.length);
}
w.prototype.isPaused = function() {
return !1 === this._readableState.flowing;
};
w.prototype.setEncoding = function(t) {
b || (b = e("string_decoder/").StringDecoder);
this._readableState.decoder = new b(t);
this._readableState.encoding = t;
return this;
};
var I = 8388608;
function E(e) {
if (e >= I) e = I; else {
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
function P(e, t) {
if (e <= 0 || 0 === t.length && t.ended) return 0;
if (t.objectMode) return 1;
if (e != e) return t.flowing && t.length ? t.buffer.head.data.length : t.length;
e > t.highWaterMark && (t.highWaterMark = E(e));
if (e <= t.length) return e;
if (!t.ended) {
t.needReadable = !0;
return 0;
}
return t.length;
}
w.prototype.read = function(e) {
p("read", e);
e = parseInt(e, 10);
var t = this._readableState, i = e;
0 !== e && (t.emittedReadable = !1);
if (0 === e && t.needReadable && (t.length >= t.highWaterMark || t.ended)) {
p("read: emitReadable", t.length, t.ended);
0 === t.length && t.ended ? H(this) : x(this);
return null;
}
if (0 === (e = P(e, t)) && t.ended) {
0 === t.length && H(this);
return null;
}
var r, n = t.needReadable;
p("need readable", n);
(0 === t.length || t.length - e < t.highWaterMark) && p("length less than watermark", n = !0);
if (t.ended || t.reading) p("reading or ended", n = !1); else if (n) {
p("do read");
t.reading = !0;
t.sync = !0;
0 === t.length && (t.needReadable = !0);
this._read(t.highWaterMark);
t.sync = !1;
t.reading || (e = P(i, t));
}
if (null === (r = e > 0 ? U(e, t) : null)) {
t.needReadable = !0;
e = 0;
} else t.length -= e;
if (0 === t.length) {
t.ended || (t.needReadable = !0);
i !== e && t.ended && H(this);
}
null !== r && this.emit("data", r);
return r;
};
function C(e, t) {
if (!t.ended) {
if (t.decoder) {
var i = t.decoder.end();
if (i && i.length) {
t.buffer.push(i);
t.length += t.objectMode ? 1 : i.length;
}
}
t.ended = !0;
x(e);
}
}
function x(e) {
var t = e._readableState;
t.needReadable = !1;
if (!t.emittedReadable) {
p("emitReadable", t.flowing);
t.emittedReadable = !0;
t.sync ? n.nextTick(O, e) : O(e);
}
}
function O(e) {
p("emit readable");
e.emit("readable");
L(e);
}
function N(e, t) {
if (!t.readingMore) {
t.readingMore = !0;
n.nextTick(T, e, t);
}
}
function T(e, t) {
for (var i = t.length; !t.reading && !t.flowing && !t.ended && t.length < t.highWaterMark; ) {
p("maybeReadMore read 0");
e.read(0);
if (i === t.length) break;
i = t.length;
}
t.readingMore = !1;
}
w.prototype._read = function() {
this.emit("error", new Error("_read() is not implemented"));
};
w.prototype.pipe = function(e, t) {
var r = this, a = this._readableState;
switch (a.pipesCount) {
case 0:
a.pipes = e;
break;

case 1:
a.pipes = [ a.pipes, e ];
break;

default:
a.pipes.push(e);
}
a.pipesCount += 1;
p("pipe count=%d opts=%j", a.pipesCount, t);
var s = t && !1 === t.end || e === i.stdout || e === i.stderr ? _ : f;
a.endEmitted ? n.nextTick(s) : r.once("end", s);
e.on("unpipe", c);
function c(e, t) {
p("onunpipe");
if (e === r && t && !1 === t.hasUnpiped) {
t.hasUnpiped = !0;
d();
}
}
function f() {
p("onend");
e.end();
}
var h = j(r);
e.on("drain", h);
var u = !1;
function d() {
p("cleanup");
e.removeListener("close", m);
e.removeListener("finish", v);
e.removeListener("drain", h);
e.removeListener("error", g);
e.removeListener("unpipe", c);
r.removeListener("end", f);
r.removeListener("end", _);
r.removeListener("data", b);
u = !0;
!a.awaitDrain || e._writableState && !e._writableState.needDrain || h();
}
var l = !1;
r.on("data", b);
function b(t) {
p("ondata");
l = !1;
if (!1 === e.write(t) && !l) {
if ((1 === a.pipesCount && a.pipes === e || a.pipesCount > 1 && -1 !== K(a.pipes, e)) && !u) {
p("false write response, pause", r._readableState.awaitDrain);
r._readableState.awaitDrain++;
l = !0;
}
r.pause();
}
}
function g(t) {
p("onerror", t);
_();
e.removeListener("error", g);
0 === o(e, "error") && e.emit("error", t);
}
y(e, "error", g);
function m() {
e.removeListener("finish", v);
_();
}
e.once("close", m);
function v() {
p("onfinish");
e.removeListener("close", m);
_();
}
e.once("finish", v);
function _() {
p("unpipe");
r.unpipe(e);
}
e.emit("pipe", r);
if (!a.flowing) {
p("pipe resume");
r.resume();
}
return e;
};
function j(e) {
return function() {
var t = e._readableState;
p("pipeOnDrain", t.awaitDrain);
t.awaitDrain && t.awaitDrain--;
if (0 === t.awaitDrain && o(e, "data")) {
t.flowing = !0;
L(e);
}
};
}
w.prototype.unpipe = function(e) {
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
for (var a = 0; a < n; a++) r[a].emit("unpipe", this, i);
return this;
}
var s = K(t.pipes, e);
if (-1 === s) return this;
t.pipes.splice(s, 1);
t.pipesCount -= 1;
1 === t.pipesCount && (t.pipes = t.pipes[0]);
e.emit("unpipe", this, i);
return this;
};
w.prototype.on = function(e, t) {
var i = c.prototype.on.call(this, e, t);
if ("data" === e) !1 !== this._readableState.flowing && this.resume(); else if ("readable" === e) {
var r = this._readableState;
if (!r.endEmitted && !r.readableListening) {
r.readableListening = r.needReadable = !0;
r.emittedReadable = !1;
r.reading ? r.length && x(this) : n.nextTick(R, this);
}
}
return i;
};
w.prototype.addListener = w.prototype.on;
function R(e) {
p("readable nexttick read 0");
e.read(0);
}
w.prototype.resume = function() {
var e = this._readableState;
if (!e.flowing) {
p("resume");
e.flowing = !0;
D(this, e);
}
return this;
};
function D(e, t) {
if (!t.resumeScheduled) {
t.resumeScheduled = !0;
n.nextTick(B, e, t);
}
}
function B(e, t) {
if (!t.reading) {
p("resume read 0");
e.read(0);
}
t.resumeScheduled = !1;
t.awaitDrain = 0;
e.emit("resume");
L(e);
t.flowing && !t.reading && e.read(0);
}
w.prototype.pause = function() {
p("call pause flowing=%j", this._readableState.flowing);
if (!1 !== this._readableState.flowing) {
p("pause");
this._readableState.flowing = !1;
this.emit("pause");
}
return this;
};
function L(e) {
var t = e._readableState;
p("flow", t.flowing);
for (;t.flowing && null !== e.read(); ) ;
}
w.prototype.wrap = function(e) {
var t = this, i = this._readableState, r = !1;
e.on("end", function() {
p("wrapped end");
if (i.decoder && !i.ended) {
var e = i.decoder.end();
e && e.length && t.push(e);
}
t.push(null);
});
e.on("data", function(n) {
p("wrapped data");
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
for (var a = 0; a < v.length; a++) e.on(v[a], this.emit.bind(this, v[a]));
this._read = function(t) {
p("wrapped _read", t);
if (r) {
r = !1;
e.resume();
}
};
return this;
};
Object.defineProperty(w.prototype, "readableHighWaterMark", {
enumerable: !1,
get: function() {
return this._readableState.highWaterMark;
}
});
w._fromList = U;
function U(e, t) {
if (0 === t.length) return null;
var i;
if (t.objectMode) i = t.buffer.shift(); else if (!e || e >= t.length) {
i = t.decoder ? t.buffer.join("") : 1 === t.buffer.length ? t.buffer.head.data : t.buffer.concat(t.length);
t.buffer.clear();
} else i = q(e, t.buffer, t.decoder);
return i;
}
function q(e, t, i) {
var r;
if (e < t.head.data.length) {
r = t.head.data.slice(0, e);
t.head.data = t.head.data.slice(e);
} else r = e === t.head.data.length ? t.shift() : i ? F(e, t) : z(e, t);
return r;
}
function F(e, t) {
var i = t.head, r = 1, n = i.data;
e -= n.length;
for (;i = i.next; ) {
var a = i.data, s = e > a.length ? a.length : e;
s === a.length ? n += a : n += a.slice(0, e);
if (0 == (e -= s)) {
if (s === a.length) {
++r;
i.next ? t.head = i.next : t.head = t.tail = null;
} else {
t.head = i;
i.data = a.slice(s);
}
break;
}
++r;
}
t.length -= r;
return n;
}
function z(e, t) {
var i = f.allocUnsafe(e), r = t.head, n = 1;
r.data.copy(i);
e -= r.data.length;
for (;r = r.next; ) {
var a = r.data, s = e > a.length ? a.length : e;
a.copy(i, i.length - e, 0, s);
if (0 == (e -= s)) {
if (s === a.length) {
++n;
r.next ? t.head = r.next : t.head = t.tail = null;
} else {
t.head = r;
r.data = a.slice(s);
}
break;
}
++n;
}
t.length -= n;
return i;
}
function H(e) {
var t = e._readableState;
if (t.length > 0) throw new Error('"endReadable()" called on non-empty stream');
if (!t.endEmitted) {
t.ended = !0;
n.nextTick(J, t, e);
}
}
function J(e, t) {
if (!e.endEmitted && 0 === e.length) {
e.endEmitted = !0;
t.readable = !1;
t.emit("end");
}
}
function K(e, t) {
for (var i = 0, r = e.length; i < r; i++) if (e[i] === t) return i;
return -1;
}
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
"./_stream_duplex": 167,
"./internal/streams/BufferList": 172,
"./internal/streams/destroy": 173,
"./internal/streams/stream": 174,
_process: 156,
"core-util-is": 68,
events: 104,
inherits: 138,
isarray: 175,
"process-nextick-args": 155,
"safe-buffer": 182,
"string_decoder/": 176,
util: 19
} ],