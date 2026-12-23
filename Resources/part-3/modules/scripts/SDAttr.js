SDAttr: [ function(t, e) {
"use strict";
cc._RF.push(e, "c6dd5dPUBlBFJaK3E7GFdog", "SDAttr");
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
function e(e) {
var o;
(o = t.call(this, e) || this)._remaining = 0;
o._finalValue = 0;
return o;
}
e.prototype.init = function() {
this.remaining = this.finalValue;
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
0 == this.finalValue && (this._remaining = this._finalValue);
return Math.floor(this._remaining);
},
set: function(t) {
t < 0 && (t = 0);
this._remaining = Math.floor(t);
}
} ]);
return e;
}(t("./Attribute"));
e.exports = a;
cc._RF.pop();
}, {
"./Attribute": "Attribute"
} ],