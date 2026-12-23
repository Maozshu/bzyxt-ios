40: [ function(e, t) {
(function(i) {
var r = e("bn.js"), n = e("randombytes");
function a(e) {
var t = s(e);
return {
blinder: t.toRed(r.mont(e.modulus)).redPow(new r(e.publicExponent)).fromRed(),
unblinder: t.invm(e.modulus)
};
}
function s(e) {
var t, i = e.modulus.byteLength();
do {
t = new r(n(i));
} while (t.cmp(e.modulus) >= 0 || !t.umod(e.prime1) || !t.umod(e.prime2));
return t;
}
function o(e, t) {
var n = a(t), s = t.modulus.byteLength(), o = new r(e).mul(n.blinder).umod(t.modulus), c = o.toRed(r.mont(t.prime1)), f = o.toRed(r.mont(t.prime2)), h = t.coefficient, u = t.prime1, d = t.prime2, l = c.redPow(t.exponent1).fromRed(), p = f.redPow(t.exponent2).fromRed(), b = l.isub(p).imul(h).umod(u).imul(d);
return p.iadd(b).imul(n.unblinder).umod(t.modulus).toArrayLike(i, "be", s);
}
o.getr = s;
t.exports = o;
}).call(this, e("buffer").Buffer);
}, {
"bn.js": 17,
buffer: 65,
randombytes: 164
} ],