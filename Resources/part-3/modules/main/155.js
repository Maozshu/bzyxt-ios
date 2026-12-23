155: [ function(e, t) {
(function(e) {
"use strict";
"undefined" == typeof e || !e.version || 0 === e.version.indexOf("v0.") || 0 === e.version.indexOf("v1.") && 0 !== e.version.indexOf("v1.8.") ? t.exports = {
nextTick: function(t, i, r, n) {
if ("function" != typeof t) throw new TypeError('"callback" argument must be a function');
var a, s, o = arguments.length;
switch (o) {
case 0:
case 1:
return e.nextTick(t);

case 2:
return e.nextTick(function() {
t.call(null, i);
});

case 3:
return e.nextTick(function() {
t.call(null, i, r);
});

case 4:
return e.nextTick(function() {
t.call(null, i, r, n);
});

default:
a = new Array(o - 1);
s = 0;
for (;s < a.length; ) a[s++] = arguments[s];
return e.nextTick(function() {
t.apply(null, a);
});
}
}
} : t.exports = e;
}).call(this, e("_process"));
}, {
_process: 156
} ],