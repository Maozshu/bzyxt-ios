VolatileAttribute: [ function(t, e) {
"use strict";
cc._RF.push(e, "b2069XTuVdHSJGzMLqgIkpI", "VolatileAttribute");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = function(t) {
n(e, t);
function e(e, o, i, n, r, a) {
var s;
(s = t.call(this, e, o, i, n, r, a) || this)._remaining = 0;
s._limit = 0;
s._finalValue = 0;
return s;
}
var o = e.prototype;
o.adjustCurVal = function(t, e) {
if (0 !== t) {
if (this._limit == t) this._limit = e; else {
var o = e / t;
this._limit *= o;
}
if (this._remaining == t) this._remaining = e; else {
var i = e / t;
this._remaining *= i;
}
this._remaining < 1 && this._remaining > 0 && (this._remaining = 1);
}
};
o.setRemaining = function(t) {
this._remaining = Math.floor(t);
};
o.init = function() {
this.remaining = this.limit = this.finalValue;
};
i(e, [ {
key: "finalValue",
get: function() {
var t = Math.floor(this.calculateValue() + .5);
this._finalValue = t;
return t;
}
}, {
key: "remaining",
get: function() {
return this._remaining > this.limit ? Math.floor(this.limit) : Math.floor(this._remaining);
},
set: function(t) {
t < 0 && (t = 0);
t > this.limit && (t = this.limit);
this._remaining = Math.floor(t);
}
}, {
key: "limit",
get: function() {
return Math.floor(this._limit);
},
set: function(t) {
t < 0 && (t = 0);
t > this.finalValue && (t = this.finalValue);
this._limit = Math.floor(t);
}
} ]);
return e;
}(t("./Attributelv2"));
e.exports = a;
cc._RF.pop();
}, {
"./Attributelv2": "Attributelv2"
} ],