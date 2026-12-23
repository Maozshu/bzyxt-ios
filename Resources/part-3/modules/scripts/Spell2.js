Spell2: [ function(t, e) {
"use strict";
cc._RF.push(e, "733a05PnnRJH42iJgm+GHPv", "Spell2");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../../BattleUtils"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function() {
var t = this.owner.battleSystem;
if (100 * t.getRand() < this.get("parameterN")[0]) for (var e = this.get("parameterM"), o = 0; o < e.length; ++o) if (0 !== e[o]) if (this.owner.defaultTarget) for (var i = t.defendingGroup.getAllPlayers(), n = 0; n < i.length; ++n) a.triggerState(e[n], this.owner, i[n], this.parentSkill.id, !1); else {
var r = this.owner.opponent;
a.triggerState(e[o], this.owner, r, this.parentSkill.id, !0);
}
}.bind(this);
t.onSkillCasts.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillCasts.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillCasts);
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],