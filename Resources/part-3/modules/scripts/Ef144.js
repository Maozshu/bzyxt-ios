Ef144: [ function(t, e) {
"use strict";
cc._RF.push(e, "902bdW90HxFJqb9Z51wMt+V", "Ef144");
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
var n = t("./SEBase"), r = t("../utils/ArrayUtils"), a = function(e) {
o(i, e);
function i() {
return e.apply(this, arguments) || this;
}
var n = i.prototype;
n.takeRoundsEffect = function() {
for (var e = this.dataN, o = this.dataM, i = 0; i < o.length; i++) if (this.target.actionTypes.indexOf(o[i]) >= 0) {
var n = t("./StatusEffectFactory").createStatusEffect(e[0], this.target, this.target, this.pSkillID);
if (5 == o[i]) 2449 == e[0] && this.subCD(); else if (4 == o[i]) {
this.target.generalAttackNum > 1 && (n.numOverlap += this.target.generalAttackNum - 1);
if (this.target.actionTypes.indexOf(6) < 0) return;
} else if (2 == o[i] || 7 == o[i] || 10 == o[i]) return;
this.target.addStatusAtOnce(n);
this.target.eventBus.dispatch("statusEffectAdded", n);
}
};
n.oppTurnUpdate = function() {
for (var e = this.dataN, o = this.dataM, i = 0; i < o.length; i++) if (this.target.actionTypes.indexOf(o[i]) >= 0) {
var n = t("./StatusEffectFactory").createStatusEffect(e[0], this.target, this.target, this.pSkillID);
if (2 == o[i]) {
this.target.addStatusAtOnce(n);
this.target.eventBus.dispatch("statusEffectAdded", n);
} else if (7 == o[i]) {
this.target.addStatusAtOnce(n);
this.target.eventBus.dispatch("statusEffectAdded", n);
} else if (10 == o[i]) {
this.target.addStatusAtOnce(n);
this.target.eventBus.dispatch("statusEffectAdded", n);
}
}
};
n.subCD = function() {
if (!this.target.isDead) {
for (var t in this.target.usID2CD) this.target.usID2CD[t] -= this.target.cdStep - 1;
for (var t in this.target.usID2CD) if (this.target.usID2CD[t] <= 0) {
delete this.target.usID2CD[t];
t = parseInt(t);
var e = this.target.copiedSkills.indexOf(t);
if (e >= 0) {
r.fastRemoveAt(e, this.target.copiedSkills);
this.target.copiedSkillCandidates.push(t);
}
}
}
};
return i;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../utils/ArrayUtils": "ArrayUtils",
"./SEBase": "SEBase",
"./StatusEffectFactory": "StatusEffectFactory"
} ],