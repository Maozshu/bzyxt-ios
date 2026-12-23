ConsumingSpeed: [ function(t, e) {
"use strict";
cc._RF.push(e, "2cb049j58pCiorh+ppI+FLP", "ConsumingSpeed");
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
var a = t("../ConfigMgr"), s = function(t) {
n(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.calculateValue = function() {
var t = a.getConstByID("23") * (1 + (this._attrLv1.finalValue - 10) * a.getConstByID("24"));
t / this._attr.finalValue > .2 && (t = .2 * this._attr.finalValue);
t = this.applyBonuses(t, this._rawBonuses);
return this.applyBonuses(t, this._finalBonuses);
};
i(e, [ {
key: "attrLv1",
set: function(t) {
this._attrLv1 = t;
}
}, {
key: "attr",
set: function(t) {
this._attr = t;
}
} ]);
return e;
}(t("./Attribute"));
e.exports = s;
cc._RF.pop();
}, {
"../ConfigMgr": "ConfigMgr",
"./Attribute": "Attribute"
} ],