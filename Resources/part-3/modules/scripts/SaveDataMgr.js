SaveDataMgr: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c9500PYk2xDubavkHXxEvsm", "SaveDataMgr");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.SaveDataMgr = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../models/AchieveModel"), r = t("../models/DartModel"), a = t("../models/GameStates"), s = t("../models/InhertEquipModel"), l = t("../models/InventoryDB"), c = t("../models/InventoryModel"), p = t("../models/JinmaiModel"), h = t("../models/MakeUpModel"), u = t("../models/MarryHouseModel"), f = t("../models/MarryModel"), d = t("../models/RoleOtherInfo"), g = t("../models/RumorModel"), m = t("../models/SkillTable"), y = t("../models/UserModel"), v = t("../models/vos/RoleBaseInfo"), _ = t("./LocalStorageMgr"), S = t("../models/StealModel"), M = t("../models/NpcDeadModel"), I = t("../models/HangUpModel"), E = t("../models/NonBattleBuffModel"), T = t("../models/SkillUpgradeModel"), b = t("../models/TrainingMpModel"), C = t("../models/AdModel"), A = t("../models/FishingModel"), k = t("../models/WorldBossModel"), N = t("../models/InstDungeonModel"), R = t("../models/TreasureModel"), D = t("../models/ActiveModel"), P = t("../models/TeamModel"), O = t("../models/GuestModel"), B = t("../models/IceBedModel"), w = t("../models/HouseAdventModel"), L = t("../models/ChildrenModel"), U = t("../models/WorldChatModel"), x = t("../models/MultiPlayerModel"), F = t("../models/TowerModel"), H = t("../models/HomePlantModel"), j = t("../models/CopyTeamModel"), G = t("../models/StoreModel"), q = t("../models/HalloweenModel"), V = t("../gui/guidUI/GuideMgr"), W = t("../models/ChatVSFightModel"), K = t("../models/ChangeBirthModel"), Y = t("../models/NewYearActiveModel"), Q = t("../models/BrushNpcModel"), J = t("../models/SchoolModel"), z = t("../models/SchoolSquareModel"), X = t("../models/SServerFightModel"), Z = t("../models/wSocket/WebSocketModel"), $ = t("../models/CopyCollectModel"), tt = t("../models/TaskModel"), et = t("../models/InnManageModel"), ot = t("../models/PartnerModel"), it = function() {
function e() {
this.idleData = null;
}
e.prototype.resetRoleAllData = function() {
v.RoleBaseInfo.svver = "";
v.RoleBaseInfo.armStrong = 0;
v.RoleBaseInfo.shenFa = 0;
v.RoleBaseInfo.bone = 0;
v.RoleBaseInfo.understanding = 0;
v.RoleBaseInfo.hpBase = 0;
v.RoleBaseInfo.mpBase = 0;
v.RoleBaseInfo.hitChBase = 0;
v.RoleBaseInfo.dodgeBase = 0;
v.RoleBaseInfo.atkBase = 0;
v.RoleBaseInfo.defenseBase = 0;
v.RoleBaseInfo.luckBase = 0;
v.RoleBaseInfo.exp = 0;
v.RoleBaseInfo.escapeChBase = 0;
v.RoleBaseInfo.ageBase = 0;
v.RoleBaseInfo.appearBase = 0;
v.RoleBaseInfo.evilness = 0;
v.RoleBaseInfo.school = 0;
v.RoleBaseInfo.hungerBase = 0;
v.RoleBaseInfo.thirstBase = 0;
v.RoleBaseInfo.nsResistBase = 0;
v.RoleBaseInfo.hpRemaining = 0;
v.RoleBaseInfo.hpLimit = 0;
v.RoleBaseInfo.mpRemaining = 0;
v.RoleBaseInfo.thirstRemaining = 0;
v.RoleBaseInfo.hungerRemaining = 0;
v.RoleBaseInfo.mpTrained = 0;
v.RoleBaseInfo.potentials = 0;
v.RoleBaseInfo.coins = 0;
v.RoleBaseInfo.totalGameTime = 0;
v.RoleBaseInfo.baseArmStrong = 0;
v.RoleBaseInfo.baseShenFa = 0;
v.RoleBaseInfo.baseBone = 0;
v.RoleBaseInfo.baseUnderstanding = 0;
v.RoleBaseInfo._itemObj = {};
v.RoleBaseInfo.masters = [];
v.RoleBaseInfo.equipObj = {};
v.RoleBaseInfo.type2Items = {};
v.RoleBaseInfo.taskObj = {};
v.RoleBaseInfo.finishTaskObj = {};
v.RoleBaseInfo.taskOrder.length = 0;
v.RoleBaseInfo.masterTaskId = 0;
v.RoleBaseInfo.numDeaths = 0;
v.RoleBaseInfo.numStuffed = 0;
v.RoleBaseInfo.thirst0Time = 0;
v.RoleBaseInfo.visitorTaskData = {};
v.RoleBaseInfo.chatList = [];
v.RoleBaseInfo.equipments = {
1: null,
2: null,
3: null,
4: null,
5: null,
6: null,
7: null
};
v.RoleBaseInfo.taskLog = [];
v.RoleBaseInfo.intimacyMap = {};
v.RoleBaseInfo.schoolIntimacyMap = {};
v.RoleBaseInfo.npcDeadMap = {};
v.RoleBaseInfo.deadNpc = {};
v.RoleBaseInfo.dartMonster = {};
v.RoleBaseInfo.killOrDart = 0;
v.RoleBaseInfo.washTime = 0;
v.RoleBaseInfo.teleport = 0;
v.RoleBaseInfo.forbbidentMap = {};
v.RoleBaseInfo.requireTaskObj = {};
v.RoleBaseInfo.chipNum = 0;
v.RoleBaseInfo.originId = 1;
v.RoleBaseInfo.goodEvilCamp = 0;
v.RoleBaseInfo.goodEvilPrestige = 0;
v.RoleBaseInfo.goodEvilContribution = 0;
v.RoleBaseInfo.itemSort = [];
v.RoleBaseInfo.skillSort = [];
Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/GoodEvilMgr");
}).then(function(t) {
t.GoodEvilMgr.clearTask();
});
d.RoleOtherInfo.outSchoolAy = [];
d.RoleOtherInfo.firstCreateRole = 0;
m.SkillTable.destroy();
for (var e = 1; e <= 9; e++) m.SkillTable.setSkill(e, 1);
d.RoleOtherInfo.buyTimes = 0;
d.RoleOtherInfo.chipTimes = 0;
d.RoleOtherInfo.chipMaxTimes = 20;
d.RoleOtherInfo.serverTime = 0;
d.RoleOtherInfo.activeObj = [ 0, 0 ];
d.RoleOtherInfo.curGameT = 0;
d.RoleOtherInfo.buyAgeTime = 0;
d.RoleOtherInfo.isUntie = !1;
d.RoleOtherInfo.isStayState = !1;
d.RoleOtherInfo.isOpenNoticeTips = !0;
cc.sys.localStorage.setItem(v.RoleBaseInfo.roleID + "skipTigerAnimFlip", JSON.stringify(!1));
cc.sys.localStorage.setItem(v.RoleBaseInfo.roleID + "skipTigerAnimRefresh", JSON.stringify(!1));
cc.sys.localStorage.setItem(v.RoleBaseInfo.roleID + "hangTaskBoxTisp1", JSON.stringify(!1));
cc.sys.localStorage.setItem(v.RoleBaseInfo.roleID + "hangTaskBoxTisp2", JSON.stringify(!1));
};
e.prototype.setRoleSendData = function(t) {
if (t.hasOwnProperty("skillMap") && t.skillMap) {
var e = t.skillMap, o = {};
for (var i in e) {
var n = {
lv: e[i][0],
pgr: e[i][1],
brlv: e[i][2]
};
o[i] = n;
}
t.skillMap = o;
}
};
e.prototype.killRoleClear = function() {
_.LocalStorageMgr.removeItem(v.RoleBaseInfo.roleID + "$#&T");
_.LocalStorageMgr.removeItem(v.RoleBaseInfo.roleID + "$#&A");
_.LocalStorageMgr.removeItem("Legacy" + v.RoleBaseInfo.roleID);
_.LocalStorageMgr.removeItem(v.RoleBaseInfo.userAccount + "_nbbm");
u.MarryHouseModel.destroy();
r.DartModel.destroy();
a.GameStates.destroy();
S.StealModel.destroy();
V.GuideMgr.destroy();
};
e.prototype.updateBasicAttr = function(t) {
"" != t.baseValueAy[0] && (v.RoleBaseInfo.userAccount = t.baseValueAy[0]);
v.RoleBaseInfo.userName = t.baseValueAy[1];
v.RoleBaseInfo.birthPlaceId = t.baseValueAy[2];
v.RoleBaseInfo.sexId = parseInt(t.baseValueAy[3]) > 1 ? 0 : t.baseValueAy[3];
v.RoleBaseInfo.sexState = t.baseValueAy[3];
v.RoleBaseInfo.birthIdId = t.baseValueAy[4];
v.RoleBaseInfo.appearId = t.baseValueAy[5];
v.RoleBaseInfo.talentId = t.baseValueAy[6];
v.RoleBaseInfo.armStrong = t.baseValueAy[7];
v.RoleBaseInfo.shenFa = t.baseValueAy[8];
v.RoleBaseInfo.bone = t.baseValueAy[9];
v.RoleBaseInfo.understanding = t.baseValueAy[10];
v.RoleBaseInfo.hpBase = t.baseValueAy[11];
v.RoleBaseInfo.mpBase = t.baseValueAy[12];
v.RoleBaseInfo.hitChBase = t.baseValueAy[13];
v.RoleBaseInfo.dodgeBase = t.baseValueAy[14];
v.RoleBaseInfo.atkBase = t.baseValueAy[15];
v.RoleBaseInfo.defenseBase = t.baseValueAy[16];
v.RoleBaseInfo.luckBase = t.baseValueAy[17];
v.RoleBaseInfo.exp = t.baseValueAy[18];
v.RoleBaseInfo.escapeChBase = t.baseValueAy[19];
v.RoleBaseInfo.ageBase = t.baseValueAy[20];
v.RoleBaseInfo.appearBase = t.baseValueAy[21];
v.RoleBaseInfo.evilness = t.baseValueAy[22];
v.RoleBaseInfo.school = t.baseValueAy[23];
v.RoleBaseInfo.hungerBase = t.baseValueAy[24];
v.RoleBaseInfo.thirstBase = t.baseValueAy[25];
v.RoleBaseInfo.nsResistBase = t.baseValueAy[26];
v.RoleBaseInfo.hpRemaining = Math.floor(t.baseValueAy[27]);
v.RoleBaseInfo.hpLimit = Math.floor(t.baseValueAy[28]);
v.RoleBaseInfo.mpRemaining = Math.floor(t.baseValueAy[29]);
v.RoleBaseInfo.thirstRemaining = t.baseValueAy[30];
v.RoleBaseInfo.hungerRemaining = t.baseValueAy[31];
v.RoleBaseInfo.mpTrained = t.baseValueAy[32];
v.RoleBaseInfo.artLevel = t.baseValueAy[33];
v.RoleBaseInfo.potentials = null == t.baseValueAy[34] ? 0 : t.baseValueAy[34];
v.RoleBaseInfo.coins = t.baseValueAy[35];
v.RoleBaseInfo.totalGameTime = t.baseValueAy[36];
v.RoleBaseInfo.baseArmStrong = t.baseValueAy[37];
v.RoleBaseInfo.baseShenFa = t.baseValueAy[38];
v.RoleBaseInfo.baseBone = t.baseValueAy[39];
v.RoleBaseInfo.baseUnderstanding = t.baseValueAy[40];
v.RoleBaseInfo.numDeaths = t.baseValueAy[41];
v.RoleBaseInfo.numStuffed = t.baseValueAy[42];
v.RoleBaseInfo.thirst0Time = t.baseValueAy[43];
d.RoleOtherInfo.outSchoolAy = t.baseValueAy[47];
v.RoleBaseInfo.zhenyuan = t.hasOwnProperty("veinObj") ? t.veinObj[0] : 0;
v.RoleBaseInfo.isMaster = !1;
x.MultiPlayerModel.pvpFightValue = t.hasOwnProperty("power") ? parseInt(t.power) : 10;
v.RoleBaseInfo.maxLevel = t.maxArtLevel ? t.maxArtLevel : 0;
};
e.prototype.updateEquipments = function(t) {
t.hasOwnProperty("equipments") && t.equipments && (v.RoleBaseInfo.equipments = t.equipments);
};
e.prototype.updateEqData = function(t) {
for (var e in t.equips) c.InventoryModel.updateEq(parseInt(e), t.equips[e]);
t.inherit && s.InhertEquipModel.setInhertEquip(t.inherit);
};
e.prototype.updateWeap2Skill = function(t) {
if (t.hasOwnProperty("WeapToSkill")) {
var e = t.WeapToSkill;
v.RoleBaseInfo.sType2SkillIDDic = e;
}
};
e.prototype.updatePlayerData = function(e) {
this.resetModel();
this.resetRoleAllData();
this.updateBasicAttr(e);
this.updateWeap2Skill(e);
this.updateEquipments(e);
this.setMasterDatas(e);
this.setSaveAllItems(e);
this.setSaveAllTaskDatas(e);
this.setSaveInitimacyDatas(e);
this.setSaveTaskLogDatas(e);
e.hasOwnProperty("PlayerTaskTimeObj") && Q.BrushNpcModel.initTaskInfo(e.PlayerTaskTimeObj);
e.hasOwnProperty("isUntie") && (d.RoleOtherInfo.isUntie = e.isUntie);
e.hasOwnProperty("schoolTitle") && (d.RoleOtherInfo.hastitleLevel = e.schoolTitle);
v.RoleBaseInfo.hastitle = 1 == e.schoolLevelFlag;
e.hasOwnProperty("isStayState") && (d.RoleOtherInfo.isStayState = e.isStayState);
e.OnhookObj && e.OnhookObj.hasOwnProperty("isCollective") && (z.SchoolSquareModel.isCollective = e.OnhookObj.isCollective);
e.hasOwnProperty("intoSchool") && (z.SchoolSquareModel.intoSchool = e.intoSchool);
e.hasOwnProperty("isSchoolAward") && (z.SchoolSquareModel.isSchoolAward = e.isSchoolAward);
e.OnhookObj && e.OnhookObj.hasOwnProperty("intoSchool") && (z.SchoolSquareModel.intoSchool = e.OnhookObj.intoSchool);
e.hasOwnProperty("surplusTime") && (z.SchoolSquareModel.surplusTime = e.surplusTime);
e.hasOwnProperty("isLevelAddtion") && (z.SchoolSquareModel.sitDownCount = 1);
e.OnhookObj && e.OnhookObj.hasOwnProperty("surplusTime") && (z.SchoolSquareModel.surplusTime = e.OnhookObj.surplusTime);
e.hasOwnProperty("originId") && (v.RoleBaseInfo.originId = e.originId);
e.hasOwnProperty("equipLocks") && c.InventoryModel.setLockEquips(e.equipLocks);
e.hasOwnProperty("goodAndEvilData") && Promise.resolve().then(function() {
return t("../../scripts3/model3/GoodEvilModel");
}).then(function(t) {
t.GoodEvilModel.setData(e.goodAndEvilData);
});
e.hasOwnProperty("showBoxs") && Promise.resolve().then(function() {
return t("../../scripts3/model3/MapBoxModel");
}).then(function(t) {
t.MapBoxModel.showBoxs = e.showBoxs;
});
e.hasOwnProperty("isMaster") && (J.SchoolModel.idType = e.isMaster ? 2 : 1);
e.hasOwnProperty("huaweiCode") && (d.RoleOtherInfo.transferCode = e.huaweiCode);
e.hasOwnProperty("bindingSwitch") && (d.RoleOtherInfo.waitBind = !0);
e.hasOwnProperty("welfareCode") && (d.RoleOtherInfo.welfareCode = e.welfareCode);
e.hasOwnProperty("skillSkinData") && (v.RoleBaseInfo.skillSkinData = e.skillSkinData);
e.hasOwnProperty("enterRewardState") && (d.RoleOtherInfo.byRewardState = e.enterRewardState);
e.hasOwnProperty("reputationLevelId") && (d.RoleOtherInfo.rogueRank = e.reputationLevelId);
e.hasOwnProperty("fashionEffect") && (d.RoleOtherInfo.fashionEffect = e.fashionEffect);
if (e.hasOwnProperty("wId") && e.hasOwnProperty("wArr")) {
d.RoleOtherInfo.wId = e.wArr.length > 0 ? e.wId : -1;
d.RoleOtherInfo.wArr = e.wArr;
}
e.hasOwnProperty("itemSort") && (v.RoleBaseInfo.itemSort = e.itemSort);
e.hasOwnProperty("skillSort") && (v.RoleBaseInfo.skillSort = e.skillSort);
if (v.RoleBaseInfo.equipments[1]) {
var o = c.InventoryModel.getEquipmentInfo(v.RoleBaseInfo.equipments[1]);
o && o.weaponSkinId && (d.RoleOtherInfo.weaponskinId = o.weaponSkinId);
}
d.RoleOtherInfo.setActivityData(80, e.transGiftShow);
e.hasOwnProperty("torchTs") && e.hasOwnProperty("torchEndTimes") && d.RoleOtherInfo.setActivityData(81, e.torchTs, e.torchEndTimes);
e.hasOwnProperty("brewTs") && e.hasOwnProperty("brewEndTimes") && d.RoleOtherInfo.setActivityData(83, e.brewTs, e.brewEndTimes[1]);
v.RoleBaseInfo.storyId = e.branchId ? e.branchId : 1;
this.updateSkills(e);
e.hasOwnProperty("PlayerEquip") && c.InventoryModel.parseEqData(e.PlayerEquip);
var i;
i = e.hasOwnProperty("gemData") ? e.gemData : {};
c.InventoryModel.parseCrystalData(i, !0);
s.InhertEquipModel.setInhertEquip(e.hasOwnProperty("inheritObj") ? e.inheritObj : {});
c.InventoryModel.checkNewItemsState();
tt.TaskModel.checkNewTasksState();
f.MarryModel.setRoleMarryInfo(e.hasOwnProperty("marryObj") ? e.marryObj : {});
f.MarryModel.setStorageData(e.hasOwnProperty("storageObj") ? e.storageObj : {});
y.UserModel.setupEntity();
var m = y.UserModel.entity, _ = f.MarryModel.cycleData;
if (_ && _.length >= 5) {
m.strength.baseValue += _[7][0] + _[8][0];
m.shenfa.baseValue += _[7][1] + _[8][1];
m.gengu.baseValue += _[7][2] + _[8][2];
m.perception.baseValue += _[7][3] + _[8][3];
}
e.veinObj && p.JinmaiModel.parseMeridianInfo(e.veinObj[1]);
m.hp.limit = v.RoleBaseInfo.hpLimit;
m.hp.remaining = v.RoleBaseInfo.hpRemaining;
m.mp.remaining = v.RoleBaseInfo.mpRemaining;
a.GameStates.read();
if (e.hasOwnProperty("OnhookObj")) {
cc.log("========OnhookObj=========", e.OnhookObj);
this.idleData = e.OnhookObj;
v.RoleBaseInfo.endMonthCardTime = this.idleData.endMonthCardTime;
l.InventoryDB.setGold(this.idleData.curGold);
l.InventoryDB.setChips(this.idleData.hasOwnProperty("curJetton") ? this.idleData.curJetton : 0);
l.InventoryDB.setWashTime(this.idleData.hasOwnProperty("washTimes") ? this.idleData.washTimes : 0);
l.InventoryDB.setTransfer(this.idleData);
d.RoleOtherInfo.setYoungAgeTime(this.idleData.hasOwnProperty("youngTimes") ? this.idleData.youngTimes : 0);
}
if (e.hasOwnProperty("noticeArr")) {
g.RumorModel.onGetSpecialEvents(e.noticeArr[0]);
g.RumorModel.onPrivateEvents(e.noticeArr[1]);
}
r.DartModel.read();
h.MakeUpModel.read(e.titivateObj);
d.RoleOtherInfo.setRoleInfo(e);
u.MarryHouseModel.read();
n.AchieveModel.setAchieveData(e.hasOwnProperty("titleObj") ? e.titleObj : {});
d.RoleOtherInfo.randomNpcLevel = e.hasOwnProperty("playerState") ? e.playerState : 2;
d.RoleOtherInfo.rechargeLimitArr = e.hasOwnProperty("paySign") ? e.paySign : [];
e.hasOwnProperty("chatData") && W.ChatVSFightModel.setNewServerUID(e.chatData);
e.hasOwnProperty("wulinData") && Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/WuLinAssemblyMgr");
}).then(function(t) {
t.WuLinAssemblyMgr.setNewServerUID(e.wulinData);
});
Promise.resolve().then(function() {
return t("../models/AdModel");
}).then(function(t) {
if (e.hasOwnProperty("advertSharingSwitch")) {
t.AdModel.openAd = e.advertSharingSwitch[0];
t.AdModel.openShare = e.advertSharingSwitch[1];
d.RoleOtherInfo.openLogOff = e.advertSharingSwitch[2];
t.AdModel.openLhAd = e.advertSharingSwitch[3];
t.AdModel.openTapTap = e.advertSharingSwitch[4];
} else {
t.AdModel.openAd = !1;
t.AdModel.openShare = !1;
t.AdModel.openLhAd = !1;
d.RoleOtherInfo.openLogOff = !1;
t.AdModel.openTapTap = !1;
}
});
e.hasOwnProperty("escLogOff") && (d.RoleOtherInfo.logOffTip = !0);
Promise.resolve().then(function() {
return t("../models/DriverModel");
}).then(function(t) {
t.DriverModel.initMountState();
});
e.hasOwnProperty("totalrecharge") && (d.RoleOtherInfo.chargeNum = e.totalrecharge);
e.hasOwnProperty("achieveRateId") && (d.RoleOtherInfo.achiRId = e.achieveRateId);
d.RoleOtherInfo.mEndTime = e.hasOwnProperty("matchEndTime") ? e.matchEndTime : 0;
ot.PartnerModel.setPartnetsData(e.hasOwnProperty("friendPartners") ? e.friendPartners : {});
Promise.resolve().then(function() {
return t("../../scripts3/model3/NewRoleDataModel");
}).then(function(t) {
t.NewRoleDataModel.setRoleData(e);
});
};
e.prototype.updateSkills = function(t) {
var e = null;
if (t.hasOwnProperty("skillMap") && t.skillMap) {
var o = t.skillMap, i = {};
for (var n in o) {
var r = {
lv: o[n][0],
pgr: o[n][1],
brlv: o[n][2]
};
i[n] = r;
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
for (var a in e) if (e[a].hasOwnProperty("lv") && e[a].lv > 0) {
m.SkillTable.setSkill(a, e[a].lv);
m.SkillTable.setBrLv(a, e[a].brlv ? e[a].brlv : 1);
m.SkillTable.setUpgrdPgr(a, e[a].pgr ? e[a].pgr : 0);
}
};
e.prototype.setMasterDatas = function(t) {
t.hasOwnProperty("masters") && t.masters && (v.RoleBaseInfo.masters = t.masters);
};
e.prototype.setSaveAllItems = function(t) {
if (t.hasOwnProperty("itemObj")) for (var e in t.itemObj) parseInt(e) > 0 && parseInt(t.itemObj[e]) > 0 && v.RoleBaseInfo.setItem(parseInt(e), t.itemObj[e]);
};
e.prototype.setSaveAllTaskDatas = function(t) {
var e = v.RoleBaseInfo.roleID;
t.hasOwnProperty("acceptTaskOrder") ? v.RoleBaseInfo.taskOrder = t.acceptTaskOrder : v.RoleBaseInfo.taskOrder.length = 0;
v.RoleBaseInfo.finishTaskObj = {};
if (t.hasOwnProperty("finishTaskObj") && t.finishTaskObj) {
for (var o = {}, n = t.finishTaskObj, r = 0; r < n.length; r++) {
var a = n[r].split(",");
o[a[0]] = parseInt(a[1]);
}
v.RoleBaseInfo.finishTaskObj = o;
var s = JSON.stringify(o);
_.LocalStorageMgr.setItem(e + "$#&A", s);
} else if (_.LocalStorageMgr.getItem(e + "$#&A")) {
var l = _.LocalStorageMgr.getItem(e + "$#&A"), c = JSON.parse(l);
c && (v.RoleBaseInfo.finishTaskObj = c);
}
v.RoleBaseInfo.requireTaskObj = {};
if (t.hasOwnProperty("acceptTaskArray")) for (var p = t.acceptTaskArray, h = 0; h < p.length; h++) {
var u = i.getItem(parseInt(p[h]), "tasknew");
if (u) {
var f = {
taskId: u.TaskID,
taskState: 0,
taskObj: u,
circleTaskObj: {}
};
v.RoleBaseInfo.finishTaskObj.hasOwnProperty(u.TaskID) || (v.RoleBaseInfo.requireTaskObj[u.TaskID] = f);
}
}
};
e.prototype.setSaveInitimacyDatas = function(t) {
v.RoleBaseInfo.schoolIntimacyMap = {};
v.RoleBaseInfo.intimacyMap = {};
if (t.hasOwnProperty("intimacyMap") && t.intimacyMap) {
t.intimacyMap.hasOwnProperty("schoolIntimacyMap") && (v.RoleBaseInfo.schoolIntimacyMap = t.intimacyMap.schoolIntimacyMap);
t.intimacyMap.hasOwnProperty("intimacyMap") && (v.RoleBaseInfo.intimacyMap = t.intimacyMap.intimacyMap);
}
v.RoleBaseInfo.deadNpc = {};
v.RoleBaseInfo.npcDeadMap = {};
v.RoleBaseInfo.defeatVillainNum = 0;
if (t.hasOwnProperty("killNpcMap") && t.killNpcMap) {
t.killNpcMap.hasOwnProperty("deadNpc") && t.killNpcMap.deadNpc && (v.RoleBaseInfo.deadNpc = t.killNpcMap.deadNpc);
t.killNpcMap.hasOwnProperty("deadNumMap") && t.killNpcMap.deadNumMap && (v.RoleBaseInfo.npcDeadMap = t.killNpcMap.deadNumMap);
t.killNpcMap.hasOwnProperty("villainNum") && t.killNpcMap.villainNum && (v.RoleBaseInfo.defeatVillainNum = t.killNpcMap.villainNum);
}
};
e.prototype.setSaveTaskLogDatas = function(t) {
var e = v.RoleBaseInfo.roleID;
if (t.hasOwnProperty("taskLog") && t.taskLog) {
v.RoleBaseInfo.taskLog = t.taskLog;
var o = JSON.stringify(t.taskLog);
_.LocalStorageMgr.setItem(e + "$#&T", o);
} else {
v.RoleBaseInfo.taskLog = [];
if (_.LocalStorageMgr.getItem(e + "$#&T")) {
var i = _.LocalStorageMgr.getItem(e + "$#&T");
try {
var n = JSON.parse(i);
n.length && (v.RoleBaseInfo.taskLog = n);
} catch (t) {
cc.log(t.message);
}
}
}
};
e.prototype.resetModel = function() {
K.ChangeBirthModel.destroy();
M.NpcDeadModel.destroy();
m.SkillTable.destroy();
I.HangUpModel.destroy();
E.NonBattleBuffModel.destroy();
M.NpcDeadModel.destroy();
a.GameStates.clear();
m.SkillTable.destroy();
I.HangUpModel.destroy();
y.UserModel.destroy();
T.SkillUpgradeModel.destroy();
b.TrainingMpModel.destroy();
C.AdModel.destroy();
A.FishingModel.destroy();
k.WorldBossModel.destroy();
g.RumorModel.destroy();
h.MakeUpModel.destroy();
N.InstDungeonModel.destroy();
R.TreasureModel.destroy();
D.ActiveModel.resetVillageState();
d.RoleOtherInfo.destroy();
c.InventoryModel.destroy();
f.MarryModel.destroy();
P.TeamModel.destroy();
O.GuestModel.destroy();
B.IceBedModel.destroy();
w.HouseAdventModel.destroy();
u.MarryHouseModel.destroy();
r.DartModel.destroy();
L.ChildrenModel.destroy();
p.JinmaiModel.destroy();
n.AchieveModel.destroy();
U.WorldChatModel.destroy();
x.MultiPlayerModel.destroy();
F.TowerModel.destroy();
L.ChildrenModel.destroy();
H.HomePlantModel.destroy();
H.HomePlantModel.clear();
j.CopyTeamModel.destroy();
S.StealModel.destroy();
G.StoreModel.destroy();
Y.NewYearActiveModel.destroy();
q.HalloweenModel.destroy();
J.SchoolModel.destroy();
J.SchoolModel.clear();
z.SchoolSquareModel.destroy();
$.CopyCollectModel.destroy();
tt.TaskModel.destroy();
et.InnManageModel.destroy();
ot.PartnerModel.destroy();
Promise.resolve().then(function() {
return t("../../scripts3/Bootstrap3");
}).then(function(t) {
t.cleanup();
});
};
e.prototype.changeAccountResetModel = function() {
this.resetModel();
Z.WebSocketModel.destroy();
X.SServerFightModel.destroy();
};
return e;
}();
o.SaveDataMgr = new it();
cc._RF.pop();
}, {
"../../scripts3/Bootstrap3": void 0,
"../../scripts3/mgrs3/GoodEvilMgr": void 0,
"../../scripts3/mgrs3/WuLinAssemblyMgr": void 0,
"../../scripts3/model3/GoodEvilModel": void 0,
"../../scripts3/model3/MapBoxModel": void 0,
"../../scripts3/model3/NewRoleDataModel": void 0,
"../gameconfigs/CFMgr": "CFMgr",
"../gui/guidUI/GuideMgr": "GuideMgr",
"../models/AchieveModel": "AchieveModel",
"../models/ActiveModel": "ActiveModel",
"../models/AdModel": "AdModel",
"../models/BrushNpcModel": "BrushNpcModel",
"../models/ChangeBirthModel": "ChangeBirthModel",
"../models/ChatVSFightModel": "ChatVSFightModel",
"../models/ChildrenModel": "ChildrenModel",
"../models/CopyCollectModel": "CopyCollectModel",
"../models/CopyTeamModel": "CopyTeamModel",
"../models/DartModel": "DartModel",
"../models/DriverModel": "DriverModel",
"../models/FishingModel": "FishingModel",
"../models/GameStates": "GameStates",
"../models/GuestModel": "GuestModel",
"../models/HalloweenModel": "HalloweenModel",
"../models/HangUpModel": "HangUpModel",
"../models/HomePlantModel": "HomePlantModel",
"../models/HouseAdventModel": "HouseAdventModel",
"../models/IceBedModel": "IceBedModel",
"../models/InhertEquipModel": "InhertEquipModel",
"../models/InnManageModel": "InnManageModel",
"../models/InstDungeonModel": "InstDungeonModel",
"../models/InventoryDB": "InventoryDB",
"../models/InventoryModel": "InventoryModel",
"../models/JinmaiModel": "JinmaiModel",
"../models/MakeUpModel": "MakeUpModel",
"../models/MarryHouseModel": "MarryHouseModel",
"../models/MarryModel": "MarryModel",
"../models/MultiPlayerModel": "MultiPlayerModel",
"../models/NewYearActiveModel": "NewYearActiveModel",
"../models/NonBattleBuffModel": "NonBattleBuffModel",
"../models/NpcDeadModel": "NpcDeadModel",
"../models/PartnerModel": "PartnerModel",
"../models/RoleOtherInfo": "RoleOtherInfo",
"../models/RumorModel": "RumorModel",
"../models/SServerFightModel": "SServerFightModel",
"../models/SchoolModel": "SchoolModel",
"../models/SchoolSquareModel": "SchoolSquareModel",
"../models/SkillTable": "SkillTable",
"../models/SkillUpgradeModel": "SkillUpgradeModel",
"../models/StealModel": "StealModel",
"../models/StoreModel": "StoreModel",
"../models/TaskModel": "TaskModel",
"../models/TeamModel": "TeamModel",
"../models/TowerModel": "TowerModel",
"../models/TrainingMpModel": "TrainingMpModel",
"../models/TreasureModel": "TreasureModel",
"../models/UserModel": "UserModel",
"../models/WorldBossModel": "WorldBossModel",
"../models/WorldChatModel": "WorldChatModel",
"../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../models/wSocket/WebSocketModel": "WebSocketModel",
"./LocalStorageMgr": "LocalStorageMgr"
} ],