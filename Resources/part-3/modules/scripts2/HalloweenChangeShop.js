HalloweenChangeShop: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "6ec06SeIvVITpizqX0H7AIP", "HalloweenChangeShop");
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
o.HalloweenChangeShop = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../scripts/utils/EvName"), l = t("../../../scripts/gui/uicomponents/UIComponent"), p = t("../../../scripts/gui/uicomponents/UISuperLayout"), h = cc._decorator, d = h.ccclass, u = (h.property, 
function(e) {
s(o, e);
function o() {
var t = null !== e && e.apply(this, arguments) || this;
t.prefabName = "homeSim/InnManage/InnExchangeShop";
t.listDatas = [];
t.content = null;
t.npcSpr = null;
t.npcID = 0;
t.nodeList = [];
t.monolopState = !1;
t.timeTxt = null;
return t;
}
o.prototype.onLoad = function() {
e.prototype.onLoad.call(this);
this.content = this.getPathByNode("StoreContent/ScrollView/view/content");
var t = this.getPathByNode("BgNode/BackButton");
this.addButtonListen(t, this, this.onCloseCallBack);
var o = this.getPathByNode("sprite");
if (13753 == this.npcID) {
o.active = !1;
this.setSpriteFrame(o, "ui/dragon/13753");
}
this.timeTxt = this.getPathByNode("BgNode/timeLabel");
var i = this.content.getComponent(p.default), s = new cc.Component.EventHandler();
s.target = this.node;
s.component = "HalloweenChangeShop";
s.handler = "onRefreshEvent";
i.refreshItemEvents.push(s);
this.checkCustom();
};
o.prototype.checkCustom = function() {
var t = [];
t.push(this.getPathByNode("houseback"));
t.push(this.getPathByNode("sprite"));
t.push(this.getPathByNode("woodback"));
var e = this.getPathByNode("singleBack"), o = this.getPathByNode("designNode"), i = this.getPathByNode("StoreContent");
if (16530 == this.npcID) {
t.forEach(function(t) {
t.active = !1;
});
e.active = !0;
var s = o.getComponent(cc.Widget), n = i.getComponent(cc.Widget);
n.isAlignLeft = s.isAlignLeft;
n.isAlignRight = s.isAlignRight;
n.top = s.top;
n.bottom = s.bottom;
}
};
o.prototype.setDatas = function(t, e, o) {
void 0 === e && (e = 13856);
void 0 === o && (o = !1);
for (var i in t) this.listDatas.push(t[i]);
this.npcID = e;
this.monolopState = o;
};
o.prototype.start = function() {
this.monolopState && (this.timeTxt.active = !0);
this.load_recode();
};
o.prototype.addEventListeners = function() {
r.MessageCenter.on(c.EvName.HALLOWEEN_EXCHANGE_SHOP_EVENT, this.buyFrefashCallBack, this);
};
o.prototype.removeEventListeners = function() {
r.MessageCenter.off(c.EvName.HALLOWEEN_EXCHANGE_SHOP_EVENT, this.buyFrefashCallBack, this);
};
o.prototype.buyFrefashCallBack = function() {
for (var t = 0; t < this.nodeList.length; t++) {
var e = this.nodeList[t].getComponent("HalloweenExchangeCell");
e && e.start();
}
};
o.prototype.onCloseCallBack = function() {
if (this.monolopState) {
a.PopUpMgr.removePopUp(this.node);
Promise.resolve().then(function() {
return t("../../../scripts3/model3/MonopoModel");
}).then(function(t) {
t.MonopoModel.reqDiceShopData();
});
} else a.PopUpMgr.removePopUp(this.node);
Promise.resolve().then(function() {
return t("../../../scripts/models/HalloweenShopModel");
}).then(function(t) {
t.HalloweenShopModel.npcID = 0;
});
};
o.prototype.load_recode = function() {
this.nodeList = [];
this.content.getComponent("UISuperLayout").total(this.listDatas.length);
};
o.prototype.onRefreshEvent = function(t, e) {
if (this.listDatas[e]) {
t.active = !0;
var o = t.getComponent("HalloweenExchangeCell");
if (o) {
o.setData(this.listDatas[e], this.monolopState);
o.start();
} else (o = t.addComponent("HalloweenExchangeCell")).setData(this.listDatas[e], this.monolopState);
this.nodeList.push(t);
}
};
return n([ d ], o);
}(l.UIComponent));
o.HalloweenChangeShop = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/models/HalloweenShopModel": void 0,
"../../../scripts/utils/EvName": void 0,
"../../../scripts3/model3/MonopoModel": void 0
} ],