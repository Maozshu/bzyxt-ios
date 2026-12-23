TorchAltarUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "bb8a9d51IBF06RzVYNxDy52", "TorchAltarUI");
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
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/mgrs/StoryDialogMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../../scripts/mgrs/BundleMgr"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../net3/HttpConst3"), g = t("../../../../scripts/net/NetMgr"), m = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/gui/uicomponents/Alert"), y = t("../../../../scripts/models/vos/RoleBaseInfo"), v = t("../../../../scripts/models/RumorModel"), _ = t("../../../../scripts/mgrs/LayerMgr"), M = t("../../../../scripts/utils/EvName"), C = t("../../../../scripts/models/RoleOtherInfo"), I = cc._decorator.ccclass, b = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.altarCostCounts = {};
e.altarFlameNodes = {};
e.taskBox = null;
e.endBox = null;
e.taskTemplate = null;
e.taskContent = null;
e.moreTip = null;
e.taskTimer = null;
e.endTimer = null;
e.taskEndT = 0;
e.endT = 0;
e.finTasks = [];
e._curTaskId = 0;
e._tasksMap = {};
e.prefabName = "active/TorchAltarUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 1; e <= 3; e++) {
var o = a.getItem(e, "torch_altar");
this.getPathByNode("altarBox/title_" + e).getComponent(cc.Label).string = c.getText(o.name);
var i = this.getPathByNode("altarBox/a" + e), s = this.getPathByNode("altarBox/af" + e);
s.active = !1;
this.altarFlameNodes[e] = s;
this.setSpriteFrame(i, "torch/" + o.pic, !0, function() {}, cc.assetManager.getBundle("active"));
this.addButtonListen(i, this, this.onClickAltar, e);
var n = this.getPathByNode("altarBox/a" + e + "Lay/icon");
this.setItemSprite(n, o.cost[0]);
this.addButtonListen(n, this, this.onClickCheckCostIcon, o.cost[0]);
var r = y.RoleBaseInfo.getItemNum(o.cost[0]), p = o.cost[1], l = this.getPathByNode("altarBox/a" + e + "Lay/count").getComponent(cc.Label);
l.string = r + "/" + p;
l.node.color = r >= p ? cc.color(0, 0, 0) : cc.color(155, 155, 155);
this.altarCostCounts[e] = l;
}
this.taskBox = this.getPathByNode("taskBox");
this.endBox = this.getPathByNode("endBox");
this.taskTemplate = this.getPathByNode("box/taskItem");
this.taskContent = this.getPathByNode("taskBox/sv/view/content");
this.moreTip = this.getPathByNode("taskBox/moreTip");
this.taskTimer = this.getPathByNode("taskBox/timer_0").getComponent(cc.Label);
this.endTimer = this.getPathByNode("endBox/timer_1").getComponent(cc.Label);
var h = this.getPathByNode("TipBtn");
this.addButtonListen(h, this, this.onClickTip);
};
e.prototype.start = function() {
this.reqGetTorchData();
};
e.prototype.update = function() {
if (this.taskEndT > 0 && this.endTimer && this.taskTimer) {
var t = m.TimeMgr.getSTimestamp();
if (t < this.taskEndT) {
var e = Math.max(this.taskEndT - t, 0);
this.taskTimer.string = c.getText(6000553) + v.RumorModel.showSecond2DayTime(e / 1e3);
} else {
e = Math.max(this.endT - t, 0);
this.endTimer.string = c.getText(6000553) + v.RumorModel.showSecond2DayTime(e / 1e3);
}
}
this.moreTip && this.taskContent && (this.taskContent.height > this.taskContent.parent.height + 15 ? this.moreTip.active = this.taskContent.height - this.taskContent.y - this.taskContent.parent.height > 15 : this.moreTip.active = !1);
};
e.prototype.initialize = function() {
var t = m.TimeMgr.getSTimestamp();
this.taskBox.active = t < this.taskEndT;
this.endBox.active = t > this.taskEndT;
if (t < this.taskEndT) {
this.taskContent.destroyAllChildren();
var e = a.getTable("torch_task"), o = Object.keys(e);
o.sort(function(t, e) {
return t > e ? 1 : t < e ? -1 : 0;
});
for (var i = 0; i < o.length; i++) {
var s = cc.instantiate(this.taskTemplate), n = s.addComponent("TorchAltarTaskCell");
this.taskContent.addChild(s);
this._tasksMap[o[i]] = s;
n.init(o[i], this);
n.updateShow(this.finTasks.indexOf(parseInt(o[i])) >= 0);
}
}
};
e.prototype.checkTaskState = function(t) {
t = parseInt(t);
var e = 0;
this.finTasks.indexOf(t) >= 0 && (e = 2);
return e;
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.HttpConst3.GET_TORCH_DATA, this.onGetTorchData, this);
u.MessageCenter.on(d.HttpConst3.TORCH_TASK_COMPLETE, this.onTorchTaskFinish, this);
u.MessageCenter.on(d.HttpConst3.TORCH_ALTAR, this.onAltarLightUp, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.HttpConst3.GET_TORCH_DATA, this.onGetTorchData, this);
u.MessageCenter.off(d.HttpConst3.TORCH_TASK_COMPLETE, this.onTorchTaskFinish, this);
u.MessageCenter.off(d.HttpConst3.TORCH_ALTAR, this.onAltarLightUp, this);
};
e.prototype.onGetTorchData = function(t, e) {
if (1 == e.eRet) {
this.endT = e.endTime;
this.taskEndT = e.activeendtime;
this.finTasks = e.torchData.cts;
C.RoleOtherInfo.setActivityData(81, this.finTasks, [ this.taskEndT, this.endT ]);
this.initialize();
this.updateAltarShow();
}
u.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
};
e.prototype.onTorchTaskFinish = function(t, e) {
var o;
if (1 == e.eRet) {
this.finTasks = e.torchData.cts;
C.RoleOtherInfo.setActivityData(81, this.finTasks);
this._curTaskId > 0 && (null === (o = this._tasksMap[this._curTaskId]) || void 0 === o ? void 0 : o.getComponent("TorchAltarTaskCell")).updateShow(this.finTasks.indexOf(this._curTaskId) >= 0);
this.updateAltarShow();
p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
u.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.onAltarLightUp = function(t, e) {
if (1 == e.eRet) {
this.updateAltarShow();
p.default.addShowRewardUI1(e.rewardArray, 0, e.equipObj);
u.MessageCenter.dispatch(M.EvName.REFRESH_ACTIVE_TIP);
}
};
e.prototype.updateAltarShow = function() {
for (var t in this.altarCostCounts) {
var e = a.getItem(t, "torch_altar"), o = y.RoleBaseInfo.getItemNum(e.cost[0]), i = e.cost[1], s = o >= i;
this.altarCostCounts[t].string = o + "/" + i;
this.altarCostCounts[t].node.color = s ? cc.color(0, 0, 0) : cc.color(155, 155, 155);
this.altarFlameNodes[t].active = s;
}
};
e.prototype.getTaskReward = function(t) {
var e = this;
this._curTaskId = parseInt(t);
var o = a.getItem(t, "torch_task");
switch (o.type) {
case 1:
this.reqFinishTask(t);
break;

case 2:
var i = o.require.split("|"), s = parseInt(i[0]), n = i[1].split(",");
h.default.prefabs.load("activeUI/warmUp/WarmUpSubmitUI", cc.Prefab, function(t, o) {
var i = cc.instantiate(o);
i.removeComponent("WarmUpSubmitUI");
var r = i.addComponent("SubmitItemUI");
l.PopUpMgr.addPopUp(i);
r.setSubmitData(s, n, e.submitItems.bind(e));
});
}
};
e.prototype.submitItems = function(t, e) {
cc.js.isEmptyObject(t) && cc.js.isEmptyObject(e) || this.reqFinishTask(this._curTaskId, t);
};
e.prototype.onClickCheckCostIcon = function(t) {
var e = t.node.getComponent(cc.Sprite).spriteFrame;
if (e) {
var o = t.node.tag1, i = a.getItem(o, "item");
h.default.prefabs.load("comUI/tanchuang/CheckItem", cc.Prefab, function(t, o) {
var s = cc.instantiate(o);
s.getComponent("CheckItem").showDetail(i, e);
l.PopUpMgr.addPopUp(s, _.LayerMgr.topLayer, 1, !0);
});
}
};
e.prototype.onClickAltar = function(t) {
var e = t.node.tag1;
p.default.addBuyItemUI(e, 30);
};
e.prototype.onClickTip = function() {
f.default.showScrollConten(c.getText(this.data.tips), void 0, void 0, void 0, void 0, void 0, 800);
};
e.prototype.reqGetTorchData = function() {
g.NetMgr.http.sendRequest(d.HttpConst3.GET_TORCH_DATA, {});
};
e.prototype.reqFinishTask = function(t, e) {
var o = {
taskId: t
};
void 0 !== e && (o.itemMap = e);
g.NetMgr.http.sendRequest(d.HttpConst3.TORCH_TASK_COMPLETE, o);
};
return n([ I ], e);
}(r.UIComponent);
o.default = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RoleOtherInfo": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/net/NetMgr": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../net3/HttpConst3": "HttpConst3"
} ],