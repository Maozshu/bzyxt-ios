MonolopCardShop: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "53514/4rg5I6ZZTVaRxkKFw", "MonolopCardShop");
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
o.MonolopCardShop = void 0;
var r = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gameconfigs/CFMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/core/events/MessageCenter"), u = t("../../../../scripts/utils/EvName"), d = t("../../../../scripts/mgrs/StoryDialogMgr"), g = t("../../../../scripts/models/StoreModel"), m = t("../../../model3/MonopoModel"), f = t("../../../../scripts/models/vos/RoleBaseInfo"), y = cc._decorator, v = y.ccclass, _ = (y.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonolopCardShop"
};
e.coinTxt = null;
e.goldTxt = null;
e.listData = [];
e.cardList = [];
e.itemPre = null;
e.iconList = [];
e.buffData = {};
e.buyTime = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("bgNode/backBtn");
this.addButtonListen(e, this, this.onBackCallBack);
var o = this.getPathByNode("bgNode/tipBtn");
this.addButtonListen(o, this, this.onTipCallBack);
var i = this.getPathByNode("bg/shopBtn");
this.addButtonListen(i, this, this.onExchangeShop);
for (var s = 0; s < 6; s++) {
var n = this.getPathByNode("bg/item" + s.toString());
this.cardList.push(n);
}
this.itemPre = this.getPathByNode("cardNode");
this.itemPre.removeFromParent(!1);
this.coinTxt = this.getPathByNode("bg/dice_addmoney/label1");
this.coinTxt.getComponent(cc.Label).string = f.RoleBaseInfo.getItemNum(7429).toString();
this.goldTxt = this.getPathByNode("bg/dice_addgold/label1");
this.goldTxt.getComponent(cc.Label).string = f.RoleBaseInfo.gold.toString();
var r = this.getPathByNode("bg/dice_addmoney");
this.addButtonListen(r, this, this.onCoinClickEvent);
var a = this.getPathByNode("bg/dice_addgold");
this.addButtonListen(a, this, this.onGoldClickEvent);
var c = this.getPathByNode("bg/upgradeBtn");
this.addButtonListen(c, this, this.onReFreshCallBack);
};
e.prototype.addEventListeners = function() {
h.MessageCenter.on(u.EvName.SHOP_ITEM_REFRESH_EVENT, this.onReFreshEvent, this);
h.MessageCenter.on(u.EvName.UPDATA_MONOLOP_GOLD, this.updateGold, this);
h.MessageCenter.on(u.EvName.MONOLOP_MONEY_REFRESH_EVENT, this.onReFreshGoldEvent, this);
h.MessageCenter.on(u.EvName.MONOLOP_SHOP_CLOSE_EVENT, this.onCloseEvent, this);
};
e.prototype.removeEventListeners = function() {
h.MessageCenter.off(u.EvName.SHOP_ITEM_REFRESH_EVENT, this.onReFreshEvent, this);
h.MessageCenter.off(u.EvName.UPDATA_MONOLOP_GOLD, this.updateGold, this);
h.MessageCenter.off(u.EvName.MONOLOP_MONEY_REFRESH_EVENT, this.onReFreshGoldEvent, this);
h.MessageCenter.off(u.EvName.MONOLOP_SHOP_CLOSE_EVENT, this.onCloseEvent, this);
};
e.prototype.onCloseEvent = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onReFreshGoldEvent = function(t, e) {
if (e.hasOwnProperty("shop")) {
var o = e.index;
this.iconList[o].getComponent("ShopCardRender").showRefresh(e.shop);
}
e.hasOwnProperty("buff") && e.buff.hasOwnProperty("buffid") ? this.deleteBufferUI(e.buff) : e.hasOwnProperty("giftBuyTimes") && (this.buyTime = e.giftBuyTimes);
this.goldTxt.getComponent(cc.Label).string = f.RoleBaseInfo.gold.toString();
this.coinTxt.getComponent(cc.Label).string = f.RoleBaseInfo.getItemNum(7429).toString();
};
e.prototype.deleteBufferUI = function(t) {
for (var e = 0; e < this.iconList.length; e++) this.iconList[e].getComponent("ShopCardRender").setCurrentBuff(t);
};
e.prototype.onReFreshEvent = function(t, e) {
this.goldTxt.getComponent(cc.Label).string = f.RoleBaseInfo.gold.toString();
this.coinTxt.getComponent(cc.Label).string = f.RoleBaseInfo.getItemNum(7429).toString();
e.hasOwnProperty("buff") ? this.buffData = e.buff : this.buffData = {};
this.listData = e.shops;
this.showCardUI();
};
e.prototype.start = function() {
this.showCardUI();
};
e.prototype.setData = function(t) {
for (var e = [], o = 1; o < arguments.length; o++) e[o - 1] = arguments[o];
this.listData = t;
t.dice.hasOwnProperty("buff") && (this.buffData = t.dice.buff);
this.listData = t.dice.shops;
this.buyTime = t.dice.giftBuyTimes;
};
e.prototype.showCardUI = function() {
this.iconList = [];
for (var t = 0; t < this.listData.length; t++) {
this.cardList[t].removeAllChildren(!0);
var e = cc.instantiate(this.itemPre);
e.active = !0;
e.addComponent("ShopCardRender").setData(t, this.listData[t], this.buffData);
e.x = 0;
e.y = 0;
this.cardList[t].addChild(e);
this.cardList[t].active = !0;
this.iconList.push(e);
}
};
e.prototype.onBackCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.onTipCallBack = function() {
l.default.show(c.getText(4766));
};
e.prototype.onExchangeShop = function() {
m.MonopoModel.reqGetAllExchangeData(!0);
};
e.prototype.onCoinClickEvent = function() {
var t = p.getConstByID(212);
d.default.addBuyItemUI({
itemId: 7429,
price: t,
buyTime: this.buyTime
}, 21);
};
e.prototype.onGoldClickEvent = function() {
g.StoreModel.reqStoreList({
type: 2,
back: 1,
bgmusic: "jinglebells"
});
};
e.prototype.onReFreshCallBack = function() {
m.MonopoModel.reqRefreshShopData();
};
e.prototype.updateGold = function() {
this.goldTxt.getComponent(cc.Label).string = f.RoleBaseInfo.gold.toString();
this.coinTxt.getComponent(cc.Label).string = f.RoleBaseInfo.getItemNum(7429).toString();
};
return n([ v ], e);
}(a.UIComponent));
o.MonolopCardShop = _;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],