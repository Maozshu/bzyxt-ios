AdvancedTaskModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "37f42W/9rdM8pgH4b/McMiB", "AdvancedTaskModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.AdvancedTaskModel = void 0;
var i = t("../../scripts/core/ui/mgrs/PopUpMgr"), s = t("../../scripts/gameconfigs/CFMgr"), n = t("../../scripts/gameconfigs/LangMgr"), r = t("../../scripts/models/vos/RoleBaseInfo"), a = t("../../scripts/net/HttpConst"), c = t("../../scripts/core/events/MessageCenter"), p = t("../../scripts/net/NetMgr"), l = t("../../scripts/mgrs/BundleMgr"), h = t("../../scripts/mgrs/LayerMgr"), u = t("../../scripts/utils/EvName"), d = t("../../scripts/mgrs/StoryDialogMgr"), g = t("../../scripts/gui/uicomponents/Alert"), m = t("../../scripts/models/TaskSystemMgr"), f = t("../../scripts/mgrs/TimeMgr"), y = t("../mgrs3/GoodEvilMgr"), v = t("../../scripts/models/RoleOtherInfo"), _ = function() {
function t() {
this.loadUI = !1;
this.remindStatus = 0;
this.evts = {};
this.dutyId = -1;
this.doneDutyWork = [];
}
t.prototype.init = function() {
c.MessageCenter.on(a.HttpConst.GET_ADVANCED_TASKS_DATA, this.onGetData, this);
c.MessageCenter.on(a.HttpConst.RECEIVE_ADVANCED_TASK, this.onReceiveTask, this);
c.MessageCenter.on(a.HttpConst.RECEIVE_ADVANCED_TASK_REWARD, this.onReceiveReward, this);
c.MessageCenter.on(a.HttpConst.SET_ADVANCED_TASKS_TIP, this.onRemind, this);
c.MessageCenter.on(a.HttpConst.GET_ADVANCED_TASKS_TIP, this.onGetDutyData, this);
};
t.prototype.remind = function() {
p.NetMgr.http.sendRequest(a.HttpConst.SET_ADVANCED_TASKS_TIP);
};
t.prototype.onRemind = function(t, e) {
if (1 == e.eRet) {
this.remindStatus = 1;
c.MessageCenter.dispatch(u.EvName.ADVANCED_TASK_REMIND);
}
};
t.prototype.refreshRewardData = function(t) {
for (var e = 0; e < this.rewardData.length; e++) if (this.rewardData[e].boxId == t) {
this.rewardData[e].state = 1;
return;
}
};
t.prototype.receiveReward = function(t) {
p.NetMgr.http.sendRequest(a.HttpConst.RECEIVE_ADVANCED_TASK_REWARD, {
boxId: t
});
};
t.prototype.onReceiveReward = function(t, e) {
if (1 == e.eRet) {
this.refreshRewardData(e.boxId);
d.default.addShowRewardUI1(e.rewardArray);
c.MessageCenter.dispatch(u.EvName.RECEIVE_ADVANCED_TASK_REWARD);
}
};
t.prototype.receiveTask = function(t) {
p.NetMgr.http.sendRequest(a.HttpConst.RECEIVE_ADVANCED_TASK, {
taskId: t
});
};
t.prototype.onReceiveTask = function(t, e) {
if (1 == e.eRet) {
this.taskData = e.taskData;
c.MessageCenter.dispatch(u.EvName.RECEIVE_ADVANCED_TASK);
e.hasOwnProperty("triggerTaskId") && this.addTask(e.triggerTaskId);
e.hasOwnProperty("clearTask") && this.removeTasks(e.clearTask);
for (var o = 0; o < this.taskData.length; o++) {
var i = this.taskData[o];
if (i.name == r.RoleBaseInfo.userName) {
this.setDutyWorkId(i.id);
break;
}
}
} else if (3 == e.eRet) {
g.default.show(n.getText(6001708));
this.getData();
}
};
t.prototype.removeTasks = function(t) {
for (var e = 0; e < t.length; e++) this.removeTask(t[e]);
};
t.prototype.removeTask = function(t) {
var e = {
npcState: 1,
reqTaskObj: {},
taskObj: s.getItem(t, "tasknew")
};
m.default.operationalTasks(2, e, 0);
};
t.prototype.addTask = function(t) {
var e = {
npcState: 2,
reqTaskObj: {},
taskObj: s.getItem(t, "tasknew")
};
m.default.operationalTasks(0, e);
};
t.prototype.getData = function(t) {
void 0 === t && (t = !1);
this.loadUI = t;
p.NetMgr.http.sendRequest(a.HttpConst.GET_ADVANCED_TASKS_DATA);
};
t.prototype.onGetData = function(t, e) {
if (1 == e.eRet) {
this.taskData = e.taskData;
this.rewardData = e.rewardData;
this.completNum = e.tierNum;
this.rewardRefreshTime = e.boxRefreshTime;
this.remindStatus = e.tipMsg;
this.loadUI && l.default.prefabs.load("goodEvil/advancedTask/AdvancedTaskUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
i.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
});
c.MessageCenter.dispatch(u.EvName.REFRESH_ADVANCED_TASK);
this.updateDoneWorks();
}
};
t.prototype.hasOtherDutyTask = function(t) {
for (var e = 0; e < this.taskData.length; e++) if (this.taskData[e].name == r.RoleBaseInfo.userName && 2 != this.taskData[e].state && this.taskData[e].id != t) return !0;
return !1;
};
t.prototype.setDutyWorkId = function(t) {
if (void 0 === t) {
this.dutyId = -1;
v.RoleOtherInfo.onDuty = !1;
} else if (this.doneDutyWork.includes(t) || 0 == t) {
this.dutyId = 0;
v.RoleOtherInfo.onDuty = !1;
} else {
this.dutyId = t;
v.RoleOtherInfo.onDuty = !0;
}
};
t.prototype.reqGetDutyData = function() {
if (new Date(f.TimeMgr.getSTByDate()).getHours() >= 18) return !1;
p.NetMgr.http.sendRequest(a.HttpConst.GET_ADVANCED_TASKS_TIP, {});
return !0;
};
t.prototype.onGetDutyData = function(t, e) {
1 == e.eRet && y.GoodEvilMgr.setUpAlertPlayers(e.tipData);
};
t.prototype.checkSelfFinished = function() {
return 0 == this.dutyId;
};
t.prototype.dutyCheck = function(t) {
if (!(this.dutyId < 0) && t == s.getItem(this.dutyId, "AdScet_task").mission_end) {
if (!this.doneDutyWork.includes(this.dutyId)) {
this.doneDutyWork.push(this.dutyId);
this.setDutyWork();
c.MessageCenter.dispatch(u.EvName.DUTY_UPDATE_NPC);
}
this.setDutyWorkId(0);
}
};
t.prototype.setDutyWork = function(t) {
void 0 === t ? t = this.doneDutyWork : this.doneDutyWork = t;
this.evts = {};
for (var e = 0; e < t.length; e++) {
var o = s.getItem(t[e], "");
if (o.appearance) for (var i = o.appearance.split("|"), n = 0; n < i.length; n++) {
var r = i[n].split(","), a = this.evts.hasOwnProperty(r[1]) ? this.evts[r[1]] : {};
a[r[0]] = r[2];
this.evts[r[1]] = a;
}
}
};
t.prototype.getDuty2NpcData = function(t) {
return f.TimeMgr.getDate() != v.RoleOtherInfo.dutyDate ? null : t ? this.evts[t] : this.evts;
};
t.prototype.updateDoneWorks = function() {
if (this.taskData && this.taskData.length) {
this.doneDutyWork.length = 0;
for (var t = 0; t < this.taskData.length; t++) 2 == this.taskData[t].state ? this.doneDutyWork.push(this.taskData[t].id) : this.taskData[t].name == r.RoleBaseInfo.userName && this.setDutyWorkId(this.taskData[t].id);
this.setDutyWork();
}
};
return t;
}();
o.AdvancedTaskModel = new _();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/BundleMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/RoleOtherInfo": void 0,
"../../scripts/models/TaskSystemMgr": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../mgrs3/GoodEvilMgr": "GoodEvilMgr"
} ],