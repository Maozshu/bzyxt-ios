MonoBuyItemUI: [ function(t, e, o) {
"use strict";
cc._RF.push(e, "65647nCU8hCzY39gpXg2zP/", "MonoBuyItemUI");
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
o.MonoBuyItemUI = void 0;
var r = t("../../../../scripts/gui/uicomponents/UIComponent"), a = t("../../../../scripts/gameconfigs/CFMgr"), c = t("../../../model3/MonopoModel"), p = t("../../../../scripts/gameconfigs/LangMgr"), l = t("../../../../scripts/gui/uicomponents/Alert"), h = t("../../../../scripts/core/ui/mgrs/PopUpMgr"), u = t("../../../../scripts/core/events/MessageCenter"), d = t("../../../../scripts/utils/EvName"), g = cc._decorator, m = g.ccclass, f = g.property, y = function(t) {
s(e, t);
function e() {
var e = null !== t && t.apply(this, arguments) || this;
e.smallBtn = null;
e.subBtn = null;
e.pusBtn = null;
e.tenBtn = null;
e.titleLabel = null;
e.numLabel = null;
e.totalLabel = null;
e.totalLabel2 = null;
e.btn = null;
e.btnLabel = null;
e.weight = 0;
e.priceValue = 0;
e.wData = null;
e.maxNum = 0;
e.itemNum = 0;
e.cost = 0;
e.totalWeight = 0;
e.prefabMap = {
bd: "monolopBundle",
prefab: "monopoly/MonoBuyItemUI"
};
return e;
}
e.prototype.onLoad = function() {
t.prototype.onLoad.call(this);
this.addButtonListen(this.smallBtn, this, this.onChangeNumEvent, 0);
this.addButtonListen(this.subBtn, this, this.onChangeNumEvent, 1);
this.addButtonListen(this.pusBtn, this, this.onChangeNumEvent, 2);
this.addButtonListen(this.tenBtn, this, this.onChangeNumEvent, 3);
this.addButtonListen(this.btn, this, this.onBuyClick);
this.getPathByNode("Bg").on(cc.Node.EventType.TOUCH_START, function() {
return !1;
}, this, !1);
};
e.prototype.setData = function(t) {
this.data = t;
var e = a.getCfItem(t.id, "dicegoods");
this.weight = e.weight;
this.setPriceValue(t.price);
this.wData = c.MonopoModel.getWeightData();
0 == t.type ? this.maxNum = Math.floor(t.fund / t.price) : this.maxNum = c.MonopoModel.getGoodsNum(t.id);
this.maxNum = this.maxNum < 0 ? 0 : this.maxNum;
this.titleLabel.string = p.getText(e.goods);
this.btnLabel.string = p.getText(0 == t.type ? 7540 : 7541);
this.maxNum > 0 && (this.itemNum = 1);
this.cost = this.itemNum * this.getPriceValue();
this.totalWeight = this.itemNum * this.weight;
this.totalLabel2.string = this.totalWeight.toString();
this.totalLabel.string = this.cost.toString();
this.numLabel.string = this.itemNum.toString();
};
e.prototype.setPriceValue = function(t) {
this.priceValue = t;
};
e.prototype.getPriceValue = function() {
return Math.floor(this.priceValue);
};
e.prototype.onChangeNumEvent = function(t) {
var e = t.node.tag1;
0 == e && this.itemNum > 10 ? this.itemNum -= 10 : 0 == e && this.itemNum <= 10 ? this.itemNum = 1 : 1 == e && this.itemNum > 1 ? this.itemNum-- : 2 == e ? this.itemNum++ : 3 == e && (this.itemNum += 10);
this.maxNum < this.itemNum && (this.itemNum = this.maxNum);
this.totalWeight = this.itemNum * this.weight;
this.totalLabel2.string = this.totalWeight.toString();
this.totalLabel.string = (this.getPriceValue() * this.itemNum).toString();
this.numLabel.string = this.itemNum.toString();
};
e.prototype.onBuyClick = function() {
var t = this;
if (0 == this.data.type) {
var e = Math.floor((this.wData[1] - this.wData[0]) / this.weight);
if (this.itemNum > e) {
l.default.show(p.getText(7544), [ {
name: p.getText(7555),
flag: 0
} ], function() {
h.PopUpMgr.removePopUp(t.node);
u.MessageCenter.dispatch(d.EvName.MONO_EXSHOP_CHANGE_PAGE, 2);
});
return;
}
}
this.itemNum > 0 && (0 == this.data.type ? c.MonopoModel.reqBuyPlaceGoods(this.data.id, this.itemNum) : c.MonopoModel.reqSellPlaceGoods(this.data.id, this.itemNum));
h.PopUpMgr.removePopUp(this.node);
};
n([ f(cc.Node) ], e.prototype, "smallBtn", void 0);
n([ f(cc.Node) ], e.prototype, "subBtn", void 0);
n([ f(cc.Node) ], e.prototype, "pusBtn", void 0);
n([ f(cc.Node) ], e.prototype, "tenBtn", void 0);
n([ f(cc.Label) ], e.prototype, "titleLabel", void 0);
n([ f(cc.Label) ], e.prototype, "numLabel", void 0);
n([ f(cc.Label) ], e.prototype, "totalLabel", void 0);
n([ f(cc.Label) ], e.prototype, "totalLabel2", void 0);
n([ f(cc.Node) ], e.prototype, "btn", void 0);
n([ f(cc.Label) ], e.prototype, "btnLabel", void 0);
return n([ m ], e);
}(r.UIComponent);
o.MonoBuyItemUI = y;
cc._RF.pop();
}, {
"../../../../scripts/core/events/MessageCenter": void 0,
"../../../../scripts/core/ui/mgrs/PopUpMgr": void 0,
"../../../../scripts/gameconfigs/CFMgr": void 0,
"../../../../scripts/gameconfigs/LangMgr": void 0,
"../../../../scripts/gui/uicomponents/Alert": void 0,
"../../../../scripts/gui/uicomponents/UIComponent": void 0,
"../../../../scripts/utils/EvName": void 0,
"../../../model3/MonopoModel": "MonopoModel"
} ],