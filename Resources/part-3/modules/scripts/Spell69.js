Spell69: [ function(t, e) {
"use strict";
cc._RF.push(e, "7e6d9Q7M8dLKaMoSUKkhYUZ", "Spell69");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../../attributesystem/FinalBonus"), s = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).bonus = null;
return e;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this, o = 0;
t.getFeat(t.availableFeatIDs[0]) && (o = t.getFeat(t.availableFeatIDs[0]).getFormationType());
this.callback = function(i) {
if (2 == o) {
var n = e.get("parameterN"), r = 0;
if (e.owner.defaultTarget && e.owner.defaultTarget != i) for (var s in t.hitTargetNum) s != i.battleID && r++;
if (r > 0) {
var l = new a(r * n[0], 0);
t.attrDic[3].addFinalBonus(l);
e.bonus = l;
}
}
};
t.beforeCastOnTarget.push(this.callback);
this.callback2 = function() {
if (e.bonus) {
t.attrDic[3].removeFinalBonus(e.bonus);
e.bonus = null;
}
};
t.afterCastOnTarget.push(this.callback2);
};
i.disposeForSkill = function(t) {
var e = t.afterCastOnTarget.indexOf(this.callback2);
e >= 0 && r.fastRemoveAt(e, t.afterCastOnTarget);
(e = t.beforeCastOnTarget.indexOf(this.callback)) >= 0 && r.fastRemoveAt(e, t.beforeCastOnTarget);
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