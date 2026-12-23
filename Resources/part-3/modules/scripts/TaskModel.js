TaskModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "ae8ecB18yhIo4AOHOWCrAY1", "TaskModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.TaskModel = void 0;
var i = t("../gameconfigs/CFMgr"), n = t("../gameconfigs/LangMgr"), r = t("../core/events/MessageCenter"), a = t("../gui/uicomponents/Alert"), s = t("../net/HttpConst"), l = t("../utils/EvName"), c = t("./vos/RoleBaseInfo"), p = t("../net/NetMgr"), h = t("./RoleOtherInfo"), u = t("./TowerModel"), f = t("../mgrs/GSceneMgr"), d = t("../mgrs/BundleMgr"), g = t("../core/ui/mgrs/PopUpMgr"), m = t("../mgrs/LayerMgr"), y = t("../mgrs/LocalStorageMgr"), v = t("../mgrs/StoryDialogMgr"), _ = t("./PackageModel"), S = t("./UserModel"), M = t("../utils/EqUtils"), I = t("./IntimacyModel"), E = t("../mgrs/GameSettings"), T = t("./TaskSystemMgr"), b = t("../mgrs/BattleMgr"), C = t("../gui/guidUI/GuideMgr"), A = t("../utils/MadUtilsTS"), k = t("../models/PartnerModel"), N = t("./TalkDataModel"), R = t("./BrushNpcModel"), D = t("./AchieveModel"), P = function() {
function e() {
this.npcTaskInfo = {};
this.npcId = 0;
this.isOrBubble = 0;
this.finishTaskObj = {};
this.taskSelectId = 0;
this.hideType = 1;
this.taskAy = [];
this.npcLikeNess = {};
this.showFrameWork = !1;
this.trackTaskType = -1;
this.trackTaskId = 0;
this.clickPageId = 0;
this.trackNpcId = 0;
this.trackMapId = "";
this.taskMapPath = null;
this.pauseTrack = !1;
this.newTasks = [];
this.homeMark = !1;
}
e.prototype.init = function() {
this.npcTaskInfo = {};
this.npcId = 0;
this.isOrBubble = 0;
this.finishTaskObj = {};
this.taskSelectId = 0;
this.hideType = 1;
this.taskAy = [];
this.trackMapId = "";
this.trackNpcId = 0;
this.clickPageId = 0;
r.MessageCenter.on(s.HttpConst.GET_TASK, this.getTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.FINISH_TASK, this.finishTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.SYCN_TASK, this.sycnTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.ACCEPTCIRCLETASK, this.acccptCircleTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.GETCIRCLETASK, this.getCircleTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.HIDE_TASK, this.hideTaskCallBack, this);
r.MessageCenter.on(l.EvName.FIGHT_TASK_DATA_SET, this.onSetFightTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.ROGUE_ACCEPT_TASK, this.getRogueTaskCallBack, this);
r.MessageCenter.on(s.HttpConst.ROGUE_FINISHTASK_REWARD, this.finishRogueTaskCallBack, this);
};
e.prototype.getRogueTaskCallBack = function(e, o) {
if (1 == o.eRet) {
if (0 == this.isOrBubble) {
this.npcTaskInfo.hasOwnProperty("taskObj") && this.clearHideTask(this.npcTaskInfo.taskObj.TaskID);
T.default.operationalTasks(0, this.npcTaskInfo);
if (T.default.blankTaskArray.length) return;
var s = this.npcTaskInfo.taskObj.Fight;
if (s > 0) {
b.BattleMgr.startRoguePVEFight({
npcID: s
});
c.RoleBaseInfo.autoFightTaskId = this.npcTaskInfo.taskObj.TaskID;
return;
}
var p = T.default.judgeCurTaskIsFinish(this.npcTaskInfo.taskObj.TaskID, this.npcId);
1 == p.npcState && T.default.finishTaskCheckUI(p);
} else if (1 == this.isOrBubble) {
T.default.operationalTasks(0, this.npcTaskInfo);
r.MessageCenter.dispatch(l.EvName.ON_BUBBLE_TASK, 1);
} else 2 == this.isOrBubble && T.default.operationalTasks(0, this.npcTaskInfo);
Promise.resolve().then(function() {
return t("../../scripts3/model3/RogueModel");
}).then(function(t) {
return t.RogueModel.checkTaskTips();
});
} else if (4 == o.eRet) {
var h = i.getItem(this.npcTaskInfo.taskObj.TaskID, "tasktime");
h && h.hasOwnProperty("overtimetips_on") && 0 == h.overtimetips_on && a.default.show(n.getText("1093"));
} else if (6 == o.eRet) {
var u = i.getItem(o.skillId, "skill"), f = o.CDTime - o.serverTime, d = Math.floor(f / 864e5), g = Math.floor((f - 864e5 * d) / 36e5), m = Math.floor((f - 864e5 * d - 36e5 * g) / 6e4), y = n.getText(6079).replace(/\[1\]/, n.getText(u.Name));
d > 0 && (y += d + n.getText(3784));
y += g + n.getText(3785);
y += m + n.getText(1414);
a.default.show(y);
}
};
e.prototype.finishRogueTaskCallBack = function(e, o) {
var s = this;
if (1 == o.eRet) {
T.default.operationalTasks(2, this.finishTaskObj, this.taskSelectId);
Promise.resolve().then(function() {
return t("../../scripts3/mgrs3/RogueMgr");
}).then(function(t) {
t.RogueMgr.instantSetAndShowAllReward(o);
});
i.getAdventureTaskEvent(this.finishTaskObj.taskObj.TaskID) && delete h.RoleOtherInfo.adventureEvent[this.finishTaskObj.taskObj.TaskID];
this.finishTaskObj.hasOwnProperty("taskObj") && this.clearHideTask(this.finishTaskObj.taskObj.TaskID);
if (this.finishTaskObj.taskObj.textdescribe > 0) {
var c = this.finishTaskObj.taskObj.transfer, p = this, m = {
str: n.getText(this.finishTaskObj.taskObj.textdescribe),
callBack: function() {
T.default.nextCheckMapTask(p.finishTaskObj);
if (c.length) if (2 == c[0]) p.changeSceneShowReward(o, function() {
u.TowerModel.taskFinishEnterTower(0);
}); else {
var t = f.GSceneMgr.go2Scene(c[1], cc.v3(c[2], c[3]));
t && t.then(function() {
p.changeSceneShowReward(o);
});
}
}
};
this.finishTaskObj.taskObj.roadAni > 0 ? d.default.prefabs.load("taskUI/TaskMapAnim", cc.Prefab, function(t, e) {
if (t) {
cc.log(t);
s.gotoSceneDilogUI(m);
} else {
var o = cc.instantiate(e);
o.addComponent("TaskMapAnim").setData(s.finishTaskObj.taskObj.roadAni, function() {
s.gotoSceneDilogUI(m);
});
g.PopUpMgr.addPopUp(o);
}
}) : this.gotoSceneDilogUI(m);
}
r.MessageCenter.dispatch(l.EvName.DELETE_TASK_MIST, this.finishTaskObj.taskObj.TaskID);
Promise.resolve().then(function() {
return t("../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.checkTaskTips();
t.RogueModel.checkUpdateEquips(o);
});
r.MessageCenter.dispatch(l.EvName.FINISH_ROGUE_TASK);
} else 4 == o.eRet ? a.default.show(n.getText("931")) : 5 == o.eRet ? a.default.show(n.getText("932")) : 10 == o.eRet ? cc.log("获取装备锁定数据出错") : 11 == o.eRet && a.default.show(n.getText(8156));
};
e.prototype.clearRogueTaskData = function(t) {
for (var e = 0; e < t.length; e++) {
R.BrushNpcModel.clearCompletionEvent(t[e]);
delete c.RoleBaseInfo.requireTaskObj[t[e]];
delete c.RoleBaseInfo.finishTaskObj[t[e]];
}
var o = JSON.stringify(c.RoleBaseInfo.finishTaskObj);
y.LocalStorageMgr.setItem(c.RoleBaseInfo.roleID + "$#&A", o);
};
e.prototype.onSetFightTaskCallBack = function(t, e) {
var o = e.win.win, n = parseInt(e.npcId);
if (o) {
var a = c.RoleBaseInfo.requireTaskObj;
for (var s in a) {
var p = i.getItem(s, "tasknew");
if (3 == p.Type && n == parseInt(p.SpRequire)) c.RoleBaseInfo.fightTaskObj[n] = !0; else if (6 == p.Type) {
var h = c.RoleBaseInfo.visitorTaskData, u = 1;
for (var f in h) u = f;
if (h.hasOwnProperty(u) && n == h[u].npcId) {
c.RoleBaseInfo.fightTaskObj[n] = !0;
r.MessageCenter.dispatch(l.EvName.TASK_REMOVE_NPC_EVENT, n);
}
} else 7 == p.Type && n == a[s].circleTaskObj.visitNpc && (c.RoleBaseInfo.fightTaskObj[n] = !0);
}
}
T.default.taskAutoFightResult(e.fightObj, !0, e.win);
this.taskTrack(this.trackTaskId);
};
e.prototype.getTaskCallBack = function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("triggerBoxs") && Promise.resolve().then(function() {
return t("../../scripts3/model3/MapBoxModel");
}).then(function(t) {
t.MapBoxModel.addBox(o.triggerBoxs);
});
this.signNewTasks(this.npcTaskInfo.taskObj.TaskID);
C.GuideMgr.enterFirstGuide(this.npcTaskInfo.taskObj.TaskID, 1);
N.talkDataModel.reqTaskTalkData(parseInt(this.npcTaskInfo.taskObj.TaskID));
if (0 == this.isOrBubble) {
this.npcTaskInfo.hasOwnProperty("taskObj") && this.clearHideTask(this.npcTaskInfo.taskObj.TaskID);
T.default.operationalTasks(0, this.npcTaskInfo);
if (T.default.blankTaskArray.length) return;
var h = this.npcTaskInfo.taskObj.Fight;
if (h > 0) {
var u = {
npcSceneID: 1,
npcID: h,
npcData: c.RoleBaseInfo.setCurrentNpcData(h),
showbubble: !1
};
b.BattleMgr.startNpcFight(u);
c.RoleBaseInfo.autoFightTaskId = this.npcTaskInfo.taskObj.TaskID;
return;
}
var f = T.default.judgeCurTaskIsFinish(this.npcTaskInfo.taskObj.TaskID, this.npcId);
1 == f.npcState && T.default.finishTaskCheckUI(f);
} else if (1 == this.isOrBubble) {
T.default.operationalTasks(0, this.npcTaskInfo);
r.MessageCenter.dispatch(l.EvName.ON_BUBBLE_TASK, 1);
} else 2 == this.isOrBubble && T.default.operationalTasks(0, this.npcTaskInfo);
} else if (4 == o.eRet) {
var d = i.getItem(this.npcTaskInfo.taskObj.TaskID, "tasktime");
d && d.hasOwnProperty("overtimetips_on") && 0 == d.overtimetips_on && a.default.show(n.getText("1093"));
} else if (6 == o.eRet) {
var g = i.getItem(o.skillId, "skill"), m = o.CDTime - o.serverTime, y = Math.floor(m / 864e5), v = Math.floor((m - 864e5 * y) / 36e5), _ = Math.floor((m - 864e5 * y - 36e5 * v) / 6e4), S = n.getText(6079).replace(/\[1\]/, n.getText(g.Name));
y > 0 && (S += y + n.getText(3784));
S += v + n.getText(3785);
S += _ + n.getText(1414);
a.default.show(S);
} else p.NetMgr.http.sendRequest(s.HttpConst.SYCN_TASK, {
roleID: c.RoleBaseInfo.roleID
}, null, !1);
};
e.prototype.finishTaskCallBack = function(e, o) {
var y = this;
if (1 == o.eRet) {
Promise.resolve().then(function() {
return t("../../scripts3/model3/RogueModel");
}).then(function(t) {
t.RogueModel.checkUpdateEquips(o);
});
o.hasOwnProperty("triggerBoxs") && Promise.resolve().then(function() {
return t("../../scripts3/model3/MapBoxModel");
}).then(function(t) {
t.MapBoxModel.addBox(o.triggerBoxs);
});
o.hasOwnProperty("clearBoxs") && Promise.resolve().then(function() {
return t("../../scripts3/model3/MapBoxModel");
}).then(function(t) {
t.MapBoxModel.removeBox(o.clearBoxs);
});
this.setTasksChecked([ this.finishTaskObj.taskObj.TaskID ]);
this.finishTaskAddLikeness(this.finishTaskObj.taskObj.TaskID);
T.default.operationalTasks(2, this.finishTaskObj, this.taskSelectId);
if (A.MadUtilsTS.isNullObj(o.rewardArray) && A.MadUtilsTS.isNullObj(o.equipObj)) C.GuideMgr.enterFirstGuide(this.finishTaskObj.taskObj.TaskID, 0); else {
var _ = this.finishTaskObj.taskObj.TaskID, S = {};
if (o.contribution) {
var M = o.contribution - c.RoleBaseInfo.goodEvilContribution;
M > 0 && (S[c.RoleBaseInfo.goodEvilCamp == c.RoleBaseInfo.goodCamp ? 6001811 : 6001812] = M);
c.RoleBaseInfo.goodEvilContribution = o.contribution;
}
v.default.addShowRewardUI1(o.rewardArray, _, o.equipObj, S);
}
i.getAdventureTaskEvent(this.finishTaskObj.taskObj.TaskID) && delete h.RoleOtherInfo.adventureEvent[this.finishTaskObj.taskObj.TaskID];
this.finishTaskObj.hasOwnProperty("taskObj") && this.clearHideTask(this.finishTaskObj.taskObj.TaskID);
if (this.finishTaskObj.taskObj.textdescribe > 0) {
var I = this.finishTaskObj.taskObj.transfer, E = this, b = {
str: n.getText(this.finishTaskObj.taskObj.textdescribe),
callBack: function() {
T.default.nextCheckMapTask(E.finishTaskObj);
if (I.length) if (2 == I[0]) E.changeSceneShowReward(o, function() {
u.TowerModel.taskFinishEnterTower(0);
}); else {
var t = f.GSceneMgr.go2Scene(I[1], cc.v3(I[2], I[3]));
t && t.then(function() {
E.changeSceneShowReward(o);
});
}
}
};
this.finishTaskObj.taskObj.roadAni > 0 ? d.default.prefabs.load("taskUI/TaskMapAnim", cc.Prefab, function(t, e) {
if (t) {
cc.log(t);
y.gotoSceneDilogUI(b);
} else {
var o = cc.instantiate(e);
o.addComponent("TaskMapAnim").setData(y.finishTaskObj.taskObj.roadAni, function() {
y.gotoSceneDilogUI(b);
});
g.PopUpMgr.addPopUp(o);
}
}) : this.gotoSceneDilogUI(b);
}
212320 != this.finishTaskObj.taskObj.TaskID && 212650 != this.finishTaskObj.taskObj.TaskID || r.MessageCenter.dispatch(l.EvName.CHANGE_PLAYER_EVENT);
722670 == this.finishTaskObj.taskObj.TaskID && d.default.prefabs.load("uispineAct/TaskAutoActionUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("TaskAutoActionUI");
g.PopUpMgr.addPopUp(o);
});
o.hasOwnProperty("partners") && k.PartnerModel.updatePartners(o.partners);
r.MessageCenter.dispatch(l.EvName.DELETE_TASK_MIST, this.finishTaskObj.taskObj.TaskID);
Promise.resolve().then(function() {
return t("../../scripts3/model3/AdvancedTaskModel");
}).then(function(t) {
t.AdvancedTaskModel.dutyCheck(y.finishTaskObj.taskObj.TaskID);
});
if (o.hasOwnProperty("triggerCopyBook")) {
h.RoleOtherInfo.sworsState = !0;
r.MessageCenter.dispatch(l.EvName.OPEN_SWORS_EVENT);
}
if (o.titleID && o.titleID > 0) {
var N = o.titleID, R = o.expireTime, P = {};
P[N] = R;
D.AchieveModel.showTitleReward([ N ]);
D.AchieveModel.setAchieveData(P);
}
if (o.hasOwnProperty("AddPartner")) {
k.PartnerModel.addPartnerData(o.AddPartner);
var O = Object.keys(o.AddPartner), B = i.getItem(parseInt(O[0]), "Friend"), w = {
str: n.getText("6017186").replace(/\[1\]/, n.getText(B.name)),
callBack: function() {
1 == Object.keys(k.PartnerModel.partnetDatas).length && Promise.resolve().then(function() {
return t("../../scripts3/utils3/EvName3");
}).then(function(t) {
r.MessageCenter.dispatch(t.EvName3.FIRST_SHOW_PARTNER, O[0]);
});
}
};
d.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
g.PopUpMgr.addPopUp(o, m.LayerMgr.popUpLayer);
o.addComponent("KillDeadUI").setData(w);
});
}
} else if (4 == o.eRet) a.default.show(n.getText("931")); else if (5 == o.eRet) a.default.show(n.getText("932")); else if (2 == o.eRet) p.NetMgr.http.sendRequest(s.HttpConst.SYCN_TASK, {
roleID: c.RoleBaseInfo.roleID
}, null, !1); else if (7 == o.eRet) {
T.default.operationalTasks(2, this.finishTaskObj, this.taskSelectId);
var L = i.getItem(o.taskID, "tasktime");
L && L.dialog > 0 && v.default.addDialogEvent(L.dialog, 0);
} else 10 == o.eRet ? cc.log("获取装备锁定数据出错") : 11 == o.eRet && a.default.show(n.getText(8156));
};
e.prototype.changeSceneShowReward = function(t, e) {
void 0 === e && (e = null);
if (A.MadUtilsTS.isNullObj(t.rewardArray) && A.MadUtilsTS.isNullObj(t.equipObj)) e && e(); else {
var o = this.finishTaskObj.taskObj.TaskID;
v.default.addShowRewardUI1(t.rewardArray, o, t.equipObj, {}, e);
}
};
e.prototype.sycnTaskCallBack = function(t, e) {
if (1 == e.eRet) {
c.RoleBaseInfo.finishTaskObj = {};
if (e.hasOwnProperty("PlayerFinishTaskObj") && e.PlayerFinishTaskObj) {
c.RoleBaseInfo.finishTaskObj = e.PlayerFinishTaskObj;
var o = JSON.stringify(c.RoleBaseInfo.finishTaskObj);
y.LocalStorageMgr.setItem(c.RoleBaseInfo.roleID + "$#&A", o);
}
if (e.hasOwnProperty("acceptTaskMap")) {
c.RoleBaseInfo.requireTaskObj = {};
var n = e.acceptTaskMap;
for (var r in n) {
var a = i.getItem(parseInt(n[r]), "tasknew");
if (a) {
var s = {
taskId: a.TaskID,
taskState: 0,
taskObj: a,
circleTaskObj: {}
};
c.RoleBaseInfo.finishTaskObj.hasOwnProperty(a.TaskID) || (c.RoleBaseInfo.requireTaskObj[a.TaskID] = s);
}
}
}
if (e.hasOwnProperty("PlayerTaskLog") && e.PlayerTaskLog) {
c.RoleBaseInfo.taskLog = e.PlayerTaskLog;
var l = JSON.stringify(e.taskLog);
y.LocalStorageMgr.setItem(c.RoleBaseInfo.roleID + "$#&T", l);
}
e.hasOwnProperty("acceptTaskOrder") && e.acceptTaskOrder && (c.RoleBaseInfo.taskOrder = e.acceptTaskOrder);
}
};
e.prototype.acccptCircleTaskCallBack = function(t, e) {
if (1 == e.eRet) {
var o = {
npcState: 0,
reqTaskObj: {},
taskObj: {}
}, r = c.RoleBaseInfo.finishTaskObj, s = c.RoleBaseInfo.requireTaskObj, l = i.getItem(e.taskID, "tasknew");
if (!s.hasOwnProperty(e.taskID) && !r.hasOwnProperty(e.taskID) && T.default.judgeTaskCondition(l["Pre-Require"]) && T.default.judgeBranchId(l.branchid) && T.default.checkTaskTime(e.taskID)) {
o.npcState = 2;
o.taskObj = l;
}
if (2 == o.npcState) {
var p = o.taskObj.Type;
if (5 == p || 6 == p || 7 == p || 8 == p) {
var h = T.default.produceCircleObj(e.taskID, e.retData);
this.showTaskDialogUI(o, h);
} else T.default.reqTaskCheckUI(o);
this.clearHideTask(e.taskID);
}
} else 5 == e.eRet ? a.default.show(n.getText({
1000010: 1539,
1000020: 1540,
1000030: 1541
}[e.taskID])) : 6 == e.eRet ? a.default.show(n.getText(1093)) : 7 == e.eRet ? a.default.show(n.getText(4320)) : 8 == e.eRet && a.default.show(n.getText("6000335"));
};
e.prototype.getCircleTaskCallBack = function(t, e) {
if (1 == e.eRet) {
this.finishTaskAddLikeness(this.finishTaskObj.taskObj.TaskID);
T.default.operationalTasks(2, this.finishTaskObj, this.taskSelectId);
if (A.MadUtilsTS.isNullObj(e.rewardArray) && A.MadUtilsTS.isNullObj(e.equipObj)) C.GuideMgr.enterFirstGuide(this.finishTaskObj.taskObj.TaskID, 1); else {
var o = this.finishTaskObj.taskObj.TaskID, r = this.finishTaskObj.taskObj.Type;
if (6 == r || 7 == r) {
var l = "", h = e.rewardArray;
for (var u in h) {
var f = i.getItem(u, "item");
l += n.getText(f.Name) + " x" + h[u] + "\n";
}
l += n.getText(6 == r ? 4277 : 4278);
a.default.show(l, [], null, n.getText(123));
} else v.default.addShowRewardUI1(e.rewardArray, o, e.equipObj);
}
this.finishTaskObj.hasOwnProperty("taskObj") && this.clearHideTask(this.finishTaskObj.taskObj.TaskID);
} else 4 == e.eRet ? a.default.show(n.getText("931")) : 5 == e.eRet ? a.default.show(n.getText("932")) : 2 == e.eRet ? p.NetMgr.http.sendRequest(s.HttpConst.SYCN_TASK, {
roleID: c.RoleBaseInfo.roleID
}, null, !1) : 8 == e.eRet ? a.default.show(n.getText({
1000010: 1539,
1000020: 1540,
1000030: 1541
}[e.taskID])) : 9 == e.eRet ? a.default.show(n.getText(1093)) : 10 == e.eRet ? a.default.show(n.getText(4320)) : 11 == e.eRet ? cc.log("获取锁定装备数据出错") : 12 == e.eRet && a.default.show(n.getText(8156));
};
e.prototype.hideTaskCallBack = function(t, e) {
if (1 == e.eRet) if (1 == this.hideType) {
h.RoleOtherInfo.hTaskArr[this.taskAy[0]] = 1;
r.MessageCenter.dispatch(l.EvName.HIDE_TASK_EVENT, this.taskAy[0]);
} else this.clearHideTask(this.taskAy[0]);
};
e.prototype.clearHideTask = function(t) {
if (h.RoleOtherInfo.hTaskArr.hasOwnProperty(t)) {
delete h.RoleOtherInfo.hTaskArr[t];
r.MessageCenter.dispatch(l.EvName.SHOW_TASK_EVENT, t);
}
};
e.prototype.reqGetTask = function(t, e, o) {
this.isOrBubble = e;
this.npcId = o;
this.npcTaskInfo = t;
var i = this.checkOrderDelete(parseInt(t.taskObj.TaskID)), n = {
taskID: t.taskObj.TaskID,
delOrder: i
};
cc.log("请求接取任务ID == " + t.taskObj.TaskID);
3 == t.taskObj.TaskType && f.GSceneMgr.mode == f.GSceneMgr.modeMap.rogue ? p.NetMgr.http.sendReqWithMask(s.HttpConst.ROGUE_ACCEPT_TASK, n) : p.NetMgr.http.sendReqWithMask(s.HttpConst.GET_TASK, n);
};
e.prototype.clearOrder = function() {
for (var t = this.checkOrderDelete(), e = c.RoleBaseInfo.taskOrder, o = 0; o < t.length; o++) {
var i = e.indexOf(t[o]);
i >= 0 && e.splice(i, 1);
}
};
e.prototype.checkOrderDelete = function(t) {
void 0 === t && (t = 0);
for (var e = c.RoleBaseInfo.taskOrder, o = [], n = 0; n < e.length; n++) {
var r = e[n];
if (c.RoleBaseInfo.finishTaskObj.hasOwnProperty(r)) {
var a = i.getTask(r);
if (a && a.Completetips) {
var s = a.Completetips.split("|");
0 != parseInt(s[0]) && this.checkCompleteTip(s[1], parseInt(s[2]), t) || o.push(r);
}
}
}
return o;
};
e.prototype.reqFinishTaskMsg = function(t, e) {
f.GSceneMgr.mode != f.GSceneMgr.modeMap.rogue && _.PackageModel.judgeTaskPackageLimit();
var o = S.UserModel.entity, n = t.taskObj, r = n.TaskID;
this.taskSelectId = e;
this.finishTaskObj = t;
if (5 != n.Type && 6 != n.Type && 7 != n.Type && 8 != n.Type && 9 != n.Type && 10 != n.Type && 11 != n.Type && 12 != n.Type && 13 != n.Type) {
var a = 1;
5 == n.Type || 6 == n.Type || 7 == n.Type || 8 == n.Type ? a = 2 : 1 == n.Repeat && (a = 3);
var s = {
type: a,
taskID: r,
choose: e,
gTime: o.totalGameTime.gameTime
}, l = i.getItem(r, "tasknew");
1 == a && n.Record && (s.taskLogID = "1," + r);
if (8 == n.Type) {
var c = this.deleteItemID(t.reqTaskObj.circleTaskObj.collectItem);
s.itemType = c.itemType;
s.ItemID = c.ItemID;
} else if (2 == n.Type) {
var p = this.getItemOrEquip(l.SpRequire);
if (p.hasOwnProperty("itemType")) {
s.itemType = p.itemType;
s.ItemID = p.ItemID;
}
}
this.checkSpecialTask(t, s);
} else this.reqCircleFinishTaskData(t);
};
e.prototype.deleteItemID = function(t) {
var e = {
itemType: 1,
ItemID: t
};
if (1 == i.getItem(t, "item").Type) {
e.itemType = 2;
e.ItemID = M.EqUtils.getEquipOrUid(t);
}
return e;
};
e.prototype.getItemOrEquip = function(t) {
var e = {};
if (t.split("|").length) {
var o = t.split(",");
if (o.length && 1 == i.getItem(o[0], "item").Type) {
e.itemType = 2;
e.ItemID = M.EqUtils.getEquipOrUid(o[0]);
}
}
return e;
};
e.prototype.finishTaskAddLikeness = function(t) {
var e = i.getItem(t, "tasknew").likability;
if ("0" != e) for (var o = e.split("|"), n = 0; n < o.length; n++) {
var r = o[n].split(",");
r.length > 1 && (0 == parseInt(r[0]) ? I.default.setNcpIntimacy(r[1], parseInt(r[2])) : I.default.setSchoolIntimacy(r[0], parseInt(r[2]), -1));
}
};
e.prototype.addSpeciTask = function() {
p.NetMgr.http.sendRequest(s.HttpConst.LEVEAL_TWONTTASK, {
taskID: "L1000,1"
}, function() {});
};
e.prototype.reqCircleGetTaskData = function(t) {
var e = {
taskID: t,
flag: "zntehzd"
};
p.NetMgr.http.sendReqWithMask(s.HttpConst.ACCEPTCIRCLETASK, e);
};
e.prototype.reqCircleFinishTaskData = function(t) {
var e = S.UserModel.entity, o = t.taskObj, i = {
taskID: o.TaskID,
retData: 0,
gTime: e.totalGameTime.gameTime
};
if (5 == o.Type || 7 == o.Type) i.retData = t.reqTaskObj.circleTaskObj.visitNpc; else if (6 == o.Type) i.retData = t.reqTaskObj.circleTaskObj.evilObj.npcId; else if (8 == o.Type) {
i.retData = t.reqTaskObj.circleTaskObj.collectItem;
var n = this.deleteItemID(t.reqTaskObj.circleTaskObj.collectItem);
i.itemType = n.itemType;
i.ItemID = n.ItemID;
}
p.NetMgr.http.sendReqWithMask(s.HttpConst.GETCIRCLETASK, i);
};
e.prototype.reqHideTask = function(t, e) {
var o = {
type: t,
tIDArr: e
};
this.hideType = t;
this.taskAy = e;
p.NetMgr.http.sendReqWithMask(s.HttpConst.HIDE_TASK, o);
};
e.prototype.taskGuideJudge = function(t, e) {
var o = !1;
if (E.default.getTaskGuideState()) return o;
if (1e3 == parseInt(t) || 5e3 == parseInt(t)) {
for (var n = i.getWorldMapSceneData(e), r = 0; r < n.length; r++) if (this.checkNeedGuideScene(n[r])) {
o = !0;
break;
}
} else o = this.checkNeedGuideScene(e);
return o;
};
e.prototype.checkNeedGuideScene = function(t) {
for (var e = i.getNeedGuideTaskList(t), o = !1, n = 0; n < e.length; n++) {
var r = e[n];
if (T.default.checkTaskTime(r.TaskID) && this.checkTaskIsRequire(r.TaskID)) {
o = !0;
break;
}
}
return o;
};
e.prototype.checkTaskIsRequire = function(t) {
var e = c.RoleBaseInfo.finishTaskObj, o = c.RoleBaseInfo.requireTaskObj, n = i.getItem(t, "tasknew");
return !(o.hasOwnProperty(t) || e.hasOwnProperty(t) || !T.default.judgeTaskCondition(n["Pre-Require"]) || !T.default.judgeBranchId(n.branchid));
};
e.prototype.task_Guide_tip = function() {
var t = new cc.Node("taskTip");
t.anchorX = .5;
t.anchorY = .5;
t.addComponent(cc.Sprite);
var e = cc.tween().by(.5, {
position: cc.v3(0, 10, 0)
}), o = cc.tween().by(.5, {
position: cc.v3(0, -10, 0)
});
cc.tween(t).sequence(e, o).repeatForever().start();
return t;
};
e.prototype.destroy = function() {
this.npcLikeNess = {};
this.npcTaskInfo = {};
this.npcId = 0;
this.isOrBubble = 0;
this.finishTaskObj = {};
this.taskSelectId = 0;
this.hideType = 1;
this.taskAy = [];
this.trackMapId = "";
this.trackNpcId = 0;
this.trackTaskId = 0;
this.taskMapPath = null;
this.clickPageId = 0;
this.trackTaskType = -1;
};
e.prototype.showTaskDialogUI = function(t, e) {
void 0 === e && (e = {});
r.MessageCenter.dispatch(l.EvName.CHANGE_PLAYER_MOVE_STATE, !1);
d.default.loadFrom(d.default.prefabs, "taskUI/TaskFrameWork", cc.Prefab).then(function(o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
i.addComponent("TaskFrameWork").setDatas(t, e);
});
};
e.prototype.gotoSceneDilogUI = function(t) {
d.default.prefabs.load("comUI/KillDeadUI", cc.Prefab, function(e, o) {
var i = cc.instantiate(o);
g.PopUpMgr.addPopUp(i, m.LayerMgr.popUpLayer);
i.addComponent("KillDeadUI").setData(t);
});
};
e.prototype.getMapNpcTaskState = function(t) {
var e = !1;
if (E.default.getTaskGuideState()) return e;
if (i.guideTaskNpcData.hasOwnProperty(t)) for (var o = i.guideTaskNpcData[t], n = 0; n < o.length; n++) if (this.checkTaskIsRequire(o[n])) {
e = !0;
break;
}
return e;
};
e.prototype.checkSpecialTask = function(e, o) {
void 0 === o && (o = {});
var n = {
212660: {
select: 3,
dialog: 2127501
},
212710: {
select: 2,
dialog: 2127502
},
212720: {
select: 1,
dialog: 2127503
},
212730: {
select: 1,
dialog: 2127504
}
};
if (n.hasOwnProperty(o.taskID) && n[o.taskID].select == o.choose) {
var r = n[o.taskID].dialog, a = n[o.taskID].select, l = this;
v.default.addDialogEvent(r, 0, null, function() {
l.judgeYearTask(1, a, e, o);
}, function() {
l.judgeYearTask(2, a, e, o);
}, function() {
l.judgeYearTask(3, a, e, o);
});
} else {
cc.log("完成任务ID == " + o.taskID);
3 == i.getItem(o.taskID, "tasknew").TaskType && f.GSceneMgr.mode == f.GSceneMgr.modeMap.rogue ? Promise.resolve().then(function() {
return t("../../scripts3/model3/vos/RogueRoleInfo");
}).then(function(t) {
var e = t.RogueRoleInfo.entity;
o.hp = e.hp.remaining;
o.hplmt = e.hp.limit;
o.hpfinalValue = e.hp.finalValue;
p.NetMgr.http.sendReqWithMask(s.HttpConst.ROGUE_FINISHTASK_REWARD, o);
}) : p.NetMgr.http.sendReqWithMask(s.HttpConst.FINISH_TASK, o);
}
};
e.prototype.judgeYearTask = function(t, e, o, i) {
if (t == e) this.checkSpecialTask(o, i); else {
this.taskSelectId = t;
i.choose = t;
cc.log("完成任务ID == " + i.taskID);
p.NetMgr.http.sendReqWithMask(s.HttpConst.FINISH_TASK, i);
}
};
e.prototype.birthdayTaskCheck = function() {
var t = c.RoleBaseInfo.finishTaskObj, e = f.GSceneMgr.getCurSceneID();
return !(!{
60015: 1,
60016: 1,
60017: 1
}.hasOwnProperty(e) || !t.hasOwnProperty(212320) || t.hasOwnProperty(212650));
};
e.prototype.birthdayMapTaskCheck = function() {
var t = c.RoleBaseInfo.finishTaskObj, e = f.GSceneMgr.curSceneID;
return !(!{
60015: 1,
60016: 1,
60017: 1
}.hasOwnProperty(e) || !t.hasOwnProperty(212320) || t.hasOwnProperty(212650));
};
e.prototype.getPresetDressId = function(t) {
for (var e = 0; e < t.length; e++) {
var o = t[e].split(",");
if ("3" == o[0]) return parseInt(o[1]);
}
return 0;
};
e.prototype.completeTask = function(t) {
var e = this.checkTask(t);
if (this.trackTaskId == t) if (e == t || 0 == e) 0 != this.trackTaskType ? this.stopTrack() : 0 == (e = this.searchkTaskList()) ? this.stopTrack() : this.taskTrack(e) || this.stopTrack(); else {
var o = i.getItem(e, "tasknew");
o && 3 != o.track && this.taskTrack(e) || this.stopTrack();
} else 0 == this.trackTaskType && (0 == (e = this.searchkTaskList()) ? this.stopTrack() : this.taskTrack(e) || this.stopTrack());
this.checkHideTask();
};
e.prototype.checkHideTask = function() {
var t = c.RoleBaseInfo.finishTaskObj, e = null;
for (var o in t) if ("L1000" != o && h.RoleOtherInfo.hTaskArr.hasOwnProperty(o) && (e = i.getTask(o)) && e.Completetips) {
var n = e.Completetips.split("|");
parseInt(n[0]) > 0 && !this.checkCompleteTip(n[1], parseInt(n[2])) && this.reqHideTask(2, [ parseInt(o) ]);
}
};
e.prototype.searchkTaskList = function() {
var t = c.RoleBaseInfo.requireTaskObj, e = c.RoleBaseInfo.finishTaskObj, o = null;
for (var n in t) {
o = i.getTask(n);
if (!e.hasOwnProperty("k") && 0 == this.getPageId(o) && 1 == o.track && 0 != o.Requiretips) return n;
}
var r = 0;
for (var n in e) if ((r = this.checkTask(parseInt(n))) > 0 && (o = i.getTask(r)) && r != parseInt(n) && 0 == this.getPageId(o) && 1 == o.track && 0 != r) return r;
return 0;
};
e.prototype.checkCompleteTip = function(t, e, o) {
for (var i = !0, n = c.RoleBaseInfo.requireTaskObj, r = c.RoleBaseInfo.finishTaskObj, a = t.split(","), s = a.length, l = 0, p = 0; p < s; p++) (r.hasOwnProperty(a[p]) || n.hasOwnProperty(a[p]) || o == parseInt(a[p])) && l++;
0 == e ? l == s && (i = !1) : l >= e && (i = !1);
return i;
};
e.prototype.checkTask = function(t) {
var e = c.RoleBaseInfo.finishTaskObj;
if (e.hasOwnProperty(t)) {
var o = i.getTask(t).Completetips.split("|");
if (0 == o[0]) return 0;
for (var n = o[1].split(","), r = 0; r < n.length; r++) if (!e.hasOwnProperty(n[r])) {
if (!(e[t] > 0)) return n[r];
if (r + 1 == e[t]) return n[r];
}
}
return t;
};
e.prototype.getPageId = function(t) {
return 2 == t.TaskType || 0 == t.TaskType ? 1 : t.TaskType - 1;
};
e.prototype.checkTrack = function(t) {
var e = i.getItem(t, "tasknew");
this.trackTaskType < 0 ? 0 != e.Requiretips && 1 == e.track && this.taskTrack(t) : 0 == this.trackTaskType && 0 == this.getPageId(e) ? 0 != e.Requiretips && 1 == e.track ? this.taskTrack(t) : 100110 == t && this.taskTrack(100280) : 1 == e.track && (0 != e.ReceiveNpc || e.FinishNpc) && this.taskTrack(t);
this.clickPageId = this.getPageId(e);
};
e.prototype.stopTrack = function() {
this.trackNpcId = 0;
this.trackMapId = "";
this.trackTaskId = 0;
this.taskMapPath = null;
this.trackTaskType = -1;
y.LocalStorageMgr.removeItem("Track#" + c.RoleBaseInfo.roleID);
r.MessageCenter.dispatch(l.EvName.TASK_TRACK, !1);
};
e.prototype.loginCheckTrack = function() {
var t = y.LocalStorageMgr.getItem("Track#" + c.RoleBaseInfo.roleID);
t && this.taskTrack(t);
};
e.prototype.taskTrack = function(t) {
if (0 == t) return !1;
y.LocalStorageMgr.setItem("Track#" + c.RoleBaseInfo.roleID, t);
var e = i.getItem(t, "tasknew"), o = 0;
if (c.RoleBaseInfo.requireTaskObj.hasOwnProperty(t)) {
if (e.hasOwnProperty("item_npc") && e.item_npc > 0) switch (parseInt(e.Type)) {
case 2:
case 12:
case 13:
T.default.judgeItemRequire(e.SpRequire) || (o = e.item_npc);
break;

case 3:
T.default.judgeFightRequire(e.SpRequire) || (o = e.item_npc);
}
} else o = e.ReceiveNpc;
0 == o && (o = e.FinishNpc);
100280 == t && c.RoleBaseInfo.requireTaskObj.hasOwnProperty("100110") && (o = 1008);
if (e) {
var n = i.getItem(o, "npc");
if (!n) {
o = e.Fake_FinishNpc;
n = i.getItem(e.Fake_FinishNpc, "npc");
}
if (n) {
if (this.trackNpcId == o && parseInt(this.trackMapId) == parseInt(n.Map)) {
this.trackTaskType = this.getPageId(e);
this.trackTaskId = t;
return !0;
}
if (0 == n.Map) {
o = e.Fake_FinishNpc;
n = i.getItem(o, "npc");
}
if (n && o > 0 && n.Map > 0) {
this.trackTaskType = this.getPageId(e);
this.trackNpcId = o;
this.trackMapId = "" + n.Map;
this.trackTaskId = t;
r.MessageCenter.dispatch(l.EvName.TASK_TRACK, !0);
return !0;
}
}
}
return !1;
};
e.prototype.signNewTasks = function() {};
e.prototype.setTasksChecked = function() {};
e.prototype.updateMarks = function() {};
e.prototype.checkNewTask = function() {
return this.homeMark;
};
e.prototype.setButtonChecked = function() {};
e.prototype.checkNewTasksState = function() {};
e.prototype.checkTaskStateUIFunc = function(t) {
var e = c.RoleBaseInfo.requireTaskObj;
if (c.RoleBaseInfo.finishTaskObj.hasOwnProperty(t)) return !1;
var o = T.default.judgeNoNpcTask(t);
if (2 == o.npcState) {
T.default.reqTaskCheckUI(o);
return !0;
}
if (e.hasOwnProperty(t)) {
var n = i.getTask(t), r = T.default.judgeCurTaskIsFinish(t, n.FinishNpc);
if (1 == r.npcState) {
T.default.finishTaskCheckUI(r);
return !0;
}
}
return !1;
};
return e;
}();
o.TaskModel = new P();
cc._RF.pop();
}, {
"../../scripts3/mgrs3/RogueMgr": void 0,
"../../scripts3/model3/AdvancedTaskModel": void 0,
"../../scripts3/model3/MapBoxModel": void 0,
"../../scripts3/model3/RogueModel": void 0,
"../../scripts3/model3/vos/RogueRoleInfo": void 0,
"../../scripts3/utils3/EvName3": void 0,
"../core/events/MessageCenter": "MessageCenter",
"../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../gameconfigs/CFMgr": "CFMgr",
"../gameconfigs/LangMgr": "LangMgr",
"../gui/guidUI/GuideMgr": "GuideMgr",
"../gui/uicomponents/Alert": "Alert",
"../mgrs/BattleMgr": "BattleMgr",
"../mgrs/BundleMgr": "BundleMgr",
"../mgrs/GSceneMgr": "GSceneMgr",
"../mgrs/GameSettings": "GameSettings",
"../mgrs/LayerMgr": "LayerMgr",
"../mgrs/LocalStorageMgr": "LocalStorageMgr",
"../mgrs/StoryDialogMgr": "StoryDialogMgr",
"../models/PartnerModel": "PartnerModel",
"../net/HttpConst": "HttpConst",
"../net/NetMgr": "NetMgr",
"../utils/EqUtils": "EqUtils",
"../utils/EvName": "EvName",
"../utils/MadUtilsTS": "MadUtilsTS",
"./AchieveModel": "AchieveModel",
"./BrushNpcModel": "BrushNpcModel",
"./IntimacyModel": "IntimacyModel",
"./PackageModel": "PackageModel",
"./RoleOtherInfo": "RoleOtherInfo",
"./TalkDataModel": "TalkDataModel",
"./TaskSystemMgr": "TaskSystemMgr",
"./TowerModel": "TowerModel",
"./UserModel": "UserModel",
"./vos/RoleBaseInfo": "RoleBaseInfo"
} ],