GoodEvilBuyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "693309X6o5DaocUmMUuSJZJ", "GoodEvilBuyUI");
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
o.GoodEvilBuyUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/LangMgr"), c = t("../../../../scripts/models/vos/RoleBaseInfo"), p = t("../../../model3/GoodEvilModel"), l = t("../../../../scripts/gameconfigs/CFMgr"), h = t("../../../../scripts/models/InventoryModel"), u = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), g = t("../../../gamescenes3/maputils3/GoodEvilUtil"), m = cc._decorator, f = m.ccclass, y = m.property, v = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "goodEvil/goodEvilShop/GoodEvilBuyUI";
e.nameLabel = null;
e.haveNum = null;
e.des = null;
e.numLabel = null;
e.price = null;
e.btnMinus10 = null;
e.btnMinus1 = null;
e.btnPlus1 = null;
e.btnPlus10 = null;
e.btnBuy = null;
e.num = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("bg/name").getComponent(cc.Label);
this.haveNum = this.getPathByNode("bg/haveNum").getComponent(cc.Label);
this.des = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.Label);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.price = this.getPathByNode("bg/price").getComponent(cc.Label);
this.addButtonListen(this.btnMinus10, this, this.onClickBtnChange, 0);
this.addButtonListen(this.btnMinus1, this, this.onClickBtnChange, 1);
this.addButtonListen(this.btnPlus1, this, this.onClickBtnChange, 2);
this.addButtonListen(this.btnPlus10, this, this.onClickBtnChange, 3);
this.addButtonListen(this.btnBuy, this, this.onClickBtnBuy);
this.myInit();
};
e.prototype.refresh = function() {
this.numLabel.string = this.num.toString();
this.price.string = (this.num * this.myInfo.Price).toString() + a.getText(6000600);
};
e.prototype.onClickBtnChange = function(t) {
switch (t.node.tag1) {
case 0:
this.num = Math.max(this.num - 10, 1);
break;

case 1:
this.num = Math.max(this.num - 1, 1);
break;

case 2:
this.num++;
break;

case 3:
this.num += 10;
}
if (this.myInfo.rankNum > 0) {
var e = this.myInfo.rankNum - this.myInfo.buyCount;
if (this.num > e) {
this.num = e;
u.default.show(a.getText(6000732));
}
}
this.refresh();
};
e.prototype.myInit = function() {
var t = this.data, e = p.GoodEvilModel.shopData[t];
this.myInfo = e;
this.nameLabel.string = a.getText(e.Name);
var o = e.Data[0];
this.haveNum.string = a.getText(5871) + ": " + c.RoleBaseInfo.getItemNum(o).toString();
var i = l.getItem(o, "item");
this.des.string = a.getText(e.Description) + h.InventoryModel.getCycleNotRemainDes(i);
this.refresh();
};
e.prototype.onClickBtnBuy = function() {
if (g.GoodEvilUtil.getMyPrestigeLv() < this.myInfo.rankopen) {
u.default.show(a.getText(6000733));
d.PopUpMgr.removePopUp(this.node);
} else if (this.num * this.myInfo.Price > c.RoleBaseInfo.goodEvilContribution) u.default.show(a.getText(6000731)); else {
p.GoodEvilModel.buy(this.myInfo.id, this.num);
d.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
n([ y(cc.Node) ], e.prototype, "btnMinus10", void 0);
n([ y(cc.Node) ], e.prototype, "btnMinus1", void 0);
n([ y(cc.Node) ], e.prototype, "btnPlus1", void 0);
n([ y(cc.Node) ], e.prototype, "btnPlus10", void 0);
n([ y(cc.Node) ], e.prototype, "btnBuy", void 0);
return n([ f ], e);
}(r.UIComponent);
o.GoodEvilBuyUI = v;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/models/InventoryModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0,
"../../../gamescenes3/maputils3/GoodEvilUtil": "GoodEvilUtil",
"../../../model3/GoodEvilModel": "GoodEvilModel"
} ],