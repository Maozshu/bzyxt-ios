GoodEvilModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "b05f8jAc/ZAHrqrDVX5ZPw0", "GoodEvilModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.GoodEvilModel = void 0;
var i = t("../../scripts/core/ui/mgrs/PopUpMgr"), s = t("../../scripts/mgrs/TimeMgr"), n = t("../../scripts/gameconfigs/CFMgr"), r = t("../../scripts/gameconfigs/LangMgr"), a = t("../../scripts/models/vos/RoleBaseInfo"), c = t("../../scripts/net/HttpConst"), p = t("../../scripts/core/events/MessageCenter"), l = t("../../scripts/net/NetMgr"), h = t("../../scripts/mgrs/BundleMgr"), u = t("../../scripts/mgrs/LayerMgr"), d = t("../../scripts/utils/EvName"), g = t("../mgrs3/GoodEvilMgr"), m = t("../../scripts/mgrs/StoryDialogMgr"), f = t("../gamescenes3/maputils3/GoodEvilUtil"), y = t("../../scripts/gui/uicomponents/Alert"), v = t("../../scripts/mgrs/SoundMgr"), _ = t("../../scripts/models/RoleOtherInfo"), M = t("../../scripts/mgrs/GSceneMgr"), C = t("../utils3/EvName3"), I = function() {
function t() {
this.mapId = 0;
this.endTime = 0;
this.buyTokenRemainTime = 0;
this.playerRemainTime = 0;
this.isHaveHate = !1;
this.isHaveNewHate = !1;
this.npcRemainTime = 0;
this.shopRefreshTime = 0;
this.isSeekHelpLinking = !1;
this.rankEndTime = 0;
this.myRank = 0;
this.myScore = 0;
this.myMissRate = 0;
this.checkType = 0;
this.winStr = "";
this.winTargetLv = 1;
this.winTargetName = "";
this.lastRefreshTime = 0;
this.isSeekingHelp = !1;
}
t.prototype.init = function() {
p.MessageCenter.on(c.HttpConst.JOIN_GOOD_OR_EVIL, this.onJoin, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_TASK_DATA, this.onGetPlayerData, this);
p.MessageCenter.on(c.HttpConst.REFRESH_GOOD_AND_EVIL_TASK_DATA, this.onRefreshPlayerData, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_NOTE_DATA, this.onGetHateData, this);
p.MessageCenter.on(c.HttpConst.RECEIVE_TARGET_TASK, this.onReceivePlayerTask, this);
p.MessageCenter.on(c.HttpConst.GOOD_AND_EVIL_BATTLE_RESULT, this.onPlayerFightEnd, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_NPC_DATA, this.onGetNpcData, this);
p.MessageCenter.on(c.HttpConst.REFRESH_GOOD_AND_EVIL_NPC_DATA, this.onRefreshNpcData, this);
p.MessageCenter.on(c.HttpConst.RECEIVE_NPC_TARGET_TASK, this.onReceiveNPCTask, this);
p.MessageCenter.on(c.HttpConst.BATTLE_END_REWARD, this.onNpcFightEnd, this);
p.MessageCenter.on(c.HttpConst.BUY_TARGET_TASK_NUM, this.onBuyTargetTaskNum, this);
p.MessageCenter.on(c.HttpConst.CHECK_TARGET_TASK, this.onCheckTarget, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_SHOP_DATA, this.onGetShopData, this);
p.MessageCenter.on(c.HttpConst.BUY_GOOD_AND_EVIL_SHOP_ITEM, this.onBuy, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_RANK_DATA, this.onGetRankData, this);
p.MessageCenter.on(c.HttpConst.GET_GE_HELP_INFO, this.onGetHelpInfo, this);
p.MessageCenter.on(c.HttpConst.HELP_DONE_TASK, this.onSeekTaskHelp, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_DATA, this.onGetData, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_RETIRE_LIST, this.onGetCareerRecord, this);
p.MessageCenter.on(c.HttpConst.GET_GOOD_AND_EVIL_RETIRE_DATA, this.onGetCareerData, this);
};
t.prototype.setData = function(t) {
a.RoleBaseInfo.goodEvilCamp = t.type;
a.RoleBaseInfo.goodEvilPrestige = t.prestige;
a.RoleBaseInfo.goodEvilContribution = t.contribution;
if (t.targetInfo) {
this.playerInfo = t.targetInfo;
this.mapId = t.mapId;
this.endTime = t.endTime;
} else if (t.targetNpcInfo) {
this.npcInfo = t.targetNpcInfo;
this.mapId = t.npcMapId;
this.endTime = t.endTime;
}
};
t.prototype.getCareerRecord = function(t) {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_RETIRE_LIST, {
itemId: t
});
};
t.prototype.onGetCareerRecord = function(t, e) {
1 == e.eRet && h.default.prefabs.load("goodEvil/goodEvilCareer/GoodEvilRecordUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("GoodEvilRecordUI").setData(e);
i.PopUpMgr.addPopUp(s, null, i.Modal.Translucent, !0);
});
};
t.prototype.getCareerData = function(t) {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_RETIRE_DATA, {
time: t
});
};
t.prototype.onGetCareerData = function(t, e) {
1 == e.eRet && h.default.prefabs.load("goodEvil/goodEvilCareer/GoodEvilCareerUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("GoodEvilCareerUI").setMyData(!1, e.data);
i.PopUpMgr.addPopUp(s);
});
};
t.prototype.setWinPlayerData = function(t) {
this.winTargetLv = t.level;
this.winTargetName = t.ohterInfo.name;
};
t.prototype.setWinNpcData = function(t) {
var e = n.getItem(t.npcId, "npc");
this.winTargetLv = t.level;
this.winTargetName = r.getText(e.NpcName);
};
t.prototype.onTaskFinish = function() {
g.GoodEvilMgr.clearTask();
v.SoundMgr.playEffect("ge_reward");
var t = [ {
flag: 0,
name: r.getText("6001051")
} ];
f.GoodEvilUtil.getCampTpMap() != M.GSceneMgr.curSceneID && t.push({
flag: 1,
name: r.getText("6001050")
});
y.default.show(this.winStr, t, function(t) {
1 == t && g.GoodEvilMgr.back2Camp();
}, "", !1);
g.GoodEvilMgr.showFightEndWord();
};
t.prototype.getHelpInfo = function() {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GE_HELP_INFO);
};
t.prototype.onGetHelpInfo = function(t, e) {
if (1 == e.eRet) {
if (e.helpNum - e.useNum <= 0) {
y.default.show(r.getText(6000994));
return;
}
this.helpInfo = e;
this.isSeekingHelp = !0;
this.getPlayerData();
}
};
t.prototype.showCheckFailAlert = function() {
y.default.show(r.getText(6001135).replace(/\[1\]/g, f.GoodEvilUtil.getAnotherCampName()));
};
t.prototype.onSeekHelpFinish = function() {
if (!g.GoodEvilMgr.isShowingAni && !this.isSeekHelpLinking) {
this.onTaskFinish();
this.isSeekingHelp = !1;
}
};
t.prototype.seekTaskHelp = function(t, e) {
this.isSeekHelpLinking = !0;
l.NetMgr.http.sendRequest(c.HttpConst.HELP_DONE_TASK, {
type: t,
targetId: e
}, null, !1);
};
t.prototype.onSeekTaskHelp = function(t, e) {
if (1 == e.eRet) {
this.setWinStr(e.prestige, e.contribution, e.addScore);
if (1 == e.type) this.setWinPlayerData(this.getTargetInfo(e.targetId)); else if (2 == e.type) {
this.setWinNpcData(this.npcTargets[e.targetId]);
a.RoleBaseInfo.goodEvilNpcLevel = 1;
}
a.RoleBaseInfo.goodEvilPrestige = e.prestige;
a.RoleBaseInfo.goodEvilContribution = e.contribution;
this.isSeekHelpLinking = !1;
this.onSeekHelpFinish();
} else 6 == e.eRet && this.showCheckFailAlert();
};
t.prototype.getData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_DATA);
};
t.prototype.onGetData = function(t, e) {
1 == e.eRet && h.default.prefabs.load("goodEvil/goodEvilChief/GoodEvilInfoUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("GoodEvilInfoUI").setData(e.goodAndEvilData);
i.PopUpMgr.addPopUp(s, u.LayerMgr.popUpLayer);
});
};
t.prototype.getRankData = function(t) {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_RANK_DATA, {
type: t
});
};
t.prototype.onGetRankData = function(t, e) {
if (1 == e.eRet) {
this.rankEndTime = e.endTime;
this.myRank = e.myRank;
this.myScore = e.myScore;
this.myMissRate = e.myMissRate;
e.type == a.RoleBaseInfo.goodCamp ? this.policeData = e.rankData : e.type == a.RoleBaseInfo.evilCamp && (this.killerData = e.rankData);
if (e.type == a.RoleBaseInfo.goodEvilCamp) {
h.default.prefabs.load("goodEvil/goodEvilRank/GoodEvilRankUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
i.PopUpMgr.addPopUp(o, u.LayerMgr.popUpLayer);
});
a.RoleBaseInfo.goodEvilCamp == a.RoleBaseInfo.goodCamp ? this.killerData = null : a.RoleBaseInfo.goodEvilCamp == a.RoleBaseInfo.evilCamp && (this.policeData = null);
} else p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_GET_RIGHT_RANK);
}
};
t.prototype.refreshShopData = function(t) {
for (var e = 0; e < this.shopData.length; e++) if (this.shopData[e].id == t.id) {
this.shopData[e].buyCount = t.buyCount;
break;
}
};
t.prototype.buy = function(t, e) {
l.NetMgr.http.sendRequest(c.HttpConst.BUY_GOOD_AND_EVIL_SHOP_ITEM, {
id: t,
itemNum: e
});
};
t.prototype.onBuy = function(t, e) {
if (1 == e.eRet) {
this.refreshShopData(e);
a.RoleBaseInfo.goodEvilContribution = e.contribution;
m.default.addShowRewardUI1(e.rewardArray);
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_REFRESH_SHOP, e.id);
}
};
t.prototype.getShopData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_SHOP_DATA);
};
t.prototype.onGetShopData = function(t, e) {
if (1 == e.eRet) {
this.shopData = e.shop;
this.shopRefreshTime = e.nextRefreshTime;
h.default.common.load("ui/ge/ge_store", cc.SpriteAtlas, function(t, e) {
e.addRef();
h.default.prefabs.load("goodEvil/goodEvilShop/GoodEvilShopUI", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("GoodEvilShopUI").setData(e);
i.PopUpMgr.addPopUp(s, u.LayerMgr.popUpLayer);
});
});
}
};
t.prototype.checkTarget = function(t, e, o, i) {
this.checkType = t;
this.checkSucCall = e;
l.NetMgr.http.sendRequest(c.HttpConst.CHECK_TARGET_TASK, {
targetId: o,
type: i
});
};
t.prototype.onCheckTarget = function(t, e) {
if (1 == e.eRet) this.checkSucCall && this.checkSucCall(); else if (6 == e.eRet) {
if (1 == e.type) this.playerTargets = e.targetArrData; else if (2 == e.type) {
this.hateTargets = e.getNoteData;
this.isHaveHate = this.hateTargets.length > 0;
this.isHaveNewHate = !1;
}
this.showCheckFailAlert();
if (1 == this.checkType) p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_REFRESH_MAIN, e.type); else if (2 == this.checkType) {
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_SHOW_MAIN);
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_REFRESH_MAIN, e.type);
} else 3 == this.checkType && g.GoodEvilMgr.clearTask();
}
};
t.prototype.buyTargetTaskNum = function() {
l.NetMgr.http.sendRequest(c.HttpConst.BUY_TARGET_TASK_NUM);
};
t.prototype.onBuyTargetTaskNum = function(t, e) {
if (1 == e.eRet) {
this.buyTokenRemainTime = e.secretNum;
m.default.addShowRewardUI1(e.rewardArray);
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_BUY_TASK_NUM);
} else 2 == e.eRet ? y.default.show(r.getText(6000826)) : 3 == e.eRet && f.GoodEvilUtil.showCharge();
};
t.prototype.onNpcFightEnd = function(t, e) {
if (e.goodAndEvilData) if (1 == e.eRet) if (e.win) {
this.setWinStr(e.goodAndEvilData.prestige, e.goodAndEvilData.contribution, e.goodAndEvilData.addScore);
this.setWinNpcData(this.npcInfo);
a.RoleBaseInfo.goodEvilPrestige = e.goodAndEvilData.prestige;
a.RoleBaseInfo.goodEvilContribution = e.goodAndEvilData.contribution;
a.RoleBaseInfo.goodEvilNpcLevel = 1;
this.onTaskFinish();
} else g.GoodEvilMgr.npcTarget.stopTaunt = !1; else if (4 == e.eRet) {
g.GoodEvilMgr.clearTask();
y.default.show(r.getText(6000916));
}
};
t.prototype.receiveNPCTask = function(t) {
l.NetMgr.http.sendRequest(c.HttpConst.RECEIVE_NPC_TARGET_TASK, {
index: t
}, null, !1);
};
t.prototype.onReceiveNPCTask = function(t, e) {
if (1 == e.eRet) {
this.npcInfo = this.npcTargets[e.targetIndex];
this.mapId = e.mapId;
this.endTime = e.endTime;
a.RoleBaseInfo.goodEvilNpcLevel = this.npcInfo.level;
this.playerInfo = null;
p.MessageCenter.dispatch(C.EvName3.RECEIVE_TARGET_INFO);
}
};
t.prototype.refreshNpcData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.REFRESH_GOOD_AND_EVIL_NPC_DATA);
};
t.prototype.onRefreshNpcData = function(t, e) {
if (1 == e.eRet) {
this.npcTargets = e.targetArrData;
this.npcRemainTime = e.maxNum - e.curNum;
this.lastRefreshTime = s.TimeMgr.getSTimestamp();
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_GET_NPC_DATA);
}
};
t.prototype.getNpcData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_NPC_DATA);
};
t.prototype.onGetNpcData = function(t, e) {
if (1 == e.eRet) {
this.npcTargets = e.targetArrData;
this.npcRemainTime = Math.max(e.maxNum - e.curNum, 0);
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_GET_NPC_DATA);
}
};
t.prototype.setWinStr = function(t, e, o) {
var i = "", s = t - a.RoleBaseInfo.goodEvilPrestige, n = e - a.RoleBaseInfo.goodEvilContribution;
i += 0 == s ? r.getText(6001025) + "\n" : r.getText(6000599) + " +" + s + "\n";
i += r.getText(6000600) + " +" + n + "\n";
o > 0 && (i += r.getText(6000601) + " +" + o + "\n");
f.GoodEvilUtil.getPrestigeLv(t) > f.GoodEvilUtil.getPrestigeLv(a.RoleBaseInfo.goodEvilPrestige) && (i += r.getText(6001037) + "\n");
"\n" == i.substring(i.length - 1, i.length) && (i = i.substring(0, i.length - 1));
this.winStr = i;
};
t.prototype.onPlayerFightEnd = function(t, e) {
_.RoleOtherInfo.setAllHpAndMp(e);
if (1 == e.eRet) {
if (e.win) {
this.setWinStr(e.prestige, e.contribution, e.addScore);
this.setWinPlayerData(this.playerInfo);
a.RoleBaseInfo.goodEvilPrestige = e.prestige;
a.RoleBaseInfo.goodEvilContribution = e.contribution;
this.onTaskFinish();
} else if (g.GoodEvilMgr.playerTarget) {
g.GoodEvilMgr.playerTarget.needPauseWalk = !1;
g.GoodEvilMgr.playerTarget.stopTaunt = !1;
}
} else if (4 == e.eRet) {
g.GoodEvilMgr.clearTask();
y.default.show(r.getText(6000916));
} else if (6 == e.eRet) {
this.showCheckFailAlert();
g.GoodEvilMgr.clearTask();
}
};
t.prototype.clearTask = function() {
this.mapId = 0;
this.endTime = 0;
this.playerInfo = null;
this.npcInfo = null;
};
t.prototype.getTargetInfo = function(t) {
for (var e = 0; e < this.playerTargets.length; e++) if ((o = this.playerTargets[e]).ohterInfo.id == t) return o;
for (e = 0; e < this.hateTargets.length; e++) {
var o;
if ((o = this.hateTargets[e]).ohterInfo.id == t) return o;
}
};
t.prototype.receivePlayerTask = function(t) {
l.NetMgr.http.sendRequest(c.HttpConst.RECEIVE_TARGET_TASK, {
targetId: t
}, null, !1);
};
t.prototype.onReceivePlayerTask = function(t, e) {
if (1 == e.eRet) {
this.playerInfo = this.getTargetInfo(e.targetId);
this.mapId = e.mapId;
this.endTime = e.endTime;
this.npcInfo = null;
p.MessageCenter.dispatch(C.EvName3.RECEIVE_TARGET_INFO);
} else 6 == e.eRet && this.showCheckFailAlert();
};
t.prototype.getHateData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_NOTE_DATA);
};
t.prototype.onGetHateData = function(t, e) {
if (1 == e.eRet) {
this.hateTargets = e.getNoteData;
this.isHaveHate = this.hateTargets.length > 0;
this.isHaveNewHate = !1;
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_GET_HATE_DATA);
}
};
t.prototype.refreshPlayerData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.REFRESH_GOOD_AND_EVIL_TASK_DATA);
};
t.prototype.onRefreshPlayerData = function(t, e) {
if (1 == e.eRet) {
this.playerTargets = e.targetArrData;
this.lastRefreshTime = s.TimeMgr.getSTimestamp();
p.MessageCenter.dispatch(d.EvName.GOOD_EVIL_GET_PLAYER_DATA);
}
};
t.prototype.getPlayerData = function() {
l.NetMgr.http.sendRequest(c.HttpConst.GET_GOOD_AND_EVIL_TASK_DATA);
};
t.prototype.onGetPlayerData = function(t, e) {
if (1 == e.eRet) {
this.playerTargets = e.targetArrData;
this.buyTokenRemainTime = e.secretNum;
this.playerRemainTime = Math.max(e.maxNum - e.curNum, 0);
this.isHaveHate = e.noteNum > 0;
this.isHaveNewHate = e.isNoteRed;
this.myScore = e.score;
this.npcTargets = null;
this.npcRemainTime = 0;
this.hateTargets = null;
h.default.prefabs.load("goodEvil/goodEvilTask/GoodEvilTaskUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
i.PopUpMgr.addPopUp(o);
});
}
};
t.prototype.join = function(t) {
l.NetMgr.http.sendRequest(c.HttpConst.JOIN_GOOD_OR_EVIL, {
type: t
});
};
t.prototype.onJoin = function(t, e) {
if (1 == e.eRet) {
a.RoleBaseInfo.goodEvilCamp = e.type;
a.RoleBaseInfo.goodEvilPrestige = e.prestige;
}
};
return t;
}();
o.GoodEvilModel = new I();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/SoundMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../mgrs3/GoodEvilMgr": "GoodEvilMgr",
"../utils3/EvName3": "EvName3"
} ],