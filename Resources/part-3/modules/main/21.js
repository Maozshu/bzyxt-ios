21: [ function(e, t) {
var i = e("./aes"), r = e("safe-buffer").Buffer, n = e("cipher-base"), a = e("inherits"), s = e("./ghash"), o = e("buffer-xor"), c = e("./incr32");
function f(e, t) {
var i = 0;
e.length !== t.length && i++;
for (var r = Math.min(e.length, t.length), n = 0; n < r; ++n) i += e[n] ^ t[n];
return i;
}
function h(e, t, i) {
if (12 === t.length) {
e._finID = r.concat([ t, r.from([ 0, 0, 0, 1 ]) ]);
return r.concat([ t, r.from([ 0, 0, 0, 2 ]) ]);
}
var n = new s(i), a = t.length, o = a % 16;
n.update(t);
if (o) {
o = 16 - o;
n.update(r.alloc(o, 0));
}
n.update(r.alloc(8, 0));
var f = 8 * a, h = r.alloc(8);
h.writeUIntBE(f, 0, 8);
n.update(h);
e._finID = n.state;
var u = r.from(e._finID);
c(u);
return u;
}
function u(e, t, a, o) {
n.call(this);
var c = r.alloc(4, 0);
this._cipher = new i.AES(t);
var f = this._cipher.encryptBlock(c);
this._ghash = new s(f);
a = h(this, a, f);
this._prev = r.from(a);
this._cache = r.allocUnsafe(0);
this._secCache = r.allocUnsafe(0);
this._decrypt = o;
this._alen = 0;
this._len = 0;
this._mode = e;
this._authTag = null;
this._called = !1;
}
a(u, n);
u.prototype._update = function(e) {
if (!this._called && this._alen) {
var t = 16 - this._alen % 16;
if (t < 16) {
t = r.alloc(t, 0);
this._ghash.update(t);
}
}
this._called = !0;
var i = this._mode.encrypt(this, e);
this._decrypt ? this._ghash.update(e) : this._ghash.update(i);
this._len += e.length;
return i;
};
u.prototype._final = function() {
if (this._decrypt && !this._authTag) throw new Error("Unsupported state or unable to authenticate data");
var e = o(this._ghash.final(8 * this._alen, 8 * this._len), this._cipher.encryptBlock(this._finID));
if (this._decrypt && f(e, this._authTag)) throw new Error("Unsupported state or unable to authenticate data");
this._authTag = e;
this._cipher.scrub();
};
u.prototype.getAuthTag = function() {
if (this._decrypt || !r.isBuffer(this._authTag)) throw new Error("Attempting to get auth tag in unsupported state");
return this._authTag;
};
u.prototype.setAuthTag = function(e) {
if (!this._decrypt) throw new Error("Attempting to set auth tag in unsupported state");
this._authTag = e;
};
u.prototype.setAAD = function(e) {
if (this._called) throw new Error("Attempting to set AAD in unsupported state");
this._ghash.update(e);
this._alen += e.length;
};
t.exports = u;
}, {
"./aes": 20,
"./ghash": 25,
"./incr32": 26,
"buffer-xor": 64,
"cipher-base": 67,
inherits: 138,
"safe-buffer": 182
} ],