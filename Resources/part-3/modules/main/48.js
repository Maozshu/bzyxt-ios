48: [ function(e, t) {
(function(i) {
"use strict";
var r = Object.keys || function(e) {
var t = [];
for (var i in e) t.push(i);
return t;
};
t.exports = f;
var n = e("./_stream_readable"), a = e("./_stream_writable");
e("inherits")(f, n);
for (var s = r(a.prototype), o = 0; o < s.length; o++) {
var c = s[o];
f.prototype[c] || (f.prototype[c] = a.prototype[c]);
}
function f(e) {
if (!(this instanceof f)) return new f(e);
n.call(this, e);
a.call(this, e);
this.allowHalfOpen = !0;
if (e) {
!1 === e.readable && (this.readable = !1);
!1 === e.writable && (this.writable = !1);
if (!1 === e.allowHalfOpen) {
this.allowHalfOpen = !1;
this.once("end", h);
}
}
}
Object.defineProperty(f.prototype, "writableHighWaterMark", {
enumerable: !1,
get: function() {
return this._writableState.highWaterMark;
}
});
Object.defineProperty(f.prototype, "writableBuffer", {
enumerable: !1,
get: function() {
return this._writableState && this._writableState.getBuffer();
}
});
Object.defineProperty(f.prototype, "writableLength", {
enumerable: !1,
get: function() {
return this._writableState.length;
}
});
function h() {
this._writableState.ended || i.nextTick(u, this);
}
function u(e) {
e.end();
}
Object.defineProperty(f.prototype, "destroyed", {
enumerable: !1,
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
}).call(this, e("_process"));
}, {
"./_stream_readable": 50,
"./_stream_writable": 52,
_process: 156,
inherits: 138
} ],