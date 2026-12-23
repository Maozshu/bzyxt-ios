SkinShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8a5c5MAtzhHZIgGxNJO95rS", "SkinShopUI");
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
o.SkinShopUI = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/Alert"), c = t("../../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../../scripts/models/StoreModel"), l = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gameconfigs/LangMgr"), u = t("../../../model3/SkinModel"), d = t("../../../../scripts/gui/uicomponents/UISuperLayout"), g = t("../../../../scripts/models/RumorModel"), m = t("../../../../scripts/mgrs/TimeMgr"), f = t("../../../../scripts/core/events/MessageCenter"), y = t("../../../../scripts/utils/EvName"), v = cc._decorator, _ = v.ccclass, M = v.property, C = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/SkinShopUI";
e.btnBack = null;
e.goldNum = null;
e.btnAdd = null;
e.btnTip = null;
e.btnRefresh = null;
e.freeRefresh = null;
e.notFreeNode = null;
e.refreshCost = null;
e.freeTime = null;
e.scroll = null;
e.content = null;
e.needRefresh = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.goldNum = this.getPathByNode("UINode/goldBg/goldNum").getComponent(cc.Label);
this.freeRefresh = this.getPathByNode("UINode/btnRefresh/freeRefresh").getComponent(cc.Label);
this.refreshCost = this.getPathByNode("UINode/btnRefresh/notFreeNode/refreshCost").getComponent(cc.Label);
this.freeTime = this.getPathByNode("UINode/freeTime").getComponent(cc.Label);
this.needRefresh = this.getPathByNode("UINode/needRefresh").getComponent(cc.Label);
this.addButtonListen(this.btnBack, this, this.onClickBack);
this.addButtonListen(this.btnAdd, this, this.onClickAdd);
this.addButtonListen(this.btnTip, this, this.onClickTip);
this.addButtonListen(this.btnRefresh, this, this.onClickRefresh);
this.setGoldNum();
this.setBtnRefresh();
this.scroll.active = !0;
this.content.getComponent(d.default).total(Math.ceil(u.SkinModel.goodsData.length / 3));
this.needRefresh.node.active = 0 == u.SkinModel.goodsData.length;
};
e.prototype.addEventListeners = function() {
f.MessageCenter.on(y.EvName.SKIN_SHOP_REFRESH, this.onRefresh, this);
f.MessageCenter.on(y.EvName.SKIN_SHOP_BUY, this.onBuy, this);
};
e.prototype.removeEventListeners = function() {
f.MessageCenter.off(y.EvName.SKIN_SHOP_REFRESH, this.onRefresh, this);
f.MessageCenter.off(y.EvName.SKIN_SHOP_BUY, this.onBuy, this);
};
e.prototype.setBtnRefresh = function() {
var t = 0 == u.SkinModel.refreshCost;
this.freeRefresh.node.active = t;
this.notFreeNode.active = !t;
this.notFreeNode.active && (this.refreshCost.string = u.SkinModel.refreshCost.toString());
};
e.prototype.onBuy = function() {
this.setGoldNum();
};
e.prototype.onRefresh = function() {
this.setGoldNum();
this.setBtnRefresh();
this.loadItems();
this.needRefresh.node.active = !1;
};
e.prototype.setGoldNum = function() {
this.goldNum.string = l.RoleBaseInfo.gold.toString();
};
e.prototype.loadItems = function() {
this.content.getComponent(d.default).total(u.SkinModel.goodsData.length / 3);
};
e.prototype.update = function() {
var t = Math.floor(Math.max(u.SkinModel.freeTime - m.TimeMgr.getSTimestamp(), 0) / 1e3);
this.freeTime.string = h.getText(6002386).replace(/\[1\]/g, g.RumorModel.showSecondTime(t));
};
e.prototype.refreshItemEvent = function(t, e) {
t.active = !0;
t.getComponent("SkinShopLineItem").setData(e);
t.getComponent("SkinShopLineItem").refresh();
};
e.prototype.onClickRefresh = function() {
l.RoleBaseInfo.gold < u.SkinModel.refreshCost ? a.default.show(h.getText(9223)) : u.SkinModel.refreshShop();
};
e.prototype.onClickTip = function() {
a.default.show(h.getText(6002403));
};
e.prototype.onClickAdd = function() {
p.StoreModel.openGoldShop();
};
e.prototype.onClickBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
n([ M(cc.Node) ], e.prototype, "btnBack", void 0);
n([ M(cc.Node) ], e.prototype, "btnAdd", void 0);
n([ M(cc.Node) ], e.prototype, "btnTip", void 0);
n([ M(cc.Node) ], e.prototype, "btnRefresh", void 0);
n([ M(cc.Node) ], e.prototype, "notFreeNode", void 0);
n([ M(cc.Node) ], e.prototype, "scroll", void 0);
n([ M(cc.Node) ], e.prototype, "content", void 0);
return n([ _ ], e);
}(c.UIComponent);
o.SkinShopUI = C;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/mgrs/TimeMgr": void 0,
"../../../../scripts/models/RumorModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/SkinModel": "SkinModel"
} ],