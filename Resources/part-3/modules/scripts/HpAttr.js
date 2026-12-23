HpAttr: [ function(t, e) {
"use strict";
cc._RF.push(e, "67718j2l/NNaZh4vtj7iPmz", "HpAttr");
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
var o = e.prototype;
o.addRawBonus = function(e) {
t.prototype.addRawBonus.call(this, e);
this.autoAdjust();
};
o.addFinalBonus = function(e) {
t.prototype.addFinalBonus.call(this, e);
this.autoAdjust();
};
o.removeRawBonus = function(e) {
t.prototype.removeRawBonus.call(this, e);
this.autoAdjust();
};
o.removeFinalBonus = function(e) {
t.prototype.removeFinalBonus.call(this, e);
this.autoAdjust();
};
o.autoAdjust = function() {
var t = Math.floor(this.calculateValue() + .5);
if (t !== this._finalValue) {
this.adjustCurVal(this._finalValue, t);
this._finalValue = t;
}
var e = this._finalValue;
e < this._limit && (this._limit = Math.floor(e));
this._limit < this._remaining && (this._remaining = this._limit);
};
o.setLimit = function(t) {
this._limit = Math.floor(t);
};
i(e, [ {
key: "limit",
get: function() {
var t = this.finalValue;
return t < this._limit ? t : Math.floor(this._limit);
},
set: function(t) {
if (!isNaN(t)) {
t < 1 && (t = 1);
this._limit = Math.floor(t);
}
}
} ]);
return e;
}(t("./VolatileAttribute"));
e.exports = a;
cc._RF.pop();
}, {
"./VolatileAttribute": "VolatileAttribute"
} ],