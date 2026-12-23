MysticShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "378d7co4EdPgIqAMz3AYuZq", "MysticShopUI");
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
o.MysticShopUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/core/ui/mgrs/PopUpMgr"), l = t("../../../scripts/mgrs/StoryDialogMgr"), p = t("../../../scripts/models/StoreModel"), h = t("../../../scripts/models/TowerModel"), d = t("../../../scripts/models/vos/RoleBaseInfo"), u = t("../../../scripts/utils/EqUtils"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/gui/uicomponents/UIComponent"), v = cc._decorator.ccclass, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "towerUI/MysticShopUI";
e.backBtn = null;
e.labels = [];
e.desLabel = null;
e.content = null;
e.shopItem = null;
e.currentSelectItem = null;
e.currentIndex = -1;
e.itemList = [];
e.shopType = 0;
e.itemObject = null;
e.selfItemObj = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.backBtn = this.getPathByNode("bg/B_back");
this.addButtonListen(this.backBtn, this, this.onClick);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("bg/inf/moneyback" + (e + 1) + "/label");
this.labels.push(o);
if (1 == e) {
var i = this.getPathByNode("bg/inf/moneyback" + (e + 1) + "/shopadd");
this.addButtonListen(i, this, this.onShopBack);
}
}
for (e = 0; e < 2; e++) {
var s = this.getPathByNode("bg/toggleContainer/toggle" + (e + 1));
this.addButtonListen(s, this, this.onToggle, e + 1);
}
this.content = this.getPathByNode("bg/frame1/scrollview/view/content");
this.desLabel = this.getPathByNode("bg/frame1/frame2/label3");
this.shopItem = this.getPathByNode("bg/frame1/scrollview/ShopItem");
this.shopItem.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(g.EvName.TOWER_SWEEP_UI_SHOP_SELECT_ITEM_EVENT, this.selectItemEvent, this);
a.MessageCenter.on(g.EvName.MYSTIC_SHOP_EVENT, this.changeItemNumEvent, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(g.EvName.TOWER_SWEEP_UI_SHOP_SELECT_ITEM_EVENT, this.selectItemEvent, this);
a.MessageCenter.off(g.EvName.MYSTIC_SHOP_EVENT, this.changeItemNumEvent, this);
};
e.prototype.start = function() {
this.desLabel.getComponent(cc.Label).string = "";
this.labels[0].getComponent(cc.Label).string = h.TowerModel.getNewGlodNum();
this.labels[1].getComponent(cc.Label).string = d.RoleBaseInfo.gold.toString();
this.setShowType(1);
};
e.prototype.setData = function(t) {
this.itemObject = t.shopData;
this.selfItemObj = t.hasOwnProperty("selfData") ? t.selfData : {};
};
e.prototype.onClick = function() {
var t = this;
f.default.show(r.getText(4842), [ {
flag: 0,
name: r.getText(579)
}, {
flag: 1,
name: r.getText(580)
} ], function(e) {
if (0 == e) {
c.PopUpMgr.removePopUp(t.node);
h.TowerModel.reqCloseNewSweepTowerByLv();
}
}, "", !1);
};
e.prototype.onShopBack = function() {
p.StoreModel.reqStoreList();
};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
if (this.shopType != e && 0 == t.getComponent(cc.Toggle).isChecked) {
this.desLabel.getComponent(cc.Label).string = "";
this.currentSelectItem = null;
this.currentIndex = -1;
this.itemList = [];
this.setShowType(e);
}
};
e.prototype.setShowType = function(t) {
this.shopType = t;
for (var e in this.itemObject) t != parseInt(this.itemObject[e].payment) && this.itemList.push(this.itemObject[e]);
this.addItem(this.itemList);
};
e.prototype.selectItemEvent = function(t, e) {
var o = e.tag, i = {
itemId: this.itemList[o].item
};
this.desLabel.getComponent(cc.Label).string = u.EqUtils.getEqDes(i);
if (0 == this.itemList[o].limit || this.itemList[o].limit - this.getCollectItemNum(this.itemList[o].item)) {
this.itemList[o].curNum = this.itemList[o].limit - this.getCollectItemNum(this.itemList[o].item);
var s = 12;
2 == this.shopType && (s = 13);
l.default.addBuyItemUI(this.itemList[o], s);
} else f.default.show(r.getText("998"));
this.currentSelectItem && this.currentSelectItem.selectItem();
this.currentIndex = e.tag;
this.currentSelectItem = e.target;
this.currentSelectItem.selectItem();
};
e.prototype.getCollectItemNum = function(t) {
return this.selfItemObj.hasOwnProperty(t) ? this.selfItemObj[t].n : 0;
};
e.prototype.changeItemNumEvent = function(t, e) {
var o = e.num;
if (this.selfItemObj.hasOwnProperty(e.itemId)) this.selfItemObj[e.itemId].n += o; else {
this.selfItemObj[e.itemId] = {
n: 0
};
this.selfItemObj[e.itemId].n = o;
}
var i = this.itemList[this.currentIndex].limit - this.selfItemObj[e.itemId].n;
this.currentSelectItem.setCurrentItemNum(i > 0 ? i : 0);
this.labels[0].getComponent(cc.Label).string = h.TowerModel.getNewGlodNum();
this.labels[1].getComponent(cc.Label).string = d.RoleBaseInfo.gold.toString();
};
e.prototype.addItem = function() {
this.content.getComponent("UISuperLayout").total(Math.ceil(this.itemList.length));
};
e.prototype.onRefreshEvent = function(t, e) {
t.active = !0;
var o = t.getComponent("MysticShopRender");
if (o) {
o.setData(this.itemList[e], e, this.selfItemObj, this.shopType);
o.start();
} else (o = t.addComponent("MysticShopRender")).setData(this.itemList[e], e, this.selfItemObj, this.shopType);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.shopItem.destroy();
h.TowerModel.mysticShopUI = null;
};
return n([ v ], e);
}(m.UIComponent);
o.MysticShopUI = y;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/StoryDialogMgr": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/TowerModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],