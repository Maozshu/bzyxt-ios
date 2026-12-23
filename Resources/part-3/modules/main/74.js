74: [ function(e, t) {
"use strict";
var i = e("inherits"), r = e("safe-buffer").Buffer, n = e("cipher-base"), a = r.alloc(128), s = 64;
function o(e, t) {
n.call(this, "digest");
"string" == typeof t && (t = r.from(t));
this._alg = e;
this._key = t;
t.length > s ? t = e(t) : t.length < s && (t = r.concat([ t, a ], s));
for (var i = this._ipad = r.allocUnsafe(s), o = this._opad = r.allocUnsafe(s), c = 0; c < s; c++) {
i[c] = 54 ^ t[c];
o[c] = 92 ^ t[c];
}
this._hash = [ i ];
}
i(o, n);
o.prototype._update = function(e) {
this._hash.push(e);
};
o.prototype._final = function() {
var e = this._alg(r.concat(this._hash));
return this._alg(r.concat([ this._opad, e ]));
};
t.exports = o;
}, {
"cipher-base": 67,
inherits: 138,
"safe-buffer": 182
} ],