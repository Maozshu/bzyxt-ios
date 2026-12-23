25: [ function(e, t) {
var i = e("safe-buffer").Buffer, r = i.alloc(16, 0);
function n(e) {
var t = i.allocUnsafe(16);
t.writeUInt32BE(e[0] >>> 0, 0);
t.writeUInt32BE(e[1] >>> 0, 4);
t.writeUInt32BE(e[2] >>> 0, 8);
t.writeUInt32BE(e[3] >>> 0, 12);
return t;
}
function a(e) {
this.h = e;
this.state = i.alloc(16, 0);
this.cache = i.allocUnsafe(0);
}
a.prototype.ghash = function(e) {
for (var t = -1; ++t < e.length; ) this.state[t] ^= e[t];
this._multiply();
};
a.prototype._multiply = function() {
for (var e, t, i, r = [ (e = this.h).readUInt32BE(0), e.readUInt32BE(4), e.readUInt32BE(8), e.readUInt32BE(12) ], a = [ 0, 0, 0, 0 ], s = -1; ++s < 128; ) {
if (0 != (this.state[~~(s / 8)] & 1 << 7 - s % 8)) {
a[0] ^= r[0];
a[1] ^= r[1];
a[2] ^= r[2];
a[3] ^= r[3];
}
i = 0 != (1 & r[3]);
for (t = 3; t > 0; t--) r[t] = r[t] >>> 1 | (1 & r[t - 1]) << 31;
r[0] = r[0] >>> 1;
i && (r[0] = r[0] ^ 225 << 24);
}
this.state = n(a);
};
a.prototype.update = function(e) {
this.cache = i.concat([ this.cache, e ]);
for (var t; this.cache.length >= 16; ) {
t = this.cache.slice(0, 16);
this.cache = this.cache.slice(16);
this.ghash(t);
}
};
a.prototype.final = function(e, t) {
this.cache.length && this.ghash(i.concat([ this.cache, r ], 16));
this.ghash(n([ 0, e, 0, t ]));
return this.state;
};
t.exports = a;
}, {
"safe-buffer": 182
} ],