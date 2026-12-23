47: [ function(e, t) {
"use strict";
function i(e, t) {
e.prototype = Object.create(t.prototype);
e.prototype.constructor = e;
e.__proto__ = t;
}
var r = {};
function n(e, t, n) {
n || (n = Error);
function a(e, i, r) {
return "string" == typeof t ? t : t(e, i, r);
}
var s = function(e) {
i(t, e);
function t(t, i, r) {
return e.call(this, a(t, i, r)) || this;
}
return t;
}(n);
s.prototype.name = n.name;
s.prototype.code = e;
r[e] = s;
}
function a(e, t) {
if (Array.isArray(e)) {
var i = e.length;
e = e.map(function(e) {
return String(e);
});
return i > 2 ? "one of ".concat(t, " ").concat(e.slice(0, i - 1).join(", "), ", or ") + e[i - 1] : 2 === i ? "one of ".concat(t, " ").concat(e[0], " or ").concat(e[1]) : "of ".concat(t, " ").concat(e[0]);
}
return "of ".concat(t, " ").concat(String(e));
}
function s(e, t, i) {
(void 0 === i || i > e.length) && (i = e.length);
return e.substring(i - t.length, i) === t;
}
function o(e, t, i) {
"number" != typeof i && (i = 0);
return !(i + t.length > e.length) && -1 !== e.indexOf(t, i);
}
n("ERR_INVALID_OPT_VALUE", function(e, t) {
return 'The value "' + t + '" is invalid for option "' + e + '"';
}, TypeError);
n("ERR_INVALID_ARG_TYPE", function(e, t, i) {
var r, n;
if ("string" == typeof t && ("not ", "not " === t.substr(0, "not ".length))) {
r = "must not be";
t = t.replace(/^not /, "");
} else r = "must be";
if (s(e, " argument")) n = "The ".concat(e, " ").concat(r, " ").concat(a(t, "type")); else {
var c = o(e, ".") ? "property" : "argument";
n = 'The "'.concat(e, '" ').concat(c, " ").concat(r, " ").concat(a(t, "type"));
}
return n + ". Received type ".concat(typeof i);
}, TypeError);
n("ERR_STREAM_PUSH_AFTER_EOF", "stream.push() after EOF");
n("ERR_METHOD_NOT_IMPLEMENTED", function(e) {
return "The " + e + " method is not implemented";
});
n("ERR_STREAM_PREMATURE_CLOSE", "Premature close");
n("ERR_STREAM_DESTROYED", function(e) {
return "Cannot call " + e + " after a stream was destroyed";
});
n("ERR_MULTIPLE_CALLBACK", "Callback called multiple times");
n("ERR_STREAM_CANNOT_PIPE", "Cannot pipe, not readable");
n("ERR_STREAM_WRITE_AFTER_END", "write after end");
n("ERR_STREAM_NULL_VALUES", "May not write null values to stream", TypeError);
n("ERR_UNKNOWN_ENCODING", function(e) {
return "Unknown encoding: " + e;
}, TypeError);
n("ERR_STREAM_UNSHIFT_AFTER_END_EVENT", "stream.unshift() after end event");
t.exports.codes = r;
}, {} ],