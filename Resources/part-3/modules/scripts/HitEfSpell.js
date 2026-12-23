HitEfSpell: [ function(t, e) {
"use strict";
cc._RF.push(e, "77d76oep05A+4lWRxFxsL2Z", "HitEfSpell");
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
var n = t("./Spell"), r = t("../../utils/ArrayUtils"), a = t("../../BattleUtils"), s = t("../../Flags"), l = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.callback = function(e) {
var o = this.owner.battleSystem;
s.debug && console.log("4 spell:" + this.get("parameterN")[0], JSON.stringify(this.get("parameterM")));
if (100 * o.getRand() < this.get("parameterN")[0]) for (var i = this.get("parameterM"), n = 0; n < i.length; ++n) 0 !== i[n] && a.triggerState(i[n], this.owner, e, t.id, !0);
}.bind(this);
t.onSkillHits.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.callback);
e >= 0 && r.fastRemoveAt(e, t.onSkillHits);
};
return e;
}(n);
e.exports = l;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../Flags": "Flags",
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],