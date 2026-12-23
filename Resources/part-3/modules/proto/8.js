8: [ function(e, r, a) {
var o = a, t = o.isAbsolute = function(e) {
return /^(?:\/|\w+:)/.test(e);
}, n = o.normalize = function(e) {
var r = (e = e.replace(/\\/g, "/").replace(/\/{2,}/g, "/")).split("/"), a = t(e), o = "";
a && (o = r.shift() + "/");
for (var n = 0; n < r.length; ) ".." === r[n] ? n > 0 && ".." !== r[n - 1] ? r.splice(--n, 2) : a ? r.splice(n, 1) : ++n : "." === r[n] ? r.splice(n, 1) : ++n;
return o + r.join("/");
};
o.resolve = function(e, r, a) {
a || (r = n(r));
if (t(r)) return r;
a || (e = n(e));
return (e = e.replace(/(?:\/|^)[^/]+$/, "")).length ? n(e + "/" + r) : r;
};
}, {} ],