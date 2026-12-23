83: [ function(e, t) {
(function(i) {
var r = e("bn.js"), n = new (e("miller-rabin"))(), a = new r(24), s = new r(11), o = new r(10), c = new r(3), f = new r(7), h = e("./generatePrime"), u = e("randombytes");
t.exports = g;
function d(e, t) {
t = t || "utf8";
i.isBuffer(e) || (e = new i(e, t));
this._pub = new r(e);
return this;
}
function l(e, t) {
t = t || "utf8";
i.isBuffer(e) || (e = new i(e, t));
this._priv = new r(e);
return this;
}
var p = {};
function b(e, t) {
var i = t.toString("hex"), r = [ i, e.toString(16) ].join("_");
if (r in p) return p[r];
var u, d = 0;
if (e.isEven() || !h.simpleSieve || !h.fermatTest(e) || !n.test(e)) {
d += 1;
d += "02" === i || "05" === i ? 8 : 4;
p[r] = d;
return d;
}
n.test(e.shrn(1)) || (d += 2);
switch (i) {
case "02":
e.mod(a).cmp(s) && (d += 8);
break;

case "05":
(u = e.mod(o)).cmp(c) && u.cmp(f) && (d += 8);
break;

default:
d += 4;
}
p[r] = d;
return d;
}
function g(e, t, i) {
this.setGenerator(t);
this.__prime = new r(e);
this._prime = r.mont(this.__prime);
this._primeLen = e.length;
this._pub = void 0;
this._priv = void 0;
this._primeCode = void 0;
if (i) {
this.setPublicKey = d;
this.setPrivateKey = l;
} else this._primeCode = 8;
}
Object.defineProperty(g.prototype, "verifyError", {
enumerable: !0,
get: function() {
"number" != typeof this._primeCode && (this._primeCode = b(this.__prime, this.__gen));
return this._primeCode;
}
});
g.prototype.generateKeys = function() {
this._priv || (this._priv = new r(u(this._primeLen)));
this._pub = this._gen.toRed(this._prime).redPow(this._priv).fromRed();
return this.getPublicKey();
};
g.prototype.computeSecret = function(e) {
var t = (e = (e = new r(e)).toRed(this._prime)).redPow(this._priv).fromRed(), n = new i(t.toArray()), a = this.getPrime();
if (n.length < a.length) {
var s = new i(a.length - n.length);
s.fill(0);
n = i.concat([ s, n ]);
}
return n;
};
g.prototype.getPublicKey = function(e) {
return m(this._pub, e);
};
g.prototype.getPrivateKey = function(e) {
return m(this._priv, e);
};
g.prototype.getPrime = function(e) {
return m(this.__prime, e);
};
g.prototype.getGenerator = function(e) {
return m(this._gen, e);
};
g.prototype.setGenerator = function(e, t) {
t = t || "utf8";
i.isBuffer(e) || (e = new i(e, t));
this.__gen = e;
this._gen = new r(e);
return this;
};
function m(e, t) {
var r = new i(e.toArray());
return t ? r.toString(t) : r;
}
}).call(this, e("buffer").Buffer);
}, {
"./generatePrime": 84,
"bn.js": 86,
buffer: 65,
"miller-rabin": 140,
randombytes: 164
} ],