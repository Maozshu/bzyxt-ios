101: [ function(e, t, i) {
"use strict";
var r = i, n = e("bn.js"), a = e("minimalistic-assert"), s = e("minimalistic-crypto-utils");
r.assert = a;
r.toArray = s.toArray;
r.zero2 = s.zero2;
r.toHex = s.toHex;
r.encode = s.encode;
r.getNAF = function(e, t, i) {
var r = new Array(Math.max(e.bitLength(), i) + 1);
r.fill(0);
for (var n = 1 << t + 1, a = e.clone(), s = 0; s < r.length; s++) {
var o, c = a.andln(n - 1);
if (a.isOdd()) {
o = c > (n >> 1) - 1 ? (n >> 1) - c : c;
a.isubn(o);
} else o = 0;
r[s] = o;
a.iushrn(1);
}
return r;
};
r.getJSF = function(e, t) {
var i = [ [], [] ];
e = e.clone();
t = t.clone();
for (var r, n = 0, a = 0; e.cmpn(-n) > 0 || t.cmpn(-a) > 0; ) {
var s, o, c = e.andln(3) + n & 3, f = t.andln(3) + a & 3;
3 === c && (c = -1);
3 === f && (f = -1);
s = 0 == (1 & c) ? 0 : 3 != (r = e.andln(7) + n & 7) && 5 !== r || 2 !== f ? c : -c;
i[0].push(s);
o = 0 == (1 & f) ? 0 : 3 != (r = t.andln(7) + a & 7) && 5 !== r || 2 !== c ? f : -f;
i[1].push(o);
2 * n === s + 1 && (n = 1 - n);
2 * a === o + 1 && (a = 1 - a);
e.iushrn(1);
t.iushrn(1);
}
return i;
};
r.cachedProperty = function(e, t, i) {
var r = "_" + t;
e.prototype[t] = function() {
return void 0 !== this[r] ? this[r] : this[r] = i.call(this);
};
};
r.parseBytes = function(e) {
return "string" == typeof e ? r.toArray(e, "hex") : e;
};
r.intFromLE = function(e) {
return new n(e, "hex", "le");
};
}, {
"bn.js": 102,
"minimalistic-assert": 142,
"minimalistic-crypto-utils": 143
} ],