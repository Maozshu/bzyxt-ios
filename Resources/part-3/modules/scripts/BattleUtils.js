BattleUtils: [ function(t, e) {
"use strict";
cc._RF.push(e, "b7ff5E5HZlIiqgp27j90oFL", "BattleUtils");
var o = t("./ConfigMgr"), i = t("./SkillTypes"), n = t("./Flags"), r = t("./battleinfo/RecordTypes"), a = {
testNs: function(t, e, r, a, s) {
var l = 0;
switch (t.get("Type")) {
case i.FIST:
l = o.getConst("4") + r.neishCh.finalValue;
break;

case i.BLADE:
case i.STICK:
case i.SWORD:
case i.WHIP:
case i.HIDDEN_WEAPON:
l = o.getConst("3");
break;

default:
l = r.neishCh.finalValue;
}
var c = l + e.get("InjuryProbability") - a.neishangResistance.finalValue + t.neishang.finalValue;
n.debug && console.log("内伤总几率：" + c);
return 100 * s.getRand() < c;
},
getUltSkillBaseID: function(t) {
var e = 0;
switch (o.getItem(t, "skill").Type) {
case i.FIST:
e = 1;
break;

case i.BLADE:
e = 2;
break;

case i.SWORD:
e = 4;
break;

case i.STICK:
e = 3;
break;

case i.WHIP:
e = 5;
break;

case i.HIDDEN_WEAPON:
e = 6;
break;

case i.NEIGONG:
e = 8;
break;

case i.QINGONG:
e = 7;
}
return e;
},
triggerState: function(e, o, i, n, r, a) {
void 0 === a && (a = 0);
var s = o.battleSystem, l = t("../battlesystem/statuseffects/StatusEffectFactory").createStatusEffect(e, o, i, n);
l.TargetType = a;
i.addStatusEffect(l);
r && s && this.showStatusDes(l, s);
return l;
},
triggerStateAtOnce: function(e, o, i, n, r, a) {
void 0 === a && (a = 0);
var s = o.battleSystem, l = t("../battlesystem/statuseffects/StatusEffectFactory").createStatusEffect(e, o, i, n);
l.TargetType = a;
i.addStatusAtOnce(l);
r && s && this.showStatusDes(l, s);
return l;
},
showStatusDes: function(t, e) {
n.recordEnabled && 0 != o.getItem(t.id, "buff").Name && e.dispatchRecord && (t.numOverlap > 1 ? e.dispatchRecord({
t: r.EFT_OVERLAPPED,
d: [ t.caster.battleID, t.target.battleID, t.id ]
}) : e.dispatchRecord({
t: r.STATES,
d: [ t.target.battleID, t.id ]
}));
},
triggerSingleState: function(e, i, n, r, a) {
var s = o.getItem(e, "buff"), l = i.battleSystem, c = n.hasEffectID(e), p = s.IsResist;
c && (p = c.isResist);
if (l && 1 == s.Type && p && 100 * l.getRand() < n.nerfResistCh.finalValue) n.resistIds.push(e); else {
var h = t("../battlesystem/statuseffects/StatusEffectFactory").createStatusEffect(e, i, n, r);
n.addStatusEffect(h);
a && l && this.showStatusDes(h, l);
}
},
getHbSkillID: function(t) {
var e = t.getAvailableSkill();
o.getItem(e, "skill").Type == i.HIDDEN_WEAPON && (e = t.fistSkillEquipped);
return e;
},
testResolve: function(t, e) {
if (!t.canResolve) return !1;
var o = t.battleSystem, i = t.resolveCh.finalValue;
return 3 != e.get("Special") && i > 0 && 100 * o.getRand() < i;
},
triggerStatusForOpposing: function(t) {
var e = t.target.battleSystem;
if (t.target.defaultTarget && e.sqGroupA) {
var o = e.getOppGrp(t.target.battleID).getAllFighters();
if (t.dataM.length > 0) for (var i = 0; i < o.length; i++) o[i].hasEffectID(t.dataM[0]) || a.triggerStateAtOnce(t.dataM[0], t.target, o[i], t.pSkillID, !0);
}
},
getTriangleType: function(t) {
if (t.length < 3) return 0;
function e(t, e, o, i, n, r) {
var a = t - o, s = e - i, l = n - o, c = r - i, p = (a * l + s * c) / (Math.sqrt(a * a + s * s) * Math.sqrt(l * l + c * c)), h = Math.max(-1, Math.min(1, p)), u = Math.acos(h) * (180 / Math.PI);
return Math.round(u);
}
var o = [], i = e(t[0].x, t[0].y, t[1].x, t[1].y, t[2].x, t[2].y);
o.push(i);
i = e(t[0].x, t[0].y, t[2].x, t[2].y, t[1].x, t[1].y);
o.push(i);
i = e(t[1].x, t[1].y, t[0].x, t[0].y, t[2].x, t[2].y);
o.push(i);
o.sort(function(t, e) {
return e - t;
});
var n = o[0], r = 0;
n < 90 && n > 0 ? r = 1 : 90 == n ? r = 2 : n > 90 && n < 180 ? r = 3 : 0 != n && 180 != n || (r = 0);
return r;
},
setLinePlayersTriangleType: function(t) {
var e = [];
if (t && t.linePlayerIds.length > 2) for (var o = 0; o < t.linePlayerIds.length; o++) {
var i = t.getPlayer(t.linePlayerIds[o]);
i && !i.isDead && e.push(i);
}
if (e.length > 2) for (var n = this.getTriangleType(e), r = 0; r < e.length; r++) e[r].triangleType = n;
},
getAllFeats: function(t) {
for (var e = [], i = o.getItem(t, "skill"), n = 1; ;++n) {
var r = "ID" + n.toString();
if (!i.hasOwnProperty(r) || 0 == i[r]) break;
e.push(i[r]);
}
return e;
}
};
e.exports = a;
cc._RF.pop();
}, {
"../battlesystem/statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./ConfigMgr": "ConfigMgr",
"./Flags": "Flags",
"./SkillTypes": "SkillTypes",
"./battleinfo/RecordTypes": "RecordTypes"
} ],