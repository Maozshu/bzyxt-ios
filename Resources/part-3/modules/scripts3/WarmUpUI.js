WarmUpUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "70194j5q4hDiK2cehGF1pbo", "WarmUpUI");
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
o.WarmUpUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../model3/WarmUpModel"), h = t("../../../../scripts/mgrs/TimeMgr"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/models/HalloweenShopModel"), m = t("../../../../scripts/gui/uicomponents/Alert"), f = t("../../../../scripts/models/RumorModel"), y = cc._decorator, v = y.ccclass, _ = y.property, M = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "activeUI/WarmUp/WarmUpUI";
e.title = null;
e.btnTip = null;
e.num1 = null;
e.num2 = null;
e.camp1 = null;
e.progressBar = null;
e.bar2 = null;
e.pkIcon = null;
e.camp2 = null;
e.notEndNode = null;
e.increase = null;
e.finish = null;
e.btnAdd = null;
e.addMask = null;
e.remainTaskNums = [];
e.content = null;
e.item = null;
e.remainTime = null;
e.btnShop1 = null;
e.btnGet = null;
e.getLabel = null;
e.getMask = null;
e.goldNum = null;
e.rewardNum = null;
e.getTime = null;
e.endNode = null;
e.exRemainTime = null;
e.btnShop2 = null;
e.spaceY = 20;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.item.removeFromParent(!1);
this.title = this.getPathByNode("title").getComponent(cc.Label);
this.num1 = this.getPathByNode("num1").getComponent(cc.Label);
this.num2 = this.getPathByNode("num2").getComponent(cc.Label);
this.camp1 = this.getPathByNode("camp1").getComponent(cc.Label);
this.camp2 = this.getPathByNode("camp2").getComponent(cc.Label);
this.increase = this.getPathByNode("notEndNode/increase").getComponent(cc.Label);
this.finish = this.getPathByNode("notEndNode/finish").getComponent(cc.Label);
for (var e = 1; e <= 4; e++) {
var o = this.getPathByNode("notEndNode/layout/layout" + e.toString() + "/num" + e.toString()).getComponent(cc.Label);
this.remainTaskNums.push(o);
}
this.remainTime = this.getPathByNode("notEndNode/remainTime").getComponent(cc.Label);
this.getLabel = this.getPathByNode("notEndNode/btnGet/Background/getLabel").getComponent(cc.Label);
this.goldNum = this.getPathByNode("notEndNode/goldNum").getComponent(cc.Label);
this.rewardNum = this.getPathByNode("notEndNode/rewardNum").getComponent(cc.Label);
this.getTime = this.getPathByNode("notEndNode/getTime").getComponent(cc.Label);
this.exRemainTime = this.getPathByNode("endNode/exRemainTime").getComponent(cc.Label);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnAdd, this, this.onClickAdd);
this.addButtonListen(this.btnGet, this, this.onClickGet);
this.addButtonListen(this.btnShop1, this, this.oOpenShop);
this.addButtonListen(this.btnShop2, this, this.oOpenShop);
var i = this.getChooseCampName();
this.title.string = a.getText(6001056).replace(/\[1\]/g, i);
this.camp1.string = i;
this.camp2.string = this.getAnotherCampName();
this.refresh();
this.loadItems();
this.setGoldNum();
this.setRewardNum();
this.getTime.string = a.getText(6001068).replace(/\[1\]/g, p.getConstByID(485));
};
e.prototype.setRewardNum = function() {
this.rewardNum.string = a.getText(6001264).replace(/\[1\]/, c.RoleBaseInfo.getItemNum(9357).toString());
};
e.prototype.setGoldNum = function() {
this.goldNum.string = c.RoleBaseInfo.gold.toString();
};
e.prototype.update = function() {
var t = h.TimeMgr.getSTimestamp(), e = t < l.WarmUpModel.taskEndTime;
this.notEndNode.active = e;
this.endNode.active = !e;
if (this.notEndNode.active) {
var o = Math.floor(Math.max(l.WarmUpModel.taskEndTime - t, 0) / 1e3);
this.remainTime.string = a.getText(6000296).replace(/\[1\]/g, f.RumorModel.showSecond2DayTime(o));
} else if (this.endNode.active) {
o = Math.floor(Math.max(l.WarmUpModel.exEndTime - t, 0) / 1e3);
this.exRemainTime.string = a.getText(6001248).replace(/\[1\]/g, f.RumorModel.showSecond2DayTime(o));
}
this.setBtnGet();
};
e.prototype.onClickTip = function() {
var t = p.getItem(23, "active_order");
m.default.show(a.getText(t.tips));
};
e.prototype.setAddMask = function() {
this.addMask.active = l.WarmUpModel.canBuyTime <= 0;
};
e.prototype.onBuyTime = function() {
this.setFinish();
this.setAddMask();
this.setGoldNum();
};
e.prototype.oOpenShop = function() {
g.HalloweenShopModel.reqExchangeItemDatas(l.WarmUpModel.chooseCamp);
};
e.prototype.refresh = function() {
this.setPro();
this.setIncrease();
this.setFinish();
this.setAddMask();
for (var t = 0; t < this.remainTaskNums.length; t++) this.remainTaskNums[t].string = l.WarmUpModel.remainTaskNums[(t + 1).toString()].toString();
};
e.prototype.addEventListeners = function() {
u.MessageCenter.on(d.EvName.WARM_UP_BUY_TIME, this.onBuyTime, this);
u.MessageCenter.on(d.EvName.WARM_UP_COMPLETE_TASK, this.onCompleteTask, this);
u.MessageCenter.on(d.EvName.WARM_UP_REFRESH_TASK, this.onRefreshTask, this);
u.MessageCenter.on(d.EvName.WARM_UP_RECEIVE_WAGES, this.onReceiveWages, this);
u.MessageCenter.on(d.EvName.WARM_UP_REFRESH_TICKET, this.onRefreshTicket, this);
u.MessageCenter.on(d.EvName.CLOSE_STORE, this.onStoreBack, this);
};
e.prototype.removeEventListeners = function() {
u.MessageCenter.off(d.EvName.WARM_UP_BUY_TIME, this.onBuyTime, this);
u.MessageCenter.off(d.EvName.WARM_UP_COMPLETE_TASK, this.onCompleteTask, this);
u.MessageCenter.off(d.EvName.WARM_UP_REFRESH_TASK, this.onRefreshTask, this);
u.MessageCenter.off(d.EvName.WARM_UP_RECEIVE_WAGES, this.onReceiveWages, this);
u.MessageCenter.off(d.EvName.WARM_UP_REFRESH_TICKET, this.onRefreshTicket, this);
u.MessageCenter.off(d.EvName.CLOSE_STORE, this.onStoreBack, this);
};
e.prototype.onStoreBack = function() {
l.WarmUpModel.getWarmUpData();
};
e.prototype.onRefreshTicket = function() {
this.setRewardNum();
};
e.prototype.onReceiveWages = function() {
this.setBtnGet();
};
e.prototype.onCompleteTask = function() {
this.refresh();
this.changeTask();
this.setGoldNum();
this.setRewardNum();
};
e.prototype.changeTask = function() {
var t = this, e = l.WarmUpModel.oldItem, o = e.y;
cc.tween(e).delay(.1).to(.2, {
position: cc.v3(-720, e.y)
}).call(function() {
e.removeFromParent();
var i = l.WarmUpModel.getNewTaskData();
if (i) {
var s = cc.instantiate(t.item);
s.getComponent("WarmUpItem").setData(i);
s.opacity = 0;
t.content.addChild(s);
s.setPosition(0, o);
cc.tween(s).to(.3, {
opacity: 255
}).start();
}
}).start();
};
e.prototype.onRefreshTask = function() {
this.changeTask();
this.setGoldNum();
};
e.prototype.setPro = function() {
this.num1.string = l.WarmUpModel.myNum.toString();
this.num2.string = l.WarmUpModel.anotherNum.toString();
0 == l.WarmUpModel.myNum && 0 == l.WarmUpModel.anotherNum ? this.progressBar.progress = .5 : this.progressBar.progress = l.WarmUpModel.myNum / (l.WarmUpModel.myNum + l.WarmUpModel.anotherNum);
var t = this.progressBar.barSprite.node.width;
this.bar2.width = this.progressBar.node.width - t;
this.pkIcon.x = this.progressBar.barSprite.node.x + t;
};
e.prototype.onClickGet = function() {
l.WarmUpModel.finishNum <= 0 ? m.default.show(a.getText(6003635)) : l.WarmUpModel.receiveWages();
};
e.prototype.setBtnGet = function() {
this.getLabel.string = a.getText(0 == l.WarmUpModel.rewardState ? 6001067 : 791);
var t = p.getConstByID(485), e = new Date(h.TimeMgr.getSTByDate());
this.getMask.active = e.getHours() < t || 1 == l.WarmUpModel.rewardState;
};
e.prototype.onClickAdd = function() {
l.WarmUpModel.showBuyTimeUI();
};
e.prototype.getCampName = function(t) {
return a.getText(t == c.RoleBaseInfo.goodCamp ? 6001057 : 6001058);
};
e.prototype.getChooseCampName = function() {
return this.getCampName(l.WarmUpModel.chooseCamp);
};
e.prototype.getAnotherCampName = function() {
return this.getCampName(l.WarmUpModel.anotherCamp);
};
e.prototype.setFinish = function() {
var t = a.getText(6001060);
t = (t = t.replace(/\[1\]/g, l.WarmUpModel.finishNum.toString())).replace(/\[2\]/g, l.WarmUpModel.totalTime.toString());
this.finish.string = t;
};
e.prototype.setIncrease = function() {
if (l.WarmUpModel.increase > 0) {
this.increase.node.active = !0;
var t = a.getText(6001059);
t = (t = t.replace(/\[1\]/g, this.getAnotherCampName())).replace(/\[2\]/g, l.WarmUpModel.increase.toString() + "%");
this.increase.string = t;
}
};
e.prototype.getItemPosY = function(t) {
var e = this.item.height;
return -(e / 2 + t * (e + this.spaceY));
};
e.prototype.getContentHeight = function() {
var t = this.content.children.length;
return t * this.item.height + (t - 1) * this.spaceY;
};
e.prototype.loadItems = function() {
this.content.removeAllChildren();
for (var t = l.WarmUpModel.tasks, e = 0; e < t.length; e++) {
var o = cc.instantiate(this.item);
o.getComponent("WarmUpItem").setData(t[e]);
this.content.addChild(o);
o.setPosition(0, this.getItemPosY(e));
}
this.content.height = this.getContentHeight();
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.item.destroy();
};
n([ _(cc.Node) ], e.prototype, "btnTip", void 0);
n([ _(cc.ProgressBar) ], e.prototype, "progressBar", void 0);
n([ _(cc.Node) ], e.prototype, "bar2", void 0);
n([ _(cc.Node) ], e.prototype, "pkIcon", void 0);
n([ _(cc.Node) ], e.prototype, "notEndNode", void 0);
n([ _(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ _(cc.Node) ], e.prototype, "addMask", void 0);
n([ _(cc.Node) ], e.prototype, "content", void 0);
n([ _(cc.Node) ], e.prototype, "item", void 0);
n([ _(cc.Node) ], e.prototype, "btnShop1", void 0);
n([ _(cc.Node) ], e.prototype, "btnGet", void 0);
n([ _(cc.Node) ], e.prototype, "getMask", void 0);
n([ _(cc.Node) ], e.prototype, "endNode", void 0);
n([ _(cc.Node) ], e.prototype, "btnShop2", void 0);
return n([ v ], e);
}(r.UIComponent);
o.WarmUpUI = M;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/HalloweenShopModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/WarmUpModel": "WarmUpModel"
} ],