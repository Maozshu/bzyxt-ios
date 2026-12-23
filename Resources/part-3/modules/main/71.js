71: [ function(e, t) {
"use strict";
var i = e("inherits"), r = e("md5.js"), n = e("ripemd160"), a = e("sha.js"), s = e("cipher-base");
function o(e) {
s.call(this, "digest");
this._hash = e;
}
i(o, s);
o.prototype._update = function(e) {
this._hash.update(e);
};
o.prototype._final = function() {
return this._hash.digest();
};
t.exports = function(e) {
return "md5" === (e = e.toLowerCase()) ? new r() : "rmd160" === e || "ripemd160" === e ? new n() : new o(a(e));
};
}, {
"cipher-base": 67,
inherits: 138,
"md5.js": 139,
ripemd160: 181,
"sha.js": 185
} ],