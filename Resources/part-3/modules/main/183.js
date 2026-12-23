183: [ function(e, t) {
(function(i) {
"use strict";
var r, n = e("buffer"), a = n.Buffer, s = {};
for (r in n) n.hasOwnProperty(r) && "SlowBuffer" !== r && "Buffer" !== r && (s[r] = n[r]);
var o = s.Buffer = {};
for (r in a) a.hasOwnProperty(r) && "allocUnsafe" !== r && "allocUnsafeSlow" !== r && (o[r] = a[r]);
s.Buffer.prototype = a.prototype;
o.from && o.from !== Uint8Array.from || (o.from = function(e, t, i) {
if ("number" == typeof e) throw new TypeError('The "value" argument must not be of type number. Received type ' + typeof e);
if (e && "undefined" == typeof e.length) throw new TypeError("The first argument must be one of type string, Buffer, ArrayBuffer, Array, or Array-like Object. Received type " + typeof e);
return a(e, t, i);
});
o.alloc || (o.alloc = function(e, t, i) {
if ("number" != typeof e) throw new TypeError('The "size" argument must be of type number. Received type ' + typeof e);
if (e < 0 || e >= 2 * (1 << 30)) throw new RangeError('The value "' + e + '" is invalid for option "size"');
var r = a(e);
t && 0 !== t.length ? "string" == typeof i ? r.fill(t, i) : r.fill(t) : r.fill(0);
return r;
});
if (!s.kStringMaxLength) try {
s.kStringMaxLength = i.binding("buffer").kStringMaxLength;
} catch (e) {}
if (!s.constants) {
s.constants = {
MAX_LENGTH: s.kMaxLength
};
s.kStringMaxLength && (s.constants.MAX_STRING_LENGTH = s.kStringMaxLength);
}
t.exports = s;
}).call(this, e("_process"));
}, {
_process: 156,
buffer: 65
} ],