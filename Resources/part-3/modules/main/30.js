30: [ function(e, t, i) {
var r = e("safe-buffer").Buffer;
function n(e, t, i) {
var n = e._cipher.encryptBlock(e._prev)[0] ^ t;
e._prev = r.concat([ e._prev.slice(1), r.from([ i ? t : n ]) ]);
return n;
}
i.encrypt = function(e, t, i) {
for (var a = t.length, s = r.allocUnsafe(a), o = -1; ++o < a; ) s[o] = n(e, t[o], i);
return s;
};
}, {
"safe-buffer": 182
} ],