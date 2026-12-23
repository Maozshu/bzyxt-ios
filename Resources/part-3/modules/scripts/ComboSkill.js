ComboSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "f5a6cloh5NJ9Ly4l8SJWtKR", "ComboSkill");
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
var n = t("./Skill"), r = t("../ConfigMgr"), a = t("../battleinfo/HitInfo"), s = t("../SkillTypes"), l = t("../BattleInfoRecorder"), c = t("../battleinfo/RecordTypes"), p = t("../Flags"), h = t("../statuseffects/StatusEffectFactory"), u = function(t) {
o(e, t);
function e(e) {
var o;
(o = t.call(this) || this)._numHits = 0;
o._dmgTotal = 0;
o._numCombos = e;
o._numParried = 0;
return o;
}
var i = e.prototype;
i.performSkill = function() {
this.beforeCalculateAtk();
this.comboCalculateAtk();
for (var t = 0; t < this.dSkill.afterCastOnTarget.length; ++t) (0, this.dSkill.afterCastOnTarget[t])(this._rival, this._skillID);
for (var e = 0; e < this.dSkill.endCastOnTarget.length; ++e) (0, this.dSkill.endCastOnTarget[e])();
};
i.comboCalculateAtk = function() {
this._performer.friendActionState = 1;
if (this.specialShipoCheck()) {
this._rival.specialShipoActionState = !0;
this._rival.specialShipoCh = 0;
var t = h.createStatusEffect(2871, this._performer, this._performer, 2082);
t.numRounds = 1;
this._performer.addStatusEffect(t);
this.btInfo.shipoed = !0;
this.battleSys.dispatchRecord({
t: c.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else if (this.shipoCheck()) {
this.btInfo.shipoed = !0;
p.recordEnabled && this.battleSys.dispatchRecord({
t: c.SHIPO,
d: [ this._performer.battleID, this._rival.battleID ]
});
} else {
this.curHit = new a();
if (!this._performer.blind && !this._rival.mblind) {
var e = this._rival.attackSkillEquipped;
r.getItem(e, "skill").Type == s.HIDDEN_WEAPON && (e = this._rival.fistSkillEquipped);
if (!this._performer.blind && !this._rival.mblind) {
var o = this._numCombos;
if ((0 == this._performer.ef290State.length || this._performer.ef290State.length > 0 && 0 == this._performer.ef290State[1]) && !this._rival.alwaysHit && this._rival.specialTestParrySkillID[this._performer.battleID] > 0) {
this.btInfo.hits.push(this.curHit);
this.curHit.specialparry = !0;
var i = this._rival.specialTestParrySkillID[this._performer.battleID];
this.battleSys.dispatchRecord({
t: c.PARRY,
d: [ i, this._performer.battleID, this._rival.battleID ]
});
var n = this._rival.getSkill(i);
console.log("特殊格挡反击技能id:" + i);
n || console.log("特殊格挡反击技能没有学习成功");
this.specialcounterAtk(n);
return;
}
for (var u = 0; u < this._numCombos; ++u) if ((this._rival.alwaysHit || this.dSkill.mustHit || this.dSkill.testHit(this._rival, this.feat) && !this.testParry()) && !this._performer.blind && !this._rival.mblind) {
this._numHits++;
this._rival.numHit++;
o--;
this._rival.onComboAttacked(o, this._performer);
this._rival.onComboHit(o, this._performer);
}
}
}
if (!(this.dSkill.get("Iscloseatk") || this.dSkill.get("Ismagicatk") || this._rival.alwaysHit || this.dSkill.mustHit || 3 == this.feat.get("Special"))) {
this.itemID || this._rival.onTransfer(this._skillID, this._performer);
if (this._rival.transferActionState) {
this.curHit.transfer = !0;
this._rival.transferActionState = !1;
this.btInfo.hits.push(this.curHit);
this.battleSys.dispatchRecord({
t: c.TRANSFER,
d: [ this._performer.battleID, this._rival.battleID ]
});
return;
}
}
if (this._numHits > 0) {
this.itemID || this._performer.onAttacked(this._skillID, this._rival);
var f = this._rival.sd.remaining, d = this.dSkill.doDamageAndSE(this._rival, this.feat, this._numHits / this._numCombos, !1, this.dmgPostProcess.bind(this), !0);
this.curHit.dmg = d.dmg;
this.curHit.hitNum = this._numHits;
var g = this._rival.sd.remaining;
if (f > 0) {
this.curHit.dmg = d.dmg - (f - g);
this.curHit.sdState = !0;
}
d.dmg <= 0 && (this.curHit.parry = !0);
this.curHit.resolved && this.battleSys.dispatchRecord({
t: c.RESOLVE,
d: [ this._performer.battleID, this._rival.battleID ]
});
this.curHit.endStatus = l.getStatus(this.battleSys.entityA, this.battleSys.entityB, !1);
this._performer.friendActionState = 2;
this.doThingsWhenHit();
} else {
this._performer.onMiss();
var m = this._performer.hp.remaining;
this._rival.onDodge(this._performer);
this.curHit.dodgedData = [ m - this._performer.hp.remaining, this._performer.battleID ];
if (!this._performer.blind && !this._rival.mblind) for (var y = 0; y < this.dSkill.onMissOnTarget.length; ++y) (0, 
this.dSkill.onMissOnTarget[y])(this._rival);
this.curHit.dodged = !0;
if (this._rival.actionSkillId) {
this.curHit.dodgedSkillId = this._rival.actionSkillId;
this._rival.actionSkillId = 0;
}
this._rival.actionTypes.push(2);
}
this.btInfo.hits.push(this.curHit);
this.showResult(this._numHits, this._dmgTotal, this._rival.retaliateRatio > 0 && this.dSkill.get("Iscloseatk"));
}
};
i.testParry = function() {
if (this._numParried >= this.feat.get("SpecialData")) return !1;
var e = t.prototype.testParry.call(this);
1 == e && this._numParried++;
return e;
};
i.testCounterAttack = function() {
return !1;
};
i.showResult = function() {};
return e;
}(n);
e.exports = u;
cc._RF.pop();
}, {
"../BattleInfoRecorder": "BattleInfoRecorder",
"../ConfigMgr": "ConfigMgr",
"../Flags": "Flags",
"../SkillTypes": "SkillTypes",
"../battleinfo/HitInfo": "HitInfo",
"../battleinfo/RecordTypes": "RecordTypes",
"../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./Skill": "Skill"
} ],