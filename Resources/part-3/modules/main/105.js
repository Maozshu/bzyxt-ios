105: [ function(e, t) {
var i = e("safe-buffer").Buffer, r = e("md5.js");
t.exports = function(e, t, n, a) {
i.isBuffer(e) || (e = i.from(e, "binary"));
if (t) {
i.isBuffer(t) || (t = i.from(t, "binary"));
if (8 !== t.length) throw new RangeError("salt should be Buffer with 8 byte length");
}
for (var s = n / 8, o = i.alloc(s), c = i.alloc(a || 0), f = i.alloc(0); s > 0 || a > 0; ) {
var h = new r();
h.update(f);
h.update(e);
t && h.update(t);
f = h.digest();
var u = 0;
if (s > 0) {
var d = o.length - s;
u = Math.min(s, f.length);
f.copy(o, d, 0, u);
s -= u;
}
if (u < f.length && a > 0) {
var l = c.length - a, p = Math.min(a, f.length - u);
f.copy(c, l, u, u + p);
a -= p;
}
}
f.fill(0);
return {
key: o,
iv: c
};
};
}, {
"md5.js": 139,
"safe-buffer": 182
} ],