DataSkill: [ function(t, e) {
"use strict";
cc._RF.push(e, "bf5e4uzQyRLP64xP9kH2QiF", "DataSkill");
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
var n = t("../../ConfigMgr"), r = t("./Feat"), a = t("../../attributesystem/Attribute"), s = t("../../BattleUtils"), l = t("../../battleinfo/RecordTypes"), c = t("../../SkillTypes"), p = t("../../Flags"), h = function() {
function e(t, e, o) {
void 0 === e && (e = 1);
void 0 === o && (o = 0);
this.mainSkillID = t;
this.featMap = null;
this.setupIDAndQuality(t, o);
this.lv = e;
this.owner = null;
this.cdBonus = new a();
this.mpBonus = new a();
this.seRoundBonus = new a();
this.neishang = new a();
this.hitChance = new a();
this.skFinalDmgBonus = new a();
this.pozhaoBonus = new a();
this.mustHitCh = new a();
this.counterAtkCh = new a();
this.initialCDBonus = new a();
this.attNumBonus = new a();
this.injuryProbabilityBonus = new a();
this.atkCor = new a(1);
this.attrDic = {};
this.attrDic[1] = this.neishang;
this.attrDic[2] = this.hitChance;
this.attrDic[3] = this.skFinalDmgBonus;
this.attrDic[4] = this.mpBonus;
this.attrDic[5] = this.cdBonus;
this.attrDic[6] = this.seRoundBonus;
this.attrDic[7] = this.pozhaoBonus;
this.attrDic[8] = this.mustHitCh;
this.attrDic[9] = this.counterAtkCh;
this.attrDic[10] = this.initialCDBonus;
this.attrDic[11] = this.attNumBonus;
this.attrDic[12] = this.injuryProbabilityBonus;
this.attrDic[13] = this.atkCor;
this.unshipoable = 0;
this.onSacrificeSkillCasts = [];
this.onSkillCasts = [];
this.beforeCastOnTarget = [];
this.afterCastOnTarget = [];
this.endCastOnTarget = [];
this.onMissOnTarget = [];
this.onSkillHits = [];
this.onSkillFinish = [];
this.nextCastOnTarget = [];
this.dmgEnhancements = [];
this.customFeatSelect = null;
this.counterCustomFeatSelect = null;
this.addDamagesExtra = [];
this.customContest = null;
this.mpContestOffset = 0;
this.skillSEChanceOffsetDic = {};
this._mustHit = 0;
this.numHits = 1;
this.forceDmg = 0;
this.dmgCoefficients = {
multiplier: 0,
additive: 0
};
this.isItem = !1;
this.forceMpCost = 0;
this.forceMpAtkBonus = 0;
this.bonusPerSeg = 0;
this.hitTargetNum = {};
this.specialCast = null;
}
var o = e.prototype;
o.logAttr = function() {
p.debug && console.log("技能id:" + this.id + "\n\n            内伤:" + this.neishang.finalValue + "\n\n            命中:" + this.hitChance.finalValue + "\n\n            技能伤害加成:" + this.skFinalDmgBonus.finalValue + "\n\n            内力加成:" + this.mpBonus.finalValue + "\n\n            初始cd加成:" + this.initialCDBonus.finalValue + "\n\n            cd加成:" + this.cdBonus.finalValue + "\n\n            buff回合加成:" + this.seRoundBonus.finalValue + "\n\n            攻击力修正AtkCor属性:" + this.atkCor.decimalFinalValue + "\n\n            技能段数加成:" + this.attNumBonus.finalValue + "\n\n            破招加成:" + this.pozhaoBonus.finalValue);
};
o.testMustHit = function(t) {
var e = this.owner.qingongSkillID, o = t.qingongSkillID;
if (this.owner.getSkillLv(e) * n.getItem(e, "skill").Coefficient - t.getSkillLv(o) * n.getItem(o, "skill").Coefficient >= 0) {
var i = this.owner.battleSystem;
this._mustHit = 100 * i.getRand() < this.mustHitCh.finalValue + this.owner.mustHitCh.finalValue;
}
};
o.contest = function(t, e) {
var o = !1;
if (this.customContest) {
o = this.customContest(t, e);
this.owner.isContestSucceed = o ? 1 : 0;
return o;
}
o = this.defaultContest(t, e);
this.owner.isContestSucceed = o ? 1 : 0;
return o;
};
o.defaultContest = function() {
return !0;
};
o.attach = function(t) {
this.owner = t;
};
o.detach = function() {
this.owner = null;
};
o.selectFeat = function(t) {
return this.customFeatSelect ? this.customFeatSelect() : this.selectFeatAlgorithm(t);
};
o.counterSelectFeat = function(t) {
return this.counterCustomFeatSelect ? this.counterCustomFeatSelect() : this.selectFeat(t);
};
o.selectFeatAlgorithm = function() {
if (1 === this.availableFeatIDs.length) return this.getFeat(this.availableFeatIDs[0]);
for (var t = 0, e = 1; e < this.availableFeatIDs.length; ++e) t += this.getFeat(this.availableFeatIDs[e]).chance;
var o = this.getFeat(this.availableFeatIDs[0]), i = o.chance * (1 - .01 * this.owner.featChAttr.finalValue);
p.debug && console.log("会心一击概率:" + this.owner.featChAttr.finalValue + " 技能:" + this.id);
2 == this._skCfg.Type && (i = o.chance);
for (var n = [ i ], r = 1; r < this.availableFeatIDs.length; ++r) {
var a = this.getFeat(this.availableFeatIDs[r]).chance;
2 != this._skCfg.Type && (a *= 1 + .01 * this.owner.featChAttr.finalValue * o.chance / t);
n.push(a);
}
for (var s = 0, l = 0; l < n.length; ++l) s += n[l];
for (var c = this.owner.battleSystem.getRand() * s, h = 0, u = 0; u < n.length; ++u) if (c < (h += n[u])) return this.getFeat(this.availableFeatIDs[u]);
};
o.getFeat = function(t) {
return this.featMap.get(t);
};
o.get = function(t) {
return "SpecialCast" == t && this.specialCast ? this.specialCast : this._qualityCfg && this._qualityCfg.hasOwnProperty(t) ? this._qualityCfg[t] : this._skCfg[t];
};
o.setupIDAndQuality = function(t, e) {
this._id = t;
this.quality = e;
this._skCfg = n.getItem(t, "skill");
this.featMap = new Map();
for (var o = 1; ;++o) {
var i = "ID" + o.toString();
if (!this._skCfg.hasOwnProperty(i) || 0 === this._skCfg[i]) break;
var a = new r();
a.dataSkill = this;
a.id = this._skCfg[i];
a.sn = o;
a.chance = this._skCfg["Probability" + o];
this._qualityCfg && this._qualityCfg.Invalid.indexOf(a.id) < 0 && (a.qualityCfg = this._qualityCfg);
this.featMap.set(a.id, a);
}
};
o.updateAvailableFeats = function() {
this.availableFeatIDs = [];
for (var t = 1; ;++t) {
var e = "ID" + t.toString();
if (!this._skCfg.hasOwnProperty(e) || 0 === this._skCfg[e]) break;
if (!(this._lv >= this._skCfg["Unlock" + t.toString() + "level"])) break;
this._skCfg["Probability" + t.toString()] > 0 && this.availableFeatIDs.push(this._skCfg[e]);
}
};
o.getLv4DmgCal = function() {
return this.owner.getSkillLv(this.mainSkillID);
};
o.getFDmgMult = function() {
for (var t = 1, e = !1, o = 0, i = this.get("Type"), r = this.get("Group"), a = 0; a < r.length; ++a) {
var s = r[a].split(":"), l = parseInt(s[0]);
if (this.owner.isSkillEquipped(l) && this.owner.getSkillLv(l) >= this.owner.getSkillLv(this.id) - 10) {
var c = parseFloat(s[1]);
if (c > o) {
o = c;
e = !0;
}
}
}
e ? t += o : this.owner.skillDmgBonusByKind.hasOwnProperty(i) && (t += .01 * this.owner.skillDmgBonusByKind[i]);
this.owner.getWpCoBySkillType(i) && (t += this.owner.getWpCoBySkillType(i).finalValue * n.getConst("59") * .01);
this.owner.skillID2DmgMultiplier.hasOwnProperty(this.id) && (t += .01 * this.owner.skillID2DmgMultiplier[this.id]);
return t;
};
o.calculateDmg = function(t, e, o, i) {
var n = this.dmgCoefficients;
n.multiplier = o;
console.log("dmgCoefficients.multiplier前:" + n.multiplier);
n.additive = 0;
for (var r = 0; r < this.dmgEnhancements.length; ++r) this.dmgEnhancements[r](n, t);
console.log("dmgCoefficients.multiplier后:" + n.multiplier);
return this.dmgAlgorithm(t, e, n.multiplier, i) + n.additive;
};
o.dmgAlgorithm = function(t, e, o, i) {
var r = this.getFDmgMult(t), a = this.getLv4DmgCal(t);
p.debug && console.log("主技能ID:" + this.mainSkillID + "  主技能等级>>>>>>>" + a);
p.debug && console.log("招式ID:" + e.id + "  Damege>>>" + e.get("Damege") + "  LevelupNum>>" + e.get("LevelupNum"));
var l = this.owner.battleSystem, c = a / e.get("LevelupNum"), h = 0;
if (1 == e.get("SpecialLogic")) {
h += e.get("Damege") * a * Math.log(a) / e.get("LevelupNum");
h *= 1 + (t.dmgMod2SkillSpecialLogic.hasOwnProperty(this.id) ? .01 * t.dmgMod2SkillSpecialLogic[this.id] : 0);
p.debug && console.log("技能固定总伤害：" + h);
return h;
}
if (e.get("DamegePercent") > 0) {
h = this.owner.attack.finalValue * e.get("AtkCor") * this.atkCor.decimalFinalValue * .01;
for (var u = [], f = 1; f <= 3; ++f) {
var d = "Attribute" + f + "AddDamege", g = e.get(d);
u.push(g);
}
for (var m = 0; m < this.addDamagesExtra.length; ++m) u.push(this.addDamagesExtra[m]);
for (var y = 0; y < u.length; ++y) {
var v = u[y];
if (v.length > 0) if (1 == v.length) h += v[0]; else {
var _ = v[0], S = v[1];
h += 16 == _ ? this.owner.appearanceScore() * S * .001 : 17 == _ ? this.owner.evilness * S * .001 : 11 == _ ? this.owner.luckValue * S * .001 : 6 == _ ? Math.floor(this.owner.id2AttributeDic[_].getBasicValue() * S * .001 * (1 + this.owner.getCurAutoValue())) : this.owner.id2AttributeDic[_].getBasicValue() * S * .001;
p.debug && this.owner.id2AttributeDic[_] && console.log("getBasicValue : type :" + _ + "  vale: " + this.owner.id2AttributeDic[_].getBasicValue());
}
}
h *= .01 * e.get("DamegePercent") + c;
}
if (p.debug) {
console.log("技能总伤害：" + (h + e.get("Damege") * (1 + c)));
console.log("实时防御：" + t.defense.finalValue);
console.log("敌方内力／系数：" + t.mp.finalValue / n.getConst("6"));
}
h += e.get("Damege") * (1 + c) - t.mp.finalValue / n.getConst("6");
var M = t.defense.finalValue - this.owner.penetration.finalValue * (l.isPvp ? n.getConst("73") : n.getConst("74")), I = e.get("Special"), E = e.get("SpecialData");
M < 0 && (M = 0);
p.debug && console.log("最终防御：" + M);
var T = 0;
(T = M <= 50 ? M / n.getConst("40") : M > 140 ? (n.getConst("89") * Math.log(M) - n.getConst("90")) / n.getConst("40") : (n.getConst("61") * Math.log(M) - n.getConst("62")) / n.getConst("40")) > 1 && (T = 1);
p.debug && console.log("1-敌方防御／系数：" + (1 - T));
p.debug && console.log("buffBonus系数: " + r);
var b = h * (1 - T) * r;
b < 0 && (b = 0);
var C = t.finalDmgRd.finalValue;
C < 0 && (C = 0);
b *= (1 + .01 * (this.isItem ? 0 : this.owner.finalAtkBonus.finalValue)) * this.getNewFinalDmgValue(C, t.finalDmgRd2.finalValue, t.type);
this.get("Type1") < 3 && (b *= 1 + .01 * this.owner.normAtkFnDmgBonus);
var A = 1 + .01 * (this.owner.fdmgBonus.finalValue + this.skFinalDmgBonus.finalValue + t.getDmgBonusBySkType(this.get("Type")));
p.debug && console.log("最终伤害加成系数: " + A);
b *= A;
var k = 1 + (this.owner.atkSkillType1FnDmgBonus.hasOwnProperty(this.id) ? .01 * this.owner.atkSkillType1FnDmgBonus[this.id] : 0);
p.debug && console.log("子类型增加攻击力加成系数: " + k);
b *= k;
if (this.get("Ismagicatk")) {
b *= (1 + .01 * this.owner.mpSkillParams.dmgBonus) * (1 - .01 * t.mpSkillParams.dmgReduction);
t.recoverMp(t.mp.limit * t.mpSkillParams.mpRecOnHit * .01);
1 != t.type && (b *= 1 - (Number(t.ismagicatkFinalDmgRdEf) > Number(n.getConst("438")) ? .01 * Number(n.getConst("438")) : .01 * Number(t.ismagicatkFinalDmgRdEf)));
} else 1 != t.type && (b *= 1 - (Number(t.notmagicatkFinalDmgRdEf) > Number(n.getConst("438")) ? .01 * Number(n.getConst("438")) : .01 * Number(t.notmagicatkFinalDmgRdEf)));
b < 0 && (b = 0);
b *= 1 + (t.dmgMod2Skill.hasOwnProperty(this.id) ? .01 * t.dmgMod2Skill[this.id] : 0);
this.owner.isCopiedSkill(this.id) && (b *= this.owner.copySkPower);
7 == I && t.isFrozen && (o += .01 * E);
p.debug && console.log("需要乘百分比的伤害：" + b);
b *= o;
p.debug && console.log("需完的伤害：" + b);
if (this.owner.dmgMayMod2Skill.hasOwnProperty(this.id)) {
var N = this.owner.dmgMayMod2Skill[this.id];
(N.chance >= 100 || 100 * l.getRand() < N.chance) && (b *= 1 + .01 * N.bonus);
p.debug && console.log("165类型状态加成后伤害: " + b + "触发概率：" + N.chance + "加乘：" + .01 * N.bonus);
}
var R = this.owner.getStateByEffectType(259);
if (R) {
100 * l.getRand() < R.dataN[0] && (b *= 1 + .01 * R.dataM[0]);
p.debug && console.log("259类型状态加成后伤害: " + b + "触发概率：" + R.dataN[0] + "加乘：" + .01 * R.dataM[0]);
}
if (R = t.getStateByEffectType(293)) {
p.debug && console.log("293类型状态伤害前: " + b);
b -= R.dataN[0];
p.debug && console.log("293类型状态伤害后: " + b);
}
i && (b *= 1 + .01 * (this.forceMpAtkBonus > 0 ? this.forceMpAtkBonus : E));
if (Object.keys(t.dmgTriggerPer).length > 0) for (var D in t.dmgTriggerPer) b >= t.hp.finalValue * t.dmgTriggerPer[D] * .01 && s.triggerState(t.dmgTriggerStatus[D], t, t, this.id);
return b;
};
o.getNewFinalDmgValue = function(t, e, o) {
if (1 == o) {
var i = n.getConst("422"), r = n.getConst("438");
t >= i && (t = i);
e >= r && (e = r);
}
return (1 - .01 * t) * (1 - .01 * e);
};
o.triggerBuff = function(t, e, o) {
void 0 === o && (o = !0);
for (var i = this.owner.battleSystem, r = 1; r <= 5; ++r) {
var a = "Buff" + r + "ID", l = "Buff" + r + "Probability", c = this.skillSEChanceOffsetDic.hasOwnProperty(r) ? this.skillSEChanceOffsetDic[r] : 0;
if (t.has(a) && t.get(a).length > 0) {
var h = t.get(a), u = t.get(l) + c, f = 100 * i.getRand();
p.debug && console.log("技能id: " + this.id + " 招式id: " + t.id + " 状态效果概率：" + u + " 口诀效果概率：" + c + " 随机概率：" + f);
if (f < u) {
var d = 1 == t.get("Target") ? this.owner : e;
d.defaultTarget ? 1 == t.get("Target") && 9 == t.get("MTargetType") && (d = e) : 2 == t.get("Target") && 11 == t.get("MTargetType") && (d = this.owner);
for (var g = 0; g < h.length; ++g) {
var m = h[g], y = n.getItem(m, "buff");
!y || 78 != y.Effect && 220 != y.Effect ? s.triggerState(m, this.owner, d, this.id, o, t.get("Target")) : s.triggerStateAtOnce(m, this.owner, d, this.id, o, t.get("Target"));
}
}
}
}
[ 234901, 234902, 234903 ].indexOf(t.id) < 0 && this.triggerSpecialBuff(t, e, o);
};
o.triggerSpecialBuff = function(t, e, o) {
void 0 === o && (o = !0);
for (var i = this.owner.battleSystem, r = t.get("SpecialBuff"), a = t.get("SpecialProbability"), l = 0; l < r.length; ++l) {
var c = a[l];
if (c && 100 * i.getRand() < c) {
var p = r[l], h = n.getItem(p, "buff");
!h || 78 != h.Effect && 220 != h.Effect ? s.triggerState(p, this.owner, this.owner, this.id, o) : s.triggerStateAtOnce(p, this.owner, this.owner, this.id, o);
}
}
};
o.doDamageAndSE = function(t, e, o, i, n, r, a) {
void 0 === o && (o = 1);
void 0 === i && (i = !1);
void 0 === n && (n = null);
void 0 === r && (r = !1);
void 0 === a && (a = null);
this.logAttr();
t.friendActionState = 3;
var s = this.doDamage(t, e, o, i, n, r);
if (3 == e.get("Trigger")) {
a || (a = t);
this.triggerBuff(e, a, r);
}
return s;
};
o.hasDmg = function(t) {
return !!this.forceDmg || 0 == t.get("NoHurt");
};
o.doDamage = function(e, o, i, r, a, s) {
void 0 === a && (a = null);
void 0 === s && (s = !1);
var h = {
dmg: 0
};
if (this.hasDmg(o)) {
var u = e.toaParriers[this.get("Type")];
if (u) for (var f = 0; f < u.length; ++f) if (u[f].resist()) return 0;
var d = this.owner.battleSystem, g = this.calculateDmg(e, o, i, r);
a && (g = a(g, e));
e.roguePvpDmg && (g = g * n.getConst("539") * .01);
g = Math.floor(g);
p.debug && console.log("final Damage>>>>>>" + g, this.id);
if (this.get("Type1") < 3) {
if (e.normAtkFnDmgBonus1) {
g *= 1 + .01 * e.normAtkFnDmgBonus1;
p.debug && console.log("受到普通攻击伤害增加：" + e.normAtkFnDmgBonus1 + "伤害：" + g);
}
if (this.owner.normAtkFnDmgBonus2) {
g *= 1 + .01 * this.owner.normAtkFnDmgBonus2;
p.debug && console.log("自身普通攻击伤害增加：" + this.owner.normAtkFnDmgBonus2 + "伤害：" + g);
}
} else {
if (e.uniqueAtkFnDmgBonus) {
g *= 1 + .01 * e.uniqueAtkFnDmgBonus;
p.debug && console.log("受到绝招攻击伤害增加：" + e.uniqueAtkFnDmgBonus + "伤害：" + g);
}
if (this.owner.uniqueAtkFnDmgBonus1) {
g *= 1 + .01 * this.owner.uniqueAtkFnDmgBonus1;
p.debug && console.log("自身绝招攻击伤害增加：" + this.owner.uniqueAtkFnDmgBonus1 + "伤害：" + g);
}
}
h.dmg = this.overlyingDmg(g, e, o);
this.owner.tempDmg = h.dmg;
if (this.get("Iscloseatk")) {
var m = Math.floor(g * e.getValidRetRatio() * (1 - .01 * this.owner.antiRetaRatio) * .01);
m < 0 && (m = 0);
console.log("反弹物理伤害:" + e.getValidRetRatio() + "=dmgReflect= " + m + "=antiRetaRatio=" + this.owner.antiRetaRatio);
g -= m;
console.log("反弹物理伤害:" + e.getValidRetRatio() + "=dmg=" + g + "=dmgReflect= " + m);
m > 0 && this.applyDamage(m, this.owner, o);
}
if (this.get("Ismagicatk")) {
var y = Math.floor(g * e.getValidMpReflectRatio() * (1 - (this.owner.mpAntiRetaRatio.hasOwnProperty(this.id) ? .01 * this.owner.mpAntiRetaRatio[this.id] : 0)) * .01);
console.log("内力反伤伤害:" + y);
y < 0 && (y = 0);
g -= y;
y > 0 && this.applyDamage(y, this.owner, o);
}
var v = e.hp.remaining;
this.applyDamage(g, e, o, h);
console.log("显示伤害: " + h.dmg);
if (s) {
var _ = v - e.hp.remaining;
_ < 0 && (_ = 0);
var S = 100 * _ / e.initialHpLimit;
e.retaliateRatio > 0 && this.get("Iscloseatk") && d.dispatchRecord({
t: l.RETALIATE,
d: [ this.owner.battleID, e.battleID ]
});
d.dispatchRecord({
t: l.SHOW_DAMAGE,
d: [ this.owner.battleID, e.battleID, this.id, S ]
});
}
if (this.get("Type") == c.FIST && 100 * d.getRand() < this.owner.fistSealCh.finalValue) {
var M = t("../../statuseffects/StatusEffectFactory").createStatusEffect(1100, this.owner, e, 0);
e.addStatusEffect(M);
}
}
return h;
};
o.overlyingDmg = function(t, e, o) {
var i = this.owner.battleSystem, r = 0, a = 29;
this.owner.hasOwnProperty("isBoss") && this.owner.isBoss && (a = n.getConst("542"));
i.hasOwnProperty("customTurn") && i.customTurn && (a = i.customTurn);
if (i.turn > a) {
r += .2 * (i.turn - a);
p.debug && console.log(this.owner.name + "超" + a + "回合打出" + t * (1 + r) + "伤害");
}
t *= 1 + r;
if (Object.keys(e.dmgHPLimitMap).length > 0) {
var s = 100;
for (var l in e.dmgHPLimitMap) s = Math.min(s, e.dmgHPLimitMap[l]);
t = Math.min(t, e.hp.finalValue * s * .01);
}
e.onDataSkillTrigger(this.owner, this.id, t);
16 != o.get("Special") && (t *= e.reduceDmgRd);
return t;
};
o.applyDamage = function(t, e, o, i) {
void 0 === i && (i = null);
var r = this.owner.battleSystem, a = 0, l = 29;
this.owner.hasOwnProperty("isBoss") && this.owner.isBoss && (l = n.getConst("542"));
r.hasOwnProperty("customTurn") && r.customTurn && (l = r.customTurn);
r.turn > l && (a += .2 * (r.turn - l));
var c = t * (1 + a);
if (Object.keys(e.dmgHPLimitMap).length > 0) {
var h = 100;
for (var u in e.dmgHPLimitMap) h = Math.min(h, e.dmgHPLimitMap[u]);
c = Math.min(c, e.hp.finalValue * h * .01);
}
p.debug && console.log(this.owner.name + "打出" + c + "伤害");
this.owner.hpVampirRate.finalValue > 0 && this.owner.heal(Math.floor(t * this.owner.hpVampirRate.finalValue * .01));
var f = c;
if (16 != o.get("Special")) {
c *= e.reduceDmgRd;
if (1 != e.reduceDmgRd) {
p.debug && console.log(this.owner.name + "打出" + c + "伤害 状态234 " + e.reduceDmgRd);
e.dmgHp234x[0] += f - c;
e.dmgHp234x[1] = !0;
p.debug && console.log("状态234 x累计伤害 " + e.dmgHp234x[0]);
}
}
if (this.owner.dealDamage(c, e, this.id, !1, i)) return Math.floor(c);
if (this.get("Iscloseatk")) {
this.owner.hpVampiricRatio.finalValue > 0 && this.owner.heal(Math.floor(t * this.owner.hpVampiricRatio.finalValue * .01));
this.owner.mpVampiricRatio.finalValue > 0 && this.owner.recoverMp(Math.floor(t * this.owner.mpVampiricRatio.finalValue * .01));
}
this.owner.skillID2VampMultiplier.hasOwnProperty(this.id) && this.owner.skillID2VampMultiplier[this.id] > 0 && this.owner.heal(Math.floor(t * this.owner.skillID2VampMultiplier[this.id] * .01));
if (s.testNs(this, o, this.owner, e, r)) {
var d = e.getSkill(e.neigongSkillID), g = this.owner.getSkill(this.owner.neigongSkillID), m = n.getConst("148"), y = (this.owner.mp.finalValue + this.owner.getSkillLv(this.owner.neigongSkillID) * m * g.get("Coefficient")) / (e.mp.finalValue + e.getSkillLv(e.neigongSkillID) * m * d.get("Coefficient"));
y < .2 && (y = .2);
y > 1 && (y = 1);
var v = t * y;
v *= 1 + .01 * this.owner.neishangEnhance.finalValue + .01 * e.neishangReceiveEnhance.finalValue;
e.applyNeishang(Math.floor(v));
}
return Math.floor(c);
};
o.testHit = function(t, e, o) {
if (this.owner.hasEffectType(260)) {
p.debug && console.log("招式ID: " + e.id + " 有260状态必中");
return !0;
}
if (this.owner.hasEffectType(274) && this.get("Type1") < 3) {
p.debug && console.log("招式ID: " + e.id + " 有274状态必中");
return !0;
}
var i = this.calHitCh(t, e, o);
p.debug && console.log("招式ID: " + e.id + " 命中：" + i);
var n = i, r = !1;
if (i < 100) {
var a = i + this.owner.hitCompensation + this.owner.fourDv;
if (a >= 100) {
n = a;
r = !0;
}
}
p.debug && console.log("招式ID: " + e.id + "命中：" + i + "补偿：" + this.owner.hitCompensation + " 4d:" + this.owner.fourDv);
p.debug && console.log("防御：" + this.owner.defense.finalValue);
if (r) {
this.owner.hitCompensation -= 100 - i;
this.owner.fourDv = 0;
this.owner.hitCompensation < 0 && (this.owner.hitCompensation = 0);
return !0;
}
var s = 100 * this.owner.battleSystem.getRand() < n;
s || (this.owner.hitCompensation += i > this.owner.compensationValue ? i : this.owner.compensationValue);
return s;
};
o.calHitCh = function(t, e, o) {
var i = this.owner.getSkill(this.owner.qingongSkillID), r = t.getSkill(t.qingongSkillID).selectFeat();
if (o) {
o.qgFeat = r.id;
o.sn = r.sn;
o.qgSkillId = t.qingongSkillID;
}
if (t.isFrozen || 3 == e.get("Special")) return 100;
var a = this.mainSkillID, s = this.owner.getSkillLv(a), l = n.getConst("1") + n.getConst("47") * Math.pow(s, n.getConst("48")), c = (this.owner.exp - t.exp) / l;
c > 50 && (c = 50);
c < -50 && (c = -50);
var h = i.get("Hit") * (1 + this.owner.getSkillLv(this.owner.qingongSkillID) / n.getConst("14")), u = r.get("AddMiss") * (1 + t.getSkillLv(t.qingongSkillID) / n.getConst("14")), f = t.shenfa.baseValue - this.owner.shenfa.baseValue;
f <= 30 ? f = 0 : f -= 30;
p.debug && console.log("技能命中加成:" + this.hitChance.finalValue);
var d = this.owner.hitChance.finalValue * (1 + (this.owner.skillHitBonusPoint.hasOwnProperty(this.id) ? this.owner.skillHitBonusPoint[this.id] : 0));
p.debug && console.log("属性命中加成:" + d);
var g = d + this.hitChance.finalValue + e.get("AddHit") + h - t.dodge.finalValue - u, m = c + f, y = this.owner.battleSystem;
return g + (y.isPvp ? m <= 50 ? m : Math.max(c, f) : m) + (this.owner.skillHitBonus.hasOwnProperty(this.id) ? this.owner.skillHitBonus[this.id] : 0) + (y.turn > 29 ? 10 * (y.turn - 29) : 0);
};
o.testCounterAttack = function(t) {
if (t.ef280Data.length > 0) {
var e = t.ef280Data;
p.debug && console.log("有280状态" + (0 == e[1] ? "会" : "不会") + "反击");
return 0 == e[1];
}
var o = s.getHbSkillID(t), i = t.getSkill(o), n = i.get("Respond") + i.counterAtkCh.finalValue + t.counterAttackBonus.finalValue;
p.debug && console.log("反击概率:" + n);
return 100 * this.owner.battleSystem.getRand() < n;
};
o.testParry = function(t, e) {
if (t.ef280Data.length > 0) {
var o = t.ef280Data;
p.debug && console.log("招式ID: " + e.id + " 有280状态" + (0 == o[0] ? "会" : "不会") + "招架");
return 0 == o[0];
}
if (this.owner.hasEffectType(260)) {
p.debug && console.log("招式ID: " + e.id + " 有260状态必中不会招架");
return !1;
}
if (this.owner.hasEffectType(274) && this.get("Type1") < 3) {
p.debug && console.log("招式ID: " + e.id + " 有274状态必中不会招架");
return !1;
}
if (this.owner.hasEffectType(258)) {
p.debug && console.log("有258状态不会招架");
return !1;
}
var i = e.get("Special");
if ((0 == this.owner.ef290State.length || this.owner.ef290State.length > 0 && 0 == this.owner.ef290State[1]) && t.specialTestParrySkillID[this.owner.battleID]) {
p.debug && console.log("176状态类型特殊招架: " + t.specialTestParrySkillID[this.owner.battleID]);
return !0;
}
if (t.isFrozen || 3 == i || 4 == i) return !1;
var r = s.getHbSkillID(t), a = t.getSkill(r);
if (!t.fistParrWp && a.get("Type") == c.FIST && this.get("Type") != c.FIST) return !1;
var l = (t.strength.finalValue - this.owner.strength.finalValue) / n.getConst("2");
l > 10 && (l = 10);
l < -10 && (l = -10);
p.debug && console.log("技能破招属性加成：" + this.owner.pozhao.finalValue);
var h = this.owner.pozhao.finalValue + (this.owner.skillPoZhaoBonus.hasOwnProperty(this.id) ? this.owner.skillPoZhaoBonus[this.id] : 0);
p.debug && console.log("破招属性加成：" + h);
var u = l + a.get("Hold") + t.parryCh.finalValue - e.get("HoldRes") - h - this.pozhaoBonus.finalValue;
p.debug && console.log("招架：" + u);
return 100 * this.owner.battleSystem.getRand() < u;
};
o.hasSpell = function() {
return !1;
};
o.getFirstFeat = function() {
return this.getFeat(this.availableFeatIDs[0]);
};
o.selectFeatTest = function(t) {
return this.customFeatSelect ? this.customFeatSelect() : this.selectFeatAlgorithmTest(t);
};
o.selectFeatAlgorithmTest = function() {
if (1 === this.availableFeatIDs.length) return this.getFeat(this.availableFeatIDs[0]);
for (var t = 0, e = 1; e < this.availableFeatIDs.length; ++e) t += this.getFeat(this.availableFeatIDs[e]).chance;
var o = this.getFeat(this.availableFeatIDs[0]), i = o.chance * (1 - .01 * this.owner.featChAttr.finalValue);
2 == this._skCfg.Type && (i = o.chance);
for (var n = [ i ], r = 1; r < this.availableFeatIDs.length; ++r) {
var a = this.getFeat(this.availableFeatIDs[r]).chance;
2 != this._skCfg.Type && (a *= 1 + .01 * this.owner.featChAttr.finalValue * o.chance / t);
n.push(a);
}
for (var s = 0, l = 0; l < n.length; ++l) s += n[l];
for (var c = this.owner.battleSystem.testRand() * s, p = 0, h = 0; h < n.length; ++h) if (c < (p += n[h])) return this.getFeat(this.availableFeatIDs[h]);
};
o.testDmg = function(t) {
var e = this.selectFeatTest(t);
if (e.get("DamegePercent") <= 0) return 0;
var o = this.getLv4DmgCal(t), i = o / e.get("LevelupNum"), r = 0;
if (1 == e.get("SpecialLogic")) {
r += e.get("Damege") * o * Math.log(o) / e.get("LevelupNum");
r *= 1 + (t.dmgMod2SkillSpecialLogic.hasOwnProperty(this.id) ? .01 * t.dmgMod2SkillSpecialLogic[this.id] : 0);
p.debug && console.log("技能固定总伤害：" + r);
return r;
}
if (e.get("DamegePercent") > 0) {
r = this.owner.attack.finalValue * e.get("AtkCor") * this.atkCor.decimalFinalValue * .01;
for (var a = [], s = 1; s <= 3; ++s) {
var l = "Attribute" + s + "AddDamege", c = e.get(l);
a.push(c);
}
for (var h = 0; h < this.addDamagesExtra.length; ++h) a.push(this.addDamagesExtra[h]);
for (var u = 0; u < a.length; ++u) {
var f = a[u];
if (f.length > 0) if (1 == f.length) r += f[0]; else {
var d = f[0], g = f[1];
r += 16 == d ? this.owner.appearanceScore() * g * .001 : 17 == d ? this.owner.evilness * g * .001 : 11 == d ? this.owner.luckValue * g * .001 : 6 == d ? Math.floor(this.owner.id2AttributeDic[d].getBasicValue() * g * .001 * (1 + this.owner.getCurAutoValue())) : this.owner.id2AttributeDic[d].getBasicValue() * g * .001;
}
}
r *= .01 * e.get("DamegePercent") + i;
}
if (p.debug) {
console.log("技能总伤害：" + (r + e.get("Damege") * (1 + i)));
console.log("实时防御：" + t.defense.finalValue);
console.log("敌方内力／系数：" + t.mp.finalValue / n.getConst("6"));
}
r += e.get("Damege") * (1 + i) - t.mp.finalValue / n.getConst("6");
this.owner.battleSystem.resetTestRand();
return r;
};
i(e, [ {
key: "mustHit",
get: function() {
return this._mustHit;
}
}, {
key: "cd",
get: function() {
var t = this.get("CD") + this.cdBonus.finalValue;
return t < 0 ? 0 : t;
}
}, {
key: "mpCost",
get: function() {
var t = Math.floor((this.get("Cost") + this.mpBonus.finalValue) * (1 - .01 * this.owner.uMpCostRd.decimalFinalValue));
if (this.forceMpCost > 0) {
(t = Math.floor(this.forceMpCost * (1 - .01 * this.owner.uMpCostRd.decimalFinalValue))) < 0 && (t = 0);
return Math.floor(t / (1 + this.owner.getCurAutoValue()));
}
(t = Math.floor(t / (1 + this.owner.getCurAutoValue()))) < 0 && (t = 0);
switch (this.id) {
case 1043:
case 1044:
var e = this.owner.getStateByEffectID(1095);
e && (t = Math.floor(t * (1 - .2 * e.numOverlap) + .5));
break;

case 1483:
var o = this.owner.getStateByEffectID(1374), i = this.owner.getStateByEffectID(1095), n = o ? o.numOverlap : 0, r = i ? i.numOverlap : 0, a = Math.max(n, r);
a && (t = Math.floor(t * (1 - .2 * a) + .5));
break;

case 1406:
var s = this.owner.getStateByEffectID(1283);
s && (t = Math.floor(t * (1 - .1 * s.numOverlap) + .5));
}
return t < 0 ? 0 : t;
}
}, {
key: "id",
get: function() {
return this._id;
}
}, {
key: "quality",
get: function() {
return this._quality;
},
set: function(t) {
var e = this;
this._quality = t;
var o = n.getItem(this._id, "skill_quality"), i = {};
if (o) {
this._qualityCfg = o[this._quality];
if (this._qualityCfg) for (var r = this._qualityCfg.Corresponding.split("|"), a = 0; a < r.length; ++a) {
var s = r[a].split(",");
2 === s.length && (i[s[0]] = parseInt(s[1]));
}
}
this.featMap && this.featMap.forEach(function(t) {
var o = e._qualityCfg;
i.hasOwnProperty(t.id) && (o = n.getItem(i[t.id], "skill_quality")[e._quality]);
t.qualityCfg = o;
});
}
}, {
key: "lv",
get: function() {
return this._lv;
},
set: function(t) {
this._lv = t;
this.updateAvailableFeats();
}
} ]);
return e;
}();
e.exports = h;
cc._RF.pop();
}, {
"../../BattleUtils": "BattleUtils",
"../../ConfigMgr": "ConfigMgr",
"../../Flags": "Flags",
"../../SkillTypes": "SkillTypes",
"../../attributesystem/Attribute": "Attribute",
"../../battleinfo/RecordTypes": "RecordTypes",
"../../statuseffects/StatusEffectFactory": "StatusEffectFactory",
"./Feat": "Feat"
} ],