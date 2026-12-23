18: [ function(e, t) {
var i;
t.exports = function(e) {
i || (i = new r(null));
return i.generate(e);
};
function r(e) {
this.rand = e;
}
t.exports.Rand = r;
r.prototype.generate = function(e) {
return this._rand(e);
};
r.prototype._rand = function(e) {
if (this.rand.getBytes) return this.rand.getBytes(e);
for (var t = new Uint8Array(e), i = 0; i < t.length; i++) t[i] = this.rand.getByte();
return t;
};
if ("object" == typeof self) self.crypto && self.crypto.getRandomValues ? r.prototype._rand = function(e) {
var t = new Uint8Array(e);
self.crypto.getRandomValues(t);
return t;
} : self.msCrypto && self.msCrypto.getRandomValues ? r.prototype._rand = function(e) {
var t = new Uint8Array(e);
self.msCrypto.getRandomValues(t);
return t;
} : "object" == typeof window && (r.prototype._rand = function() {
throw new Error("Not implemented yet");
}); else try {
var n = e("crypto");
if ("function" != typeof n.randomBytes) throw new Error("Not supported");
r.prototype._rand = function(e) {
return n.randomBytes(e);
};
} catch (e) {}
}, {
crypto: 19
} ],