165: [ function(e, t, i) {
(function(t, r) {
"use strict";
function n() {
throw new Error("secure random number generation not supported by this browser\nuse chrome, FireFox or Internet Explorer 11");
}
var a = e("safe-buffer"), s = e("randombytes"), o = a.Buffer, c = a.kMaxLength, f = r.crypto || r.msCrypto, h = Math.pow(2, 32) - 1;
function u(e, t) {
if ("number" != typeof e || e != e) throw new TypeError("offset must be a number");
if (e > h || e < 0) throw new TypeError("offset must be a uint32");
if (e > c || e > t) throw new RangeError("offset out of range");
}
function d(e, t, i) {
if ("number" != typeof e || e != e) throw new TypeError("size must be a number");
if (e > h || e < 0) throw new TypeError("size must be a uint32");
if (e + t > i || e > c) throw new RangeError("buffer too small");
}
if (f && f.getRandomValues || !t.browser) {
i.randomFill = function(e, t, i, n) {
if (!(o.isBuffer(e) || e instanceof r.Uint8Array)) throw new TypeError('"buf" argument must be a Buffer or Uint8Array');
if ("function" == typeof t) {
n = t;
t = 0;
i = e.length;
} else if ("function" == typeof i) {
n = i;
i = e.length - t;
} else if ("function" != typeof n) throw new TypeError('"cb" argument must be a function');
u(t, e.length);
d(i, t, e.length);
return l(e, t, i, n);
};
i.randomFillSync = function(e, t, i) {
"undefined" == typeof t && (t = 0);
if (!(o.isBuffer(e) || e instanceof r.Uint8Array)) throw new TypeError('"buf" argument must be a Buffer or Uint8Array');
u(t, e.length);
void 0 === i && (i = e.length - t);
d(i, t, e.length);
return l(e, t, i);
};
} else {
i.randomFill = n;
i.randomFillSync = n;
}
function l(e, i, r, n) {
if (t.browser) {
var a = e.buffer, o = new Uint8Array(a, i, r);
f.getRandomValues(o);
if (n) {
t.nextTick(function() {
n(null, e);
});
return;
}
return e;
}
if (!n) {
s(r).copy(e, i);
return e;
}
s(r, function(t, r) {
if (t) return n(t);
r.copy(e, i);
n(null, e);
});
}
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
_process: 156,
randombytes: 164,
"safe-buffer": 182
} ],