MpDataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "93284wYRIlFmo5nxJH9RNep", "MpDataSkill");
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
var n = t("./DataSkill"), r = t("../../ConfigMgr"), a = t("../../Flags"), s = function(t) {
o(e, t);
function e() {
return t.apply(this, arguments) || this;
}
e.prototype.defaultContest = function(t, o) {
var i = e.mpContest(this.owner, t);
if (!0 === i) return i;
var n = this.owner.battleSystem, r = o.get("MPCompetition") + this.mpContestOffset;
a.debug && console.log("内力比拼概率:" + r);
return 100 * n.getRand() < r;
};
e.mpContest = function(t, e) {
if (!e) return !0;
var o = e.getSkill(e.neigongSkillID), i = t.getSkill(t.neigongSkillID), n = r.getConst("148"), a = t.mp.pkLimit * (1 + t.getCurAutoValue()) + t.getSkillLv(t.neigongSkillID) * n * i.get("Coefficient"), s = e.mp.pkLimit * (1 + e.getCurAutoValue()) + e.getSkillLv(e.neigongSkillID) * n * o.get("Coefficient");
console.log("内力比拼双方的值: 攻击方: " + a + " 受击方: " + s);
var l = t.getStateByEffectType(257);
l && (a += l.dataN[0]);
a += t.contestOffset;
(l = e.getStateByEffectType(257)) && (s += l.dataN[0]);
s += e.contestOffset;
console.log("状态257内力比拼双方的值: 攻击方: " + a + " 受击方: " + s);
return a >= s;
};
return e;
}(n);
e.exports = s;
cc._RF.pop();
}, {
"../../ConfigMgr": "ConfigMgr",
"../../Flags": "Flags",
"./DataSkill": "DataSkill"
} ],