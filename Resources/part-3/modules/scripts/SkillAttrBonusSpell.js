SkillAttrBonusSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "b0251aJpOdGjIxLy767RuDH", "SkillAttrBonusSpell");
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
var n = t("./Spell"), r = t("../../attributesystem/FinalBonus"), a = function(t) {
o(e, t);
function e() {
var e;
(e = t.call(this) || this).bonusMap = {};
return e;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = new r();
this.bonusMap[t.id] = e;
var o = this.get("parameterM");
e.baseValue = o[0];
var i = 1;
13 == this.get("parameterN")[0] && (i *= .01);
e.baseMultiplier = o[1] * i;
var n = t.attrDic[this.get("parameterN")[0]];
n && n.addFinalBonus(e);
};
i.disposeForSkill = function(t) {
var e = t.attrDic[this.get("parameterN")[0]];
if (e && this.bonusMap[t.id]) {
e.removeFinalBonus(this.bonusMap[t.id]);
delete this.bonusMap[t.id];
}
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../attributesystem/FinalBonus": "FinalBonus",
"./Spell": "Spell"
} ],