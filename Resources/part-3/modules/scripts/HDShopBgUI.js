HDShopBgUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "00efb84dQtOkIo0RKs41UyJ", "HDShopBgUI");
var i, n = this && this.__extends || (i = function(t, e) {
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
}), r = this && this.__decorate || function(t, e, o, i) {
var n, r = arguments.length, a = r < 3 ? e : null === i ? i = Object.getOwnPropertyDescriptor(e, o) : i;
if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, o, i); else for (var s = t.length - 1; s >= 0; s--) (n = t[s]) && (a = (r < 3 ? n(a) : r > 3 ? n(e, o, a) : n(e, o)) || a);
return r > 3 && a && Object.defineProperty(e, o, a), a;
};
Object.defineProperty(o, "__esModule", {
value: !0
});
o.HDShopBgUI = void 0;
var a = t("../../core/events/MessageCenter"), s = t("../../core/resmgr/ResMgr"), l = t("../../core/ui/mgrs/PopUpMgr"), c = t("../../models/StoreModel"), p = t("../../models/vos/RoleBaseInfo"), h = t("../../utils/EvName"), u = t("../uicomponents/UIComponent"), f = cc._decorator.ccclass, d = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/ShopBgUI";
e.silverNum = null;
e.goldNum = null;
e.closeBtn = null;
e.addBtn = null;
e.middleNode = null;
e.topMenuNode = null;
e.sliver = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.topMenuNode = this.getPathByNode("Bg/TopBg/topMenuNode");
this.sliver = this.getPathByNode("Bg/TopBg/topMenuNode/sliver/sprite");
this.silverNum = this.getPathByNode("Bg/TopBg/topMenuNode/sliver/Label");
this.goldNum = this.getPathByNode("Bg/TopBg/topMenuNode/gold/Label2");
this.closeBtn = this.getPathByNode("Bg/CButton");
this.addBtn = this.getPathByNode("Bg/TopBg/topMenuNode/gold/button");
this.middleNode = this.getPathByNode("Bg/midleNode");
this.topMenuNode.active = !0;
this.addButtonListen(this.sliver, this, this.tipsClick);
this.addButtonListen(this.addBtn, this, this.onClickAddGold);
this.addButtonListen(this.closeBtn, this, this.onClickClose);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(h.EvName.SHOP_BUY_ITEM, this.onBuySuccess, this);
a.MessageCenter.on(h.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, this.changFashionShopMoneyNum, this);
a.MessageCenter.on(h.EvName.CHANGE_FASHION_SHOP_MONEY_ICON_EVENT, this.changeSliverIcon, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(h.EvName.SHOP_BUY_ITEM, this.onBuySuccess, this);
a.MessageCenter.off(h.EvName.CHANGE_FASHION_SHOP_MONEY_NUM_EVENT, this.changFashionShopMoneyNum, this);
a.MessageCenter.off(h.EvName.CHANGE_FASHION_SHOP_MONEY_ICON_EVENT, this.changeSliverIcon, this);
};
e.prototype.start = function() {
this.silverNum.getComponent(cc.Label).string = p.RoleBaseInfo.coins.toString();
this.goldNum.getComponent(cc.Label).string = p.RoleBaseInfo.gold.toString();
};
e.prototype.hideTopMenu = function() {
this.topMenuNode.active = !1;
};
e.prototype.onClickAddGold = function() {
c.StoreModel.reqStoreList({
type: 2,
back: 1
});
};
e.prototype.onClickClose = function() {
l.PopUpMgr.removePopUp(this.node, !0);
};
e.prototype.onBuySuccess = function() {
this.silverNum.getComponent(cc.Label).string = p.RoleBaseInfo.coins.toString();
this.goldNum.getComponent(cc.Label).string = p.RoleBaseInfo.gold.toString();
};
e.prototype.changeSliverIcon = function(t, e) {
if (0 == e.type) this.setSpriteFrame(this.sliver, e.path); else if (1 == e.type) this.setSpriteFrameName(this.sliver, e.path, e.name); else {
var o = s.ResMgr.commonAtlas.getSpriteFrame(e.name);
o && (this.sliver.getComponent(cc.Sprite).spriteFrame = o);
}
};
e.prototype.changFashionShopMoneyNum = function(t, e) {
this.goldNum.getComponent(cc.Label).string = p.RoleBaseInfo.gold.toString();
this.silverNum.getComponent(cc.Label).string = e;
};
e.prototype.tipsClick = function() {
a.MessageCenter.dispatch(h.EvName.BUTTON_FASHION_SHOP_MONEY_ICON_EVENT);
};
return r([ f ], e);
}(u.UIComponent);
o.HDShopBgUI = d;
cc._RF.pop();
}, {
"../../core/events/MessageCenter": "MessageCenter",
"../../core/resmgr/ResMgr": "ResMgr",
"../../core/ui/mgrs/PopUpMgr": "PopUpMgr",
"../../models/StoreModel": "StoreModel",
"../../models/vos/RoleBaseInfo": "RoleBaseInfo",
"../../utils/EvName": "EvName",
"../uicomponents/UIComponent": "UIComponent"
} ],