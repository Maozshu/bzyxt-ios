NormalShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "93ab5wo8bRE77bBHmf7835j", "NormalShopUI");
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
o.NormalShopUI = void 0;
var r = t("../../../scripts/core/events/MessageCenter"), a = t("../../../scripts/gameconfigs/CFMgr"), c = t("../../../scripts/mgrs/LogOutMgr"), l = t("../../../scripts/models/InventoryModel"), p = t("../../../scripts/models/PackageModel"), h = t("../../../scripts/models/vos/RoleBaseInfo"), d = t("../../../scripts/utils/EqUtils"), u = t("../../../scripts/gui/uicomponents/UIComponent"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = t("../../../scripts/gameconfigs/LangMgr"), v = t("../../../scripts/models/SpecialGoodsModel"), y = t("../../../scripts/models/StoreModel"), I = cc._decorator, b = I.ccclass, C = (I.property, 
function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/NormalShopUI";
e.itemTemplate = null;
e.scrollView = null;
e.desLabel = null;
e.itemNum = null;
e.costNum = null;
e.silverNode = null;
e.goldNode = null;
e.shopId = 0;
e.isLoadOver = !1;
e.curIndex = 0;
e.counts = 0;
e.price = 0;
e._itemList = [];
e.curObj = {};
e.npcId = 0;
e.lockState = !1;
e.content = null;
e.scripts = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.content = this.getPathByNode("Bg/SelectNode/ScrollView/view/content");
this.itemNum = this.getPathByNode("Bg/DownBg/NumLabel").getComponent(cc.Label);
this.costNum = this.getPathByNode("Bg/DownBg/CostNum").getComponent(cc.Label);
this.desLabel = this.getPathByNode("Bg/TopBg/TitleScrollView/view/DesLabel").getComponent(cc.RichText);
this.itemTemplate = this.getPathByNode("Bg/SelectNode/ScrollView/view/content/Item");
this.silverNode = this.getPathByNode("Bg/DownBg/sprite");
this.goldNode = this.getPathByNode("Bg/DownBg/shopgold");
this.npcId > 0 ? this.silverNode.active = !1 : this.goldNode.active = !1;
this.itemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
};
e.prototype.setData = function(t, e) {
this.shopId = t;
e && (this.npcId = e);
};
e.prototype.addEventListeners = function() {
r.MessageCenter.on(g.EvName.SHOP_BUY_ITEM, this.onBuySuccess, this);
r.MessageCenter.on(g.EvName.ON_GET_SPECIAL_GOODS, this.resListSuccess, this);
r.MessageCenter.on(g.EvName.REFRESH_SP_SHOP, this.onBuySuccess, this);
};
e.prototype.removeEventListeners = function() {
r.MessageCenter.off(g.EvName.SHOP_BUY_ITEM, this.onBuySuccess, this);
r.MessageCenter.off(g.EvName.ON_GET_SPECIAL_GOODS, this.resListSuccess, this);
r.MessageCenter.off(g.EvName.REFRESH_SP_SHOP, this.onBuySuccess, this);
};
e.prototype.start = function() {
this.content.removeAllChildren();
this.itemNum.string = "0";
this.costNum.string = "0";
this._itemList = [];
if (this.shopId && 0 == this.npcId) {
this.setItemList();
this.onLoadItems(0);
this.onToogled(null, 0);
} else this.npcId > 0 && this.reqListData(this.npcId);
};
e.prototype.setItemList = function() {
var t = a.getItem(this.shopId, "shop");
if (t) for (var e = t.Item, o = 0; o < e.length; o++) {
var i = e[o], s = a.getItem(i, "item");
if (2 == s.Type) {
var n = {
itemId: i,
numbers: h.RoleBaseInfo.getItemNum(i),
price: s.BuyPrice
};
this._itemList.push(n);
} else if (1 == s.Type) {
var r = {
numbers: d.EqUtils.equipNum(i),
itemId: i,
infoAy: null,
numAttr: 0,
price: s.BuyPrice
};
this._itemList.push(r);
}
}
};
e.prototype.reqListData = function(t) {
v.SpecialGoodsModel.reqGetSpGoods(t);
};
e.prototype.resListSuccess = function(t, e) {
if (e.hasOwnProperty("ShopArray")) {
e.ShopArray;
for (var o = e.ShopArray.item, i = e.ShopArray.price, s = 0; s < o.length; s++) {
var n = {
itemId: o[s],
numbers: h.RoleBaseInfo.getItemNum(o[s]),
price: i[s]
};
this._itemList.push(n);
}
this.onLoadItems(1);
this.onToogled(null, 0);
}
};
e.prototype.onLoadItems = function(t) {
for (var e = 0; e < this._itemList.length; e++) {
var o = cc.instantiate(this.itemTemplate);
o.getComponent(cc.Toggle).checkEvents[0].customEventData = String(e);
this.content.addChild(o);
var i = o.getComponent("ShopCellRender");
i.setData(this._itemList[e], t);
this.scripts.push(i);
}
};
e.prototype.onToogled = function(t, e) {
var o = this._itemList[parseInt(e)];
this.curObj = o;
this.counts = 1;
this.price = this.curObj.price;
this.desLabel.string = d.EqUtils.getEqDes(this.curObj);
this.costNum.string = this.price.toString();
this.itemNum.string = "1";
this.curIndex = parseInt(e);
};
e.prototype.onAddBtn = function(t, e) {
if (!(this.price <= 0)) {
this.setMaxNumbers(e);
this.itemNum.string = this.counts.toString();
this.costNum.string = (this.counts * this.price).toString();
}
};
e.prototype.onSubeBtn = function(t, e) {
if (!(this.counts < 1)) {
this.counts = Math.ceil(this.counts) - parseInt(e);
this.counts <= 0 && (this.counts = 0);
this.itemNum.string = this.counts.toString();
this.costNum.string = (this.counts * this.price).toString();
}
};
e.prototype.onBuyBtn = function() {
var t = this;
if (!this.lockState) {
this.lockState = !0;
var e = setTimeout(function() {
clearTimeout(e);
t.lockState = !1;
}, 300);
if (!(this.counts <= 0 || 1 == a.getItem(this.curObj.itemId, "item").Type && p.PackageModel.judgePackageLimit())) {
var o = Math.floor(this.price) * this.counts;
this.npcId > 0 ? o <= h.RoleBaseInfo.gold ? v.SpecialGoodsModel.reqBuy(this.npcId, this.curObj.itemId, this.counts) : y.StoreModel.openChargeList() : o <= h.RoleBaseInfo.coins ? l.InventoryModel.buyItem(this.curObj.itemId, this.counts) : f.default.show(m.getText("124"));
}
}
};
e.prototype.setMaxNumbers = function(t) {
var e = Math.ceil(this.counts) + Math.ceil(t), o = Math.ceil(this.price) * Math.ceil(e), i = h.RoleBaseInfo.coins;
this.npcId > 0 && (i = h.RoleBaseInfo.gold);
i >= o ? this.counts += Math.ceil(t) : this.counts = Math.floor(i / this.price);
};
e.prototype.onBuySuccess = function() {
c.default.log("购买成功");
this.counts = 0;
this.onAddBtn(null, 1);
var t = a.getItem(this.curObj.itemId, "item");
2 == t.Type ? this.scripts[this.curIndex].setCurrentItemNum(h.RoleBaseInfo.getItemNum(this.curObj.itemId)) : 1 == t.Type && this.scripts[this.curIndex].setCurrentItemNum(d.EqUtils.equipNum(this.curObj.itemId));
};
return n([ b ], e);
}(u.UIComponent));
o.NormalShopUI = C;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/mgrs/LogOutMgr": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/SpecialGoodsModel": void 0,
"../../../scripts/models/StoreModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],