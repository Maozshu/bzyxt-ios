delegateUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "4d9cflDlGtI3Iaj09u4Claz", "delegateUI");
var i, s = this && this.__extends || (i = function(t, e) {
return (i = Object.setPrototypeOf || {
__proto__: []
} instanceof Array && function(t, e) {
t.__proto__ = e;
} || function(t, e) {
for (var o in e) Object.prototype.hasOwnProperty.call(e, o) && (t[o] = e[o]);
})(t, e);
}, function(t, e) {
i(t, e);
function o() {
this.constructor = t;
}
t.prototype = null === e ? Object.create(e) : (o.prototype = e.prototype, new o());
}), n = this && this.__decorate || function(t, e, o, i) {
var s, n = arguments.length, r = n < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, o, i); else for (var a = t.length - 1; a >= 0; a--) (s = t[a]) && (r = (n < 3 ? s(r) : n > 3 ? s(e, o, r) : s(e, o)) || r);
return n > 3 && r && Object.defineProperty(e, o, r), r;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.delegateUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gui/uicomponents/UISuperLayout"), l = t("../../../scripts/mgrs/TimeMgr"), h = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/utils/EvName"), d = t("../../model3/DelegateModel"), g = t("../../../scripts/gameconfigs/LangMgr"), m = t("../../../scripts/gameconfigs/CFMgr"), f = t("../../../scripts/gui/uicomponents/Alert"), y = t("../../../scripts/models/InventoryDB"), v = t("../../../scripts/mgrs/GSceneMgr"), _ = t("../../utils3/EvName3"), M = t("../../../scripts/mgrs/BundleMgr"), C = t("../../../scripts/models/StoreModel"), I = cc._decorator, b = I.ccclass, N = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "delegateBundle",
prefab: "prefabs/delegateUI"
};
e.yuanbaoNum = null;
e.butlerIcon = null;
e.payAssign = null;
e.payTotalTitle = null;
e.payTotalTime = null;
e.autoAssign = null;
e.autoAssignTime = null;
e.autoTotalTime = null;
e.autoAssignAddBtn = null;
e.autoAssignSubBtn = null;
e.selectTaskBtn = null;
e.selectTaskIcon = null;
e.assignContent = null;
e.assignItem = null;
e.backBtn = null;
e.startBtn = null;
e.startBtnLabel = null;
e.progressContent = null;
e.progressLayout = null;
e.progressItem = null;
e.tipsLimitNum = null;
e.noticeTips = null;
e.tipsBtn = null;
e.costIcon = null;
e.cost4203Icon = null;
e.taskLay = null;
e.taskTemplate = null;
e.item4203 = null;
e.itemList = [];
e.autoTime = 0;
e.taskTypeArr = [];
e.taskItemArr = [];
e.selectTaskType = 0;
e.selectTaskState = !1;
e.allTaskBtn = [];
e.taskMaxNum = 0;
e.curTaskMaxNum = 0;
e.noticeMaxNum = 0;
e.curNoticeMaxNum = 0;
e.curNoticeTitleMaxNum = 0;
e.trMapMaxNum = 0;
e.curTrMapMaxNum = 0;
e.dispatchType = 1;
e.type3CostMap = {};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.tipsLimitNum = this.getPathByNode("UINode/tips");
this.yuanbaoNum = this.getPathByNode("UINode/yuanbaoNum/num");
this.butlerIcon = this.getPathByNode("UINode/butlerIcon");
this.payAssign = this.getPathByNode("UINode/payAssign");
this.payTotalTitle = this.getPathByNode("UINode/payAssign/totalTitle");
this.payTotalTime = this.getPathByNode("UINode/payAssign/totalTime");
this.autoAssign = this.getPathByNode("UINode/autoAssign");
this.autoTotalTime = this.getPathByNode("UINode/autoAssign/totalTime");
this.autoAssignTime = this.getPathByNode("UINode/autoAssign/totalPrice/num");
this.autoAssignSubBtn = this.getPathByNode("UINode/autoAssign/totalPrice/subBtn");
this.addButtonListen(this.autoAssignSubBtn, this, this.onAutoAssignBtn, 1);
this.autoAssignAddBtn = this.getPathByNode("UINode/autoAssign/totalPrice/addBtn");
this.addButtonListen(this.autoAssignAddBtn, this, this.onAutoAssignBtn, 2);
this.backBtn = this.getPathByNode("UINode/backBtn");
this.addButtonListen(this.backBtn, this, this.onBackBtn);
this.startBtn = this.getPathByNode("UINode/startBtn");
this.addButtonListen(this.startBtn, this, this.onStartBtn);
this.startBtnLabel = this.getPathByNode("UINode/startBtn/label1");
this.noticeTips = this.getPathByNode("UINode/noticeTips");
this.noticeTips.active = !1;
this.tipsBtn = this.getPathByNode("UINode/tipsBtn");
this.addButtonListen(this.tipsBtn, this, this.onTipsBtn);
this.selectTaskBtn = this.getPathByNode("UINode/taskBtn");
this.selectTaskIcon = this.getPathByNode("UINode/taskBtn/icon");
this.addButtonListen(this.selectTaskBtn, this, this.onDropTaskBtn);
this.assignContent = this.getPathByNode("UINode/assignTask/scrollowView/view/content");
this.assignItem = this.getPathByNode("UINode/assignTask/scrollowView/view/content/item");
this.assignItem.removeFromParent(!1);
this.progressContent = this.getPathByNode("UINode/progressTask/scrollowView/view/content");
this.progressLayout = this.progressContent.getComponent(p.default);
this.progressItem = this.getPathByNode("UINode/progressTask/scrollowView/view/item");
this.progressItem.removeFromParent(!1);
var e = new cc.Component.EventHandler();
e.target = this.node;
e.component = "delegateUI";
e.handler = "onRefreshEvent";
this.progressLayout.refreshItemEvents.push(e);
this.costIcon = this.getPathByNode("UINode/payAssign/icon");
this.taskLay = this.getPathByNode("UINode/taskLay");
this.taskTemplate = this.getPathByNode("UINode/taskLay/taskItem");
this.taskTemplate.removeFromParent(!1);
this.cost4203Icon = this.getPathByNode("UINode/payAssign/icon4203");
this.item4203 = this.getPathByNode("UINode/item4203");
this.addButtonListen(this.item4203, this, this.onClickCheckItem, 4203);
};
e.prototype.start = function() {
this.getTaskData();
this.yuanbaoNum.getComponent(cc.Label).string = h.RoleBaseInfo.yuanbao.toString();
var t = this.data.dueTime > 0 && l.TimeMgr.getSTimestamp() < this.data.dueTime;
this.item4203.active = t;
t && (this.item4203.getComponentInChildren(cc.Label).string = "" + h.RoleBaseInfo.getItemNum(4203));
var e = this.showFrame(this.data.helperId);
this.setSpriteFrame(this.butlerIcon, "resource/" + e, !0, !1, cc.assetManager.getBundle("delegateBundle"));
this.selectTaskType = 0;
this.autoTime = this.data.autoTime;
this.showLimitTextUI();
this.showTemplate();
this.showTaskAllCost();
this.showDailyLoop(1);
for (var o = 1; o < this.taskTypeArr.length; o++) {
var i = cc.instantiate(this.taskTemplate);
this.taskLay.addChild(i);
i.getChildByName("title").getComponent(cc.Label).string = this.showTaskLabel(o);
i.active = !1;
this.addButtonListen(i, this, this.onSelectTaskBtn, o);
this.taskItemArr.push(i);
}
};
e.prototype.setData = function(t, e) {
this.data = t.housekeeper;
this.dispatchType = e;
if (t.hasOwnProperty("treasureGroup")) {
var o = t.treasureGroup;
for (var i in o) for (var s = o[i], n = 0; n < s.length; n++) this.type3CostMap[s[n]] = i;
}
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.DELEGATE_ADD_TASK, this.addTask, this);
r.MessageCenter.on(u.EvName.DELETE_DELEGATE_NODE, this.delegateTask, this);
r.MessageCenter.on(_.EvName3.DELEGATE_SET_TASK, this.setTask, this);
r.MessageCenter.on(u.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.DELEGATE_ADD_TASK, this.addTask, this);
r.MessageCenter.off(u.EvName.DELETE_DELEGATE_NODE, this.delegateTask, this);
r.MessageCenter.off(_.EvName3.DELEGATE_SET_TASK, this.setTask, this);
r.MessageCenter.off(u.EvName.DELEGATE_AUTO_CLEAN_UI, this.delegateCleanNode, this);
};
e.prototype.onTipsBtn = function() {
f.default.show(g.getText("6000443"));
};
e.prototype.delegateCleanNode = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.showLimitTextUI = function() {
var t = this.data.canNoticeNum;
this.curNoticeTitleMaxNum = t;
if (1 == this.dispatchType) {
this.taskMaxNum = Math.floor(this.data.canTaskNum / 10);
this.curTaskMaxNum = this.taskMaxNum;
if (t) {
this.curNoticeMaxNum = 1;
this.noticeMaxNum = 1;
}
this.trMapMaxNum = m.getConstByID(581);
this.curTrMapMaxNum = this.trMapMaxNum;
this.tipsLimitNum.getComponent(cc.Label).string = g.getText("6000397") + this.data.canTaskNum;
} else {
this.curTaskMaxNum = 10;
this.curNoticeMaxNum = 1;
this.noticeMaxNum = 1;
this.trMapMaxNum = 0;
this.curTrMapMaxNum = 0;
this.tipsLimitNum.getComponent(cc.Label).string = g.getText("6000444");
}
};
e.prototype.showDailyLoop = function(t) {
this.assignContent.destroyAllChildren();
this.allTaskBtn = [];
var e = !0;
2 == t && 1 == this.dispatchType && (!this.data.noticeRtm && this.curNoticeTitleMaxNum || (e = !1));
if (e) if (3 == t) {
var o = 0, i = m.getTable("AutoDailyTask");
for (var s in i) if (3 == i[s].type) {
o = i[s].id;
break;
}
if (o <= 0) {
cc.error("表内不包含类型3的内挂任务配置！！！");
return;
}
var n = this.getTreasure(), r = Object.keys(n);
r.sort(function(t, e) {
return parseInt(t) > parseInt(e) ? 1 : parseInt(t) < parseInt(e) ? -1 : 0;
});
for (var a = r.map(Number), c = 0; c < a.length; c++) {
var p = this.getCurNum(3, o, a[c]), l = cc.instantiate(this.assignItem);
this.assignContent.addChild(l);
this.allTaskBtn.push(l);
(h = l.addComponent("delegateAddAssignNode")).setData3([ 3, o, a[c] ], n[a[c]], p, this.curTrMapMaxNum, this.dispatchType);
}
} else {
e = !1;
i = m.getTable("AutoDailyTask");
for (var s in i) if (i[s].type == t) {
e = !0;
l = cc.instantiate(this.assignItem);
this.assignContent.addChild(l);
this.allTaskBtn.push(l);
var h = l.addComponent("delegateAddAssignNode");
2 == t ? h.setData([ t, parseInt(s) ], this.curNoticeMaxNum, this.data.dueTime, this.curNoticeTitleMaxNum, this.dispatchType) : h.setData([ t, parseInt(s) ], this.curTaskMaxNum, this.data.dueTime);
}
}
this.noticeTips.active = !e;
};
e.prototype.getTreasure = function() {
var t = {}, e = {}, o = m.getTable("treasure_map");
for (var i in o) {
var s = o[i];
(n = t[s.itemgroup]) || (n = t[s.itemgroup] = []);
n.push(s.item);
}
for (var i in t) {
for (var n = t[i], r = 0, a = 0; a < n.length; a++) {
var c = h.RoleBaseInfo.getItemNum(n[a]);
if (c <= 0) {
r = 0;
break;
}
(r <= 0 || c < r) && (r = c);
}
r > 0 && (e[i] = r);
}
return e;
};
e.prototype.showTaskAllCost = function() {
var t = !!this.data.dueTime, e = 0, o = 0, i = null, s = m.getTable("AutoDailyTask");
for (var n in s) if (3 == s[n].type) {
i = s[n];
break;
}
for (var r = 0, a = 0; a < this.itemList.length; a++) {
var c = this.itemList[a].data[0], p = this.itemList[a].itemNum;
if (3 == c) {
if (i) {
r = 4203;
o += i.timecost * p;
e += this.get3Cost(this.itemList[a].data[2]) * p;
}
} else {
var h = m.getItem(this.itemList[a].data[1], "AutoDailyTask");
o += h.timecost * p;
if (!t) {
r = 8888;
e += h.cost * p;
}
}
}
var u = e > 0 ? g.getText("6000329").replace(/\[1\]/, e) : "", d = g.getText("6000330"), f = y.InventoryDB.getDayDurationTime(60 * o);
if (o > 0) {
var v = m.getItem(this.data.helperId, "helper").saveTime;
v > 0 && (f = y.InventoryDB.getDayDurationTime(o * v * 60) + " (" + f + ")");
}
d = d.replace(/\[1\]/, f);
var _ = 1 == this.dispatchType;
this.startBtnLabel.getComponent(cc.Label).string = _ ? g.getText("6000331") : g.getText("6000351");
this.payAssign.active = _;
this.autoAssign.active = !_;
this.data.dueTime && this.data.dueTime < l.TimeMgr.getSTimestamp() && (t = !1);
this.selectTaskBtn.getComponent(cc.Button).interactable = t;
this.selectTaskIcon.active = t;
if (_) {
this.payTotalTime.active = !0;
this.payTotalTitle.getComponent(cc.Label).string = u;
this.payTotalTime.getComponent(cc.Label).string = d;
} else {
-1 == this.autoTime && (this.autoTime = 0);
this.autoTotalTime.getComponent(cc.Label).string = d;
this.autoAssignTime.getComponent(cc.Label).string = this.autoTime;
}
this.costIcon.active = 8888 == r && e > 0;
this.cost4203Icon.active = 4203 == r && e > 0;
};
e.prototype.get3Cost = function(t) {
var e = 0;
if (this.type3CostMap[t]) {
var o = this.type3CostMap[t];
e = parseInt(o.split("|")[1]);
}
return e;
};
e.prototype.showTemplate = function() {
var t = this.data.template;
if (t && 2 == this.dispatchType && t.length > 0) for (var e = 0; e < t.length; e++) {
var o = {};
if (4 == t[e][0]) {
o.data = [ 2, 4 ];
this.curNoticeMaxNum -= t[e][1];
} else {
o.data = [ 1, t[e][0] ];
this.curTaskMaxNum -= t[e][1];
}
o.itemNum = t[e][1];
this.itemList.push(o);
}
this.progressLayout.total(this.itemList.length);
};
e.prototype.delegateTask = function(t, e) {
1 == this.itemList[e].data[0] ? this.curTaskMaxNum += this.itemList[e].itemNum : 2 == this.itemList[e].data[0] ? this.curNoticeMaxNum += this.itemList[e].itemNum : 3 == this.itemList[e].data[0] && (this.curTrMapMaxNum += this.itemList[e].itemNum);
this.itemList.splice(e, 1);
this.updatePage();
};
e.prototype.addTask = function(t, e) {
for (var o = -1, i = 0; i < this.itemList.length; i++) {
var s = this.itemList[i];
if (s.data[0] == e.data[0] && s.data[1] == e.data[1] && s.data[2] == e.data[2]) {
o = i;
break;
}
}
o < 0 ? this.itemList.push(e) : this.itemList[o].itemNum += e.itemNum;
this.itemList.sort(function(t, e) {
var o = t.data[0], i = e.data[0];
return o > i ? 1 : o < i ? -1 : 0;
});
this.updatePage();
};
e.prototype.setTask = function(t, e) {
for (var o = -1, i = 0; i < this.itemList.length; i++) {
var s = this.itemList[i];
if (s.data[0] == e.data[0] && s.data[1] == e.data[1] && s.data[2] == e.data[2]) {
o = i;
break;
}
}
o < 0 ? e.itemNum > 0 && this.itemList.push(e) : e.itemNum > 0 ? this.itemList[o].itemNum = e.itemNum : this.itemList.splice(o, 1);
this.updatePage();
};
e.prototype.updatePage = function() {
var t = this.taskMaxNum;
t = 1 == this.dispatchType ? t : 10;
for (var e = this.noticeMaxNum, o = this.trMapMaxNum, i = 0; i < this.itemList.length; i++) {
var s = this.itemList[i].data[0], n = this.itemList[i].itemNum;
1 == s ? t -= n : 2 == s ? e -= n : 3 == s && (o -= n);
}
this.curTaskMaxNum = t;
this.curNoticeMaxNum = e;
this.curTrMapMaxNum = o;
this.showTaskAllCost();
this.updateTaskLimit();
this.progressLayout.total(this.itemList.length);
};
e.prototype.onAutoAssignBtn = function(t) {
if (1 == t.node.tag1) {
if (0 == this.autoTime) return;
this.autoTime--;
} else {
if (20 == this.autoTime) return;
this.autoTime++;
}
this.autoAssignTime.getComponent(cc.Label).string = this.autoTime;
};
e.prototype.onDropTaskBtn = function() {
var t = !!this.selectTaskState;
this.selectTaskState = !t;
for (var e = 0; e < this.taskItemArr.length; e++) this.taskItemArr[e].active = !t;
};
e.prototype.onSelectTaskBtn = function(t) {
var e = t.node.tag1, o = this.showTaskLabel(e);
this.selectTaskType = e;
this.selectTaskBtn.getChildByName("title").getComponent(cc.Label).string = o;
this.showDailyLoop(e + 1);
for (var i = [], s = 0; s < this.taskTypeArr.length; s++) s != e && i.push(s);
for (s = 0; s < this.taskItemArr.length; s++) {
var n = this.taskItemArr[s], r = this.showTaskLabel(i[s]);
n.getChildByName("title").getComponent(cc.Label).string = r;
this.changButtonTag(n, i[s]);
}
this.selectTaskState = !1;
for (s = 0; s < this.taskItemArr.length; s++) this.taskItemArr[s].active = !1;
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.itemList[e]) {
t.active = !0;
var o = t.getComponent("delegateNode");
o ? o.setData(this.itemList[e], e, this.data.dueTime, this.dispatchType, this.curNoticeTitleMaxNum) : (o = t.addComponent("delegateNode")).setData(this.itemList[e], e, this.data.dueTime, this.dispatchType, this.curNoticeTitleMaxNum);
}
};
e.prototype.onBackBtn = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.onStartBtn = function() {
var t = h.RoleBaseInfo.finishTaskObj;
if (0 == this.itemList.length) f.default.show(g.getText("6000370")); else if (t.hasOwnProperty("L1000")) {
d.DelegateModel.curSceneID = v.GSceneMgr.curSceneID;
if (1 == this.dispatchType) {
if (!this.checkCost()) return;
this.checkAlltask();
for (var e = [], o = {}, i = 0; i < this.itemList.length; i++) 3 == this.itemList[i].data[0] ? o[this.itemList[i].data[2]] = this.itemList[i].itemNum : e.push([ this.itemList[i].data[1], this.itemList[i].itemNum ]);
var s = 0;
for (var n in o) s += o[n];
if (s > 0) {
var r = 0, c = m.getTable("AutoDailyTask");
for (var n in c) if (3 == c[n].type) {
r = parseInt(c[n].id);
break;
}
if (r <= 0) return;
e.push([ r, s ]);
}
d.DelegateModel.reqButlerDispatch(e, v.GSceneMgr.curSceneID, o);
} else {
var p = d.DelegateModel.curTime;
d.DelegateModel.templateInitTime || (p += 36e5 * this.autoTime);
if (p > this.data.dueTime) f.default.show(g.getText("69195")); else {
for (e = [], i = 0; i < this.itemList.length; i++) 3 == this.itemList[i].data[0] || e.push([ this.itemList[i].data[1], this.itemList[i].itemNum ]);
d.DelegateModel.reqButlerAutoDispatch(e, this.autoTime, v.GSceneMgr.curSceneID);
}
}
a.PopUpMgr.removePopUp(this.node);
} else f.default.show(g.getText("6000332"));
};
e.prototype.checkAlltask = function() {
0 == this.data.canTaskNum && null == this.data.task && f.default.show(g.getText("6000371"));
};
e.prototype.checkCost = function() {
var t = !0, e = !!this.data.dueTime, o = {
4203: 0,
8888: 0
}, i = null, s = m.getTable("AutoDailyTask");
for (var n in s) if (3 == s[n].type) {
i = s[n];
break;
}
for (var r = 0; r < this.itemList.length; r++) {
var a = this.itemList[r].data[0], c = this.itemList[r].itemNum, p = 0, l = void 0;
if (3 == a) {
if (i) {
l = 4203;
p += this.get3Cost(this.itemList[r].data[2]) * c;
}
} else {
var u = m.getItem(this.itemList[r].data[1], "AutoDailyTask");
if (!e) {
l = 8888;
p += u.cost * c;
}
}
l && (o[l] ? o[l] += p : o[l] = p);
}
for (var n in o) if (h.RoleBaseInfo.getItemNum(parseInt(n)) < o[n]) {
t = !1;
"4203" == n ? f.default.show(g.getText(6016249)) : "8888" == n && C.StoreModel.openChargeYuanbaoUI();
break;
}
return t;
};
e.prototype.updateTaskLimit = function() {
var t = this.taskTypeArr[this.selectTaskType];
if (3 == t) {
var e = 0, o = m.getTable("AutoDailyTask");
for (var i in o) if (3 == o[i].type) {
e = o[i].id;
break;
}
if (e <= 0) {
cc.error("表内不包含类型3的内挂任务配置！！！");
return;
}
var s = this.getTreasure(), n = Object.keys(s);
n.sort(function(t, e) {
return parseInt(t) > parseInt(e) ? 1 : parseInt(t) < parseInt(e) ? -1 : 0;
});
for (var r = n.map(Number), a = 0; a < r.length; a++) {
var c = this.getCurNum(3, e, r[a]);
this.allTaskBtn[a].getComponent("delegateAddAssignNode").setData3([ 3, e, r[a] ], s[r[a]], c, this.curTrMapMaxNum, this.dispatchType);
}
} else for (i = 0; i < this.allTaskBtn.length; i++) 1 == t ? this.allTaskBtn[i].getComponent("delegateAddAssignNode").setData([ 1, i + 1 ], this.curTaskMaxNum, this.data.dueTime) : 2 == t && this.allTaskBtn[i].getComponent("delegateAddAssignNode").setData([ 2, 4 ], this.curNoticeMaxNum, this.data.dueTime, this.curNoticeTitleMaxNum, this.dispatchType);
};
e.prototype.getCurNum = function(t, e, o) {
for (var i = 0, s = 0; s < this.itemList.length; s++) {
var n = this.itemList[s].data;
n[0] != t || n[1] != e || o && n[2] != o || (i = this.itemList[s].itemNum);
}
return i;
};
e.prototype.showTaskLabel = function(t) {
var e = 6000324;
switch (this.taskTypeArr[t]) {
case 1:
e = 6000324;
break;

case 2:
e = 6000325;
break;

case 3:
e = 6016248;
}
return g.getText(e);
};
e.prototype.getTaskData = function() {
var t = m.getTable("AutoDailyTask");
this.taskTypeArr.length = 0;
for (var e in t) 2 == this.dispatchType && 3 == t[e].type || this.taskTypeArr.indexOf(t[e].type) < 0 && this.taskTypeArr.push(t[e].type);
};
e.prototype.showFrame = function(t) {
return "helperIcon_" + t;
};
e.prototype.onClickCheckItem = function(t) {
var e = t.node.tag1;
if (e > 0) {
var o = m.getItem(e, "item");
M.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(e, i) {
var s = cc.instantiate(i);
s.getComponent("CheckItem").showDetail(o, t.node.getComponent(cc.Sprite).spriteFrame);
a.PopUpMgr.addPopUp(s, void 0, void 0, !0);
});
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.assignItem.destroy();
this.progressItem.destroy();
this.taskTemplate.destroy();
};
return n([ b ], e);
}(c.UIComponent));
o.delegateUI = N;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/GSceneMgr": void 0,
"../../../scripts/mgrs/TimeMgr": void 0,
"../../../scripts/models/InventoryDB": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0,
"../../model3/DelegateModel": "DelegateModel",
"../../utils3/EvName3": "EvName3"
} ],