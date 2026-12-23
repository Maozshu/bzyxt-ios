SaleShopQiUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a1686r6xo1Bw66EN25Hegw0", "SaleShopQiUI");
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
o.SaleShopQiUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/mgrs/BundleMgr"), c = t("../../../scripts/utils/EqUtils"), l = t("../../../scripts/mgrs/StoryDialogMgr"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gameconfigs/LangMgr"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/ItemsqiUI";
e.itemList = [];
e.shopType = 6;
e.curTypeValue = -1;
e.typeBtnList = [];
e.selfItemObj = {};
e.itemNodeAy = [];
e.currentSelectItem = null;
e.currentIndex = -1;
e.itemObject = {};
e.itemTime = 0;
e.sv = null;
e.listView = null;
e.desListView = null;
e.desItem = null;
e.BG4_toggleContainer_N = null;
e.BG4_toggleContainer_R = null;
e.BG4_toggleContainer_SR = null;
e.BG4_toggleContainer_UR = null;
e.BG4_toggleContainer_SSR = null;
e.limitTxt = null;
e.saleMain = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemList = [];
this.shopType = 6;
this.curTypeValue = -1;
this.typeBtnList = [];
this.selfItemObj = {};
this.itemNodeAy = [];
this.currentSelectItem = null;
this.currentIndex = -1;
this.itemObject = {};
this.sv = this.getPathByNode("BG4/scrollview");
this.listView = this.getPathByNode("BG4/scrollview/view/content");
this.desListView = this.getPathByNode("BG4/TopBg/TitleScrollView/view/content");
this.desItem = this.getPathByNode("BG4/TopBg/TitleScrollView/view/content/item");
this.BG4_toggleContainer_N = this.getPathByNode("BG4/toggleContainer/N");
this.BG4_toggleContainer_R = this.getPathByNode("BG4/toggleContainer/R");
this.BG4_toggleContainer_SR = this.getPathByNode("BG4/toggleContainer/SR");
this.BG4_toggleContainer_UR = this.getPathByNode("BG4/toggleContainer/UR");
this.BG4_toggleContainer_SSR = this.getPathByNode("BG4/toggleContainer/SSR");
this.limitTxt = this.getPathByNode("BG4/TopBg/Label");
this.addButtonListen(this.BG4_toggleContainer_N, this, this.onClickNormal);
this.addButtonListen(this.BG4_toggleContainer_R, this, this.onClickRing);
this.addButtonListen(this.BG4_toggleContainer_SR, this, this.onClickSR);
this.addButtonListen(this.BG4_toggleContainer_UR, this, this.onClickUR);
this.addButtonListen(this.BG4_toggleContainer_SSR, this, this.onClickSSR);
};
e.prototype.onClickNormal = function() {
this.onShopTypeCallBack(0);
};
e.prototype.onClickRing = function() {
this.onShopTypeCallBack(1);
};
e.prototype.onClickSR = function() {
this.onShopTypeCallBack(2);
};
e.prototype.onClickUR = function() {
this.onShopTypeCallBack(3);
};
e.prototype.onClickSSR = function() {
this.onShopTypeCallBack(4);
};
e.prototype.onShopTypeCallBack = function(t) {
if (this.curTypeValue != t) {
this.curTypeValue = t;
this.limitTxt.active = !1;
this.resetShopState(t);
this.showListViewUI();
}
};
e.prototype.setShowData = function(t, e, o) {
this.itemObject = t.shopData;
this.shopType = e;
t.hasOwnProperty("selfData") ? this.selfItemObj = t.selfData : this.selfItemObj = {};
this.saleMain = o;
this.shopTypeData(this.shopType, 0);
this.showListViewUI();
};
e.prototype.showListViewUI = function() {
this.itemNodeAy = [];
this.sv.getComponent(cc.ScrollView).stopAutoScroll();
this.listView.removeAllChildren();
var t = this, e = 0;
7 == this.shopType && (e = 1);
a.default.prefabs.load("comUI/ItemRender", cc.Prefab, function(o, i) {
for (var s = 0; s < t.itemList.length; s++) {
var n = cc.instantiate(i);
t.listView.addChild(n);
n.addComponent("SaleQiRender").dataChanged(t.itemList[s], s, e);
t.itemNodeAy.push(n);
}
t.sv.getComponent(cc.ScrollView).scrollToTop();
});
};
e.prototype.showActionTime = function() {
if (this.itemTime > 0) {
this.limitTxt.active = !0;
var t = new Date(Math.floor(this.itemTime)), e = t.getFullYear() + h.getText(3609) + (t.getMonth() + 1) + h.getText(3610) + t.getDate() + h.getText(3611) + "   ", o = t.getHours(), i = t.getMinutes(), s = t.getSeconds(), n = o > 9 ? o.toString() : "0" + o.toString(), r = i > 9 ? ":" + i.toString() : ":0" + i.toString(), a = s > 9 ? ":" + s.toString() : ":0" + s.toString();
this.limitTxt.getComponent(cc.Label).string = h.getText(3608) + e + n + r + a;
} else this.limitTxt.active = !1;
};
e.prototype.getCollectItemNum = function(t) {
return this.selfItemObj.hasOwnProperty(t) ? this.selfItemObj[t] : 0;
};
e.prototype.resetShopState = function(t) {
this.desItem.getComponent(cc.Label).string = "";
this.currentSelectItem = null;
this.currentIndex = -1;
this.itemList = [];
this.shopTypeData(this.shopType, t);
};
e.prototype.shopTypeData = function(t, e) {
var o = {
6: 2,
7: 1
};
this.itemTime = 0;
for (var i in this.itemObject) {
var s = this.itemObject[i];
if (o[t] == s.payment && parseInt(s.page) == e + 1) {
this.itemObject[i].itemId = i;
this.itemObject[i].otherData = this.selfItemObj;
this.itemList.push(this.itemObject[i]);
this.itemTime = this.itemObject[i].endtime;
}
}
};
e.prototype.onOpenStore = function() {};
e.prototype.onSelectCallBack = function(t, e) {
var o = e;
this.desItem.getComponent(cc.Label).string = c.EqUtils.getEqDes(this.itemList[o]);
if (1 == this.itemList[o].isserver) if (this.itemList[o].limit > 0) {
this.itemList[o].curNum = this.itemList[o].limit;
l.default.addBuyItemUI(this.itemList[o], this.shopType);
} else p.default.show(h.getText("998")); else if (0 == this.itemList[o].limit || this.itemList[o].limit - this.getCollectItemNum(this.itemList[o].ID)) {
this.itemList[o].curNum = this.itemList[o].limit - this.getCollectItemNum(this.itemList[o].ID);
l.default.addBuyItemUI(this.itemList[o], this.shopType);
} else p.default.show(h.getText("998"));
this.currentSelectItem && this.currentSelectItem.selectItem(!1);
this.currentIndex = o;
this.currentSelectItem = this.itemNodeAy[this.currentIndex].getComponent("SaleQiRender");
this.currentSelectItem && this.currentSelectItem.selectItem(!0);
};
e.prototype.changeItemNumEvent = function(t, e) {
var o = e.num;
if (1 == this.itemList[this.currentIndex].isserver) {
this.itemList[this.currentIndex].limit = o;
this.currentSelectItem.setCurrentItemNum(o > 0 ? o : 0);
} else {
this.selfItemObj.hasOwnProperty(e.itemId) ? this.selfItemObj[e.itemId] += o : this.selfItemObj[e.itemId] = o;
this.saleMain.randomData.selfData = this.selfItemObj;
var i = Math.floor(this.itemList[this.currentIndex].limit - this.selfItemObj[e.itemId]);
this.currentSelectItem.setCurrentItemNum(i > 0 ? i : 0);
}
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.CHANGE_QI_SHOP_EVENT, this.onSelectCallBack, this);
d.MessageCenter.on(u.EvName.SALE_RANDOM_SHOP, this.changeItemNumEvent, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.CHANGE_QI_SHOP_EVENT, this.onSelectCallBack, this);
d.MessageCenter.off(u.EvName.SALE_RANDOM_SHOP, this.changeItemNumEvent, this);
};
e.prototype.update = function() {
this.showActionTime();
};
n([ m ], e.prototype, "prefabName", void 0);
return n([ f ], e);
}(r.UIComponent);
o.SaleShopQiUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/BundleMgr": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],