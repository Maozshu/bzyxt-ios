MadUtilsTS: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d4f52qqGMNJaJKwI8J7o+cE", "MadUtilsTS");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.MadUtilsTS = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../gameconfigs/GlobalData"), a = t("../battlesystem/EquipmentType"), s = t("../battlesystem/SkillTypes"), l = t("../battlesystem/utils/WeaponTypes"), c = t("./SkillUtils"), p = t("../models/SkillTable"), h = t("../models/RumorModel"), u = t("../models/NpcDeadModel"), f = t("../models/vos/PlayerInfo"), d = t("../models/SchoolSquareModel"), g = t("../models/vos/RoleBaseInfo"), m = t("../mgrs/GSceneMgr"), y = t("../models/UserModel"), v = t("../models/RoleOtherInfo"), _ = t("../battlesystem/PlayerBattleEntity"), S = t("./MadUtils"), M = t("../battlesystem/statuseffects/StatusEffectFactory"), I = t("../battlesystem/attributesystem/RawBonus"), E = function() {
function t() {
this.seed = 5;
}
t.prototype.createRandomNpcData = function(t, e, o) {
void 0 === e && (e = !1);
void 0 === o && (o = 0);
void 0 === e && (e = !1);
var r = i.getItem(t, "npc"), a = f.playerInfo.entity, s = Math.floor(.25 * (a.strength.finalValue + a.shenfa.finalValue + a.gengu.finalValue + a.perception.finalValue) + .5), l = p.SkillTable.minSkillLevel(r.Type), c = {};
c.NpcID = Number(t);
c.ModelID = r.ModelID;
c.NpcName = n.getText(r.NpcName);
c.Type = r.Type;
c.AttributeType = Math.floor(1 + 7 * Math.random());
c.Description = r.Description;
c.Dialog = r.Dialog;
c.AI = r.AI;
c.Age = r.Age;
c.face = r.face;
c.sex = r.sex;
c.exp = a.exp;
c.bili = 1.4 * s;
c.shenfa = s;
c.gengu = s;
c.wuxing = s;
c.HardModel = r.HardModel;
c.fistCo = c.swordCo = c.bladeCo = c.stickCo = c.whipCo = c.hiddenCo = 0;
var h;
h = l <= 60 ? .5 : l <= 99 ? .5 + .3 * Math.random() : l <= 199 ? .5 + .5 * Math.random() : .6 + .4 * Math.random();
c.HP = (a.hp.finalValue - a.hp.getLv1Conversion()) * h;
c.MP = (a.mp.finalValue - a.mp.getLv1Conversion()) * h;
c.Attack = (a.attack.finalValue - a.attack.getLv1Conversion()) * h;
c.Hit = (a.hitChance.finalValue - a.hitChance.getLv1Conversion()) * h;
c.Miss = (a.dodge.finalValue - a.dodge.getLv1Conversion()) * h - (e ? 0 : s);
c.Defense = (a.defense.finalValue - a.defense.getLv1Conversion()) * h;
c.InterDamRes = a.neishangResistance.finalValue * h;
c.BreakDef = a.penetration.finalValue * h;
var u = 0, d = i.getTable("skill_random");
for (var g in d) ++u;
var m = Math.floor(1 + Math.random() * u), y = i.getItem(m, "skill_random"), v = 0 == y.Skill3 ? 2 : 3, _ = Math.floor(1 + v * Math.random());
c.Equip = [];
c.Weapon = y["Weapon" + _];
c.jineng = [ y["Skill" + _], l ];
c.qinggong = [ y.Common[2], l ];
c.neigong = [ y.Common[1], l ];
c.fistSkill = [ y.Common[0], l ];
c.isRmd = !0;
return c;
};
t.prototype.getNpcSkLvDic = function(t) {
var e = {};
e[t.jineng[0]] = this.clampSkillLv(t.jineng[1]);
e[t.qinggong[0]] = this.clampSkillLv(t.qinggong[1]);
t.fistSkill || (t.fistSkill = [ 1, t.jineng[1] ]);
e[t.fistSkill[0]] = this.clampSkillLv(t.fistSkill[1]);
e[t.neigong[0]] = this.clampSkillLv(t.neigong[1]);
for (var o = 1; o <= 6; ++o) e[o] = this.clampSkillLv(t.fistSkill[1]);
var n = i.getItem(t.jineng[0], "skill").BigSkill;
for (o = 0; o < n.length; ++o) {
var r = n[o];
c.SkillUtils.checkNpcUsAvb(r, e) && (e[r] = 1);
}
var a = i.getItem(t.fistSkill[0], "skill").BigSkill;
for (o = 0; o < a.length; ++o) {
var s = a[o];
c.SkillUtils.checkNpcUsAvb(s, e) && (e[s] = 1);
}
var l = i.getItem(t.qinggong[0], "skill").BigSkill;
for (o = 0; o < l.length; ++o) {
var p = l[o];
c.SkillUtils.checkNpcUsAvb(p, e) && (e[p] = 1);
}
var h = i.getItem(t.neigong[0], "skill").BigSkill;
for (o = 0; o < h.length; ++o) {
var u = h[o];
c.SkillUtils.checkNpcUsAvb(u, e) && (e[u] = 1);
}
if (t.excess && "0" != t.excess) {
var f = t.excess.split("|");
for (o = 0; o < f.length; ++o) {
var d = f[o].split(",");
e[d[1]] = this.clampSkillLv(parseInt(d[2]));
var g = i.getItem(d[1], "skill").BigSkill;
for (o = 0; o < g.length; ++o) {
r = g[o];
c.SkillUtils.checkNpcUsAvb(r, e) && (e[r] = 1);
}
}
}
return e;
};
t.prototype.clampSkillLv = function(t) {
return t > r.topSkillLevel ? r.topSkillLevel : t;
};
t.prototype.getAppearanceLv = function(t) {
var e = i.getTable("face")[t.getAppearance()];
return Number(e.face);
};
t.prototype.getFaceStr = function(t) {
var e = this.getAppearanceLv(t), o = t.sex, n = "f", r = t.getDisplayAge(), a = t.getSkillLv(1124);
if (a > 0) {
var s = i.getItem(a, "level_sever");
s && s.hasOwnProperty("hanyugong") && (r = Math.min(parseInt(s.hanyugong), r));
}
r >= 40 && r < 60 ? n = "fm" : r >= 60 && (n = "fo");
return t.makeUpID > 0 ? "face_f14006_0" : "face_" + n + e + "_" + o;
};
t.prototype.getHeadStr = function(t) {
var e = "tou_normal", o = i.getItem(t.getBodyType(), "body");
1 == o.head ? e = "tou_fat" : 5 == o.head && (e = "tou_thin");
t.makeUpID > 0 && (e = "tou_" + t.makeUpID);
return e;
};
t.prototype.getHairID = function(t) {
var e = t.getEquipment(a.FAKE_HAIR);
if (e) {
var o = i.getItem(e.getDisplayID(), "item");
if (o.equip) return Number(o.equip);
}
var n = i.getItem(t.school + 1, "schooluniform");
return n ? Number(n["uniform" + (1 == t.sex ? 1 : 0)]) : 0;
};
t.prototype.getSkinID = function(t) {
var e = t.getEquipment(a.FASION);
if (e) {
var o = i.getItem(e.getDisplayID(), "item");
if (o.equip) return Number(o.equip);
}
var n = i.getItem(t.school + 1, "schooluniform");
return n ? Number(n.uniform2) : 0;
};
t.prototype.resetRandomAttribute = function(t, e, o) {
void 0 === e && (e = !1);
void 0 === o && (o = !0);
var n, r = f.playerInfo.entity, a = Math.floor(.25 * (r.strength.finalValue + r.shenfa.finalValue + r.gengu.finalValue + r.perception.finalValue) + .5), s = h.RumorModel.fightLevel;
n = s <= 60 ? .5 : s <= 99 ? .5 + .3 * Math.random() : s <= 199 ? .5 + .5 * Math.random() : .6 + .4 * Math.random();
t.HP = (r.hp.finalValue - r.hp.getLv1Conversion()) * n;
t.MP = (r.mp.finalValue - r.mp.getLv1Conversion()) * n;
t.Attack = (r.attack.finalValue - r.attack.getLv1Conversion()) * n;
t.Hit = (r.hitChance.finalValue - r.hitChance.getLv1Conversion()) * n;
t.Miss = (r.dodge.finalValue - r.dodge.getLv1Conversion()) * n - (e ? 0 : a);
t.Defense = (r.defense.finalValue - r.defense.getLv1Conversion()) * n;
t.InterDamRes = r.neishangResistance.finalValue * n;
t.BreakDef = r.penetration.finalValue * n;
t.Equip = [];
if (o) {
var l = 0, c = i.getTable("skill_random");
for (var p in c) ++l;
var u = Math.floor(1 + Math.random() * l), d = i.getItem(u, "skill_random"), g = 0 == d.Skill3 ? 2 : 3, m = Math.floor(1 + g * Math.random());
t.Weapon = d["Weapon" + m];
t.jineng = [ d["Skill" + m], s ];
t.qinggong = [ d.Common[2], s ];
t.neigong = [ d.Common[1], s ];
t.fistSkill = [ d.Common[0], s ];
}
t.skillID2Level = this.getNpcSkLvDic(t);
};
t.prototype.getAvailableFeats = function(t, e) {
var o = [], n = i.getItem(t, "skill");
if (n) for (var r = 1; ;++r) {
var a = "ID" + r.toString();
if (!n.hasOwnProperty(a) || 0 == n[a]) break;
if (!(e >= n["Unlock" + r.toString() + "level"])) break;
n["Probability" + r.toString()] > 0 && o.push(n[a]);
}
return o;
};
t.prototype.getAllFeats = function(t) {
var e = [], o = i.getItem(t, "skill");
if (o) for (var n = 1; ;++n) {
var r = "ID" + n.toString();
if (!o.hasOwnProperty(r) || 0 == o[r]) break;
e.push(o[r]);
}
return e;
};
t.prototype.skillT2WeaponT = function(t) {
switch (t) {
case s.SWORD:
return l.SWORD;

case s.BLADE:
return l.BLADE;

case s.STICK:
return l.STICK;

case s.WHIP:
return l.WHIP;

case s.HIDDEN_WEAPON:
return l.HIDDEN_WEAPON;

case s.FIST:
return l.FIST;

default:
return 0;
}
};
t.prototype.weaponT2SkillT = function(t) {
switch (t) {
case l.SWORD:
return s.SWORD;

case l.BLADE:
return s.BLADE;

case l.STICK:
return s.STICK;

case l.WHIP:
return s.WHIP;

case l.HIDDEN_WEAPON:
return s.HIDDEN_WEAPON;

case l.FIST:
return s.FIST;

default:
return 0;
}
};
t.prototype.getBasicWeapon = function(t) {
switch (t) {
case l.SWORD:
return 1;

case l.BLADE:
return 2;

case l.STICK:
return 3;

case l.WHIP:
return 4;

case l.HIDDEN_WEAPON:
return 5;

default:
return 0;
}
};
t.prototype.parseRoleInfo = function(t) {
var e = t[1], o = Number(t[2]), n = i.getItem(parseInt(e + 1), "schooluniform");
o || (o = Number(n.uniform2));
var r = Number(t[0]), a = 1 == r ? 1 : 0, s = t[3];
s || (s = n.uniform1);
var l = t[4], c = 0;
l && (c = i.getItem(l, "item").equip);
var p = 0;
t.length >= 9 && (p = t[8]);
var h = 0;
t.length >= 10 && (h = t[9]);
var u = 0;
t.length >= 11 && (u = t[10]);
return {
school: e,
realHair: t[3],
fashionID: t[2],
skinID: o,
sex: a,
weapon: c,
hairID: s,
body: t[7],
realSex: r,
age: t[5],
faceValue: t[6],
id: 0,
fashionEffect: p,
wId: h,
weaponskinId: u
};
};
t.prototype.getAppearanceValueImage = function(t, e, o, n) {
void 0 === n && (n = null);
var r = i.getTable("face")[o].face, a = 1;
e >= 40 && e < 60 ? a = 2 : e >= 60 && (a = 3);
return n && n.hasOwnProperty("titivateObj") && n.titivateObj.hasOwnProperty(5) && n.titivateObj[5] > 0 ? "14006_1_0_face" : n.hasOwnProperty("MakeUpID") && n.MakeUpID > 0 ? "14006_1_0_face" : r.toString() + "_" + a + "_" + t + "_face";
};
t.prototype.getWinSymbol = function(t) {
var e = [ 172, 243, 235, 154 ];
return t ? e[Math.floor(Math.random() * e.length)].toString(16) : 0;
};
t.prototype.getFeatSN = function(t, e) {
for (var o = 1, n = i.getItem(e, "skill"); n.hasOwnProperty("ID" + o); ) {
if (n["ID" + o] === t) return o;
++o;
}
return -1;
};
t.prototype.getRandomNpcData = function(t, e) {
void 0 === e && (e = !0);
void 0 === e && (e = !0);
var o = i.getItem(t, "npc"), r = f.playerInfo.entity, a = Math.floor(.25 * (r.strength.finalValue + r.shenfa.finalValue + r.gengu.finalValue + r.perception.finalValue) + .5), s = p.SkillTable.skillEvaluation(), l = {};
l.NpcID = parseInt(t);
l.ModelID = o.ModelID;
l.NpcName = n.getText(o.NpcName);
l.Type = o.Type;
l.AttributeType = Math.floor(1 + 7 * Math.random());
l.Description = o.Description;
l.Dialog = o.Dialog;
l.AI = o.AI;
l.Age = o.Age;
l.face = o.face;
l.sex = o.sex;
l.exp = r.exp;
l.bili = a;
l.shenfa = a;
l.gengu = a;
l.wuxing = a;
l.HardModel = o.HardModel;
l.fistCo = l.swordCo = l.bladeCo = l.stickCo = l.whipCo = l.hiddenCo = 0;
var c;
c = s <= 60 ? .5 : s <= 99 ? .5 + .3 * Math.random() : s <= 199 ? .5 + .5 * Math.random() : .6 + .4 * Math.random();
l.HP = (r.hp.finalValue - r.hp.getLv1Conversion()) * c;
l.MP = (r.mp.finalValue - r.mp.getLv1Conversion()) * c;
l.Attack = (r.attack.finalValue - r.attack.getLv1Conversion()) * c;
l.Hit = (r.hitChance.finalValue - r.hitChance.getLv1Conversion()) * c;
l.Miss = (r.dodge.finalValue - r.dodge.getLv1Conversion()) * c - a;
l.Defense = (r.defense.finalValue - r.defense.getLv1Conversion()) * c;
l.InterDamRes = r.neishangResistance.finalValue * c;
l.BreakDef = r.penetration.finalValue * c;
l.Equip = [];
if (e) {
var h = 0, d = i.getTable("skill_random");
for (var g in d) ++h;
var m = Math.floor(1 + Math.random() * h), y = i.getItem(m, "skill_random"), v = 0 == y.Skill3 ? 2 : 3, _ = Math.floor(1 + v * Math.random());
l.Weapon = y["Weapon" + _];
l.jineng = [ y["Skill" + _], s ];
l.qinggong = [ y.Common[2], s ];
l.neigong = [ y.Common[1], s ];
l.fistSkill = [ y.Common[0], s ];
} else {
l.Weapon = o.Weapon;
l.jineng = o.jineng;
l.qinggong = o.qinggong;
l.neigong = o.neigong;
l.fistSkill = [ 1, o.jineng[1] ];
}
l.isRmd = !0;
l.skillID2Level = this.getNpcSkLvDic(l);
if (e) {
var S = u.NpcDeadModel.getNpcDeadNum(t);
for (var g in l.skillID2Level) 3 != i.getItem(g, "skill").Type1 && (l.skillID2Level[g] = Math.min(l.skillID2Level[g] + 10 * S, 999));
var M = 10 * S;
l.jineng[1] += M;
l.jineng[1] > 999 && (l.jineng[1] = 999);
l.qinggong[1] += M;
l.qinggong[1] > 999 && (l.qinggong[1] = 999);
l.neigong[1] += M;
l.neigong[1] > 999 && (l.neigong[1] = 999);
l.fistSkill[1] += M;
l.fistSkill[1] > 999 && (l.fistSkill[1] = 999);
l.exp *= 1 + .1 * S;
l.exp = Math.floor(l.exp);
l.bili += S;
l.shenfa += S;
l.gengu += S;
l.wuxing += S;
}
return l;
};
t.prototype.changeLayerFor = function(t, e) {
t.groupIndex = e;
for (var o = t.children, i = 0; i < o.length; ++i) this.changeLayerFor(o[i], e);
};
t.prototype.copyDataToNewData = function(t) {
var e = {};
for (var o in t) e[o] = t[o];
return e;
};
t.prototype.isNullObj = function(t) {
var e = !0;
for (var o in t) {
e = !1;
break;
}
return e;
};
t.prototype.getAvblHairID = function(t) {
var e = 3e3;
if (t) {
var o = i.getItem(t.getDisplayID(), "item");
o.equip && (e = o.equip);
}
return e;
};
t.prototype.seededRandom = function(t, e) {
var o = d.SchoolSquareModel.pcgRandom.number();
return Math.floor(o * e);
};
t.prototype.isShowRogue = function() {
return 4 != m.GSceneMgr.mode && d.SchoolSquareModel.intoSchool <= 0 && g.RoleBaseInfo.finishTaskObj && g.RoleBaseInfo.finishTaskObj.hasOwnProperty(i.getConstByID(504));
};
t.prototype.getUIAvatarNoTitle = function(t, e) {
void 0 === e && (e = !1);
var o = y.UserModel.getUIPlayerAvatarNoTitle(), i = o.getComponent("PlayerAvatar"), n = v.RoleOtherInfo.getOtherInfoDataWithName(t);
e && (n.isUseColor = e);
i.refreshLook(n);
return o;
};
t.prototype.getPartner = function(t) {
var e = t.partner2Id;
if (e > 0) {
var r = i.getItem(e, "Friend"), a = this.getPartnerData(r.content);
if (t.partnerData) {
t.partnerData.NpcID = 1003;
t.partnerData.NpcName = "";
t.partnerData.ModelID = 0;
a = t.partnerData;
}
a.jineng[1] = t.partner2lv;
a.qinggong[1] = t.partner2lv;
a.neigong[1] = t.partner2lv;
a.partner2lv = t.partner2lv;
i.getItem(a.jineng[0], "skill").Type == s.FIST ? a.fistSkill = [ a.jineng[0], a.jineng[1] ] : a.fistSkill = [ 1, a.jineng[1] ];
a.skillID2Level = o.MadUtilsTS.getNpcSkLvDic(a);
var l = new _(), c = a.talentId, p = i.getTable("Friend_tree");
if (p) for (var h in p) if (p[h].Group == c && p[h].price <= a.partner2lv) {
var u = p[h].buff;
if ("" != u) for (var f = u.split("|"), d = 0; d < f.length; d++) {
var g = f[d].split(",");
if (3 == g.length) {
var m = g[0];
1 == Number(m) && l.id2AttributeDic[g[1]].addRawBonus(new I(Number(g[2])));
}
}
}
t.degreeLv && (l.degreeLv = t.degreeLv);
if (t.exp) {
a.exp = t.exp;
l.exp = t.exp;
}
S.initRivalEntity(l, a);
l.name = n.getText(r.name);
if (t.battleID) {
l.battleID = t.battleID + "#" + e;
l.isPartner = !0;
l.partner2Id = e;
l.switchCD = a.InitialCD;
l.constSwitchCD = a.CD;
l.parentName = t.name;
l.partnerId = t.partnerId;
l.auto = t.auto;
l.frequency = a.frequency;
l.fight_round = a.fight_round;
l.constFight_round = a.fight_round;
l.friendAIs = r.ai;
l.friendTags = r.tag;
l.friendLike = r.like;
} else l.battleID = e;
var y = t.itemSkills;
if (y) {
for (d = 0; d < y.length; ++d) l.setSkill(y[d], 1, 0, !0);
l.itemSkills = y;
}
if (t.buffArr) for (d = 0; d < t.buffArr.length; ++d) {
var v = M.createStatusEffect(t.buffArr[d], l, l, 0);
l.addStatusAtOnce(v);
}
for (d = 0; d < r.skill_type.length; d++) if (3 == r.skill_type[d]) {
var E = i.getTable("Friend_skill");
for (var T in E) {
var b = E[T];
if (3 == b.type) {
l.setSkill(b.skill, 1);
l.friendType3Skills.push(b.skill);
}
}
break;
}
if (t.partnerSkillId) {
l.partnerSkillId = t.partnerSkillId;
l.friendSkillId = t.friendSkillId;
l.setSkill(l.partnerSkillId, 1);
}
return l;
}
return null;
};
t.prototype.getPartnerData = function(t) {
var e = i.getItem(t, "Friend_attribute"), o = {};
for (var n in e) o[n] = e[n];
o.NpcID = 1003;
o.NpcName = "";
o.ModelID = 0;
return o;
};
t.prototype.getSkillSort = function(t) {
for (var e = [], o = 0; o < t.length; o++) e.push(t[o]);
e.sort(function(t, e) {
var o = g.RoleBaseInfo.skillSort.indexOf(t.id), i = g.RoleBaseInfo.skillSort.indexOf(e.id);
t.topup = 0;
e.topup = 0;
o >= 0 && (t.topup = 1);
i >= 0 && (e.topup = 1);
return o >= 0 && i >= 0 ? o - i : i - o;
});
return e;
};
return t;
}();
o.MadUtilsTS = new E();
cc._RF.pop();
}, {
"../battlesystem/EquipmentType": "EquipmentType",
"../battlesystem/PlayerBattleEntity": "PlayerBattleEntity",
"../battlesystem/SkillTypes": "SkillTypes",
"../battlesystem/attributesystem/RawBonus": "RawBonus",
"../battlesystem/statuseffects/StatusEffectFactory": "StatusEffectFactory",
"../battlesystem/utils/WeaponTypes": "WeaponTypes",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/GlobalData": "GlobalData",
"../gameconfigs/LangMgr": "LangMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../models/NpcDeadModel": "NpcDeadModel",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/RumorModel": "RumorModel",
"../models/SchoolSquareModel": "SchoolSquareModel",
"../models/SkillTable": "SkillTable",
"../models/UserModel": "UserModel",
"../models/vos/PlayerInfo": "PlayerInfo",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"./MadUtils": "MadUtils",
"./SkillUtils": "SkillUtils"
} ],