ComExchangeUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "96ce01OLKlKDZ/GCCE0hPq8", "ComExchangeUI");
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
var r = t("../../../scripts/core/ui/mgrs/PopUpMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/gui/uicomponents/UISuperLayout"), p = t("../../../scripts/mgrs/BundleMgr"), l = cc._decorator.ccclass, h = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "homeSim/InnManage/InnExchangeShop";
e.listDatas = [];
e.content = null;
e.npcSpr = null;
e.npcID = 0;
e.buyFunc = null;
e.parent = null;
e.buyUI = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("StoreContent/ScrollView/view/content");
var e = this.getPathByNode("BgNode/BackButton");
this.addButtonListen(e, this, this.onCloseCallBack);
var o = this.content.getComponent(c.default), i = new cc.Component.EventHandler();
i.target = this.node;
i.component = "ComExchangeUI";
i.handler = "onRefreshEvent";
o.refreshItemEvents.push(i);
};
e.prototype.start = function() {
this.load_recode();
};
e.prototype.setDatas = function(t, e, o) {
t.sort(function(t, e) {
return t.id - e.id;
});
this.listDatas = t;
this.buyFunc = e;
this.parent = o;
};
e.prototype.updateItem = function(t) {
var e = this, o = function(t) {
for (var o = !1, i = 0; i < e.listDatas.length; i++) if (t.id == e.listDatas[i].id) {
o = !0;
e.listDatas[i] = t;
break;
}
o || e.listDatas.push(t);
};
if (Array.isArray(t)) for (var i = 0; i < t.length; i++) o(t[i]); else o(t);
this.listDatas.sort(function(t, e) {
return t.id - e.id;
});
this.content.getComponent("UISuperLayout").changetotal(this.listDatas.length);
this.buyUI && r.PopUpMgr.removePopUp(this.buyUI.node);
};
e.prototype.getItem = function(t) {
for (var e = 0; e < this.listDatas.length; e++) if (this.listDatas[e].id == t) return Object.assign({}, this.listDatas[e]);
return null;
};
e.prototype.load_recode = function() {
this.content.getComponent("UISuperLayout").total(this.listDatas.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.listDatas[e]) {
t.active = !0;
var o = t.getComponent("ComExchangeCell");
o || (o = t.addComponent("ComExchangeCell"));
o.updateShow(this.listDatas[e], this);
}
};
e.prototype.selectItem = function(t) {
var e = this, o = this;
p.default.prefabs.load("comUI/tanchuang/SelectItem", cc.Prefab, function(i, s) {
if (i) cc.error(i); else {
var n = cc.instantiate(s), a = n.addComponent("ComExchangeBuyUI");
o.buyUI = a;
r.PopUpMgr.addPopUp(n, void 0, void 0, !0);
a.showBuyItem(t, e);
a.addCloseEvent(function() {
o.buyUI = null;
});
}
});
};
e.prototype.onCloseCallBack = function() {
r.PopUpMgr.removePopUp(this.node);
};
e.prototype.buyItemCall = function() {
for (var t = [], e = 0; e < arguments.length; e++) t[e] = arguments[e];
this.parent && this.buyFunc && this.buyFunc.apply(this.parent, t);
};
e.prototype.checkLocked = function(t) {
var e = !1, o = t.split(",").map(function(t) {
return parseInt(t);
});
if (1 == o[0]) {
e = !0;
for (var i = o.length - 1, s = 1; s < o.length; s++) {
for (var n = 0; n < this.listDatas.length; n++) if (this.listDatas[n].id == o[s]) {
var r = this.listDatas[n];
r.limitType > 0 ? r.limit - r.buyNum <= 0 && i-- : i--;
}
e = i > 0;
}
}
return e;
};
return n([ l ], e);
}(a.UIComponent);
o.default = h;
cc._RF.pop();
}, {
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/mgrs/BundleMgr": void 0
} ],