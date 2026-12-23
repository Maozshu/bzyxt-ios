77: [ function(e, t, i) {
"use strict";
var r = e("minimalistic-assert"), n = e("inherits"), a = {};
function s(e) {
r.equal(e.length, 8, "Invalid IV length");
this.iv = new Array(8);
for (var t = 0; t < this.iv.length; t++) this.iv[t] = e[t];
}
i.instantiate = function(e) {
function t(t) {
e.call(this, t);
this._cbcInit();
}
n(t, e);
for (var i = Object.keys(a), r = 0; r < i.length; r++) {
var s = i[r];
t.prototype[s] = a[s];
}
t.create = function(e) {
return new t(e);
};
return t;
};
a._cbcInit = function() {
var e = new s(this.options.iv);
this._cbcState = e;
};
a._update = function(e, t, i, r) {
var n = this._cbcState, a = this.constructor.super_.prototype, s = n.iv;
if ("encrypt" === this.type) {
for (var o = 0; o < this.blockSize; o++) s[o] ^= e[t + o];
a._update.call(this, s, 0, i, r);
for (o = 0; o < this.blockSize; o++) s[o] = i[r + o];
} else {
a._update.call(this, e, t, i, r);
for (o = 0; o < this.blockSize; o++) i[r + o] ^= s[o];
for (o = 0; o < this.blockSize; o++) s[o] = e[t + o];
}
};
}, {
inherits: 138,
"minimalistic-assert": 142
} ],