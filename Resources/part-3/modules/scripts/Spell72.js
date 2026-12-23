Spell72: [ function(t, e) {
"use strict";
cc._RF.push(e, "0ae17bTvV5Cp6eZxcOcWq50", "Spell72");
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
var n = t("../../attributesystem/FinalBonus"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = null;
return e;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM"), i = this;
this.callback = function(r) {
var a = Math.abs(i.owner.hp.remaining - r.hp.remaining), s = (a = a > e[0] ? e[0] : a) / e[0] * o[0];
if (s > 0) {
var l = new n(s, 0);
t.attrDic[3].addFinalBonus(l);
i.bonus = l;
}
};
t.beforeCastOnTarget.push(this.callback);
this.callback2 = function() {
if (i.bonus) {
t.attrDic[3].removeFinalBonus(i.bonus);
i.bonus = null;
}
};
t.afterCastOnTarget.push(this.callback2);
};
i.disposeForSkill = function(t) {
var e = t.beforeCastOnTarget.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
(e = t.afterCastOnTarget.indexOf(this.callback2)) >= 0 && r.fastRemoveAt(e, t.afterCastOnTarget);
};
return e;
}(t("./Spell"));
e.exports = a;
cc._RF.pop();
}, {
"../../attributesystem/FinalBonus": "FinalBonus",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],