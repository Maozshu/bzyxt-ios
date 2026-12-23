Spell38: [ function(t, e) {
"use strict";
cc._RF.push(e, "164deAAQXlD+4WlWz/1yHFb", "Spell38");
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
var e;
(e = t.call(this) || this).hitTurn = 0;
e.numTiers = 0;
return e;
}
var i = e.prototype;
i.applyToSkill = function(t) {
this.onCast = function() {
this.numTiers > 0 && this.owner.turn - this.hitTurn > 3 && (this.numTiers = 0);
}.bind(this);
t.onSkillCasts.push(this.onCast);
this.onHit = function() {
this.hitTurn = this.owner.turn;
var t = this.get("parameterM")[0];
if (this.numTiers < t) {
++this.numTiers;
this.numTiers > t && (this.numTiers = t);
}
}.bind(this);
t.onSkillHits.push(this.onHit);
var e = this;
this.callback = function(t) {
t.additive += e.numTiers * e.get("parameterN")[0];
};
t.dmgEnhancements.push(this.callback);
};
i.disposeForSkill = function(t) {
var e = t.onSkillHits.indexOf(this.onHit);
e >= 0 && r.fastRemoveAt(e, t.onSkillHits);
(e = t.onSkillCasts.indexOf(this.onCast)) >= 0 && r.fastRemoveAt(e, t.onSkillCasts);
(e = t.dmgEnhancements.indexOf(this.callback)) >= 0 && r.fastRemoveAt(e, t.dmgEnhancements);
this.callback = null;
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../../utils/ArrayUtils": "ArrayUtils",
"./Spell": "Spell"
} ],