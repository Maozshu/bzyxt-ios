Entity: [ function(t, e) {
"use strict";
cc._RF.push(e, "c8952UIWNhLnpHVGDbfNryE", "Entity");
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
var n = t("./SkillTypes"), r = t("./ConfigMgr"), a = t("./attributesystem/Attribute"), s = t("./attributesystem/Attributelv1"), l = t("./attributesystem/Attributelv2"), c = t("./attributesystem/AgeBonus"), p = t("./meridians/MeridianFactory"), h = t("./attributesystem/HpAttr"), u = t("./attributesystem/VolatileAttrFixLimit"), f = t("./attributesystem/RawBonus"), d = t("./attributesystem/ConsumingSpeed"), g = t("./attributesystem/HungerAttr"), m = (t("./attributesystem/AttrPicker"), 
t("./attributesystem/DharmaAttr")), y = t("./attributesystem/SDAttr"), v = t("./attributesystem/EmotionAttr"), _ = function() {
function t() {
this._power = 10;
this.sex = 0;
this.school = 0;
this.appearBase = 0;
this.exp = 0;
this.evilness = 0;
this.luck = 0;
this.isFlying = !1;
this.skillTypeEquipped = n.FIST;
this.id2AttributeDic = {};
this.age = new a(13);
this.strength = new s(this.age);
this.strength.ageRelation = r.getItem("strength", "age_attr");
this.shenfa = new s(this.age);
this.gengu = new s(this.age);
this.perception = new s(this.age);
this.hp = new h(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.hp.relation = r.getItem("hp", "Attribute_conversion").relation;
this.hp.ageRelation = r.getItem("hp", "age_attr");
this.mp = new u(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.mp.relation = r.getItem("mp", "Attribute_conversion").relation;
this.mp.ageRelation = r.getItem("mp", "age_attr");
this.mpTrainedBonus = new f();
this.mp.addRawBonus(this.mpTrainedBonus);
this.addEqMp = 0;
this.hitChance = new l(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.hitChance.relation = r.getItem("hit", "Attribute_conversion").relation;
this.hitChance.ageRelation = r.getItem("hit", "age_attr");
this.dodge = new l(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.dodge.relation = r.getItem("miss", "Attribute_conversion").relation;
this.dodge.ageRelation = r.getItem("miss", "age_attr");
this.attack = new l(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.attack.relation = r.getItem("attack", "Attribute_conversion").relation;
this.attack.ageRelation = r.getItem("attack", "age_attr");
this.defense = new l(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.defense.relation = r.getItem("defense", "Attribute_conversion").relation;
this.defense.ageRelation = r.getItem("defense", "age_attr");
this.penetration = new a();
if (r.getAttrlv1Conversion) {
this.hunger = new g(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.hunger.relation = r.getAttrlv1Conversion("hungry");
this.hunger.ageRelation = r.getAgeStat("hunger");
}
this.escapeCh = new l(this.strength, this.shenfa, this.gengu, this.perception, this.age);
this.neishangResistance = new a();
this.neishCh = new a();
this.parryCh = new a();
this.fistCo = new a();
this.swordCo = new a();
this.bladeCo = new a();
this.stickCo = new a();
this.whipCo = new a();
this.hiddenWpCo = new a();
this.poisonBuff = new a();
this.poisonResistence = new a();
this.speed = new a(170);
this.totalGameTime = new c();
this.age.addRawBonus(this.totalGameTime);
this.hungerConsumingSpeed = new d();
this.hungerConsumingSpeed.attrLv1 = this.strength;
this.hungerConsumingSpeed.attr = this.hunger;
this.counterAttackBonus = new a();
this.finalAtkBonus = new a();
this.finalDmgRd = new a();
this.fdmgBonus = new a();
this.fdmgBonusBySkillType = {};
this.uMpCostRd = new a(0);
this.qgMpCostRd = new a(0);
this.skillUpgCostRd = new a();
this.trainSpeedBonus = new a(0);
this.nerfResistCh = new a();
this.fistSealCh = new a();
this.pozhao = new a();
this.featChAttr = new a();
this.shipoAttr = new a();
this.hpHealResist = new a();
this.mpHealResist = new a();
this.finalDmgRd2 = new a();
this.resolveCh = new a();
this.dharma = new m();
this.dharma.target = this;
this.neishangEnhance = new a();
this.shipoResist = new a();
this.counterAtkDmgMultiplier = new a();
this.neishangReceiveEnhance = new a();
this.counterAtkDmgReduction = new a();
this.mustHitCh = new a();
this.hpVampirRate = new a();
this.emotion = new v();
this.luckV = new a();
this.disarmedResistance = new a();
this.id2AttributeDic[1] = this.strength;
this.id2AttributeDic[2] = this.shenfa;
this.id2AttributeDic[3] = this.gengu;
this.id2AttributeDic[4] = this.perception;
this.id2AttributeDic[5] = this.hp;
this.id2AttributeDic[6] = this.mp;
this.id2AttributeDic[7] = this.hitChance;
this.id2AttributeDic[8] = this.dodge;
this.id2AttributeDic[9] = this.attack;
this.id2AttributeDic[10] = this.defense;
this.id2AttributeDic[11] = this.luckV;
this.id2AttributeDic[12] = this.finalDmgRd;
this.id2AttributeDic[13] = this.escapeCh;
this.id2AttributeDic[14] = this.age;
this.id2AttributeDic[15] = this.speed;
this.id2AttributeDic[18] = this.neishCh;
this.id2AttributeDic[19] = this.hunger;
this.id2AttributeDic[21] = this.neishangResistance;
this.id2AttributeDic[22] = this.penetration;
this.id2AttributeDic[23] = this.parryCh;
this.id2AttributeDic[24] = this.fistCo;
this.id2AttributeDic[25] = this.swordCo;
this.id2AttributeDic[26] = this.bladeCo;
this.id2AttributeDic[27] = this.stickCo;
this.id2AttributeDic[28] = this.whipCo;
this.id2AttributeDic[29] = this.hiddenWpCo;
this.id2AttributeDic[30] = this.poisonBuff;
this.id2AttributeDic[31] = this.poisonResistence;
this.id2AttributeDic[32] = this.skillUpgCostRd;
this.id2AttributeDic[33] = this.nerfResistCh;
this.id2AttributeDic[34] = this.fistSealCh;
this.id2AttributeDic[35] = this.qgMpCostRd;
this.id2AttributeDic[36] = this.trainSpeedBonus;
this.id2AttributeDic[37] = this.counterAttackBonus;
this.id2AttributeDic[38] = this.fdmgBonus;
this.id2AttributeDic[39] = this.pozhao;
this.id2AttributeDic[40] = this.featChAttr;
this.id2AttributeDic[44] = this.resolveCh;
this.id2AttributeDic[45] = this.dharma;
this.id2AttributeDic[47] = this.neishangEnhance;
this.id2AttributeDic[48] = this.shipoAttr;
this.id2AttributeDic[49] = this.finalDmgRd2;
this.id2AttributeDic[50] = this.shipoResist;
this.id2AttributeDic[51] = this.counterAtkDmgMultiplier;
this.id2AttributeDic[52] = this.neishangReceiveEnhance;
this.id2AttributeDic[53] = this.counterAtkDmgReduction;
this.id2AttributeDic[54] = this.mustHitCh;
this.id2AttributeDic[55] = this.hpVampirRate;
this.id2AttributeDic[56] = this.emotion;
this.id2AttributeDic[57] = this.disarmedResistance;
this.skillID2Level = {};
this.skills = {};
this.skillLvBonusDic = {};
this.skillHitBonus = {};
this.skillHitBonusPoint = {};
this.skillPoZhaoBonus = {};
this.acupointDic = {};
this.numJindan = 0;
this.coins = 0;
this.sd = new y(0);
this.serverHp = 0;
this.serverHpLimt = 0;
this.SDRemaining = 0;
this.mpCost = 0;
this.wId = 0;
this.getargetType = 0;
this.sceneType = 0;
this.weaponskinId = 0;
this.partnerId = 0;
this.friendSkillId = 0;
this.partnerSkillId = 0;
this.bliss = 0;
this.blissGrow = 0;
this.partner2Id = 0;
this.makeUpID = 0;
this.friendAIs = [];
this.partner2lv = 0;
this.friendType3Skills = [];
this.friendTags = [];
this.friendLike = "";
this.addprobability = 0;
this._switchCD = 0;
this.constSwitchCD = 0;
this.frequency = 0;
this.constFight_round = 0;
this.fight_round = 0;
}
var e = t.prototype;
e.getDmgBonusBySkType = function(t) {
return this.fdmgBonusBySkillType.hasOwnProperty(t) ? this.fdmgBonusBySkillType[t] : 0;
};
e.increaseDmgBonusByType = function(t, e) {
this.fdmgBonusBySkillType.hasOwnProperty(t) || (this.fdmgBonusBySkillType[t] = 0);
this.fdmgBonusBySkillType[t] += e;
};
e.decreaseDmgBonusByType = function(t, e) {
this.fdmgBonusBySkillType.hasOwnProperty(t) && (this.fdmgBonusBySkillType[t] -= e);
0 === this.fdmgBonusBySkillType[t] && delete this.fdmgBonusBySkillType[t];
};
e.getDisplayAge = function() {
return this.age.finalValue - this.numJindan;
};
e.getSkillLv = function(t) {
if (this.skillID2Level.hasOwnProperty(t)) {
var e = this.skillID2Level[t];
e > 600 && (e = 600);
return e + this.getSkillLvBonus(t);
}
return 0;
};
e.getMaxBasicSkLv = function() {
for (var t = 0, e = 1; e <= 8; ++e) {
var o = this.skillID2Level[e];
o > t && (t = o);
}
t > 600 && (t = 600);
return t;
};
e.getSkillLvBonus = function(t) {
return this.skillLvBonusDic.hasOwnProperty(t) ? this.skillLvBonusDic[t] : 0;
};
e.getWpCoBySkillType = function(t) {
var e = null;
switch (t) {
case n.BLADE:
e = this.bladeCo;
break;

case n.SWORD:
e = this.swordCo;
break;

case n.STICK:
e = this.stickCo;
break;

case n.WHIP:
e = this.whipCo;
break;

case n.HIDDEN_WEAPON:
e = this.hiddenWpCo;
break;

case n.FIST:
e = this.fistCo;
}
return e;
};
e.updateAcpt = function(t, e) {
if (this.acupointDic.hasOwnProperty(t)) this.acupointDic[t].updateLv(e); else {
var o = p.createAcpt(t, e);
if (o) {
o.apply(this);
this.acupointDic[o.id] = o;
}
}
};
e.removeAcupoint = function(t) {
this.acupointDic[t].dispose(this);
delete this.acupointDic[t];
};
e.removeAllAcupoints = function() {
this.acupointDic = {};
};
i(t, [ {
key: "isGrownUp",
get: function() {
return this.age.finalValue >= 16;
}
}, {
key: "power",
get: function() {
return this._power;
},
set: function(t) {
var e = r.getItem(t, "fight_power");
this.fdmgBonus.baseValue = -100 + e.hurt;
this.finalDmgRd.baseValue = e.immune;
this._power = t;
}
}, {
key: "luckValue",
get: function() {
return this.luckV.finalValue > 0 ? this.luckV.finalValue : this.luck;
}
} ]);
return t;
}();
e.exports = _;
cc._RF.pop();
}, {
"./ConfigMgr": "ConfigMgr",
"./SkillTypes": "SkillTypes",
"./attributesystem/AgeBonus": "AgeBonus",
"./attributesystem/AttrPicker": "AttrPicker",
"./attributesystem/Attribute": "Attribute",
"./attributesystem/Attributelv1": "Attributelv1",
"./attributesystem/Attributelv2": "Attributelv2",
"./attributesystem/ConsumingSpeed": "ConsumingSpeed",
"./attributesystem/DharmaAttr": "DharmaAttr",
"./attributesystem/EmotionAttr": "EmotionAttr",
"./attributesystem/HpAttr": "HpAttr",
"./attributesystem/HungerAttr": "HungerAttr",
"./attributesystem/RawBonus": "RawBonus",
"./attributesystem/SDAttr": "SDAttr",
"./attributesystem/VolatileAttrFixLimit": "VolatileAttrFixLimit",
"./meridians/MeridianFactory": "MeridianFactory"
} ],