80: [ function(e, t) {
"use strict";
var i = e("minimalistic-assert"), r = e("inherits"), n = e("./cipher"), a = e("./des");
function s(e, t) {
i.equal(t.length, 24, "Invalid key length");
var r = t.slice(0, 8), n = t.slice(8, 16), s = t.slice(16, 24);
this.ciphers = "encrypt" === e ? [ a.create({
type: "encrypt",
key: r
}), a.create({
type: "decrypt",
key: n
}), a.create({
type: "encrypt",
key: s
}) ] : [ a.create({
type: "decrypt",
key: s
}), a.create({
type: "encrypt",
key: n
}), a.create({
type: "decrypt",
key: r
}) ];
}
function o(e) {
n.call(this, e);
var t = new s(this.type, this.options.key);
this._edeState = t;
}
r(o, n);
t.exports = o;
o.create = function(e) {
return new o(e);
};
o.prototype._update = function(e, t, i, r) {
var n = this._edeState;
n.ciphers[0]._update(e, t, i, r);
n.ciphers[1]._update(i, r, i, r);
n.ciphers[2]._update(i, r, i, r);
};
o.prototype._pad = a.prototype._pad;
o.prototype._unpad = a.prototype._unpad;
}, {
"./cipher": 78,
"./des": 79,
inherits: 138,
"minimalistic-assert": 142
} ],