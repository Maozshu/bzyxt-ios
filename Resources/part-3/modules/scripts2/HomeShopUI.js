HomeShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "aec83tQK1FEQLveh5UODKRl", "HomeShopUI");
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
o.HomeShopUI = void 0;
var r = t("../../../scripts/gameconfigs/LangMgr"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/core/resmgr/ResMgr"), p = t("../../../scripts/models/HomePlantModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/utils/EqUtils"), u = t("../../../scripts/utils/EvName"), g = t("../../../scripts/gui/uicomponents/UIComponent"), f = t("../../../scripts/gui/uicomponents/Alert"), m = cc._decorator.ccclass, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "cultivationUI/HomeShopUI";
e.desLabel = null;
e.content = null;
e.btns = [];
e.numLabel = null;
e.costNum = null;
e.buyBtn = null;
e.icon = null;
e.labelNum = null;
e.HomeShopRender = null;
e.sv = null;
e.cropSaleLimit = 0;
e.currentSelectItem = null;
e.itemList = [];
e.selectType = 1;
e.currentIndex = -1;
e.itemNum = 0;
e.itemId = 0;
e.price = 0;
e.limitLabel = null;
e.isGold = !1;
e.tagIndex = -1;
e.itemIndex = -1;
e.curLastIndex = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
for (var e = 0; e < 2; e++) {
var o = this.getPathByNode("choosebut/toggleContainer/toggle" + (e + 1));
this.addButtonListen(o, this, this.onToggle, e + 1);
}
this.desLabel = this.getPathByNode("Bg/TopBg/TitleScrollView/view/content/Label");
this.content = this.getPathByNode("Bg/SelectNode/ScrollView/view/content");
this.sv = this.getPathByNode("Bg/SelectNode/ScrollView");
for (var i = 0; i < 5; i++) {
var s = this.getPathByNode("Bg/DownBg/Button_" + i);
this.addButtonListen(s, this, this.onClick, i);
this.btns.push(s);
}
this.numLabel = this.getPathByNode("Bg/DownBg/NumLabel");
this.costNum = this.getPathByNode("Bg/DownBg/CostNum");
this.buyBtn = this.getPathByNode("Bg/DownBg/BuyButton");
this.addButtonListen(this.buyBtn, this, this.onBuyClick);
this.icon = this.getPathByNode("Bg/DownBg/sprite");
this.labelNum = this.getPathByNode("Bg/SelectNode/labelNum");
this.HomeShopRender = this.getPathByNode("HomeShopRender");
this.limitLabel = this.getPathByNode("Bg/DownBg/limit");
this.HomeShopRender.removeFromParent(!1);
};
e.prototype.addEventListeners = function() {
c.MessageCenter.on(u.EvName.CROP_SALE_SHOP, this.changeItemNumEvent, this);
c.MessageCenter.on(u.EvName.HOME_SHOP_SELECT_ITEM_EVENT, this.homeShopSelectItemEvent, this);
};
e.prototype.removeEventListeners = function() {
c.MessageCenter.off(u.EvName.CROP_SALE_SHOP, this.changeItemNumEvent, this);
c.MessageCenter.off(u.EvName.HOME_SHOP_SELECT_ITEM_EVENT, this.homeShopSelectItemEvent, this);
};
e.prototype.start = function() {
this.desLabel.getComponent(cc.Label).string = "";
this.clearNum();
this.setShowData(1);
};
e.prototype.clearNum = function() {
this.itemNum = 0;
this.numLabel.getComponent(cc.Label).string = "0";
this.costNum.getComponent(cc.Label).string = "0";
};
e.prototype.onClick = function(t) {
var e = t.node.tag1;
if (this.itemId > 0) {
if (0 == e) this.itemNum = h.RoleBaseInfo.getItemNum(this.itemId); else if (1 == e) this.itemNum >= 10 ? this.itemNum -= 10 : this.itemNum = 0; else if (2 == e) this.itemNum >= 1 ? this.itemNum-- : this.itemNum = 0; else if (3 == e) {
var o = this.itemNum + 1;
h.RoleBaseInfo.getItemNum(this.itemId) >= o && this.itemNum++;
} else if (4 == e) {
var i = this.itemNum + 10;
h.RoleBaseInfo.getItemNum(this.itemId) >= i ? this.itemNum += 10 : this.itemNum = h.RoleBaseInfo.getItemNum(this.itemId);
}
2 == this.selectType && this.itemNum > p.HomePlantModel.shopSaleLimit && (this.itemNum = p.HomePlantModel.shopSaleLimit);
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.costNum.getComponent(cc.Label).string = (this.price * this.itemNum).toString();
}
};
e.prototype.onToggle = function(t) {
var e = t.node.tag1;
if (e != this.selectType) {
this.selectType = e;
this.setShowData(e);
}
};
e.prototype.onBuyClick = function() {
if (this.itemNum > 0) {
if (this.isGold && p.HomePlantModel.shopSaleLimit <= 0) {
f.default.show(r.getText(3324));
return;
}
p.HomePlantModel.reqBuyHomeCrop(this.itemId, this.itemNum);
} else this.isGold && p.HomePlantModel.shopSaleLimit <= 0 && f.default.show(r.getText(3324));
};
e.prototype.changeItemNumEvent = function() {
var t = this.itemList[this.currentIndex];
this.clearNum();
this.currentSelectItem.setItemNum(h.RoleBaseInfo.getItemNum(t[0]));
this.limitLabel.getComponent(cc.Label).string = r.getText("3261") + p.HomePlantModel.shopSaleLimit;
};
e.prototype.homeShopSelectItemEvent = function(t, e) {
this.tagIndex = e.tag;
this.itemIndex = e.index;
this.itemId = e.itemId;
this.price = e.price;
this.currentSelectItem && this.currentSelectItem.selectItem(!1);
this.currentSelectItem = e.target;
this.currentSelectItem.selectItem(!0);
this.currentIndex = e.tag;
this.itemId;
var o = a.getItem(this.itemId, "item");
this.desLabel.getComponent(cc.Label).string = d.EqUtils.getEquipDesc2(o);
h.RoleBaseInfo.getItemNum(this.itemId) >= 1 ? this.itemNum = 1 : this.itemNum = 0;
this.isGold && p.HomePlantModel.shopSaleLimit <= 0 && (this.itemNum = 0);
this.numLabel.getComponent(cc.Label).string = this.itemNum.toString();
this.costNum.getComponent(cc.Label).string = (this.price * this.itemNum).toString();
};
e.prototype.setShowData = function(t) {
this.currentSelectItem = null;
this.currentIndex = -1;
this.curLastIndex = 0;
this.tagIndex = -1;
this.itemIndex = -1;
this.itemId = 0;
this.desLabel.getComponent(cc.Label).string = "";
this.getShowItemList();
this.setIsGoldSprite(t > 1);
this.addItem(this.itemList);
this.clearNum();
this.limitLabel.getComponent(cc.Label).string = r.getText("3261") + p.HomePlantModel.shopSaleLimit;
};
e.prototype.setIsGoldSprite = function(t) {
this.icon.getComponent(cc.Sprite).spriteFrame = t ? l.ResMgr.commonAtlas.getSpriteFrame("shopgold") : l.ResMgr.commonAtlas.getSpriteFrame("silver");
this.limitLabel.active = t;
this.isGold = t;
};
e.prototype.getShowItemList = function() {
this.itemList = [];
for (var t = 0; t < this.data.length; t++) this.data[t][1] == this.selectType && this.itemList.push(this.data[t]);
};
e.prototype.addItem = function() {
this.load_recode(this.curLastIndex);
};
e.prototype.load_recode = function() {
this.currentSelectItem = null;
this.currentIndex = -1;
this.content.getComponent("UISuperLayout").total(this.itemList.length);
};
e.prototype.onRefreshEvent = function(t, e) {
if (this.itemList[e]) {
t.active = !0;
var o = t.getComponent("HomeShopRender");
if (o) {
o.selectTag = !1;
if (e == this.tagIndex && e == this.itemIndex) {
o.selectTag = !0;
this.currentSelectItem = o;
this.currentIndex = e;
} else o.selectTag = !1;
o.setData(this.itemList[e], this.selectType, e, e, o.selectTag);
o.start();
} else {
(o = t.addComponent("HomeShopRender")).selectTag = !1;
o.setData(this.itemList[e], this.selectType, e, e, o.selectTag);
}
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.HomeShopRender.destroy();
};
e.prototype.update = function() {};
return n([ m ], e);
}(g.UIComponent);
o.HomeShopUI = v;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/resmgr/ResMgr": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/HomePlantModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],