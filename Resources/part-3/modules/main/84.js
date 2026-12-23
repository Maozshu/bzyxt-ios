84: [ function(e, t) {
var i = e("randombytes");
t.exports = m;
m.simpleSieve = b;
m.fermatTest = g;
var r = e("bn.js"), n = new r(24), a = new (e("miller-rabin"))(), s = new r(1), o = new r(2), c = new r(5), f = (new r(16), 
new r(8), new r(10)), h = new r(3), u = (new r(7), new r(11)), d = new r(4), l = (new r(12), 
null);
function p() {
if (null !== l) return l;
var e = [];
e[0] = 2;
for (var t = 1, i = 3; i < 1048576; i += 2) {
for (var r = Math.ceil(Math.sqrt(i)), n = 0; n < t && e[n] <= r && i % e[n] != 0; n++) ;
t !== n && e[n] <= r || (e[t++] = i);
}
l = e;
return e;
}
function b(e) {
for (var t = p(), i = 0; i < t.length; i++) if (0 === e.modn(t[i])) return 0 === e.cmpn(t[i]);
return !0;
}
function g(e) {
var t = r.mont(e);
return 0 === o.toRed(t).redPow(e.subn(1)).fromRed().cmpn(1);
}
function m(e, t) {
if (e < 16) return new r(2 === t || 5 === t ? [ 140, 123 ] : [ 140, 39 ]);
t = new r(t);
for (var l, p; ;) {
l = new r(i(Math.ceil(e / 8)));
for (;l.bitLength() > e; ) l.ishrn(1);
l.isEven() && l.iadd(s);
l.testn(1) || l.iadd(o);
if (t.cmp(o)) {
if (!t.cmp(c)) for (;l.mod(f).cmp(h); ) l.iadd(d);
} else for (;l.mod(n).cmp(u); ) l.iadd(d);
if (b(p = l.shrn(1)) && b(l) && g(p) && g(l) && a.test(p) && a.test(l)) return l;
}
}
}, {
"bn.js": 86,
"miller-rabin": 140,
randombytes: 164
} ],