RogueRoleInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8c5103FnehCZYv6pTYTlogL", "RogueRoleInfo");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueRoleInfo = void 0;
var i = t("../../../scripts/utils/MadNumber"), s = t("../../../scripts/gameconfigs/CFMgr"), n = t("../../../scripts/gameconfigs/LangMgr"), r = t("../../../scripts/battlesystem/SkillTypes"), a = t("../../../scripts/battlesystem/utils/WeaponTypes"), c = t("../../../scripts/battlesystem/skillsystem/spells/SpellGroup"), p = t("../../../scripts/battlesystem/MainPlayerEntity"), l = t("../../../scripts/battlesystem/Equipment"), h = t("../../../scripts/battlesystem/EquipmentType"), u = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/models/vos/IvItem"), g = t("../../../scripts/models/vos/SkillItem"), m = t("../../../scripts/models/vos/EqItem"), f = t("../../utils3/RogueUtils"), y = t("../../../scripts/utils/MadUtilsTS"), v = t("../../../scripts/utils//MadUtils"), _ = t("../../../scripts/models/SkillTable"), M = t("../../../scripts/core/events/MessageCenter"), C = t("../../../scripts/utils/EvName"), I = t("../../../scripts/battlesystem/attributesystem/RawBonus"), b = t("../../../scripts/models/RoleOtherInfo"), N = function() {
function t() {
this.entity = null;
this._armStrong = new i("astr");
this._shenFa = new i("shfa");
this._bone = new i("bone");
this._understanding = new i("udstd");
this._hpBase = new i("hpb");
this._mpBase = new i("mpb");
this._hitChBase = new i("hcb");
this._dodgeBase = new i("dgb");
this._atkBase = new i("atkb");
this._defenseBase = new i("dfb");
this._appearBase = new i("apb");
this._mpTrained = new i("mpt");
this._exp = new i("exprif");
this._luckNum = new i("ln");
this._degreeLv = new i("dlv");
this.difficulty = 0;
this.career = 0;
this.sexId = 0;
this.sexState = 0;
this.school = 0;
this.baseArmStrong = 0;
this.baseShenFa = 0;
this.baseBone = 0;
this.baseUnderstanding = 0;
this.coins = 0;
this.escapeChBase = 0;
this.ageBase = 0;
this.evilness = 0;
this.hungerBase = 0;
this.nsResistBase = 0;
this.totalGameTime = 0;
this.numDeaths = 0;
this.numStuffed = 0;
this.luckBase = 0;
this.thirstBase = 0;
this.hpRemaining = 0;
this.hpLimit = 0;
this.mpRemaining = 0;
this.thirstRemaining = 0;
this.hungerRemaining = 0;
this.sType2SkillIDDic = {
4: 1,
5: 2,
6: 3,
7: 4,
8: 5,
9: 6,
2: 7,
3: 8
};
this._itemObj = {};
this.type2Items = {};
this.equipmentDic = {};
this.equipByItemID = {};
this.equipments = {
1: null,
2: null,
3: null,
4: null,
5: null,
6: null,
7: null
};
this.precious = {};
this._laterP = {};
this._preciousBonus = {};
this._pSuitBonus = {};
this._discounts = {};
this._trNums = {};
this._skillByClazz = {};
this.skillDic = {};
this.KnackObjs = [];
this.QualitySkillMap = {};
this.talent = {};
this.trGainBuff = {};
this.talentGainData = {};
}
Object.defineProperty(t.prototype, "roleID", {
get: function() {
return u.RoleBaseInfo.roleID;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "userName", {
get: function() {
return u.RoleBaseInfo.userName;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "armStrong", {
get: function() {
return this._armStrong.value;
},
set: function(t) {
this._armStrong.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "shenFa", {
get: function() {
return this._shenFa.value;
},
set: function(t) {
this._shenFa.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "bone", {
get: function() {
return this._bone.value;
},
set: function(t) {
this._bone.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "understanding", {
get: function() {
return this._understanding.value;
},
set: function(t) {
this._understanding.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "hpBase", {
get: function() {
return this._hpBase.value;
},
set: function(t) {
this._hpBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "mpBase", {
get: function() {
return this._mpBase.value;
},
set: function(t) {
this._mpBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "hitChBase", {
get: function() {
return this._hitChBase.value;
},
set: function(t) {
this._hitChBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "dodgeBase", {
get: function() {
return this._dodgeBase.value;
},
set: function(t) {
this._dodgeBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "atkBase", {
get: function() {
return this._atkBase.value;
},
set: function(t) {
this._atkBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "defenseBase", {
get: function() {
return this._defenseBase.value;
},
set: function(t) {
this._defenseBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "exp", {
get: function() {
return this._exp.value;
},
set: function(t) {
this._exp.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "appearBase", {
get: function() {
return this._appearBase.value;
},
set: function(t) {
this._appearBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "mpTrained", {
get: function() {
return this._mpTrained.value;
},
set: function(t) {
this._mpTrained.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "luckNum", {
get: function() {
return this._luckNum.value;
},
set: function(t) {
this._luckNum.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(t.prototype, "degreeLv", {
get: function() {
return this._degreeLv.value;
},
set: function(t) {
this._degreeLv.value = t;
},
enumerable: !1,
configurable: !0
});
t.prototype.initBaseData = function() {
var t = s.getTable("basic_attribute");
this.armStrong = t[1].Data;
this.shenFa = t[2].Data;
this.bone = t[3].Data;
this.understanding = t[4].Data;
this.hpBase = t[5].Data;
this.mpBase = t[6].Data;
this.hitChBase = t[7].Data;
this.dodgeBase = t[8].Data;
this.atkBase = t[9].Data;
this.defenseBase = t[10].Data;
this.luckBase = t[11].Data;
this.exp = t[12].Data;
this.escapeChBase = t[13].Data;
this.ageBase = t[14].Data;
this.appearBase = t[16].Data;
this.evilness = t[17].Data;
this.school = t[18].Data;
this.hungerBase = t[19].Data;
this.thirstBase = t[20].Data;
this.nsResistBase = t[21].Data;
};
t.prototype.setBaseHpAndMp = function(t, e) {
this.career = t;
var o = s.getItem(t, "rogue_career"), i = s.getItem(e, "rogue_level"), n = o.ability;
if (n && n.length > 0) for (var r = n.split("|"), a = 0; a < r.length; a++) {
var c = r[a].split(",");
c && c.length > 0 && (1 == c[0] ? this.armStrong = Number(c[1]) : 2 == c[0] ? this.shenFa = Number(c[1]) : 3 == c[0] ? this.bone = Number(c[1]) : 4 == c[0] ? this.understanding = Number(c[1]) : 5 == c[0] ? this.hpBase = Number(c[1]) : 6 == c[0] ? this.mpBase = Number(c[1]) : 7 == c[0] ? this.hitChBase = Number(c[1]) : 8 == c[0] ? this.dodgeBase = Number(c[1]) : 9 == c[0] ? this.atkBase = Number(c[1]) : 10 == c[0] ? this.defenseBase = Number(c[1]) : 11 == c[0] ? this.luckBase = Number(c[1]) : 12 == c[0] ? this.exp = Number(c[1]) : 13 == c[0] ? this.escapeChBase = Number(c[1]) : 14 == c[0] ? this.ageBase = Number(c[1]) : 16 == c[0] ? this.appearBase = Number(c[1]) : 17 == c[0] ? this.evilness = Number(c[1]) : 19 == c[0] ? this.hungerBase = Number(c[1]) : 20 == c[0] ? this.thirstBase = Number(c[1]) : 21 == c[0] && (this.nsResistBase = Number(c[1])));
}
var p = i.level_buff;
if (p && p.length > 0) for (var l = p.split("|"), h = 0; h < l.length; h++) {
var u = l[h].split(",");
u && u.length > 0 && (6 == u[0] ? this.hpBase = this.hpBase * (1 + Number(u[1])) : 7 == u[0] ? this.mpBase = this.mpBase * (1 + Number(u[1])) : 8 == u[0] ? this.hitChBase = this.hitChBase * (1 + Number(u[1])) : 9 == u[0] && (this.dodgeBase = this.dodgeBase * (1 + Number(u[1]))));
}
var d = s.getAttrlv1Conversion("hp"), g = s.getAgeStat("hp"), m = s.getAttrlv1Conversion("mp"), f = s.getAgeStat("mp"), y = s.getAttrlv1Conversion("thirsty"), _ = s.getAttrlv1Conversion("hungry"), M = s.getAgeStat("thirst"), C = s.getAgeStat("hunger"), I = this.hpBase, b = this.mpBase, N = v.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, I, this.ageBase, g, d), T = v.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, b, this.ageBase, f, m);
this.hpRemaining = N;
this.hpLimit = N;
this.mpRemaining = T;
this.thirstRemaining = v.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, this.thirstBase, this.ageBase, M, y);
this.hungerRemaining = v.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, this.hungerBase, this.ageBase, C, _);
this.setupEntity();
this.entity.hp.init();
this.entity.mp.init();
};
t.prototype.setupEntity = function() {
this.entity = new p();
this.entity.baseStrength = this.baseArmStrong;
this.entity.baseShenfa = this.baseShenFa;
this.entity.baseGengu = this.baseBone;
this.entity.basePerception = this.baseUnderstanding;
this.entity.battleID = this.roleID;
for (var t in this.equipments) if (this.equipments[t]) {
var e = this.getEquipmentInfo(this.equipments[t]);
if (e) {
var o = {
id: e.id,
type: e.type,
itemID: e.itemID,
attrs: e.attrs,
numAttr: e.numAttr
};
this.entity.putOnEquipment(new l(o), parseInt(t));
}
}
var i = this.QualitySkillMap;
for (var t in this.skillDic) {
var a = parseInt(t), h = i && i[a] ? i[a].rare : 0;
this.entity.setSkill(a, this.getSkillLevel(a), h);
}
var u = this.mpTrained, d = f.RogueUtils.getMaxNGBonus();
u > d && (u = d);
this.entity.mpTrainedBonus.baseValue = u;
this.entity.curAge = this.entity.age.finalValue;
this.entity.totalGameTime.gameTime = this.totalGameTime;
this.entity.fistSkillEquipped = this.entity.getEquippedSkill(r.FIST);
this.entity.attackSkillEquipped = this.entity.getEquippedSkill(this.entity.skillTypeEquipped);
this.entity.qingongSkillID = this.entity.getEquippedSkill(r.QINGONG);
this.entity.neigongSkillID = this.entity.getEquippedSkill(r.NEIGONG);
this.entity.sex = 2 == this.sexState ? 2 : this.sexId;
this.entity.school = this.school;
var g = this.getSkillLevel(1);
this.entity.strength.baseValue = this.armStrong;
this.entity.strength.basicSkillLv = g > 600 ? 600 : g;
g = this.getSkillLevel(7);
this.entity.shenfa.baseValue = this.shenFa;
this.entity.shenfa.basicSkillLv = g > 600 ? 600 : g;
g = this.getSkillLevel(8);
this.entity.gengu.baseValue = this.bone;
this.entity.gengu.basicSkillLv = g > 600 ? 600 : g;
g = this.getSkillLevel(9);
this.entity.perception.baseValue = this.understanding;
this.entity.perception.basicSkillLv = g > 600 ? 600 : g;
this.entity.appearBase = this.appearBase;
this.entity.exp = this.exp;
this.entity.evilness = this.evilness;
this.entity.hp.baseValue = this.hpBase;
this.entity.mp.baseValue = this.mpBase;
this.entity.hitChance.baseValue = this.hitChBase;
this.entity.dodge.baseValue = this.dodgeBase;
this.entity.attack.baseValue = this.atkBase;
this.entity.defense.baseValue = this.defenseBase;
this.entity.luck = this.luckBase;
this.entity.hunger.baseValue = this.hungerBase;
this.entity.hunger.remaining = this.hungerRemaining;
this.entity.escapeCh.baseValue = this.escapeChBase;
this.entity.neishangResistance.baseValue = this.nsResistBase;
this.entity.numDeaths = this.numDeaths;
this.entity.numStuffed = this.numStuffed;
this.entity.name = n.getText("10562");
this.entity.degreeLv = this.degreeLv;
this.initPrecious();
for (var t in this.talent) {
var m = s.rogueTalentMap2[t];
if ("0" != m.effective) {
var y = m.effective.split(",");
if ("1" == y[0] && this.difficulty < y[1]) continue;
}
var v = this.talent[t], _ = s.rogueTalentMap[t];
if (_.length > 0) if (2 == _[0]) for (var M = 0; M < v; M++) this.entity.id2AttributeDic[_[1]].addRawBonus(new I(Number(_[2]))); else 3 == _[0] && this.entity.addRogueSkill(_[1], 1);
}
var C = this.sType2SkillIDDic;
for (var t in C) this.entity.setEquippedSkill(t, C[t]);
var b = this.entity;
b.findSkillParents();
for (var N in i) {
var T = i[N].slot, R = b.getSkill(N);
if (R) {
T.sort(function(t, e) {
var o = s.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = s.getItem(e, "skill_Trick")).type ? 1 : void 0;
});
for (M = 0; M < T.length; ++M) {
var P = new c();
P.id = T[M];
R.addSpellGroup(P);
}
b.isSkillEquipped(N) && (R.enabled = !0);
}
}
};
t.prototype.setItem = function(t, e) {
var o = this.entity;
if (4001 != t) if (2 != t) {
var i = s.getItem(t, "item");
if (i) {
this._itemObj.hasOwnProperty(t) || (this._itemObj[t] = new d.IvItem(t, 0, i.quality));
this._itemObj[t].itemId = t;
this._itemObj[t].numbers += e;
}
if (i) {
this.type2Items.hasOwnProperty(i.Type) || (this.type2Items[i.Type] = {});
this.type2Items[i.Type][t] = this._itemObj[t].numbers;
}
} else {
var n = parseInt(s.getConstByID(46));
this.evilness += e;
o.evilness += e;
if (this.evilness > n) {
this.evilness = n;
o.evilness = n;
} else if (this.evilness < -n) {
this.evilness = -n;
o.evilness = -n;
}
} else this.coins += e;
};
t.prototype.removeItem = function(t, e) {
var o = this.entity;
if (4001 != t) if (4003 != t) if (2 != t) {
if (this._itemObj.hasOwnProperty(t)) {
var i = s.getItem(t, "item");
this._itemObj[t].numbers -= e;
this.type2Items[i.Type][t] = this._itemObj[t].numbers;
if (this._itemObj[t].numbers <= 0) {
delete this._itemObj[t];
delete this.type2Items[i.Type][t];
}
}
} else {
var n = s.getConstByID(46);
this.evilness -= e;
o.evilness -= e;
if (this.evilness < -n) {
this.evilness = -n;
o.evilness = -n;
}
} else o.exp >= e && (o.exp -= e); else this.coins >= e && (this.coins -= e);
};
t.prototype.getItemNum = function(t) {
var e = this.entity;
if (4001 == t) return this.coins;
if (4002 == t) return e.exp;
if (this._itemObj.hasOwnProperty(t)) return this._itemObj[t].numbers;
var o = 0, i = this.getEquipmentInfo(t);
i && (o += i.num);
var s = this.getSpecEqArrByItemID(t);
s && (o += s.length);
return o;
};
t.prototype.getItemObj = function() {
return this._itemObj;
};
t.prototype.cleanItem = function() {
this._itemObj = {};
this.type2Items = {};
};
t.prototype.setPrecious = function(t, e) {
if (e > 0) {
this.precious[t] = e;
this.addPreciousBonus(t);
} else {
this.removePreciousBonus(t);
this.precious.hasOwnProperty(t) && delete this.precious[t];
}
};
t.prototype.setTempPrecious = function(t, e) {
e > 0 && this.precious.hasOwnProperty(t) && this.precious[t] > 0 ? this._laterP[t] = 0 : e <= 0 && (!this.precious.hasOwnProperty(t) || this.precious[t] <= 0) && !this._laterP.hasOwnProperty(t) && (this._laterP[t] = 1);
};
t.prototype.lateDealPrecious = function() {
var t = this._laterP;
this._laterP = {};
for (var e in t) t[e] > 0 ? this.removePreciousBonus(e) : this.addPreciousBonus(e);
};
t.prototype.initPrecious = function() {
this._preciousBonus = {};
for (var t in this.precious) this._laterP.hasOwnProperty(t) || this.addPreciousBonus(t);
for (var t in this._laterP) this._laterP[t] > 0 && this.addPreciousBonus(t);
};
t.prototype.getPreciousNum = function(t) {
var e = 0, o = parseInt(t);
this.precious.hasOwnProperty(o) && (e = this.precious[t]);
return e;
};
t.prototype.addPreciousBonus = function(t) {
if (!this._preciousBonus.hasOwnProperty(t) && this.entity) {
var e = !1, o = s.getItem(t, "rogue_item"), i = o.buff.split("|"), n = [];
o.hasOwnProperty("eff_career") && (n = o.eff_career.split("|"));
if (i && i.length > 0) {
for (var r = {}, c = 0; c < i.length; c++) {
if (n.length > 0 && n[c]) if (1 == n.length) {
if ("0" != (d = n[0].split(","))[0] && d.indexOf(String(this.career)) < 0 && d.indexOf("0") < 0) continue;
} else if ((d = n[c].split(",")).indexOf(String(this.career)) < 0 && d.indexOf("0") < 0) continue;
if ((g = i[c].split(",")) && g.length >= 2) if (2 == g[0]) {
var p = this._addBonus(g[1], 0, .01 * Number(g[2]));
r[g[1]] = p;
} else if (1 == g[0]) this.getSkillItem(g[1]) || this.setSkill(g[1], 1); else if (3 == g[0]) ; else if (9 == g[0]) {
this._discounts.hasOwnProperty(g[1]) || (this._discounts[g[1]] = 0);
this._discounts[g[1]] += Number(g[2]);
} else if (11 == g[0]) ; else if (15 == g[0]) this._trNums[15] = (this._trNums[15] ? this._trNums[15] : 0) + Number(g[1]); else if (20 == g[0]) {
p = this._addBonus(g[1], Number(g[2]), 0);
r[g[1]] = p;
} else 21 == g[0] && (e = !0);
}
this._preciousBonus[t] = r;
}
var l = o.suit;
if (!this._pSuitBonus.hasOwnProperty(l) && f.RogueUtils.isSuitComplete(l, this._laterP)) {
var h = s.getItem(l, "rogue_suit").attribute.split("|");
for (r = {}, c = 0; c < h.length; c++) {
var u = h[c].split(",");
if (2 == u[0]) {
p = this._addBonus(u[1], 0, .01 * Number(u[2]));
r[u[1]] = p;
} else if (1 == u[0]) this.getSkillItem(u[1]) || this.setSkill(u[1], u[2] > 0 ? u[2] : 1); else if (9 == u[0]) {
this._discounts.hasOwnProperty(u[1]) || (this._discounts[u[1]] = 0);
this._discounts[u[1]] += Number(u[2]);
} else if (15 == u[0]) this._trNums[15] = (this._trNums[15] ? this._trNums[15] : 0) + Number(u[1]); else if (20 == u[0]) {
p = this._addBonus(u[1], Number(u[2]), 0);
r[u[1]] = p;
}
}
this._pSuitBonus[l] = r;
}
if (i && i.length > 0) for (c = 0; c < i.length; c++) {
if (n.length > 0 && n[c]) if (1 == n.length) {
if ("0" != (d = n[0].split(","))[0] && d.indexOf(String(this.career)) < 0 && d.indexOf("0") < 0) continue;
} else {
var d;
if ((d = n[c].split(",")).indexOf(String(this.career)) < 0 && d.indexOf("0") < 0) continue;
}
var g;
if ((g = i[c].split(",")) && g.length >= 1 && 12 == g[0]) {
var m = [ this.entity.fistCo, this.entity.swordCo, this.entity.bladeCo, this.entity.stickCo, this.entity.whipCo, this.entity.hiddenWpCo ];
m.sort(function(t, e) {
return t.finalValue - e.finalValue;
});
switch (this.entity.skillTypeEquipped) {
case a.SWORD:
this.entity.swordCo = m[m.length - 1];
break;

case a.BLADE:
this.entity.bladeCo = m[m.length - 1];
break;

case a.STICK:
this.entity.stickCo = m[m.length - 1];
break;

case a.WHIP:
this.entity.whipCo = m[m.length - 1];
break;

case a.HIDDEN_WEAPON:
this.entity.hiddenWpCo = m[m.length - 1];
break;

default:
this.entity.fistCo = m[m.length - 1];
}
}
}
e && M.MessageCenter.dispatch(C.EvName.CHANGE_PLAYER_EVENT);
}
};
t.prototype.removePreciousBonus = function(t) {
if (this.entity) {
var e = s.getItem(t, "rogue_item"), o = e.buff.split("|");
if (o && o.length > 0) {
if (!(a = this._preciousBonus[t])) return;
for (var i = 0; i < o.length; i++) {
var n = o[i].split(",");
n && n.length >= 2 && (2 == n[0] ? (l = a[n[1]]) && this._removeBonus(n[1], l) : 1 == n[0] ? this.getSkillItem(n[1]) && this.abolishSkill(n[1]) : 3 == n[0] || 11 == n[0] || (15 == n[0] ? this._trNums[15] -= Number(n[1]) : 20 == n[0] && (l = a[n[1]]) && this._removeBonus(n[1], l)));
}
delete this._preciousBonus[t];
}
var r = e.suit;
if (this._pSuitBonus.hasOwnProperty(r)) {
var a = this._pSuitBonus[r], c = s.getItem(r, "rogue_suit").attribute.split("|");
for (i = 0; i < c.length; i++) {
var p = c[i].split(",");
if (2 == p[0]) (l = a[p[1]]) && this._removeBonus(p[1], l); else if (1 == p[0]) this.getSkillItem(p[1]) && this.abolishSkill(p[1]); else if (15 == p[0]) this._trNums[15] -= Number(p[1]); else if (20 == p[0]) {
var l;
(l = a[p[1]]) && this._removeBonus(p[1], l);
}
}
delete this._pSuitBonus[r];
}
}
};
t.prototype._addBonus = function(t) {
for (var e, o = [], i = 1; i < arguments.length; i++) o[i - 1] = arguments[i];
var s = this.entity.hp.finalValue, n = this.entity.mp.finalValue, r = this.entity.id2AttributeDic[t];
if (r) {
e = new I(o[0], o[1]);
r.addRawBonus(e);
} else e = o;
if (t < 5 || 6 == t) {
var a = this.entity.hp.finalValue, c = this.entity.mp.finalValue;
this.entity.hp.adjustCurVal(s, a);
this.entity.mp.adjustCurVal(n, c);
}
return e;
};
t.prototype._removeBonus = function(t, e) {
var o = this.entity.hp.finalValue, i = this.entity.mp.finalValue, s = this.entity.id2AttributeDic[t];
s && s.removeRawBonus(e);
if (t < 5 || 6 == t) {
var n = this.entity.hp.finalValue, r = this.entity.mp.finalValue;
this.entity.hp.adjustCurVal(o, n);
this.entity.mp.adjustCurVal(i, r);
}
};
t.prototype.cleanPrecious = function() {
this.precious = {};
this._preciousBonus = {};
this._pSuitBonus = {};
this._trNums = {};
};
t.prototype.getStorableItemObj = function() {
var t = {};
for (var e in this._itemObj) {
var o = this._itemObj[e], i = s.getItem(o.itemId, "item");
t[e] = {
itemId: o.itemId,
numbers: o.numbers,
quality: i.quality
};
}
return t;
};
t.prototype.parseEq = function(t, e) {
var o = new m.EqItem();
o.id = t;
o.type = e[0];
if (1 == o.type) {
o.itemID = o.id;
o.num = e[1];
} else {
o.itemID = e[1];
o.num = 1;
o.attrs = e[2];
var i = 0;
for (var s in o.attrs) ++i;
o.numAttr = i;
}
return o;
};
t.prototype.parseEqData = function(t) {
for (var e in t) {
var o = t[e], i = this.parseEq(parseInt(e), o);
this.addEq(i);
}
};
t.prototype.getEquipmentInfo = function(t) {
return this.equipmentDic.hasOwnProperty(t) ? this.equipmentDic[t] : null;
};
t.prototype.getSpecEqArrByItemID = function(t) {
return this.equipByItemID.hasOwnProperty(t) ? this.equipByItemID[t] : null;
};
t.prototype.addEq = function(t) {
this.equipmentDic[t.id] = t;
if (2 == t.type) {
this.equipByItemID.hasOwnProperty(t.itemID) || (this.equipByItemID[t.itemID] = []);
this.equipByItemID[t.itemID].push(t);
}
};
t.prototype.deleteEq = function(t) {
if (this.equipmentDic.hasOwnProperty(t)) {
var e = this.equipmentDic[t];
if (this.equipByItemID.hasOwnProperty(e.itemID)) {
var o = this.equipByItemID[e.itemID], i = o.indexOf(e);
i >= 0 && o.splice(i, 1);
}
delete this.equipmentDic[t];
}
};
t.prototype.putOnEquipment = function(t, e) {
this.equipments && this.equipments.hasOwnProperty(t) && (this.equipments[t] = e);
};
t.prototype.initSkills = function(t) {
var e = null;
if (t) {
var o = t, i = {};
for (var s in o) {
var n = {
lv: o[s][0],
pgr: o[s][1],
brlv: o[s][2]
};
i[s] = n;
}
e = i;
}
e || (e = {
1: {
lv: 1,
pgr: 0,
brlv: 1
},
2: {
lv: 1,
pgr: 0,
brlv: 1
},
3: {
lv: 1,
pgr: 0,
brlv: 1
},
4: {
lv: 1,
pgr: 0,
brlv: 1
},
5: {
lv: 1,
pgr: 0,
brlv: 1
},
6: {
lv: 1,
pgr: 0,
brlv: 1
},
7: {
lv: 1,
pgr: 0,
brlv: 1
},
8: {
lv: 1,
pgr: 0,
brlv: 1
}
});
for (var r in e) if (e[r].hasOwnProperty("lv") && e[r].lv > 0) {
this.setSkill(r, e[r].lv);
this.setBrLv(r, e[r].brlv ? e[r].brlv : 1);
this.setUpgrdPgr(r, e[r].pgr ? e[r].pgr : 0);
}
};
t.prototype.setSkill = function(t, e) {
var o = !1;
if (!this.skillDic.hasOwnProperty(t.toString())) {
o = !0;
var i = new g.SkillItem();
i.lv = 1;
i.pgr = 0;
i.brlv = 1;
this.skillDic[t.toString()] = i;
}
this.skillDic[t].lv = e;
var n = s.getItem(t, "skill");
if (n) {
this._skillByClazz.hasOwnProperty(n.Type.toString()) || (this._skillByClazz[n.Type] = []);
o && this._skillByClazz[n.Type].push(t);
this.upgradeSkill({
id: t,
lv: e
});
}
};
t.prototype.upgradeSkill = function(t) {
if (this.entity) {
var e = t, o = s.getItem(e.id, "skill");
if (o.Type == r.NEIGONG && 2 == o.Type1) {
var i = Math.min(f.RogueUtils.getMaxNGBonus(), this.mpTrained);
this.entity.mpTrainedBonus.baseValue = i;
}
this.entity.setSkill(e.id, e.lv);
1 == e.id ? this.entity.strength.basicSkillLv = e.lv : 7 == e.id ? this.entity.shenfa.basicSkillLv = e.lv : 8 == e.id ? this.entity.gengu.basicSkillLv = e.lv : 9 == e.id && (this.entity.perception.basicSkillLv = e.lv);
var n = this.QualitySkillMap;
this.entity.findSkillParents();
for (var a in n) {
var p = n[a].slot, l = this.entity.getSkill(a);
if (l) {
p.sort(function(t, e) {
var o = s.getItem(t, "skill_Trick");
return 9 === o.type ? -1 : 9 === (o = s.getItem(e, "skill_Trick")).type ? 1 : void 0;
});
for (var h = 0; h < p.length; ++h) {
var u = new c();
u.id = p[h];
l.addSpellGroup(u);
}
this.entity.isSkillEquipped(a) && (l.enabled = !0);
}
}
M.MessageCenter.dispatch(C.EvName.CHANGE_ROLE_INFO);
}
};
t.prototype.setBrLv = function(t, e) {
this.skillDic[t].brlv = e;
};
t.prototype.setUpgrdPgr = function(t, e) {
this.skillDic[t].pgr = e;
};
t.prototype.abolishSkill = function(t) {
if (this.skillDic.hasOwnProperty(t)) {
var e = s.getItem(t, "skill");
if (this._skillByClazz.hasOwnProperty(e.Type.toString())) {
var o = this._skillByClazz[e.Type.toString()].indexOf(t);
o >= 0 && this._skillByClazz[e.Type.toString()].splice(o, 1);
}
delete this.skillDic[t];
this.upgradeSkill({
id: t,
lv: 0
});
}
};
t.prototype.getSkillsByType = function(t) {
return this._skillByClazz && this._skillByClazz[t] ? this._skillByClazz[t] : null;
};
t.prototype.getSkillLevel = function(t) {
var e = 0;
if (this.skillDic.hasOwnProperty(t)) {
var o = this.skillDic[t];
o.lv && (e = o.lv);
}
return e;
};
t.prototype.getSkillItem = function(t) {
return this.skillDic.hasOwnProperty(t) ? this.skillDic[t.toString()] : null;
};
t.prototype.initSnackData = function(t) {
this.QualitySkillMap = t.skillGrasp;
this.KnackObjs = t.knackBag;
var e = s.getTable("skill"), o = s.getTable("skill_quality");
for (var i in this.QualitySkillMap) if (e.hasOwnProperty(i) && o.hasOwnProperty(i)) {
var n = o[i][this.QualitySkillMap[i].rare].name;
if (0 != n) {
e[i].hasOwnProperty("protoN") || (e[i].protoN = e[i].Name);
e[i].Name = n;
}
}
};
t.prototype.changeKnack = function(t) {
for (var e in t) {
var o = parseInt(e);
this.QualitySkillMap[o] = t[e];
var i = this.entity.getSkill(e);
if (i) {
i.removeAllSpellGroups();
for (var s = t[e].slot, n = 0; n < s.length; ++n) {
var r = new c();
r.id = s[n];
i.addSpellGroup(r);
var a = i.id;
a !== this.entity.attackSkillEquipped && a !== this.entity.neigongSkillID && a !== this.entity.qingongSkillID || (r.enabled = !0);
}
}
}
};
t.prototype.isSkillLearned = function(t) {
return this.skillDic.hasOwnProperty(t.toString()) && this.skillDic[t].lv > 0;
};
t.prototype.isShowKnack = function(t) {
return this.KnackObjs.indexOf(parseInt(t)) >= 0;
};
t.prototype.isCanEquipKnack = function(t, e) {
if (!this.isShowKnack(t)) return !1;
var o = s.getItem(t, "skill_Trick");
return !!(o && o.Trick_use_quality <= e);
};
t.prototype.getSkillQuality = function(t) {
t = parseInt(t);
return this.QualitySkillMap.hasOwnProperty(t) ? this.QualitySkillMap[t].rare : 0;
};
t.prototype.getSkillKnack = function(t) {
return this.QualitySkillMap.hasOwnProperty(t) ? this.QualitySkillMap[t].slot : [];
};
t.prototype.getSkillHasKnacks = function(t) {
for (var e = [], o = this.getSkillQuality(t), i = this.getSkillKnack(t), n = 0; n < this.KnackObjs.length; n++) {
var r = s.getItem(this.KnackObjs[n], "skill_Trick"), a = r.Trick_use_skill;
if ((0 == a[0] || a.indexOf(parseInt("" + t)) >= 0 || _.SkillTable.getBaseSkillID(t) == a[0]) && !this.checkDownKnack(r)) {
r.isEquip = i.indexOf(parseInt(this.KnackObjs[n])) >= 0;
r.canEquip = r.Trick_use_quality <= o;
r.isHas = !0;
e.push(r);
}
}
e.sort(function(t, e) {
return t.isHas ? t.canEquip && !e.canEquip ? -1 : t.isEquip && !e.isEquip ? -1 : 1 : e.isHas ? 1 : -1;
});
return e;
};
t.prototype.checkDownKnack = function(t) {
for (var e = 0; e < this.KnackObjs.length; e++) {
var o = s.getItem(this.KnackObjs[e], "skill_Trick");
if (o.Trick_des_group == t.Trick_des_group && t.Trick_quality < o.Trick_quality) return !0;
}
return !1;
};
t.prototype.getKnackUniqueSkills = function(t, e) {
void 0 === e && (e = null);
void 0 !== e && null != e || (e = []);
var o = this.getSkillKnack(t);
if (o) for (var i = 0; i < o.length; i++) {
var n = s.getItem(o[i], "skill_Trick");
if (9 == n.type && n.skill == t) {
for (var r = 0; r < n.parameterN.length; r++) n.parameterN[r] > 0 && e.push(-n.parameterN[r]);
for (r = 0; r < n.parameterM.length; r++) e.push(n.parameterM[r]);
}
}
return e;
};
t.prototype.cleanSkill = function() {
this.skillDic = {};
this._skillByClazz = {};
};
t.prototype.getRoleCoatData = function() {
var t = this.entity, e = 0, o = 0, i = 0;
if (t.getEquipment(1)) {
var n = t.getEquipment(1).id;
n && (c = this.getEquipmentInfo(n)) && c.hasOwnProperty("itemID") && (o = c.itemID);
}
var r = t.getEquipment(8);
if (r) {
var a = r.id;
(c = this.getEquipmentInfo(a)) && c.hasOwnProperty("itemID") && (e = c.itemID);
}
if (t.getEquipment(9)) {
var c, p = t.getEquipment(9).id;
(c = this.getEquipmentInfo(p)) && c.hasOwnProperty("itemID") && (i = c.itemID);
}
var l = s.getItem(parseInt(t.school + 1), "schooluniform");
0 == e && (e = l.uniform1);
0 == i && (i = l.uniform2);
var u = 0, d = t.getEquipment(h.WEAPON);
d && (u = s.getItem(d.data.itemID, "item").equip);
var g = {};
g.sex = 2 == t.sex ? 0 : t.sex;
g.age = this.getRealAgeNum();
g.face = this.getRealFaceNum();
g.fashi = e;
g.equip = o;
g.weapnDisplayID = u;
g.coat = i;
g.userName = this.userName;
g.titleId = 200;
g.head = this.getRealBodyNum();
g.school = t.school;
g.isShowName = !0;
g.sexState = this.sexState;
g.roleID = this.roleID;
g.faceStr = y.MadUtilsTS.getAppearanceValueImage(t.sex, g.age, g.face, g);
g.backOrnament = b.RoleOtherInfo.wId;
g.head = g.head.toString() + ",0";
return g;
};
t.prototype.getRealAgeNum = function() {
var t = this.entity, e = t.age.finalValue, o = this.getSkillLevel(1124);
if (o > 0) {
o += t.getSkillLvBonus(1124);
var i = s.getItem(o, "level_sever");
i && i.hanyugong && (e = Math.min(parseInt(i.hanyugong), e));
}
t.sex;
return e;
};
t.prototype.getRealFaceNum = function() {
return this.entity.getAppearance();
};
t.prototype.getRealBodyNum = function() {
return this.entity.getBodyType();
};
t.prototype.gettalentGainData = function(t) {
return this.talentGainData.hasOwnProperty(t) ? this.talentGainData[t] : null;
};
t.prototype.getTreasureEffectNum = function(t) {
var e = 0;
this._trNums[t] && (e += this._trNums[t]);
return e;
};
return t;
}();
o.RogueRoleInfo = new N();
cc._RF.pop();
}, {
"../../../scripts/battlesystem/Equipment": void 0,
"../../../scripts/battlesystem/EquipmentType": void 0,
"../../../scripts/battlesystem/MainPlayerEntity": void 0,
"../../../scripts/battlesystem/SkillTypes": void 0,
"../../../scripts/battlesystem/attributesystem/RawBonus": void 0,
"../../../scripts/battlesystem/skillsystem/spells/SpellGroup": void 0,
"../../../scripts/battlesystem/utils/WeaponTypes": void 0,
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/SkillTable": void 0,
"../../../scripts/models/vos/EqItem": void 0,
"../../../scripts/models/vos/IvItem": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/models/vos/SkillItem": void 0,
"../../../scripts/utils//MadUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts/utils/MadNumber": void 0,
"../../../scripts/utils/MadUtilsTS": void 0,
"../../utils3/RogueUtils": "RogueUtils"
} ],