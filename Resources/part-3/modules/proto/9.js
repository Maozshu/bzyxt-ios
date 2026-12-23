9: [ function(e, r) {
r.exports = function(e, r, a) {
var o = a || 8192, t = o >>> 1, n = null, s = o;
return function(a) {
if (a < 1 || a > t) return e(a);
if (s + a > o) {
n = e(o);
s = 0;
}
var c = r.call(n, s, s += a);
7 & s && (s = 1 + (7 | s));
return c;
};
};
}, {} ],