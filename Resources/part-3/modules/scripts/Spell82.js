Spell82: [ function(t, e) {
"use strict";
cc._RF.push(e, "63c1fhC/LRBNrvUFJqANS6h", "Spell82");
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
var n = t("../../BattleUtils"), r = t("../../utils/ArrayUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function() {
var e = this.get("parameterN"), o = this.get("parameterM");
if (100 * this.owner.battleSystem.getRand() <= o[0]) for (var i = 0; i < e.length; ++i) 0 !== e[i] && (this.owner.ef284States[t.id] || n.triggerState(e[i], this.owner, this.owner, this.parentSkill.id, !0));
}.bind(this);
t.onSkillCasts.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillCasts.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillCasts);
};
return e;
}(t("./Spell"));
e.exports = a;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],