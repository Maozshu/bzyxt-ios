TrickLotteryModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "733deQxoBZOcpohG97R9Yo3", "TrickLotteryModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TrickLotteryModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/gui/uicomponents/Alert"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/net/NetMgr"), a = t("../../scripts/utils/EvName"), c = t("../../scripts/gameconfigs/LangMgr"), p = t("../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../scripts/mgrs/LayerMgr"), h = t("../../scripts/gameconfigs/CFMgr"), u = t("./SkillKnackModel"), d = t("../../scripts/mgrs/StoryDialogMgr"), g = t("./LotteryRebateModel"), m = t("./TrickExModel"), f = t("../net3/HttpConst3"), y = t("../utils3/EvName3"), v = t("../../scripts/mgrs/TimeMgr"), _ = function() {
function t() {
this.remainTimes = 10;
this.isFree = 0;
this.poolId = 1;
this.lotteryDatas = {};
this.lotteryId = 0;
this.lotteryArr = [];
this.upSkills = [];
this.machineEndTimeMap = {};
this.optionalTimeMap = {};
this.optionalCd = 0;
this.isDefaultLottery = !1;
this.hasRewards = {};
this.achievementLv = 5;
this.receivedRewards = {};
this.achievementNeedNum = 5;
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(n.HttpConst.GET_KNACK_LOTTERY, this.onGetData, this);
i.MessageCenter.on(n.HttpConst.KNACK_LOTTERY, this.onLottery, this);
i.MessageCenter.on(n.HttpConst.GET_KNACK_LOTTERY_HISTORY, this.onGetHistory, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_ACHIEVEMENT_REWARD, this.onGetReward, this);
i.MessageCenter.on(f.HttpConst3.OPTIONAL_SKILL_UP, function(e, o) {
if (1 == o.eRet) {
var s = o.upSkillRateData;
for (var n in s) t.lotteryData[n] = s[n];
var r = o.optionalDatas;
for (var n in t.optionalTimeMap) delete t.optionalTimeMap[n];
for (var a = 0; a < r.length; a++) if (r[a] && r[a].length > 0) {
t.upSkills[a] = r[a][0];
t.optionalTimeMap[r[a][0]] = r[a][1];
} else t.upSkills[a] = 0;
i.MessageCenter.dispatch(y.EvName3.SKILL_UP_EVT);
}
}, this);
};
t.prototype.getReward = function(t) {
r.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_ACHIEVEMENT_REWARD, {
skillId: t
});
};
t.prototype.onGetReward = function(t, e) {
if (1 == e.eRet) {
for (var o in e.achievementReward) this.receivedRewards[o] = e.achievementReward[o];
d.default.addShowRewardUI1(e.rewardArray);
i.MessageCenter.dispatch(a.EvName.GET_TRICK_ACHIEVEMENT_REWARD);
}
};
t.prototype.getHistory = function() {
r.NetMgr.http.sendRequest(n.HttpConst.GET_KNACK_LOTTERY_HISTORY);
};
t.prototype.onGetHistory = function(t, e) {
if (1 == e.eRet) {
this.history = e.history;
i.MessageCenter.dispatch(a.EvName.GET_TRICK_LOTTERY_RECORD);
}
};
t.prototype.reqData = function(t) {
void 0 === t && (t = 0);
this.isDefaultLottery = 0 == t;
this.isDefaultLottery && (this.lotteryDatas = {});
r.NetMgr.http.sendRequest(n.HttpConst.GET_KNACK_LOTTERY, this.isDefaultLottery ? {} : {
lotteryId: t
});
};
t.prototype.setVariable = function(t) {
this.lotteryId = t.lotteryId;
this.lotteryArr = t.lotteryArr;
this.lotteryData = t;
this.remainTimes = t.t;
this.isFree = t.isFree;
this.poolId = t.poolDateId;
g.LotteryRebateModel.hasCanTask = t.isRewardState;
this.upSkills = t.skillArr;
this.machineEndTimeMap = t.eTime;
this.optionalTimeMap = t.optionalEndTimeMap;
this.optionalCd = t.order;
};
t.prototype.onGetData = function(t, e) {
if (1 == e.eRet) {
this.setVariable(e);
this.lotteryDatas[e.lotteryId] = e;
this.isDefaultLottery ? i.MessageCenter.dispatch(a.EvName.GET_DEFAULT_TRICK_LOTTERY_DATA) : i.MessageCenter.dispatch(a.EvName.CHANGE_TRICK_LOTTERY_DATA);
} else 3 == e.eRet && s.default.show(c.getText(1093));
};
t.prototype.changeLotteryMachine = function(t) {
if (this.lotteryDatas[t]) {
this.setVariable(this.lotteryDatas[t]);
i.MessageCenter.dispatch(a.EvName.CHANGE_TRICK_LOTTERY_DATA);
} else this.reqData(t);
};
t.prototype.reqLottery = function(t, e) {
r.NetMgr.http.sendRequest(n.HttpConst.KNACK_LOTTERY, {
lotteryId: this.lotteryId,
lotteryType: t,
skillId: e
});
};
t.prototype.onLottery = function(t, e) {
if (1 == e.eRet) {
this.remainTimes = e.t;
this.isFree = e.isFree;
g.LotteryRebateModel.hasCanTask = e.isRewardState;
i.MessageCenter.dispatch(a.EvName.TRICK_LOTTERY_END);
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickRewardUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
i.addComponent("TrickRewardUI").setData(e);
});
m.TrickExModel.wishSkillId = e.skillId;
} else 5 == e.eRet && s.default.show(c.getText(1093));
};
t.prototype.reqOptionalSkillUp = function(t, e) {
var o = {
lotteryId: this.lotteryId,
upId: t + 1,
skillId: e
};
r.NetMgr.http.sendRequest(f.HttpConst3.OPTIONAL_SKILL_UP, o);
};
t.prototype.getTrickIds = function(t, e) {
var o = h.getTable("skill_Trick"), i = [];
for (var s in o) {
var n = o[s];
n.Trick_use_skill == t && n.Trick_quality == e && i.push(n.ID);
}
return i;
};
t.prototype.hasAchievement = function(t) {
var e = h.getTable("skill_quality");
if (e[t] && e[t][3]) {
var o = e[t][3];
if ("0" != o.collection_reward && "0" != o.show_reward) return !0;
}
return !1;
};
t.prototype.getAchievementTrickNum = function(t) {
for (var e = 0, o = this.getTrickIds(t, this.achievementLv), i = 0; i < o.length; i++) u.SkillKnackModel.isHasKnack(o[i]) && e++;
return e;
};
t.prototype.getAchievementStatus = function(t) {
return this.getAchievementTrickNum(t) < this.achievementNeedNum ? 0 : this.receivedRewards[t] ? 2 : 1;
};
t.prototype.skillCanGetReward = function(t) {
return this.hasAchievement(t) && 1 == this.getAchievementStatus(t);
};
t.prototype.getAllSkills = function() {
var t = h.getTable("skill_Trick_Drop"), e = [];
for (var o in t) {
var i = t[o];
1 == i.groupID && (e.includes(i.skillid) || e.push(i.skillid));
}
return e;
};
t.prototype.getTypeSkills = function(t) {
for (var e = o.TrickLotteryModel.getAllSkills(), i = [], s = 0; s < e.length; s++) h.getItem(e[s], "skill").Type == t && i.push(e[s]);
return i;
};
t.prototype.canGetAchievementReward = function() {
for (var t = this.getAllSkills(), e = !1, o = 0; o < t.length; o++) if (this.skillCanGetReward(t[o])) {
e = !0;
break;
}
return e;
};
t.prototype.typeSkillCanGetReward = function(t) {
for (var e = o.TrickLotteryModel.getTypeSkills(t), i = !1, s = 0; s < e.length; s++) if (this.skillCanGetReward(e[s])) {
i = !0;
break;
}
return i;
};
t.prototype.checkIdxSwitchable = function(t) {
var e = !0, o = this.upSkills[t];
if (o > 0 && this.optionalTimeMap.hasOwnProperty(o)) {
var i = this.optionalTimeMap[o];
e = i > 0 && v.TimeMgr.getSTimestamp() > i;
}
return e;
};
t.prototype.checkSkillSwitchable = function(t) {
var e = !0;
this.optionalTimeMap.hasOwnProperty(t) && this.optionalTimeMap[t] >= 0 && (this.optionalTimeMap[t] <= 0 ? e = !1 : v.TimeMgr.getSTimestamp() < this.optionalTimeMap[t] && (e = !1));
return e;
};
t.prototype.getOptionalCDTime = function(t) {
var e = 0;
this.optionalTimeMap.hasOwnProperty(t) && (e = this.optionalTimeMap[t]);
return e;
};
t.prototype.openAchievementUI = function(t) {
void 0 === t && (t = null);
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/TrickAchievementUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("TrickAchievementUI").setData(t);
p.PopUpMgr.addPopUp(i, l.LayerMgr.popUpLayer);
});
};
t.prototype.openOptionalTrickPool = function(t) {
cc.assetManager.getBundle("skillGrasp").load("prefabs/TrickLottery/OptionalTrickPoolUI", cc.Prefab, function(e, o) {
if (e) cc.log(e); else {
var i = cc.instantiate(o), s = i.addComponent("OptionalTrickPoolUI");
p.PopUpMgr.addPopUp(i);
s.setUpId(t);
}
});
};
t.prototype.getTicketId = function() {
return this.lotteryData.trick_item;
};
return t;
}();
o.TrickLotteryModel = new _();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../net3/HttpConst3": "HttpConst3",
"../utils3/EvName3": "EvName3",
"./LotteryRebateModel": "LotteryRebateModel",
"./SkillKnackModel": "SkillKnackModel",
"./TrickExModel": "TrickExModel"
} ],