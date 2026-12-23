53: [ function(e, t) {
(function(i) {
"use strict";
var r;
function n(e, t, i) {
t in e ? Object.defineProperty(e, t, {
value: i,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = i;
return e;
}
var a = e("./end-of-stream"), s = Symbol("lastResolve"), o = Symbol("lastReject"), c = Symbol("error"), f = Symbol("ended"), h = Symbol("lastPromise"), u = Symbol("handlePromise"), d = Symbol("stream");
function l(e, t) {
return {
value: e,
done: t
};
}
function p(e) {
var t = e[s];
if (null !== t) {
var i = e[d].read();
if (null !== i) {
e[h] = null;
e[s] = null;
e[o] = null;
t(l(i, !1));
}
}
}
function b(e) {
i.nextTick(p, e);
}
function g(e, t) {
return function(i, r) {
e.then(function() {
t[f] ? i(l(void 0, !0)) : t[u](i, r);
}, r);
};
}
var m = Object.getPrototypeOf(function() {}), v = Object.setPrototypeOf((n(r = {
get stream() {
return this[d];
},
next: function() {
var e = this, t = this[c];
if (null !== t) return Promise.reject(t);
if (this[f]) return Promise.resolve(l(void 0, !0));
if (this[d].destroyed) return new Promise(function(t, r) {
i.nextTick(function() {
e[c] ? r(e[c]) : t(l(void 0, !0));
});
});
var r, n = this[h];
if (n) r = new Promise(g(n, this)); else {
var a = this[d].read();
if (null !== a) return Promise.resolve(l(a, !1));
r = new Promise(this[u]);
}
this[h] = r;
return r;
}
}, Symbol.asyncIterator, function() {
return this;
}), n(r, "return", function() {
var e = this;
return new Promise(function(t, i) {
e[d].destroy(null, function(e) {
e ? i(e) : t(l(void 0, !0));
});
});
}), r), m);
t.exports = function(e) {
var t, i = Object.create(v, (n(t = {}, d, {
value: e,
writable: !0
}), n(t, s, {
value: null,
writable: !0
}), n(t, o, {
value: null,
writable: !0
}), n(t, c, {
value: null,
writable: !0
}), n(t, f, {
value: e._readableState.endEmitted,
writable: !0
}), n(t, u, {
value: function(e, t) {
var r = i[d].read();
if (r) {
i[h] = null;
i[s] = null;
i[o] = null;
e(l(r, !1));
} else {
i[s] = e;
i[o] = t;
}
},
writable: !0
}), t));
i[h] = null;
a(e, function(e) {
if (e && "ERR_STREAM_PREMATURE_CLOSE" !== e.code) {
var t = i[o];
if (null !== t) {
i[h] = null;
i[s] = null;
i[o] = null;
t(e);
}
i[c] = e;
} else {
var r = i[s];
if (null !== r) {
i[h] = null;
i[s] = null;
i[o] = null;
r(l(void 0, !0));
}
i[f] = !0;
}
});
e.on("readable", b.bind(null, i));
return i;
};
}).call(this, e("_process"));
}, {
"./end-of-stream": 56,
_process: 156
} ],