ShizidaoSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "cc95e8CAfBP859RUvFDFu7l", "ShizidaoSkill");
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
var n = t("./Skill"), r = t("../BattleUtils"), a = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.reckoningSuccess = function(e) {
var o = this.feat.get("SpecialData2");
if (o && o.length > 0) {
var i = this._rival.hasEffectID(o[0]);
if (i) {
i.numOverlap >= o[1] && r.triggerStateAtOnce(o[2], this._performer, this._performer, this._skillID);
this._rival.removeStatusEffect(i);
}
}
t.prototype.reckoningSuccess.call(this, e);
};
return e;
}(n);
e.exports = a;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./Skill": "Skill"
} ],