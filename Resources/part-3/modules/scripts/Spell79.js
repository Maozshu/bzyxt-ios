Spell79: [ function(t, e) {
"use strict";
cc._RF.push(e, "0648eZtZ5ZJ76vJlD3+05Ab", "Spell79");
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
var n = t("../../utils/ArrayUtils"), r = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var r = i.prototype;
r.applyToSkill = function(e) {
var o = this, i = this.get("parameterN"), n = this.get("parameterM");
this.callback = function(r) {
if (e.id == i[0]) {
var a = t("../../statuseffects/StatusEffectFactory").createStatusEffect(n[0], o.owner, r, e.id), s = r.hasEffectID(n[0]);
s ? s.numOverlap += n[1] - 1 : a.numOverlap = n[1];
o.owner.defaultTarget ? r.addStatusEffect(a) : r.addStatusAtOnce(a);
}
};
e.onSkillHits.push(this.callback);
};
r.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && n.fastRemoveAt(e, t.onSkillHits);
this.callback = null;
};
return i;
}(t("./Spell"));
e.exports = r;
cc._RF.pop();
}, {
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],