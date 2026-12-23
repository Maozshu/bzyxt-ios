BattleEntity: [ function(t, e) {
"use strict";
cc._RF.push(e, "19795c/B3lNrKBf38VmIyE4", "BattleEntity");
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
var a = t("./Entity"), s = t("./ConfigMgr"), l = t("./SkillTypes"), c = t("./EquipmentType"), p = t("./attributesystem/Attribute"), h = t("./datastructs/LinkedList"), u = t("./MpSkillParams"), f = t("./Suit"), d = t("./skillhelpers/SkillHelperFactory"), g = t("./utils/EventBus"), m = t("./utils/WeaponTypes"), y = t("./utils/ArrayUtils"), v = t("./skillsystem/dataskills/DataSkill"), _ = t("./skillsystem/dataskills/MainSkill"), S = t("./BattleUtils"), M = t("./skillsystem/dataskills/DataSkillFactory"), I = t("./attributesystem/RawBonus"), E = t("./Flags"), T = t("./battleinfo/RecordTypes"), b = t("./RogueSuit"), C = function(e) {
n(o, e);
function o() {
var t;
(t = e.call(this) || this).eventBus = new g();
t._battleID = 0;
t.inTurn = !1;
t.turn = 0;
t.initialHpLimit = 0;
t.initialHp = 0;
t.skillTypeEquipped = l.FIST;
t.isFrozen = 0;
t.forbidden = !1;
t._sealed = 0;
t.blind = 0;
t.mblind = 0;
t.baMenSorted = !0;
t._attackSkillEquipped = 1;
t.ultimateSkills = [];
t._fistSkillEquipped = 1;
t.fistUltimateSkills = [];
t._qingongSkillID = 0;
t._neigongSkillID = 0;
t.hpVampiricRatio = new p();
t.mpVampiricRatio = new p();
t.immuneBuffs = {};
t.unResistBuffs = {};
t.dispersableBuffs = {};
t.unDebreakBuffs = {};
t.immuneChByType = {};
t.immuneChByID = {};
t.debreakChByID = {};
t.initOpponentDebuffs = [];
t.initBuffs = [];
t.initDeBuffs = [];
t.usID2CD = {};
t.caWithoutParryCh = new p();
t._unarmed = 0;
t._isManaShieldOn = 0;
t.retaliateRatio = 0;
t.antiRetaRatio = 0;
t.mpReflectRatio = 0;
t.mpAntiRetaRatio = {};
t._statusEffects = new h();
t._statusByCaster = {};
t._statusEf2Add = [];
t._skillCD2Add = [];
t._sID2NLayersDic = {};
t.atkOnTargetEfs = [];
t.hitTrigEffects = [];
t.beforeHitEfs = [];
t.beforeOperateEfs = [];
t.beforeOperateEfIds = [];
t.beforeAtkEfs = [];
t.beforeCalculateAtkEfs = [];
t.calculateAtkEfs = [];
t.afterAtkEfs = [];
t.mpHitTrigEffects = [];
t.atkerHitEfOnVictim = [];
t.victimHitEfOnAtker = [];
t.victimEfOnCloseAtker = [];
t.comboAtkOnTargetEfs = [];
t.comboHitOnTargetEfs = [];
t.atkerOrCounterHitEfOnVictim = [];
t.lockHpEfs = [];
t.multiHitTrigEffects = [];
t.onMissTriggers = [];
t.onTransferTriggers = [];
t.onPassivetriggers = [];
t.onDataSkillTriggers = [];
t.onHurtTriggers = [];
t.hitorCounterHitEfs = [];
t.skillDmgBonusByKind = {};
t.onDofgedTriggers = [];
t._equipments = {
1: null,
2: null,
3: null,
4: null,
5: null,
6: null,
7: null
};
t.suits = {};
t.totalDmgReceived = 0;
t.aiCdDic = {};
t.friendAiCdDic = {};
t.mpResistence = new p();
t._isDead = !1;
t.opponent = null;
t.type = 0;
t.ultAttComplications = {};
t.normAtkFnDmgBonus = 0;
t.normAtkFnDmgBonus1 = 0;
t.normAtkFnDmgBonus2 = 0;
t.uniqueAtkFnDmgBonus = 0;
t.uniqueAtkFnDmgBonus1 = 0;
t.atkSkillType1FnDmgBonus = {};
t.skillID2DmgMultiplier = {};
t.skillID2VampMultiplier = {};
t.itemCds = {};
t.itemSkills = [];
t.gemSkill = [];
t.deathResistances = [];
t.deathResistances237 = [];
t.mpSkillParams = new u();
t.revivors = [];
t.isRevived = !1;
t.dmgMod2Skill = {};
t.dmgMod2SkillSpecialLogic = {};
t.dmgMayMod2Skill = {};
t.ais = null;
t.copiedSkillCandidates = [];
t.copiedSkills = [];
t.isCopycat = !1;
t.copySkPower = 1;
t.auto = 0;
t.invisible = 0;
t.chaosAtk = 0;
t.hitCompensation = 0;
t.fourDv = 0;
t.compensationValue = 10;
t.parryCompensation = 0;
t.inactive = !1;
t.fistParrWp = 0;
t.alwaysHit = 0;
t.sType2SkillIDDic = {};
t.nerfImmune = 0;
t.cdStep = 1;
t.cdSteps = {};
t.immuneDispersableNf = 0;
t.skillID2NModelID = {};
t.skillID2MModelID = {};
t.skillID2MModelIDRemove = {};
t.shipoState = !1;
t.shipoActionState = !1;
t.shipoImmune = !1;
t.aiType = 0;
t.toaParriers = {};
t.mustAtkLast = 0;
t.seDecDic = {};
t.dmgStats = {};
t.canResolve = 1;
t.degreeLv = 0;
t.isEquipSkillFdcf = !1;
t.transferActionState = !1;
t.diejiaNum = 0;
t.zhuixingState = !1;
t.numHit = 0;
t.sanDaonumHit = 0;
t.multinumHit = 0;
t.probabilitys = {};
t.pithyNotations = {};
t.tempDmg = 0;
t.sealedSkillId = {};
t.chargeNums = {};
t.rogueSuits = {};
t.rogueSkills = [];
t.outwitSkill = 0;
t.curSkillID = 0;
t.treasure = {};
t.treasureBuffIds = {};
t.buffIdNums = {};
t.actionTypes = [];
t.jinmaiCh = 0;
t.targetIDs = [];
t.subHpOther = {};
t.subHpSelf = [];
t.shieldCh = 0;
t.roguePvpDmg = !1;
t.numHits = 0;
t.generalAttackNum = 0;
t.hpPercentage = {};
t.shapeshiftingNpcID = {};
t.emotionLocked = !1;
t.emotionActionState = !1;
t.specialShipoParentSkillId = 0;
t.specialShipoSkillId = 0;
t.specialShipoCh = 0;
t.specialShipoActionState = !1;
t.unspecialShipoActionState = !1;
t.specialTestParrySkillID = {};
t.dmgHPLimitMap = {};
t.dmgTriggerPer = {};
t.dmgTriggerStatus = {};
t.useEmotion = !1;
t.spell67Dmg = 0;
t.specialParry = 0;
t.resistIds = [];
t.positionJudgeId = 0;
t.triangleType = -1;
t.triangleTypes = {
no: 0,
acute: 1,
right: 2,
obtuse: 3
};
t.triangleTypeEf = {};
t.effIds = {};
t.crystalDic = {};
t.maxHpDmg = 0;
t.notDmgAction = {};
t.isReplaceSkill = 0;
t.extraDmg = [];
t.extraDmg227 = {};
t.consumeMpSate = 0;
t.consumeMpSateRatio = 0;
t.reduceDmgRd = 1;
t.dmgHp234x = [ 0, !1 ];
t.state238Data = [];
t.ismagicatkFinalDmgRdEf = 0;
t.notmagicatkFinalDmgRdEf = 0;
t.maxNumOverlapBuffIds = {};
t.spell87Data = {};
t.isSubHp = {};
t.isSdHurt = !1;
t.ef278State = !1;
t.ef278StateAdd = {};
t.rival = null;
t.ef280Data = [];
t.ef281Data = [];
t.contestOffset = 0;
t.spell91State = !1;
t.spell93Data = [];
t.ef286Data = {};
t.continuousAtkSkillId = 0;
t.spll94state = !1;
t.spll95state = !1;
t.ef284States = {};
t.ef285States = {};
t.ef290State = [];
t.friendActionState = 0;
t.isContestSucceed = -1;
t.friendActionType = [];
return t;
}
var r = o.prototype;
r.immuneSE = function(t, e) {
var o = t.caster, i = t.id, n = s.getItem(i, "buff"), r = n.Effect, a = this.unResistBuffs[i];
a && (t.cantBeResist = a);
var l = this.dispersableBuffs[i];
l && (t.cantBeDispersed = l);
var c = this.unDebreakBuffs[i];
c && (t.unDebreak = c);
e && (e.type = 0);
if (221 == r) return !1;
if (this.immuneBuffs[i] && this.immuneBuffs[i] > 0) return !0;
if (93 != r && 2 == n.Type) return !1;
if (t.isResist && 100 * this.battleSystem.getRand() < this.nerfResistCh.finalValue) {
e && (e.type = 1);
this.resistIds.push(i);
return !0;
}
if (16 == r && 100 * this.battleSystem.getRand() < this.disarmedResistance.finalValue) return !0;
if (this.nerfImmune && 1 == n.Type && this != o && 0 != n.Name && "" != n.Name) return !0;
if (t.unDebreak && t.dispersable && this.immuneDispersableNf && 1 == n.Type && 0 == n.IsDebreak) return !0;
if (this.immuneChByType[r]) return !((p = this.immuneChByType[r]) < 100) || 100 * this.battleSystem.getRand() < p;
if (this.immuneChByID[i]) {
var p;
return !((p = this.immuneChByID[i]) < 100) || 100 * this.battleSystem.getRand() < p;
}
return !1;
};
r.startEffect = function(t) {
for (var e = this.statusEffects.begin(); e.data; ) {
e.data.startEffect(t);
e.next();
}
};
r.onLockHpEfs = function(t) {
for (var e = 0; e < this.lockHpEfs.length; ++e) this.lockHpEfs[e].trigger(t);
};
r.onMiss = function() {
for (var t = 0; t < this.onMissTriggers.length; ++t) this.onMissTriggers[t].trigger(this);
};
r.onDodge = function(t, e) {
void 0 === e && (e = 0);
for (var o = 0; o < this.onDofgedTriggers.length; ++o) this.onDofgedTriggers[o].trigger(t, e);
};
r.beforeHit = function(t, e) {
for (var o = 0; o < this.beforeHitEfs.length; o++) this.beforeHitEfs[o].trigger(e, t);
};
r.onHit = function(t, e) {
for (var o = e.getSkill(t), i = 0; i < this.hitTrigEffects.length; ++i) this.hitTrigEffects[i].trigger(this, t);
if (o.get("Ismagicatk")) for (i = 0; i < this.mpHitTrigEffects.length; ++i) this.mpHitTrigEffects[i].trigger(this, t, e);
for (i = 0; i < this.victimHitEfOnAtker.length; ++i) this.victimHitEfOnAtker[i].trigger(e);
if (o.get("Iscloseatk")) for (i = 0; i < this.victimEfOnCloseAtker.length; ++i) this.victimEfOnCloseAtker[i].trigger(e);
this.actionTypes.push(1);
};
r.onHitorCounterHit = function(t, e) {
for (var o = 0; o < this.hitorCounterHitEfs.length; ++o) this.hitorCounterHitEfs[o].trigger(e, t);
};
r.onMultiHits = function(t, e, o) {
for (var i = 0; i < this.multiHitTrigEffects.length; ++i) this.multiHitTrigEffects[i].trigger(t, e, o);
};
r.beforeOperate = function(t) {
for (var e = 0; e < this.beforeOperateEfs.length; e++) this.beforeOperateEfs[e].trigger(t);
};
r.beforeCalculateAtk = function(t) {
for (var e = 0; e < this.beforeCalculateAtkEfs.length; e++) this.beforeCalculateAtkEfs[e].trigger(t);
};
r.calculateAtkEf = function(t, e) {
for (var o = 0; o < this.calculateAtkEfs.length; o++) this.calculateAtkEfs[o].trigger(e, t);
};
r.beforeAtk = function(t, e) {
for (var o = 0; o < this.beforeAtkEfs.length; o++) this.beforeAtkEfs[o].trigger(e, t);
};
r.afterAtk = function(t, e) {
for (var o = 0; o < this.afterAtkEfs.length; o++) this.afterAtkEfs[o].trigger(e, t);
};
r.onAttacked = function(t, e) {
for (var o = 0; o < this.atkOnTargetEfs.length; ++o) this.atkOnTargetEfs[o].trigger(this, t);
for (o = 0; o < this.atkerHitEfOnVictim.length; ++o) this.atkerHitEfOnVictim[o].trigger(e, t);
};
r.onComboAttacked = function(t, e) {
for (var o = 0; o < this.comboAtkOnTargetEfs.length; ++o) this.comboAtkOnTargetEfs[o].trigger(e, t);
};
r.onComboHit = function(t, e) {
for (var o = 0; o < this.comboHitOnTargetEfs.length; ++o) this.comboHitOnTargetEfs[o].trigger(e, t);
};
r.onAtkerOrCounterHit = function(t, e) {
for (var o = 0; o < this.atkerOrCounterHitEfOnVictim.length; ++o) this.atkerOrCounterHitEfOnVictim[o].trigger(e, t);
};
r.onTransfer = function(t, e) {
for (var o = 0; o < this.onTransferTriggers.length; ++o) this.onTransferTriggers[o].trigger(e, t);
};
r.onPassivetriggering = function(t, e) {
for (var o = 0; o < this.onPassivetriggers.length; ++o) this.onPassivetriggers[o].trigger(e, t);
};
r.onDataSkillTrigger = function(t, e, o) {
for (var i = 0; i < this.onDataSkillTriggers.length; ++i) this.onDataSkillTriggers[i].trigger(t, e, o);
};
r.onHurtTrigger = function(t) {
for (var e = 0; e < this.onHurtTriggers.length; ++e) this.onHurtTriggers[e].trigger(t, this);
};
r.isSkillSelected = function(t) {
for (var e in this.sType2SkillIDDic) if (parseInt(this.sType2SkillIDDic[e]) === parseInt(t)) return !0;
return !1;
};
r.isSkillEquipped = function(t) {
return this.attackSkillEquipped == t || this.qingongSkillID == t || this.neigongSkillID == t;
};
r.getSkillBySkType = function(t) {
return this.sType2SkillIDDic[t];
};
r.getEquippedSkill = function(t) {
return this.getSkillBySkType(parseInt(t));
};
r.setEquippedSkill = function(t, e) {
t = parseInt(t);
this.sType2SkillIDDic[t] = e;
if (t === this.skillTypeEquipped) {
this.attackSkillEquipped = e;
t === l.FIST && (this.fistSkillEquipped = e);
} else t === l.FIST ? this.fistSkillEquipped = e : t === l.QINGONG ? this.qingongSkillID = e : t === l.NEIGONG && (this.neigongSkillID = e);
};
r.isCopiedSkill = function(t) {
return this.isCpCandidate(t) || this.copiedSkills.indexOf(t) >= 0;
};
r.isCpCandidate = function(t) {
return this.copiedSkillCandidates.indexOf(t) >= 0;
};
r.copySkill = function(t) {
var e = t = Number(t);
if (s.getItem(e, "skill").steal) {
for (;e; ) {
if (this.isUltCarried(e)) return;
e = s.getItem(e, "skill").Replace;
}
if (!this.isCopiedSkill(t)) {
var o = 5 - this.copiedSkills.length;
if (o > 0) {
this.copiedSkillCandidates.length == o && this.copiedSkillCandidates.shift();
this.copiedSkillCandidates.push(t);
this.setSkill(t, 1);
var i = S.getUltSkillBaseID(t), n = this.getSkillLv(this.neigongSkillID) > this.getSkillLv(i) ? this.neigongSkillID : i;
this.getSkill(t).mainSkillID = n;
}
}
}
};
r.addRogueSkill = function(t, e) {
var o = t = Number(t), i = s.getItem(o, "skill"), n = S.getUltSkillBaseID(t);
if (o && 0 == i.Name && 0 == i.Type && 0 == i.Type1) {
o && 0 == i.Name && 0 == i.Type && 0 == i.Type1 && this.detachPassiveSkill(o);
e > 0 && o && 0 == i.Name && 0 == i.Type && 0 == i.Type1 && this.attachPassiveSkill(o, n);
}
if (!(i.Type1 < 4)) {
for (;o; ) {
if (this.isUltCarried(o)) return;
o = s.getItem(o, "skill").Replace;
}
var r = this.rogueSkills.indexOf(t);
4 != i.Type1 && 6 != i.Type1 && -1 == r && this.rogueSkills.push(t);
0 == e && -1 !== r && this.rogueSkills.slice(r, 1);
this.setSkill(t, e);
var a = this.getSkill(t);
a && (a.mainSkillID = n);
}
};
r.isUltCarried = function(t) {
return this.ultimateSkills.indexOf(t) >= 0 || this.attackSkillEquipped != this.fistSkillEquipped && this.fistUltimateSkills.indexOf(t) >= 0;
};
r.processDead = function() {
if (!this.isRevived) for (var t = 0; t < this.revivors.length; ++t) if (!this.revivors[t].isRevived()) {
1299 != this.revivors[t].id && (this.isRevived = !0);
this.revivors[t].revive();
return !0;
}
for (var e = this.statusEffects.begin(); e.data; ) {
e.data.isTemporary && 4 != e.data.TargetType && this.removeStatusEffect(e.data);
e.next();
}
return !1;
};
r.getStNumLayers = function(t) {
return this._sID2NLayersDic.hasOwnProperty(t) ? this._sID2NLayersDic[t] : 0;
};
r.getValidRetRatio = function() {
return this.retaliateRatio > 100 ? 100 : this.retaliateRatio;
};
r.getValidMpReflectRatio = function() {
return this.mpReflectRatio > 100 ? 100 : this.mpReflectRatio;
};
r.getAppearance = function() {
return 0;
};
r.getBodyType = function() {
return 0;
};
r.getTotalLook = function() {
return 0;
};
r.appearanceScore = function() {
return 0;
};
r.getItemCD = function(t) {
var e = s.getItem(t, "item");
return this.itemCds.hasOwnProperty(e.cd_public) ? this.itemCds[e.cd_public] : 0;
};
r.add2ItemCD = function(t) {
var e = s.getItem(t, "item");
this.itemCds[e.cd_public] = e.fightcold;
};
r.getSkill = function(t) {
return this.skills[t];
};
r.setSkill = function(t, e, o, i) {
void 0 === o && (o = 0);
void 0 === i && (i = !1);
t = Number(t);
if (e > 0) {
this.skillID2Level[t] = e;
if (9 !== t) {
var n = M.createDataSkill(t);
n || (n = s.getItem(t, "skill").Type1 >= 3 ? new v(t) : new _(t, e, o));
n.isItem = i;
n.attach(this);
this.skills[t] = n;
}
} else {
delete this.skillID2Level[t];
var r = this.skills[t];
if (r) {
r.enabled = !1;
r.detach();
}
delete this.skills[t];
}
};
r.findSkillParents = function() {
for (var t in this.skills) {
var e = this.skills[t];
if (e instanceof _) for (var o = e.get("BigSkill"), i = 0; i < o.length; ++i) {
var n = o[i];
if (this.getSkillLv(n) > 0 && !this.isReplaced(n)) {
var r = this.getSkill(n);
r && e.addUltimateSkill(r);
}
}
}
};
r.startSpell = function() {
for (var t in this.skills) {
var e = this.skills[t];
e.hasOwnProperty("spellGroups") && e.startSpell();
}
};
r.putOnEquipment = function(t, e) {
this._equipments[e] = t;
t.arm(this);
if (e == c.WEAPON) {
switch (s.getItem(t.data.itemID, "item").WeaponType) {
case m.SWORD:
this.skillTypeEquipped = l.SWORD;
break;

case m.BLADE:
this.skillTypeEquipped = l.BLADE;
break;

case m.STICK:
this.skillTypeEquipped = l.STICK;
break;

case m.WHIP:
this.skillTypeEquipped = l.WHIP;
break;

case m.HIDDEN_WEAPON:
this.skillTypeEquipped = l.HIDDEN_WEAPON;
break;

default:
this.skillTypeEquipped = l.FIST;
}
this.sType2SkillIDDic.hasOwnProperty(this.skillTypeEquipped) && (this.attackSkillEquipped = this.sType2SkillIDDic[this.skillTypeEquipped]);
}
var o = s.getItem(t.getDisplayID(), "item").Effect;
o && this.increaseSuit(o);
};
r.putOffEquipment = function(t) {
var e = null;
if (this._equipments.hasOwnProperty(t) && this._equipments[t]) {
(e = this._equipments[t]).disarm(this);
this._equipments[t] = null;
}
if (t == c.WEAPON) {
this.skillTypeEquipped = l.FIST;
this.attackSkillEquipped = this.sType2SkillIDDic[this.skillTypeEquipped];
}
if (e) {
var o = s.getItem(e.getDisplayID(), "item").Effect;
o && this.decreaseSuit(o);
}
return e;
};
r.increaseSuit = function(t) {
this.suits.hasOwnProperty(t) || (this.suits[t] = new f(t, this));
var e = this.suits[t];
0 == this.getSuitTypeSum(t) ? e.increase() : e.newIncrease();
};
r.decreaseSuit = function(t) {
var e = this.suits[t];
if (0 == this.getSuitTypeSum(t)) {
e && e.decrease();
e.num <= 0 && delete this.suits[t];
} else {
e.newDecrease();
e.num <= 0 && delete this.suits[t];
}
};
r.getSuitTypeSum = function(t) {
var e = s.getItem(t, "suit").type;
if (0 == e) return 0;
for (var o = s.suitTypeMap[e], i = 0, n = 0; n < o.length; n++) this.getSuitNum(o[n]) > 0 && (i += 1);
return i;
};
r.getSuitNum = function(t) {
return this.suits.hasOwnProperty(t) ? this.suits[t].num : 0;
};
r.getRealSuitNum = function(t) {
var e = s.getItem(t, "suit").type;
if (0 == e) return this.getSuitNum(t);
for (var o = s.suitTypeMap[e], i = 0, n = 0; n < o.length; n++) i += this.getSuitNum(o[n]);
return i;
};
r.getAllEffSuitNum = function() {
var t = {};
for (var e in this.suits) {
var o = this.suits[e];
for (var i in o.bonusesNum) t[i] = o.bonusesNum[i];
}
return Object.keys(t).length;
};
r.increaseRogueSuit = function(t) {
this.rogueSuits.hasOwnProperty(t) || (this.rogueSuits[t] = new b(t, this));
this.rogueSuits[t].increase();
};
r.decreaseRogueSuit = function(t) {
var e = this.rogueSuits[t];
if (e) {
e.decrease();
delete this.rogueSuits[t];
}
};
r.getEquipment = function(t) {
return this._equipments.hasOwnProperty(t) ? this._equipments[t] : null;
};
r.attachPassiveSkill = function(e, o) {
void 0 === o && (o = 0);
var i = t("./passiveskills/PassiveSkillFactory").createPassiveSkill(e);
if (i) {
this.skills[i.id] = i;
i.mainSkillID = o;
i.attach(this);
}
};
r.detachPassiveSkill = function(t) {
var e = this.skills[t];
if (e) {
e.detach();
delete this.skills[t];
}
};
r.start = function(t) {
this.totalDmgReceived = 0;
this.turn = 0;
this._battleSystem = t;
this.isDead = !1;
this.hp.limit < 1 && (this.hp.limit = 1);
this.hp.remaining < 1 && (this.hp.remaining = 1);
};
r.end = function() {
for (var t = this.statusEffects.begin(); t.data; ) {
t.data.isTemporary && this.removeStatusEffect(t.data);
t.next();
}
this.hp.limit < 1 && (this.hp.limit = 1);
this.hp.remaining < 1 && (this.hp.remaining = 1);
this._unarmed && (this.unarmed = 0);
this.usID2CD = {};
this.aiCdDic = {};
this.itemCds = {};
this._battleSystem = null;
this.isDead = !1;
this.opponent = null;
this.inTurn = !1;
};
r.dealDamage = function(t, e, o, i, n) {
void 0 === o && (o = 0);
void 0 === i && (i = !1);
void 0 === n && (n = null);
this.actionTypes.push(6);
1158 == o && e.actionTypes.push(10);
if (this.battleSystem) {
e = this.battleSystem.searchOtherTarget(e);
e = this.battleSystem.searchSelfTarget(e);
}
if (!e.applyDamage(t, i, n)) {
if (t > 0) if (this.ef278State) {
if (!e.isSdHurt && !this.isSubHp.hasOwnProperty(e.battleID)) {
this.isSubHp[e.battleID] = !0;
this.onHurtTrigger(e);
}
} else if (e.ef278State && !e.isSdHurt && !e.isSubHp.hasOwnProperty(e.battleID)) {
e.isSubHp[e.battleID] = !0;
e.onHurtTrigger(e);
}
if (this.battleSystem && !i) {
this.battleSystem.addHeroDmg(this.battleID, t);
this.battleSystem.addReceivedDmg(e.battleID, t);
}
if (!i) {
this.dmgStats.hasOwnProperty(e.battleID) || (this.dmgStats[e.battleID] = 0);
this.dmgStats[e.battleID] += t;
}
return !1;
}
return !0;
};
r.regenerate = function() {
var t = this.hp.finalValue, e = (t - this.hp.limit) / t * s.getConst("22"), o = this.mp.limit * e;
if ((o = Math.round(o)) <= this.mp.remaining) {
this.consumeMp(o);
this.hp.limit = t;
this.hp.remaining = this.hp.limit;
} else {
var i = Math.floor(this.mp.remaining / this.mp.limit / s.getConst("22") * t);
this.hp.limit += i;
this.hp.remaining = this.hp.limit;
this.mp.remaining = 0;
}
};
r.isUltimateSkillAvailable = function(t) {
return d.getHelper(t, this).isAvailable();
};
r.getSkillCDLeft = function(t) {
return this.usID2CD.hasOwnProperty(t) ? this.usID2CD[t] : 0;
};
r.addSkillToCD = function(t) {
var e = [ 1921, 1922, 1923 ], o = e.indexOf(t);
o >= 0 && (t = 1912);
(o = (e = [ 1988 ]).indexOf(t)) >= 0 && (t = 1984);
this._skillCD2Add.push(t);
};
r.addToCDByAmount = function(t, e) {
this.usID2CD[t] = e;
var o = this.copiedSkillCandidates.indexOf(t);
if (o >= 0) {
y.fastRemoveAt(o, this.copiedSkillCandidates);
this.copiedSkills.push(t);
}
};
r.addStatusEffect = function(t) {
this._statusEf2Add.push(t);
this.eventBus.dispatch("statusEffectAdded", t);
};
r.addStatusAtOnce = function(t) {
if (t.id) {
var e = s.getItem(t.id, "buff"), o = {};
if (this.immuneSE(t, o)) {
t.disposeSideEffects();
var i = this.battleSystem;
E.recordEnabled && 0 != e.Name && 0 === o.type && i.dispatchRecord && i.dispatchRecord({
t: T.STATE_IMMUNITY,
d: [ this.battleID, t.id ]
});
return !1;
}
var n = this.getStateByEffectID(t.id);
do {
if (t.isTemporary) {
if (e.diejia && n) {
if (n.maxNumOverlapTemp) {
t.maxNumOverlap = n.maxNumOverlap;
t.maxNumOverlapTemp = n.maxNumOverlapTemp;
}
t.numOverlap += n.numOverlap;
this.removeStatusEffect(n);
break;
}
if ((2 == e.Effect || 20 == e.Effect) && 0 != e.ReplaceLevel) {
var r = this.findTmpStByETAndSbt(e.Effect, e.Type, e.DataN[0]);
if (r) {
var a = s.getItem(r.id, "buff");
if (!(e.ReplaceLevel >= a.ReplaceLevel)) return !1;
this.removeStatusEffect(r);
}
break;
}
}
n && this.removeStatusEffect(n);
} while (0);
t.applyAllEffects();
this._statusByCaster.hasOwnProperty(t.caster.battleID) || (this._statusByCaster[t.caster.battleID] = {});
this._statusByCaster[t.caster.battleID][t.id] = t;
this._statusEffects.addNode(t);
var l = t.numOverlap ? t.numOverlap : 1;
this._sID2NLayersDic[t.id] = l;
return !0;
}
};
r.findTmpStByETAndSbt = function(t, e, o) {
for (var i = this.statusEffects.begin(); i.data; ) {
var n = i.data, r = s.getItem(n.id, "buff");
if (n.isTemporary && 0 != r.ReplaceLevel && r.Effect == t && r.Type == e && r.DataN[0] == o) return n;
i.next();
}
return null;
};
r.getAllEffectsByCaster = function(t) {
return this._statusByCaster.hasOwnProperty(t) ? this._statusByCaster[t] : null;
};
r.getStateByEffectID = function(t) {
for (var e in this._statusByCaster) if (this._statusByCaster[e].hasOwnProperty(t)) return this._statusByCaster[e][t];
return null;
};
r.hasEffectID = function(t) {
return this.getStateByEffectID(t);
};
r.hasEffectType = function(t) {
for (var e = this.statusEffects.begin(); e.data; ) {
var o = e.data;
if (s.getItem(o.id, "buff").Effect == t) return !0;
e.next();
}
return !1;
};
r.getStateByEffectType = function(t) {
for (var e = this.statusEffects.begin(); e.data; ) {
var o = e.data;
if (s.getItem(o.id, "buff").Effect == t) return o;
e.next();
}
return null;
};
r.removeStatusEffect = function(t) {
if (this._statusByCaster.hasOwnProperty(t.caster.battleID) && this._statusByCaster[t.caster.battleID].hasOwnProperty(t.id)) {
t.disposeAllEffects();
this.statusEffects.removeNode(t);
delete this._statusByCaster[t.caster.battleID][t.id];
delete this._sID2NLayersDic[t.id];
var e = this.beforeOperateEfIds.indexOf(t.id);
y.fastRemoveAt(e, this.beforeOperateEfIds);
}
};
r.consumeMp = function(t) {
t > 0 && t < 1 && (t = 1);
var e = s.getItem(this.curSkillID, "skill");
if (e && (6 == e.Type1 || 7 == e.Type1) && this.coins >= e.Cost) {
this.coins -= e.Cost;
this.coins < 0 && (this.coins = 0);
} else {
this.mp.remaining -= Math.floor(t);
this.mp.remaining < 0 && (this.mp.remaining = 0);
}
};
r.getCurAutoValue = function() {
return 0 == this.degreeLv ? 0 : s.getItem(this.degreeLv, "degree").addition;
};
r.addDegreeAttrite = function(t) {
var e = t.degreeLv;
if (0 != e || 0 != this.degreeLv) {
var o = 0, i = 0;
this.degreeLv > 0 && (o = s.getItem(this.degreeLv, "degree").competition);
e > 0 && (i = s.getItem(e, "degree").competition);
var n = o - i, r = {}, a = s.getTable("DegreeEffect");
for (var l in a) {
var c = a[l], p = c.scope;
if (parseInt(n) > p[0] && parseInt(n) <= p[1]) {
r = c;
break;
}
}
if (r.hasOwnProperty("attribute") && r.attribute && "0" != r.attribute) for (var h = r.attribute.split("|"), u = 0; u < h.length; u++) {
var f = h[u].split(","), d = f[0], g = new I(parseInt(f[1]), .01 * f[2]);
this.id2AttributeDic[d].addRawBonus(g);
}
}
};
r.breathe = function() {
var t = 0, e = (this.hp.limit - this.hp.remaining) * s.getConst(21);
if ((e /= 1 + this.getCurAutoValue()) <= this.mp.remaining) {
t = this.hp.limit - this.hp.remaining;
this.heal(t, !0);
this.consumeMp(e);
} else {
t = this.mp.remaining * (1 + this.getCurAutoValue()) / s.getConst(21);
this.heal(t, !0);
this.mp.remaining = 0;
}
return t;
};
r.heal = function(t, e) {
void 0 === e && (e = !1);
if (!this.isDead && !this.hasEffectType(238)) {
var o = this.hpHealResist.finalValue;
o > 100 && (o = 100);
(t = Math.floor(t * (e ? 1 : 1 - .01 * this.hpHealResist.finalValue))) < 0 && (t = 0);
this.hp.remaining += t;
}
};
r.applyDamage = function(t, e, o) {
void 0 === e && (e = !1);
void 0 === o && (o = null);
var i = this.predictDmgObj(t, o);
if (i.hp <= 0 && this.deathResistances.length > 0 && this.deathResist(e)) return !0;
if (i.hp <= 0 && this.deathResistances237.length > 0 && !this.isRevived && this.deathResist237(e)) return !0;
this.confirmDmgObj(i, e);
return !1;
};
r.deathResist = function(t) {
void 0 === t && (t = !1);
if (this.deathResistances.length > 0) {
this.deathResistances[0].resist(t);
return !0;
}
return !1;
};
r.deathResist237 = function(t) {
if (this.deathResistances237.length > 0) {
this.deathResistances237[0].resist(t);
return !0;
}
return !1;
};
r.predictDmgObj = function(t, e) {
void 0 === e && (e = null);
t = Math.floor(t);
this.maxHpDmg && t > this.maxHpDmg && (t = this.maxHpDmg);
var o = this.hp.remaining, i = o, n = this.mp.remaining, r = s.getItem(this.curSkillID, "skill");
r && (6 == r.Type1 || 7 == r.Type1) && this.coins > t && (n = this.coins);
var a = 0, l = 0;
if (this._isManaShieldOn) {
var c = Math.floor(.5 * t / this.mpResistence.finalValue);
n -= c = Math.floor(c / (1 + this.getCurAutoValue()));
var p = (c - this.mp.remaining) * this.mpResistence.finalValue * 2;
p < 0 && (p = 0);
var h = Math.floor(.5 * t + p);
o -= h;
a = Math.min(i, h);
l = h;
} else {
if (this.consumeMpSate) {
var u = Math.floor(t / (1 + this.getCurAutoValue()) / this.consumeMpSateRatio);
if (u > this.mp.remaining) {
o -= u - this.mp.remaining;
n = 0;
l = u - this.mp.remaining;
} else {
o = this.hp.remaining;
n -= u;
l = 0;
}
} else {
o -= t;
l = t;
}
i < t && (t = i);
a = t;
}
this.isSdHurt = !1;
if (this.sd.remaining > 0) {
if (this.sd.remaining - l >= 0) {
this.sd.remaining -= l;
o = this.hp.remaining;
console.log("护盾转换内力前1:" + n);
this.SDRemaining ? n += (this.SDRemaining - this.sd.remaining) * this.shieldCh * .01 : n += l * this.shieldCh * .01;
console.log("护盾吸收伤害1:" + l);
console.log("护盾转换内力后1:" + n);
this.isSdHurt = !0;
} else {
o = this.hp.remaining;
console.log("护盾转换内力前2:" + n);
o -= l - this.sd.remaining;
console.log("护盾吸收伤害2:" + (l - this.sd.remaining));
if (this.SDRemaining) {
n += this.SDRemaining * this.shieldCh * .01;
this.SDRemaining = 0;
} else n += this.sd.remaining * this.shieldCh * .01;
this.mp.remaining = n;
console.log("护盾转换内力后2:" + this.mp.remaining);
this.sd.remaining = 0;
}
l = 0;
}
if (l > 0 && this.state238Data.length > 0) {
o = this.hp.remaining;
var f = Math.floor(l / this.state238Data[1] * this.state238Data[0] / (1 + this.getCurAutoValue()));
n -= f;
console.log("状态238内力2:" + n + " 血量: " + o + " 伤害 " + f);
e && e.hasOwnProperty("dmg") && (e.dmg = f);
o = 0;
}
o < 0 && (o = 0);
n < 0 && (n = 0);
return {
hp: o,
mp: n,
aDmg: a
};
};
r.confirmDmgObj = function(t, e) {
void 0 === e && (e = !1);
this.state238Data.length > 0 && (t.hp = 1);
this.hp.remaining = t.hp;
var o = s.getItem(this.curSkillID, "skill");
if (!o || 6 != o.Type1 && 7 != o.Type1) this.mp.remaining = t.mp; else {
this.coins = t.mp;
this.coins < 0 && (this.coins = 0);
}
e || (this.totalDmgReceived += t.aDmg);
for (var i in this.shapeshiftingNpcID) if (this.hasEffectID(i)) {
console.log("========变身条件==========", this.battleID, this.hp.remaining / this.hp.finalValue * 100, this.hpPercentage[i], this.shapeshiftingNpcID[i]);
if (this.shapeshiftingNpcID[i] && this.hp.remaining / this.hp.finalValue * 100 <= this.hpPercentage[i]) {
this.hp.remaining <= 0 && (this.hp.remaining = 1);
console.log("变身条件：" + this.hp.remaining / this.hp.finalValue * 100 + " Hp: " + this.hp.remaining + " maxHp: " + this.hp.finalValue);
this.battleSystem.shapeState = !0;
this.battleSystem.shapeshiftingNpcID = this.shapeshiftingNpcID[i];
break;
}
}
this.onLockHpEfs();
var n = 0;
this.state238Data.length > 0 ? (n = this.mp.remaining) <= 0 && (this.hp.remaining = 0) : n = this.hp.remaining;
if (n <= 0) {
this.isDead = !0;
if (0 == this.revivors.length && 0 == this.state238Data.length && this.serverHp > 0) {
this.hp.limit = this.serverHpLimt;
this.hp.remaining = this.serverHp;
this.isDead = !1;
this.serverHpLimt = 0;
this.serverHp = 0;
}
}
};
r.recoverMp = function(t, e) {
void 0 === e && (e = !1);
if (!this.hasEffectType(238) && !this.isDead && !this.consumeMpSate) {
var o = this.mpHealResist.finalValue;
o > 100 && (o = 100);
t *= e ? 1 : 1 - .01 * o;
t = Math.floor(t / (1 + this.getCurAutoValue()));
this.mp.remaining += t;
}
};
r.recoverCoins = function(t) {
this.isDead || (this.coins += t);
};
r.applyNeishang = function(t) {
if (!this.hasEffectType(238)) {
this.hp.limit -= Math.floor(t);
this.hp.limit <= 0 ? this.hp.limit = 0 : this.hp.limit >= this.hp.finalValue && (this.hp.limit = this.hp.finalValue);
}
};
r.oppTurnUpdate = function() {
for (var t = 0; t < this.beforeOperateEfIds.length; t++) {
var e = this.hasEffectID(this.beforeOperateEfIds[t]);
e && e.updateTurn();
}
this.statusTakeEffect();
};
r.statusTakeEffect = function() {
for (var t = 0; t < this._skillCD2Add.length; ++t) {
var e = this._skillCD2Add[t], o = this.getSkill(e);
this.addToCDByAmount(e, o.cd);
}
this._skillCD2Add = [];
for (var i = 0; i < this._statusEf2Add.length - 1; i++) for (var n = 0; n < this._statusEf2Add.length - i - 1; n++) if (this._statusEf2Add[n].Type > this._statusEf2Add[n + 1].Type) {
var r = this._statusEf2Add[n];
this._statusEf2Add[n] = this._statusEf2Add[n + 1];
this._statusEf2Add[n + 1] = r;
}
for (t = 0; t < this._statusEf2Add.length; ++t) (s = this._statusEf2Add[t]).markfordeletion() || this.addStatusAtOnce(s);
this._statusEf2Add = [];
for (var a = this.statusEffects.begin(); a.data; ) {
var s;
(s = a.data).markfordeletion() ? this.removeStatusEffect(s) : s.oppTurnUpdate();
a.next();
}
};
r.updateTurnStart = function() {
if (!this.isDead) for (var t = this.statusEffects.begin(); t.data; ) {
var e = t.data;
e && e.updateTurnStart();
t.next();
}
};
r.updateTurn = function() {
if (!this.isDead) {
for (var t in this.usID2CD) this.isReplaceSkill && 2176 == Number(t) || (this.cdSteps[t] ? this.usID2CD[t] -= this.cdSteps[t] : this.usID2CD[t] -= this.cdStep);
for (var t in this.usID2CD) if (this.usID2CD[t] <= 0) {
delete this.usID2CD[t];
t = parseInt(t);
var e = this.copiedSkills.indexOf(t);
if (e >= 0) {
y.fastRemoveAt(e, this.copiedSkills);
this.copiedSkillCandidates.push(t);
}
}
for (var o = this.statusEffects.begin(); o.data; ) {
(i = o.data) && i.updateTurn();
o.next();
}
this.statusTakeEffect();
for (var t in this.usID2CD) if (this.ef285States[t]) {
this.updateCD(t, this.ef285States[t]);
delete this.ef285States[t];
}
o = this.statusEffects.begin();
for (;o.data; ) {
var i;
(i = o.data).isTemporary ? i.afterUpdateTurn() : i.afterPassiveUpdateTurn();
o.next();
}
for (var t in this.aiCdDic) {
this.aiCdDic[t]--;
this.aiCdDic[t] <= 0 && delete this.aiCdDic[t];
}
for (var t in this.friendAiCdDic) {
this.friendAiCdDic[t]--;
this.friendAiCdDic[t] <= 0 && delete this.friendAiCdDic[t];
}
}
for (var t in this.itemCds) {
this.itemCds[t]--;
this.itemCds[t] <= 0 && delete this.itemCds[t];
}
this.forbidden = !1;
};
r.updateCD = function(t, e) {
void 0 === e && (e = 1);
if (!this.isDead && this.usID2CD.hasOwnProperty(t)) {
if (this.isReplaceSkill && 2176 == Number(t)) return;
this.usID2CD[t] -= e;
if (this.usID2CD[t] <= 0) {
delete this.usID2CD[t];
var o = this.copiedSkills.indexOf(Number(t));
if (o >= 0) {
y.fastRemoveAt(o, this.copiedSkills);
this.copiedSkillCandidates.push(Number(t));
}
}
}
};
r.rebirth = function() {
for (var t = this.statusEffects.begin(); t.data; ) {
t.data.isTemporary && 3933 != t.data.id && this.removeStatusEffect(t.data);
t.next();
}
this._unarmed && (this.unarmed = 0);
this.dmgHp234x = [ 0, !1 ];
this.isDead = !1;
};
r.getAvailableSkill = function() {
return this.attackSkillEquipped;
};
r.isBareFist = function() {
return this.skillTypeEquipped == l.FIST || this.skillTypeEquipped == l.HIDDEN_WEAPON;
};
r.getCurrentUltimateSkills = function() {
var t = [];
t = this._unarmed && this.skillTypeEquipped != l.HIDDEN_WEAPON ? t.concat(this.fistUltimateSkills) : t.concat(this.ultimateSkills);
this.isReplaceSkill ? (o = t.indexOf(2176)) >= 0 && y.fastRemoveAt(o, t) : (o = t.indexOf(2177)) >= 0 && y.fastRemoveAt(o, t);
if (this.hasEffectType(286)) for (var e in this.ef286Data) {
var o;
(o = t.indexOf(Number(e))) >= 0 && y.fastRemoveAt(o, t);
}
return t;
};
r.getCurrentAllSkills = function() {
var t = this.getCurrentUltimateSkills();
return t.concat(this.rogueSkills, this.gemSkill);
};
r.updateUltimateSkills = function() {
this.ultimateSkills = [];
this.fistUltimateSkills = [];
var t = this;
this.getSkill(this.attackSkillEquipped).ultimateSkills.forEach(function(e) {
t.ultimateSkills.push(e.id);
t.checkAdd2Cd(e.id);
});
this.getSkill(this.fistSkillEquipped).ultimateSkills.forEach(function(e) {
t.fistUltimateSkills.push(e.id);
t.checkAdd2Cd(e.id);
});
this.getSkill(this.qingongSkillID).ultimateSkills.forEach(function(e) {
t.ultimateSkills.push(e.id);
t.fistUltimateSkills.push(e.id);
t.checkAdd2Cd(e.id);
});
this.getSkill(this.neigongSkillID).ultimateSkills.forEach(function(e) {
t.ultimateSkills.push(e.id);
t.fistUltimateSkills.push(e.id);
t.checkAdd2Cd(e.id);
});
};
r.checkAdd2Cd = function(t) {
var e = this.getSkill(t), o = e.get("InitialCD") + e.initialCDBonus.finalValue;
o && this.addToCDByAmount(t, o);
};
r.isReplaced = function(t) {
for (var e = s.getItem(t, "skill"); e.Replace; ) {
if (this.getSkillLv(e.Replace) > 0) return !0;
e = s.getItem(e.Replace, "skill");
}
return !1;
};
r.setMainSkill = function(t, e) {
e != this[t] && this.restMainSkill(t, e);
};
r.restMainSkill = function(t, e) {
var o, i;
if (this[t] && (o = this.getSkill(this[t]))) {
o.enabled = !1;
0 != (i = o.get("Passivetrigger")) && this.detachPassiveSkill(i);
}
this[t] = e;
if (o = this.getSkill(this[t])) {
o.enabled = !0;
0 != (i = o.get("Passivetrigger")) && this.attachPassiveSkill(i, e);
}
};
r.normAttack = function(t) {
void 0 === t && (t = !1);
this._battleSystem.attack(this.battleID, t);
};
r.ultAttack = function(t) {
this._battleSystem.useUltimateSkill(this.battleID, t);
};
r.partnerUltAttack = function(t) {
this._battleSystem.partnerUseUltimateSkill(this.battleID, t);
};
r.specialAttack = function(t) {
this._battleSystem.castSkill(this.battleID, t, 0, 0, !1, !0);
};
r.beginBreathe = function() {
this._battleSystem.breathe(this.battleID);
};
r.usePotion = function(t) {
this._battleSystem.usePotion(this.battleID, t);
};
r.escape = function() {
return this._battleSystem.escape(this.battleID);
};
r.isMpAvailable = function(t) {
var e = s.getItem(t, "skill"), o = this.getSkill(t).mpCost;
if (e && (6 == e.Type1 || 7 == e.Type1)) {
E.debug && console.log("自身银两：" + this.coins + "  消耗银两：" + e.Cost);
return this.coins >= e.Cost;
}
return this.mp.remaining >= o;
};
r.shipoAction = function() {
this.opponent || (this.opponent = this.defaultTarget);
var t = [ 1146, 1148, 1748, 1147 ], e = this.opponent.isBareFist() ? 1148 : 1146, o = t.indexOf(e);
y.fastRemoveAt(o, t);
for (var i = [], n = 0; n < t.length; ++n) {
var r = t[n];
this.getSkillCDLeft(r) <= 0 && i.push(r);
}
i.length > 0 ? this.specialAttack(i[Math.floor(i.length * this.battleSystem.getRand())]) : this.specialAttack(this.attackSkillEquipped);
};
r.specialShipoAction = function() {
E.debug && console.log("特殊识破反击技能: " + this.specialShipoSkillId);
this.opponent || (this.opponent = this.defaultTarget);
if (this.specialShipoSkillId) {
this.specialShipoActionState = !1;
this.specialAttack(this.specialShipoSkillId);
} else this.specialAttack(this.attackSkillEquipped);
};
r.emotionAction = function() {
this.rudeAction();
};
r.partnerAction = function(t, e) {
void 0 === t && (t = 0);
void 0 === e && (e = 0);
if (this.isFrozen || 0 == this.partnerSkillId || this.getSkillCDLeft(this.partnerSkillId)) return !1;
var o = s.getItem(this.friendSkillId, "Friend_skill");
if (o) {
if (0 == t && 0 == e) return !1;
var i = o.trigger_timing, n = !1;
t == i[0] && e == i[1] && (n = !0);
if (!n) return !1;
var r = !1;
if (o.off && "0" != o.off) for (var a = o.off.split("|"), l = 0; l < a.length; ++l) {
var c = a[l].split(":"), p = parseInt(c[1]), h = !1;
switch (parseInt(c[0])) {
case 1:
h = this.hp.remaining / this.hp.finalValue * 100 <= p;
break;

case 2:
h = this.hp.remaining / this.hp.finalValue * 100 > p;
break;

case 3:
h = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 <= p;
break;

case 4:
h = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 > p;
break;

case 5:
h = this.mp.remaining / this.mp.limit * 100 <= p;
break;

case 6:
if (0 === p) for (var u = this.statusEffects.begin(); u.data; ) {
if (1 == (P = s.getItem(u.data.id, "buff")).Type && "0" != P.Name && u.data.dispersable && u.data.unDebreak) {
h = !0;
break;
}
u.next();
} else if (1 == p) for (u = this.statusEffects.begin(); u.data; ) {
if (1 == (P = s.getItem(u.data.id, "buff")).Type && "0" != P.Name && !u.data.dispersable && !u.data.unDebreak) {
h = !0;
break;
}
u.next();
}
break;

case 7:
h = this.opponent.hasEffectID(p);
break;

case 8:
h = this._battleSystem.turn >= p;
break;

case 9:
h = 0 === p ? this.opponent.mp.limit > this.mp.limit : this.opponent.mp.limit <= this.mp.limit;
break;

case 10:
h = 0 === p ? 1 == this.opponent.sex : 1 === p ? 0 == this.opponent.sex : 2 == this.opponent.sex;
break;

case 11:
h = 0 === p ? this.opponent.getTotalLook() > this.getTotalLook() : this.opponent.getTotalLook() <= this.getTotalLook();
break;

case 12:
h = 0 === p ? this.opponent.shenfa.finalValue > this.shenfa.finalValue : this.opponent.shenfa.finalValue <= this.shenfa.finalValue;
break;

case 13:
this.getStNumLayers(p) >= parseInt(c[2]) && (h = !0);
break;

case 14:
this.opponent.getStNumLayers(p) >= parseInt(c[2]) && (h = !0);
break;

case 15:
1 == p ? h = this.opponent.isBareFist() : 2 == p && (h = !this.opponent.isBareFist());
break;

case 16:
for (var f = 1; f < c.length; f++) {
if (this.hasEffectType(c[f])) {
h = !0;
break;
}
for (var d = 0; d < this._statusEf2Add.length; ++d) if (this._statusEf2Add[d].Type == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 17:
for (f = 1; f < c.length; f++) {
if (this.hasEffectID(c[f])) {
h = !0;
break;
}
for (d = 0; d < this._statusEf2Add.length; ++d) if (this._statusEf2Add[d].id == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 18:
for (f = 1; f < c.length; f++) {
if (this.opponent.hasEffectType(c[f])) {
h = !0;
break;
}
for (d = 0; d < this.opponent._statusEf2Add.length; ++d) if (this.opponent._statusEf2Add[d].Type == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 19:
for (f = 1; f < c.length; f++) {
if (this.opponent.hasEffectID(c[f])) {
h = !0;
break;
}
for (d = 0; d < this.opponent._statusEf2Add.length; ++d) if (this.opponent._statusEf2Add[d].id == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 20:
for (u = this.statusEffects.begin(); u.data; ) {
for (var g = u.data, m = c.slice(1, c.length), y = 0; y < g.TypeTag.length; y++) if (m.indexOf(g.TypeTag[y]) >= 0 && g.TypeTag[y] > 0) {
h = !0;
break;
}
if (h) break;
u.next();
}
for (d = 0; d < this._statusEf2Add.length; ++d) {
g = this._statusEf2Add[d];
for (var v = c.slice(1, c.length), _ = 0; _ < g.TypeTag.length; _++) if (v.indexOf(g.TypeTag[_]) >= 0 && g.TypeTag[_] > 0) {
h = !0;
break;
}
if (h) break;
}
break;

case 21:
for (u = this.opponent.statusEffects.begin(); u.data; ) {
g = u.data;
for (var S = c.slice(1, c.length), M = 0; M < g.TypeTag.length; M++) if (S.indexOf(g.TypeTag[M]) >= 0 && g.TypeTag[M] > 0) {
h = !0;
break;
}
if (h) break;
u.next();
}
for (d = 0; d < this.opponent._statusEf2Add.length; ++d) {
g = this.opponent._statusEf2Add[d];
for (var I = c.slice(1, c.length), E = 0; E < g.TypeTag.length; E++) if (I.indexOf(g.TypeTag[E]) >= 0 && g.TypeTag[E] > 0) {
h = !0;
break;
}
if (h) break;
}
break;

case 22:
for (var T in this.usID2CD) if (this.usID2CD[T] > 0) {
h = !0;
break;
}
break;

case 23:
1 == this.friendActionState && (h = !0);
break;

case 24:
3 == this.friendActionState && (h = !0);
break;

case 25:
2 == this.friendActionState && (h = !0);
break;

case 26:
if (!this.unarmed) for (var b = this.getCurrentUltimateSkills(), C = 1; C < c.length; C++) if (b.indexOf(Number(c[C])) >= 0) {
h = !0;
break;
}
break;

case 27:
h = this.friendActionType.indexOf(Number(p)) >= 0;
break;

case 28:
h = this.opponent.friendActionType.indexOf(Number(p)) >= 0;
break;

case 29:
h = this.isContestSucceed == Number(p);
break;

case 30:
1 == p ? h = this.isBareFist() : 2 == p && (h = !this.isBareFist());
break;

default:
h = !0;
}
if (h) {
r = !0;
break;
}
}
if (r) return !1;
var A = !1, k = o.condition.split("|");
for (l = 0; l < k.length; ++l) {
for (var N = k[l].split(","), R = !0, D = 0; D < N.length; ++D) {
c = N[D].split(":"), p = parseInt(c[1]), h = !1;
switch (parseInt(c[0])) {
case 1:
h = this.hp.remaining / this.hp.finalValue * 100 <= p;
break;

case 2:
h = this.hp.remaining / this.hp.finalValue * 100 > p;
break;

case 3:
h = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 <= p;
break;

case 4:
h = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 > p;
break;

case 5:
h = this.mp.remaining / this.mp.limit * 100 <= p;
break;

case 6:
if (0 === p) for (u = this.statusEffects.begin(); u.data; ) {
if (1 == (P = s.getItem(u.data.id, "buff")).Type && "0" != P.Name && u.data.dispersable && u.data.unDebreak) {
h = !0;
break;
}
u.next();
} else if (1 == p) for (u = this.statusEffects.begin(); u.data; ) {
var P;
if (1 == (P = s.getItem(u.data.id, "buff")).Type && "0" != P.Name && !u.data.dispersable && !u.data.unDebreak) {
h = !0;
break;
}
u.next();
}
break;

case 7:
h = this.opponent.hasEffectID(p);
break;

case 8:
h = this._battleSystem.turn >= p;
break;

case 9:
h = 0 === p ? this.opponent.mp.limit > this.mp.limit : this.opponent.mp.limit <= this.mp.limit;
break;

case 10:
h = 0 === p ? 1 == this.opponent.sex : 1 === p ? 0 == this.opponent.sex : 2 == this.opponent.sex;
break;

case 11:
h = 0 === p ? this.opponent.getTotalLook() > this.getTotalLook() : this.opponent.getTotalLook() <= this.getTotalLook();
break;

case 12:
h = 0 === p ? this.opponent.shenfa.finalValue > this.shenfa.finalValue : this.opponent.shenfa.finalValue <= this.shenfa.finalValue;
break;

case 13:
this.getStNumLayers(p) >= parseInt(c[2]) && (h = !0);
break;

case 14:
this.opponent.getStNumLayers(p) >= parseInt(c[2]) && (h = !0);
break;

case 15:
1 == p ? h = this.opponent.isBareFist() : 2 == p && (h = !this.opponent.isBareFist());
break;

case 16:
for (f = 1; f < c.length; f++) {
if (this.hasEffectType(c[f])) {
h = !0;
break;
}
for (d = 0; d < this._statusEf2Add.length; ++d) if (this._statusEf2Add[d].Type == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 17:
for (f = 1; f < c.length; f++) {
if (this.hasEffectID(c[f])) {
h = !0;
break;
}
for (d = 0; d < this._statusEf2Add.length; ++d) if (this._statusEf2Add[d].id == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 18:
for (f = 1; f < c.length; f++) {
if (this.opponent.hasEffectType(c[f])) {
h = !0;
break;
}
for (d = 0; d < this.opponent._statusEf2Add.length; ++d) if (this.opponent._statusEf2Add[d].Type == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 19:
for (f = 1; f < c.length; f++) {
if (this.opponent.hasEffectID(c[f])) {
h = !0;
break;
}
for (d = 0; d < this.opponent._statusEf2Add.length; ++d) if (this.opponent._statusEf2Add[d].id == c[f]) {
h = !0;
break;
}
if (h) break;
}
break;

case 20:
for (u = this.statusEffects.begin(); u.data; ) {
g = u.data;
for (var O = c.slice(1, c.length), B = 0; B < g.TypeTag.length; B++) if (O.indexOf(g.TypeTag[B]) >= 0 && g.TypeTag[B] > 0) {
h = !0;
break;
}
if (h) break;
u.next();
}
for (d = 0; d < this._statusEf2Add.length; ++d) {
g = this._statusEf2Add[d];
for (var w = c.slice(1, c.length), L = 0; L < g.TypeTag.length; L++) if (w.indexOf(g.TypeTag[L]) >= 0 && g.TypeTag[L] > 0) {
h = !0;
break;
}
if (h) break;
}
break;

case 21:
for (u = this.opponent.statusEffects.begin(); u.data; ) {
g = u.data;
for (var U = c.slice(1, c.length), x = 0; x < g.TypeTag.length; x++) if (U.indexOf(g.TypeTag[x]) >= 0 && g.TypeTag[x] > 0) {
h = !0;
break;
}
if (h) break;
u.next();
}
for (d = 0; d < this.opponent._statusEf2Add.length; ++d) {
g = this.opponent._statusEf2Add[d];
for (var F = c.slice(1, c.length), H = 0; H < g.TypeTag.length; H++) if (F.indexOf(g.TypeTag[H]) >= 0 && g.TypeTag[H] > 0) {
h = !0;
break;
}
if (h) break;
}
break;

case 22:
for (var T in this.usID2CD) if (this.usID2CD[T] > 0) {
h = !0;
break;
}
break;

case 23:
1 == this.friendActionState && (h = !0);
break;

case 24:
3 == this.friendActionState && (h = !0);
break;

case 25:
2 == this.friendActionState && (h = !0);
break;

case 26:
if (!this.unarmed) {
b = this.getCurrentUltimateSkills();
for (var j = 1; j < c.length; j++) if (b.indexOf(Number(c[j])) >= 0) {
h = !0;
break;
}
}
break;

case 27:
h = this.friendActionType.indexOf(Number(p)) >= 0;
break;

case 28:
h = this.opponent.friendActionType.indexOf(Number(p)) >= 0;
break;

case 29:
h = this.isContestSucceed == Number(p);
break;

case 30:
1 == p ? h = this.isBareFist() : 2 == p && (h = !this.isBareFist());
break;

default:
h = !0;
}
if (!h) {
R = !1;
break;
}
}
if (R) {
A = !0;
break;
}
}
var G = o.probability + this.bliss * this.blissGrow + this.addprobability;
if (A) {
var q = 100 * this.battleSystem.getRand();
console.log("伙伴技能触发概率=========: ", q, G);
if (q <= G) {
this.addprobability = 0;
this.partnerUltAttack(o.skill);
return !0;
}
this.addprobability += o.addprobability;
return !1;
}
}
return !1;
};
r.action = function() {
if (!this.isFrozen) {
var t = !1;
if (this._ais && this._ais.length > 0) {
for (var e = 0; e < this._ais.length; ++e) {
var o = s.getItem(this._ais[e], "ai");
if (!(this.aiCdDic.hasOwnProperty(o.ID) && this.aiCdDic[o.ID] > 0)) {
if (1 == o.event) {
var i = this.getSkill(o.data2);
if (this.sealed && !i.get("SpecialCast")[0]) continue;
if (this.getCurrentUltimateSkills().indexOf(o.data2) < 0 || !this.isMpAvailable(o.data2) || !this.isUltimateSkillAvailable(o.data2)) continue;
}
var n = !1;
if (o.off) for (var r = o.off.split("|"), a = 0; a < r.length; ++a) {
var l = r[a].split(":"), c = parseInt(l[0]), p = parseInt(l[1]);
switch (c) {
case 1:
this.hp.remaining / this.hp.limit <= .01 * p && (n = !0);
break;

case 2:
this.hp.remaining / this.hp.limit > .01 * p && (n = !0);
break;

case 3:
this.opponent.hp.remaining / this.opponent.hp.limit <= .01 * p && (n = !0);
break;

case 4:
this.opponent.hp.remaining / this.opponent.hp.limit > .01 * p && (n = !0);
break;

case 5:
this.mp.remaining / this.mp.limit <= .01 * p && (n = !0);
break;

case 6:
for (var h = this.statusEffects.begin(); h.data; ) {
if (1 == s.getItem(h.data.id, "buff").Type) {
n = !0;
break;
}
h.next();
}
break;

case 7:
n = this.opponent.hasEffectID(p);
break;

case 8:
this._battleSystem.turn >= p && (n = !0);
break;

case 9:
n = 0 === p ? this.opponent.mp.limit > this.mp.limit : this.opponent.mp.limit <= this.mp.limit;
break;

case 10:
n = 0 === p ? 1 === this.opponent.sex : 1 === p ? 0 === this.opponent.sex : 2 === this.opponent.sex;
break;

case 11:
n = 0 === p ? this.opponent.getTotalLook() > this.getTotalLook() : this.opponent.getTotalLook() <= this.getTotalLook();
break;

case 12:
n = 0 === p ? this.opponent.shenfa.finalValue > this.shenfa.finalValue : this.opponent.shenfa.finalValue <= this.shenfa.finalValue;
break;

case 13:
this.getStNumLayers(p) >= parseInt(l[2]) && (n = !0);
break;

case 14:
this.opponent.getStNumLayers(p) >= parseInt(l[2]) && (n = !0);
}
if (n) break;
}
if (!n) {
var u = !1, f = o.condition.split("|");
for (a = 0; a < f.length; ++a) {
for (var d = f[a].split(","), g = !0, m = 0; m < d.length; ++m) {
var y = d[m].split(":"), v = parseInt(y[1]), _ = !1;
switch (parseInt(y[0])) {
case 1:
_ = this.hp.remaining / this.hp.finalValue * 100 <= v;
break;

case 2:
_ = this.hp.remaining / this.hp.finalValue * 100 > v;
break;

case 3:
_ = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 <= v;
break;

case 4:
_ = this.opponent.hp.remaining / this.opponent.hp.finalValue * 100 > v;
break;

case 5:
_ = this.mp.remaining / this.mp.limit * 100 <= v;
break;

case 6:
for (h = this.statusEffects.begin(); h.data; ) {
if (1 == s.getItem(h.data.id, "buff").Type) {
_ = !0;
break;
}
h.next();
}
break;

case 7:
_ = this.opponent.hasEffectID(v);
break;

case 8:
_ = this._battleSystem.turn >= v;
break;

case 9:
_ = 0 === v ? this.opponent.mp.limit > this.mp.limit : this.opponent.mp.limit <= this.mp.limit;
break;

case 10:
_ = 0 === v ? 1 == this.opponent.sex : 1 === v ? 0 == this.opponent.sex : 2 == this.opponent.sex;
break;

case 11:
_ = 0 === v ? this.opponent.getTotalLook() > this.getTotalLook() : this.opponent.getTotalLook() <= this.getTotalLook();
break;

case 12:
_ = 0 === v ? this.opponent.shenfa.finalValue > this.shenfa.finalValue : this.opponent.shenfa.finalValue <= this.shenfa.finalValue;
break;

case 13:
this.getStNumLayers(v) >= parseInt(y[2]) && (_ = !0);
break;

case 14:
this.opponent.getStNumLayers(v) >= parseInt(y[2]) && (_ = !0);
break;

default:
_ = !0;
}
if (!_) {
g = !1;
break;
}
}
if (g) {
u = !0;
break;
}
}
if (u) {
switch (o.event) {
case 1:
if (this.getCurrentUltimateSkills().indexOf(o.data2) >= 0 && this.isMpAvailable(o.data2) && this.isUltimateSkillAvailable(o.data2)) {
this.ultAttack(o.data2);
t = !0;
}
break;

case 2:
if (this.getItemCD(o.data2) <= 0 && !this.hasEffectType(238) && !this.notUsePotion()) {
this.usePotion(o.data2);
t = !0;
}
break;

case 3:
if (this.mp.remaining > 0 && !this.hasEffectType(238) && !this.notBeginBreathe()) {
this.beginBreathe();
t = !0;
}
break;

case 4:
this.escape();
t = !0;
}
if (t) {
this.aiCdDic[o.ID] = o.interval;
break;
}
}
}
}
}
t || this.normAttack();
} else this.randAtk();
}
};
r.randAtk = function() {
var t = this._battleSystem.getRand();
(this.sealed || !this.sealed && t < .5) && 1099 !== this.getAvailableSkill() ? this.normAttack() : this.rudeAction();
};
r.rudeAction = function() {
var t = !1;
if (!this.sealed) {
var e = this.getCurrentUltimateSkills();
if (e && e.length > 0) for (var o = 0; o < e.length; ++o) if (this.isMpAvailable(e[o]) && this.isUltimateSkillAvailable(e[o])) {
this.ultAttack(e[o]);
t = !0;
break;
}
}
t || this.normAttack();
};
r.friendAction = function() {};
r.notUsePotion = function() {
return this.ef281Data.length > 0 && 1 == this.ef281Data[1];
};
r.notBeginBreathe = function() {
return this.ef281Data.length > 0 && 1 == this.ef281Data[0];
};
r.log = function() {
var t = {
id: this.battleID,
hp: this.hp.remaining,
hpLimit: this.hp.limit,
hpFinal: this.hp.finalValue,
mp: this.mp.remaining,
mplimit: this.mp.finalValue,
"臂力": this.strength.finalValue,
"身法": this.shenfa.finalValue,
"根骨": this.gengu.finalValue,
"悟性": this.perception.finalValue,
"命中": this.hitChance.finalValue,
"闪避": this.dodge.finalValue,
"攻击": this.attack.finalValue,
"防御": this.defense.finalValue,
"经验": this.exp,
"逃跑": this.escapeCh.finalValue,
sex: this.sex,
"善恶": this.evilness,
"内伤抵抗": this.neishangResistance.finalValue,
"破防": this.penetration.finalValue,
"最终伤害加成": this.fdmgBonus.finalValue,
"最终攻击加成": this.finalAtkBonus.finalValue,
"12号属性最终伤害减免": this.finalDmgRd.finalValue,
"49号属性最终伤害减免": this.finalDmgRd2.finalValue,
"51号属性": this.counterAtkDmgMultiplier.finalValue,
"内伤几率": this.neishCh.finalValue,
"格挡": this.parryCh.finalValue,
"反击增益": this.counterAttackBonus.finalValue,
"佛法值": this.dharma.finalValue,
"状态抵抗": this.nerfResistCh.finalValue,
"缴械抵抗": this.disarmedResistance.finalValue,
"破招": this.pozhao.finalValue,
"护盾值": this.sd.remaining,
"银两": this.coins,
"定身": this.isFrozen,
"操作": this.inTurn,
"回合": this.turn
}, e = JSON.stringify(t);
console.log(e);
return e;
};
i(o, [ {
key: "initialHpMax",
get: function() {
this._initHpMax || (this._initHpMax = this.hp.finalValue);
return this._initHpMax;
}
}, {
key: "unarmed",
get: function() {
return this._unarmed;
},
set: function(t) {
if (t != this._unarmed) {
this._unarmed = t;
if (this._unarmed) this.skillTypeEquipped != l.HIDDEN_WEAPON && this.skillTypeEquipped != l.FIST && (this._unarmedWeapon = this.putOffEquipment(c.WEAPON)); else if (this._unarmedWeapon) {
this.putOnEquipment(this._unarmedWeapon, c.WEAPON);
this._unarmedWeapon = null;
}
}
}
}, {
key: "sealed",
get: function() {
for (var t = this.getCurrentUltimateSkills(), e = 0; e < t.length; e++) if (this.sealedSkillId[t[e]]) return 0;
return this._sealed;
}
}, {
key: "sealing",
get: function() {
return this._sealed;
},
set: function(t) {
this._sealed = t;
}
}, {
key: "isDead",
get: function() {
return this._isDead;
},
set: function(t) {
this.triangleType = -1;
this._isDead = t;
}
}, {
key: "isManaShieldOn",
get: function() {
return this._isManaShieldOn;
},
set: function(t) {
this._isManaShieldOn = t;
}
}, {
key: "equipments",
get: function() {
return this._equipments;
},
set: function(t) {
this._equipments = t;
}
}, {
key: "qingongSkillID",
get: function() {
return this._qingongSkillID;
},
set: function(t) {
this.setMainSkill("_qingongSkillID", t);
}
}, {
key: "neigongSkillID",
get: function() {
return this._neigongSkillID;
},
set: function(t) {
this.setMainSkill("_neigongSkillID", t);
}
}, {
key: "attackSkillEquipped",
get: function() {
return this._attackSkillEquipped;
},
set: function(t) {
this.setMainSkill("_attackSkillEquipped", t);
}
}, {
key: "fistSkillEquipped",
get: function() {
return this._fistSkillEquipped;
},
set: function(t) {
this._fistSkillEquipped = t;
}
}, {
key: "battleSystem",
get: function() {
return this._battleSystem;
}
}, {
key: "statusEffects",
get: function() {
return this._statusEffects;
}
}, {
key: "pendingStatusEffects",
get: function() {
return this._statusEf2Add;
}
}, {
key: "ais",
get: function() {
return this._ais;
},
set: function(t) {
this._ais = t;
}
}, {
key: "battleID",
get: function() {
return this._battleID + "";
},
set: function(t) {
if (t != this._battleID) {
var e = this._statusByCaster[this._battleID];
delete this._statusByCaster[this._battleID];
this._battleID = t;
e && (this._statusByCaster[this._battleID] = e);
}
}
}, {
key: "switchCD",
get: function() {
return this._switchCD;
},
set: function(t) {
t < 0 && (t = 0);
this._switchCD = t;
}
} ]);
return o;
}(a);
e.exports = C;
cc._RF.pop();
}, {
"./BattleUtils": "BattleUtils",
"./ConfigMgr": "ConfigMgr",
"./Entity": "Entity",
"./EquipmentType": "EquipmentType",
"./Flags": "Flags",
"./MpSkillParams": "MpSkillParams",
"./RogueSuit": "RogueSuit",
"./SkillTypes": "SkillTypes",
"./Suit": "Suit",
"./attributesystem/Attribute": "Attribute",
"./attributesystem/RawBonus": "RawBonus",
"./battleinfo/RecordTypes": "RecordTypes",
"./datastructs/LinkedList": "LinkedList",
"./passiveskills/PassiveSkillFactory": "PassiveSkillFactory",
"./skillhelpers/SkillHelperFactory": "SkillHelperFactory",
"./skillsystem/dataskills/DataSkill": "DataSkill",
"./skillsystem/dataskills/DataSkillFactory": "DataSkillFactory",
"./skillsystem/dataskills/MainSkill": "MainSkill",
"./utils/ArrayUtils": "ArrayUtils",
"./utils/EventBus": "EventBus",
"./utils/WeaponTypes": "WeaponTypes"
} ],