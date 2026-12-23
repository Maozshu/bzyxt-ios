170: [ function(e, t) {
"use strict";
t.exports = a;
var i = e("./_stream_duplex"), r = Object.create(e("core-util-is"));
r.inherits = e("inherits");
r.inherits(a, i);
function n(e, t) {
var i = this._transformState;
i.transforming = !1;
var r = i.writecb;
if (!r) return this.emit("error", new Error("write callback called multiple times"));
i.writechunk = null;
i.writecb = null;
null != t && this.push(t);
r(e);
var n = this._readableState;
n.reading = !1;
(n.needReadable || n.length < n.highWaterMark) && this._read(n.highWaterMark);
}
function a(e) {
if (!(this instanceof a)) return new a(e);
i.call(this, e);
this._transformState = {
afterTransform: n.bind(this),
needTransform: !1,
transforming: !1,
writecb: null,
writechunk: null,
writeencoding: null
};
this._readableState.needReadable = !0;
this._readableState.sync = !1;
if (e) {
"function" == typeof e.transform && (this._transform = e.transform);
"function" == typeof e.flush && (this._flush = e.flush);
}
this.on("prefinish", s);
}
function s() {
var e = this;
"function" == typeof this._flush ? this._flush(function(t, i) {
o(e, t, i);
}) : o(this, null, null);
}
a.prototype.push = function(e, t) {
this._transformState.needTransform = !1;
return i.prototype.push.call(this, e, t);
};
a.prototype._transform = function() {
throw new Error("_transform() is not implemented");
};
a.prototype._write = function(e, t, i) {
var r = this._transformState;
r.writecb = i;
r.writechunk = e;
r.writeencoding = t;
if (!r.transforming) {
var n = this._readableState;
(r.needTransform || n.needReadable || n.length < n.highWaterMark) && this._read(n.highWaterMark);
}
};
a.prototype._read = function() {
var e = this._transformState;
if (null !== e.writechunk && e.writecb && !e.transforming) {
e.transforming = !0;
this._transform(e.writechunk, e.writeencoding, e.afterTransform);
} else e.needTransform = !0;
};
a.prototype._destroy = function(e, t) {
var r = this;
i.prototype._destroy.call(this, e, function(e) {
t(e);
r.emit("close");
});
};
function o(e, t, i) {
if (t) return e.emit("error", t);
null != i && e.push(i);
if (e._writableState.length) throw new Error("Calling transform done when ws.length != 0");
if (e._transformState.transforming) throw new Error("Calling transform done when still transforming");
return e.push(null);
}
}, {
"./_stream_duplex": 167,
"core-util-is": 68,
inherits: 138
} ],