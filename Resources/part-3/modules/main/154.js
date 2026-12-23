154: [ function(e, t) {
var i = e("safe-buffer").Buffer;
t.exports = function(e, t, r) {
if (i.isBuffer(e)) return e;
if ("string" == typeof e) return i.from(e, t);
if (ArrayBuffer.isView(e)) return i.from(e.buffer);
throw new TypeError(r + " must be a string, a Buffer, a typed array or a DataView");
};
}, {
"safe-buffer": 182
} ],