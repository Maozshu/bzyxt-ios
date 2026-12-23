164: [ function(e, t) {
(function(i, r) {
"use strict";
var n = e("safe-buffer").Buffer, a = r.crypto || r.msCrypto;
a && a.getRandomValues ? t.exports = function(e, t) {
if (e > 4294967295) throw new RangeError("requested too many random bytes");
var r = n.allocUnsafe(e);
if (e > 0) if (e > 65536) for (var s = 0; s < e; s += 65536) a.getRandomValues(r.slice(s, s + 65536)); else a.getRandomValues(r);
return "function" == typeof t ? i.nextTick(function() {
t(null, r);
}) : r;
} : t.exports = function() {
throw new Error("Secure random number generation is not supported by this browser.\nUse Chrome, Firefox or Internet Explorer 11");
};
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
_process: 156,
"safe-buffer": 182
} ],