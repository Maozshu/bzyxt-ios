RogueBuyUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "0d394ymJJxPw6a0e0FjDW/f", "RogueBuyUI");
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
o.RogueBuyUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/gui/uicomponents/Alert"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = cc._decorator, h = l.ccclass, u = l.property, d = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.prefabName = "rogue/shop/RogueBuyUI";
e.nameLabel = null;
e.haveNumLabel = null;
e.desLabel = null;
e.canBuyNum = null;
e.numLabel = null;
e.priceLabel = null;
e.btnMax = null;
e.btnMinus10 = null;
e.btnMinus1 = null;
e.btnPlus1 = null;
e.btnPlus10 = null;
e.btnBuy = null;
e.buyLabel = null;
e.num = 1;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.nameLabel = this.getPathByNode("bg/name").getComponent(cc.Label);
this.haveNumLabel = this.getPathByNode("bg/haveNum").getComponent(cc.Label);
this.desLabel = this.getPathByNode("bg/scrollview/view/content/des").getComponent(cc.Label);
this.canBuyNum = this.getPathByNode("bg/canBuyNum").getComponent(cc.Label);
this.numLabel = this.getPathByNode("bg/num").getComponent(cc.Label);
this.priceLabel = this.getPathByNode("bg/price").getComponent(cc.Label);
this.buyLabel = this.getPathByNode("bg/btnBuy/buyLabel").getComponent(cc.Label);
this.addButtonListen(this.btnMinus10, this, this.onClickBtnChange, 0);
this.addButtonListen(this.btnMinus1, this, this.onClickBtnChange, 1);
this.addButtonListen(this.btnPlus1, this, this.onClickBtnChange, 2);
this.addButtonListen(this.btnPlus10, this, this.onClickBtnChange, 3);
this.addButtonListen(this.btnMax, this, this.onClickBtnChange, 4);
this.addButtonListen(this.btnBuy, this, this.onClickBtnBuy);
this.nameLabel.string = this.data.name;
this.haveNumLabel.string = p.getText(5871) + ": " + this.data.haveItemNum.toString();
this.desLabel.string = this.data.des;
if (this.data.isSell) this.buyLabel.string = p.getText(6003427); else {
this.canBuyNum.string = p.getText(6002722).replace(/\[1\]/g, this.data.limit.toString());
this.buyLabel.string = p.getText(118);
}
this.refresh();
};
e.prototype.refresh = function() {
this.numLabel.string = this.num.toString();
this.priceLabel.string = (this.num * this.data.price).toString() + this.data.priceDes;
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
break;

case 4:
this.num = this.data.limit;
}
this.num > this.data.limit && (this.num = this.data.limit);
this.refresh();
};
e.prototype.onClickBtnBuy = function() {
if (!this.data.checkCanBuy || this.data.checkCanBuy(this.num)) if (this.num * this.data.price > this.data.havePriceNum) c.default.show(this.data.notEnoughPriceTip); else {
this.data.buyFunc && this.data.buyFunc(this.num);
a.PopUpMgr.removePopUp(this.node);
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
n([ u(cc.Node) ], e.prototype, "btnMax", void 0);
n([ u(cc.Node) ], e.prototype, "btnMinus10", void 0);
n([ u(cc.Node) ], e.prototype, "btnMinus1", void 0);
n([ u(cc.Node) ], e.prototype, "btnPlus1", void 0);
n([ u(cc.Node) ], e.prototype, "btnPlus10", void 0);
n([ u(cc.Node) ], e.prototype, "btnBuy", void 0);
return n([ h ], e);
}(r.UIComponent);
o.RogueBuyUI = d;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0
} ],