51: [ function(e, t) {
"use strict";
t.exports = f;
var i = e("../errors").codes, r = i.ERR_METHOD_NOT_IMPLEMENTED, n = i.ERR_MULTIPLE_CALLBACK, a = i.ERR_TRANSFORM_ALREADY_TRANSFORMING, s = i.ERR_TRANSFORM_WITH_LENGTH_0, o = e("./_stream_duplex");
e("inherits")(f, o);
function c(e, t) {
var i = this._transformState;
i.transforming = !1;
var r = i.writecb;
if (null === r) return this.emit("error", new n());
i.writechunk = null;
i.writecb = null;
null != t && this.push(t);
r(e);
var a = this._readableState;
a.reading = !1;
(a.needReadable || a.length < a.highWaterMark) && this._read(a.highWaterMark);
}
function f(e) {
if (!(this instanceof f)) return new f(e);
o.call(this, e);
this._transformState = {
afterTransform: c.bind(this),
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
this.on("prefinish", h);
}
function h() {
var e = this;
"function" != typeof this._flush || this._readableState.destroyed ? u(this, null, null) : this._flush(function(t, i) {
u(e, t, i);
});
}
f.prototype.push = function(e, t) {
this._transformState.needTransform = !1;
return o.prototype.push.call(this, e, t);
};
f.prototype._transform = function(e, t, i) {
i(new r("_transform()"));
};
f.prototype._write = function(e, t, i) {
var r = this._transformState;
r.writecb = i;
r.writechunk = e;
r.writeencoding = t;
if (!r.transforming) {
var n = this._readableState;
(r.needTransform || n.needReadable || n.length < n.highWaterMark) && this._read(n.highWaterMark);
}
};
f.prototype._read = function() {
var e = this._transformState;
if (null === e.writechunk || e.transforming) e.needTransform = !0; else {
e.transforming = !0;
this._transform(e.writechunk, e.writeencoding, e.afterTransform);
}
};
f.prototype._destroy = function(e, t) {
o.prototype._destroy.call(this, e, function(e) {
t(e);
});
};
function u(e, t, i) {
if (t) return e.emit("error", t);
null != i && e.push(i);
if (e._writableState.length) throw new s();
if (e._transformState.transforming) throw new a();
return e.push(null);
}
}, {
"../errors": 47,
"./_stream_duplex": 48,
inherits: 138
} ],