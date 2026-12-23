SaleShopUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "c48fdRLB89A3JC90kpTwAgX", "SaleShopUI");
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
o.SaleShopUI = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/core/events/MessageCenter"), c = t("../../../scripts/gameconfigs/CFMgr"), l = t("../../../scripts/gameconfigs/LangMgr"), p = t("../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../scripts/models/InventoryModel"), d = t("../../../scripts/utils/EqUtils"), u = t("../../../scripts/models/PackageModel"), g = t("../../../scripts/utils/EvName"), f = t("../../../scripts/gui/uicomponents/Alert"), m = cc._decorator, v = m.ccclass, y = m.property, I = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "shopUI/saleShopUI";
e.itemTemplate = null;
e.selectedItemTemplate = null;
e.scrollView = null;
e.selectedSV = null;
e.desLabel = null;
e.labelSaleMoney = null;
e.btnSell = null;
e.content = null;
e.selectedSVContent = null;
e.equipNodeChock = null;
e.btnQuick = null;
e.upLoading = !1;
e.downLoading = !1;
e.downIndex = 0;
e.upIndex = 0;
e.upList = [];
e.downList = [];
e.toSelectDataArr = [];
e.selectedDataArr = [];
e.selectTypes = [];
e.lastSelectedCellJs = null;
e.selectingIndex = -1;
e.saleEquipArr = [];
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.itemTemplate.removeFromParent(!1);
this.selectedItemTemplate.removeFromParent(!1);
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
this.itemTemplate.destroy();
this.selectedItemTemplate.destroy();
};
e.prototype.start = function() {
this.selectedSVContent.removeAllChildren();
this.toSelectDataArr = [];
this.selectedDataArr = [];
for (var t = 1; t <= 5; t++) {
var e = this.getPathByNode("Bg/middle/LeftNode/toggleContainer/toggle" + t);
this.addButtonListen(e, this, this.clickCellTypeCB, t - 1);
}
this.clickCellTypeCB({
node: {
tag1: 0
}
});
this.updateSaleMoney();
};
e.prototype.addEventListeners = function() {
a.MessageCenter.on(g.EvName.ADD_SELL_Item, this.addSellItemCB, this);
a.MessageCenter.on(g.EvName.REMOVE_FROM_SELLLIST, this.cancelSellItemCB, this);
a.MessageCenter.on(g.EvName.SHOP_BUY_ITEM, this.sellItemsCB, this);
};
e.prototype.removeEventListeners = function() {
a.MessageCenter.off(g.EvName.ADD_SELL_Item, this.addSellItemCB, this);
a.MessageCenter.off(g.EvName.REMOVE_FROM_SELLLIST, this.cancelSellItemCB, this);
a.MessageCenter.off(g.EvName.SHOP_BUY_ITEM, this.sellItemsCB, this);
};
e.prototype.addSellItemCB = function(t, e) {
var o = e.itemData, i = {};
for (var s in o) i[s] = o[s];
i.numbers = e.itemNum;
for (var n = !0, r = 0; r < this.selectedDataArr.length; r++) if (this.selectedDataArr[r].uID == i.uID) {
this.selectedDataArr[r].numbers += i.numbers;
this.downList[r].getComponent("SaleShopSelectedCell").setCurrentItemNum(this.selectedDataArr[r].numbers);
n = !1;
break;
}
if (n) {
this.selectedDataArr.push(i);
this.downTrueLoad(i);
}
for (r = 0; r < this.toSelectDataArr.length; r++) if (o.uID == this.toSelectDataArr[r].uID) {
this.toSelectDataArr[r].numbers -= i.numbers;
this.upList[r].getComponent("ShopCellRender").setCurrentItemNum(this.toSelectDataArr[r].numbers);
break;
}
this.updateSaleMoney();
};
e.prototype.cancelSellItemCB = function(t, e) {
for (var o = 0; o < this.selectedDataArr.length; o++) if (this.selectedDataArr[o].uID == e.uID) {
this.selectedDataArr.splice(o, 1);
this.downList[o].destroy();
this.downList.splice(o, 1);
break;
}
for (o = 0; o < this.toSelectDataArr.length; o++) if (e.uID == this.toSelectDataArr[o].uID) {
this.toSelectDataArr[o].numbers += e.numbers;
this.upList[o].getComponent("ShopCellRender").setCurrentItemNum(this.toSelectDataArr[o].numbers);
break;
}
this.updateSaleMoney();
};
e.prototype.sellItemsCB = function() {
this.selectedDataArr = [];
this.downList = [];
this.selectedSVContent.removeAllChildren();
this.clickCellTypeCB({
node: {
tag1: this.selectingIndex
}
});
this.updateSaleMoney();
};
e.prototype.update = function() {
if (this.upLoading && this.toSelectDataArr.length > 0 && this.toSelectDataArr[this.upIndex]) {
this.upTrueLoad(this.toSelectDataArr[this.upIndex]);
this.upIndex++;
this.upLoading = this.upIndex < this.toSelectDataArr.length;
}
if (this.downLoading && this.selectedDataArr.length > 0 && this.selectedDataArr[this.downIndex]) {
this.downTrueLoad(this.selectedDataArr[this.downIndex]);
this.downIndex++;
this.downLoading = this.downIndex < this.selectedDataArr.length;
}
};
e.prototype.upTrueLoad = function(t) {
var e = cc.instantiate(this.itemTemplate), o = e.getComponent("ShopCellRender");
o.setData(t);
o.setCurrentItemNum(t.numbers);
this.content.addChild(e);
this.upList.push(e);
};
e.prototype.downTrueLoad = function(t) {
var e = cc.instantiate(this.selectedItemTemplate);
e.getComponent("SaleShopSelectedCell").setData(t);
this.selectedSVContent.addChild(e);
this.downList.push(e);
};
e.prototype.upcontainerLoad = function() {
this.content.removeAllChildren();
this.scrollView.scrollToTop();
this.upIndex = 0;
this.upList = [];
this.upLoading = !0;
};
e.prototype.downcontainerLoad = function() {
this.selectedSVContent.removeAllChildren();
this.downIndex = 0;
this.downList = [];
this.downLoading = !0;
};
e.prototype.clickCellTypeCB = function(t) {
this.selectingIndex = t.node.tag1;
this.toSelectDataArr = [];
if (0 == this.selectingIndex) {
var e = h.InventoryModel.equipmentDic;
this.equipNodeChock.active = !0;
for (var o in e) {
var i = d.EqUtils.equipChangeNormalEq(o, e[o]), s = c.getItem(i.itemId, "item");
if (s && 1 == s.Type && 0 < i.numbers && 0 < s.Price && !h.InventoryModel.checkEquipLocked(i.uID) && !d.EqUtils.isDemonedEquip(i)) {
var n = {};
n.uID = i.uID;
n.type = i.type;
n.itemId = i.itemId;
n.numbers = i.numbers;
n.infoAy = i.infoAy;
n.numAttr = i.numAttr;
n.price = s.Price;
n.name = u.PackageModel.getEquipOrItemName(n);
n.equiplevel = s.equiplevel;
this.toSelectDataArr.push(n);
}
}
} else {
this.equipNodeChock.active = !1;
var r = c.getItem(this.selectingIndex, "effectcategory");
if (null == r) {
this.upcontainerLoad();
return;
}
var a = r.effect.split(","), l = p.RoleBaseInfo.getItemObj();
for (var g in l) {
var f = c.getItem(g, "item");
if (a.indexOf(f.Effect.toString()) >= 0 && 2 == f.Type && 0 < f.Price) {
var m = {};
m.uID = g;
m.itemId = g;
m.numbers = l[g].numbers;
m.price = f.Price;
m.name = u.PackageModel.getEquipOrItemName(m);
this.toSelectDataArr.push(m);
}
}
}
this.toSelectDataArr.sort(function(t, e) {
return t.name.split("")[0].localeCompare(e.name.split("")[0]);
});
for (var v = this.selectedDataArr.slice(0), y = 0; y < this.toSelectDataArr.length; y++) for (var I = 0; I < v.length; I++) if (this.toSelectDataArr[y].uID == v[I].uID) {
this.toSelectDataArr[y].numbers -= v[I].numbers;
v.splice(I, 1);
break;
}
this.scrollView.stopAutoScroll();
this.upcontainerLoad();
this.updateSaleMoney();
};
e.prototype.clickBtnSellCB = function() {
for (var t = [], e = 0; e < this.selectedDataArr.length; ++e) {
var o = [ 1 == c.getItem(this.selectedDataArr[e].itemId, "item").Type ? 2 : 1, this.selectedDataArr[e].uID, this.selectedDataArr[e].numbers ];
t.push(o);
}
this.saleEquipArr = t;
var i = h.InventoryModel.checkSaleIsWeaponSkin(t);
i.length > 0 ? f.default.showSaleShopItemListDialog({
callFunc: this.weaponSellItemsCB.bind(this),
strName: i,
reqData: {
saleArr: t
},
newNameStr: l.getText("6016375")
}) : t.length > 0 && h.InventoryModel.sellItem(t);
};
e.prototype.weaponSellItemsCB = function() {
if (this.saleEquipArr.length > 0) {
var t = this;
this.scheduleOnce(function() {
h.InventoryModel.sellItem(t.saleEquipArr);
}, .1);
}
};
e.prototype.clickCandidateCellCB = function(t) {
var e = t.target.getComponent("ShopCellRender").itemInfo;
this.desLabel.string = d.EqUtils.getEqDes(e);
t.target.getComponent(cc.Toggle).isChecked = !1;
1 == e.numbers ? a.MessageCenter.dispatch(g.EvName.ADD_SELL_Item, {
itemNum: 1,
itemData: e
}) : 1 < e.numbers && f.default.showSaleShopSelectNumDialog(e);
};
e.prototype.clickSelectedCellCB = function() {};
e.prototype.onSelectEquipType = function(t, e) {
this.selectTypes[Number(e)] = t.isChecked;
};
e.prototype.onTapEquipSale = function() {
var t = this, e = !1, o = c.getConstByID(135);
if (this.selectTypes[0] || this.selectTypes[1] || this.selectTypes[2]) {
this.toSelectDataArr.forEach(function(i, s, n) {
if (t.selectTypes[n[s].numAttr] && n[s].numbers > 0) {
var r = c.getItem(n[s].itemId, "item");
if (parseInt(r.equiplevel) < parseInt(o)) {
var a = {};
for (var l in n[s]) a[l] = n[s][l];
t.selectedDataArr.push(a);
e = !0;
}
}
});
if (!e) return;
this.selectedDataArr.forEach(function(e, o, i) {
for (var s = 0; s < t.toSelectDataArr.length; s++) t.toSelectDataArr[s].uID == i[o].uID && (t.toSelectDataArr[s].numbers = 0);
});
this.upcontainerLoad();
this.downcontainerLoad();
this.updateSaleMoney();
} else f.default.show(l.getText(5025));
};
e.prototype.updateSaleMoney = function() {
for (var t = 0, e = 0; e < this.selectedDataArr.length; e++) t += this.selectedDataArr[e].numbers * this.selectedDataArr[e].price;
this.labelSaleMoney.string = t.toString();
};
n([ y(cc.Node) ], e.prototype, "itemTemplate", void 0);
n([ y(cc.Node) ], e.prototype, "selectedItemTemplate", void 0);
n([ y(cc.ScrollView) ], e.prototype, "scrollView", void 0);
n([ y(cc.ScrollView) ], e.prototype, "selectedSV", void 0);
n([ y(cc.RichText) ], e.prototype, "desLabel", void 0);
n([ y(cc.Label) ], e.prototype, "labelSaleMoney", void 0);
n([ y(cc.Button) ], e.prototype, "btnSell", void 0);
n([ y(cc.Node) ], e.prototype, "content", void 0);
n([ y(cc.Node) ], e.prototype, "selectedSVContent", void 0);
n([ y(cc.Node) ], e.prototype, "equipNodeChock", void 0);
n([ y(cc.Button) ], e.prototype, "btnQuick", void 0);
return n([ v ], e);
}(r.UIComponent);
o.SaleShopUI = I;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/gameconfigs/CFMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/Alert": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/InventoryModel": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../scripts/utils/EqUtils": void 0,
"../../../scripts/utils/EvName": void 0
} ],