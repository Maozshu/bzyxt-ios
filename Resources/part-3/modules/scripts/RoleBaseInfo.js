RoleBaseInfo: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "d4e3eQCQnBNZpQba0NUcZiH", "RoleBaseInfo");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RoleBaseInfo = void 0;
var i = t("../../utils/MadNumber"), n = t("../../gameconfigs/CFMgr"), r = t("../../gameconfigs/LangMgr"), a = t("../../utils/MadUtils"), s = t("./IvItem"), l = t("../InventoryModel"), c = t("../../utils/MadUtilsTS"), p = t("../../mgrs/TimeMgr"), h = t("./PlayerInfo"), u = t("../RoleOtherInfo"), f = t("../SkillTable"), d = function() {
function e() {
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
this._exp = new i("exprif");
this._appearBase = new i("apb");
this._mpTrained = new i("mpt");
this._luckNum = new i("ln");
this.roleID = 0;
this.svver = "";
this.serverId = 0;
this.serverName = "";
this.hastitle = !1;
this.birthPlaceId = 0;
this.sexId = 0;
this.birthIdId = 0;
this.talentId = 0;
this.appearId = 0;
this.userAccount = "";
this.psw = "";
this.userName = "";
this.school = 0;
this.declaration = null;
this.baseArmStrong = 0;
this.baseShenFa = 0;
this.baseBone = 0;
this.baseUnderstanding = 0;
this.coins = 0;
this.gold = 0;
this._yuanbao = 0;
this.potentials = 0;
this.artLevel = 1;
this.hpRemaining = 0;
this.hpLimit = 0;
this.mpRemaining = 0;
this.thirstRemaining = 0;
this.hungerRemaining = 0;
this.numDeaths = 0;
this.numStuffed = 0;
this.thirst0Time = 0;
this.level = 0;
this.taskObj = {};
this.finishTaskObj = {};
this.masterTaskId = 0;
this.fightTargetObj = {};
this.visitorTaskData = {};
this._itemObj = {};
this.type2Items = {};
this.equipObj = {};
this.masters = [];
this.equipments = {
1: null,
2: null,
3: null,
4: null,
5: null,
6: null,
7: null
};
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
this.saveTime = 0;
this.chatList = [];
this.taskLog = [];
this.requireTaskObj = {};
this.taskOrder = [];
this.fightTaskObj = {};
this.intimacyMap = {};
this.schoolIntimacyMap = {};
this.autoFightTaskId = 0;
this.transterFlag = !1;
this.fightKillState = 0;
this.npcDeadMap = {};
this.defeatVillainNum = 0;
this.deadNpc = {};
this.dartMonster = {};
this.killOrDart = 0;
this.washTime = 0;
this.chipNum = 0;
this.teleport = 0;
this.forbbidentMap = {};
this.endMonthCardTime = 0;
this.zhenyuan = 0;
this.sexState = 0;
this.isMaster = !1;
this.luckBase = 0;
this.escapeChBase = 0;
this.ageBase = 0;
this.evilness = 0;
this.thirstBase = 0;
this.hungerBase = 0;
this.nsResistBase = 0;
this.totalGameTime = 0;
this.originId = 1;
this.watching = !1;
this.goodEvilCamp = 0;
this.goodCamp = 10;
this.evilCamp = 11;
this.goodEvilPrestige = 0;
this.goodEvilContribution = 0;
this.goodEvilNpcLevel = 1;
this.skillSkinData = {};
this.storyId = 1;
this.itemSort = [];
this.skillSort = [];
this._itemCheck = {};
this._maxLevel = 0;
this.armStrong = 0;
this.shenFa = 0;
this.bone = 0;
this.understanding = 0;
this.hpBase = 0;
this.mpBase = 0;
this.hitChBase = 0;
this.dodgeBase = 0;
this.atkBase = 0;
this.defenseBase = 0;
this.exp = 0;
this.appearBase = 0;
this.mpTrained = 0;
}
Object.defineProperty(e.prototype, "uid", {
get: function() {
return this.roleID;
},
set: function(t) {
this.roleID = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "armStrong", {
get: function() {
return this._armStrong.value;
},
set: function(t) {
this._armStrong.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "shenFa", {
get: function() {
return this._shenFa.value;
},
set: function(t) {
this._shenFa.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "bone", {
get: function() {
return this._bone.value;
},
set: function(t) {
this._bone.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "understanding", {
get: function() {
return this._understanding.value;
},
set: function(t) {
this._understanding.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "hpBase", {
get: function() {
return this._hpBase.value;
},
set: function(t) {
this._hpBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "mpBase", {
get: function() {
return this._mpBase.value;
},
set: function(t) {
this._mpBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "hitChBase", {
get: function() {
return this._hitChBase.value;
},
set: function(t) {
this._hitChBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "dodgeBase", {
get: function() {
return this._dodgeBase.value;
},
set: function(t) {
this._dodgeBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "atkBase", {
get: function() {
return this._atkBase.value;
},
set: function(t) {
this._atkBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "defenseBase", {
get: function() {
return this._defenseBase.value;
},
set: function(t) {
this._defenseBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "exp", {
get: function() {
return this._exp.value;
},
set: function(t) {
this._exp.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "appearBase", {
get: function() {
return this._appearBase.value;
},
set: function(t) {
this._appearBase.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "mpTrained", {
get: function() {
return this._mpTrained.value;
},
set: function(t) {
this._mpTrained.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "luckNum", {
get: function() {
return this._luckNum.value;
},
set: function(t) {
this._luckNum.value = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "isvip", {
get: function() {
var t = !1;
p.TimeMgr.getSTimestamp() < this.endMonthCardTime && (t = !0);
return t;
},
set: function(t) {
this.endMonthCardTime = t;
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "yuanbao", {
get: function() {
return this._yuanbao;
},
set: function(t) {
null != t && (this._yuanbao = t);
},
enumerable: !1,
configurable: !0
});
Object.defineProperty(e.prototype, "maxLevel", {
get: function() {
var t = f.SkillTable.getMyRoleArtLv();
this._maxLevel < t && (this._maxLevel = t);
return this._maxLevel;
},
set: function(t) {
this._maxLevel = t;
},
enumerable: !1,
configurable: !0
});
e.prototype.setVipTime = function(t) {
this.endMonthCardTime = t;
};
e.prototype.getItemObj = function() {
return this._itemObj;
};
e.prototype.getStorableItemObj = function() {
var t = {};
for (var e in this._itemObj) {
var o = this._itemObj[e], i = n.getItem(o.itemId, "item");
75 != i.Effect && (t[e] = {
itemId: o.itemId,
numbers: o.numbers,
quality: i.quality
});
}
return t;
};
e.prototype.initBaseData = function() {
var t = n.getTable("basic_attribute");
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
e.prototype.setBaseHpAndMp = function() {
var e = n.getAttrlv1Conversion("hp"), o = n.getAgeStat("hp"), i = n.getAttrlv1Conversion("mp"), r = n.getAgeStat("mp"), s = n.getAttrlv1Conversion("thirsty"), l = n.getAttrlv1Conversion("hungry"), c = n.getAgeStat("thirst"), p = n.getAgeStat("hunger"), h = this.hpBase, u = this.mpBase, f = a.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, h, this.ageBase, o, e), d = a.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, u, this.ageBase, r, i);
this.hpRemaining = f;
this.hpLimit = f;
this.mpRemaining = d;
this.thirstRemaining = a.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, this.thirstBase, this.ageBase, c, s);
this.hungerRemaining = a.AttrLv2Calculate(this.armStrong, this.shenFa, this.bone, this.understanding, this.hungerBase, this.ageBase, p, l);
Promise.resolve().then(function() {
return t("../SkillTable");
}).then(function(t) {
for (var e = 1; e <= 8; e++) t.SkillTable.setSkill(e, 1);
});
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
this.potentials = 0;
this.coins = 0;
};
e.prototype.setItem = function(t, e) {
var o = h.playerInfo.entity;
if (1 != t) if (4001 != t) if (4003 != t) if (4002 != t) if (2 != t) {
var i = n.getItem(t, "item");
if (i) {
this._itemObj.hasOwnProperty(t) || (this._itemObj[t] = new s.IvItem(t, 0, i.quality));
this._itemObj[t].itemId = t;
this._itemObj[t].numbers += e;
}
if (i) {
this.type2Items.hasOwnProperty(i.Type) || (this.type2Items[i.Type] = {});
this.type2Items[i.Type][t] = this._itemObj[t].numbers;
}
this.onItemCh(t);
} else {
var r = parseInt(n.getConstByID(46));
this.evilness += e;
o.evilness += e;
if (this.evilness > r) {
this.evilness = r;
o.evilness = r;
} else if (this.evilness < -r) {
this.evilness = -r;
o.evilness = -r;
}
} else o.exp += e; else this.potentials += e; else this.coins += e; else this.gold += e;
};
e.prototype.onItemCh = function(t) {
for (var e in this._itemCheck) {
var o = this._itemCheck[e];
o.itemIds.indexOf(t) >= 0 && o.checkFunc(t);
}
};
e.prototype.forceItemCheck = function() {
for (var t in this._itemCheck) this._itemCheck[t].checkFunc();
};
e.prototype.registerItemCheck = function(t, e, o) {
e && e.length > 0 && o ? this._itemCheck[t] = {
itemIds: e,
checkFunc: o
} : this._itemCheck[t] && delete this._itemCheck[t];
};
e.prototype.clearItemCheck = function() {
this._itemCheck = {};
};
e.prototype.removeItem = function(t, e) {
var o = h.playerInfo.entity;
if (1 != t) if (4001 != t) if (4002 != t) if (4003 != t) if (2 != t) {
if (this._itemObj.hasOwnProperty(t)) {
var i = n.getItem(t, "item");
this._itemObj[t].numbers -= e;
this.type2Items[i.Type][t] = this._itemObj[t].numbers;
if (this._itemObj[t].numbers <= 0) {
delete this._itemObj[t];
delete this.type2Items[i.Type][t];
}
}
} else {
var r = n.getConstByID(46);
this.evilness -= e;
o.evilness -= e;
if (this.evilness < -r) {
this.evilness = -r;
o.evilness = -r;
}
} else o.exp >= e && (o.exp -= e); else this.potentials >= e && (this.potentials -= e); else this.coins >= e && (this.coins -= e); else {
this.gold -= e;
this.gold < 0 && (this.gold = 0);
}
};
e.prototype.getItemNum = function(t) {
var e = h.playerInfo.entity;
if (1 == t) return this.gold;
if (4001 == t) return this.coins;
if (4003 == t) return this.potentials;
if (4002 == t) return e.exp;
if (8888 == t) return this.yuanbao;
if (this._itemObj.hasOwnProperty(t)) return this._itemObj[t].numbers;
var o = 0, i = l.InventoryModel.getEquipmentInfo(t);
i && (o += i.num);
var n = l.InventoryModel.getSpecEqArrByItemID(t);
n && (o += n.length);
return o;
};
e.prototype.existEffectItem = function(t) {
var e = !1;
for (var o in this._itemObj) if (n.getItem(o, "item").Effect == t) {
e = !0;
break;
}
return e;
};
e.prototype.getItemNotEquipNum = function(t) {
var e = h.playerInfo.entity;
if (1 == t) return this.gold;
if (4001 == t) return this.coins;
if (4003 == t) return this.potentials;
if (4002 == t) return e.exp;
if (this._itemObj.hasOwnProperty(t)) return this._itemObj[t].numbers;
var o = 0, i = l.InventoryModel.getEquipmentInfo(t);
i && (o += i.num);
return o;
};
e.prototype.getSkillArt = function(t) {
var e = "", o = n.getItem(t, "level");
o && (e = r.getText(o.SkillEvaluate));
return e;
};
e.prototype.addRoleItem = function(t) {
t && this.setItem(t.id, t.quantity);
};
e.prototype.sortFriendList = function(t) {
t.sort(function(t, e) {
return e.friendLevel - t.friendLevel;
});
};
e.prototype.putOnEquipment = function(t, e) {
this.equipments && this.equipments.hasOwnProperty(t) && (this.equipments[t] = e);
if (1 == t) {
u.RoleOtherInfo.weaponskinId = 0;
h.playerInfo.entity.weaponskinId = 0;
if (!e) return;
var o = l.InventoryModel.getEquipmentInfo(e);
if (o && o.weaponSkinId) {
u.RoleOtherInfo.weaponskinId = o.weaponSkinId;
h.playerInfo.entity.weaponskinId = o.weaponSkinId;
}
}
};
e.prototype.setCurrentNpcData = function(t) {
var e = {
isRmd: !1
}, o = n.getItem(t, "npc");
for (var i in o) e[i] = o[i];
e.jineng = [ e.jineng[0], e.jineng[1] ];
e.qinggong = [ e.qinggong[0], e.qinggong[1] ];
e.neigong = [ e.neigong[0], e.neigong[1] ];
e.fistSkill = [ 1, e.jineng[1] ];
e.skillID2Level = c.MadUtilsTS.getNpcSkLvDic(e);
return e;
};
return e;
}();
o.RoleBaseInfo = new d();
cc._RF.pop();
}, {
"../../gameconfigs/CFMgr": "CFMgr",
"../../gameconfigs/LangMgr": "LangMgr",
"../../mgrs/TimeMgr": "TimeMgr",
"../../utils/MadNumber": "MadNumber",
"../../utils/MadUtils": "MadUtils",
"../../utils/MadUtilsTS": "MadUtilsTS",
"../InventoryModel": "InventoryModel",
"../RoleOtherInfo": "RoleOtherInfo",
"../SkillTable": "SkillTable",
"./IvItem": "IvItem",
"./PlayerInfo": "PlayerInfo"
} ],