ChooseItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "7fe48ur5gZC/KKuWJu29OKY", "ChooseItemUI");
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
o.ChooseItemUI = void 0;
var a = t("../../../core/resmgr/ResMgr"), s = t("../../uicomponents/UIComponent"), l = cc._decorator.ccclass, c = function(t) {
n(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/ChooseItemUI";
e.btn = null;
e.smallBtn = null;
e.subBtn = null;
e.pusBtn = null;
e.tenBtn = null;
e.maxBtn = null;
e.titleLabel = null;
e.numLabel = null;
e.numTitleLabel = null;
e.numTitleLabel2 = null;
e.howMuch = null;
e.goldSp = null;
e.storageUI = null;
e.moneyLabel = null;
e.btn1 = null;
e.totalLabel = null;
e.btn2 = null;
e.btn3 = null;
e.itemNum = 0;
e.priceValue = 0;
e.saleBtn = null;
e.itemName = null;
e.numText = null;
e.priceText = null;
e.limitNum = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemNum = 1;
this.priceValue = 1;
this.btn = this.getPathByNode("Bg/Button");
this.btn.active = !1;
this.addButtonListen(this.btn, this, this.onBuyClick, 0);
this.smallBtn = this.getPathByNode("Bg/SmallButton");
this.smallBtn.active = !1;
this.addButtonListen(this.smallBtn, this, this.onChangeNumEvent, 0);
this.subBtn = this.getPathByNode("Bg/SubButton");
this.subBtn.active = !1;
this.addButtonListen(this.subBtn, this, this.onChangeNumEvent, 1);
this.pusBtn = this.getPathByNode("Bg/PusButton");
this.pusBtn.active = !1;
this.addButtonListen(this.pusBtn, this, this.onChangeNumEvent, 2);
this.tenBtn = this.getPathByNode("Bg/TenButton");
this.tenBtn.active = !1;
this.addButtonListen(this.tenBtn, this, this.onChangeNumEvent, 3);
this.maxBtn = this.getPathByNode("Bg/MaxButton");
this.maxBtn.active = !1;
this.addButtonListen(this.maxBtn, this, this.onMaxClick);
this.titleLabel = this.getPathByNode("Bg/TitleLabel");
this.numLabel = this.getPathByNode("Bg/NumLabel");
this.numTitleLabel = this.getPathByNode("Bg/NumTitleLabel");
this.numTitleLabel.active = !1;
this.numTitleLabel2 = this.getPathByNode("Bg/NumTitleLabel2");
this.numTitleLabel2.active = !1;
this.howMuch = this.getPathByNode("Bg/HowMuch");
this.howMuch.active = !1;
this.btn1 = this.getPathByNode("Bg/HowMuch/Button");
this.addButtonListen(this.btn1, this, this.onBuyClick, 0);
this.moneyLabel = this.getPathByNode("Bg/HowMuch/money");
this.totalLabel = this.getPathByNode("Bg/HowMuch/total");
this.goldSp = this.getPathByNode("Bg/HowMuch/sprite");
this.storageUI = this.getPathByNode("Bg/StorageUI");
this.storageUI.active = !1;
this.btn2 = this.getPathByNode("Bg/StorageUI/Button1");
this.addButtonListen(this.btn2, this, this.onBuyClick, 0);
this.btn3 = this.getPathByNode("Bg/StorageUI/Button2");
this.addButtonListen(this.btn3, this, this.onBuyClick, 1);
this.titleLabel.getComponent(cc.Label).string = "";
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.saleBtn = this.btn1.getComponentInChildren(cc.Label);
this.itemName = this.titleLabel.getComponent(cc.Label);
this.numText = this.numLabel.getComponent(cc.Label);
this.priceText = this.totalLabel.getComponent(cc.Label);
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
this.limitNum = this.getPathByNode("Bg/limitNum");
};
e.prototype.setBuyItemUI = function(t) {
this.howMuch.active = t;
this.btn.active = !t;
this.subBtn.active = t;
this.pusBtn.active = t;
this.tenBtn.active = t;
this.setSubTenButton(t);
};
e.prototype.setSaleShopDialog = function(t) {
this.howMuch.active = t;
this.btn.active = !t;
this.subBtn.active = t;
this.pusBtn.active = t;
this.tenBtn.active = t;
this.numTitleLabel.active = t;
this.tenBtn.getComponentInChildren(cc.Label).string = "MAX";
this.setIsGoldSprite(!1);
};
e.prototype.setIsGoldSprite = function(t) {
this.goldSp.getComponent(cc.Sprite).spriteFrame = t ? a.ResMgr.commonAtlas.getSpriteFrame("shopgold") : a.ResMgr.commonAtlas.getSpriteFrame("silver");
};
e.prototype.setChipIcon = function() {
this.setSpriteFrame(this.goldSp, "ui/duchang/chip");
};
e.prototype.setBatchUsedUI = function(t) {
this.howMuch.active = !t;
this.btn.active = t;
this.subBtn.active = t;
this.pusBtn.active = t;
this.tenBtn.active = t;
this.numTitleLabel.active = t;
};
e.prototype.setMaxButton = function(t) {
this.btn1.active = t;
};
e.prototype.setSubTenButton = function(t) {
this.smallBtn.active = t;
this.numTitleLabel.active = !t;
this.numTitleLabel2.active = t;
};
e.prototype.setStorageUI = function(t) {
this.storageUI.active = t;
this.smallBtn.active = t;
this.subBtn.active = t;
this.pusBtn.active = t;
this.tenBtn.active = t;
this.maxBtn.active = t;
this.numTitleLabel.active = !t;
this.numTitleLabel2.active = !t;
};
e.prototype.onChangeNumEvent = function() {};
e.prototype.onBuyClick = function() {};
e.prototype.onMaxClick = function() {};
e.prototype.getPriceValue = function() {
return this.priceValue;
};
e.prototype.setPriceValue = function(t) {
this.priceValue = t;
};
return r([ l ], e);
}(s.UIComponent);
o.ChooseItemUI = c;
cc._RF.pop();
}, {
"../../../core/resmgr/ResMgr": "ResMgr",
"../../uicomponents/UIComponent": "UIComponent"
} ],