RageBonus: [ function(t, e) {
"use strict";
cc._RF.push(e, "c8996w9kQxOfqCae5NJDRRN", "RageBonus");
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
function e() {
return t.apply(this, arguments) || this;
}
i(e, [ {
key: "baseMultiplier",
get: function() {
return (this.hpAttr.finalValue - this.hpAttr.remaining) / this.hpAttr.finalValue / (.01 * this._param1) * this._param2 * .01;
}
}, {
key: "hpAttr",
get: function() {
return this._dependantAttr;
}
} ]);
return e;
}(t("./DependantBonus"));
e.exports = a;
cc._RF.pop();
}, {
"./DependantBonus": "DependantBonus"
} ],