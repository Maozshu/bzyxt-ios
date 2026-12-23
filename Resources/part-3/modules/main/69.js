69: [ function(e, t) {
(function(i) {
var r = e("elliptic"), n = e("bn.js");
t.exports = function(e) {
return new s(e);
};
var a = {
secp256k1: {
name: "secp256k1",
byteLength: 32
},
secp224r1: {
name: "p224",
byteLength: 28
},
prime256v1: {
name: "p256",
byteLength: 32
},
prime192v1: {
name: "p192",
byteLength: 24
},
ed25519: {
name: "ed25519",
byteLength: 32
},
secp384r1: {
name: "p384",
byteLength: 48
},
secp521r1: {
name: "p521",
byteLength: 66
}
};
a.p224 = a.secp224r1;
a.p256 = a.secp256r1 = a.prime256v1;
a.p192 = a.secp192r1 = a.prime192v1;
a.p384 = a.secp384r1;
a.p521 = a.secp521r1;
function s(e) {
this.curveType = a[e];
this.curveType || (this.curveType = {
name: e
});
this.curve = new r.ec(this.curveType.name);
this.keys = void 0;
}
s.prototype.generateKeys = function(e, t) {
this.keys = this.curve.genKeyPair();
return this.getPublicKey(e, t);
};
s.prototype.computeSecret = function(e, t, r) {
t = t || "utf8";
i.isBuffer(e) || (e = new i(e, t));
return o(this.curve.keyFromPublic(e).getPublic().mul(this.keys.getPrivate()).getX(), r, this.curveType.byteLength);
};
s.prototype.getPublicKey = function(e, t) {
var i = this.keys.getPublic("compressed" === t, !0);
"hybrid" === t && (i[i.length - 1] % 2 ? i[0] = 7 : i[0] = 6);
return o(i, e);
};
s.prototype.getPrivateKey = function(e) {
return o(this.keys.getPrivate(), e);
};
s.prototype.setPublicKey = function(e, t) {
t = t || "utf8";
i.isBuffer(e) || (e = new i(e, t));
this.keys._importPublic(e);
return this;
};
s.prototype.setPrivateKey = function(e, t) {
t = t || "utf8";
i.isBuffer(e) || (e = new i(e, t));
var r = new n(e);
r = r.toString(16);
this.keys = this.curve.genKeyPair();
this.keys._importPrivate(r);
return this;
};
function o(e, t, r) {
Array.isArray(e) || (e = e.toArray());
var n = new i(e);
if (r && n.length < r) {
var a = new i(r - n.length);
a.fill(0);
n = i.concat([ a, n ]);
}
return t ? n.toString(t) : n;
}
}).call(this, e("buffer").Buffer);
}, {
"bn.js": 70,
buffer: 65,
elliptic: 87
} ],