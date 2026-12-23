160: [ function(e, t) {
var i = e("parse-asn1"), r = e("./mgf"), n = e("./xor"), a = e("bn.js"), s = e("browserify-rsa"), o = e("create-hash"), c = e("./withPublic"), f = e("safe-buffer").Buffer;
t.exports = function(e, t, r) {
var n;
n = e.padding ? e.padding : r ? 1 : 4;
var o, d = i(e), l = d.modulus.byteLength();
if (t.length > l || new a(t).cmp(d.modulus) >= 0) throw new Error("decryption error");
o = r ? c(new a(t), d) : s(t, d);
var p = f.alloc(l - o.length);
o = f.concat([ p, o ], l);
if (4 === n) return h(d, o);
if (1 === n) return u(0, o, r);
if (3 === n) return o;
throw new Error("unknown padding");
};
function h(e, t) {
var i = e.modulus.byteLength(), a = o("sha1").update(f.alloc(0)).digest(), s = a.length;
if (0 !== t[0]) throw new Error("decryption error");
var c = t.slice(1, s + 1), h = t.slice(s + 1), u = n(c, r(h, s)), l = n(h, r(u, i - s - 1));
if (d(a, l.slice(0, s))) throw new Error("decryption error");
for (var p = s; 0 === l[p]; ) p++;
if (1 !== l[p++]) throw new Error("decryption error");
return l.slice(p);
}
function u(e, t, i) {
for (var r = t.slice(0, 2), n = 2, a = 0; 0 !== t[n++]; ) if (n >= t.length) {
a++;
break;
}
var s = t.slice(2, n - 1);
("0002" !== r.toString("hex") && !i || "0001" !== r.toString("hex") && i) && a++;
s.length < 8 && a++;
if (a) throw new Error("decryption error");
return t.slice(n);
}
function d(e, t) {
e = f.from(e);
t = f.from(t);
var i = 0, r = e.length;
if (e.length !== t.length) {
i++;
r = Math.min(e.length, t.length);
}
for (var n = -1; ++n < r; ) i += e[n] ^ t[n];
return i;
}
}, {
"./mgf": 158,
"./withPublic": 162,
"./xor": 163,
"bn.js": 159,
"browserify-rsa": 40,
"create-hash": 71,
"parse-asn1": 148,
"safe-buffer": 182
} ],