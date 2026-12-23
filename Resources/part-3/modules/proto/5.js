5: [ function(e, r) {
r.exports = t;
var a = e(1), o = e(7)("fs");
function t(e, r, n) {
if ("function" == typeof r) {
n = r;
r = {};
} else r || (r = {});
return n ? !r.xhr && o && o.readFile ? o.readFile(e, function(a, o) {
return a && "undefined" != typeof XMLHttpRequest ? t.xhr(e, r, n) : a ? n(a) : n(null, r.binary ? o : o.toString("utf8"));
}) : t.xhr(e, r, n) : a(t, this, e, r);
}
t.xhr = function(e, r, a) {
var o = new XMLHttpRequest();
o.onreadystatechange = function() {
if (4 !== o.readyState) return undefined;
if (0 !== o.status && 200 !== o.status) return a(Error("status " + o.status));
if (r.binary) {
var e = o.response;
if (!e) {
e = [];
for (var t = 0; t < o.responseText.length; ++t) e.push(255 & o.responseText.charCodeAt(t));
}
return a(null, "undefined" != typeof Uint8Array ? new Uint8Array(e) : e);
}
return a(null, o.responseText);
};
if (r.binary) {
"overrideMimeType" in o && o.overrideMimeType("text/plain; charset=x-user-defined");
o.responseType = "arraybuffer";
}
o.open("GET", e);
o.send();
};
}, {
1: 1,
7: 7
} ],