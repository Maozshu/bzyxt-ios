DelegateModel: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "2def8aGSG1Klqna9CBP1Mdu", "DelegateModel");
Object.defineProperty(o, "__esModule", {
value: !0
});
o.DelegateModel = void 0;
var i = t("../../scripts/core/events/MessageCenter"), s = t("../../scripts/mgrs/TimeMgr"), n = t("../../scripts/net/HttpConst"), r = t("../../scripts/utils/EvName"), a = t("../../scripts/gameconfigs/CFMgr"), c = t("../../scripts/gameconfigs/LangMgr"), p = t("../../scripts/net/NetMgr"), l = t("../../scripts/models/vos/RoleBaseInfo"), h = t("../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../scripts/mgrs/LayerMgr"), d = t("../../scripts/gui/uicomponents/Alert"), g = t("../../scripts/models/ActiveModel"), m = t("../../scripts/models/DartModel"), f = t("../../scripts/models/RumorModel"), y = t("../../scripts/models/WMapAdvModel"), v = t("../../scripts/models/SkillTable"), _ = t("../../scripts/mgrs/GSceneMgr"), M = t("../mgrs3/DelegateMgr"), C = t("../../scripts/models/StoreModel"), I = t("../../scripts/mgrs/StoryDialogMgr"), b = t("../../scripts/net/Net"), N = function() {
function t() {
this.butlerState = null;
this.helperId = 1;
this.dueTime = 0;
this.task = null;
this.taskArr = [];
this.noticeArr = [];
this.noticeIndex = 0;
this.template = null;
this.dispatchTime = 0;
this.dispatchEndTime = 0;
this.dispatchAutoTime = 0;
this.dispatchAutoEndTime = 0;
this.autoTime = 0;
this.evaluate = 0;
this.curSceneID = 0;
this.dispatchType = 1;
this.isLogin = !1;
this.allCost = 0;
this.noticeEvilData = null;
this.dartData = null;
this.evaluateType = 1;
this.getEvaluateType = 1;
this.noticeLabel = null;
this.type = -1;
this.noticeRtm = null;
this.templateInitTime = 0;
this.noticePrefab = !1;
this.templateTask = null;
this.curTime = 0;
this.nextDayTime = 0;
this.noticeId = -1;
this.lastPos = null;
this.noticeNum = 0;
this.hideButtonState = !1;
this.isAdventure = !1;
this.matureArr = [];
this.helperIdArr = [];
this.rewardIdArr = [];
this.followId = 0;
this.trMapArr = [];
this.trMapDicArr = [];
this.mapHeight = 38;
this.tileHeight = 70;
}
t.prototype.init = function() {
this.addEventListeners();
};
t.prototype.addEventListeners = function() {
var t = this;
i.MessageCenter.on(n.HttpConst.GET_HOUSE_KEEPER, function(e, o) {
if (1 == o.eRet) {
cc.assetManager.getBundle("delegateBundle").load("prefabs/delegateUI", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
h.PopUpMgr.addPopUp(s, u.LayerMgr.popUpLayer);
s.addComponent("delegateUI").setData(o, t.dispatchType);
});
t.createAutoDispatchTime(o.housekeeper);
t.changeButler();
}
}, this);
i.MessageCenter.on(n.HttpConst.BUTLER_DISPATCH, function(e, o) {
if (1 == o.eRet) {
t.createAutoDispatchTime(o.housekeeper);
M.DelegateMgr.updateWorkData(!1);
M.DelegateMgr.isWorking && i.MessageCenter.dispatch(r.EvName.FORCE_DISPATCH);
l.RoleBaseInfo.yuanbao = o.note.eco.yuanbao;
} else 2 == o.eRet ? d.default.show(c.getText("6000371")) : 3 == o.eRet ? d.default.show(c.getText("6000335")) : 5 == o.eRet ? d.default.show(c.getText("6000372")) : 6 == o.eRet ? d.default.show(c.getText("8845")) : 7 == o.eRet ? d.default.show(c.getText("6000449")) : 8 == o.eRet && d.default.show(c.getText("6000440"));
}, this);
i.MessageCenter.on(n.HttpConst.SET_TEMPLATE_DATA, function(e, o) {
if (1 == o.eRet) {
t.createAutoDispatchTime(o.housekeeper);
d.default.show(c.getText("6000439"));
} else 2 == o.eRet ? d.default.show(c.getText("6000332")) : 3 == o.eRet && d.default.show(c.getText("6000320"));
}, this);
i.MessageCenter.on(n.HttpConst.DISPATCH_AWARD, function(e, o) {
if (1 == o.eRet) {
t.createAutoDispatchTime(o.housekeeper);
o.housekeeper.noticeArr.length > 0 && null != o.housekeeper.noticeRtm && i.MessageCenter.dispatch(r.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, !0);
if (o.hasOwnProperty("rewardArray")) {
var s = c.getText("6000366") + "\n", n = o.rewardArray;
if (Object.keys(n).length > 0) {
for (var p in n) {
var l = a.getItem(p, "item");
s += c.getText(l.Name) + " x" + n[p] + "\n";
}
var h = o.addEvil;
h > 0 ? s += c.getText("6000375").replace(/\[1\]/, h) : h < 0 && (s += c.getText("6000376").replace(/\[1\]/, Math.abs(h)));
d.default.show(s, [], null, c.getText(123));
} else d.default.show(c.getText("6000366"));
}
i.MessageCenter.dispatch(r.EvName.UPDATE_DELEGATE_DATA);
} else 3 == o.eRet ? d.default.show(c.getText("1530")) : d.default.show(c.getText("1145"));
}, this);
i.MessageCenter.on(n.HttpConst.SET_BUTLER, function(e, o) {
if (1 == o.eRet) {
d.default.show(c.getText("6001256"));
t.helperId = o.housekeeper.helperId;
t.changeButler();
i.MessageCenter.dispatch(r.EvName.CHANGE_DELEGATE_BUTLER);
i.MessageCenter.dispatch(r.EvName.CHANGE_DELEGATE_BUTTON_ICON);
} else 2 == o.eRet && d.default.show(c.getText("6000506"));
}, this);
i.MessageCenter.on(n.HttpConst.BUY_BUTLER, function(e, o) {
if (1 == o.eRet) {
t.helperIdArr = o.housekeeper.helperIdArr;
d.default.show(c.getText("7297"));
i.MessageCenter.dispatch(r.EvName.BUY_DELEGATE_BUTLER, t.helperIdArr);
} else 4 == o.eRet && C.StoreModel.openChargeList();
}, this);
i.MessageCenter.on(n.HttpConst.GET_EVALUATE_DATA, function(e, o) {
var i = [ "delegateAlert", "butlerUI" ], s = cc.assetManager.getBundle("delegateBundle");
if (1 == o.eRet) {
var n = 1 == t.getEvaluateType ? i[0] : i[1];
s.load("prefabs/" + n, cc.Prefab, function(t, e) {
var i = cc.instantiate(e);
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 2, !0);
i.addComponent(n).setData(o);
});
} else {
t.dueTime = o.housekeeper.dueTime;
d.default.show(c.getText("6000449"));
}
}, this);
i.MessageCenter.on(n.HttpConst.PUSH_EVALUATE_DATA, function(e, o) {
if (1 == o.eRet) {
t.evaluateType = 2;
d.default.show(c.getText("6000419"));
} else 2 == o.eRet ? d.default.show(c.getText("6000449")) : d.default.show(c.getText("6000420"));
}, this);
i.MessageCenter.on(n.HttpConst.BUY_BUTLER_VIP, function(e, o) {
if (1 == o.eRet) {
t.dueTime = o.housekeeper.dueTime;
d.default.show(c.getText("6000398"));
} else 2 == o.eRet ? d.default.show(c.getText("6000402")) : d.default.show(c.getText("8845"));
}, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_NOTICE, function(e, o) {
if (1 == o.eRet) {
s.TimeMgr.getSTimestamp();
if (t.noticeId != t.noticeIndex || -1 == t.noticeId || 5 == o.eventType && null == t.noticeEvilData) {
t.createAutoDispatchTime(o.housekeeper);
t.noticeArr || i.MessageCenter.dispatch(r.EvName.REFRESH_DISPATCH_NOTICE_BUTTON, !1);
1e3 == _.GSceneMgr.curSceneID && f.RumorModel.evLoc && i.MessageCenter.dispatch(r.EvName.FINISH_TREASURE_EVENT, 1e3);
f.RumorModel.resetCleanActiveEvent();
t.noticeEvilData = null;
m.DartModel.dartData = null;
t.acceptNoticetask(o);
}
var n = cc.assetManager.getBundle("delegateBundle");
if (!t.noticePrefab) {
t.noticePrefab = !0;
n.load("prefabs/hearsayUI", cc.Prefab, function(e, i) {
var s = t.noticeArr, n = t.noticeIndex, r = cc.instantiate(i);
h.PopUpMgr.addPopUp(r, u.LayerMgr.popUpLayer, 2, !0);
var a = r.getComponent("hearsayUI");
a || (a = r.addComponent("hearsayUI"));
1008 == _.GSceneMgr.curSceneID && 5 == o.eventType && (t.hideButtonState = !0);
a.setData(s, n, t.hideButtonState);
cc.log(t.hideButtonState);
});
}
} else t.dataDestroy();
}, this);
i.MessageCenter.on(n.HttpConst.RECEIVE_HELPER_REWARD, function(e, o) {
if (1 == o.eRet) {
t.rewardIdArr.push(t.helperId);
o.hasOwnProperty("rewardArray") && I.default.addShowRewardUI1(o.rewardArray);
}
}, this);
i.MessageCenter.on(n.HttpConst.GET_HELPER_CALL_LIST, function(t, e) {
1 == e.eRet && cc.assetManager.getBundle("delegateBundle").load("prefabs/ChooseFollowerUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o), s = i.addComponent("ChooseFollowerUI");
h.PopUpMgr.addPopUp(i, u.LayerMgr.popUpLayer, 1, !0);
s.setData(e);
});
}, this);
i.MessageCenter.on(n.HttpConst.CALL_HELPER_BY_ID, function(e, o) {
if (1 == o.eRet) {
o.hasOwnProperty("housekeeper") && (t.followId = o.housekeeper.e);
t.followId == t.helperId ? M.DelegateMgr.hideButler() : M.DelegateMgr.showButler();
i.MessageCenter.dispatch(r.EvName.CALL_HELPER_EVENT);
t.canShowFollower() && b.Net.sendMsg(n.HttpConst.CTS_HOUSE_KEEPCH_REQ, {
roleId: l.RoleBaseInfo.roleID,
houseKeep: t.followId
});
}
}, this);
};
t.prototype.reqGetHelperCallList = function() {
p.NetMgr.http.sendRequest(n.HttpConst.GET_HELPER_CALL_LIST, {});
};
t.prototype.reqCallHelper = function(t) {
p.NetMgr.http.sendRequest(n.HttpConst.CALL_HELPER_BY_ID, {
helperId: t
});
};
t.prototype.acceptNoticetask = function(t) {
var e = _.GSceneMgr.getCurSceneID();
switch (t.eventType) {
case 1:
f.RumorModel.hasSpecialEvent = !0;
var o = f.RumorModel.locations[Math.floor(Math.random() * f.RumorModel.locations.length)];
if (this.lastPos) f.RumorModel.evLoc = {
x: this.lastPos[0],
y: this.lastPos[1]
}; else {
this.lastPos = o;
f.RumorModel.evLoc = {
x: o[0],
y: o[1]
};
}
1e3 == _.GSceneMgr.curSceneID && i.MessageCenter.dispatch(r.EvName.CREATE_BOX_TO_SCENE);
break;

case 3:
f.RumorModel.fightLevel = v.SkillTable.minSkillLevel();
t.hasOwnProperty("idArr") && (f.RumorModel.randEventArray = t.idArr);
m.DartModel.dartData = t.eventID;
1008 == e && m.DartModel.setOpenDart(t.eventID);
break;

case 5:
this.noticeEvilData = t;
if (1008 == e) {
this.createEvilActive();
i.MessageCenter.dispatch(r.EvName.DELEGATE_HIDE_HEARSAY_BUTTON, !0);
}
break;

case 6:
f.RumorModel.fightLevel = v.SkillTable.minSkillLevel();
t.hasOwnProperty("idArr") && (f.RumorModel.randEventArray = t.idArr);
y.WMapAdvModel.start();
1e3 == _.GSceneMgr.curSceneID && i.MessageCenter.dispatch(r.EvName.DELEGATE_ADV_TRIGGERS, !0);
}
};
t.prototype.createAutoDispatchTime = function(t) {
this.updateButlerData(t);
if (t.templateInitTime && !this.dispatchTime && t.template) {
var e = s.TimeMgr.getSTimestamp();
t.dueTime;
t.curTime && (this.curTime = t.curTime);
var o = 0, n = this.getSpeedMulti(), c = t.templateInitTime;
this.curTime += 36e5 * t.autoTime;
this.dispatchAutoTime = this.curTime > c ? this.curTime : this.curTime + 864e5;
for (var p = 0; p < t.template.length; p++) o += a.getItem(t.template[p][0], "AutoDailyTask").timecost * t.template[p][1] * n;
this.dispatchAutoEndTime = this.dispatchAutoTime + 6e4 * o;
if (e >= this.curTime) {
this.task = this.templateTask;
this.taskArr = this.template;
this.dispatchTime = this.dispatchAutoTime;
this.dispatchEndTime = this.dispatchAutoEndTime;
i.MessageCenter.dispatch(r.EvName.DELEGATE_AUTO_CLEAN_UI);
}
}
if (0 == this.curSceneID) {
var l = M.DelegateMgr.getAutoButlerBirthPos();
l && (this.curSceneID = l[0]);
}
};
t.prototype.createEvilActive = function() {
f.RumorModel.fightLevel = v.SkillTable.minSkillLevel();
this.hideButtonState = !0;
g.ActiveModel.setKillActiveEvent(this.noticeEvilData.eventType, this.noticeEvilData.eventID, this.noticeEvilData.beginTime);
};
t.prototype.updateButlerData = function(t) {
t.helperId && (this.helperId = t.helperId);
this.dueTime = t.dueTime;
this.task = t.task;
this.taskArr = t.taskArr;
this.noticeArr = t.noticeArr;
this.noticeIndex = t.noticeIndex;
this.template = t.template;
this.dispatchTime = t.dispatchTime;
this.dispatchEndTime = t.dispatchEndTime;
this.autoTime = t.autoTime;
this.evaluate = t.evaluate;
this.curSceneID = t.mapId;
this.evaluateType = t.evaluateType;
this.type = t.type;
this.noticeRtm = t.noticeRtm;
this.templateInitTime = t.templateInitTime;
this.templateTask = t.templateTask;
t.e && (this.followId = t.e);
t.helperIdArr && (this.helperIdArr = t.helperIdArr);
t.curTime && (this.curTime = t.curTime);
t.helperRewardArr && (this.rewardIdArr = t.helperRewardArr);
this.updateTreasureMapData(t.tgd);
this.curTime && (this.nextDayTime = this.curTime + 864e5);
t.canNoticeNum && (this.noticeNum = t.canNoticeNum);
t.matureArr && (this.matureArr = t.matureArr);
this.checkDuetimeAward();
};
t.prototype.updateTreasureMapData = function(t) {
this.trMapArr.length = 0;
this.trMapDicArr.length = 0;
if (t && !cc.js.isEmptyObject(t)) {
for (var e in t) {
var o = parseInt(e), i = t[e], s = [ o, [] ];
this.trMapArr.push(s);
for (var n in i) {
var r = this.trMapDicArr.indexOf(n);
if (r < 0) {
r = this.trMapDicArr.length;
this.trMapDicArr.push(n);
}
for (var a = 0; a < i[n].length; a++) {
var c = i[n][a] - 1;
s[1][c] = r;
}
}
}
this.trMapArr.sort(function(t, e) {
var o = t[0], i = e[0];
return o > i ? 1 : o < i ? -1 : 0;
});
}
};
t.prototype.getTreasureMapPos = function(t) {
for (var e = "", o = 0, i = 0; i < this.trMapArr.length; i++) {
var s = this.trMapArr[i][1].length;
if (o + s > t) {
var n = t - o, r = this.trMapArr[i][1][n];
e = this.trMapDicArr[r];
} else o += s;
}
var a = [ 0, 0 ];
if (e.length > 0) {
var c = e.split(","), p = this.posConvertFake(parseInt(c[2]), parseInt(c[3]));
a[0] = p.x;
a[1] = p.y;
}
return a;
};
t.prototype.getLastTreasureMapPos = function() {
var t = "";
if (this.trMapArr.length > 0) {
var e = (i = this.trMapArr[this.trMapArr.length - 1][1])[i.length - 1];
t = this.trMapDicArr[e];
}
var o = [ 1e3, 0, 0 ];
if (t.length > 0) {
var i = t.split(","), s = this.posConvertFake(parseInt(i[2]), parseInt(i[3]));
o[1] = s.x;
o[2] = s.y;
}
return o;
};
t.prototype.getTreasureEndT = function(t) {
var e = s.TimeMgr.getSTimestamp();
if (this.dispatchTime > 0 && e < this.dispatchEndTime) {
e = this.dispatchTime;
for (var o = this.getSpeedMulti(), i = 0, n = 0; n < this.taskArr.length; n++) {
var r = this.taskArr[n][0], c = a.getItem(r, "AutoDailyTask");
if (4 == r) i += c.timecost * o * 6e4; else {
if (5 == r) {
for (var p = 0, l = 0; l < this.trMapArr.length; l++) p += this.trMapArr[l][1].length;
i += 1e3 * (t < p ? 60 * (t + 1) : 60 * p) * o;
break;
}
i += this.task[r].length * (c.timecost * o * 6e4 / 10);
}
}
e += i;
}
return e;
};
t.prototype.checkDuetimeAward = function() {
var t = s.TimeMgr.getSTimestamp();
if (t > this.dueTime) {
if (2 == this.type) {
this.dispatchTime = this.template && this.dispatchTime ? this.dispatchTime : null;
this.dispatchEndTime = this.template && this.dispatchTime ? this.dispatchEndTime : null;
this.task = this.templateTask;
this.taskArr = this.template;
} else if (-1 == this.type) {
this.dispatchTime = null;
this.dispatchEndTime = null;
}
this.template = null;
this.templateInitTime = 0;
} else if (2 == this.type && this.template && this.dispatchTime) {
var e = this.getSpeedMulti(), o = 0, i = 0;
this.task = this.templateTask;
this.taskArr = this.template;
for (var n = 0; n < this.template.length; n++) {
var r = a.getItem(this.template[n][0], "AutoDailyTask");
i += 6e4 * r.timecost * e;
o += r.timecost * this.template[n][1] * e;
}
i += this.dispatchTime;
this.dispatchEndTime = t <= i ? this.dispatchTime + 6e4 * o : i;
}
};
t.prototype.loginSetButlerData = function(t) {
this.isLogin = !0;
this.createAutoDispatchTime(t);
};
t.prototype.getTaskTypeByTime = function(t) {
t || (t = s.TimeMgr.getSTimestamp());
var e = 0, o = this.getSpeedMulti();
if (this.dispatchTime > 0 && t > this.dispatchTime && t < this.dispatchEndTime && this.taskArr) for (var i = 0, n = 0; n < this.taskArr.length; n++) {
var r = this.taskArr[n][0], c = a.getItem(r, "AutoDailyTask");
if ((i += 4 == r ? c.timecost * o * 6e4 : 5 == r ? this.taskArr[n][1] * c.timecost * o * 6e4 : this.task[r].length * (c.timecost * o * 6e4 / 10)) > t - this.dispatchTime) {
e = r;
break;
}
}
return e;
};
t.prototype.getTaskByTime = function(t) {
t || (t = s.TimeMgr.getSTimestamp());
var e = this.getSpeedMulti(), o = 0, i = 0, n = 0;
if (this.dispatchTime > 0 && t < this.dispatchEndTime) for (var r = 0, c = 0; c < this.taskArr.length; c++) {
var p = this.taskArr[c][0], l = a.getItem(p, "AutoDailyTask"), h = 0, u = 0;
if (r + (h += 4 == p ? l.timecost * e * 6e4 : 5 == p ? this.taskArr[c][1] * (u += l.timecost * e * 6e4) : this.task[p].length * (u = l.timecost * e * 6e4 / 10)) > t - this.dispatchTime) {
var d = t - this.dispatchTime - r;
o = p;
if (4 == p) {
cc.log("当前任务类型" + p + "即告示牌任务，无需下标");
n = this.dispatchTime + r;
} else {
var g = Math.floor(d > 0 ? d / u : 0);
i = g;
cc.log("当前任务ID" + p + "下标" + g);
n = this.dispatchTime + r + u * g;
}
break;
}
r += h;
}
return [ o, i, n ];
};
t.prototype.checkNotice = function() {
return 0 != this.noticeArr.length;
};
t.prototype.getTaskIndex = function(t) {
t || (t = s.TimeMgr.getSTimestamp());
var e = this.getSpeedMulti(), o = 0;
if (this.dispatchTime > 0 && t < this.dispatchEndTime) {
var i = 0;
try {
for (var n = 0; n < this.taskArr.length; n++) {
var r = this.taskArr[n][0], c = a.getItem(r, "AutoDailyTask"), p = 0;
if (i + (p += 4 == r ? c.timecost * e * 6e4 : 5 == r ? this.taskArr[n][1] * c.timecost * e * 6e4 : this.task[r].length * (c.timecost * e * 6e4 / 10)) > t - this.dispatchTime) {
o = n;
break;
}
i += p;
}
} catch (t) {
cc.log(t.stack);
}
}
return o;
};
t.prototype.getNpcId = function(t, e) {
var o = -1;
if (this.task && this.task[t] && e < this.task[t].length) o = this.task[t][e]; else {
var i = s.TimeMgr.getSTimestamp();
if (this.task[t] && i < this.dispatchEndTime) {
var n = e - this.task[t].length;
o = this.task[t][n];
} else {
o = 0;
cc.log("Seems to be end now. --Akasaka");
}
}
return o;
};
t.prototype.getFormer = function(t, e) {
for (var o = 0, i = 0; i < this.taskArr.length; i++) if (this.taskArr[i][0] == t) {
if (e > 0) 5 != t && (o = this.task[t][e - 1]); else if (i > 0) {
t = this.taskArr[i - 1][0];
if (this.taskArr[t]) {
var s = this.taskArr[i - 1][1];
o = this.task[t][s - 1];
} else 4 == t && (o = 0);
} else t = 0;
break;
}
return [ t, o ];
};
t.prototype.getFormerTaskPair = function(t, e) {
if (e > 0) e--; else for (var o = 0; o < this.taskArr.length; o++) if (this.taskArr[o][0] == t) {
o > 0 ? e = 4 == (t = this.taskArr[o - 1][0]) ? 0 : this.taskArr[o - 1][1] - 1 : t = 0;
break;
}
return [ t, e ];
};
t.prototype.checkBought = function(t) {
return this.helperIdArr.indexOf(parseInt(t)) >= 0;
};
t.prototype.reqGetHouseKeeper = function(t) {
this.dispatchType = t;
p.NetMgr.http.sendRequest(n.HttpConst.GET_HOUSE_KEEPER);
};
t.prototype.reqButlerDispatch = function(t, e, o) {
void 0 === t && (t = []);
var i = {
taskArr: t,
mapId: e
};
o && !cc.js.isEmptyObject(o) && (i.tgIdMap = o);
p.NetMgr.http.sendRequest(n.HttpConst.BUTLER_DISPATCH, i);
};
t.prototype.testFunc = function() {
var t = {
eRet: 1,
note: {
ivch: {
4094: 3,
4203: 990
},
eco: {},
attrch: {},
eqch: {}
},
housekeeper: {
helperId: 1,
dueTime: 1763056763408,
task: {},
taskArr: [ [ 5, 1 ] ],
noticeArr: [],
noticeIndex: -1,
template: null,
dispatchTime: 1760466570347,
dispatchEndTime: 1760466630347,
autoTime: -1,
evaluateType: 1,
type: 1,
taskRtm: 17604576e5,
noticeRtm: 0,
taskNum: {},
mapId: 1120,
templateInitTime: 1760465398073,
templateTask: {},
matureArr: [],
helperIdArr: [],
helperRewardArr: [],
e: 0,
tgd: {
1: {
"1680,1680,1858,1804": [ 1 ]
}
}
}
};
M.DelegateMgr.endDelegate();
s.TimeMgr.sserverT = t.housekeeper.dispatchTime;
s.TimeMgr.startTime = Date.now() - 0;
i.MessageCenter.dispatch(n.HttpConst.BUTLER_DISPATCH, t);
};
t.prototype.testEnd = function() {
i.MessageCenter.dispatch(r.EvName.UPDATE_DELEGATE_DATA);
};
t.prototype.reqButlerAutoDispatch = function(t, e, o) {
void 0 === t && (t = []);
var i = {
template: t,
autoTime: e,
mapId: o
};
p.NetMgr.http.sendRequest(n.HttpConst.SET_TEMPLATE_DATA, i);
};
t.prototype.reqButlerAward = function() {
p.NetMgr.http.sendRequest(n.HttpConst.DISPATCH_AWARD, {});
};
t.prototype.reqSetButler = function(t) {
var e = {
helperId: t
};
p.NetMgr.http.sendRequest(n.HttpConst.SET_BUTLER, e);
};
t.prototype.reqBuyButler = function(t) {
var e = {
helperId: t
};
p.NetMgr.http.sendRequest(n.HttpConst.BUY_BUTLER, e);
};
t.prototype.reqReceiveNotice = function(t) {
this.noticeId = t;
-1 == t && (t = 0);
var e = {
index: t
};
p.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_NOTICE, e);
};
t.prototype.reqGetEvaluate = function(t) {
this.getEvaluateType = t;
p.NetMgr.http.sendRequest(n.HttpConst.GET_EVALUATE_DATA);
};
t.prototype.reqPushEvaluate = function(t, e) {
var o = {
helperId: t,
type: e
};
p.NetMgr.http.sendRequest(n.HttpConst.PUSH_EVALUATE_DATA, o);
};
t.prototype.reqBuyButlerVip = function(t) {
var e = {};
e.type = t;
p.NetMgr.http.sendRequest(n.HttpConst.BUY_BUTLER_VIP, e);
};
t.prototype.reqReceiveHelperReward = function() {
p.NetMgr.http.sendRequest(n.HttpConst.RECEIVE_HELPER_REWARD, {
helperId: this.helperId
});
};
t.prototype.checkReceived = function() {
var t = !1;
this.rewardIdArr.includes(this.helperId) && (t = !0);
return t;
};
t.prototype.isWorkingOnKillEvil = function() {
var t = !1, e = s.TimeMgr.getSTimestamp();
if (e >= this.dispatchTime && e <= this.dispatchEndTime) for (var o in this.task) if (2 == parseInt(o)) {
t = !0;
break;
}
return t;
};
t.prototype.isAward = function() {
var t = s.TimeMgr.getSTimestamp();
return !!(this.dispatchEndTime && t >= this.dispatchEndTime);
};
t.prototype.dataDestroy = function() {
this.task = null;
this.taskArr = [];
this.noticeArr = [];
this.noticeIndex = 0;
this.template = null;
this.dispatchTime = 0;
this.dispatchEndTime = 0;
this.autoTime = 0;
this.evaluate = 0;
this.evaluateType = 1;
this.templateInitTime = 0;
this.noticeLabel = null;
this.noticeRtm = null;
this.templateTask = null;
this.lastPos = null;
this.noticeNum = 0;
};
t.prototype.getSpeedMulti = function() {
var t = a.getItem(this.helperId, "helper");
return t.saveTime > 0 ? t.saveTime : 1;
};
t.prototype.checkCurScene = function(t) {
return this.curSceneID == t;
};
t.prototype.checkVip = function() {
var t = s.TimeMgr.getSTimestamp();
return this.dueTime > 0 && t < this.dueTime;
};
t.prototype.changeButler = function() {
var t = M.DelegateMgr.getButlerNode().getComponent("Butler");
t.setPlayer();
t.changeState("stand");
};
t.prototype.isCurButlerFollowing = function() {
return this.followId > 0 && this.followId == this.helperId;
};
t.prototype.canShowFollower = function() {
return !![ 0, 1, 3, 4, 5, 7, 9 ].includes(_.GSceneMgr.mode);
};
t.prototype.posConvertFake = function(t, e, o) {
o || (o = {
x: 0,
y: 0
});
o.x = t;
o.y = this.mapHeight * this.tileHeight - e;
return o;
};
t.prototype.bigMapDataUpdate = function(t, e) {
this.mapHeight = t;
this.tileHeight = e;
};
t.prototype.destroy = function() {
M.DelegateMgr.endDelegate(!0);
this.helperId = 1;
this.dueTime = 0;
this.task = null;
this.taskArr = [];
this.noticeArr = [];
this.noticeIndex = 0;
this.template = null;
this.dispatchTime = 0;
this.dispatchEndTime = 0;
this.autoTime = 0;
this.evaluate = 0;
this.evaluateType = 1;
this.type = -1;
this.templateInitTime = 0;
this.noticeLabel = null;
this.noticeRtm = null;
this.templateTask = null;
this.curTime = 0;
this.nextDayTime = 0;
this.lastPos = null;
this.noticeNum = 0;
this.matureArr = [];
this.noticeEvilData = null;
this.helperIdArr = [];
this.isAdventure = !1;
this.followId = 0;
};
return t;
}();
o.DelegateModel = new N();
cc._RF.pop();
}, {
"../../scripts/core/events/MessageCenter": void 0,
"../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../scripts/gameconfigs/CFMgr": void 0,
"../../scripts/gameconfigs/LangMgr": void 0,
"../../scripts/gui/uicomponents/Alert": void 0,
"../../scripts/mgrs/GSceneMgr": void 0,
"../../scripts/mgrs/LayerMgr": void 0,
"../../scripts/mgrs/StoryDialogMgr": void 0,
"../../scripts/mgrs/TimeMgr": void 0,
"../../scripts/models/ActiveModel": void 0,
"../../scripts/models/DartModel": void 0,
"../../scripts/models/RumorModel": void 0,
"../../scripts/models/SkillTable": void 0,
"../../scripts/models/StoreModel": void 0,
"../../scripts/models/WMapAdvModel": void 0,
"../../scripts/models/vos/RoleBaseInfo": void 0,
"../../scripts/net/HttpConst": void 0,
"../../scripts/net/Net": void 0,
"../../scripts/net/NetMgr": void 0,
"../../scripts/utils/EvName": void 0,
"../mgrs3/DelegateMgr": "DelegateMgr"
} ],