125: [ function(e, t, i) {
"use strict";
var r = e("./utils"), n = e("minimalistic-assert");
function a() {
this.pending = null;
this.pendingTotal = 0;
this.blockSize = this.constructor.blockSize;
this.outSize = this.constructor.outSize;
this.hmacStrength = this.constructor.hmacStrength;
this.padLength = this.constructor.padLength / 8;
this.endian = "big";
this._delta8 = this.blockSize / 8;
this._delta32 = this.blockSize / 32;
}
i.BlockHash = a;
a.prototype.update = function(e, t) {
e = r.toArray(e, t);
this.pending ? this.pending = this.pending.concat(e) : this.pending = e;
this.pendingTotal += e.length;
if (this.pending.length >= this._delta8) {
var i = (e = this.pending).length % this._delta8;
this.pending = e.slice(e.length - i, e.length);
0 === this.pending.length && (this.pending = null);
e = r.join32(e, 0, e.length - i, this.endian);
for (var n = 0; n < e.length; n += this._delta32) this._update(e, n, n + this._delta32);
}
return this;
};
a.prototype.digest = function(e) {
this.update(this._pad());
n(null === this.pending);
return this._digest(e);
};
a.prototype._pad = function() {
var e = this.pendingTotal, t = this._delta8, i = t - (e + this.padLength) % t, r = new Array(i + this.padLength);
r[0] = 128;
for (var n = 1; n < i; n++) r[n] = 0;
e <<= 3;
if ("big" === this.endian) {
for (var a = 8; a < this.padLength; a++) r[n++] = 0;
r[n++] = 0;
r[n++] = 0;
r[n++] = 0;
r[n++] = 0;
r[n++] = e >>> 24 & 255;
r[n++] = e >>> 16 & 255;
r[n++] = e >>> 8 & 255;
r[n++] = 255 & e;
} else {
r[n++] = 255 & e;
r[n++] = e >>> 8 & 255;
r[n++] = e >>> 16 & 255;
r[n++] = e >>> 24 & 255;
r[n++] = 0;
r[n++] = 0;
r[n++] = 0;
r[n++] = 0;
for (a = 8; a < this.padLength; a++) r[n++] = 0;
}
return r;
};
}, {
"./utils": 135,
"minimalistic-assert": 142
} ],