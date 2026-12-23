Spell53: [ function(t, e) {
"use strict";
cc._RF.push(e, "f2593jgMR1EC4BF6Gf45Yyx", "Spell53");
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
var n = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
i.prototype.applyToSkill = function() {
for (var e = this.get("parameterN"), o = this.get("parameterM"), i = 0; i < e.length; i++) if (this.owner.isSkillEquipped(e[i]) && this.parentSkill.id == this.owner.attackSkillEquipped) for (var n = 0; n < o.length; n++) {
var r = t("../../statuseffects/StatusEffectFactory").createStatusEffect(o[n], this.owner, this.owner, this.parentSkill.id);
this.owner.addStatusAtOnce(r);
}
};
return i;
}(t("./Spell"));
e.exports = n;
cc._RF.pop();
}, {
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./Spell": "Spell"
} ],