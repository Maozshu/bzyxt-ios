MonopolyExShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "246f1BzeQNA0rNPYGovNPuq", "MonopolyExShopUI");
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
o.MonopolyExShopUI = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../../scripts/gameconfigs/LangMgr"), p = t("../../../../scripts/gui/uicomponents/Alert"), l = t("../../../../scripts/gui/uicomponents/UIComponent"), h = t("../../../../scripts/gui/uicomponents/UISuperLayout"), u = t("../../../../scripts/utils/EvName"), d = t("../../../model3/MonopoModel"), g = cc._decorator, m = g.ccclass, f = (g.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.txtList = [];
e.id = 0;
e.titleTxt = null;
e.shopView = null;
e.sellView = null;
e.shopDataArr = [];
e.sellDataArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
var e = this.getPathByNode("tip");
this.addButtonListen(e, this, this.onTapTip);
for (var o = 0; o < 5; o++) {
var i = this.getPathByNode("txt_" + o.toString());
this.txtList.push(i);
}
this.titleTxt = this.getPathByNode("title");
this.shopView = this.getPathByNode("shopList/view/content");
this.sellView = this.getPathByNode("sellList/view/content");
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(u.EvName.DICE_MONEY_EXCHANGE_EVENT, this.onDiceMoneyEvent, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(u.EvName.DICE_MONEY_EXCHANGE_EVENT, this.onDiceMoneyEvent, this);
};
e.prototype.onDiceMoneyEvent = function() {
this.sellDataArr = this.checkGridSellData();
this.sellView.getComponent(h.default).total(this.sellDataArr.length);
};
e.prototype.start = function() {};
e.prototype.onTapTip = function() {
p.default.show(c.getText("7583"));
};
e.prototype.setData = function(t) {
this.id = t;
for (var e = 0; e < this.txtList.length; e++) this.txtList[e].getComponent(cc.Label).string = c.getText(7547 + e);
var o = a.getItem(this.id, "dice_scenery");
this.titleTxt.getComponent(cc.Label).string = c.getText(7537).replace(/\[1\]/, c.getText(o.title));
this.shopDataArr = d.MonopoModel.getCurShopData();
this.shopView.getComponent(h.default).total(this.shopDataArr.length);
this.sellDataArr = this.checkGridSellData();
this.sellView.getComponent(h.default).total(this.sellDataArr.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.shopDataArr[e]) {
t.active = !0;
var o = t.getComponent("MonExShopCellRender");
o ? o.setData(this.shopDataArr[e]) : (o = t.addComponent("MonExShopCellRender")).setData(this.shopDataArr[e]);
}
};
e.prototype.onRefreshSellEvent = function(t, e) {
if (this.sellDataArr[e]) {
t.active = !0;
t.getComponent("MonBagCellRender").setData(this.sellDataArr[e]);
}
};
e.prototype.checkGridSellData = function() {
var t = d.MonopoModel.getCurBagData(), e = this.shopDataArr;
cc.log("<<<<<<<<<<<<<<<<<<<     背包数据     >>>>>>>>>>>>>>>>>>>>>");
for (var o = 0; o < t.length; o++) for (var i = 0; i < e.length; i++) if (t[o].id == e[i].id) {
t[o].former = 0;
break;
}
return t;
};
return n([ m ], e);
}(l.UIComponent));
o.MonopolyExShopUI = f;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],