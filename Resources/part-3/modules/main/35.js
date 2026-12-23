35: [ function(e, t, i) {
(function(t) {
var r = e("buffer-xor");
function n(e) {
e._prev = e._cipher.encryptBlock(e._prev);
return e._prev;
}
i.encrypt = function(e, i) {
for (;e._cache.length < i.length; ) e._cache = t.concat([ e._cache, n(e) ]);
var a = e._cache.slice(0, i.length);
e._cache = e._cache.slice(i.length);
return r(i, a);
};
}).call(this, e("buffer").Buffer);
}, {
buffer: 65,
"buffer-xor": 64
} ],