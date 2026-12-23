151: [ function(e, t) {
(function(e, i) {
var r;
r = i.process && i.process.browser ? "utf-8" : i.process && i.process.version ? parseInt(e.version.split(".")[0].slice(1), 10) >= 6 ? "utf-8" : "binary" : "utf-8";
t.exports = r;
}).call(this, e("_process"), "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {
_process: 156
} ],