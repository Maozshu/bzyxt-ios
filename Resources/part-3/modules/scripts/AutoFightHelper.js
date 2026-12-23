AutoFightHelper: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "f8f33CDsZ1GdK3061gGj74Y", "AutoFightHelper");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AutoFightHelper = void 0;
var i = t("../../utils/EvName"), n = t("../../gameconfigs/CFMgr"), r = t("../../utils/BtActionType"), a = function() {
function t(t, e) {
this.auto = !1;
this.mediator = t;
this.bs = e;
}
t.prototype.ctrlAuto = function(t) {
this.auto = t;
};
t.prototype.doAuto = function() {
if (this.auto) try {
var t = this.bs.entityA;
if (t.customAIs && t.customAIs.length > 0) this.mediator.node.emit(i.EvName.BATTLE_ACTION, {
t: r.BtActionType.AUTO,
id: t.battleID
}); else {
var e = this.getMaxUltraSk();
if (e > 0) {
this.mediator.node.emit(i.EvName.BATTLE_ACTION, {
t: r.BtActionType.SKILL,
id: t.battleID,
skillID: e,
useMap: !1
});
return;
}
var o = !1, a = t.attackSkillEquipped, s = n.getItem(a, "skill"), l = t.getSkill(a);
l && s && s.Cost > 0 && (1086 == a ? t.emotion.remaining >= s.Cost && (o = !0) : t.mp.remaining >= l.mpCost && (o = !0));
this.mediator.node.emit(i.EvName.BATTLE_ACTION, {
t: r.BtActionType.SKILL,
id: t.battleID,
skillID: a,
useMp: o
});
}
} catch (t) {
this.mediator.stopAuto();
}
};
t.prototype.getMaxUltraSk = function() {
for (var t = this.bs.entityA, e = [], o = t.getCurrentAllSkills().concat(t.copiedSkillCandidates, t.copiedSkills), i = [ 1921, 1922, 1923, 1993, 1986, 1988, 2082, 2124, 2165 ], r = 0; r < o.length; ++r) {
var a = o[r];
if (!(i.indexOf(a) >= 0)) {
var s = t.getSkill(a);
if (!t.sealed || s.get("SpecialCast")[0]) {
var l = !0;
if (!t.isCopiedSkill(a)) {
var c = n.getItem(a, "skill_condition");
if (c && c.usecondition.length > 0) {
c.usecondition[0];
t.getSkillLv(c.usecondition[1]) < c.usecondition[2] && (l = !1);
}
}
if (l && !(t.getSkillCDLeft(a) > 0) && t.isMpAvailable(a) && t.isUltimateSkillAvailable(a)) {
var p = s.testDmg(this.bs.entityB);
p > 0 && e.push({
i: a,
d: p
});
}
}
}
}
if (e.length > 0) {
for (var h = 0, u = 0, f = 0; f < e.length; f++) if (e[f].d > u) {
h = e[f].i;
u = e[f].d;
}
return h;
}
return 0;
};
return t;
}();
o.AutoFightHelper = a;
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../utils/BtActionType": "BtActionType",
"../../utils/EvName": "EvName"
} ],