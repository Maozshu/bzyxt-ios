28: [ function(e, t, i) {
var r = e("safe-buffer").Buffer, n = e("buffer-xor");
function a(e, t, i) {
var a = t.length, s = n(t, e._cache);
e._cache = e._cache.slice(a);
e._prev = r.concat([ e._prev, i ? t : s ]);
return s;
}
i.encrypt = function(e, t, i) {
for (var n, s = r.allocUnsafe(0); t.length; ) {
if (0 === e._cache.length) {
e._cache = e._cipher.encryptBlock(e._prev);
e._prev = r.allocUnsafe(0);
}
if (!(e._cache.length <= t.length)) {
s = r.concat([ s, a(e, t, i) ]);
break;
}
n = e._cache.length;
s = r.concat([ s, a(e, t.slice(0, n), i) ]);
t = t.slice(n);
}
return s;
};
}, {
"buffer-xor": 64,
"safe-buffer": 182
} ],