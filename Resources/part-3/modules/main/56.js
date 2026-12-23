56: [ function(e, t) {
"use strict";
var i = e("../../../errors").codes.ERR_STREAM_PREMATURE_CLOSE;
function r(e) {
var t = !1;
return function() {
if (!t) {
t = !0;
for (var i = arguments.length, r = new Array(i), n = 0; n < i; n++) r[n] = arguments[n];
e.apply(this, r);
}
};
}
function n() {}
function a(e) {
return e.setHeader && "function" == typeof e.abort;
}
t.exports = function e(t, s, o) {
if ("function" == typeof s) return e(t, null, s);
s || (s = {});
o = r(o || n);
var c = s.readable || !1 !== s.readable && t.readable, f = s.writable || !1 !== s.writable && t.writable, h = function() {
t.writable || d();
}, u = t._writableState && t._writableState.finished, d = function() {
f = !1;
u = !0;
c || o.call(t);
}, l = t._readableState && t._readableState.endEmitted, p = function() {
c = !1;
l = !0;
f || o.call(t);
}, b = function(e) {
o.call(t, e);
}, g = function() {
var e;
if (c && !l) {
t._readableState && t._readableState.ended || (e = new i());
return o.call(t, e);
}
if (f && !u) {
t._writableState && t._writableState.ended || (e = new i());
return o.call(t, e);
}
}, m = function() {
t.req.on("finish", d);
};
if (a(t)) {
t.on("complete", d);
t.on("abort", g);
t.req ? m() : t.on("request", m);
} else if (f && !t._writableState) {
t.on("end", h);
t.on("close", h);
}
t.on("end", p);
t.on("finish", d);
!1 !== s.error && t.on("error", b);
t.on("close", g);
return function() {
t.removeListener("complete", d);
t.removeListener("abort", g);
t.removeListener("request", m);
t.req && t.req.removeListener("finish", d);
t.removeListener("end", h);
t.removeListener("close", h);
t.removeListener("finish", d);
t.removeListener("end", p);
t.removeListener("error", b);
t.removeListener("close", g);
};
};
}, {
"../../../errors": 47
} ],