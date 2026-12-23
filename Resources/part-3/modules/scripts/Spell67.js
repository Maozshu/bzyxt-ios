Spell67: [ function(t, e) {
"use strict";
cc._RF.push(e, "332c1/tu05GFKfRYesU46kG", "Spell67");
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
var n = t("../../Flags"), r = t("../../battleinfo/RecordTypes"), a = t("../../utils/ArrayUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this.get("parameterN"), o = this.get("parameterM"), i = this;
this.callback = function(a) {
if (t.id == e[0]) {
var s = a.hasEffectID(o[0]);
if (s) {
var l = s.numOverlap * o[1];
a.removeStatusEffect(s);
var c = a.getStateByEffectType(255);
if (c && c.dataN.indexOf(i.type) >= 0) {
console.log("67口诀类型255状态类型前:" + l);
l *= 1 + .01 * c.dataM[0];
}
i.owner.dealDamage(l, a);
a.spell67Dmg = l;
console.log("67口诀类型清除状态产生的伤害:" + l);
if (!n.recordEnabled) return;
a.battleSystem.dispatchRecord({
t: r.CLEAN_STATE,
d: [ a.battleID, o[2] ]
});
}
}
};
t.onSkillHits.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && a.fastRemoveAt(e, t.onSkillHits);
this.callback = null;
};
return e;
}(t("./Spell"));
e.exports = s;
cc._RF.pop();
}, {
"../../Flags": "Flags",
"../../battleinfo/RecordTypes": "RecordTypes",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],