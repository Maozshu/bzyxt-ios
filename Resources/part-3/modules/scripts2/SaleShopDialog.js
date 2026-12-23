SaleShopDialog: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "8d4202NWw1BELAheq95o8eP", "SaleShopDialog");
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
o.SaleShopDialog = void 0;
var r = t("../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../scripts/models/PackageModel"), c = t("../../../scripts/core/events/MessageCenter"), l = t("../../../scripts/utils/EvName"), p = t("../../../scripts/core/ui/mgrs/PopUpMgr"), h = t("../../../scripts/gameconfigs/LangMgr"), d = cc._decorator.ccclass, u = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "comUI/tanchuang/SellSelect";
e.curNum = 0;
e.maxNum = 0;
e.singlePrice = 0;
e.totalPrice = 0;
e.itemData = {};
e.labelName = null;
e.labelNum = null;
e.labelPrice = null;
e.btnMinus1 = null;
e.btnAdd1 = null;
e.btnMax = null;
e.btnSure = null;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.curNum = 1;
this.maxNum = 0;
this.singlePrice = 0;
this.totalPrice = 0;
this.labelName = this.getPathByNode("Bg/TitleLabel").getComponent(cc.Label);
this.labelNum = this.getPathByNode("Bg/NumLabel").getComponent(cc.Label);
this.labelPrice = this.getPathByNode("Bg/HowMuch/labelPrice").getComponent(cc.Label);
this.btnMinus1 = this.getPathByNode("Bg/SubButton");
this.btnAdd1 = this.getPathByNode("Bg/PusButton");
this.btnMax = this.getPathByNode("Bg/MaxButton");
this.btnSure = this.getPathByNode("Bg/HowMuch/Button");
cc.find("Background/Label", this.btnSure).getComponent(cc.Label).string = h.getText(120);
};
e.prototype.start = function() {
this.labelNum.string = this.curNum.toString();
this.totalPrice = this.curNum * this.singlePrice;
this.labelPrice.string = this.totalPrice.toString();
this.addButtonListen(this.btnMinus1, this, this.clickBtnMinus1CB);
this.addButtonListen(this.btnAdd1, this, this.clickBtnAdd1CB);
this.addButtonListen(this.btnMax, this, this.clickBtnMaxCB);
this.addButtonListen(this.btnSure, this, this.clickBtnSureCB);
};
e.prototype.setData = function(t) {
this.itemData = t;
this.labelName.string = a.PackageModel.getEquipOrItemName(t);
this.labelName.node.color = cc.color(a.PackageModel.getItemLabelColor(t));
this.maxNum = t.numbers;
this.singlePrice = t.price;
};
e.prototype.clickBtnMinus1CB = function() {
if (1 <= this.curNum) {
this.curNum = this.curNum - 1;
this.labelNum.string = this.curNum.toString();
this.totalPrice = this.curNum * this.singlePrice;
this.labelPrice.string = this.totalPrice.toString();
}
};
e.prototype.clickBtnAdd1CB = function() {
if (this.curNum < this.maxNum) {
this.curNum = this.curNum + 1;
this.labelNum.string = this.curNum.toString();
this.totalPrice = this.curNum * this.singlePrice;
this.labelPrice.string = this.totalPrice.toString();
}
};
e.prototype.clickBtnMaxCB = function() {
this.curNum = this.maxNum;
this.labelNum.string = this.curNum.toString();
this.totalPrice = this.curNum * this.singlePrice;
this.labelPrice.string = this.totalPrice.toString();
};
e.prototype.clickBtnSureCB = function() {
1 <= this.curNum && c.MessageCenter.dispatch(l.EvName.ADD_SELL_Item, {
itemNum: this.curNum,
itemData: this.itemData
});
p.PopUpMgr.removePopUp(this.node, !0);
};
return n([ d ], e);
}(r.UIComponent);
o.SaleShopDialog = u;
cc._RF.pop();
}, {
"../../../scripts/core/events/MessageCenter": void 0,
"../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../scripts/gameconfigs/LangMgr": void 0,
"../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../scripts/models/PackageModel": void 0,
"../../../scripts/utils/EvName": void 0
} ],