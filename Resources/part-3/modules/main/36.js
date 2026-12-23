36: [ function(e, t) {
var i = e("./aes"), r = e("safe-buffer").Buffer, n = e("cipher-base");
function a(e, t, a, s) {
n.call(this);
this._cipher = new i.AES(t);
this._prev = r.from(a);
this._cache = r.allocUnsafe(0);
this._secCache = r.allocUnsafe(0);
this._decrypt = s;
this._mode = e;
}
e("inherits")(a, n);
a.prototype._update = function(e) {
return this._mode.encrypt(this, e, this._decrypt);
};
a.prototype._final = function() {
this._cipher.scrub();
};
t.exports = a;
}, {
"./aes": 20,
"cipher-base": 67,
inherits: 138,
"safe-buffer": 182
} ],