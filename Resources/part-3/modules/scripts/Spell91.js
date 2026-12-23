Spell91: [ function(t, e) {
"use strict";
cc._RF.push(e, "6fe8bPXJr1ISYBEueIPvoQN", "Spell91");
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
(e = t.call(this) || this).hitChanceBonus = [];
e.fdmgBonus = [];
return e;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t) {
e.owner.spell91State = !0;
var o = new a(e.get("parameterN")[0]);
e.hitChanceBonus.push(o);
e.owner.hitChance.addFinalBonus(o);
if (t.spell91State) {
o = new a(e.get("parameterM")[0]);
this.fdmgBonus.push(o);
e.owner.fdmgBonus.addFinalBonus(o);
}
}.bind(this);
t.onSkillHits.push(this.callback);
this.callback1 = function() {
this.owner.spell91State = !1;
for (var t = 0; t < e.hitChanceBonus.length; t++) e.owner.hitChance.removeFinalBonus(e.hitChanceBonus[t]);
e.hitChanceBonus = [];
for (var o = 0; o < e.fdmgBonus.length; o++) e.owner.fdmgBonus.removeFinalBonus(e.fdmgBonus[o]);
e.fdmgBonus = [];
}.bind(this);
t.endCastOnTarget.push(this.callback1);
};
i.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillHits);
this.callback = null;
(e = t.endCastOnTarget.indexOf(this.callback1)) >= 0 && r.fastRemoveAt(e, t.endCastOnTarget);
this.callback1 = null;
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