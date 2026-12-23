97: [ function(e, t) {
"use strict";
var i = e("hash.js"), r = e("../curves"), n = e("../utils"), a = n.assert, s = n.parseBytes, o = e("./key"), c = e("./signature");
function f(e) {
a("ed25519" === e, "only tested with ed25519 so far");
if (!(this instanceof f)) return new f(e);
e = r[e].curve;
this.curve = e;
this.g = e.g;
this.g.precompute(e.n.bitLength() + 1);
this.pointClass = e.point().constructor;
this.encodingLength = Math.ceil(e.n.bitLength() / 8);
this.hash = i.sha512;
}
t.exports = f;
f.prototype.sign = function(e, t) {
e = s(e);
var i = this.keyFromSecret(t), r = this.hashInt(i.messagePrefix(), e), n = this.g.mul(r), a = this.encodePoint(n), o = this.hashInt(a, i.pubBytes(), e).mul(i.priv()), c = r.add(o).umod(this.curve.n);
return this.makeSignature({
R: n,
S: c,
Rencoded: a
});
};
f.prototype.verify = function(e, t, i) {
e = s(e);
t = this.makeSignature(t);
var r = this.keyFromPublic(i), n = this.hashInt(t.Rencoded(), r.pubBytes(), e), a = this.g.mul(t.S());
return t.R().add(r.pub().mul(n)).eq(a);
};
f.prototype.hashInt = function() {
for (var e = this.hash(), t = 0; t < arguments.length; t++) e.update(arguments[t]);
return n.intFromLE(e.digest()).umod(this.curve.n);
};
f.prototype.keyFromPublic = function(e) {
return o.fromPublic(this, e);
};
f.prototype.keyFromSecret = function(e) {
return o.fromSecret(this, e);
};
f.prototype.makeSignature = function(e) {
return e instanceof c ? e : new c(this, e);
};
f.prototype.encodePoint = function(e) {
var t = e.getY().toArray("le", this.encodingLength);
t[this.encodingLength - 1] |= e.getX().isOdd() ? 128 : 0;
return t;
};
f.prototype.decodePoint = function(e) {
var t = (e = n.parseBytes(e)).length - 1, i = e.slice(0, t).concat(-129 & e[t]), r = 0 != (128 & e[t]), a = n.intFromLE(i);
return this.curve.pointFromY(a, r);
};
f.prototype.encodeInt = function(e) {
return e.toArray("le", this.encodingLength);
};
f.prototype.decodeInt = function(e) {
return n.intFromLE(e);
};
f.prototype.isPoint = function(e) {
return e instanceof this.pointClass;
};
}, {
"../curves": 93,
"../utils": 101,
"./key": 98,
"./signature": 99,
"hash.js": 124
} ],