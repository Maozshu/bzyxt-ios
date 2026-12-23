184: [ function(e, t) {
var i = e("safe-buffer").Buffer;
function r(e, t) {
this._block = i.alloc(e);
this._finalSize = t;
this._blockSize = e;
this._len = 0;
}
r.prototype.update = function(e, t) {
if ("string" == typeof e) {
t = t || "utf8";
e = i.from(e, t);
}
for (var r = this._block, n = this._blockSize, a = e.length, s = this._len, o = 0; o < a; ) {
for (var c = s % n, f = Math.min(a - o, n - c), h = 0; h < f; h++) r[c + h] = e[o + h];
o += f;
(s += f) % n == 0 && this._update(r);
}
this._len += a;
return this;
};
r.prototype.digest = function(e) {
var t = this._len % this._blockSize;
this._block[t] = 128;
this._block.fill(0, t + 1);
if (t >= this._finalSize) {
this._update(this._block);
this._block.fill(0);
}
var i = 8 * this._len;
if (i <= 4294967295) this._block.writeUInt32BE(i, this._blockSize - 4); else {
var r = (4294967295 & i) >>> 0, n = (i - r) / 4294967296;
this._block.writeUInt32BE(n, this._blockSize - 8);
this._block.writeUInt32BE(r, this._blockSize - 4);
}
this._update(this._block);
var a = this._hash();
return e ? a.toString(e) : a;
};
r.prototype._update = function() {
throw new Error("_update must be implemented by subclass");
};
t.exports = r;
}, {
"safe-buffer": 182
} ],