WarmUpModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2a0aarQXpFMD5autRtODsx9", "WarmUpModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.WarmUpModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/core/ui/mgrs/PopUpMgr"), n = t("../../scripts/mgrs/BundleMgr"), r = t("../../scripts/mgrs/LayerMgr"), a = t("../../scripts/models/HomeActiveModel"), c = t("../../scripts/models/RoleOtherInfo"), p = t("../../scripts/models/vos/RoleBaseInfo"), l = t("../../scripts/net/HttpConst"), h = t("../../scripts/net/NetMgr"), u = t("../../scripts/utils/EvName"), d = t("../../scripts/gameconfigs/CFMgr"), g = t("../../scripts/gui/uicomponents/Alert"), m = t("../../scripts/gameconfigs/LangMgr"), f = t("../../scripts/models/InventoryModel"), y = t("../../scripts/mgrs/TimeMgr"), v = function() {
function t() {
this._mark = !1;
this.myHttpConstArr = {
getData: {
1023: l.HttpConst.GET_SCHOOL_PREPARE_TASK_DATA,
1025: l.HttpConst.GET_SCHOOL_SUPPORT_PREPARE_TASK_DATA
},
buyTime: {
1023: l.HttpConst.SCHOOL_PREPARE_BUY_NUM,
1025: l.HttpConst.SCHOOL_SUPPORT_PREPARE_BUY_NUM
},
completeTask: {
1023: l.HttpConst.SCHOOL_PREPARE_TASK_COMPLETE,
1025: l.HttpConst.SCHOOL_SUPPORT_PREPARE_TASK_COMPLETE
},
refreshTask: {
1023: l.HttpConst.SCHOOL_PREPARE_TASK_REFRESH,
1025: l.HttpConst.SCHOOL_SUPPORT_PREPARE_TASK_REFRESH
},
submitTask: {
1023: l.HttpConst.SUBMIT_SCHOOL_PREPARE_ITEM,
1025: l.HttpConst.SUBMIT_SCHOOL_SUPPORT_PREPARE_ITEM
},
receiveWages: {
1023: l.HttpConst.SCHOOL_PREPARE_RECEIVE_WAGES,
1025: l.HttpConst.SCHOOL_SUPPORT_PREPARE_RECEIVE_WAGES
}
};
this.rewardNum = 2e5;
this.isWin = !0;
this.oldTasks = [];
this.openActiveId = 1025;
this.totalTime = 0;
this.canBuyTime = 0;
this.finishNum = 0;
this.buyCount = 0;
this.myNum = 0;
this.anotherNum = 0;
this.chooseCamp = p.RoleBaseInfo.goodCamp;
this.anotherCamp = p.RoleBaseInfo.evilCamp;
this.increase = 1;
this.refreshTime = 0;
this.rewardState = 0;
this.exEndTime = 0;
this.taskEndTime = 0;
this.submitNeedNum = 0;
this.submitRemainNum = 0;
this.submitNums = [];
}
t.prototype.init = function() {
var t = this;
i.MessageCenter.on(l.HttpConst.JOIN_PREPARE_CAMP, function(t, e) {
if (1 == e.eRet) {
c.RoleOtherInfo.setActivityData(62, e.schoolCamp);
i.MessageCenter.dispatch(u.EvName.JOIN_PRECAMP_SUCCESS, 1);
} else 2 == e.eRet && g.default.show(m.getText(1093));
}, this);
i.MessageCenter.on(l.HttpConst.GET_SCHOOL_PREPARE_TASK_DATA, this.onGetWarmUpData, this);
i.MessageCenter.on(l.HttpConst.GET_SCHOOL_SUPPORT_PREPARE_TASK_DATA, this.onGetWarmUpData, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_PREPARE_BUY_NUM, this.onBuyTime, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_SUPPORT_PREPARE_BUY_NUM, this.onBuyTime, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_PREPARE_TASK_COMPLETE, this.onCompleteTask, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_SUPPORT_PREPARE_TASK_COMPLETE, this.onCompleteTask, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_PREPARE_TASK_REFRESH, this.onRefreshTask, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_SUPPORT_PREPARE_TASK_REFRESH, this.onRefreshTask, this);
i.MessageCenter.on(l.HttpConst.SUBMIT_SCHOOL_PREPARE_ITEM, this.onSubmitTask, this);
i.MessageCenter.on(l.HttpConst.SUBMIT_SCHOOL_SUPPORT_PREPARE_ITEM, this.onSubmitTask, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_PREPARE_RECEIVE_WAGES, this.onReceiveWages, this);
i.MessageCenter.on(l.HttpConst.SCHOOL_SUPPORT_PREPARE_RECEIVE_WAGES, this.onReceiveWages, this);
i.MessageCenter.on(l.HttpConst.GET_SUPPORT_PREPARE_CAMP, function(e, o) {
if (1 == o.eRet) {
var r = o.supportCamp;
c.RoleOtherInfo.setActivityData(68, r);
i.MessageCenter.dispatch(u.EvName.GET_PRECAMP_SUCCESS);
t._mark && (r > 0 ? a.HomeActiveModel.reqGetAllActivity(1025) : n.default.prefabs.load("activeUI/warmUp/SelectSupportUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("SelectSupportUI");
s.PopUpMgr.addPopUp(o);
}));
} else 2 == o.eRet && g.default.show(m.getText(1093));
}, this);
i.MessageCenter.on(l.HttpConst.SUPPORT_PREPARE_CAMP, function(t, e) {
if (1 == e.eRet) {
c.RoleOtherInfo.setActivityData(68, e.schoolCamp);
i.MessageCenter.dispatch(u.EvName.JOIN_PRECAMP_SUCCESS, 2);
} else 2 == e.eRet && g.default.show(m.getText(1093));
}, this);
};
t.prototype.reqGetCurSupportPrepareCamp = function(t) {
void 0 === t && (t = !1);
this._mark = t;
h.NetMgr.http.sendRequest(l.HttpConst.GET_SUPPORT_PREPARE_CAMP, {});
};
t.prototype.reqJoinPreCamp = function(t) {
c.RoleOtherInfo.getActivityData(62) >= 0 ? h.NetMgr.http.sendRequest(l.HttpConst.JOIN_PREPARE_CAMP, {
geSchool: t
}) : c.RoleOtherInfo.getActivityData(68) >= 0 && h.NetMgr.http.sendRequest(l.HttpConst.SUPPORT_PREPARE_CAMP, {
geSchool: t
});
};
t.prototype.receiveWages = function() {
h.NetMgr.http.sendRequest(this.myHttpConstArr.receiveWages[this.openActiveId]);
};
t.prototype.onReceiveWages = function(t, e) {
if (1 == e.eRet) {
this.rewardState = e.state;
n.default.prefabs.load("activeUI/warmUp/WarmUpRewardUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.getComponent("WarmUpRewardUI").setData(e);
s.PopUpMgr.addPopUp(i, r.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
i.MessageCenter.dispatch(u.EvName.WARM_UP_RECEIVE_WAGES);
} else 3 == e.eRet && this.showNoCampAlert();
};
t.prototype.setChangeData = function(t) {
this.oldTasks = this.tasks;
this.oldItem = t;
};
t.prototype.showNoCampAlert = function() {
g.default.show(m.getText(6001857));
};
t.prototype.submitTask = function(t, e, o, i) {
this.setChangeData(i);
h.NetMgr.http.sendRequest(this.myHttpConstArr.submitTask[this.openActiveId], {
taskId: t,
itemMap: e,
equipMap: o
});
};
t.prototype.onSubmitTask = function(t, e) {
if (1 == e.eRet) {
this.tasks = e.taskMap;
this.finishNum = e.taskCompleteCount;
this.myNum = e.campScoreMap[this.chooseCamp.toString()];
this.anotherNum = e.campScoreMap[this.anotherCamp.toString()];
this.remainTaskNums = e.taskLevelNum;
this.setIncrease(e.basic);
this.showTaskRewardUI(e);
i.MessageCenter.dispatch(u.EvName.WARM_UP_COMPLETE_TASK);
} else 5 == e.eRet && this.showNoCampAlert();
};
t.prototype.getNewTaskData = function() {
for (var t = 0; t < this.tasks.length; t++) {
for (var e = !1, o = 0; o < this.oldTasks.length; o++) this.tasks[t].id != this.oldTasks[o].id || (e = !0);
if (!e) return this.tasks[t];
}
return null;
};
t.prototype.refreshTask = function(t, e) {
this.setChangeData(e);
h.NetMgr.http.sendRequest(this.myHttpConstArr.refreshTask[this.openActiveId], {
taskId: t
});
};
t.prototype.onRefreshTask = function(t, e) {
if (1 == e.eRet) {
this.refreshTime = e.refreshCount;
this.tasks = e.taskMap;
i.MessageCenter.dispatch(u.EvName.WARM_UP_REFRESH_TASK);
} else 5 == e.eRet ? this.showNoCampAlert() : 8 == e.eRet && g.default.show(m.getText(9223));
};
t.prototype.setIncrease = function(t) {
this.increase = Math.round(100 * t - 100);
};
t.prototype.completeTask = function(t, e) {
this.setChangeData(e);
h.NetMgr.http.sendRequest(this.myHttpConstArr.completeTask[this.openActiveId], {
taskId: t
});
};
t.prototype.onCompleteTask = function(t, e) {
if (1 == e.eRet) {
this.finishNum = e.taskCompleteCount;
this.tasks = e.taskMap;
this.myNum = e.campScoreMap[this.chooseCamp.toString()];
this.anotherNum = e.campScoreMap[this.anotherCamp.toString()];
this.remainTaskNums = e.taskLevelNum;
this.setIncrease(e.basic);
this.showTaskRewardUI(e);
i.MessageCenter.dispatch(u.EvName.WARM_UP_COMPLETE_TASK);
} else 4 == e.eRet ? this.showNoCampAlert() : 9 == e.eRet && g.default.show(m.getText(9223));
};
t.prototype.buyTime = function(t) {
h.NetMgr.http.sendRequest(this.myHttpConstArr.buyTime[this.openActiveId], {
num: t
});
};
t.prototype.onBuyTime = function(t, e) {
if (1 == e.eRet) {
this.buyCount = e.buyCount;
this.setTotalTime();
this.setCanBuyTime();
i.MessageCenter.dispatch(u.EvName.WARM_UP_BUY_TIME);
} else 3 == e.eRet && this.showNoCampAlert();
};
t.prototype.getWarmUpData = function(t) {
void 0 === t && (t = 0);
t > 0 && (this.openActiveId = t);
h.NetMgr.http.sendRequest(this.myHttpConstArr.getData[this.openActiveId]);
};
t.prototype.setTotalTime = function() {
this.totalTime = d.getConstByID(484) + this.buyCount;
};
t.prototype.setCanBuyTime = function() {
this.canBuyTime = d.getConstByID(488) - this.buyCount;
};
t.prototype.onGetWarmUpData = function(t, e) {
if (1 == e.eRet) {
this.chooseCamp = e.joinCamp;
this.tasks = e.taskMap;
this.finishNum = e.taskCompleteCount;
this.buyCount = e.buyCount;
this.remainTaskNums = e.taskLevelNum;
this.refreshTime = e.refreshCount;
this.rewardState = e.state;
this.exEndTime = e.endTime1;
this.taskEndTime = e.endTime2;
this.setTotalTime();
this.setCanBuyTime();
this.setIncrease(e.basic);
this.myNum = e.campScoreMap[e.joinCamp.toString()];
this.anotherCamp = e.joinCamp == p.RoleBaseInfo.goodCamp ? p.RoleBaseInfo.evilCamp : p.RoleBaseInfo.goodCamp;
this.anotherNum = e.campScoreMap[this.anotherCamp.toString()];
}
i.MessageCenter.dispatch(u.EvName.GET_WARM_UP_DATA, e);
};
t.prototype.showTaskRewardUI = function(t) {
n.default.prefabs.load("activeUI/warmUp/WarmUpTaskRewardUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
i.getComponent("WarmUpTaskRewardUI").setData(t);
s.PopUpMgr.addPopUp(i, r.LayerMgr.popUpLayer, s.Modal.Translucent, !0);
});
};
t.prototype.showBuyTimeUI = function() {
n.default.prefabs.load("activeUI/warmUp/WarmUpBuyTimeUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
s.PopUpMgr.addPopUp(o, r.LayerMgr.popUpLayer);
});
};
t.prototype.showSubmitUI = function(t, e) {
this.resetSubmitData();
n.default.prefabs.load("activeUI/warmUp/WarmUpSubmitUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
n.getComponent("WarmUpSubmitUI").setMyData(t, e);
s.PopUpMgr.addPopUp(n, r.LayerMgr.popUpLayer);
});
};
t.prototype.showGoldUI = function(t, e) {
n.default.prefabs.load("activeUI/warmUp/WarmUpGoldUI", cc.Prefab, function(o, i) {
var n = cc.instantiate(i);
n.getComponent("WarmUpGoldUI").setMyData(t, e);
s.PopUpMgr.addPopUp(n, r.LayerMgr.popUpLayer);
});
};
t.prototype.getSubmitNum = function() {
for (var t = 0, e = 0; e < this.submitNums.length; e++) t += this.submitNums[e];
return t;
};
t.prototype.getCanSubmitNum = function(t) {
for (var e = 0, o = 0; o < this.submitNums.length; o++) o != t && (e += this.submitNums[o]);
return this.submitNeedNum - e;
};
t.prototype.resetSubmitData = function() {
this.submitNeedNum = 0;
this.submitRemainNum = 0;
this.submitNums = [];
};
t.prototype.isEquipCanSubmit = function(t) {
return !f.InventoryModel.checkEquipLocked(t.uID) && t.numAttr <= 3;
};
t.prototype.hasCanCompleteTask = function() {
if (!this.hasCanCompleteTime()) return !1;
for (var t = 0; t < this.tasks.length; t++) if (1 == this.tasks[t].s) return !0;
return !1;
};
t.prototype.hasCanCompleteTime = function() {
return this.finishNum < d.getConstByID(484) + d.getConstByID(488);
};
t.prototype.canGetScore = function() {
var t = d.getConstByID(485);
return new Date(y.TimeMgr.getSTimestamp()).getHours() < t;
};
return t;
}();
o.WarmUpModel = new v();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/HomeActiveModel": void 0,
"../../scripts/models/InventoryModel": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0
} ],