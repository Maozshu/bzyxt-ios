150: [ function(e, t) {
(function(i) {
var r, n, a = e("safe-buffer").Buffer, s = e("./precondition"), o = e("./default-encoding"), c = e("./sync"), f = e("./to-buffer"), h = i.crypto && i.crypto.subtle, u = {
sha: "SHA-1",
"sha-1": "SHA-1",
sha1: "SHA-1",
sha256: "SHA-256",
"sha-256": "SHA-256",
sha384: "SHA-384",
"sha-384": "SHA-384",
"sha-512": "SHA-512",
sha512: "SHA-512"
}, d = [];
function l(e) {
if (i.process && !i.process.browser) return Promise.resolve(!1);
if (!h || !h.importKey || !h.deriveBits) return Promise.resolve(!1);
if (void 0 !== d[e]) return d[e];
var t = b(r = r || a.alloc(8), r, 10, 128, e).then(function() {
return !0;
}).catch(function() {
return !1;
});
d[e] = t;
return t;
}
function p() {
return n || (n = i.process && i.process.nextTick ? i.process.nextTick : i.queueMicrotask ? i.queueMicrotask : i.setImmediate ? i.setImmediate : i.setTimeout);
}
function b(e, t, i, r, n) {
return h.importKey("raw", e, {
name: "PBKDF2"
}, !1, [ "deriveBits" ]).then(function(e) {
return h.deriveBits({
name: "PBKDF2",
salt: t,
iterations: i,
hash: {
name: n
}
}, e, r << 3);
}).then(function(e) {
return a.from(e);
});
}
function g(e, t) {
e.then(function(e) {
p()(function() {
t(null, e);
});
}, function(e) {
p()(function() {
t(e);
});
});
}
t.exports = function(e, t, r, n, a, h) {
if ("function" == typeof a) {
h = a;
a = void 0;
}
var d = u[(a = a || "sha1").toLowerCase()];
if (d && "function" == typeof i.Promise) {
s(r, n);
e = f(e, o, "Password");
t = f(t, o, "Salt");
if ("function" != typeof h) throw new Error("No callback provided to pbkdf2");
g(l(d).then(function(i) {
return i ? b(e, t, r, n, d) : c(e, t, r, n, a);
}), h);
} else p()(function() {
var i;
try {
i = c(e, t, r, n, a);
} catch (e) {
return h(e);
}
h(null, i);
});
};
}).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
"./default-encoding": 151,
"./precondition": 152,
"./sync": 153,
"./to-buffer": 154,
"safe-buffer": 182
} ],