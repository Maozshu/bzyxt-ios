AdvancedTaskUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c66d74sskhEq7wJ6pfvJJw2", "AdvancedTaskUI");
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
o.AdvancedTaskUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/utils/EvName"), l = t("../../../../scripts/gameconfigs/LangMgr"), h = t("../../../../scripts/gui/uicomponents/UISuperLayout"), u = t("../../../model3/AdvancedTaskModel"), d = t("../../../../scripts/mgrs/TimeMgr"), g = t("../../../../scripts/models/RumorModel"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/advancedTask/AdvancedTaskUI";
e.btnBack = null;
e.completNumLabel = null;
e.barBg = null;
e.barMask = null;
e.rewardPosNodes = [];
e.rewardItem = null;
e.time = null;
e.content = null;
e.remindDes = null;
e.btnRemind = null;
e.remindLabel = null;
e.remindMask = null;
e.visibleTime = .5;
e.lastRefreshTime = 0;
e.refreshInterval = 5;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.rewardItem.removeFromParent(!1);
this.completNumLabel = this.getPathByNode("UINode/completNum").getComponent(cc.Label);
this.time = this.getPathByNode("UINode/time").getComponent(cc.Label);
this.remindDes = this.getPathByNode("UINode/remindDes").getComponent(cc.Label);
this.remindLabel = this.getPathByNode("UINode/btnRemind/bg/remindLabel").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnRemind, this, this.onClickRemind);
this.refresh();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(p.EvName.RECEIVE_ADVANCED_TASK, this.onReceiveTask, this);
r.MessageCenter.on(p.EvName.REFRESH_ADVANCED_TASK, this.onRefreshTask, this);
r.MessageCenter.on(p.EvName.ADVANCED_TASK_REMIND, this.onRemind, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(p.EvName.RECEIVE_ADVANCED_TASK, this.onReceiveTask, this);
r.MessageCenter.off(p.EvName.REFRESH_ADVANCED_TASK, this.onRefreshTask, this);
r.MessageCenter.off(p.EvName.ADVANCED_TASK_REMIND, this.onRemind, this);
};
e.prototype.onRemind = function() {
this.showRemindDesTween();
this.setRemind();
};
e.prototype.onClickRemind = function() {
u.AdvancedTaskModel.remind();
};
e.prototype.showRemindDesTween = function() {
cc.tween(this.remindDes.node).to(this.visibleTime, {
opacity: 255
}).to(this.visibleTime, {
opacity: 0
}).start();
};
e.prototype.onRefreshTask = function() {
this.refresh();
};
e.prototype.onReceiveTask = function() {
this.loadItems();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.rewardItem.destroy();
};
e.prototype.loadItems = function() {
this.content.getComponent(h.default).total(u.AdvancedTaskModel.taskData.length);
};
e.prototype.setPro = function() {
for (var t = u.AdvancedTaskModel.rewardData, e = 1, o = 0; o < t.length; o++) e < t[o].tier && (e = t[o].tier);
var i = u.AdvancedTaskModel.completNum / e;
this.barMask.width = this.barBg.width * i;
};
e.prototype.update = function() {
var t = d.TimeMgr.getSTByDate(), e = Math.floor(Math.max(u.AdvancedTaskModel.rewardRefreshTime - t, 0) / 1e3);
this.time.string = l.getText(6001722).replace(/\[1\]/g, g.RumorModel.showSecond2DayTime(e));
if (0 == e && t - this.lastRefreshTime > this.refreshInterval) {
u.AdvancedTaskModel.getData();
this.lastRefreshTime = t;
}
};
e.prototype.setRemind = function() {
var t = 0 == u.AdvancedTaskModel.remindStatus ? l.getText(6001719) : l.getText(6001720);
this.remindLabel.string = t;
this.remindMask.active = 1 == u.AdvancedTaskModel.remindStatus;
};
e.prototype.refresh = function() {
this.completNumLabel.string = l.getText(6001702).replace(/\[1\]/g, u.AdvancedTaskModel.completNum.toString());
this.setPro();
this.loadRewardItems();
this.loadItems();
this.setRemind();
};
e.prototype.refreshItemEvent = function(t, e) {
var o = u.AdvancedTaskModel.taskData[e];
if (o) {
t.active = !0;
t.getComponent("AdvancedTaskItem").setData(o);
t.getComponent("AdvancedTaskItem").refresh();
}
};
e.prototype.loadRewardItems = function() {
for (var t = 0; t < this.rewardPosNodes.length; t++) {
this.rewardPosNodes[t].removeAllChildren();
var e = cc.instantiate(this.rewardItem);
e.getComponent("AdvancedTaskRewardItem").setData(t);
this.rewardPosNodes[t].addChild(e);
}
};
e.prototype.onClickBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
n([ y(cc.Node) ], e.prototype, "btnBack", void 0);
n([ y(cc.Node) ], e.prototype, "barBg", void 0);
n([ y(cc.Node) ], e.prototype, "barMask", void 0);
n([ y([ cc.Node ]) ], e.prototype, "rewardPosNodes", void 0);
n([ y(cc.Node) ], e.prototype, "rewardItem", void 0);
n([ y(cc.Node) ], e.prototype, "content", void 0);
n([ y(cc.Node) ], e.prototype, "btnRemind", void 0);
n([ y(cc.Node) ], e.prototype, "remindMask", void 0);
return n([ f ], e);
}(c.UIComponent);
o.AdvancedTaskUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/AdvancedTaskModel": "AdvancedTaskModel"
} ],