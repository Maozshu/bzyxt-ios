MonoExchangeShop: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "824801KOP1FbJ7KSHyy12S+", "MonoExchangeShop");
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
o.MonoExchangeShop = void 0;
var r = t("../../../../scripts/core/events/MessageCenter"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/utils/EvName"), p = t("../../../../scripts/gui/uicomponents/UIComponent"), l = cc._decorator, h = l.ccclass, u = (l.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonoExchangeShop"
};
e.listDatas = [];
e.content = null;
e.npcSpr = null;
e.npcID = 0;
e.nodeList = [];
e.monolopState = !1;
e.timeTxt = null;
e.cardBtn = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("StoreContent/ScrollView/view/content");
var e = this.getPathByNode("BgNode/BackButton");
this.addButtonListen(e, this, this.onCloseCallBack);
this.timeTxt = this.getPathByNode("BgNode/timeLabel");
this.cardBtn = this.getPathByNode("exchangeBtn");
this.addButtonListen(this.cardBtn, this, this.onCardCallBack);
};
e.prototype.onCardCallBack = function() {
a.PopUpMgr.removePopUp(this.node);
};
e.prototype.setDatas = function(t, e) {
for (var o in t) this.listDatas.push(t[o]);
this.monolopState = e;
};
e.prototype.start = function() {
this.cardBtn.active = this.monolopState;
this.load_recode();
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.HALLOWEEN_EXCHANGE_SHOP_EVENT, this.buyFrefashCallBack, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.HALLOWEEN_EXCHANGE_SHOP_EVENT, this.buyFrefashCallBack, this);
};
e.prototype.buyFrefashCallBack = function() {
for (var t = 0; t < this.nodeList.length; t++) {
var e = this.nodeList[t].getComponent("HalloweenExchangeCell");
e && e.start();
}
};
e.prototype.onCloseCallBack = function() {
a.PopUpMgr.removePopUp(this.node);
r.MessageCenter.dispatch(c.EvName.MONOLOP_SHOP_CLOSE_EVENT);
};
e.prototype.load_recode = function() {
this.nodeList = [];
this.content.getComponent("UISuperLayout").total(this.listDatas.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.listDatas[e]) {
t.active = !0;
var o = t.getComponent("HalloweenExchangeCell");
if (o) {
o.setData(this.listDatas[e], !0);
o.start();
} else (o = t.addComponent("HalloweenExchangeCell")).setData(this.listDatas[e], !0);
this.nodeList.push(t);
}
};
return n([ h ], e);
}(p.UIComponent));
o.MonoExchangeShop = u;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0
} ],