TaskListUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0787cPh7VRPq78Wr2unYWjd", "TaskListUI");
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
o.TaskListUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/mgrs/BundleMgr"), h = t("../../../scripts/mgrs/LayerMgr"), d = t("../../../scripts/models/RoleOtherInfo"), u = t("../../../scripts/models/TaskModel"), g = t("../../../scripts/models/vos/RoleBaseInfo"), f = t("../../../scripts/utils/EvName"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = t("../../../scripts/mgrs/GameSettings"), y = t("../../../scripts/gui/uicomponents/Alert"), I = t("../../../scripts/gui/uicomponents/UISuperLayout"), b = t("../../../scripts/models/TaskSystemMgr"), C = cc._decorator, _ = C.ccclass, M = (C.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.title = null;
e.sv = null;
e.container = null;
e.taskItem = null;
e.taskNum = null;
e.listData = null;
e.curItemList = [];
e.countNum = 0;
e.selectPagId = 0;
e.ScrollViewJS = null;
e.togglebtns = [];
e.layout = null;
e.newTasks = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curItemList = [];
this.title = this.getPathByNode("SkillInfoBg/PotentialLabel");
this.container = this.getPathByNode("SkillInfoBg/scrollview-FriendList/view/content");
this.taskItem = this.getPathByNode("SkillInfoBg/item");
this.taskItem.addComponent("TaskCellRender");
this.taskItem.removeFromParent(!1);
var e = this.getPathByNode("SkillInfoBg/toggle");
e.getComponent(cc.Toggle).isChecked = !v.default.getTaskGuideState();
this.addButtonListen(e, this, this.onClickTaskGuide);
var o = this.getPathByNode("SkillInfoBg/button");
this.addButtonListen(o, this, this.onClickIgnoreTask);
this.title.getComponent(cc.Label).string = l.getText("575");
this.taskNum = this.getPathByNode("SkillInfoBg/button/Background/Label");
for (var i = 1; i < 4; i++) {
var s = this.getPathByNode("SkillInfoBg/toggleContainer/toggle" + i);
this.addButtonListen(s, this, this.onClickTaskPage, i - 1);
this.togglebtns.push(s);
}
this.layout = this.container.getComponent(I.default);
var n = new cc.Component.EventHandler();
n.target = this.node;
n.component = "TaskListUI";
n.handler = "onRefreshEvent";
this.layout.refreshItemEvents.push(n);
};
e.prototype.onDestroy = function() {
this.newTasksChecked();
t.prototype.onDestroy.call(this);
};
e.prototype.start = function() {
this.selectPagId = u.TaskModel.clickPageId;
this.togglebtns[this.selectPagId].getChildByName("checkmark").active = !0;
this.addTaskList(0);
this.updateHideTaskNum();
};
e.prototype.addScrollView = function() {};
e.prototype.onRefreshEvent = function(t, e) {
var o = this.curItemList[e];
t.show(o, e, this.onRemove.bind(this));
};
e.prototype.onRemove = function(t) {
this.curItemList.splice(t, 1);
this.layout.changetotal(this.curItemList.length);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(f.EvName.HIDE_TASK_EVENT, this.hideTaskCallBack, this);
r.MessageCenter.on(f.EvName.SHOW_TASK_EVENT, this.showTaskCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(f.EvName.HIDE_TASK_EVENT, this.hideTaskCallBack, this);
r.MessageCenter.off(f.EvName.SHOW_TASK_EVENT, this.showTaskCallBack, this);
};
e.prototype.hideTaskCallBack = function(t, e) {
for (var o = 0; o < this.listData[this.selectPagId].length; o++) this.listData[this.selectPagId][o].taskId == e && this.onRemove(o);
this.updateHideTaskNum();
};
e.prototype.showTaskCallBack = function(t, e) {
var o = e, i = g.RoleBaseInfo.requireTaskObj, s = g.RoleBaseInfo.finishTaskObj, n = 1e4;
if (i.hasOwnProperty(o)) {
var r = c.getTask(o);
if (0 != r.Requiretips) {
var a = "";
a = 5 == r.Type || 6 == r.Type || 7 == r.Type ? (a = l.getText(r.Requiretips).replace(/1/, i[o].circleTaskObj.visitMap)).replace(/2/, i[o].circleTaskObj.visitName) : 8 == r.Type ? l.getText(r.Requiretips).replace(/1/, i[o].circleTaskObj.collectName) : l.getText(r.Requiretips);
n -= 1;
if (2 == r.TaskType || 0 == r.TaskType) {
this.listData[1].unshift({
taskId: o,
taskDes: a,
taskState: 0,
count: n,
newTag: -1
});
1 == this.selectPagId && this.layout.total(this.listData[this.selectPagId].length);
} else {
r.TaskType;
this.listData[r.TaskType - 1].unshift({
taskId: o,
taskDes: a,
taskState: 0,
count: n,
newTag: -1
});
this.selectPagId == r.TaskType - 1 && this.layout.total(this.listData[this.selectPagId].length);
}
}
} else if (s.hasOwnProperty(o)) {
var p = c.getTask(o);
if (p && p.Completetips) {
var h = p.Completetips.split("|");
if (parseInt(h[0]) > 0 && this.checkCompleteTip(h[1], parseInt(h[2]))) {
n -= 1;
if (2 == p.TaskType || 0 == p.TaskType) {
this.listData[1].push({
taskId: o,
taskDes: l.getText(h[0]),
taskState: 1,
count: n
});
this.selectPagId;
this.layout.total(this.listData[this.selectPagId].length);
} else {
p.TaskType;
this.listData[p.TaskType - 1].push({
taskId: o,
taskDes: l.getText(h[0]),
taskState: 1,
count: n
});
this.selectPagId == p.TaskType - 1 && this.layout.total(this.listData[this.selectPagId].length);
}
}
}
}
this.updateHideTaskNum();
};
e.prototype.onClickTaskPage = function(t) {
if (this.selectPagId != t.node.tag1) {
this.newTasksChecked();
this.togglebtns[this.selectPagId].getChildByName("checkmark").active = !1;
this.selectPagId = t.node.tag1;
this.setTaskData(this.selectPagId);
u.TaskModel.clickPageId = this.selectPagId;
}
};
e.prototype.onClickTaskGuide = function() {
v.default.setTaskGuideState();
v.default.getTaskGuideState() ? y.default.show(l.getText(4712)) : y.default.show(l.getText(4713));
};
e.prototype.onClickIgnoreTask = function() {
p.default.prefabs.load("taskUI/TaskIgnoredUI", cc.Prefab, function(t, e) {
var o = cc.instantiate(e);
o.addComponent("TaskIgnoreUI");
a.PopUpMgr.addPopUp(o, h.LayerMgr.popUpLayer);
});
};
e.prototype.setTaskData = function(t) {
this.countNum = 0;
this.curItemList = this.listData[t];
this.layout.total(this.curItemList.length);
this.togglebtns[this.selectPagId].getChildByName("checkmark").active = !0;
};
e.prototype.addTaskList = function(t) {
var e = this;
if (0 == t) {
var o = function(t) {
var o = c.getTask(t), i = e.newTasks.indexOf(parseInt(t));
if (!d.RoleOtherInfo.hTaskArr.hasOwnProperty(t) && 0 != o.Requiretips && b.default.judgeBranchId(o.branchid)) {
var r = "";
r = 5 == o.Type || 6 == o.Type || 7 == o.Type ? (r = l.getText(o.Requiretips).replace(/1/, n[t].circleTaskObj.visitMap)).replace(/2/, n[t].circleTaskObj.visitName) : 8 == o.Type ? l.getText(o.Requiretips).replace(/1/, n[t].circleTaskObj.collectName) : l.getText(o.Requiretips);
s += 1;
2 == o.TaskType || 0 == o.TaskType ? e.listData[1].push({
taskId: t,
taskDes: r,
taskState: 0,
count: s,
newTag: i
}) : e.listData[o.TaskType - 1].push({
taskId: t,
taskDes: r,
taskState: 0,
count: s,
newTag: i
});
}
}, i = function(t) {
if ("L1000" != t && !d.RoleOtherInfo.hTaskArr.hasOwnProperty(t)) {
var o = c.getTask(t);
if (o && o.Completetips && b.default.judgeBranchId(o.branchid)) {
var i = o.Completetips.split("|");
if (parseInt(i[0]) > 0 && e.checkCompleteTip(i[1], parseInt(i[2]))) {
s += 1;
2 == o.TaskType || 0 == o.TaskType ? e.listData[1].push({
taskId: t,
taskDes: l.getText(i[0]),
taskState: 1,
count: s
}) : e.listData[o.TaskType - 1].push({
taskId: t,
taskDes: l.getText(i[0]),
taskState: 1,
count: s
});
}
}
}
};
this.listData = [ [], [], [] ];
for (var s = 0, n = g.RoleBaseInfo.requireTaskObj, r = g.RoleBaseInfo.finishTaskObj, a = g.RoleBaseInfo.taskOrder, p = 0; p < a.length; p++) n[a[p]] ? o(a[p]) : r.hasOwnProperty(a[p]) && i(a[p]);
for (var h in n) a.includes(parseInt(h)) || o(h);
for (var h in r) a.includes(parseInt(h)) || i(h);
this.setTaskData(this.selectPagId);
}
};
e.prototype.checkCompleteTip = function(t, e) {
for (var o = !0, i = g.RoleBaseInfo.requireTaskObj, s = g.RoleBaseInfo.finishTaskObj, n = t.split(","), r = n.length, a = 0, c = 0; c < r; c++) (s.hasOwnProperty(n[c]) || i.hasOwnProperty(n[c])) && a++;
0 == e ? a == r && (o = !1) : a >= e && (o = !1);
return o;
};
e.prototype.updateHideTaskNum = function() {
var t = 0, e = g.RoleBaseInfo.requireTaskObj, o = g.RoleBaseInfo.finishTaskObj;
for (var i in d.RoleOtherInfo.hTaskArr) {
var s = c.getTask(i), n = s.Completetips.split("|");
e.hasOwnProperty(i) && 0 == s.Requiretips || o.hasOwnProperty(i) && 0 == n[0] || (e.hasOwnProperty(i) ? 0 != s.Requiretips && t++ : o.hasOwnProperty(i) && 0 != n[0] && t++);
}
this.taskNum.getComponent(cc.Label).string = l.getText(1617) + "(" + t + ")";
};
e.prototype.updateLoadList = function(t) {
var e = cc.instantiate(this.taskItem);
e.active = !0;
var o = e.addComponent("TaskCellRender");
this.container.addChild(e);
e.setSiblingIndex(t.count);
o.setData(t);
};
e.prototype.newTasksChecked = function() {};
return n([ _ ], e);
}(m.UIComponent));
o.TaskListUI = M;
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
"../../../scripts/mgrs/GameSettings": void 0,
"../../../scripts/mgrs/LayerMgr": void 0,
"../../../scripts/models/RoleOtherInfo": void 0,
"../../../scripts/models/TaskModel": void 0,
"../../../scripts/models/TaskSystemMgr": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EvName": void 0
} ],