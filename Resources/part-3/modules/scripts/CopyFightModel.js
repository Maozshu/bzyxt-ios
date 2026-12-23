CopyFightModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "360f1VKOrVDbb6cRl78fVPJ", "CopyFightModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.CopyFightModel = void 0;
var i = t("../gameconfigs/LangMgr"), n = t("../gameconfigs/CFMgr"), r = t("../core/events/MessageCenter"), a = t("../net/HttpConst"), s = t("../utils/EvName"), l = t("../gui/uicomponents/Alert"), c = t("./vos/RoleBaseInfo"), p = t("./CopyTeamModel"), h = t("../net/Net"), u = t("../net/NetMgr"), f = t("../mgrs/BundleMgr"), d = t("../core/ui/mgrs/PopUpMgr"), g = t("../mgrs/LayerMgr"), m = t("../mgrs/BattleMgr"), y = t("../utils/MadUtilsTS"), v = t("../mgrs/StoryDialogMgr"), _ = t("./TianJiWuXingModel"), S = t("./InventoryModel"), M = t("./TeamLvFightModel"), I = t("../mgrs/GSceneMgr"), E = function() {
function e() {
this.killMasterNpc = [];
this.teamCopyProgress = 0;
this.levelMap = [];
this.roleCopyTimeNum = 0;
this.rewardItem = [];
this.rollRewardItem = {};
this.rollRoleMap = {};
this.cdCount = 0;
this.rollState = 0;
this.smallMasterMap = {};
this.openGearId = 0;
this.copyType = 0;
this.copyTypeMap = {
shadowValley: 5
};
this.copyMaxType = 5;
this.copyInfoMap = {};
this.heroData = [];
this.hurtData = [];
this.specGearMap = [];
this.rewardState = 0;
this.battleDataObj = {};
this.finishCollect = [];
this.exitNpcObj = null;
this.hurtLayer = null;
this.otherRewardItem = null;
this.showNpcArr = [];
this.copyNpcMap = {
type: 0,
npcMap: {}
};
}
e.prototype.init = function() {
var t = this;
this.killMasterNpc = [];
this.teamCopyProgress = 0;
this.levelMap = [];
this.roleCopyTimeNum = 0;
this.rewardItem = [];
this.rollRewardItem = {};
this.rollRoleMap = {};
this.cdCount = 0;
this.rollState = 0;
this.smallMasterMap = {};
this.openGearId = 0;
this.copyType = 0;
this.copyInfoMap = {};
this.specGearMap = [];
this.rewardState = 0;
this.battleDataObj = {};
this.finishCollect = [];
this.hurtLayer = null;
this.showNpcArr = [];
var e = this;
r.MessageCenter.on(a.HttpConst.STC_OPENGEAE_NOTIFY, function(o, a) {
5 == t.copyType && a.roleId == c.RoleBaseInfo.roleID && t.checkCopyGearTip();
if (a.npcId) {
t.showNpcArr.push(a.npcId);
r.MessageCenter.dispatch(s.EvName.CHANGE_ELITE_NPC, [ a.npcId ]);
a.roleId == c.RoleBaseInfo.roleID && M.TeamLvFightModel.reqBattle(a.npcId);
} else {
t.levelMap.push(a.gearId);
r.MessageCenter.dispatch(s.EvName.CHANGE_MASK_LIGHT);
r.MessageCenter.dispatch(s.EvName.COPY_KILL_MASTER, [ a.gearId ]);
var l = n.getItem(a.gearId, "gear").checkpoint, p = n.getItem(l, "checkpoint");
if (e.getIsOrEnterCopyMap(l)) {
r.MessageCenter.dispatch(s.EvName.OPEN_GEAR_EVENT, l);
t.addTanMu(i.getText(p.tip1));
}
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_TEAM_COPY_PROGRESS_UPDATE, function(t, o) {
e.killMasterNpc = [];
if (o.hasOwnProperty("killedNpc") && o.killedNpc.length) {
for (var i = [], n = 0; n < o.killedNpc.length; n++) if (e.killMasterNpc.indexOf(o.killedNpc[n]) < 0) {
i.push(o.killedNpc[n]);
e.killMasterNpc.push(o.killedNpc[n]);
}
r.MessageCenter.dispatch(s.EvName.COPY_KILL_MASTER, i);
}
o.hasOwnProperty("TeamTianJiLockData") && _.TianJiWuXingModel.resetTeamTianJiLockData(o.TeamTianJiLockData);
}, this);
r.MessageCenter.on(a.HttpConst.STC_TEAM_PRIVATE_PROGRESS_UPDATE, function(e, o) {
t.teamCopyProgress = o.teamCopyPrivateProgress;
t.roleCopyTimeNum = o.teamCopyLeftCount;
}, this);
r.MessageCenter.on(a.HttpConst.STC_RESET_COPY_RES, function(e, o) {
if (0 == o.Ret) {
t.teamCopyProgress = 0;
l.default.show1(i.getText(3438));
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_ROLE_AWARD_NOTIFY, function(o, i) {
if (i.AwardItemList.length > 0) {
var n = {};
i.GData1 && Object.assign(n, JSON.parse(i.GData1));
i.GData2 && Object.assign(n, JSON.parse(i.GData2));
2 == i.AwardType ? t.otherRewardItem ? t.otherRewardItem = t.otherRewardItem.coat(i.AwardItemList) : t.otherRewardItem = i.AwardItemList : 1 != i.AwardType ? m.BattleMgr.inBattle ? e.rewardItem = i.AwardItemList : r.MessageCenter.dispatch(s.EvName.COPY_REWARD_EVENT, i.AwardItemList) : e.rewardState = Number(i.SilentMode);
S.InventoryModel.parseCrystalData(n);
t.saveItemData(i.AwardItemList);
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_NPCROLL_OPEN_NOTIFY, function(o, i) {
e.rewardState = Number(i.SilentMode);
if (i.hasOwnProperty("NpcRollInfo")) {
t.rollRewardItem = {};
for (var n = i.NpcRollInfo, a = 0; a < n.RollRoleInfoList.length; a++) {
var l = n.RollRoleInfoList[a];
t.rollRoleMap[l.RoleId] = l.RoleName;
}
for (var c = n.RollItemInfoList, p = 0; p < c.length; p++) {
var h = {
index: p,
rollInfo: c[p]
};
t.rollRewardItem[c[p].ItemID] = h;
}
t.cdCount = n.CountDown - 15;
r.MessageCenter.dispatch(s.EvName.ROLL_REWARD_SHOW_EVENT, {});
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_ROLL_ITEM_INFO_UPDATE_NOTIFY, function(t, o) {
if (1 != o.SilentMode && !y.MadUtilsTS.isNullObj(e.rollRewardItem) && o.hasOwnProperty("RollItemInfo")) {
for (var i = 0; i < o.RollItemInfo.length; i++) {
var n = o.RollItemInfo[i].ItemID, a = {
index: e.rollRewardItem[n].index,
rollInfo: o.RollItemInfo[i]
};
e.rollRewardItem[n] = a;
}
r.MessageCenter.dispatch(s.EvName.ROLL_UPDATA_EVENT, o.RollItemInfo);
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_NPCROLL_CLOSE_NOTIFY, function(e, o) {
if (1 != o.SilentMode) {
t.finishRollAction();
r.MessageCenter.dispatch(s.EvName.ROLL_CLOSE_EVENT);
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_OPEN_GEAR_RES, function(e, o) {
if (0 == o.Ret) 5 != t.copyType && t.checkCopyGearTip(); else if (10203 == o.Ret) {
r.MessageCenter.dispatch(s.EvName.GEAR_FINISH_EVENT, {});
var a = n.getItem(o.Ret, "screenmistake");
a && l.default.show1(i.getText(a.tips));
} else if (10197 == o.Ret || 10198 == o.Ret || 10207 == o.Ret) {
var c = n.getItem(t.openGearId, "gear");
c && c.error > 0 && l.default.show1(i.getText(c.error));
} else {
var p = n.getItem(o.Ret, "screenmistake");
p && l.default.show1(i.getText(p.tips));
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_ITEM_CONSUME_NOTIFY, function(t, e) {
if (e.hasOwnProperty("ItemInfoList")) for (var o = 0; o < e.ItemInfoList.length; o++) {
var i = e.ItemInfoList[o].ItemId, n = parseInt(e.ItemInfoList[o].ItemCount), r = c.RoleBaseInfo.getItemNum(i);
S.InventoryModel.setItem(i, r - n);
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_SOLONPC_NOTIFY, function(e, o) {
t.smallMasterMap[o.npcId] = o.stage;
r.MessageCenter.dispatch(s.EvName.FIGHT_SMALL_MASTER_EVENT, o);
}, this);
r.MessageCenter.on(a.HttpConst.STC_MAP_GEAR_LIST_WRAPPER, function(e, o) {
t.setGearDatas(o.MapGearList);
}, this);
r.MessageCenter.on(a.HttpConst.STC_PVEREVERSEGEAR_LIST_NOTIFY, function() {
if (0 != t.specGearMap.length && t.specGearMap[0].hasOwnProperty("GearList")) {
for (var e = t.specGearMap[0].GearList, o = 0; o < e.length; o++) {
var n = t.levelMap.indexOf(e[o]);
n >= 0 && t.levelMap.splice(n, 1);
}
r.MessageCenter.dispatch(s.EvName.TEAM_RESET_GEAR_EVENT, e);
t.addTanMu(i.getText("4275"));
}
}, this);
r.MessageCenter.on(a.HttpConst.STC_CHALLENGENPC_WAITREADY_NOTIFY, function(e, o) {
if (0 == o.reason) {
p.CopyTeamModel.challengeBossID = o.npcId;
p.CopyTeamModel.challengeTime = 15;
t.openBossReadyUI(o.RoleReadyStatusList);
} else if (1 == o.reason) r.MessageCenter.dispatch(s.EvName.BOSS_READY_FIGHT_EVENT, o.RoleReadyStatusList); else if (2 == o.reason) {
o.hasOwnProperty("opRoleID") && o.opRoleID != c.RoleBaseInfo.roleID && l.default.show1(i.getText("4400").replace(/\[1\]/, p.CopyTeamModel.getMemberName(o.opRoleID)));
r.MessageCenter.dispatch(s.EvName.BOSS_READY_FINISH_EVENT, {});
} else if (3 == o.reason) {
r.MessageCenter.dispatch(s.EvName.BOSS_READY_FINISH_EVENT, {});
l.default.show1(i.getText(4573));
} else if (4 == o.reason) r.MessageCenter.dispatch(s.EvName.BOSS_READY_FINISH_EVENT, {}); else if (5 == o.reason) {
r.MessageCenter.dispatch(s.EvName.BOSS_READY_FINISH_EVENT, {});
l.default.show1(i.getText(6015420));
}
}, this);
r.MessageCenter.on(a.HttpConst.RES_BOSS_DAMAGE_RANK_RES, function(t, e) {
r.MessageCenter.dispatch(s.EvName.BOSS_WORLD_RANK_EVENT, e);
}, this);
};
e.prototype.openBossReadyUI = function(t) {
f.default.prefabs.load("fuben/ready", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
d.PopUpMgr.addPopUp(i, g.LayerMgr.topLayer);
i.addComponent("BossFightReadyUI").setPlayerData(t);
});
};
e.prototype.setGearDatas = function(t) {
var e = {
1: 40003,
2: 40016
};
this.specGearMap = [];
for (var o = this.copyType, i = 0; i < t.length; i++) if (t[i].SrcMap == e[o]) {
this.specGearMap.push(t[i]);
break;
}
};
e.prototype.notifySingleBattleEnd = function() {
h.Net.sendMsg(a.HttpConst.CTS_FinalRoundAniEnd, {});
};
e.prototype.addTanMu = function(t) {
cc.log("------------------重新恢复机关效果-------------------");
var e = {
SenderId: 0,
SenderName: "",
SendContext: t,
SenderTitle: "",
channelValue: 3
};
r.MessageCenter.dispatch(s.EvName.ADD_DANMU_MESSAGE_EVENT, e);
};
e.prototype.checkNextGearId = function(t) {
if (this.specGearMap && this.specGearMap.length > 0) {
var e = this.specGearMap[0].GearList, o = e.indexOf(Math.floor(t));
return o < 0 ? -1 : o >= e.length - 1 ? -1 : e[o + 1];
}
return -1;
};
e.prototype.reqOnEnterCopyMap = function() {
h.Net.sendMsg(a.HttpConst.CTS_OPENTEAMCOPY_REQ, {});
};
e.prototype.reqResetTeamCopy = function() {
0 == this.teamCopyProgress ? l.default.show1(i.getText(3437)) : h.Net.sendMsg(a.HttpConst.CTS_RESET_TEAMPROGRESS_REQ, {});
};
e.prototype.reqOpenGear = function(t, e) {
this.openGearId = e;
var o = n.getItem(t, "npc"), r = n.getItem(e, "gear");
l.default.show(i.getText(o.Description), [ {
flag: 0,
name: i.getText(r.button)
}, {
flag: 1,
name: i.getText("333")
} ], function(e) {
0 == e && h.Net.sendMsg(a.HttpConst.CTS_OPEN_GEAR_REQ, {
gearId: t
});
});
};
e.prototype.reqRollReward = function(t, e) {
h.Net.sendMsg(a.HttpConst.CTS_NPC_ROLEROLL_REQ, {
Index: t,
GiveUp: e
});
};
e.prototype.getReplaceNpcState = function(t) {
var e = n.getItem(t, "gear");
return this.levelMap.indexOf(Math.floor(t)) >= 0 ? parseInt(e.replace) : t;
};
e.prototype.getIsOrEnterCopyMap = function(t) {
var e = !1, i = n.getItem(t, "checkpoint");
if (!i) return e;
for (var r = parseInt(i.num), a = i.npc, s = o.CopyFightModel.levelMap, l = 0, c = 0; c < a.length; c++) s.indexOf(a[c]) >= 0 && l++;
l >= r && (e = !0);
return e;
};
e.prototype.saveItemData = function(e) {
for (var o = [], i = 0; i < e.length; i++) {
var r = e[i].ItemID, a = n.getItem(r, "item");
if (!a || 74 != a.Effect) {
0 == c.RoleBaseInfo.getItemNum(r) && o.push(parseInt(r));
c.RoleBaseInfo.setItem(r, parseInt(e[i].ItemCount));
}
}
o.length > 0 && Promise.resolve().then(function() {
return t("./InventoryModel");
}).then(function(t) {
t.InventoryModel.signNewItems(o, 0);
});
};
e.prototype.finishRollAction = function() {
this.cdCount = 0;
};
e.prototype.resetFightReward = function() {
this.rewardItem = [];
this.rewardState = 0;
g.LayerMgr.popUpLayer1 && g.LayerMgr.popUpLayer1.removeAllChildren();
};
e.prototype.getOpenOverGearState = function(t, e) {
return 0 == t && this.killMasterNpc.indexOf(e) >= 0 || t > 0 && this.levelMap.indexOf(t) < 0 && this.killMasterNpc.indexOf(e) >= 0;
};
e.prototype.setCopyInfoData = function(t) {
if (t.hasOwnProperty("CopyPreInfo") && !cc.js.isEmptyObject(t.CopyPreInfo)) {
for (var e = t.CopyPreInfo, o = 0; o < e.length; o++) {
var i = e[o], n = {
teamCopyLeftCount: i.teamCopyLeftCount,
teamCopyPrivateProgress: i.teamCopyPrivateProgress
};
this.copyInfoMap[i.CopyType] = n;
}
if (this.copyType > 0 && this.copyType <= this.copyMaxType) {
this.roleCopyTimeNum = this.copyInfoMap[this.copyType].teamCopyLeftCount;
this.teamCopyProgress = this.copyInfoMap[this.copyType].teamCopyPrivateProgress;
}
}
};
e.prototype.setSelectCopyModel = function(t) {
this.copyType = t;
};
e.prototype.getCurCopySceneId = function() {
return {
1: 40002,
2: 40015,
3: 40061,
4: 40037,
99: 90002,
5: 40080
}[this.copyType];
};
e.prototype.sceneSetCopyType = function(t) {
var e = 0, o = n.getItem(t, "dynamicmap");
o && (e = o.fuben);
e > 0 && this.setSelectCopyModel(e);
};
e.prototype.reqOpenBossFight = function(t) {
h.Net.sendMsg(a.HttpConst.CTS_CHALLENGE_REQ, {
npcId: p.CopyTeamModel.challengeBossID,
ready: t
});
};
e.prototype.reqBossHurtRank = function(t) {
u.NetMgr.chatFightHttp.sendRequest(a.HttpConst.REQ_BOSS_DAMAGE_RANK, {
copyType: this.copyType,
npcId: t
}, null, !0);
};
e.prototype.setHurtData = function(t) {
var e = [], o = [];
if (t) {
for (var i in t) {
var n = {
id: i,
num: t[i].hero
}, r = {
id: i,
num: t[i].receive
};
if ("n" != i.toString().substr(0, 1)) {
e.push(n);
o.push(r);
}
}
e.sort(function(t, e) {
return e.num - t.num;
});
o.sort(function(t, e) {
return e.num - t.num;
});
}
this.heroData = e;
this.hurtData = o;
};
e.prototype.initHurtData = function() {
this.heroData = [];
this.hurtData = [];
};
e.prototype.checkAppearCondition = function(t) {
var e = n.getItem(t, "elite_npc"), o = !0;
if (e && "0" != e.appearcondition) {
var i = e.appearcondition.split("|");
if (0 == parseInt(i[0])) {
var r = i[1].split(",");
if (1 == parseInt(r[0]) && r.length > 1) {
r.splice(0, 1);
for (var a = 0; a < r.length; a++) if (this.levelMap.indexOf(parseInt(r[a])) < 0) {
o = !1;
break;
}
}
}
}
return o;
};
e.prototype.destroy = function() {
this.killMasterNpc = [];
this.teamCopyProgress = 0;
this.levelMap = [];
this.roleCopyTimeNum = 0;
this.rollRewardItem = {};
this.rollRoleMap = {};
this.rollState = 0;
this.rewardItem = [];
this.smallMasterMap = {};
this.copyType = 0;
this.copyInfoMap = {};
};
e.prototype.showOtherRewardItem = function() {
if (!m.BattleMgr.inBattle && this.otherRewardItem) {
for (var t = {}, e = 0; e < this.otherRewardItem.length; e++) t[this.otherRewardItem[e].ItemID.toString()] = this.otherRewardItem[e].ItemCount;
v.default.addShowRewardUI1(t, 0, null);
this.otherRewardItem = null;
}
};
e.prototype.openBossHurtUI = function(t) {
var e = this;
f.default.prefabs.load("fuben/BossDamage", cc.Prefab, function(o, i) {
var n = cc.instantiate(i), r = n.addComponent("TeamHurtRank");
if (e.heroData.length > 0 && e.hurtData.length > 0) {
r.heroAy = e.heroData;
r.dataAy = e.hurtData;
}
r.name_0 = t;
d.PopUpMgr.addPopUp(n, g.LayerMgr.topLayer, 2, !0);
});
};
e.prototype.getAllCopyTypeState = function() {
return !![ 1, 2, 3, 4, 99 ].indexOf(this.copyType);
};
e.prototype.related13GearId = function(t) {
var e = -1, o = n.getTable("gear");
for (var i in o) if (13 == o[i].type && o[i].parameter && o[i].parameter[2] == t) {
e = parseInt(i);
break;
}
return e;
};
e.prototype.initNpcs = function() {
if (this.copyNpcMap.type != this.copyType) {
var t = {};
this.copyNpcMap.type = this.copyType;
this.copyNpcMap.npcMap = t;
var e = n.getTable("elite_npc"), o = n.getTable("dynamicmap"), i = [];
for (var r in o) o[r].fuben == this.copyType && i.push(parseInt(r));
for (var r in e) {
var a = e[r];
i.indexOf(a.map) >= 0 && (t[r] = 0);
}
}
this.updateNpcState();
};
e.prototype.updateNpcState = function() {
var e = this;
Promise.resolve().then(function() {
return t("../../scripts3/model3/BaguaModel");
}).then(function(t) {
var i = e.copyNpcMap.npcMap, r = o.CopyFightModel.killMasterNpc;
for (var a in i) {
var s = parseInt(a), l = !0, c = n.getItem(s, "elite_npc");
c.hasOwnProperty("copyconstantID") && 40037 == c.copyconstantID ? l = r.indexOf(s) >= 0 || !(1 != c.appearstype || !_.TianJiWuXingModel.checkEventType(c.appears)) || 2 == c.appearstype && _.TianJiWuXingModel.FiveLinesDiagramFinishedBossID > 0 || !(c.hasOwnProperty("invisible") && 1 == c.invisible) : parseInt(c.front) > 0 && r.indexOf(parseInt(c.front)) < 0 ? l = !1 : (l = o.CopyFightModel.checkAppearCondition(s)) && 3 == c.appearstype && (l = t.BaguaModel.isActive());
i[a] = l ? 1 : 0;
}
});
};
e.prototype.getNpcStateMap = function() {
var t = this.copyNpcMap.npcMap;
return Object.assign({}, t);
};
e.prototype.getCopyItems = function() {
var t = {};
if (this.copyType > 0 && 0 != I.GSceneMgr.mode) {
var e = c.RoleBaseInfo.getItemObj();
for (var o in e) {
var i = e[o], r = n.getItem(i.itemId, "item");
75 == r.Effect && (t[o] = {
itemId: i.itemId,
numbers: i.numbers,
quality: r.quality
});
}
}
return t;
};
e.prototype.checkCopyGearTip = function() {
var t = n.getItem(this.openGearId, "gear");
if (t) {
var e = t.tips > 0 ? i.getText(t.tips) : "", o = this.checkNextGearId(this.openGearId);
if (Math.floor(o) > 0) {
var r = n.getItem(o, "gear");
e += r.tips1 > 0 ? i.getText(r.tips1) : "";
}
e.length > 0 && l.default.show1(e);
}
};
return e;
}();
o.CopyFightModel = new E();
cc._RF.pop();
}, {
"../../scripts3/model3/BaguaModel": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../net/HttpConst": "HttpConst",
"../net/Net": "Net",
"../net/NetMgr": "NetMgr",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./CopyTeamModel": "CopyTeamModel",
"./InventoryModel": "InventoryModel",
"./TeamLvFightModel": "TeamLvFightModel",
"./TianJiWuXingModel": "TianJiWuXingModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],