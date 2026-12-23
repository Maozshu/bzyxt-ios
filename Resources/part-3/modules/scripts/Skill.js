Skill: [ function(t, e) {
"use strict";
cc._RF.push(e, "99cd0+TpaJOEIAiz6XoGzXP", "Skill");
function o(t, e) {
for (var o = 0; o < e.length; o++) {
var i = e[o];
i.enumerable = i.enumerable || !1;
i.configurable = !0;
"value" in i && (i.writable = !0);
Object.defineProperty(t, i.key, i);
}
}
function i(t, e, i) {
e && o(t.prototype, e);
i && o(t, i);
Object.defineProperty(t, "prototype", {
writable: !1
});
return t;
}
function n(t, e) {
t.prototype = Object.create(e.prototype);
t.prototype.constructor = t;
r(t, e);
}
function r(t, e) {
return (r = Object.setPrototypeOf || function(t, e) {
t.__proto__ = e;
return t;
})(t, e);
}
var a = t("./SkillBase"), s = t("../ConfigMgr"), l = t("../BattleUtils"), c = t("../battleinfo/HitInfo"), p = t("../EquipmentType"), h = t("../Flags"), u = t("../battleinfo/RecordTypes"), f = t("../BattleInfoRecorder"), d = t("../statuseffects/StatusEffectFactory"), g = function(t) {
n(e, t);
function e() {
var e;
(e = t.call(this) || this)._reckoningFailedFun = e.reckoningFailed;
e._reckoningSuccessFun = e.reckoningSuccess;
e.itemID = 0;
e.battleSys = null;
e.useMp = !1;
e.mpCost = 0;
e._numCombos = 0;
e.btInfo = {
performer: 0,
target: 0,
skillID: 0,
featID: 0,
shipoed: !1,
startStatus: null,
hits: [],
dotInfos: []
};
return e;
}
var o = e.prototype;
o.runTurn = function(t, e, o, i) {
void 0 === i && (i = !1);
this.battleSys = t.battleSystem;
this._performer = t;
this._rival = e;
this._performer.rival = e;
o = Number(o);
this._skillID = o;
this.dSkill = this._performer.getSkill(o);
if (!i && !this.checkCanTrigger()) return !1;
this.selectFeatForSkill();
this.btInfo.performer = this._performer.battleID;
this.btInfo.target = this._rival.battleID;
this.btInfo.skillID = o;
this.btInfo.featID = this.feat.id;
this.performSkill();
for (var n = 0; n < this.dSkill.onSkillFinish.length; ++n) (0, this.dSkill.onSkillFinish[n])();
this._performer.mpCost = 0;
return !0;
};
o.selectFeatForSkill = function() {
this.feat = this.dSkill.selectFeat(this._rival);
};
o.checkCanTrigger = function() {
if (!this.itemID && this.dSkill.get("Type1") >= 3) {
if (!this._performer.shipoActionState && this._performer.sealed && !this.dSkill.get("SpecialCast")[0]) return !1;
if (!this._performer.isUltimateSkillAvailable(this._skillID)) return !1;
if (!this._performer.shipoActionState && !this._performer.isMpAvailable(this._skillID)) return !1;
var t = this._performer.shipoActionState ? 0 : this.dSkill.mpCost;
h.debug && console.log("消耗内力：" + t);
var e = s.getItem(this._skillID, "skill");
if (e && (6 == e.Type1 || 7 == e.Type1)) {
t = e.Cost;
h.debug && console.log("自身银两：" + this._performer.coins + "  消耗银两：" + t);
}
t > 0 && this._performer.actionTypes.push(8);
this._performer.ef284States[this._skillID] && 0 == this._performer.continuousAtkSkillId && (t = 0);
this._performer.consumeMp(t);
this._performer.addSkillToCD(this._skillID);
this.mpCost = t;
this._performer.mpCost = t;
}
return !0;
};
o.dmgPostProcess = function(t) {
return t;
};
o.testShiPo = function() {
if (this._performer.shipoImmune || this.itemID || this._rival.isFrozen || this.dSkill.unshipoable || this._rival.unspecialShipoActionState) return !1;
if (1099 != this._rival.getAvailableSkill()) return !1;
for (var t = s.getItem(1099, "skill"), e = !1, o = this._performer.isBareFist() ? 1148 : 1146, i = 0; i < t.BigSkill.length; ++i) {
var n = t.BigSkill[i];
if (n != o && 0 == this._rival.getSkillCDLeft(n)) {
e = !0;
break;
}
}
if (!e) return !1;
var r = this._rival, a = this._performer, l = r.getSkillLv(r.getAvailableSkill()), c = a.getSkillLv(a.getAvailableSkill());
console.log("是否能识破概率：（攻击方招架 - 受击方破招 - 当前技能破招属性）是否大于等于50 " + (a.parryCh.finalValue - r.pozhao.finalValue - this.dSkill.pozhaoBonus.finalValue) + " （攻击方闪避- 受击方命中）是否大于等于 130 " + (a.dodge.finalValue - r.hitChance.finalValue) + " 等级是否大于等于100 " + (c - l));
if (a.parryCh.finalValue - r.pozhao.finalValue - this.dSkill.pozhaoBonus.finalValue >= 50 || a.dodge.finalValue - r.hitChance.finalValue >= 130 || c - l >= 100) return !1;
var p = r.perception.finalValue - a.shenfa.finalValue + .5 * (l - c), u = .05 * l;
(p += this._performer.shipoAttr.finalValue - this._performer.shipoResist.finalValue) < u && (p = u);
h.debug && console.log("识破概率：" + p);
return 100 * this.battleSys.getRand() < p;
};
o.shipoCheck = function() {
if (!this.dSkill || this.dSkill.get("SpecialCast")[1]) return !1;
if (this._rival.shipoState && this.testShiPo()) {
var t = d.createStatusEffect(1549, this._rival, this._rival, 1099);
t.numRounds = 1;
this._rival.addStatusEffect(t);
var e = d.createStatusEffect(1558, this._rival, this._rival, 1099);
e.numRounds = 1;
this._rival.addStatusEffect(e);
var o = d.createStatusEffect(1551, this._rival, this._performer, 1099);
o.numRounds = 3;
this._performer.addStatusEffect(o);
return !0;
}
return !1;
};
o.specialShipoCheck = function() {
return (0 == this._performer.ef290State.length || this._performer.ef290State.length > 0 && 0 == this._performer.ef290State[0]) && !this.itemID && 100 * this.battleSys.getRand() <= this._rival.specialShipoCh && !this._rival.unspecialShipoActionState && this._rival.specialShipoParentSkillId == this._rival.attackSkillEquipped && !this._performer.shipoActionState;
};
o.beforeCalculateAtk = function() {
if (h.recordEnabled) {
var t = 0, e = this._performer.getEquipment(p.WEAPON);
if (e) {
t = e.data.itemID;
e.hasOwnProperty("parentID") && e.parentID && (t = e.parentID);
}
this.battleSys.dispatchRecord({
t: u.ATK,
d: [ this._performer.battleID, this._rival.battleID, this.feat.id, this.feat.sn, t, !1, this.dSkill.get("Type1") >= 3, this.itemID, this._skillID ]
});
}
2 == this.feat.get("Trigger") && (1 == this.feat.get("Target") || 4 == this.feat.get("Target") ? this.dSkill.triggerBuff(this.feat, this._performer, !0) : this.dSkill.triggerBuff(this.feat, this._rival, !0));
if (!this.itemID && this.dSkill.get("Type1") >= 3 && this.mpCost > 0) {
var o = !1;
for (var i in this._performer.ultAttComplications) {
o = !0;
break;
}
o && this.battleSys.dispatchRecord({
t: u.ULTCOMP,
d: [ this._performer.battleID ]
});
h.debug && console.log("绝招并发症：" + this.mpCost);
for (var i in this._performer.ultAttComplications) for (var n = this._performer.ultAttComplications[i], r = 0; r < n.statuses.length; ++r) {
h.debug && console.log("绝招并发症buff: " + n.statuses[r]);
l.triggerState(n.statuses[r], n.caster, n.target, n.pSkillID, !0);
}
}
if (6 == this.feat.get("Special")) for (var a = this._performer.statusEffects.begin(); a.data; ) {
var c = a.data;
if (c.isTemporary) {
var d = s.getItem(c.id, "buff");
1 != d.Effect && 31 != d.Effect && 32 != d.Effect || 1 == d.IsDebreak || this._performer.removeStatusEffect(c);
}
a.next();
}
if (this.useMp && this.dSkill.get("Type1") < 3 && 8 === this.feat.get("Special")) {
var g = this.dSkill.mpCost;
this._performer.mp.remaining >= g && this._performer.consumeMp(g);
}
this.btInfo.startStatus = f.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
for (var m = 0; m < this.dSkill.onSkillCasts.length; ++m) (0, this.dSkill.onSkillCasts[m])();
this._performer.ef284States[this._skillID] && 0 == this._performer.continuousAtkSkillId && delete this._performer.ef284States[this._skillID];
this.dSkill.testMustHit(this._rival);
this._performer.beforeCalculateAtk(this._skillID);
for (var y = 0; y < this.dSkill.beforeCastOnTarget.length; ++y) (0, this.dSkill.beforeCastOnTarget[y])(this._rival, this._skillID);
this._performer.onPassivetriggering(this._skillID, this._rival);
this._rival.beforeHit(this._skillID, this._performer);
this._performer.beforeAtk(this._skillID, this._rival);
};
o.afterCalculateAtk = function() {
if (this.useMp && 14 === this.feat.get("Special") && !this._performer.emotionLocked) {
var t = s.getItem(this._skillID, "skill");
if (this._performer.emotion.remaining >= t.Cost) {
this._performer.emotion.remaining -= t.Cost;
this._performer.eventBus.dispatch("emotionChanged");
if (this.dSkill.get("Type1") < 3) {
var e = this._performer.actionTypes.indexOf(9);
e >= 0 && this._performer.actionTypes.splice(e, 1);
}
}
}
this._performer.afterAtk(this._skillID, this._rival);
};
o.performSkill = function() {
this.beforeCalculateAtk();
if (0 != this.feat.get("DamegePercent") || 0 == this.feat.get("Trigger") || 3 == this.feat.get("Trigger")) if (this.specialShipoCheck()) {
this._rival.specialShipoActionState = !0;
this._rival.specialShipoCh = 0;
var t = d.createStatusEffect(2871, this._performer, this._performer, 2082);
t.numRounds = 1;
this._performer.addStatusEffect(t);
this.btInfo.shipoed = !0;
this.battleSys.dispatchRecord({
t: u.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else if (this.dSkill.mustHit || !this.shipoCheck()) this.calculateAtk(0); else {
this.btInfo.shipoed = !0;
this.battleSys.dispatchRecord({
t: u.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
}
this.afterCalculateAtk();
for (var e = 0; e < this.dSkill.afterCastOnTarget.length; ++e) (0, this.dSkill.afterCastOnTarget[e])(this._rival, this._skillID);
for (var o = 0; o < this.dSkill.endCastOnTarget.length; ++o) (0, this.dSkill.endCastOnTarget[o])();
this.battleSys.dispatchRecord({
t: u.RC_INFO
});
};
o.calculateAtk = function(t) {
this._performer.friendActionState = 1;
var e = this.dSkill.numHits;
e < this._performer.numHits && this.dSkill.get("Type1") < 3 && (e = this._performer.numHits);
0 == t && e > 1 && (t = e);
for (var o = 0; o < e; ++o) {
e > 1 && t--;
this.curHit = new c();
this.btInfo.hits.push(this.curHit);
var i = {};
this._performer.calculateAtkEf(this._skillID, this._rival);
if (this._performer.blind || this._rival.mblind) {
var n = this._rival.getSkill(this._rival.qingongSkillID).selectFeat();
this.battleSys.dispatchRecord({
t: u.DODGE,
d: [ this._rival.battleID, n.id, n.sn ]
});
this.itemID || this._performer.onMiss();
var r = this._performer.hp.remaining;
this._rival.onDodge(this._performer);
this.curHit.dodged = !0;
this.curHit.dodgedData = [ r - this._performer.hp.remaining, this._performer.battleID ];
if (this._rival.actionSkillId) {
this.curHit.dodgedSkillId = this._rival.actionSkillId;
this._rival.actionSkillId = 0;
}
this._rival.actionTypes.push(2);
} else {
var a = this.dSkill.testHit(this._rival, this.feat, i);
if (this._rival.alwaysHit || this.dSkill.mustHit || a) {
if (!(this.dSkill.get("Iscloseatk") || this.dSkill.get("Ismagicatk") || this._rival.alwaysHit || this.dSkill.mustHit || 3 == this.feat.get("Special"))) {
this.itemID || this._rival.onTransfer(this._skillID, this._performer);
if (this._rival.transferActionState) {
this.battleSys.dispatchRecord({
t: u.TRANSFER,
d: [ this._performer.battleID, this._rival.battleID ]
});
this.curHit.transfer = !0;
this._rival.transferActionState = !1;
return;
}
}
var p = l.getHbSkillID(this._rival), h = this._rival.getSkill(p), f = !1, g = !1;
if ((0 == this._performer.ef290State.length || this._performer.ef290State.length > 0 && 0 == this._performer.ef290State[1]) && !this._rival.alwaysHit && this._rival.specialTestParrySkillID[this._performer.battleID] > 0) {
this.curHit.specialparry = !0;
p = this._rival.specialTestParrySkillID[this._performer.battleID];
this.battleSys.dispatchRecord({
t: u.PARRY,
d: [ p, this._performer.battleID, this._rival.battleID ]
});
h = this._rival.getSkill(p);
console.log("特殊招架反击技能id:" + p);
h || console.log("特殊招架反击技能没有学习成功");
this.specialcounterAtk(h);
return;
}
if (this._rival.alwaysHit || this.dSkill.mustHit || !this.testParry()) {
this.itemID || this._performer.onAttacked(this._skillID, this._rival);
if (!this.dSkill.mustHit && this.dSkill.get("Iscloseatk")) {
this.curHit.resolved = l.testResolve(this._rival, this.feat);
if (this.curHit.resolved) {
var m = d.createStatusEffect(1968, this._rival, this._rival, 0);
this._rival.addStatusEffect(m);
if (1119 == this._performer.neigongSkillID) {
var y = d.createStatusEffect(2038, this._performer, this._rival, 1119);
this._rival.addStatusAtOnce(y);
}
var v = this.dSkill.calculateDmg(this._rival, this.feat, 1, this.useMp), _ = this._rival.gengu.finalValue * s.getConst(420);
v > _ && (v = _);
this.dSkill.applyDamage(v, this._performer, this.feat);
this.battleSys.dispatchRecord({
t: u.RESOLVE,
d: [ this._performer.battleID, this._rival.battleID ]
});
return;
}
}
if (!this.itemID && !this._performer.blind && !this._rival.mblind) {
this.dSkill.get("Type1") < 3 && e > 1 && this._performer.generalAttackNum++;
this._rival.numHit++;
this._rival.sanDaonumHit++;
this._rival.onComboHit(t, this._performer);
}
this.doThingsWhenHit();
this._performer.friendActionState = 2;
var S = this.dSkill.contest(this._rival, this.feat);
this.curHit.contestFailed = !S;
if (S) {
this._reckoningSuccessFun && this._reckoningSuccessFun();
f = !0;
} else this._reckoningFailedFun && this._reckoningFailedFun();
this._performer.onAtkerOrCounterHit(this._skillID, this._rival);
this._rival.extraDmg.length > 0 && (this.curHit.extraDmg = this._rival.extraDmg.shift());
} else {
this.curHit.parry = !0;
this.battleSys.dispatchRecord({
t: u.PARRY,
d: [ p, this._performer.battleID, this._rival.battleID ]
});
if (this.eligibleForCounterAtk(this._rival) && this.testCounterAttack()) {
this.counterAtk(h);
g = !0;
}
}
if (!g) {
console.log("近战概率反击: " + this._rival.caWithoutParryCh.finalValue);
!this._rival.isDead && this.eligibleForCounterAtk(this._rival) && 100 * this.battleSys.getRand() < this._rival.caWithoutParryCh.finalValue && this.counterAtk(h);
}
if (!f) {
var M = this._rival.getStateByEffectID(1551);
M && this._rival.removeStatusEffect(M);
this._performer.onMiss();
this._rival.actionTypes.push(7);
if (!this._performer.blind && !this._rival.mblind) for (var I = 0; I < this.dSkill.onMissOnTarget.length; ++I) (0, 
this.dSkill.onMissOnTarget[I])(this._rival);
}
} else {
this.battleSys.dispatchRecord({
t: u.DODGE,
d: [ this._rival.battleID, i.qgFeat, i.sn ]
});
this.itemID || this._performer.onMiss();
var E = this._performer.hp.remaining;
this._rival.onDodge(this._performer);
this.curHit.dodgedData = [ E - this._performer.hp.remaining, this._performer.battleID ];
if (!this._performer.blind && !this._rival.mblind) for (var T = 0; T < this.dSkill.onMissOnTarget.length; ++T) (0, 
this.dSkill.onMissOnTarget[T])(this._rival);
this.curHit.dodged = !0;
if (this._rival.actionSkillId) {
this.curHit.dodgedSkillId = this._rival.actionSkillId;
this._rival.actionSkillId = 0;
}
this._rival.actionTypes.push(2);
}
}
}
};
o.eligibleForCounterAtk = function(t) {
return !!this.dSkill.get("Iscloseatk") && !(t.ef280Data.length > 0 && 1 == t.ef280Data[1]);
};
o.testParry = function() {
return this.dSkill.testParry(this._rival, this.feat);
};
o.testCounterAttack = function() {
return this.dSkill.testCounterAttack(this._rival);
};
o.doThingsWhenHit = function() {
this.itemID && this.battleSys.dispatchRecord({
t: u.ITEM_SKILL,
d: [ this._performer.battleID, this.itemID ]
});
if (!this.itemID) {
this._rival.onHit(this._skillID, this._performer);
this._rival.onHitorCounterHit(this._skillID, this._rival);
this._performer.actionTypes.push(1);
for (var t = 0; t < this.dSkill.onSkillHits.length; ++t) this.dSkill.onSkillHits[t](this._rival);
}
};
o.counterAtk = function(t) {
var e = t.counterSelectFeat(), o = 1 + .01 * this._rival.counterAtkDmgMultiplier.finalValue - .01 * this._performer.counterAtkDmgReduction.finalValue;
h.debug && console.log("51号属性", this._rival.counterAtkDmgMultiplier.finalValue);
var i = this._rival.sd.remaining, n = t.doDamageAndSE(this._performer, e, o, !1, null, !0), r = this._rival.sd.remaining, a = !1, s = n.dmg;
if (i > 0) {
s -= i - r;
a = !0;
}
var c = {
skillID: t.id,
featID: e.id,
sdState: a,
dmg: s,
extraDmg: 0,
endStatus: {}
}, d = this._rival.skillID2MModelID[t.id];
if (d && 2249 != d) {
c.skillID = d;
var g = l.getAllFeats(d);
c.featID = g[Math.floor(g.length * this.battleSys.getRand())];
}
if (h.recordEnabled) {
var m = 0, y = this._rival.getEquipment(p.WEAPON);
if (y) {
m = y.data.itemID;
y.hasOwnProperty("parentID") && y.parentID && (m = y.parentID);
}
this.battleSys.dispatchRecord({
t: u.ATK,
d: [ this._rival.battleID, this._performer.battleID, e.id, e.sn, m, !0, t.get("Type1") >= 3 ]
});
this.curHit.ca = c;
}
this._performer.onHitorCounterHit(t.id, this._performer);
this._rival.onAtkerOrCounterHit(t.id, this._performer);
this._performer.extraDmg.length > 0 && (c.extraDmg = this._performer.extraDmg.shift());
c.endStatus = f.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
};
o.specialcounterAtk = function(t) {
var e;
e = this.dSkill.get("Iscloseatk") ? t.getFeat(208307) : t.getFeat(208308);
h.debug && console.log("特殊格挡反击技能: " + t.id);
var o = 1 + .01 * this._rival.counterAtkDmgMultiplier.finalValue - .01 * this._performer.counterAtkDmgReduction.finalValue, i = this._rival.sd.remaining, n = t.doDamageAndSE(this._performer, e, o, !1, null, !0), r = this._rival.sd.remaining, a = !1, s = n.dmg;
if (i > 0) {
s -= i - r;
a = !0;
}
var l = {
skillID: t.id,
featID: e.id,
sdState: a,
dmg: s,
extraDmg: 0,
endStatus: {}
};
if (h.recordEnabled) {
var c = 0, d = this._rival.getEquipment(p.WEAPON);
if (d) {
c = d.data.itemID;
d.hasOwnProperty("parentID") && d.parentID && (c = d.parentID);
}
this.battleSys.dispatchRecord({
t: u.ATK,
d: [ this._rival.battleID, this._performer.battleID, e.id, e.sn, c, !0, t.get("Type1") >= 3 ]
});
this.curHit.ca = l;
}
this._performer.onHitorCounterHit(t.id, this._performer);
this._rival.onAtkerOrCounterHit(t.id, this._performer);
this._performer.extraDmg.length > 0 && (l.extraDmg = this._performer.extraDmg.shift());
l.endStatus = f.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
};
o.reckoningFailed = function() {};
o.reckoningSuccess = function() {
var t = this._rival.sd.remaining, e = this.dSkill.doDamageAndSE(this._rival, this.feat, 1, this.useMp, this.dmgPostProcess.bind(this), !0), o = this._rival.sd.remaining;
this.curHit.dmg = e.dmg;
if (t > 0) {
this.curHit.dmg = e.dmg - (t - o);
this.curHit.sdState = !0;
}
this.curHit.endStatus = f.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
};
i(e, [ {
key: "reckoningSuccessFun",
get: function() {
return this._reckoningSuccessFun;
},
set: function(t) {
this._reckoningSuccessFun = t;
}
}, {
key: "reckoningFailedFun",
get: function() {
return this._reckoningFailedFun;
},
set: function(t) {
this._reckoningFailedFun = t;
}
} ]);
return e;
}(a);
e.exports = g;
cc._RF.pop();
}, {
"../BattleInfoRecorder": "BattleInfoRecorder",
"../BattleUtils": "BattleUtils",
"../ConfigMgr": "ConfigMgr",
"../EquipmentType": "EquipmentType",
"../Flags": "Flags",
"../battleinfo/HitInfo": "HitInfo",
"../battleinfo/RecordTypes": "RecordTypes",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./SkillBase": "SkillBase"
} ],