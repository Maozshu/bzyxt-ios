Ef174: [ function(t, e) {
"use strict";
cc._RF.push(e, "e7fc3REAZhOrIelq06X9Hod", "Ef174");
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
var n = t("../BattleUtils"), r = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
var i = e.prototype;
i.apply = function() {
this.isAdd = !1;
};
i.oppTurnUpdate = function() {
var t = this.target.getSkill(this.pSkillID).mainSkillID;
if (!this.isAdd && this.target.attackSkillEquipped == t && !this.target._unarmedWeapon) {
var e = !1, o = this.target.getSkillLv(this.target.attackSkillEquipped);
this.dataN.indexOf(this.target.neigongSkillID) >= 0 && o - this.target.getSkillLv(this.target.neigongSkillID) <= 10 && (e = !0);
if (e) {
for (var i = 0; i < this.dataM.length; i++) n.triggerStateAtOnce(this.dataM[i], this.target, this.target, this.pSkillID, !0);
this.isAdd = !0;
}
}
};
return e;
}(t("./SEBase"));
e.exports = r;
cc._RF.pop();
}, {
"../BattleUtils": "BattleUtils",
"./SEBase": "SEBase"
} ],