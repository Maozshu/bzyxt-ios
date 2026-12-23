MadUtils: [ function(t, e) {
"use strict";
cc._RF.push(e, "e53dcfUGHxBHbBNSB1Drr4U", "MadUtils");
function o(t, e) {
var o = "undefined" != typeof Symbol && t[Symbol.iterator] || t["@@iterator"];
if (o) return (o = o.call(t)).next.bind(o);
if (Array.isArray(t) || (o = i(t)) || e && t && "number" == typeof t.length) {
o && (t = o);
var n = 0;
return function() {
return n >= t.length ? {
done: !0
} : {
done: !1,
value: t[n++]
};
};
}
throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.");
}
function i(t, e) {
if (t) {
if ("string" == typeof t) return n(t, e);
var o = Object.prototype.toString.call(t).slice(8, -1);
"Object" === o && t.constructor && (o = t.constructor.name);
return "Map" === o || "Set" === o ? Array.from(t) : "Arguments" === o || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(o) ? n(t, e) : void 0;
}
}
function n(t, e) {
(null == e || e > t.length) && (e = t.length);
for (var o = 0, i = new Array(e); o < e; o++) i[o] = t[o];
return i;
}
var r = t("../battlesystem/attributesystem/FinalBonus"), a = t("../battlesystem/attributesystem/RawBonus"), s = t("../battlesystem/Equipment"), l = t("../battlesystem/EquipmentType"), c = t("../battlesystem/ItemUtils"), p = t("../battlesystem/skillsystem/spells/SpellGroup"), h = t("../battlesystem/PlayerBattleEntity"), u = t("../battlesystem/SkillTypes"), f = t("../gameconfigs/CFMgr"), d = t("../gameconfigs/LangMgr"), g = t("../battlesystem/statuseffects/StatusEffectFactory"), m = t("../battlesystem/utils/WeaponTypes"), y = f;
e.exports = {
AttrLv2Calculate: function(t, e, o, i, n, r, a, s) {
var l = n;
if (a) {
var c = 0, p = r, h = f.getConstByID("36");
p > h && (p = h);
p >= 13 && (c = a[p.toString()]);
l += c;
}
s && (l += t * s[0] + e * s[1] + o * s[2] + i * s[3]);
return l;
},
initRivalEntity: function(t, e, o) {
t.npcID = e.NpcID;
void 0 === o && (o = e.NpcID);
t.battleID = o;
if (e.hasOwnProperty("acpLvDic")) for (var i in e.acpLvDic) t.updateAcpt(parseInt(i), e.acpLvDic[i]);
var n = f.getItem(e.AttributeType, "npc_type");
t.name = d.getText(e.NpcName);
t.display = e.ModelID.toString();
t.evilness = e.Camp ? 2 == e.Camp ? -1 : 1 : 0;
t.strength.baseValue = e.bili;
t.shenfa.baseValue = e.shenfa;
t.gengu.baseValue = e.gengu;
t.perception.baseValue = e.wuxing;
t.exp = e.exp;
t.hp.baseValue = e.HP;
t.hp.addFinalBonus(new r(0, .01 * e.HardModel[0]));
t.mp.baseValue = e.MP;
t.attack.baseValue = e.Attack;
t.hitChance.baseValue = e.Hit;
t.dodge.baseValue = e.Miss;
t.defense.baseValue = e.Defense;
t.face = e.face;
t.sex = e.sex;
t.fistCo.baseValue = e.fistCo ? e.fistCo : 0;
t.swordCo.baseValue = e.swordCo ? e.swordCo : 0;
t.bladeCo.baseValue = e.bladeCo ? e.bladeCo : 0;
t.stickCo.baseValue = e.stickCo ? e.stickCo : 0;
t.whipCo.baseValue = e.whipCo ? e.whipCo : 0;
t.hiddenWpCo.baseValue = e.hiddenCo ? e.hiddenCo : 0;
t.fdmgBonus.addFinalBonus(new r(e.HardModel[1]));
t.neishangResistance.baseValue = e.InterDamRes;
t.penetration.baseValue = e.BreakDef;
if (n) {
t.strength.addFinalBonus(new r(n.bili[0], n.bili[1]));
t.shenfa.addFinalBonus(new r(n.shenfa[0], n.shenfa[1]));
t.gengu.addFinalBonus(new r(n.gengu[0], n.gengu[1]));
t.perception.addFinalBonus(new r(n.wuxing[0], n.wuxing[1]));
t.hp.addFinalBonus(new r(n.Hp[0], n.Hp[1]));
t.mp.addFinalBonus(new r(n.Mp[0], n.Mp[1]));
t.attack.addFinalBonus(new r(n.Attack[0], n.Attack[1]));
t.hitChance.addFinalBonus(new r(n.Hit[0], n.Hit[1]));
t.dodge.addFinalBonus(new r(n.Miss[0], n.Miss[1]));
t.defense.addFinalBonus(new r(n.Defence[0], n.Defence[1]));
t.parryCh.addFinalBonus(new r(n.Hold[0], n.Hold[1]));
}
if (e.Equip.length > 0) for (var a = 0; a < e.Equip.length; ++a) {
var c = f.getItem(e.Equip[a], "item"), h = {
id: e.Equip[a],
type: 1,
itemID: e.Equip[a]
};
t.putOnEquipment(new s(h), c.EquipType);
}
var g = this.getSkillGraspData(e);
for (var m in e.skillID2Level) {
var v = g[m] ? g[m].rare : 0;
t.setSkill(parseInt(m), e.skillID2Level[m], v);
}
if (e.AI) {
t.ais = e.AI;
for (a = 0; a < t.ais.length; ++a) {
var _ = f.getItem(t.ais[a], "ai");
_ && 1 == _.event && t.setSkill(_.data2, 1);
}
}
if (e.excess && "0" != e.excess) {
var S = e.excess.split("|");
for (a = 0; a < S.length; ++a) {
var M = S[a].split(","), I = parseInt(M[1]);
t.setSkill(I, parseInt(M[2]));
t.setEquippedSkill([ M[0] ], I);
}
var E = t.getSkillBySkType(u.FIST);
E && (e.fistSkill = [ E, t.getSkillLv(E) ]);
}
t.findSkillParents();
var T = f.getItem(e.jineng[0], "skill");
t.setEquippedSkill(T.Type, e.jineng[0]);
t.setEquippedSkill(u.QINGONG, e.qinggong[0]);
t.setEquippedSkill(u.NEIGONG, e.neigong[0]);
T.Type !== u.FIST && t.setEquippedSkill(u.FIST, e.fistSkill[0]);
if (e.Weapon) {
c = {
id: e.Weapon,
type: 1,
itemID: e.Weapon
};
t.putOnEquipment(new s(c), l.WEAPON);
}
for (var b in g) {
var C = g[b].slot, A = t.getSkill(b);
if (A) {
C.sort(function(t, e) {
var o = y.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = y.getItem(e, "skill_Trick")).type ? 1 : 0;
});
for (var k = 0; k < C.length; ++k) {
var N = new p();
N.id = C[k];
A.addSpellGroup(N);
}
t.isSkillEquipped(b) && (A.enabled = !0);
}
}
this.addRogueItem(t, e);
t.updateUltimateSkills();
t.hp.init();
t.mp.init();
t.initialHpLimit = t.hp.limit;
t.initialHp = t.hp.remaining;
t.age.baseValue = 0;
},
getSkillGraspData: function(t) {
var e = {}, o = {}, i = function(t) {
for (var e = 0; e < t.length; e++) {
var i = f.getItem(t[e], "skill_Trick"), n = i.Trick_des_group;
if (o.hasOwnProperty(n)) {
if (i.Trick_quality > o.q) {
o[n].id = t[e];
o[n].q = i.Trick_quality;
o[n].c = i;
}
} else o[n] = {
id: t[e],
q: i.Trick_quality,
c: i
};
}
};
t.hasOwnProperty("jineng_trick") && t.jineng_trick.length > 0 && i(t.jineng_trick);
t.hasOwnProperty("excess_trick") && t.excess_trick.length > 0 && i(t.excess_trick);
for (var n in o) {
var r = o[n].c.Trick_use_skill;
if (e.hasOwnProperty(r)) {
(t = e[r]).rare < 3 && (t.rare += 1);
t.slot.push(o[n].id);
} else e[r] = {
rare: 1,
slot: [ o[n].id ]
};
}
return e;
},
createPlayerBattleEntity: function(t) {
var e = new h();
t.hasOwnProperty("pvpType") && (e.pvpType = t.pvpType);
t.hasOwnProperty("sceneType") && (e.sceneType = t.sceneType);
t.aiSetData && (e.customAIs = t.aiSetData);
t.auto && (e.auto = t.auto);
t.aiType && (e.aiType = t.aiType);
e.battleID = t.roleID;
t.hasOwnProperty("getargetType") && (e.getargetType = t.getargetType);
e.baseStrength = t.baseArmStrong;
e.baseShenfa = t.baseShenFa;
e.baseGengu = t.baseBone;
e.basePerception = t.baseUnderstanding;
e.perception.baseValue = t.understanding;
e.numJindan = t.youngTimes;
e.coins = t.coins;
e.crystalDic = c.parseCrystalData(t.gemData);
for (var o in t.equipments) {
var i = t.equipments[o];
if (i) {
var n = null, a = t.equips[i];
a ? n = c.parseEq(i, a) : t.tempEquips && t.tempEquips[i] && (n = c.parseEq(i, t.tempEquips[i]));
if (n) {
var l = t.inherit && t.inherit.hasOwnProperty(i) ? t.inherit[i][0] : 0;
e.putOnEquipment(new s(n, l), parseInt(o));
n.hasOwnProperty("weaponSkinId") && n.weaponSkinId && (e.weaponskinId = n.weaponSkinId);
}
}
}
var f = 0;
for (var d in t.skillMap) {
var m = parseInt(d), v = t.skillMap[d][0], _ = t.skillGraspData && t.skillGraspData[m] ? t.skillGraspData[m].rare : 0;
e.setSkill(m, v, _);
var S = y.getItem(m, "skill");
2 == S.Type1 && S.Type == u.NEIGONG && v > f && (f = v);
}
var M = f * y.getConst("33");
e.mpTrainedBonus.baseValue = Math.min(t.mpTrained, M);
e.totalGameTime.gameTime = t.totalGameTime;
y.getItem(t.WeapToSkill[u.FIST], "skill").Type == u.FIST ? e.fistSkillEquipped = t.WeapToSkill[u.FIST] : e.fistSkillEquipped = 1;
e.attackSkillEquipped = t.WeapToSkill[e.skillTypeEquipped];
y.getItem(t.WeapToSkill[u.QINGONG], "skill").Type == u.QINGONG ? e.qingongSkillID = t.WeapToSkill[u.QINGONG] : e.qingongSkillID = 7;
y.getItem(t.WeapToSkill[u.NEIGONG], "skill").Type == u.NEIGONG ? e.neigongSkillID = t.WeapToSkill[u.NEIGONG] : e.neigongSkillID = 8;
e.sex = t.sexId;
e.school = t.school;
v = e.getSkillLv(1);
e.strength.baseValue = t.armStrong;
e.strength.basicSkillLv = v > 600 ? 600 : v;
v = e.getSkillLv(7);
e.shenfa.baseValue = t.shenFa;
e.shenfa.basicSkillLv = v > 600 ? 600 : v;
v = e.getSkillLv(8);
e.gengu.baseValue = t.bone;
e.gengu.basicSkillLv = v > 600 ? 600 : v;
v = e.getSkillLv(9);
e.perception.basicSkillLv = v > 600 ? 600 : v;
e.appearBase = t.appearBase;
e.exp = t.exp;
e.evilness = t.evilness;
e.hp.baseValue = t.hpBase;
e.mp.baseValue = t.mpBase;
e.hitChance.baseValue = t.hitChBase;
e.dodge.baseValue = t.dodgeBase;
e.attack.baseValue = t.atkBase;
e.defense.baseValue = t.defenseBase;
e.escapeCh.baseValue = t.escapeChBase;
e.luck = t.luckBase;
e.luckV.addFinalBonus(new r(e.luck));
e.neishangResistance.baseValue = t.nsResistBase;
e.numDeaths = t.numDeaths;
e.numStuffed = t.numStuffed;
t.power && t.power > 0 ? e.power = t.power : e.power = 10;
e.isEquipSkillFdcf = 1800 == t.WeapToSkill[e.skillTypeEquipped];
for (var d in t.WeapToSkill) e.setEquippedSkill(d, t.WeapToSkill[d]);
if (t.itemSkill) {
for (var I = 0; I < t.itemSkill.length; ++I) e.setSkill(t.itemSkill[I], 1, 0, !0);
e.itemSkills = t.itemSkill;
}
if (t.gemData) for (var E in t.gemData) {
var T = t.gemData[E];
if (T[2]) {
e.setSkill(T[2], 1, 0, !0);
e.gemSkill.push(T[2]);
}
}
if (t.hasOwnProperty("addAtt")) {
e.strength.baseValue += t.addAtt[0];
e.shenfa.baseValue += t.addAtt[1];
e.gengu.baseValue += t.addAtt[2];
e.perception.baseValue += t.addAtt[3];
}
if (t.hasOwnProperty("veinObj")) {
var b = t.veinObj[1];
for (var d in b) e.updateAcpt(d, b[d]);
}
if (t.hasOwnProperty("buffArr")) {
for (I = 0; I < t.buffArr.length; ++I) {
var C = g.createStatusEffect(t.buffArr[I], e, e, 0);
e.addStatusAtOnce(C);
}
e.buffArr = t.buffArr;
}
e.findSkillParents();
for (var A in t.skillGraspData) {
var k = t.skillGraspData[A].slot, N = e.getSkill(A);
if (N) {
k.sort(function(t, e) {
var o = y.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = y.getItem(e, "skill_Trick")).type ? 1 : 0;
});
for (var R = 0; R < k.length; ++R) {
var D = new p();
D.id = k[R];
N.addSpellGroup(D);
}
e.isSkillEquipped(A) && (N.enabled = !0);
}
}
e.setTitle(t.equipTitle);
if (t.hasOwnProperty("buffs")) for (var P = 0; P < t.buffs.length; P++) e.initBuffs.push(t.buffs[P]);
this.addRogueItem(e, t);
t.hasOwnProperty("weapToSkinData") && (e.weapToSkinData = t.weapToSkinData);
e.fashionEffect = 0;
t.hasOwnProperty("fashionEffect") && (e.fashionEffect = t.fashionEffect);
e.wId = 0;
t.hasOwnProperty("wId") && (e.wId = t.wId);
t.hasOwnProperty("titivateObj") && t.titivateObj && t.titivateObj.hasOwnProperty(5) && t.titivateObj[5] > 0 && (e.makeUpID = t.titivateObj[5]);
this.setPartnerSkill(e, t);
e.updateUltimateSkills();
t.hasOwnProperty("rogueHpLimit") ? e.hp.limit = t.rogueHpLimit : e.hp.limit = t.hpLimit;
t.hasOwnProperty("rogueHp") ? e.hp.remaining = t.rogueHp : e.hp.remaining = t.hpRemaining;
t.hasOwnProperty("rogueMp") ? e.mp.remaining = t.rogueMp : e.mp.remaining = t.mpRemaining;
e.initialHp = e.hp.remaining;
e.initialHpLimit = e.hp.limit;
e.name = decodeURI(t.userName);
e.hp.limit < 1 && (e.hp.limit = 1);
e.hp.remaining <= 0 && (e.hp.remaining = 1);
e.degreeLv = t.degreeLv;
if (t.aiSetData && e.spell93Data.length) for (var O = e.getCurrentUltimateSkills(), B = 0; B < e.customAIs.length; B++) {
var w = e.customAIs[B];
if (w && w.a) {
var L = w.a;
1 == L[0] && O.indexOf(L[1]) < 0 && (2555 == L[1] ? L[1] = e.spell93Data[0] : 2566 == L[1] && (L[1] = e.spell93Data[0]));
}
}
return e;
},
skillEquipped: function(t, e) {
return e.attackSkillEquipped == t || e.qingongSkillID == t || e.neigongSkillID == t;
},
parsePlayerData: function(t) {
var e = t;
t.userAccount = e.baseValueAy[0];
t.userName = e.baseValueAy[1];
t.birthPlaceId = e.baseValueAy[2];
t.sexId = e.baseValueAy[3];
t.birthIdId = e.baseValueAy[4];
t.appearId = e.baseValueAy[5];
t.talentId = e.baseValueAy[6];
t.armStrong = e.baseValueAy[7];
t.shenFa = e.baseValueAy[8];
t.bone = e.baseValueAy[9];
t.understanding = e.baseValueAy[10];
t.hpBase = e.baseValueAy[11];
t.mpBase = e.baseValueAy[12];
t.hitChBase = e.baseValueAy[13];
t.dodgeBase = e.baseValueAy[14];
t.atkBase = e.baseValueAy[15];
t.defenseBase = e.baseValueAy[16];
t.luckBase = e.baseValueAy[17];
t.exp = e.baseValueAy[18];
t.escapeChBase = e.baseValueAy[19];
t.ageBase = e.baseValueAy[20];
t.appearBase = e.baseValueAy[21];
t.evilness = e.baseValueAy[22];
t.school = e.baseValueAy[23];
t.hungerBase = e.baseValueAy[24];
t.thirstBase = e.baseValueAy[25];
t.nsResistBase = e.baseValueAy[26];
t.hpRemaining = e.baseValueAy[27];
t.hpLimit = e.baseValueAy[28];
t.mpRemaining = e.baseValueAy[29];
t.thirstRemaining = e.baseValueAy[30];
t.hungerRemaining = e.baseValueAy[31];
t.mpTrained = e.baseValueAy[32];
t.artLevel = e.baseValueAy[33];
t.potentials = e.baseValueAy[34];
t.coins = e.baseValueAy[35];
t.totalGameTime = e.baseValueAy[36];
t.baseArmStrong = e.baseValueAy[37];
t.baseShenFa = e.baseValueAy[38];
t.baseBone = e.baseValueAy[39];
t.baseUnderstanding = e.baseValueAy[40];
t.numDeaths = e.baseValueAy[41];
t.numStuffed = e.baseValueAy[42];
t.thirst0Time = e.baseValueAy[43];
t.curSceneID = e.baseValueAy[44];
t.spawnX = e.baseValueAy[45];
t.spawnY = e.baseValueAy[46];
t.outSchool = e.baseValueAy[47];
t.degreeLv = e.baseValueAy[49] ? e.baseValueAy[49] : 0;
t.career = e.baseValueAy[50] ? e.baseValueAy[50] : 0;
delete e.baseValueAy;
},
getChushouDes: function(t) {
var e = 0, o = f.getItem(t, "item");
if (o) for (var i = 1; ;++i) {
var n = "Property" + i;
if (!o.hasOwnProperty(n) || 0 == o[n]) break;
if (9 == o[n]) {
e = o["Data" + i];
break;
}
}
return 0 == e ? d.getText(431) : e < 14 ? d.getText(432) : e < 20 ? d.getText(433) : e < 40 ? d.getText(434) : d.getText(435);
},
calAge: function(t, e) {
var o = 3 * f.getConstByID("35");
if (e <= o) return t + Math.floor(e / f.getConstByID("35"));
var i = (e - o) / f.getConstByID("55");
return t + Math.floor(3 + i);
},
appearanceScore: function(t, e, o) {
return t * f.getConstByID("17") - e * f.getConstByID("18") + o;
},
calAppearance: function(t, e, o) {
void 0 === o && (o = 0);
var i = this.appearanceScore(t, e, o), n = f.getTable("face"), r = 0;
for (var a in n) {
var s = n[a];
s.LowerLimit <= i && s.TopLimit >= i && (r = s.Score);
}
return 3 == r && o - e >= 100 ? 4 : r;
},
calBody: function(t) {
var e = f.body;
for (var o in e) {
var i = e[o];
if (i.LowerLimit <= t && i.TopLimit >= t) return i.Score;
}
return 0;
},
checkType: function(t) {
return Object.prototype.toString.call(t).slice(8, -1);
},
clone: function(t) {
var e = this;
if ("Object" === this.checkType(t)) {
var i = {};
for (var n in t) i[n] = this.clone(t[n]);
return i;
}
if ("Array" === this.checkType(t)) {
for (var r = [], a = 0, s = t.length; a < s; a++) r[a] = this.clone(t[a]);
return r;
}
if ("Function" === this.checkType(t)) return new Function("return " + t.toString()).call(this);
if ("Date" === this.checkType(t)) return new Date(t.valueOf());
if ("RegExp" === this.checkType(t)) return new RegExp(t);
if ("Map" === this.checkType(t)) {
var l = new Map();
t.forEach(function(t, o) {
l.set(o, e.clone(t));
});
return l;
}
if ("Set" === this.checkType(t)) {
for (var c, p = new Set(), h = o(t.values()); !(c = h()).done; ) {
var u = c.value;
p.add(this.clone(u));
}
return p;
}
return t;
},
addRogueItem: function(t, e) {
var o = {}, i = {};
t.talentMap = {};
if (e.hasOwnProperty("talentMap")) {
t.talentMap = e.talentMap;
for (var n in e.talentMap) {
var r = e.talentMap[n], s = y.rogueTalentMap[n];
if (s.length >= 2) if (2 == s[0]) for (var l = 0; l < r; l++) t.id2AttributeDic[s[1]] && t.id2AttributeDic[s[1]].addRawBonus(new a(Number(s[2]))); else 3 == s[0] && t.addRogueSkill(s[1], 1);
}
}
if (e.hasOwnProperty("outwitSkill")) {
t.outwitSkill = e.outwitSkill;
t.addRogueSkill(t.outwitSkill, 1);
}
if (e.hasOwnProperty("treasure")) {
t.treasure = e.treasure;
for (var c in e.treasure) if (!o.hasOwnProperty[c]) {
o[c] = c;
var p = y.getItem(c, "rogue_item");
i.hasOwnProperty(p.suit) || (i[p.suit] = 0);
i[p.suit]++;
var h = p.buff.split("|"), u = [ "0" ];
p.hasOwnProperty("eff_career") && (u = p.eff_career.split("|"));
if (h && h.length > 0) for (var f = 0; f < h.length; f++) {
if (u.length > 0 && u[f]) if (1 == u.length) {
if ("0" != (T = u[0].split(","))[0] && T.indexOf(String(e.career)) < 0 && T.indexOf("0") < 0) continue;
} else if ((T = u[f].split(",")).indexOf(String(e.career)) < 0 && T.indexOf("0") < 0) continue;
var d = h[f].split(",");
d && d.length >= 2 && (2 == d[0] ? t.id2AttributeDic[d[1]] && t.id2AttributeDic[d[1]].addRawBonus(new a(0, .01 * Number(d[2]))) : 1 == d[0] ? t.addRogueSkill(d[1], 1) : 3 == d[0] ? t.initBuffs.push(d[1]) : 6 == d[0] ? t.initDeBuffs.push(d[1]) : 11 == d[0] || 14 == d[0] ? t.treasureBuffIds[d[1]] = [ d[2], c, d[3] ] : 16 == d[0] ? t.maxNumOverlapBuffIds[d[1]] = d[2] : 20 == d[0] ? t.id2AttributeDic[d[1]] && t.id2AttributeDic[d[1]].addRawBonus(new a(Number(d[2]))) : 21 == d[0] && (t.fakePName || (t.fakePName = d[1])));
}
}
}
if (e.hasOwnProperty("rogueFloorBuffs") && (h = e.rogueFloorBuffs.split("|")) && h.length > 0) for (var g = 0; g < h.length; g++) {
var v = h[g].split(",");
v && v.length >= 2 && (2 == v[0] ? t.id2AttributeDic[v[1]].addRawBonus(new a(0, .01 * Number(v[2]))) : 3 == v[0] ? t.initBuffs.push(v[1]) : 20 == v[0] && t.id2AttributeDic[v[1]].addRawBonus(new a(Number(v[2]))));
}
for (var _ in i) {
var S = y.rogueItemSuitTypeMap[_];
S && i[_] == S.length && t.increaseRogueSuit(_);
}
if (e.hasOwnProperty("treasure")) for (var M in e.treasure) if (!o.hasOwnProperty[M]) {
o[M] = M;
var I = y.getItem(M, "rogue_item");
i.hasOwnProperty(I.suit) || (i[I.suit] = 0);
i[I.suit]++;
h = I.buff.split("|"), u = [ "0" ];
I.hasOwnProperty("eff_career") && (u = I.eff_career.split("|"));
if (h && h.length > 0) for (var E = 0; E < h.length; E++) {
if (u.length > 0 && u[E]) if (1 == u.length) {
if ("0" != (T = u[0].split(","))[0] && T.indexOf(String(e.career)) < 0 && T.indexOf("0") < 0) continue;
} else {
var T;
if ((T = u[E].split(",")).indexOf(String(e.career)) < 0 && T.indexOf("0") < 0) continue;
}
var b = h[E].split(",");
if (b && b.length >= 1 && 12 == b[0]) {
var C = [ t.fistCo, t.swordCo, t.bladeCo, t.stickCo, t.whipCo, t.hiddenWpCo ];
C.sort(function(t, e) {
return t.finalValue - e.finalValue;
});
switch (t.skillTypeEquipped) {
case m.SWORD:
t.swordCo = C[C.length - 1];
break;

case m.BLADE:
t.bladeCo = C[C.length - 1];
break;

case m.STICK:
t.stickCo = C[C.length - 1];
break;

case m.WHIP:
t.whipCo = C[C.length - 1];
break;

case m.HIDDEN_WEAPON:
t.hiddenWpCo = C[C.length - 1];
break;

default:
t.fistCo = C[C.length - 1];
}
}
}
}
},
setPartnerSkill: function(t, e) {
if (e.partnerSkillMap) for (var o in e.partnerSkillMap) {
var i = e.partnerSkillMap[o];
if (i) {
var n = y.getItem(o, "Friend");
if (1 == n.type) {
t.partnerId = o;
t.partner1Name = d.getText(n.name);
n && (t.blissGrow = n.ratio);
t.friendSkillId = i[0][0];
var r = y.getItem(t.friendSkillId, "Friend_skill");
if (r) {
t.partnerSkillId = r.skill;
t.setSkill(t.partnerSkillId, 1);
}
t.friendAIs = n.ai;
t.friendTags = n.tag;
t.friendLike = n.like;
e.happinessNum && (t.bliss = e.happinessNum);
} else if (2 == n.type) {
t.partner2Id = o;
t.partner2lv = i[2];
e.hasOwnProperty("partnerData") && (t.partnerData = e.partnerData);
}
}
}
}
};
cc._RF.pop();
}, {
"../battlesystem/Equipment": "Equipment",
"../battlesystem/EquipmentType": "EquipmentType",
"../battlesystem/ItemUtils": "ItemUtils",
"../battlesystem/PlayerBattleEntity": "PlayerBattleEntity",
"../battlesystem/SkillTypes": "SkillTypes",
"../battlesystem/attributesystem/FinalBonus": "FinalBonus",
"../battlesystem/attributesystem/RawBonus": "RawBonus",
"../battlesystem/skillsystem/spells/SpellGroup": "SpellGroup",
"../battlesystem/statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../battlesystem/utils/WeaponTypes": "WeaponTypes",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr"
} ],