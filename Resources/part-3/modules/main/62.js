62: [ function(e, t, i) {
var r = e("buffer"), n = r.Buffer;
function a(e, t) {
for (var i in e) t[i] = e[i];
}
if (n.from && n.alloc && n.allocUnsafe && n.allocUnsafeSlow) t.exports = r; else {
a(r, i);
i.Buffer = s;
}
function s(e, t, i) {
return n(e, t, i);
}
s.prototype = Object.create(n.prototype);
a(n, s);
s.from = function(e, t, i) {
if ("number" == typeof e) throw new TypeError("Argument must not be a number");
return n(e, t, i);
};
s.alloc = function(e, t, i) {
if ("number" != typeof e) throw new TypeError("Argument must be a number");
var r = n(e);
void 0 !== t ? "string" == typeof i ? r.fill(t, i) : r.fill(t) : r.fill(0);
return r;
};
s.allocUnsafe = function(e) {
if ("number" != typeof e) throw new TypeError("Argument must be a number");
return n(e);
};
s.allocUnsafeSlow = function(e) {
if ("number" != typeof e) throw new TypeError("Argument must be a number");
return r.SlowBuffer(e);
};
}, {
buffer: 65
} ],