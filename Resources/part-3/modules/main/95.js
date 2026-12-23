95: [ function(e, t) {
"use strict";
var i = e("bn.js"), r = e("../utils").assert;
function n(e, t) {
this.ec = e;
this.priv = null;
this.pub = null;
t.priv && this._importPrivate(t.priv, t.privEnc);
t.pub && this._importPublic(t.pub, t.pubEnc);
}
t.exports = n;
n.fromPublic = function(e, t, i) {
return t instanceof n ? t : new n(e, {
pub: t,
pubEnc: i
});
};
n.fromPrivate = function(e, t, i) {
return t instanceof n ? t : new n(e, {
priv: t,
privEnc: i
});
};
n.prototype.validate = function() {
var e = this.getPublic();
return e.isInfinity() ? {
result: !1,
reason: "Invalid public key"
} : e.validate() ? e.mul(this.ec.curve.n).isInfinity() ? {
result: !0,
reason: null
} : {
result: !1,
reason: "Public key * N != O"
} : {
result: !1,
reason: "Public key is not a point"
};
};
n.prototype.getPublic = function(e, t) {
if ("string" == typeof e) {
t = e;
e = null;
}
this.pub || (this.pub = this.ec.g.mul(this.priv));
return t ? this.pub.encode(t, e) : this.pub;
};
n.prototype.getPrivate = function(e) {
return "hex" === e ? this.priv.toString(16, 2) : this.priv;
};
n.prototype._importPrivate = function(e, t) {
this.priv = new i(e, t || 16);
this.priv = this.priv.umod(this.ec.curve.n);
};
n.prototype._importPublic = function(e, t) {
if (e.x || e.y) {
"mont" === this.ec.curve.type ? r(e.x, "Need x coordinate") : "short" !== this.ec.curve.type && "edwards" !== this.ec.curve.type || r(e.x && e.y, "Need both x and y coordinate");
this.pub = this.ec.curve.point(e.x, e.y);
} else this.pub = this.ec.curve.decodePoint(e, t);
};
n.prototype.derive = function(e) {
e.validate() || r(e.validate(), "public point not validated");
return e.mul(this.priv).getX();
};
n.prototype.sign = function(e, t, i) {
return this.ec.sign(e, this, t, i);
};
n.prototype.verify = function(e, t) {
return this.ec.verify(e, t, this);
};
n.prototype.inspect = function() {
return "<Key priv: " + (this.priv && this.priv.toString(16, 2)) + " pub: " + (this.pub && this.pub.inspect()) + " >";
};
}, {
"../utils": 101,
"bn.js": 102
} ],