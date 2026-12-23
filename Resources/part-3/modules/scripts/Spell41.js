Spell41: [ function(t, e) {
"use strict";
cc._RF.push(e, "7b11fUh5FNIL4Jd4Ixw9J5m", "Spell41");
function o(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
i(t, e);
}
function i(t, e) {
return (i = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var n = t("./Spell"), r = t("../../attributesystem/FinalBonus"), a = t("../../utils/ArrayUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function() {
var t = e.get("parameterN"), o = e.get("parameterM"), i = e.owner.id2AttributeDic[t[0]].finalValue, n = Math.floor(i / t[1] * o[1]), a = new r(n);
e.owner.id2AttributeDic[o[0]].addFinalBonus(a);
e.bonus = a;
};
this.callback2 = function() {
e.owner.id2AttributeDic[pm[0]].removeFinalBonus(e.bonus);
e.bonus = null;
};
t.beforeCastOnTarget.push(this.callback);
t.afterCastOnTarget.push(this.callback2);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && a.fastRemoveAt(e, t.beforeCastOnTarget);
(e = t.afterCastOnTarget.indexOf(this.callback2)) >= 0 && a.fastRemoveAt(e, t.afterCastOnTarget);
this.callback = this.callback2 = null;
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../attributesystem/FinalBonus": "FinalBonus",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],