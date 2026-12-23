1: [ function(e, r) {
r.exports = function(e, r) {
for (var a = new Array(arguments.length - 1), o = 0, t = 2, n = !0; t < arguments.length; ) a[o++] = arguments[t++];
return new Promise(function(t, s) {
a[o] = function(e) {
if (n) {
n = !1;
if (e) s(e); else {
for (var r = new Array(arguments.length - 1), a = 0; a < r.length; ) r[a++] = arguments[a];
t.apply(null, r);
}
}
};
try {
e.apply(r || null, a);
} catch (e) {
if (n) {
n = !1;
s(e);
}
}
});
};
}, {} ],