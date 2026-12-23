194: [ function(e, t) {
(function(e) {
t.exports = function(e, t) {
if (i("noDeprecation")) return e;
var r = !1;
return function() {
if (!r) {
if (i("throwDeprecation")) throw new Error(t);
i("traceDeprecation") ? console.trace(t) : console.warn(t);
r = !0;
}
return e.apply(this, arguments);
};
};
function i(t) {
try {
if (!e.localStorage) return !1;
} catch (e) {
return !1;
}
var i = e.localStorage[t];
return null != i && "true" === String(i).toLowerCase();
}
}).call(this, "undefined" != typeof global ? global : "undefined" != typeof self ? self : "undefined" != typeof window ? window : {});
}, {} ],