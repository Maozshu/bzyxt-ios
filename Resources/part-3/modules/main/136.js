136: [ function(e, t) {
"use strict";
var i = e("hash.js"), r = e("minimalistic-crypto-utils"), n = e("minimalistic-assert");
function a(e) {
if (!(this instanceof a)) return new a(e);
this.hash = e.hash;
this.predResist = !!e.predResist;
this.outLen = this.hash.outSize;
this.minEntropy = e.minEntropy || this.hash.hmacStrength;
this._reseed = null;
this.reseedInterval = null;
this.K = null;
this.V = null;
var t = r.toArray(e.entropy, e.entropyEnc || "hex"), i = r.toArray(e.nonce, e.nonceEnc || "hex"), s = r.toArray(e.pers, e.persEnc || "hex");
n(t.length >= this.minEntropy / 8, "Not enough entropy. Minimum is: " + this.minEntropy + " bits");
this._init(t, i, s);
}
t.exports = a;
a.prototype._init = function(e, t, i) {
var r = e.concat(t).concat(i);
this.K = new Array(this.outLen / 8);
this.V = new Array(this.outLen / 8);
for (var n = 0; n < this.V.length; n++) {
this.K[n] = 0;
this.V[n] = 1;
}
this._update(r);
this._reseed = 1;
this.reseedInterval = 281474976710656;
};
a.prototype._hmac = function() {
return new i.hmac(this.hash, this.K);
};
a.prototype._update = function(e) {
var t = this._hmac().update(this.V).update([ 0 ]);
e && (t = t.update(e));
this.K = t.digest();
this.V = this._hmac().update(this.V).digest();
if (e) {
this.K = this._hmac().update(this.V).update([ 1 ]).update(e).digest();
this.V = this._hmac().update(this.V).digest();
}
};
a.prototype.reseed = function(e, t, i, a) {
if ("string" != typeof t) {
a = i;
i = t;
t = null;
}
e = r.toArray(e, t);
i = r.toArray(i, a);
n(e.length >= this.minEntropy / 8, "Not enough entropy. Minimum is: " + this.minEntropy + " bits");
this._update(e.concat(i || []));
this._reseed = 1;
};
a.prototype.generate = function(e, t, i, n) {
if (this._reseed > this.reseedInterval) throw new Error("Reseed is required");
if ("string" != typeof t) {
n = i;
i = t;
t = null;
}
if (i) {
i = r.toArray(i, n || "hex");
this._update(i);
}
for (var a = []; a.length < e; ) {
this.V = this._hmac().update(this.V).digest();
a = a.concat(this.V);
}
var s = a.slice(0, e);
this._update(i);
this._reseed++;
return r.encode(s, t);
};
}, {
"hash.js": 124,
"minimalistic-assert": 142,
"minimalistic-crypto-utils": 143
} ],