64: [ function(e, t) {
(function(e) {
t.exports = function(t, i) {
for (var r = Math.min(t.length, i.length), n = new e(r), a = 0; a < r; ++a) n[a] = t[a] ^ i[a];
return n;
};
}).call(this, e("buffer").Buffer);
}, {
buffer: 65
} ],