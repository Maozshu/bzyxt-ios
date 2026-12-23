126: [ function(e, t) {
"use strict";
var i = e("./utils"), r = e("minimalistic-assert");
function n(e, t, r) {
if (!(this instanceof n)) return new n(e, t, r);
this.Hash = e;
this.blockSize = e.blockSize / 8;
this.outSize = e.outSize / 8;
this.inner = null;
this.outer = null;
this._init(i.toArray(t, r));
}
t.exports = n;
n.prototype._init = function(e) {
e.length > this.blockSize && (e = new this.Hash().update(e).digest());
r(e.length <= this.blockSize);
for (var t = e.length; t < this.blockSize; t++) e.push(0);
for (t = 0; t < e.length; t++) e[t] ^= 54;
this.inner = new this.Hash().update(e);
for (t = 0; t < e.length; t++) e[t] ^= 106;
this.outer = new this.Hash().update(e);
};
n.prototype.update = function(e, t) {
this.inner.update(e, t);
return this;
};
n.prototype.digest = function(e) {
this.outer.update(this.inner.digest());
return this.outer.digest(e);
};
}, {
"./utils": 135,
"minimalistic-assert": 142
} ],