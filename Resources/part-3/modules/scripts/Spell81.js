Spell81: [ function(t, e) {
"use strict";
cc._RF.push(e, "52f2fVfv95Fsr4JFotSZW6B", "Spell81");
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
var n = t("../../BattleUtils"), r = t("../../ConfigMgr"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.apply = function() {
t.prototype.apply.call(this);
var e = this.get("parameterN");
if (!this.owner._unarmedWeapon && this.owner && this.owner.getargetType) {
var o = r.getItem(this.parentSkill.id, "skill");
if (o && o.Type == this.owner.skillTypeEquipped && this.owner.attackSkillEquipped == this.parentSkill.id) for (var i = 0; i < e.length; ++i) 0 !== e[i] && n.triggerState(e[i], this.owner, this.owner, this.parentSkill.id, !0);
}
};
return e;
}(t("./Spell"));
e.exports = a;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../ConfigMgr": "ConfigMgr",
"./Spell": "Spell"
} ],