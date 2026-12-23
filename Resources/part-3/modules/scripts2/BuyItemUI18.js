BuyItemUI18: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "fc8a3+2n7NAIYT40ehNiahY", "BuyItemUI18");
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
o.BuyItemUI18 = void 0;
var r = t("../../../../scripts/gameconfigs/LangMgr"), a = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), c = t("../../../../scripts/models/HalloweenModel"), l = t("../../../../scripts/models/StoreModel"), p = t("../../../../scripts/models/vos/RoleBaseInfo"), h = t("../../../../scripts/gui/uicomponents/Alert"), d = t("../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI"), u = cc._decorator.ccclass, g = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.max = 0;
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.setBuyItemUI(!0);
this.saleBtn.string = r.getText("118");
};
e.prototype.start = function() {
this.itemName.string = r.getText("2101979");
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
this.changeNum(Number(e));
};
e.prototype.changeNum = function(t) {
switch (t) {
case 0:
this.itemNum -= 10;
break;

case 1:
this.itemNum--;
break;

case 2:
this.itemNum++;
break;

case 3:
this.itemNum += 10;
}
if (this.itemNum < 0) this.itemNum = 0; else if (this.itemNum > this.max) {
this.itemNum = this.max;
a.PopUpMgr.removePopUp(this.node);
l.StoreModel.openChargeList();
}
this.numText.string = String(this.itemNum);
this.priceText.string = String(this.itemNum * this.getPriceValue());
};
e.prototype.setData = function(t) {
this.data = t;
this.setPriceValue(parseInt(this.data.price));
this.max = Math.floor(p.RoleBaseInfo.gold / this.getPriceValue());
this.numText.string = String(this.itemNum);
this.priceText.string = String(this.itemNum * this.getPriceValue());
};
e.prototype.onBuyClick = function() {
var t = this;
if (this.itemNum <= 0) a.PopUpMgr.removePopUp(this.node); else {
var e = this.itemNum * this.getPriceValue();
h.default.show(r.getText(1063).replace(/\[1\]/, e.toString()).replace(/\[2\]/, r.getText("2101979") + "X" + this.itemNum), [ {
name: r.getText("332"),
flag: 0
}, {
name: r.getText("333"),
flag: 1
} ], function(e) {
if (0 == e) {
a.PopUpMgr.removePopUp(t.node);
c.HalloweenModel.reqBuyActivityScore(t.itemNum);
}
});
}
};
e.prototype.onDestroy = function() {
t.prototype.onDestroy.call(this);
};
return n([ u ], e);
}(d.ChooseItemUI);
o.BuyItemUI18 = g;
cc._RF.pop();
}, {
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uiComSCript/tanchuang/ChooseItemUI": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/models/HalloweenModel": void 0,
"../../../../scripts/models/StoreModel": void 0,
"../../../../scripts/models/vos/RoleBaseInfo": void 0
} ],