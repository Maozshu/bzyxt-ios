78: [ function(e, t) {
"use strict";
var i = e("minimalistic-assert");
function r(e) {
this.options = e;
this.type = this.options.type;
this.blockSize = 8;
this._init();
this.buffer = new Array(this.blockSize);
this.bufferOff = 0;
}
t.exports = r;
r.prototype._init = function() {};
r.prototype.update = function(e) {
return 0 === e.length ? [] : "decrypt" === this.type ? this._updateDecrypt(e) : this._updateEncrypt(e);
};
r.prototype._buffer = function(e, t) {
for (var i = Math.min(this.buffer.length - this.bufferOff, e.length - t), r = 0; r < i; r++) this.buffer[this.bufferOff + r] = e[t + r];
this.bufferOff += i;
return i;
};
r.prototype._flushBuffer = function(e, t) {
this._update(this.buffer, 0, e, t);
this.bufferOff = 0;
return this.blockSize;
};
r.prototype._updateEncrypt = function(e) {
var t = 0, i = 0, r = (this.bufferOff + e.length) / this.blockSize | 0, n = new Array(r * this.blockSize);
if (0 !== this.bufferOff) {
t += this._buffer(e, t);
this.bufferOff === this.buffer.length && (i += this._flushBuffer(n, i));
}
for (var a = e.length - (e.length - t) % this.blockSize; t < a; t += this.blockSize) {
this._update(e, t, n, i);
i += this.blockSize;
}
for (;t < e.length; t++, this.bufferOff++) this.buffer[this.bufferOff] = e[t];
return n;
};
r.prototype._updateDecrypt = function(e) {
for (var t = 0, i = 0, r = Math.ceil((this.bufferOff + e.length) / this.blockSize) - 1, n = new Array(r * this.blockSize); r > 0; r--) {
t += this._buffer(e, t);
i += this._flushBuffer(n, i);
}
t += this._buffer(e, t);
return n;
};
r.prototype.final = function(e) {
var t, i;
e && (t = this.update(e));
i = "encrypt" === this.type ? this._finalEncrypt() : this._finalDecrypt();
return t ? t.concat(i) : i;
};
r.prototype._pad = function(e, t) {
if (0 === t) return !1;
for (;t < e.length; ) e[t++] = 0;
return !0;
};
r.prototype._finalEncrypt = function() {
if (!this._pad(this.buffer, this.bufferOff)) return [];
var e = new Array(this.blockSize);
this._update(this.buffer, 0, e, 0);
return e;
};
r.prototype._unpad = function(e) {
return e;
};
r.prototype._finalDecrypt = function() {
i.equal(this.bufferOff, this.blockSize, "Not enough data to decrypt");
var e = new Array(this.blockSize);
this._flushBuffer(e, 0);
return this._unpad(e);
};
}, {
"minimalistic-assert": 142
} ],