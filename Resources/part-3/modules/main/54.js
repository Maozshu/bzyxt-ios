54: [ function(e, t) {
"use strict";
function i(e, t) {
var i = Object.keys(e);
if (Object.getOwnPropertySymbols) {
var r = Object.getOwnPropertySymbols(e);
t && (r = r.filter(function(t) {
return Object.getOwnPropertyDescriptor(e, t).enumerable;
}));
i.push.apply(i, r);
}
return i;
}
function r(e) {
for (var t = 1; t < arguments.length; t++) {
var r = null != arguments[t] ? arguments[t] : {};
t % 2 ? i(Object(r), !0).forEach(function(t) {
n(e, t, r[t]);
}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r)) : i(Object(r)).forEach(function(t) {
Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(r, t));
});
}
return e;
}
function n(e, t, i) {
t in e ? Object.defineProperty(e, t, {
value: i,
enumerable: !0,
configurable: !0,
writable: !0
}) : e[t] = i;
return e;
}
function a(e, t) {
if (!(e instanceof t)) throw new TypeError("Cannot call a class as a function");
}
function s(e, t) {
for (var i = 0; i < t.length; i++) {
var r = t[i];
r.enumerable = r.enumerable || !1;
r.configurable = !0;
"value" in r && (r.writable = !0);
Object.defineProperty(e, r.key, r);
}
}
function o(e, t, i) {
t && s(e.prototype, t);
i && s(e, i);
return e;
}
var c = e("buffer").Buffer, f = e("util").inspect, h = f && f.custom || "inspect";
t.exports = function() {
function e() {
a(this, e);
this.head = null;
this.tail = null;
this.length = 0;
}
o(e, [ {
key: "push",
value: function(e) {
var t = {
data: e,
next: null
};
this.length > 0 ? this.tail.next = t : this.head = t;
this.tail = t;
++this.length;
}
}, {
key: "unshift",
value: function(e) {
var t = {
data: e,
next: this.head
};
0 === this.length && (this.tail = t);
this.head = t;
++this.length;
}
}, {
key: "shift",
value: function() {
if (0 !== this.length) {
var e = this.head.data;
1 === this.length ? this.head = this.tail = null : this.head = this.head.next;
--this.length;
return e;
}
}
}, {
key: "clear",
value: function() {
this.head = this.tail = null;
this.length = 0;
}
}, {
key: "join",
value: function(e) {
if (0 === this.length) return "";
for (var t = this.head, i = "" + t.data; t = t.next; ) i += e + t.data;
return i;
}
}, {
key: "concat",
value: function(e) {
if (0 === this.length) return c.alloc(0);
for (var t, i, r, n = c.allocUnsafe(e >>> 0), a = this.head, s = 0; a; ) {
t = a.data, i = n, r = s, c.prototype.copy.call(t, i, r);
s += a.data.length;
a = a.next;
}
return n;
}
}, {
key: "consume",
value: function(e, t) {
var i;
if (e < this.head.data.length) {
i = this.head.data.slice(0, e);
this.head.data = this.head.data.slice(e);
} else i = e === this.head.data.length ? this.shift() : t ? this._getString(e) : this._getBuffer(e);
return i;
}
}, {
key: "first",
value: function() {
return this.head.data;
}
}, {
key: "_getString",
value: function(e) {
var t = this.head, i = 1, r = t.data;
e -= r.length;
for (;t = t.next; ) {
var n = t.data, a = e > n.length ? n.length : e;
a === n.length ? r += n : r += n.slice(0, e);
if (0 == (e -= a)) {
if (a === n.length) {
++i;
t.next ? this.head = t.next : this.head = this.tail = null;
} else {
this.head = t;
t.data = n.slice(a);
}
break;
}
++i;
}
this.length -= i;
return r;
}
}, {
key: "_getBuffer",
value: function(e) {
var t = c.allocUnsafe(e), i = this.head, r = 1;
i.data.copy(t);
e -= i.data.length;
for (;i = i.next; ) {
var n = i.data, a = e > n.length ? n.length : e;
n.copy(t, t.length - e, 0, a);
if (0 == (e -= a)) {
if (a === n.length) {
++r;
i.next ? this.head = i.next : this.head = this.tail = null;
} else {
this.head = i;
i.data = n.slice(a);
}
break;
}
++r;
}
this.length -= r;
return t;
}
}, {
key: h,
value: function(e, t) {
return f(this, r({}, t, {
depth: 0,
customInspect: !1
}));
}
} ]);
return e;
}();
}, {
buffer: 65,
util: 19
} ],