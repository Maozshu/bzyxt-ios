96: [ function(e, t) {
"use strict";
var i = e("bn.js"), r = e("../utils"), n = r.assert;
function a(e, t) {
if (e instanceof a) return e;
if (!this._importDER(e, t)) {
n(e.r && e.s, "Signature without r or s");
this.r = new i(e.r, 16);
this.s = new i(e.s, 16);
void 0 === e.recoveryParam ? this.recoveryParam = null : this.recoveryParam = e.recoveryParam;
}
}
t.exports = a;
function s() {
this.place = 0;
}
function o(e, t) {
var i = e[t.place++];
if (!(128 & i)) return i;
var r = 15 & i;
if (0 === r || r > 4) return !1;
for (var n = 0, a = 0, s = t.place; a < r; a++, s++) {
n <<= 8;
n |= e[s];
n >>>= 0;
}
if (n <= 127) return !1;
t.place = s;
return n;
}
function c(e) {
for (var t = 0, i = e.length - 1; !e[t] && !(128 & e[t + 1]) && t < i; ) t++;
return 0 === t ? e : e.slice(t);
}
a.prototype._importDER = function(e, t) {
e = r.toArray(e, t);
var n = new s();
if (48 !== e[n.place++]) return !1;
var a = o(e, n);
if (!1 === a) return !1;
if (a + n.place !== e.length) return !1;
if (2 !== e[n.place++]) return !1;
var c = o(e, n);
if (!1 === c) return !1;
var f = e.slice(n.place, c + n.place);
n.place += c;
if (2 !== e[n.place++]) return !1;
var h = o(e, n);
if (!1 === h) return !1;
if (e.length !== h + n.place) return !1;
var u = e.slice(n.place, h + n.place);
if (0 === f[0]) {
if (!(128 & f[1])) return !1;
f = f.slice(1);
}
if (0 === u[0]) {
if (!(128 & u[1])) return !1;
u = u.slice(1);
}
this.r = new i(f);
this.s = new i(u);
this.recoveryParam = null;
return !0;
};
function f(e, t) {
if (t < 128) e.push(t); else {
var i = 1 + (Math.log(t) / Math.LN2 >>> 3);
e.push(128 | i);
for (;--i; ) e.push(t >>> (i << 3) & 255);
e.push(t);
}
}
a.prototype.toDER = function(e) {
var t = this.r.toArray(), i = this.s.toArray();
128 & t[0] && (t = [ 0 ].concat(t));
128 & i[0] && (i = [ 0 ].concat(i));
t = c(t);
i = c(i);
for (;!(i[0] || 128 & i[1]); ) i = i.slice(1);
var n = [ 2 ];
f(n, t.length);
(n = n.concat(t)).push(2);
f(n, i.length);
var a = n.concat(i), s = [ 48 ];
f(s, a.length);
s = s.concat(a);
return r.encode(s, e);
};
}, {
"../utils": 101,
"bn.js": 102
} ],