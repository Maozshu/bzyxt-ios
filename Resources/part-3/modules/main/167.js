167: [ function(e, t) {
"use strict";
var i = e("process-nextick-args"), r = Object.keys || function(e) {
var t = [];
for (var i in e) t.push(i);
return t;
};
t.exports = h;
var n = Object.create(e("core-util-is"));
n.inherits = e("inherits");
var a = e("./_stream_readable"), s = e("./_stream_writable");
n.inherits(h, a);
for (var o = r(s.prototype), c = 0; c < o.length; c++) {
var f = o[c];
h.prototype[f] || (h.prototype[f] = s.prototype[f]);
}
function h(e) {
if (!(this instanceof h)) return new h(e);
a.call(this, e);
s.call(this, e);
e && !1 === e.readable && (this.readable = !1);
e && !1 === e.writable && (this.writable = !1);
this.allowHalfOpen = !0;
e && !1 === e.allowHalfOpen && (this.allowHalfOpen = !1);
this.once("end", u);
}
Object.defineProperty(h.prototype, "writableHighWaterMark", {
enumerable: !1,
get: function() {
return this._writableState.highWaterMark;
}
});
function u() {
this.allowHalfOpen || this._writableState.ended || i.nextTick(d, this);
}
function d(e) {
e.end();
}
Object.defineProperty(h.prototype, "destroyed", {
get: function() {
return void 0 !== this._readableState && void 0 !== this._writableState && this._readableState.destroyed && this._writableState.destroyed;
},
set: function(e) {
if (void 0 !== this._readableState && void 0 !== this._writableState) {
this._readableState.destroyed = e;
this._writableState.destroyed = e;
}
}
});
h.prototype._destroy = function(e, t) {
this.push(null);
this.end();
i.nextTick(t, e);
};
}, {
"./_stream_readable": 169,
"./_stream_writable": 171,
"core-util-is": 68,
inherits: 138,
"process-nextick-args": 155
} ],