79: [ function(e, t) {
"use strict";
var i = e("minimalistic-assert"), r = e("inherits"), n = e("./utils"), a = e("./cipher");
function s() {
this.tmp = new Array(2);
this.keys = null;
}
function o(e) {
a.call(this, e);
var t = new s();
this._desState = t;
this.deriveKeys(t, e.key);
}
r(o, a);
t.exports = o;
o.create = function(e) {
return new o(e);
};
var c = [ 1, 1, 2, 2, 2, 2, 2, 2, 1, 2, 2, 2, 2, 2, 2, 1 ];
o.prototype.deriveKeys = function(e, t) {
e.keys = new Array(32);
i.equal(t.length, this.blockSize, "Invalid key length");
var r = n.readUInt32BE(t, 0), a = n.readUInt32BE(t, 4);
n.pc1(r, a, e.tmp, 0);
r = e.tmp[0];
a = e.tmp[1];
for (var s = 0; s < e.keys.length; s += 2) {
var o = c[s >>> 1];
r = n.r28shl(r, o);
a = n.r28shl(a, o);
n.pc2(r, a, e.keys, s);
}
};
o.prototype._update = function(e, t, i, r) {
var a = this._desState, s = n.readUInt32BE(e, t), o = n.readUInt32BE(e, t + 4);
n.ip(s, o, a.tmp, 0);
s = a.tmp[0];
o = a.tmp[1];
"encrypt" === this.type ? this._encrypt(a, s, o, a.tmp, 0) : this._decrypt(a, s, o, a.tmp, 0);
s = a.tmp[0];
o = a.tmp[1];
n.writeUInt32BE(i, s, r);
n.writeUInt32BE(i, o, r + 4);
};
o.prototype._pad = function(e, t) {
for (var i = e.length - t, r = t; r < e.length; r++) e[r] = i;
return !0;
};
o.prototype._unpad = function(e) {
for (var t = e[e.length - 1], r = e.length - t; r < e.length; r++) i.equal(e[r], t);
return e.slice(0, e.length - t);
};
o.prototype._encrypt = function(e, t, i, r, a) {
for (var s = t, o = i, c = 0; c < e.keys.length; c += 2) {
var f = e.keys[c], h = e.keys[c + 1];
n.expand(o, e.tmp, 0);
f ^= e.tmp[0];
h ^= e.tmp[1];
var u = n.substitute(f, h), d = o;
o = (s ^ n.permute(u)) >>> 0;
s = d;
}
n.rip(o, s, r, a);
};
o.prototype._decrypt = function(e, t, i, r, a) {
for (var s = i, o = t, c = e.keys.length - 2; c >= 0; c -= 2) {
var f = e.keys[c], h = e.keys[c + 1];
n.expand(s, e.tmp, 0);
f ^= e.tmp[0];
h ^= e.tmp[1];
var u = n.substitute(f, h), d = s;
s = (o ^ n.permute(u)) >>> 0;
o = d;
}
n.rip(s, o, r, a);
};
}, {
"./cipher": 78,
"./utils": 81,
inherits: 138,
"minimalistic-assert": 142
} ],