82: [ function(e, t, i) {
(function(t) {
var r = e("./lib/generatePrime"), n = e("./lib/primes.json"), a = e("./lib/dh"), s = {
binary: !0,
hex: !0,
base64: !0
};
i.DiffieHellmanGroup = i.createDiffieHellmanGroup = i.getDiffieHellman = function(e) {
var i = new t(n[e].prime, "hex"), r = new t(n[e].gen, "hex");
return new a(i, r);
};
i.createDiffieHellman = i.DiffieHellman = function e(i, n, o, c) {
if (t.isBuffer(n) || void 0 === s[n]) return e(i, "binary", n, o);
n = n || "binary";
c = c || "binary";
o = o || new t([ 2 ]);
t.isBuffer(o) || (o = new t(o, c));
if ("number" == typeof i) return new a(r(i, o), o, !0);
t.isBuffer(i) || (i = new t(i, n));
return new a(i, o, !0);
};
}).call(this, e("buffer").Buffer);
}, {
"./lib/dh": 83,
"./lib/generatePrime": 84,
"./lib/primes.json": 85,
buffer: 65
} ],