153: [ function(e, t) {
var i = e("create-hash/md5"), r = e("ripemd160"), n = e("sha.js"), a = e("safe-buffer").Buffer, s = e("./precondition"), o = e("./default-encoding"), c = e("./to-buffer"), f = a.alloc(128), h = {
md5: 16,
sha1: 20,
sha224: 28,
sha256: 32,
sha384: 48,
sha512: 64,
rmd160: 20,
ripemd160: 20
};
function u(e, t, i) {
var r = d(e), n = "sha512" === e || "sha384" === e ? 128 : 64;
t.length > n ? t = r(t) : t.length < n && (t = a.concat([ t, f ], n));
for (var s = a.allocUnsafe(n + h[e]), o = a.allocUnsafe(n + h[e]), c = 0; c < n; c++) {
s[c] = 54 ^ t[c];
o[c] = 92 ^ t[c];
}
var u = a.allocUnsafe(n + i + 4);
s.copy(u, 0, 0, n);
this.ipad1 = u;
this.ipad2 = s;
this.opad = o;
this.alg = e;
this.blocksize = n;
this.hash = r;
this.size = h[e];
}
u.prototype.run = function(e, t) {
e.copy(t, this.blocksize);
this.hash(t).copy(this.opad, this.blocksize);
return this.hash(this.opad);
};
function d(e) {
return "rmd160" === e || "ripemd160" === e ? function(e) {
return new r().update(e).digest();
} : "md5" === e ? i : function(t) {
return n(e).update(t).digest();
};
}
t.exports = function(e, t, i, r, n) {
s(i, r);
var f = new u(n = n || "sha1", e = c(e, o, "Password"), (t = c(t, o, "Salt")).length), d = a.allocUnsafe(r), l = a.allocUnsafe(t.length + 4);
t.copy(l, 0, 0, t.length);
for (var p = 0, b = h[n], g = Math.ceil(r / b), m = 1; m <= g; m++) {
l.writeUInt32BE(m, t.length);
for (var v = f.run(l, f.ipad1), y = v, _ = 1; _ < i; _++) {
y = f.run(y, f.ipad2);
for (var w = 0; w < b; w++) v[w] ^= y[w];
}
v.copy(d, p);
p += b;
}
return d;
};
}, {
"./default-encoding": 151,
"./precondition": 152,
"./to-buffer": 154,
"create-hash/md5": 72,
ripemd160: 181,
"safe-buffer": 182,
"sha.js": 185
} ],