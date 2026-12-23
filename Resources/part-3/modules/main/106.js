106: [ function(e, t) {
"use strict";
var i = e("safe-buffer").Buffer, r = e("readable-stream").Transform;
function n(e, t) {
if (!i.isBuffer(e) && "string" != typeof e) throw new TypeError(t + " must be a string or a buffer");
}
function a(e) {
r.call(this);
this._block = i.allocUnsafe(e);
this._blockSize = e;
this._blockOffset = 0;
this._length = [ 0, 0, 0, 0 ];
this._finalized = !1;
}
e("inherits")(a, r);
a.prototype._transform = function(e, t, i) {
var r = null;
try {
this.update(e, t);
} catch (e) {
r = e;
}
i(r);
};
a.prototype._flush = function(e) {
var t = null;
try {
this.push(this.digest());
} catch (e) {
t = e;
}
e(t);
};
a.prototype.update = function(e, t) {
n(e, "Data");
if (this._finalized) throw new Error("Digest already called");
i.isBuffer(e) || (e = i.from(e, t));
for (var r = this._block, a = 0; this._blockOffset + e.length - a >= this._blockSize; ) {
for (var s = this._blockOffset; s < this._blockSize; ) r[s++] = e[a++];
this._update();
this._blockOffset = 0;
}
for (;a < e.length; ) r[this._blockOffset++] = e[a++];
for (var o = 0, c = 8 * e.length; c > 0; ++o) {
this._length[o] += c;
(c = this._length[o] / 4294967296 | 0) > 0 && (this._length[o] -= 4294967296 * c);
}
return this;
};
a.prototype._update = function() {
throw new Error("_update is not implemented");
};
a.prototype.digest = function(e) {
if (this._finalized) throw new Error("Digest already called");
this._finalized = !0;
var t = this._digest();
void 0 !== e && (t = t.toString(e));
this._block.fill(0);
this._blockOffset = 0;
for (var i = 0; i < 4; ++i) this._length[i] = 0;
return t;
};
a.prototype._digest = function() {
throw new Error("_digest is not implemented");
};
t.exports = a;
}, {
inherits: 138,
"readable-stream": 121,
"safe-buffer": 122
} ],