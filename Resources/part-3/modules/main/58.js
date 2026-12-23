58: [ function(e, t) {
"use strict";
var i;
function r(e) {
var t = !1;
return function() {
if (!t) {
t = !0;
e.apply(void 0, arguments);
}
};
}
var n = e("../../../errors").codes, a = n.ERR_MISSING_ARGS, s = n.ERR_STREAM_DESTROYED;
function o(e) {
if (e) throw e;
}
function c(e) {
return e.setHeader && "function" == typeof e.abort;
}
function f(t, n, a, o) {
o = r(o);
var f = !1;
t.on("close", function() {
f = !0;
});
void 0 === i && (i = e("./end-of-stream"));
i(t, {
readable: n,
writable: a
}, function(e) {
if (e) return o(e);
f = !0;
o();
});
var h = !1;
return function(e) {
if (!f && !h) {
h = !0;
if (c(t)) return t.abort();
if ("function" == typeof t.destroy) return t.destroy();
o(e || new s("pipe"));
}
};
}
function h(e) {
e();
}
function u(e, t) {
return e.pipe(t);
}
function d(e) {
return e.length ? "function" != typeof e[e.length - 1] ? o : e.pop() : o;
}
t.exports = function() {
for (var e = arguments.length, t = new Array(e), i = 0; i < e; i++) t[i] = arguments[i];
var r, n = d(t);
Array.isArray(t[0]) && (t = t[0]);
if (t.length < 2) throw new a("streams");
var s = t.map(function(e, i) {
var a = i < t.length - 1;
return f(e, a, i > 0, function(e) {
r || (r = e);
e && s.forEach(h);
if (!a) {
s.forEach(h);
n(r);
}
});
});
return t.reduce(u);
};
}, {
"../../../errors": 47,
"./end-of-stream": 56
} ],