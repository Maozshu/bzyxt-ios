158: [ function(e, t) {
var i = e("create-hash"), r = e("safe-buffer").Buffer;
t.exports = function(e, t) {
for (var a, s = r.alloc(0), o = 0; s.length < t; ) {
a = n(o++);
s = r.concat([ s, i("sha1").update(e).update(a).digest() ]);
}
return s.slice(0, t);
};
function n(e) {
var t = r.allocUnsafe(4);
t.writeUInt32BE(e, 0);
return t;
}
}, {
"create-hash": 71,
"safe-buffer": 182
} ],