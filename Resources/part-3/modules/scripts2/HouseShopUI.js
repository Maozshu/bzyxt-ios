HouseShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "a27efGIy2VC1aEvtPoTGCF4", "HouseShopUI");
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
o.HouseShopUI = void 0;
var r = t("./HouseShopRender"), a = t("../../../scripts/gameconfigs/LangMgr"), c = t("../../../scripts/utils/EqUtils"), l = t("../../../scripts/mgrs/StoryDialogMgr"), p = t("../../../scripts/gui/uicomponents/Alert"), h = t("../../../scripts/gui/uicomponents/UIComponent"), d = t("../../../scripts/core/events/MessageCenter"), u = t("../../../scripts/utils/EvName"), g = cc._decorator, f = g.ccclass, m = g.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.itemTemplate = null;
e.content = null;
e.desLabel = null;
e.shopType = 0;
e.doLoad = !1;
e.index = 0;
e.curIndex = 0;
e.curItem = null;
e.itemObject = {};
e.selfItemObj = {};
e.itemList = [ [], [] ];
e.prefabName = "shopUI/HouseShopUI";
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.index = 0;
this.shopType = 10;
this.onChangeShopType();
this.content.destroyAllChildren();
};
e.prototype.addEventListeners = function() {
d.MessageCenter.on(u.EvName.SALE_RANDOM_SHOP, this.onSaleRandomShop, this);
};
e.prototype.removeEventListeners = function() {
d.MessageCenter.off(u.EvName.SALE_RANDOM_SHOP, this.onSaleRandomShop, this);
};
e.prototype.onSaleRandomShop = function(t, e) {
var o = e.num, i = this.itemList[0];
11 == this.shopType && (i = this.itemList[1]);
if (1 == i[this.curIndex].isserver) {
i[this.curIndex].limit = o;
this.curItem.setCurrentItemNum(o > 0 ? o : 0);
} else {
this.selfItemObj.hasOwnProperty(e.itemId) ? this.selfItemObj[e.itemId] += o : this.selfItemObj[e.itemId] = o;
var s = parseInt(i[this.curIndex].limit) - parseInt(this.selfItemObj[e.itemId]);
this.curItem.setCurrentItemNum(s > 0 ? s : 0);
}
};
e.prototype.onSelectType = function(t, e) {
var o = Number(e);
if (this.shopType != o) {
this.shopType = o;
this.onChangeShopType();
}
};
e.prototype.onChangeShopType = function() {
this.content.destroyAllChildren();
this.index = 0;
this.doLoad = !0;
};
e.prototype.onSelectItem = function(t, e) {
var o = Number(e), i = t.target.getComponent(cc.Toggle), s = this.itemList[0];
11 == this.shopType && (s = this.itemList[1]);
this.desLabel.string = c.EqUtils.getEqDes(s[o]);
if (1 == s[o].isserver) if (s[o].limit > 0) {
s[o].curNum = s[o].limit;
l.default.addBuyItemUI(s[o], this.shopType);
} else p.default.show(a.getText("998")); else if (0 == s[o].limit || s[o].limit - this.getCollectItemNum(s[o].ID)) {
s[o].curNum = s[o].limit - this.getCollectItemNum(s[o].ID);
l.default.addBuyItemUI(s[o], this.shopType);
} else p.default.show(a.getText("998"));
i.isChecked && (i.isChecked = !1);
this.curItem = i.getComponent(r.HouseShopRender);
this.curIndex = o;
};
e.prototype.getCollectItemNum = function(t) {
return this.selfItemObj.hasOwnProperty(t) ? this.selfItemObj[t] : 0;
};
e.prototype.setData = function(t) {
this.itemObject = t.shopData;
for (var e in this.itemObject) {
this.itemObject[e].itemId = e;
if (2 == this.itemObject[e].payment) {
this.itemObject[e].itemId = e;
this.itemList[0].push(this.itemObject[e]);
} else this.itemList[1].push(this.itemObject[e]);
}
t.hasOwnProperty("selfData") ? this.selfItemObj = t.selfData : this.selfItemObj = {};
};
e.prototype.update = function() {
if (this.doLoad) {
var t = cc.instantiate(this.itemTemplate);
t.getComponent(cc.Toggle).checkEvents[0].customEventData = String(this.index);
var e = t.getComponent(r.HouseShopRender), o = this.itemList[0];
11 == this.shopType && (o = this.itemList[1]);
e.setData(o[this.index], this.selfItemObj);
e.setGoldOrNot(10 == this.shopType);
this.content.addChild(t);
this.index++;
this.index >= o.length && (this.doLoad = !1);
}
};
n([ m(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ m(cc.Node) ], e.prototype, "content", void 0);
n([ m(cc.Label) ], e.prototype, "desLabel", void 0);
return n([ f ], e);
}(h.UIComponent);
o.HouseShopUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0,
"./HouseShopRender": "HouseShopRender"
} ],