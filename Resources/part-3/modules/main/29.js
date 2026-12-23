29: [ function(e, t, i) {
var r = e("safe-buffer").Buffer;
function n(e, t, i) {
for (var r, n, s = -1, o = 0; ++s < 8; ) {
r = t & 1 << 7 - s ? 128 : 0;
o += (128 & (n = e._cipher.encryptBlock(e._prev)[0] ^ r)) >> s % 8;
e._prev = a(e._prev, i ? r : n);
}
return o;
}
function a(e, t) {
var i = e.length, n = -1, a = r.allocUnsafe(e.length);
e = r.concat([ e, r.from([ t ]) ]);
for (;++n < i; ) a[n] = e[n] << 1 | e[n + 1] >> 7;
return a;
}
i.encrypt = function(e, t, i) {
for (var a = t.length, s = r.allocUnsafe(a), o = -1; ++o < a; ) s[o] = n(e, t[o], i);
return s;
};
}, {
"safe-buffer": 182
} ],