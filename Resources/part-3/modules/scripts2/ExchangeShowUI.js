ExchangeShowUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fb8a87QBs1Oz66xVM75QK67", "ExchangeShowUI");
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
o.ExchangeShowUI = void 0;
var r = t("../../../scripts/gameconfigs/CFMgr"), a = t("../../../scripts/gui/uicomponents/UIComponent"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/gui/uicomponents/UISuperLayout"), h = t("../../../scripts/gameconfigs/LangMgr"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/ItemsouUI";
e.typeIndex = 1;
e.curClickIndex = 1;
e.flagValue = 0;
e.curItemList = [];
e.itemData = {};
e.listView = null;
e.itemList = [];
e.itemRender = null;
e.BG_BG0 = null;
e.toggleContainer2 = null;
e.toggleContainer3 = null;
e.toggleContainer4 = null;
e.sv = null;
e.idx = 0;
e.doLoad = !1;
e._currentSelectItem = null;
e.currentScrollIndex = -1;
e.tagIndex = -1;
e.itemIndex = -1;
e.typeValue = 0;
e.currentIndex = 0;
e.twoBtnNode = [];
e.threeBtnNode = [];
e.fourtnNode = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.typeIndex = 1;
this.curClickIndex = 1;
this.flagValue = 0;
this.curItemList = [];
this.itemData = {};
this.itemRender = this.getPathByNode("BG/Item");
this.BG_BG0 = this.getPathByNode("BG/BG0");
this.listView = this.getPathByNode("BG/BG0/scrollview/view/content");
this.toggleContainer2 = this.getPathByNode("BG/BG0/toggleContainer2");
this.toggleContainer3 = this.getPathByNode("BG/BG0/toggleContainer3");
this.toggleContainer4 = this.getPathByNode("BG/BG0/toggleContainer4");
this.twoBtnNode.push(this.getPathByNode("BG/BG0/toggleContainer2/R/RLabel"));
this.twoBtnNode.push(this.getPathByNode("BG/BG0/toggleContainer2/SR/SRLabel"));
this.fourtnNode.push(this.getPathByNode("BG/BG0/toggleContainer4/N/NLabel"));
this.fourtnNode.push(this.getPathByNode("BG/BG0/toggleContainer4/R/RLabel"));
this.fourtnNode.push(this.getPathByNode("BG/BG0/toggleContainer4/SR/SRLabel"));
this.fourtnNode.push(this.getPathByNode("BG/BG0/toggleContainer4/UR/URLabel"));
this.threeBtnNode.push(this.getPathByNode("BG/BG0/toggleContainer3/N/NLabel"));
this.threeBtnNode.push(this.getPathByNode("BG/BG0/toggleContainer3/R/RLabel"));
this.threeBtnNode.push(this.getPathByNode("BG/BG0/toggleContainer3/SR/SRLabel"));
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
e.prototype.showBaseData = function(t, e, o) {
this.flagValue = e;
this.itemData = t;
this.curClickIndex = o;
this.setItemEveryData(this.curClickIndex, this.typeIndex);
this.showCurListViewUI();
};
e.prototype.showTypeButton = function(t, e) {
var o = 0 == e ? [ "N", "R", "SR", "UR" ] : [ "R", "SR" ];
2 == e && (o = [ "N", "R", "SR" ]);
var i = o.indexOf(t.node.name) + 1;
this.setItemEveryData(this.curClickIndex, i);
this.showExchangeList();
};
e.prototype.showCurListViewUI = function() {
var t = r.getItem(Math.floor(this.curClickIndex + 5 * this.flagValue), "exchangepage");
if (2 == t.type.length) {
this.toggleContainer2.active = !0;
this.toggleContainer4.active = !1;
this.toggleContainer3.active = !1;
this.toggleContainer2.getChildByName("R").getComponent(cc.Toggle).isChecked = !0;
} else if (4 == t.type.length) {
this.toggleContainer2.active = !1;
this.toggleContainer4.active = !0;
this.toggleContainer3.active = !1;
this.toggleContainer4.getChildByName("N").getComponent(cc.Toggle).isChecked = !0;
} else if (3 == t.type.length) {
this.toggleContainer2.active = !1;
this.toggleContainer4.active = !1;
this.toggleContainer3.active = !0;
this.toggleContainer3.getChildByName("N").getComponent(cc.Toggle).isChecked = !0;
} else {
this.toggleContainer3.active = !1;
this.toggleContainer2.active = !1;
this.toggleContainer4.active = !1;
}
this.showExchangeList();
this.showTypeButtons(t);
};
e.prototype.showTypeButtons = function(t) {
var e = t.type.length, o = [];
2 == e ? o = this.twoBtnNode : 3 == e ? o = this.threeBtnNode : 4 == e && (o = this.fourtnNode);
for (var i = 0; i < o.length; i++) o[i].getComponent(cc.Label).string = h.getText(t.name[i]);
};
e.prototype.setItemEveryData = function(t, e) {
this.curItemList = [];
var o = parseInt(t + 5 * this.flagValue), i = r.getItem(o, "exchangepage"), s = [], n = [];
for (var a in this.itemData) {
var c = this.itemData[a];
i.type.length ? c[1] == o && e == c[5] && (0 == c[8] ? s.push(c) : n.push(c)) : c[1] == o && (0 == c[8] ? s.push(c) : n.push(c));
}
n.sort(function(t, e) {
return t[8] - e[8];
});
this.curItemList = n.concat(s);
this.listView.getComponent(p.default).total(this.curItemList.length);
};
e.prototype.showExchangeList = function() {};
e.prototype.update = function() {};
e.prototype.onUpdateChangeCallBack = function() {};
e.prototype.onRefreshEvent = function(t, e) {
if (this.curItemList[e]) {
t.active = !0;
var o = t.getComponent("ExchangeRender");
if (o) {
o.selectTag = !1;
if (e == this.tagIndex && e == this.itemIndex) {
o.selectTag = !0;
this._currentSelectItem = o;
this.currentScrollIndex = e;
} else o.selectTag = !1;
this.curItemList[e].selectTag = o.selectTag;
o.setData(this.curItemList[e], this.currentIndex, e, this.typeValue, e, o.selectTag);
t.active = !0;
} else {
(o = t.addComponent("ExchangeRender")).selectTag = !1;
this.curItemList[e].selectTag = o.selectTag;
o.setData(this.curItemList[e], this.currentIndex, e, this.typeValue, e, o.selectTag);
t.active = !0;
}
}
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(l.EvName.UPDATE_CHANGE_EXCHANGE_SHOP_TYPE, this.onUpdateChangeCallBack, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(l.EvName.UPDATE_CHANGE_EXCHANGE_SHOP_TYPE, this.onUpdateChangeCallBack, this);
};
return n([ d ], e);
}(a.UIComponent);
o.ExchangeShowUI = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/gui/uicomponents/UISuperLayout": void 0,
"../../../scripts/utils/EvName": void 0
} ],