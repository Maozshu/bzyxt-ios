31: [ function(e, t, i) {
var r = e("buffer-xor"), n = e("safe-buffer").Buffer, a = e("../incr32");
function s(e) {
var t = e._cipher.encryptBlockRaw(e._prev);
a(e._prev);
return t;
}
i.encrypt = function(e, t) {
var i = Math.ceil(t.length / 16), a = e._cache.length;
e._cache = n.concat([ e._cache, n.allocUnsafe(16 * i) ]);
for (var o = 0; o < i; o++) {
var c = s(e), f = a + 16 * o;
e._cache.writeUInt32BE(c[0], f + 0);
e._cache.writeUInt32BE(c[1], f + 4);
e._cache.writeUInt32BE(c[2], f + 8);
e._cache.writeUInt32BE(c[3], f + 12);
}
var h = e._cache.slice(0, t.length);
e._cache = e._cache.slice(t.length);
return r(t, h);
};
}, {
"../incr32": 26,
"buffer-xor": 64,
"safe-buffer": 182
} ],