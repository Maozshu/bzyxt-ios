InnMainMenu: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "af52evSEY1HmJhW3jjrH4xu", "InnMainMenu");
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
o.InnMainMenu = void 0;
var r = t("../../../../scripts/gui/uicomponents/Alert"), a = t("../../../../scripts/mgrs/BundleMgr"), c = t("../../../../scripts/mgrs/LayerMgr"), l = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/gameconfigs/LangMgr"), d = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), g = t("../../../../scripts/models/InnManageModel"), f = t("../../../../scripts/models/vos/RoleBaseInfo"), m = t("../../../../scripts/mgrs/TimeMgr"), v = t("../../../../scripts/models/RumorModel"), y = cc._decorator, I = y.ccclass, b = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.backBtn = null;
e.popularTxt = null;
e.goldTxt = null;
e.coinTxt = null;
e.tipBtn = null;
e.upNode = null;
e.downNode = null;
e.pageBtns = [];
e.sprs = [];
e.rankBtn = null;
e.storeBtn = null;
e.orderTime = null;
e.orderCD = null;
e.lastT = 0;
e.ordered = !1;
e.loading = !1;
e.nums = [];
e.ts = [ 0, 0 ];
e.prefabName = "homeSim/InnManage/InnMainMenu";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = g.InnManageModel.openTime;
this.ts = [ e[0], e[1] ];
this.backBtn = this.getPathByNode("upNode/back");
this.addButtonListen(this.backBtn, this, this.onQuitBtn, 0, 1500);
this.tipBtn = this.getPathByNode("upNode/tip");
this.addButtonListen(this.tipBtn, this, this.onTipBtn);
var o = this.getPathByNode("downNode/background");
this.addButtonListen(o, this, this.onPageBtn, 0, 1500);
var i = this.getPathByNode("downNode/kitchen");
this.addButtonListen(i, this, this.onPageBtn, 1, 1500);
var s = this.getPathByNode("downNode/ware");
this.addButtonListen(s, this, this.onPageBtn, 2, 1500);
var n = this.getPathByNode("downNode/cookbook");
this.addButtonListen(n, this, this.onPageBtn, 3, 1500);
var r = this.getPathByNode("downNode/report");
this.addButtonListen(r, this, this.onPageBtn, 4, 1500);
this.pageBtns.push(o);
this.pageBtns.push(i);
this.pageBtns.push(s);
this.pageBtns.push(n);
for (var a = [ "popular", "gold", "coin" ], c = 0; c < 3; c++) {
var l = "upNode/" + a[c] + "/num", p = this.getPathByNode(l);
this.nums.push(p);
var h = this.getPathByNode("upNode/" + a[c]);
this.sprs.push(h);
}
this.updateTitles();
this.rankBtn = this.getPathByNode("upNode/rank");
this.addButtonListen(this.rankBtn, this, this.onShowRank, 0, 1500);
this.storeBtn = this.getPathByNode("upNode/store");
this.addButtonListen(this.storeBtn, this, this.opShowStore, 0, 1500);
this.orderTime = this.getPathByNode("downNode/timer").getComponent(cc.Label);
this.orderTime.node.active = !1;
this.ordered = !1;
};
e.prototype.start = function() {
var t = g.InnManageModel.innData, e = t.orderDailyTims;
this.orderCD = 0;
m.TimeMgr.getSTimestamp() - this.ts[0] > 0 && this.ts[1];
if (e > 0 && e <= 6 && 0 == t.orderId) this.startOrderTimer(e, t.orderFinishTime); else if (0 == e && 0 == t.orderId) this.orderTime.node.active = !1; else {
this.orderTime.node.active = !1;
this.ordered = !0;
}
};
e.prototype.update = function() {
this.node.getSiblingIndex() > 0 && this.node.setSiblingIndex(0);
var t = g.InnManageModel.checkFinish(), e = m.TimeMgr.getSTimestamp(), o = e - this.ts[0] > 0 && this.ts[1] > e;
this.pageBtns[0].getChildByName("tip").active = t[0];
var i = this.pageBtns[0].getChildByName("hd");
i.active = t[1] > 0;
t[1] > 0 && (i.getChildByName("num").getComponent(cc.Label).string = t[1]);
this.pageBtns[1].getChildByName("tip").active = t[2];
var s = this.pageBtns[1].getChildByName("hd");
s.active = t[3] > 0;
t[3] > 0 && (s.getChildByName("num").getComponent(cc.Label).string = t[3]);
this.pageBtns[3].getChildByName("tip").active = t[4];
if (!this.ordered) {
if (!o) {
this.orderTime.node.active && (this.orderTime.node.active = !1);
return;
}
var n = m.TimeMgr.getSTimestamp();
this.orderCD -= n - this.lastT;
this.orderCD = this.orderCD < 0 ? 0 : this.orderCD;
this.lastT = n;
this.orderTime.string = h.getText(202201088) + "\r\n" + v.RumorModel.showSecondTime(Math.ceil(this.orderCD / 1e3));
if (this.orderCD <= 0) {
this.ordered = !0;
g.InnManageModel.reqCreateOrder();
}
}
};
e.prototype.onShowRank = function() {
g.InnManageModel.reqGetInnRank();
};
e.prototype.opShowStore = function() {
g.InnManageModel.reqGetInnShop();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.ON_SELECT_COOK_MANAGE, this.onSelectOptionEvent, this);
d.MessageCenter.on(u.EvName.INN_ORDER_CREATE, this.onNewOrder, this);
d.MessageCenter.on(u.EvName.INN_ORDER_FINISH, this.onFinishOrder, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.ON_SELECT_COOK_MANAGE, this.onSelectOptionEvent, this);
d.MessageCenter.off(u.EvName.INN_ORDER_CREATE, this.onNewOrder, this);
d.MessageCenter.off(u.EvName.INN_ORDER_FINISH, this.onFinishOrder, this);
};
e.prototype.onNewOrder = function() {
this.orderTime.node.active = !1;
};
e.prototype.onFinishOrder = function(t, e) {
this.startOrderTimer(e.orderDailyTims, e.orderFinishTime);
};
e.prototype.startOrderTimer = function(t, e) {
var o = [ .5, 1, 5, 30, 60 ];
if (t <= o.length) {
var i = 6e4 * o[t - 1];
this.lastT = m.TimeMgr.getSTimestamp();
this.orderCD = i - (this.lastT - 1e3 * e);
this.orderTime.node.active = !0;
this.ordered = !1;
} else {
this.orderTime.node.active = !0;
this.orderTime.string = h.getText(202201089);
this.ordered = !0;
}
};
e.prototype.updateTitles = function() {
var t = g.InnManageModel.hotVal, e = f.RoleBaseInfo.gold, o = f.RoleBaseInfo.getItemNum(8114);
this.nums[0].getComponent(cc.Label).string = t.toString();
this.nums[1].getComponent(cc.Label).string = e.toString();
this.nums[2].getComponent(cc.Label).string = o.toString();
};
e.prototype.onSelectOptionEvent = function(t, e) {
var o = this, i = e.tag1;
if (!this.loading) {
this.loading = !0;
cc.log("选中页面 " + i);
var s = "", n = "", r = 2, p = !1;
switch (i) {
case 0:
s = "homeSim/InnManage/InnBackground";
n = "InnBackground";
break;

case 1:
s = "homeSim/InnManage/InnKitchen";
n = "InnKitchen";
break;

case 2:
s = "homeSim/InnManage/InnWarehouse";
n = "InnWarehouse";
break;

case 3:
s = "homeSim/InnManage/InnFoodBook";
n = "InnFoodBook";
r = 1;
break;

default:
s = "homeSim/InnManage/InnLog";
n = "InnLog";
r = 1;
p = !0;
}
a.default.loadFrom(a.default.prefabs, s, cc.Prefab, !1).then(function(t) {
o.loading = !1;
var i = cc.instantiate(t), s = i.addComponent(n);
l.PopUpMgr.addPopUp(i, c.LayerMgr.popUpLayer, r, p);
e.hasOwnProperty("data") && s.setInnDatas(e.data);
});
}
};
e.prototype.onPageBtn = function(t) {
var e = t.node.tag1;
0 == e ? g.InnManageModel.reqGetInnProductList() : 1 == e ? g.InnManageModel.reqGetInnKitchenData() : 2 == e ? g.InnManageModel.reqGetInnBagDataList() : 3 == e ? g.InnManageModel.reqGetInnFoodBookData() : this.onSelectOptionEvent(null, {
tag1: e
});
};
e.prototype.onTipBtn = function() {
r.default.show(h.getText(202201202));
};
e.prototype.onQuitBtn = function() {
g.InnManageModel.readyToGoBack();
l.PopUpMgr.removePopUp(this.node);
};
return n([ I ], e);
}(p.UIComponent));
o.InnMainMenu = b;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/BundleMgr": void 0,
"../../../../scripts/mgrs/LayerMgr": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/InnManageModel": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0
} ],