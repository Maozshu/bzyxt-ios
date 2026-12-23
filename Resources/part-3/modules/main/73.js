73: [ function(e, t) {
"use strict";
var i = e("inherits"), r = e("./legacy"), n = e("cipher-base"), a = e("safe-buffer").Buffer, s = e("create-hash/md5"), o = e("ripemd160"), c = e("sha.js"), f = a.alloc(128);
function h(e, t) {
n.call(this, "digest");
"string" == typeof t && (t = a.from(t));
var i = "sha512" === e || "sha384" === e ? 128 : 64;
this._alg = e;
this._key = t;
t.length > i ? t = ("rmd160" === e ? new o() : c(e)).update(t).digest() : t.length < i && (t = a.concat([ t, f ], i));
for (var r = this._ipad = a.allocUnsafe(i), s = this._opad = a.allocUnsafe(i), h = 0; h < i; h++) {
r[h] = 54 ^ t[h];
s[h] = 92 ^ t[h];
}
this._hash = "rmd160" === e ? new o() : c(e);
this._hash.update(r);
}
i(h, n);
h.prototype._update = function(e) {
this._hash.update(e);
};
h.prototype._final = function() {
var e = this._hash.digest();
return ("rmd160" === this._alg ? new o() : c(this._alg)).update(this._opad).update(e).digest();
};
t.exports = function(e, t) {
return "rmd160" === (e = e.toLowerCase()) || "ripemd160" === e ? new h("rmd160", t) : "md5" === e ? new r(s, t) : new h(e, t);
};
}, {
"./legacy": 74,
"cipher-base": 67,
"create-hash/md5": 72,
inherits: 138,
ripemd160: 181,
"safe-buffer": 182,
"sha.js": 185
} ],