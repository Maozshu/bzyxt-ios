Attribute: [ function(t, e) {
"use strict";
cc._RF.push(e, "8242ctvpKJB2rpSqq4dyhJm", "Attribute");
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
var a = t("./BaseAttribute"), s = t("../utils/ArrayUtils"), l = function(t) {
n(e, t);
function e(e) {
var o;
void 0 === e && (e = 0);
(o = t.call(this, e) || this)._rawBonuses = [];
o._finalBonuses = [];
o.copyV = 0;
return o;
}
var o = e.prototype;
o.addRawBonus = function(t) {
this._rawBonuses.push(t);
};
o.addFinalBonus = function(t) {
this._finalBonuses.push(t);
};
o.removeRawBonus = function(t) {
var e = this._rawBonuses.indexOf(t);
e >= 0 && s.fastRemoveAt(e, this._rawBonuses);
};
o.removeAllRawBonus = function() {
this._rawBonuses = [];
};
o.removeFinalBonus = function(t) {
var e = this._finalBonuses.indexOf(t);
e >= 0 && s.fastRemoveAt(e, this._finalBonuses);
};
o.removeAllFinalBonus = function() {
this._finalBonuses = [];
};
o.applyBonuses = function(t, e) {
for (var o = 0, i = 0, n = 0; n < e.length; ++n) {
var r = e[n];
o += r.baseValue;
i += r.baseMultiplier;
}
return (t + o) * (1 + i);
};
o.calculateValue = function() {
var t = this.getRawValue();
t = this.applyBonuses(t, this._rawBonuses);
return this.applyBonuses(t, this._finalBonuses);
};
o.getRawValue = function() {
return this.baseValue;
};
o.getBasicValue = function() {
var t = this.getRawValue();
return this.applyBonuses(t, this._rawBonuses);
};
i(e, [ {
key: "finalValue",
get: function() {
return this.copyV > 0 ? this.copyV : Math.floor(this.calculateValue() + .5);
}
}, {
key: "decimalFinalValue",
get: function() {
return this.copyV > 0 ? this.copyV : this.calculateValue();
}
} ]);
return e;
}(a);
e.exports = l;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./BaseAttribute": "BaseAttribute"
} ],