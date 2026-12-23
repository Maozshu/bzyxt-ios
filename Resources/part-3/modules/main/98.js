98: [ function(e, t) {
"use strict";
var i = e("../utils"), r = i.assert, n = i.parseBytes, a = i.cachedProperty;
function s(e, t) {
this.eddsa = e;
this._secret = n(t.secret);
e.isPoint(t.pub) ? this._pub = t.pub : this._pubBytes = n(t.pub);
}
s.fromPublic = function(e, t) {
return t instanceof s ? t : new s(e, {
pub: t
});
};
s.fromSecret = function(e, t) {
return t instanceof s ? t : new s(e, {
secret: t
});
};
s.prototype.secret = function() {
return this._secret;
};
a(s, "pubBytes", function() {
return this.eddsa.encodePoint(this.pub());
});
a(s, "pub", function() {
return this._pubBytes ? this.eddsa.decodePoint(this._pubBytes) : this.eddsa.g.mul(this.priv());
});
a(s, "privBytes", function() {
var e = this.eddsa, t = this.hash(), i = e.encodingLength - 1, r = t.slice(0, e.encodingLength);
r[0] &= 248;
r[i] &= 127;
r[i] |= 64;
return r;
});
a(s, "priv", function() {
return this.eddsa.decodeInt(this.privBytes());
});
a(s, "hash", function() {
return this.eddsa.hash().update(this.secret()).digest();
});
a(s, "messagePrefix", function() {
return this.hash().slice(this.eddsa.encodingLength);
});
s.prototype.sign = function(e) {
r(this._secret, "KeyPair can only verify");
return this.eddsa.sign(e, this);
};
s.prototype.verify = function(e, t) {
return this.eddsa.verify(e, t, this);
};
s.prototype.getSecret = function(e) {
r(this._secret, "KeyPair is public only");
return i.encode(this.secret(), e);
};
s.prototype.getPublic = function(e) {
return i.encode(this.pubBytes(), e);
};
t.exports = s;
}, {
"../utils": 101
} ],