RogueRoleModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c8d8dAmd7ZMV4NMD/C4f/oh", "RogueRoleModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.RogueRoleModel = void 0;
var i = t("./vos/RogueRoleInfo"), s = t("../../scripts/core/events/MessageCenter"), n = t("../../scripts/net/HttpConst"), r = t("../utils3/RogueUtils"), a = t("../../scripts/gameconfigs/CFMgr"), c = t("../../scripts/gameconfigs/LangMgr"), p = t("../../scripts/models/vos/IvItem"), l = t("../../scripts/gui/uicomponents/Alert"), h = t("../../scripts/utils/EvName"), u = t("../../scripts/mgrs/StoryDialogMgr"), d = t("../../scripts/mgrs/BundleMgr"), g = t("../../scripts/core/ui/mgrs/PopUpMgr"), m = t("../../scripts/mgrs/LayerMgr"), f = t("../../scripts/net/NetMgr"), y = t("../../scripts/mgrs/BattleMgr"), v = t("../../scripts/mgrs/LocalStorageMgr"), _ = t("../../scripts/models/vos/RoleBaseInfo"), M = function() {
function t() {
this.curItemId = 0;
this.waitPrecious = {};
this.protoMode = 0;
this._newPack = {};
this._marks = {
bag: !1,
item: !1,
skill: !1
};
}
t.prototype.init = function() {
var t = this;
s.MessageCenter.on(n.HttpConst.ROGUE_CHNG, function(e, o) {
var n = i.RogueRoleInfo.entity;
n && cc.log("Current HP status is: remain:" + n.hp.remaining + ", limit:" + n.hp.limit + ", max:" + n.hp.finalValue);
for (var r in o) {
var c = o[r];
switch (r) {
case "ivch":
for (var p in c) t.setItem(parseInt(p), c[p]);
break;

case "eqch":
var l = [];
for (var u in c) if (0 == c[u][0]) i.RogueRoleInfo.deleteEq(parseInt(u)); else {
var d = i.RogueRoleInfo.getEquipmentInfo(parseInt(u));
if (d && 1 == d.type) d.num = c[u][1][1]; else {
var g = i.RogueRoleInfo.parseEq(parseInt(u), c[u][1]);
i.RogueRoleInfo.addEq(g);
1 != a.getItem(g.itemID, "item").EquipType || l.includes(g.itemID) || l.push(g.itemID);
}
}
t._signNew("item", l);
break;

case "skch":
l = [];
for (var p in c) {
var m = parseInt(p);
a.getItem(m, "skill").Type1 < 3 && !i.RogueRoleInfo.getSkillItem(m) && l.push(m);
if (c[p][0] > 0) {
i.RogueRoleInfo.setSkill(m, c[p][0]);
i.RogueRoleInfo.setUpgrdPgr(m, c[p][1]);
i.RogueRoleInfo.setBrLv(m, c[p][2]);
} else 0 == c[p][0] && i.RogueRoleInfo.abolishSkill(m);
}
t._signNew("skill", l);
break;

case "knbag":
i.RogueRoleInfo.KnackObjs = c;
break;

case "eco":
if (c.hasOwnProperty("coins")) {
i.RogueRoleInfo.coins = c.coins;
s.MessageCenter.dispatch(h.EvName.ROGUE_REFRESH_COINS);
}
break;

case "attrch":
t.chAttr(c);
break;

case "eqskillch":
for (var f in c) i.RogueRoleInfo.entity.setEquippedSkill(f, c[f]);
break;

case "trch":
l = [];
for (var y in c) {
i.RogueRoleInfo.getPreciousNum(y) ? c[y] <= 0 && t.setItemChecked(parseInt(y), "precious") : l.push(parseInt(y));
i.RogueRoleInfo.setPrecious(y, c[y]);
}
t._signNew("precious", l);
break;

case "trGainBuff":
i.RogueRoleInfo.trGainBuff = c;
}
}
o.hasOwnProperty("skrl") && i.RogueRoleInfo.changeKnack(o.skrl);
t.checkWaitData(o);
}, this);
s.MessageCenter.on(n.HttpConst.ROGUE_USE_ITEM, function(e, o) {
if (1 == o.eRet) {
if (o.note.hasOwnProperty("skch")) {
var n = o.note.skch, r = 0;
for (var p in n) r = Number(p);
if (r > 0) {
var d = a.getItem(r, "skill");
l.default.show(c.getText(422).replace(/\[67\]/g, c.getText(d.Name)));
}
} else if (o.hasOwnProperty("rewardArray")) {
o.hasOwnProperty("getKnackIds") ? u.default.addShowRewardUI1(o.rewardArray, 0, o.equipObj, {}, null, o.getKnackIds) : u.default.addShowRewardUI1(o.rewardArray, 0, o.equipObj);
var g = [];
for (var p in o.rewardArray) g.push({
itemId: parseInt(p),
numbers: parseInt(o.rewardArray[p])
});
s.MessageCenter.dispatch(h.EvName.REWARD_ITEM, g);
} else o.hasOwnProperty("getKnackIds") && u.default.addShowRewardUI1({}, 0, {}, {}, null, o.getKnackIds);
s.MessageCenter.dispatch(h.EvName.USE_NEW_ITEM_EVENT, o);
if (o.hasOwnProperty("mpnum")) {
if (o.note.hasOwnProperty("attrch") && o.note.attrch.hasOwnProperty("mpTrained")) {
i.RogueRoleInfo.mpTrained;
i.RogueRoleInfo.mpTrained = o.note.attrch.mpTrained;
}
l.default.show(c.getText("4671").replace(/\[1\]/, o.mpnum));
} else if (o.hasOwnProperty("dogid")) {
var m = a.getItem(o.dogid, "npc");
l.default.show(c.getText(3231).replace(/\[1\]/, c.getText(m.NpcName)));
}
} else if (2 == o.eRet) ; else if (4 == o.eRet) {
if (t.curItemId > 0) {
var f = a.getItem(t.curItemId, "item"), y = c.getText("988").replace(/\[1\]/, f.Data3), v = a.getItem(f.Data2, "item");
y = y.replace(/\[2\]/, c.getText(v.Name));
l.default.show(y);
}
} else if (5 == o.eRet) l.default.show(c.getText(1333)); else if (6 == o.eRet) l.default.show(c.getText(1388)); else if (8 == o.eRet) l.default.show(c.getText(3430)); else if (10 == o.eRet) l.default.show(c.getText(3807)); else if (11 == o.eRet) l.default.show(c.getText(3807)); else if (13 == o.eRet) l.default.show(c.getText(5862)); else if (15 == o.eRet) {
var _ = o.delItemObj;
_ && l.default.showReward(_, 0, {}, {}, null, null, "6000572");
s.MessageCenter.dispatch(h.EvName.USE_NEW_ITEM_EVENT, o);
}
}, this);
s.MessageCenter.on(n.HttpConst.ROGUE_EQUIP_WEAPON, function(t, e) {
if (1 == e.eRet) {
s.MessageCenter.dispatch(h.EvName.CHANGE_ROLE_INFO);
s.MessageCenter.dispatch(h.EvName.UPDATE_PLAYER_EVENT);
}
}, this);
s.MessageCenter.on(n.HttpConst.ROGUE_CHANGE_SKNACK, function(t, e) {
if (11 == e.eRet) l.default.show(c.getText(7863)); else if (1 == e.eRet) {
e.hasOwnProperty("knackBag") && (i.RogueRoleInfo.KnackObjs = e.knackBag);
if (e.hasOwnProperty("skillGraspData")) for (var o in e.skillGraspData) i.RogueRoleInfo.QualitySkillMap[o] = e.skillGraspData[o];
}
cc.js.isEmptyObject(e.skillGraspData) || i.RogueRoleInfo.changeKnack(e.skillGraspData);
s.MessageCenter.dispatch(h.EvName.UPDATE_SKILL_GRASP);
}, this);
s.MessageCenter.on(n.HttpConst.ROGUE_SYNC_WAIT_DATA, function(e, o) {
if (1 == o.eRet) {
s.MessageCenter.dispatch(h.EvName.ROGUE_SYNC_END);
t.waitPrecious = {};
}
}, this);
};
t.prototype.checkWaitData = function(t) {
var e = [];
if (t.hasOwnProperty("waitTr")) {
this.waitPrecious = t.waitTr;
for (var o in this.waitPrecious) e.push(o);
}
e.length > 0 && this.reqSyncWaitData(e);
};
t.prototype.reqSyncWaitData = function(t) {
var e = i.RogueRoleInfo.entity;
if (e) {
cc.log("Changed HP status is: remain:" + e.hp.remaining + ", limit:" + e.hp.limit + ", max:" + e.hp.finalValue);
var o = {
waitTr: t,
curHp: e.hp.remaining,
curMp: e.mp.remaining,
maxhpLimit: e.hp.limit,
hpfinalValue: e.hp.finalValue
};
f.NetMgr.http.sendRequest(n.HttpConst.ROGUE_SYNC_WAIT_DATA, o, null, !1);
}
};
t.prototype.reqPutOnEquipment = function(t, e) {
var o = i.RogueRoleInfo.entity, s = {
EquipmentType: t,
itemID: e,
hp: o.hp.remaining,
hplmt: o.hp.limit,
gTime: o.totalGameTime.gameTime,
mp: o.mp.remaining,
hpfinVal: o.hp.finalValue
};
i.RogueRoleInfo.putOnEquipment(t, e);
f.NetMgr.http.sendReqWithMask(n.HttpConst.ROGUE_EQUIP_WEAPON, s);
};
t.prototype.doKnackChange = function(t, e) {
for (var o = i.RogueRoleInfo.getSkillKnack(t), s = 0, r = 0; r < e.length; r++) o.indexOf(e[r]) >= 0 && s++;
s != o.length && f.NetMgr.http.sendRequest(n.HttpConst.ROGUE_CHANGE_SKNACK, {
skillId: t,
knackIds: e
});
};
t.prototype.itemUsePopLayer = function(t) {
var e = this, o = a.getItem(t.itemId, "item");
if (!r.RogueUtils.useItem(o)) if (1 == o.Effect || 2 == o.Effect || 3 == o.Effect || 4 == o.Effect || 13 == o.Effect || 47 == o.Effect) d.default.prefabs.load("comUI/tanchuang/ChooseItemUI", cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer, 1, !0);
i.addComponent("RogueBatchUI").setData(o);
}); else {
if (33 == o.Effect) {
l.default.show(c.getText(3321).replace(/\[1\]/, c.getText(o.Name)), [ {
flag: 0,
name: c.getText(332)
}, {
flag: 1,
name: c.getText(333)
} ], function(i) {
0 == i && e.useItemFunc(t.itemId, o.Effect, 1);
});
return;
}
this.useItemFunc(t.itemId, o.Effect, 1);
}
};
t.prototype.useItemFunc = function(t, e, o, s) {
void 0 === o && (o = 0);
void 0 === s && (s = !1);
this.curItemId = t;
void 0 === s && (s = !1);
var r = {
itemID: t,
itemNum: o
};
if (2 == e) {
r.curHp = i.RogueRoleInfo.entity.hp.remaining;
r.maxhpLimit = i.RogueRoleInfo.entity.hp.limit;
} else if (3 == e) {
r.curMp = i.RogueRoleInfo.entity.mp.remaining;
r.maxmpLimit = i.RogueRoleInfo.entity.mp.limit;
} else if (6 == e) {
r.maxhpLimit = i.RogueRoleInfo.entity.hp.limit;
r.hpfinalValue = i.RogueRoleInfo.entity.hp.finalValue;
} else if (25 == e) {
r.curHp = i.RogueRoleInfo.entity.hp.remaining;
r.maxhpLimit = i.RogueRoleInfo.entity.hp.limit;
r.curMp = i.RogueRoleInfo.entity.mp.remaining;
r.maxmpLimit = i.RogueRoleInfo.entity.mp.limit;
} else if (23 == e) {
r.curHp = i.RogueRoleInfo.entity.hp.finalValue;
r.maxhpLimit = r.curHp;
r.curMp = i.RogueRoleInfo.entity.mp.finalValue;
r.maxmpLimit = r.curMp;
} else if (33 == e) {
r.curHp = i.RogueRoleInfo.entity.hp.remaining;
r.maxhpLimit = i.RogueRoleInfo.entity.hp.limit;
r.curMp = i.RogueRoleInfo.entity.mp.remaining;
r.maxmpLimit = i.RogueRoleInfo.entity.mp.limit;
r.hpfinalValue = i.RogueRoleInfo.entity.hp.finalValue;
} else 1 == e && (r.hg = i.RogueRoleInfo.entity.hunger.remaining);
f.NetMgr.http.sendReqWithMask(n.HttpConst.ROGUE_USE_ITEM, r);
};
t.prototype.setItem = function(t, e) {
var o = i.RogueRoleInfo.getItemObj();
if (e <= 0) {
if (o.hasOwnProperty(t)) {
var s = a.getItem(t, "item");
delete o[t];
i.RogueRoleInfo.type2Items.hasOwnProperty(s.Type) && delete i.RogueRoleInfo.type2Items[s.Type][t];
}
this.setItemChecked(t, "item");
} else if (s = a.getItem(t, "item")) {
o.hasOwnProperty(t) ? o[t].numbers = e : o[t] = new p.IvItem(t, e, s.quality);
i.RogueRoleInfo.type2Items.hasOwnProperty(s.Type) || (i.RogueRoleInfo.type2Items[s.Type] = {});
i.RogueRoleInfo.type2Items[s.Type][t] = o[t].numbers;
} else cc.log("no such item:" + t);
};
t.prototype.equipSkill = function(t, e) {
var o = i.RogueRoleInfo.entity, s = {
skillID: t,
skillType: e,
hp: o.hp.remaining,
hplmt: o.hp.limit
};
f.NetMgr.http.sendReqWithMask(n.HttpConst.ROGUE_EQUIP_SKILL, s);
};
t.prototype.chAttr = function(t) {
for (var e in t) switch (e) {
case "mpTrained":
i.RogueRoleInfo.entity.mpTrainedBonus.baseValue = t[e];
var o = r.RogueUtils.getMaxNGBonus();
i.RogueRoleInfo.entity.mpTrainedBonus.baseValue > o && (i.RogueRoleInfo.entity.mpTrainedBonus.baseValue = o);
break;

case "mpbase":
i.RogueRoleInfo.entity.mp.baseValue = t[e];
break;

case "hpbase":
i.RogueRoleInfo.entity.hp.baseValue = t[e];
break;

case "curmp":
i.RogueRoleInfo.entity.mp.setRemaining(t[e]);
break;

case "curhp":
i.RogueRoleInfo.entity.hp.setRemaining(t[e]);
break;

case "hplmt":
i.RogueRoleInfo.entity.hp.setLimit(t[e]);
break;

case "exp":
i.RogueRoleInfo.entity.exp = t[e];
break;

case "evil":
i.RogueRoleInfo.entity.evilness = t[e];
break;

case "school":
i.RogueRoleInfo.entity.school = t[e];
i.RogueRoleInfo.school = t[e];
break;

case "ndeath":
i.RogueRoleInfo.entity.numDeaths = t[e];
i.RogueRoleInfo.numDeaths = i.RogueRoleInfo.entity.numDeaths;
break;

case "hunger":
i.RogueRoleInfo.entity.hunger.remaining = t[e];
break;

case "nhgtimes":
i.RogueRoleInfo.entity.numStuffed = t[e];
break;

case "gtime":
i.RogueRoleInfo.entity.totalGameTime.gameTime = t[e];
break;

case "luck":
i.RogueRoleInfo.luckNum = t[e];
i.RogueRoleInfo.entity.luck = t[e];
break;

case "appearBase":
i.RogueRoleInfo.appearBase = t[e];
i.RogueRoleInfo.entity.appearBase = t[e];
break;

case "armStrong":
i.RogueRoleInfo.baseArmStrong = t[e];
i.RogueRoleInfo.armStrong = t[e];
i.RogueRoleInfo.setupEntity();
i.RogueRoleInfo.entity.hp.init();
i.RogueRoleInfo.entity.mp.init();
break;

case "shenFa":
i.RogueRoleInfo.baseShenFa = t[e];
i.RogueRoleInfo.shenFa = t[e];
i.RogueRoleInfo.setupEntity();
i.RogueRoleInfo.entity.hp.init();
i.RogueRoleInfo.entity.mp.init();
break;

case "bone":
i.RogueRoleInfo.baseBone = t[e];
i.RogueRoleInfo.bone = t[e];
i.RogueRoleInfo.setupEntity();
i.RogueRoleInfo.entity.hp.init();
i.RogueRoleInfo.entity.mp.init();
break;

case "savvy":
i.RogueRoleInfo.baseUnderstanding = t[e];
i.RogueRoleInfo.understanding = t[e];
i.RogueRoleInfo.setupEntity();
i.RogueRoleInfo.entity.hp.init();
i.RogueRoleInfo.entity.mp.init();
break;

case "hitChBase":
i.RogueRoleInfo.entity.hitChance.baseValue = t[e];
break;

case "dodgeBase":
i.RogueRoleInfo.entity.dodge.baseValue = t[e];
break;

case "atkBase":
i.RogueRoleInfo.entity.attack.baseValue = t[e];
break;

case "defenseBase":
i.RogueRoleInfo.entity.defense.baseValue = t[e];
break;

case "dregreeLevel":
i.RogueRoleInfo.degreeLv = t[e];
}
};
t.prototype.resetRoleAllData = function() {
i.RogueRoleInfo.armStrong = 0;
i.RogueRoleInfo.shenFa = 0;
i.RogueRoleInfo.bone = 0;
i.RogueRoleInfo.understanding = 0;
i.RogueRoleInfo.hpBase = 0;
i.RogueRoleInfo.mpBase = 0;
i.RogueRoleInfo.hitChBase = 0;
i.RogueRoleInfo.dodgeBase = 0;
i.RogueRoleInfo.atkBase = 0;
i.RogueRoleInfo.defenseBase = 0;
i.RogueRoleInfo.escapeChBase = 0;
i.RogueRoleInfo.ageBase = 0;
i.RogueRoleInfo.appearBase = 0;
i.RogueRoleInfo.evilness = 0;
i.RogueRoleInfo.school = 0;
i.RogueRoleInfo.hungerBase = 0;
i.RogueRoleInfo.nsResistBase = 0;
i.RogueRoleInfo.hpRemaining = 0;
i.RogueRoleInfo.hpLimit = 0;
i.RogueRoleInfo.mpRemaining = 0;
i.RogueRoleInfo.hungerRemaining = 0;
i.RogueRoleInfo.mpTrained = 0;
i.RogueRoleInfo.coins = 0;
i.RogueRoleInfo.totalGameTime = 0;
i.RogueRoleInfo.baseArmStrong = 0;
i.RogueRoleInfo.baseShenFa = 0;
i.RogueRoleInfo.baseBone = 0;
i.RogueRoleInfo.baseUnderstanding = 0;
i.RogueRoleInfo.cleanItem();
i.RogueRoleInfo.luckBase = 0;
i.RogueRoleInfo.exp = 0;
i.RogueRoleInfo.thirstBase = 0;
i.RogueRoleInfo.thirstRemaining = 0;
i.RogueRoleInfo.numDeaths = 0;
i.RogueRoleInfo.numStuffed = 0;
i.RogueRoleInfo.equipments = {
1: null,
2: null,
3: null,
4: null,
5: null,
6: null,
7: null
};
i.RogueRoleInfo.degreeLv = 0;
i.RogueRoleInfo.entity = null;
i.RogueRoleInfo.cleanSkill();
i.RogueRoleInfo.cleanPrecious();
for (var t = 1; t <= 9; t++) i.RogueRoleInfo.setSkill(t, 1);
i.RogueRoleInfo.equipmentDic = {};
i.RogueRoleInfo.equipByItemID = {};
this.curItemId = 0;
};
t.prototype.updateBasicAttr = function(t) {
i.RogueRoleInfo.sexId = parseInt(t.baseValueAy[3]) > 1 ? 0 : t.baseValueAy[3];
i.RogueRoleInfo.sexState = t.baseValueAy[3];
i.RogueRoleInfo.armStrong = t.baseValueAy[7];
i.RogueRoleInfo.shenFa = t.baseValueAy[8];
i.RogueRoleInfo.bone = t.baseValueAy[9];
i.RogueRoleInfo.understanding = t.baseValueAy[10];
i.RogueRoleInfo.hpBase = t.baseValueAy[11];
i.RogueRoleInfo.mpBase = t.baseValueAy[12];
i.RogueRoleInfo.hitChBase = t.baseValueAy[13];
i.RogueRoleInfo.dodgeBase = t.baseValueAy[14];
i.RogueRoleInfo.atkBase = t.baseValueAy[15];
i.RogueRoleInfo.defenseBase = t.baseValueAy[16];
i.RogueRoleInfo.luckBase = t.baseValueAy[17];
i.RogueRoleInfo.luckNum = t.baseValueAy[17];
i.RogueRoleInfo.exp = t.baseValueAy[18];
i.RogueRoleInfo.escapeChBase = t.baseValueAy[19];
i.RogueRoleInfo.ageBase = t.baseValueAy[20];
i.RogueRoleInfo.appearBase = t.baseValueAy[21];
i.RogueRoleInfo.evilness = t.baseValueAy[22];
i.RogueRoleInfo.school = t.baseValueAy[23];
i.RogueRoleInfo.hungerBase = t.baseValueAy[24];
i.RogueRoleInfo.thirstBase = t.baseValueAy[25];
i.RogueRoleInfo.nsResistBase = t.baseValueAy[26];
i.RogueRoleInfo.hpRemaining = Math.floor(t.baseValueAy[27]);
i.RogueRoleInfo.hpLimit = Math.floor(t.baseValueAy[28]);
i.RogueRoleInfo.mpRemaining = Math.floor(t.baseValueAy[29]);
i.RogueRoleInfo.thirstRemaining = t.baseValueAy[30];
i.RogueRoleInfo.hungerRemaining = t.baseValueAy[31];
i.RogueRoleInfo.mpTrained = t.baseValueAy[32];
i.RogueRoleInfo.coins = t.baseValueAy[35];
i.RogueRoleInfo.totalGameTime = t.baseValueAy[36];
i.RogueRoleInfo.baseArmStrong = t.baseValueAy[37];
i.RogueRoleInfo.baseShenFa = t.baseValueAy[38];
i.RogueRoleInfo.baseBone = t.baseValueAy[39];
i.RogueRoleInfo.baseUnderstanding = t.baseValueAy[40];
i.RogueRoleInfo.numDeaths = t.baseValueAy[41];
i.RogueRoleInfo.numStuffed = t.baseValueAy[42];
i.RogueRoleInfo.degreeLv = t.baseValueAy[49];
i.RogueRoleInfo.career = t.baseValueAy[50];
i.RogueRoleInfo.trGainBuff = t.baseValueAy[51];
};
t.prototype.setSaveAllItems = function(t) {
if (t.hasOwnProperty("itemObj")) for (var e in t.itemObj) parseInt(e) > 0 && parseInt(t.itemObj[e]) > 0 && i.RogueRoleInfo.setItem(parseInt(e), t.itemObj[e]);
};
t.prototype.updateEquipments = function(t) {
t.hasOwnProperty("equipments") && t.equipments && (i.RogueRoleInfo.equipments = t.equipments);
};
t.prototype.updateWeap2Skill = function(t) {
if (t.hasOwnProperty("WeapToSkill")) {
var e = t.WeapToSkill;
i.RogueRoleInfo.sType2SkillIDDic = e;
}
};
t.prototype.setPrecious = function(t) {
if (t.hasOwnProperty("treasure")) for (var e in t.treasure) i.RogueRoleInfo.precious[e] = t.treasure[e];
if (t.hasOwnProperty("waitTr")) {
this.waitPrecious = t.waitTr;
for (var e in t.waitTr) i.RogueRoleInfo.setTempPrecious(e, t.waitTr[e]);
}
};
t.prototype.setTalent = function(t) {
if (t.hasOwnProperty("talentMap")) {
var e = t.talentMap;
i.RogueRoleInfo.talentGainData = {};
for (var o in e) "data" == o ? i.RogueRoleInfo.talent = t.talentMap.data : i.RogueRoleInfo.talentGainData[o] = e[o];
}
};
t.prototype.updatePlayerData = function(t, e) {
this.resetRoleAllData();
i.RogueRoleInfo.difficulty = e;
i.RogueRoleInfo.initSnackData(t.skillGraspData);
i.RogueRoleInfo.initSkills(t.skillMap);
this.updateBasicAttr(t.info);
this.updateWeap2Skill(t);
this.updateEquipments(t);
this.setSaveAllItems(t);
this.setPrecious(t);
this.setTalent(t);
t.hasOwnProperty("equips") && i.RogueRoleInfo.parseEqData(t.equips);
i.RogueRoleInfo.setupEntity();
var o = i.RogueRoleInfo.entity;
o.hp.limit = i.RogueRoleInfo.hpLimit;
o.hp.remaining = i.RogueRoleInfo.hpRemaining;
o.mp.remaining = i.RogueRoleInfo.mpRemaining;
i.RogueRoleInfo.lateDealPrecious();
this.checkWaitData(t);
this.initTipData();
};
t.prototype.getQuickUseItem = function(t) {
var e = {
0: [ 2, 6 ],
1: [ 3 ],
2: [ 24 ],
3: [ 23, 25, 33 ]
}, o = [], s = i.RogueRoleInfo.type2Items[2];
this.getCurQuickUseItems();
for (var n in s) {
var r = a.getItem(n, "item");
if (e[t].indexOf(parseInt(r.Effect)) >= 0 && (0 == r.combat_type || r.combat_type == y.BattleMgr.mode + 1) && s[n] > 0) {
var c = {
id: parseInt(n),
num: s[n],
Effect: r.Effect,
cd: 0,
Data1: r.Data1
};
o.push(c);
}
}
0 == t ? o.sort(function(t, e) {
return t.Effect > e.Effect ? 1 : t.Effect < e.Effect ? -1 : t.id < e.id ? 1 : t.id > e.id ? -1 : 0;
}) : 1 == t ? o.sort(function(t, e) {
return parseInt(e.Data1) - parseInt(t.Data1);
}) : 3 == t && o.sort(function(t, e) {
return parseInt(t.Effect) - parseInt(e.Effect);
});
return o;
};
t.prototype.addQuickUseItem = function(t) {
var e = i.RogueRoleInfo.roleID, o = [];
if (cc.sys.localStorage.getItem(e + "$%#RQItem&*@")) {
var n = cc.sys.localStorage.getItem(e + "$%#RQItem&*@");
o = JSON.parse(n);
}
o.push(t);
var r = JSON.stringify(o);
cc.sys.localStorage.setItem(e + "$%#RQItem&*@", r);
s.MessageCenter.dispatch(h.EvName.REMOVE_QUICK_USE_ITEM_EVENT, {});
s.MessageCenter.dispatch(h.EvName.UPDATE_QUICK_USE_ITEM_EVENT, {});
};
t.prototype.removeQuickUseItem = function(t) {
var e = i.RogueRoleInfo.roleID, o = [];
if (cc.sys.localStorage.getItem(e + "$%#RQItem&*@")) {
var n = cc.sys.localStorage.getItem(e + "$%#RQItem&*@");
t < (o = JSON.parse(n)).length && o.splice(t, 1);
}
var r = JSON.stringify(o);
cc.sys.localStorage.setItem(e + "$%#RQItem&*@", r);
s.MessageCenter.dispatch(h.EvName.UPDATE_QUICK_USE_ITEM_EVENT, {});
};
t.prototype.getSetQuickItems = function() {
var t = [], e = i.RogueRoleInfo.roleID, o = [];
if (cc.sys.localStorage.getItem(e + "$%#RQItem&*@")) {
var s = cc.sys.localStorage.getItem(e + "$%#RQItem&*@");
o = JSON.parse(s);
for (var n = 0; n < o.length; n++) this.itemsGetAllNum(parseInt(o[n])) && t.push({
id: o[n],
rank: t.length + 1,
on: !1
});
}
return t;
};
t.prototype.getCurQuickUseItems = function() {
var t = [], e = i.RogueRoleInfo.roleID;
if (cc.sys.localStorage.getItem(e + "$%#RQItem&*@")) for (var o = cc.sys.localStorage.getItem(e + "$%#RQItem&*@"), s = JSON.parse(o), n = 0; n < s.length; n++) this.itemsGetAllNum(parseInt(s[n])) && t.push(s[n]);
return t;
};
t.prototype.fightUseItems = function(t) {
for (var e = [], o = i.RogueRoleInfo.type2Items[2], s = this.getCurQuickUseItems(), n = 0; n < s.length; n++) {
var r = a.getItem(s[n], "item");
if ((0 == r.combat_type || r.combat_type == y.BattleMgr.mode + 1) && o[s[n]] > 0) {
var c = {
id: parseInt(s[n]),
num: o[s[n]],
cd: t.getItemCD(s[n]),
avail: !0
};
e.push(c);
}
}
e.sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
return e;
};
t.prototype.langHFightUseItems = function(t) {
for (var e = [], o = this.getCurQuickUseItems(), i = 0; i < o.length; i++) {
var s = a.getItem(o[i], "item");
if (0 == s.combat_type || s.combat_type == y.BattleMgr.mode + 1) {
var n = this.itemsGetAllNum(o[i]);
if (n > 0) {
var r = {
id: parseInt(o[i]),
num: n,
cd: t.getItemCD(o[i]),
avail: !0
};
e.push(r);
}
}
}
e.sort(function(t, e) {
return t.cd > 0 ? 1 : e.cd > 0 ? -1 : 0;
});
return e;
};
t.prototype.itemsGetAllNum = function(t) {
return i.RogueRoleInfo.getItemNum(t);
};
t.prototype.getNewTips = function(t) {
return this._newPack.hasOwnProperty(t) && this._newPack[t].length > 0 ? this._newPack[t] : null;
};
t.prototype.checkNewTip = function(t) {
var e = this.getNewTips(t);
return !!(e && e.length > 0);
};
t.prototype._signNew = function(t, e) {
if (!(e.length <= 0)) {
this._newPack.hasOwnProperty(t) || (this._newPack[t] = []);
for (var o = this._newPack[t], i = 0; i < e.length; i++) o.includes(e[i]) || o.push(e[i]);
this.updateMarks(!0);
v.LocalStorageMgr.setItem("rogueNewTip" + _.RoleBaseInfo.roleID, JSON.stringify(this._newPack) + "|" + JSON.stringify(this._marks));
}
};
t.prototype.updateMarks = function(t) {
var e = !1;
for (var o in this._marks) {
var i = !1;
switch (o) {
case "bag":
i = this.checkNewTip("item") || this.checkNewTip("skill") || this.checkNewTip("precious");
break;

case "item":
i = this.checkNewTip("precious") || this.checkNewTip("item");
break;

default:
i = this.checkNewTip(o);
}
var n = this._marks[o];
this._marks[o] = (t || this._marks[o]) && i;
n != this._marks[o] && (e = !0);
}
e && s.MessageCenter.dispatch(h.EvName.SHOW_NEW_ITEMS);
};
t.prototype.checkNewTipBtn = function(t) {
return !!this._marks.hasOwnProperty(t) && this._marks[t];
};
t.prototype.getItemNewTag = function(t, e) {
var o = parseInt(t);
return this._newPack.hasOwnProperty(e) ? this._newPack[e].indexOf(o) + 1 : 0;
};
t.prototype.setItemChecked = function(t, e) {
var o = this._newPack[e];
if (o && !(o.length <= 0)) {
var i = !1;
if (Array.isArray(t)) {
if (t.length <= 0) return;
for (var s = 0; s < t.length; s++) if ((n = o.indexOf(parseInt(t[s]))) >= 0) {
i = !0;
o.splice(n, 1);
}
} else {
var n;
if ((n = o.indexOf(parseInt(t))) >= 0) {
i = !0;
o.splice(n, 1);
}
}
if (i) {
this.updateMarks(!1);
v.LocalStorageMgr.setItem("rogueNewTip" + _.RoleBaseInfo.roleID, JSON.stringify(this._newPack) + "|" + JSON.stringify(this._marks));
}
}
};
t.prototype.setBtnChecked = function(t) {
if (this._marks.hasOwnProperty(t)) {
this._marks[t] = !1;
s.MessageCenter.dispatch(h.EvName.SHOW_NEW_ITEMS);
v.LocalStorageMgr.setItem("rogueNewTip" + _.RoleBaseInfo.roleID, JSON.stringify(this._newPack) + "|" + JSON.stringify(this._marks));
}
};
t.prototype.initTipData = function() {
var t = v.LocalStorageMgr.getItem("rogueNewTip" + _.RoleBaseInfo.roleID);
if (t && t.length > 2) {
var e = t.split("|"), o = JSON.parse(e[0]);
this._newPack = o;
o = JSON.parse(e[1]);
this._marks = o;
}
};
t.prototype.clearTipData = function() {
this._newPack = {};
this._marks = {
bag: !1,
item: !1,
skill: !1
};
v.LocalStorageMgr.removeItem("rogueNewTip" + _.RoleBaseInfo.roleID);
};
return t;
}();
o.RogueRoleModel = new M();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BattleMgr": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/LocalStorageMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/models/vos/IvItem": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../utils3/RogueUtils": "RogueUtils",
"./vos/RogueRoleInfo": "RogueRoleInfo"
} ],