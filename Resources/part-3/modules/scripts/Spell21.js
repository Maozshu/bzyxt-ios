Spell21: [ function(t, e) {
"use strict";
cc._RF.push(e, "c9160cBYv5Ib6KymxrfmUhO", "Spell21");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
var e = this;
this.callback = function(t) {
var o = e.owner.getStateByEffectID(e.get("parameterN")[0]);
o && (t.multiplier += o.numOverlap * e.get("parameterM")[0] * .01);
};
t.dmgEnhancements.push(this.callback);
this.callback2 = function() {
var t = e.owner.getStateByEffectID(e.get("parameterN")[0]);
t && e.owner.removeStatusEffect(t);
}.bind(this);
t.onSkillFinish.push(this.callback2);
};
i.disposeForSkill = function(t) {
var e = t.onSkillFinish.indexOf(this.callback2);
e >= 0 && r.fastRemoveAt(e, t.onSkillFinish);
(e = t.dmgEnhancements.indexOf(this.callback)) >= 0 && r.fastRemoveAt(e, t.dmgEnhancements);
this.callback = this.callback2 = null;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],