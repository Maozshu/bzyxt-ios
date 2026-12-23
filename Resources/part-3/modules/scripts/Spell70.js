Spell70: [ function(t, e) {
"use strict";
cc._RF.push(e, "0a7c9f6r9ZHpI+Kd8Pur5JP", "Spell70");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.applyToSkill = function(e) {
var o = this, i = this.get("parameterN");
this.callback = function() {
for (var n = 0; n < i.length; n++) {
var r = t("../../statuseffects/StatusEffectFactory").createStatusEffect(i[n], o.owner, o.owner, e.id);
o.owner.addStatusEffect(r);
}
};
e.onSkillHits.push(this.callback);
};
n.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillHits);
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],